"""Build an attributed neighborhood atlas from Esri World Street Map.
The basemap retains real street geometry. Ruby coordinate is from the OpenStreetMap address record for 3875 Ruby Street.
"""
from PIL import Image,ImageDraw,ImageFont,ImageOps
from pathlib import Path
import math,urllib.request,urllib.parse
ROOT=Path(__file__).resolve().parents[1];CACHE=ROOT/'scripts/map-cache';CACHE.mkdir(exist_ok=True)
Z=16
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';BOLD='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def xy(lat,lon,z=Z):
 n=2**z; return ((lon+180)/360*n*256,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n*256)
def make(w,h,out):
 cx,cy=xy(37.82515,-122.2631);left,top=int(cx-w/2),int(cy-h/2)
 # Export a real street basemap in Web Mercator so its markers use the same projection.
 world=2**Z*256; half=20037508.342789244
 def mx(px):return px/world*half*2-half
 def my(py):return half-py/world*half*2
 bbox=f"{mx(left)},{my(top+h)},{mx(left+w)},{my(top)}"
 cache=CACHE/f'esri-{w}-{h}.png'
 if not cache.exists():
  url='https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/export?'+urllib.parse.urlencode(dict(bbox=bbox,bboxSR=3857,imageSR=3857,size=f'{w},{h}',dpi=120,format='png32',transparent='false',f='image'))
  cache.write_bytes(urllib.request.urlopen(url,timeout=45).read())
 im=Image.open(cache).convert('RGB')
 d=ImageDraw.Draw(im)
 # Draw only Ruby over the actual street map; destination labels belong to the basemap.
 rx,ry=xy(37.8276454,-122.2626707);rx-=left;ry-=top
 # Photo pin and address plaque stay above the exact building coordinate.
 d.ellipse((rx-13,ry-13,rx+13,ry+13),fill='#a3294c',outline='white',width=5)
 d.line([(rx,ry-8),(rx,ry-54)],fill='#a3294c',width=5)
 pw=330;ph=122;bx=max(15,min(w-pw-15,rx-pw/2));by=ry-54-ph
 d.rounded_rectangle((bx+3,by+5,bx+pw+3,by+ph+5),radius=15,fill='#536777')
 d.rounded_rectangle((bx,by,bx+pw,by+ph),radius=15,fill='#102c49',outline='#d6ad50',width=4)
 photo=ImageOps.fit(Image.open(ROOT/'site/assets/hero-1600.jpg'),(94,94),centering=(.5,.5))
 mask=Image.new('L',(94,94));ImageDraw.Draw(mask).rounded_rectangle((0,0,94,94),radius=9,fill=255);im.paste(photo,(int(bx+14),int(by+14)),mask)
 d.text((bx+122,by+18),'RUBY',font=ImageFont.truetype(BOLD,34),fill='#f5d383')
 d.text((bx+122,by+63),'3875 Ruby St',font=ImageFont.truetype(FONT,22),fill='white')
 # Large destination labels supplement the street labels on small phone screens.
 destinations=[('MacArthur BART',37.8288861,-122.2663055,'#17699b',-235,-175),('Mosswood Park',37.8239749,-122.2604816,'#39764e',-235,36),('Kaiser Oakland',37.8235420,-122.2590169,'#a63c45',20,62),('Summit Campus',37.8215138,-122.2631811,'#a63c45',-250,38)]
 for name,lat,lon,color,dx,dy in destinations:
  px,py=xy(lat,lon);px-=left;py-=top
  ft=ImageFont.truetype(BOLD,26);tw=d.textlength(name,font=ft);bw=tw+34;bh=56
  lx=max(14,min(w-bw-14,px+dx));ly=max(14,min(h-bh-76,py+dy))
  d.line((px,py,lx+bw/2,ly+bh/2),fill=color,width=3)
  d.ellipse((px-10,py-10,px+10,py+10),fill=color,outline='white',width=4)
  d.rounded_rectangle((lx+2,ly+3,lx+bw+2,ly+bh+3),radius=9,fill='#9baaaa')
  d.rounded_rectangle((lx,ly,lx+bw,ly+bh),radius=9,fill='white',outline=color,width=2)
  d.text((lx+17,ly+11),name,font=ft,fill=color)
 # Compass and one quiet scale bar.
 d.rounded_rectangle((w-75,18,w-18,104),radius=12,fill='white',outline='#ced8dc',width=1)
 d.polygon([(w-47,29),(w-60,63),(w-47,56),(w-34,63)],fill='#102c49');d.text((w-56,70),'N',font=ImageFont.truetype(BOLD,22),fill='#102c49')
 # 250m at the center latitude, Web Mercator scale.
 meters_per_pixel=156543.03392804097*math.cos(math.radians(37.82515))/(2**Z);length=250/meters_per_pixel
 d.rounded_rectangle((18,h-63,195,h-18),radius=7,fill='white')
 d.line((30,h-31,30+length,h-31),fill='#102c49',width=3);d.text((30,h-58),'250 m',font=ImageFont.truetype(FONT,18),fill='#102c49')
 im.save(ROOT/'site/assets'/out,'WEBP',quality=90)
make(1440,1000,'ruby-neighborhood-desktop.webp')
make(900,1080,'ruby-neighborhood-mobile.webp')
print('Built desktop and mobile street maps')
