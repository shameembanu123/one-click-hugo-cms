import cv2,numpy as np
def go(src,box,out,lift):
    im=cv2.imread(src);x,y,w=box;h=round(w*9/16);im=cv2.resize(im[y:y+h,x:x+w],(2560,1440),interpolation=cv2.INTER_LANCZOS4)
    f=im.astype(np.float32)/255;f=f**lift;L=f.mean(2,keepdims=True);f=L+(f-L)*1.16;f=np.clip((f-.5)*1.06+.52,0,1)
    b=cv2.GaussianBlur(f,(0,0),2.2);f=np.clip(f+.55*(f-b),0,1);B=cv2.GaussianBlur(f,(0,0),40);f=np.clip(f+.18*(f-B),0,1)
    cv2.imwrite(out,(f*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,96])
go('m2.png',(150,135,1700),'g2.jpg',.74)
go('m1.png',(276,146,1772),'g1.jpg',.78)
