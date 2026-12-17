# Icônes de l'application « Espace client » (portail ARIANE EXPERTS) : le M en cases du site, aux
# couleurs du cabinet. PNG écrits sans bibliothèque (zlib), coins arrondis lissés par suréchantillonnage.
# Usage : python scripts/icones-client.py
import sys, zlib, struct
P=["........................","........................","........................","........................","...1111........1111.....","...1111........1111.....","...111111....11111133...","...111111....11111133...","...111111111111111133...","...111111111111111133...","...111133111133111133...","...111133111133111133...","...111133..3333111133...","...111133..3333111133...","...111133......111133...","...111133......111133...","...111133......111133...","...111133......111133...",".....3333........3333...",".....3333........3333...","........................","........................","........................","........................"]
THEMES={"A":("#3D3E40","#F3971A","#B86A06"),"B":("#FFFFFF","#F3971A","#3D3E40"),"C":("#F3971A","#FFFFFF","#3D3E40")}
def rgb(h): return tuple(int(h[i:i+2],16) for i in (1,3,5))
def png(nom,taille,theme,arrondi=True,marge=0.0):
    fond,m,ombre=[rgb(c) for c in THEMES[theme]]
    # Le M occupe les cases 2 à 22 (20 cases) ; marge : part de l'icône laissée autour (zone sûre « maskable »).
    cote=taille*(1-2*marge)/20.0; dx=taille*marge-2*cote
    rx=taille*48/256 if arrondi else 0; ss=4; lignes=[]
    for y in range(taille):
        l=bytearray([0])
        for x in range(taille):
            acc=[0,0,0,0]
            for sy in range(ss):
                for sx in range(ss):
                    px=x+(sx+.5)/ss; py=y+(sy+.5)/ss
                    # coins arrondis
                    cx=min(max(px,rx),taille-rx); cy=min(max(py,rx),taille-rx)
                    if rx and (px-cx)**2+(py-cy)**2>rx*rx: continue
                    gx=int((px-dx)//cote); gy=int((py-dx)//cote)
                    c=fond
                    if 0<=gy<24 and 0<=gx<24 and P[gy][gx]!=".": c=ombre if P[gy][gx]=="3" else m
                    acc[0]+=c[0];acc[1]+=c[1];acc[2]+=c[2];acc[3]+=255
            n=ss*ss
            if acc[3]: l+=bytes([acc[0]*255//acc[3],acc[1]*255//acc[3],acc[2]*255//acc[3],acc[3]//n])
            else: l+=bytes([0,0,0,0])
        lignes.append(bytes(l))
    def bloc(t,d): return struct.pack(">I",len(d))+t+d+struct.pack(">I",zlib.crc32(t+d)&0xffffffff)
    data=b"\x89PNG\r\n\x1a\n"+bloc(b"IHDR",struct.pack(">IIBBBBB",taille,taille,8,6,0,0,0))+bloc(b"IDAT",zlib.compress(b"".join(lignes),9))+bloc(b"IEND",b"")
    open(nom,"wb").write(data)
# Normal : C (orange, M blanc) ; mode sombre : A (anthracite, M orange), pour l'onglet.
png("icones/client-192.png",192,"C",marge=0.14); png("icones/client-512.png",512,"C",marge=0.14); png("icones/client-180.png",180,"C",arrondi=False,marge=0.14)
png("icones/client-512-maskable.png",512,"C",arrondi=False,marge=0.22)
png("icones/client-sombre-192.png",192,"A",marge=0.14)
print("icônes C (normal) et A (sombre)")
