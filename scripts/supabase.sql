-- Mini-outils — comptes et accès aux outils PRO (Supabase).
-- À coller une fois dans l'éditeur SQL du projet Supabase (SQL Editor > New query > Run).
-- Le script peut être relancé sans risque : il ne supprime aucune donnée.
--
-- Fonctionnement :
--   * la connexion se fait par lien magique (Supabase Auth) ; l'inscription est libre ;
--   * chaque utilisateur a une ligne dans « comptes », créée automatiquement à sa première connexion ;
--   * « acces » liste les outils PRO ouverts à chaque compte : une ligne = un accès ;
--   * seul un compte « admin » peut voir tous les comptes, donner ou retirer un accès, bloquer
--     ou supprimer un compte (page admin.html du site) ; les autres ne voient que leur propre
--     compte et leurs accès.
-- Les règles ci-dessous (RLS) sont appliquées par la base elle-même : la clé publique du site
-- ne permet rien de plus.

create table if not exists public.comptes (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  admin boolean not null default false,
  bloque boolean not null default false,     -- compte bloqué par l'administrateur : plus aucun outil PRO
  cree_le timestamptz not null default now()
);
-- Colonne ajoutée à la version 1.39.0 (bases créées avant).
alter table public.comptes add column if not exists bloque boolean not null default false;

create table if not exists public.acces (
  compte uuid not null references public.comptes (id) on delete cascade,
  outil text not null,                       -- nom de la page sans « .html », par ex. ventes-immobilieres
  donne_le timestamptz not null default now(),
  primary key (compte, outil)
);

alter table public.comptes enable row level security;
alter table public.acces enable row level security;

-- Le compte connecté est-il administrateur ? (fonction « security definer » : elle lit la table
-- sans repasser par les règles, ce qui évite qu'une règle s'appelle elle-même.)
create or replace function public.est_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.comptes where id = (select auth.uid()) and admin);
$$;

-- Le compte connecté est-il bloqué ?
create or replace function public.est_bloque()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.comptes where id = (select auth.uid()) and bloque);
$$;

-- Une ligne de « comptes » pour chaque nouvel utilisateur.
create or replace function public.nouveau_compte()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.comptes (id, email) values (new.id, new.email) on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists nouveau_compte on auth.users;
create trigger nouveau_compte after insert on auth.users
  for each row execute function public.nouveau_compte();

-- Comptes déjà inscrits avant la pose du déclencheur.
insert into public.comptes (id, email)
  select id, email from auth.users where email is not null
  on conflict (id) do nothing;

-- Règles d'accès. Aucune règle de modification sur « comptes » : personne ne peut se nommer
-- administrateur depuis le site.
drop policy if exists "comptes : lire le sien, ou tous pour un admin" on public.comptes;
create policy "comptes : lire le sien, ou tous pour un admin" on public.comptes
  for select to authenticated
  using (id = (select auth.uid()) or (select public.est_admin()));

drop policy if exists "acces : lire les siens, ou tous pour un admin" on public.acces;
create policy "acces : lire les siens, ou tous pour un admin" on public.acces
  for select to authenticated
  using ((compte = (select auth.uid()) and not (select public.est_bloque())) or (select public.est_admin()));

drop policy if exists "acces : donner, admin seulement" on public.acces;
create policy "acces : donner, admin seulement" on public.acces
  for insert to authenticated
  with check ((select public.est_admin()));

drop policy if exists "acces : retirer, admin seulement" on public.acces;
create policy "acces : retirer, admin seulement" on public.acces
  for delete to authenticated
  using ((select public.est_admin()));

revoke all on public.comptes, public.acces from anon, authenticated;
grant select on public.comptes to authenticated;
grant select, insert, delete on public.acces to authenticated;
revoke execute on function public.nouveau_compte() from public, anon, authenticated;

-- Bloquer ou débloquer un compte (page admin.html). Un compte bloqué peut encore se connecter,
-- mais la base ne lui rend plus aucun accès : tous les outils PRO lui restent fermés.
-- Un administrateur ne peut pas être bloqué.
create or replace function public.bloque_compte(cible uuid, bloquer boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.est_admin() then
    raise exception 'Réservé à l''administrateur' using errcode = '42501';
  end if;
  if exists (select 1 from public.comptes where id = cible and admin) then
    raise exception 'Un administrateur ne peut pas être bloqué';
  end if;
  update public.comptes set bloque = bloquer where id = cible;
end;
$$;

-- Supprimer un compte (page admin.html) : l'utilisateur, sa ligne de « comptes » et ses accès
-- disparaissent. Inscription libre : la même adresse peut se réinscrire, sans aucun accès ;
-- pour écarter quelqu'un durablement, le bloquer. Un administrateur ne peut pas être supprimé.
create or replace function public.supprime_compte(cible uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.est_admin() then
    raise exception 'Réservé à l''administrateur' using errcode = '42501';
  end if;
  if exists (select 1 from public.comptes where id = cible and admin) then
    raise exception 'Un administrateur ne peut pas être supprimé';
  end if;
  delete from auth.users where id = cible;
  delete from public.comptes where id = cible;   -- au cas où il n'y aurait plus d'utilisateur derrière
end;
$$;

revoke execute on function public.bloque_compte(uuid, boolean), public.supprime_compte(uuid) from public, anon;
grant execute on function public.bloque_compte(uuid, boolean), public.supprime_compte(uuid) to authenticated;

-- ---------------------------------------------------------------------------------------------
-- Nommer l'administrateur : à lancer à part, APRÈS s'être connecté une première fois sur le site
-- avec cette adresse (le compte doit exister). Remplacer l'adresse, puis retirer les deux tirets.
-- ---------------------------------------------------------------------------------------------
-- update public.comptes set admin = true where email = 'adresse@exemple.fr';
