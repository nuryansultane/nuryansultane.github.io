"""Encontra os quatro cantos do ecrã em branco de uma fotografia: python3 cantos.py cena-nserp.webp

Escreve os cantos (para o CENAS de compor.py) e um <nome>-q.png com o contorno a vermelho, para confirmar à vista."""
import cv2,numpy as np,sys,os
def cantos(p):
    im=cv2.imread(p);g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
    g=cv2.GaussianBlur(g,(0,0),2);H,W=g.shape
    _,m=cv2.threshold(g,.9*np.median(g[int(H*.4):int(H*.6),int(W*.4):int(W*.6)]),255,cv2.THRESH_BINARY)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((15,15),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    c=max(cs,key=cv2.contourArea);c=c[:,0,:].astype(float)
    # quatro cantos aproximados e, depois, uma recta ajustada ao meio de cada lado
    s=c.sum(1);d=c[:,0]-c[:,1];q=np.array([c[s.argmin()],c[d.argmax()],c[s.argmax()],c[d.argmin()]])
    L=[]
    for i in range(4):
        a,b=q[i],q[(i+1)%4];u=(b-a)/np.linalg.norm(b-a);n=np.array([-u[1],u[0]]);r=c-a;t=r@u/np.linalg.norm(b-a);e=np.abs(r@n)
        pts=c[(t>.08)&(t<.92)&(e<14)].astype(np.float32);vx,vy,x,y=cv2.fitLine(pts,cv2.DIST_HUBER,0,.01,.01).ravel();L.append((x,y,vx,vy))
    out=[]
    for i in range(4):
        x1,y1,a1,b1=L[i-1];x2,y2,a2,b2=L[i];t=np.linalg.solve([[a1,-a2],[b1,-b2]],[x2-x1,y2-y1]);out.append([float(x1+a1*t[0]),float(y1+b1*t[0])])
    return im,np.array(out)
if __name__=='__main__':
    for p in sys.argv[1:]:
        im,q=cantos(p);l=lambda a,b:np.linalg.norm(q[a]-q[b])
        print(p,q.round(1).tolist(),'razão',round((l(0,1)+l(2,3))/(l(1,2)+l(3,0)),3))
        v=im.copy();cv2.polylines(v,[q.astype(int)],True,(0,0,255),2);cv2.imwrite(os.path.splitext(p)[0]+'-q.png',cv2.resize(v,None,fx=.4,fy=.4))
