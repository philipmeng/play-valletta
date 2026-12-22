"""Build Valletta's surface and street inventory in the existing walk frame.
Usage from the walk directory:
    python3 ../planning/build_peninsula.py /path/to/malta.osm.pbf /path/to/belt-dtm.tif /path/to/belt-dsm.tif
Requires Python 3.13, osmium, shapely 2.1, numpy, Pillow and Node. See peninsula.md.
The municipal ring and local map features are derived from OpenStreetMap (ODbL).
Terrain and surface samples are from the Planning Authority, Malta (CC BY 4.0).
"""
import base64, subprocess, sys, math
import numpy as np, shapely as s
from PIL import Image
import osmium as o,json
from pathlib import Path
def xy(p):
 u,v=(p.lon-14.5088112)*90280,(35.8959728-p.lat)*110960
 return [round(.8*u-.6*v,2),round(.6*u+.8*v,2)]
def inside(p):
 return -180<p[0]<1470 and -555<p[1]<498
class Belt(o.SimpleHandler):
 def __init__(self):super().__init__();self.w=[];self.n=[];self.areas=[]
 def node(self,n):
  if n.tags and 14.499<n.location.lon<14.532 and 35.889<n.location.lat<35.912 and inside(p:=xy(n.location)):self.n.append([n.id,dict(n.tags),p])
 def way(self,w):
  if not w.tags or not any(14.499<p.lon<14.532 and 35.889<p.lat<35.912 for p in w.nodes if p.location.valid()):return
  pts=[xy(n) for n in w.nodes if n.location.valid()]
  if any(inside(p) for p in pts):self.w.append([w.id,dict(w.tags),pts])
 def area(self,a):
  if a.from_way() or not a.tags:return
  if not any(k in a.tags for k in ['building','landuse','boundary','leisure','amenity','historic','place','natural','man_made','tourism']):return
  for r in a.outer_rings():
   pts=[xy(n) for n in r]
   if any(inside(p) for p in pts):
    self.areas.append([a.orig_id(),dict(a.tags),pts])
    if a.tags.get('boundary')=='administrative':print(a.orig_id(),a.tags.get('name'),a.tags.get('admin_level'),len(pts))
from math import *
def U(lon, lat):
 a=6378137; f=1/298.257223563; e2=f*(2-f);ep=e2/(1-e2);k=.9996
 p=radians(lat);A=(radians(lon-15))*cos(p);T=tan(p)**2;C=ep*cos(p)**2;N=a/sqrt(1-e2*sin(p)**2)
 M=a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*sin(2*p)+(15*e2**2/256+45*e2**3/1024)*sin(4*p)-(35*e2**3/3072)*sin(6*p))
 return (500000+k*N*(A+(1-T+C)*A**3/6+(5-18*T+T*T+72*C-58*ep)*A**5/120),k*(M+N*tan(p)*(A**2/2+(5-T+9*C+4*C**2)*A**4/24+(61-58*T+T*T+600*C-330*ep)*A**6/720)))

def native(file):
 im=Image.open(file)
 x,y=im.tag_v2[33922][3:5];dx,dy=im.tag_v2[33550][:2]
 return np.asarray(im),x,y,dx,dy

def metric(x,z):
 return U(14.5088112+(.8*x+.6*z)/90280,35.8959728+(.6*x-.8*z)/110960)

def sample(r,x,z,k=1):
 a,x0,y0,dx,dy=r
 e,n=metric(x,z); col=int((e-x0)/dx);row=int((y0-n)/dy)
 if k<=col<a.shape[1]-k and k<=row<a.shape[0]-k:
  return min(110,max(0,round(np.median(a[row-k:row+k+1,col-k:col+k+1]))))
 return 0

def poly(r):
 return s.Polygon(r).buffer(0)
def parts(g):
 if g.geom_type in ('MultiPolygon','MultiLineString','GeometryCollection'):
  for a in g.geoms:yield from parts(a)
 elif not g.is_empty:yield g
def pts(line):
 return [[round(x,2),round(z,2)]for x,z in line.coords]
def ring(p):
 return pts(s.orient_polygons(p,exterior_cw=True).exterior)[:-1]
