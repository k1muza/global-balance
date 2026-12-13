import sys
from PIL import Image
p=sys.argv[1]; h=int(sys.argv[2]) if len(sys.argv)>2 else 1800
im=Image.open(p); w=im.width
for i,y in enumerate(range(0,im.height,h)):
    c=im.crop((0,y,w,min(y+h,im.height)))
    sc=min(1,1000/w) if w>600 else 1
    if sc<1: c=c.resize((int(c.width*sc),int(c.height*sc)))
    c.save(p.replace('.png',f'.part{i}.png'))
print(im.size)