name=lambda t:t.get('name:en',t.get('name',''))
# The city-facing parts of ramparts and buildings already built separately.
custom={7893492,7905228,1238303651,30382084,21084402,55064405,5760252,
 400118196,550913824,552448487,261426818,261426838,552448493,552448496,
 552448497,261426812,261426823,261426819,261426830,553845215,48179590,
 48179591,552448492,552448494,730430038,730430039,730429466,730429472,
 730429473,1447162844,1447162843,404358696,404358697}
# Keep the cut through City Gate and the upper battery exactly aligned with
# the modelled bridge, arches and retaining walls. Outside this notch follow
# the municipal boundary so the player stays on the Valletta peninsula.
def limits(admin,core):
 west=core[core.index([255,233]):]+core[:core.index([45,-98])+1]
 west=west[1:]+[[40,-112],[41,-129],[12,-146],[4,-177],[-22,-185],
   [-110,-167],[-200,-175],[-200,-480],[1340,-480],[1340,440],[-60,440],[-52,325],
   [86,337],[121,338],[185,319],[203,306],[205,292],[204,248],[203,233]]
 return poly(west).intersection(admin)
aliases={"Triq Kristofru":"St Christopher Street","Triq San Kristofru":"St Christopher Street",
 "Triq Nofsinhar":"South Street","Triq San Pawl":"St Paul Street","Triq San Ġwann":"St John Street",
 "Triq Santa Luċija":"St Lucia Street","Triq San Duminku":"St Dominic Street","Triq Sant' Ursola":"St Ursula Street",
 "Triq il-Papa Piju V":"Pope Pius V Street","Triq id-Dejqa":"Strait Street","Triq il-Fran":"Old Bakery Street",
 "Triq il-Punent":"West Street","Triq il-Mediterran":"Mediterranean Street","Triq l-Isptar":"Hospital Street",
 "Triq il-Mitħna":"Windmill Street","Triq it-Tramuntana":"North Street","Triq San Nikola":"St Nicholas Street",
 "Triq San Bastjan":"St Sebastian Street","Triq San Ġużepp":"St Joseph Street","Triq Marsamxett":"Marsamxett Street",
 "Triq il-Batterija":"Battery Street","Triq San Mark":"St Mark Street","Triq San Patrizju":"St Patrick Street",
 "Triq l-Assedju l-Kbir":"Great Siege Road","Triq il-Karrijiet":"Carts Street",
 "Triq San Żakkarija":"St Zachary Street","Triq il-Kavallier San Ġwann":"St John Cavalier Street",
 "Triq il-Vitorja":"Victory Street","Triq tal-Karmnu":"Carmel Street","Triq il-Gendus":"Bull Street",
 "Triq l-Għajn":"Fountain Street","Xatt Lascaris":"Lascaris Wharf","Xatt il-Barriera":"Barriera Wharf",
 "Misraħ Sant' Iermu":"St Elmo Square","Triq San Mikiel":"St Michael Street","Triq Sant' Andrija":"St Andrew Street"}
def run():
 if sys.argv[1].endswith('.json'):nodes,ways,areas=json.loads(Path(sys.argv[1]).read_text())
 else:
  data=Belt();data.apply_file(sys.argv[1],locations=True)
  nodes,ways,areas=data.n,data.w,data.areas
 dtm,dsm=map(native,sys.argv[2:4])
 core=json.loads(subprocess.check_output(['node','--input-type=module','-e',
  "import * as c from './src/historicCore.js';import {ditchCuts,fortBlocks} from './src/fortPlan.js';console.log(JSON.stringify({...c,ditchCuts,fortBlocks}))"]))
 admin=poly(next(r for i,t,r in areas if i==7510580))
 walk=limits(admin,core['roamOutline'])
 assert walk.geom_type=='Polygon'
 historic=poly(core['roamOutline'])
 blocks=json.loads(Path('src/blocks.json').read_text())
 omitted={i for i,*_ in blocks['blocks']}|custom
 occupied=s.union_all([poly(r)for r in core['roamBlocks']]+[poly(r)for r in core['fortBlocks']])
 # Several land-use relations cross a mapped stair or tunnel. Retain the
 # public link, trimming the infill and leaving the elevated bridge overhead.
 waysById={i:r for i,t,r in ways}
 cut={342702021:[(699410938,1.93),(699410939,2.03),(983293662,2.11)],
      21868423:[(1026529109,2.05)],400118215:[(24412683,3.07)]}
 lots=[]
 for group in ['building','landuse']:
  for i,t,r in ways+areas:
   if i in omitted or len(r)<4 or r[0]!=r[-1]:continue
   if group=='building' and t.get('building') in (None,'roof','no'):continue
   if group=='landuse' and (t.get('building') or t.get('landuse') not in ('commercial','residential')):continue
   parcel=poly(r)
   if parcel.area<6 or not admin.covers(parcel.representative_point()):continue
   # Some land use ways trace an entire block, including surveyed churches
   # or separate terraces already present. Subtract those first.
   rest=parcel.difference(occupied)
   # At Mandraġġ (21868423) and Battery Street (342702021) the residential
   # boundary extends past the mapped walls. Measure coverage before cutting
   # streets so a road cannot make an unmapped block appear fully surveyed.
   mostly_mapped=group=='landuse' and rest.area<=.25*parcel.area
   for way,width in cut.get(i,[]):
    rest=rest.difference(s.LineString(waysById[way]).buffer(width,quad_segs=2))
   for g in parts(rest):
    if g.area<9 or g.area<.02*parcel.area:continue
    # Skip only residual strips too narrow to contain a 3 m diameter circle.
    # Keep every explicit building and any deeper infill on the same parcel.
    if mostly_mapped and g.buffer(-1.5).is_empty:continue
    q=s.Polygon(g.simplify(.16).exterior).buffer(0)
    if q.geom_type!='Polygon' or q.area<8:continue
    if historic.contains(q.representative_point()):continue
    points=ring(q)
    # North Street at Merchants. The inferred parcel flares across the
    # carriageway. Follow the 2018 roof edge through the last two houses.
    if i==261426803:
     points=[[905.85,100.27] if p==[910.36,100.27] else p for p in points]
    # St Elmo Square. The residential land-use line includes the pavement.
    # The 2018 DSM has a sharp roof edge about 5 m inside that line.
    if i==908814595:
     revised={(976.06,40.01):[970.57,39.92],(966.72,2.21):[961.37,2.26]}
     points=[revised.get(tuple(p),p) for p in points]
    # The mapped edge of the Bavarian auberge includes a strip of road.
    # Intersect the 2018 DSM roof break with the two end elevations.
    if i==33506481:
     revised={(770.69,-180.4):[764.98,-178.08],(760.51,-227.59):[756.96,-226.58]}
     points=[revised.get(tuple(p),p) for p in points]
    # West Street. Align Pilar's party walls with the adjoining houses
    # and the Auberge of Aragon. Set back the Bavière approach to the
    # 2018 roof break. Preserve edge numbers for the measured elevations.
    if i in (139435728,298475116,298475111):
     revised={(639.32,-227.77):[637.25,-228.98],(652.37,-227.87):[648.45,-228.46],
              (651.99,-258.18):[648.12,-258.18],(638.95,-258.07):[636.94,-258.07],
              (654.46,-260.71):[648.1,-260.71],(654.01,-228.43):[648.45,-228.46],
              (748.4,-234.4):[745.36,-234.08],(745.4,-249.22):[742.77,-249.27]}
     points=[revised.get(tuple(p),p) for p in points]
    if len(points)<3:continue
    lots.append([i,t.get('building','inferred'),name(t),points])
   if group=='building':continue
  if group=='building':occupied=s.union_all([occupied]+[poly(v[3]) for v in lots])
 solids=s.union_all([occupied]+[poly(v[3]) for v in lots])
 # Keep the main street façade positions and separately estimate a roof
 # profile from returns just behind each façade rather than a block mean.
 openings=[];fronts=[]
 for idx,(i,kind,label,points) in enumerate(lots):
  faces=[]
  for j,((x,z),(u,v)) in enumerate(zip(points,points[1:]+points[:1])):
   length=hypot(u-x,v-z)
   if length<2:continue
   c=(u-x)/length;d=(v-z)/length
   offset=lambda a,b:(x+c*a-d*b,z+d*a+c*b)
   if all(solids.contains(s.Point(offset(length*a,.92))) for a in [.17,.47,.81]):continue
   count=max(1,round(length/4.1));eaves=[]
   for k in range(count):
    m=length*(k+.5)/count
    heights=[sample(dsm,*offset(m+shift,-depth)) for depth in [2.8,5.6] for shift in [-.85,.85]]
    eaves.append(int(np.median(heights))-sample(dtm,*offset(m,1.45)))
   faces.append([j,eaves]);fronts.append((idx,j,s.LineString([[x,z],[u,v]])))
  lots[idx].append(faces)
 # Keep names on their actual street as recorded, with no invented business
 # names. A node describes a tenancy, not an exact doorway width or sign.
 for i,t,point in nodes:
  cat=t.get('shop') or t.get('amenity') or t.get('tourism')
  if not name(t) or not cat or cat in ('no','vacant','artwork','bench','vending_machine','waste_basket','toilets','parking','attraction','viewpoint','information'):continue
  pos=s.Point(point)
  if not walk.contains(pos) or historic.contains(pos):continue
  idx,j,line=min(fronts,key=lambda e:e[2].distance(pos))
  if line.distance(pos)>12:continue
  openings.append([i,name(t),cat,point,idx,j,round(line.project(pos),2)])
 streets=[];gardens=[];trees=[];walls=[]
 for i,t,r in ways:
  if len(r)<2:continue
  path=s.LineString(r)
  if not path.intersects(walk):continue
  if t.get('leisure') in ['park','garden'] or t.get('landuse')=='grass':
   if len(r)>3 and poly(r).area>24 and not historic.contains(poly(r).centroid):gardens.append([i,ring(poly(r).simplify(.21))])
  if not t.get('highway') or t.get('area')=='yes' or t.get('access') in ('no','private') or t.get('foot')=='no':continue
  if name(t) in ['Neptune\'s Court',"Prince Alfred's Court","Lascaris War Rooms Access","Lift tal-Barrakka","Il-Fossa tal-Belt Valletta"]:continue
  if not name(t) and t['highway'] not in ('steps','footway','pedestrian','path'):continue
  for section in parts(path.intersection(walk.buffer(-.65))):
   if section.length<2.5 or section.geom_type!='LineString':continue
   label=aliases.get(name(t),name(t))
   surface=t.get('surface','asphalt' if t['highway'] in ('residential','tertiary','unclassified') else 'paving_stones')
   streets.append([i,label,t.get('name',''),t['highway'],surface,pts(section.simplify(.23))])
 for i,t,loc in nodes:
  if t.get('natural')=='tree' and walk.contains(s.Point(loc)) and not historic.contains(s.Point(loc)):trees.append(loc)
 # Store quantised terrain at 4 m intervals. The client interpolates the
 # corresponding triangles. Median sampling rejects small edge returns.
 x0,z0,cols,rows=-184,-448,379,220
 elevation=bytearray()
 for j in range(rows):
  for i in range(cols):elevation.append(sample(dtm,x0+4*i,z0+4*j,2))
 result=dict(source=blocks['source'],timestamp=blocks['timestamp'],license=blocks['license'],
  terrainSource="Planning Authority, Malta · 2018 DTM and DSM, CC BY 4.0",boundary=7510580,
  peninsula=ring(admin),outline=ring(walk),lots=lots,shops=openings,streets=streets,
  parks=gardens,trees=trees,raster=[x0,z0,4,cols,rows,base64.b64encode(elevation).decode()])
 print('lots',len(lots),'faces',len(fronts),'outlets',len(openings),'streets',len(streets),'parks',len(gardens),'trees',len(trees),'perimeter',len(result['outline']))
 Path('src/peninsula.json').write_text(json.dumps(result,separators=(',',':'),ensure_ascii=False)+'\n')
if __name__=='__main__':run()
