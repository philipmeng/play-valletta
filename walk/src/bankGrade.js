// The public route is below the roof of the counterguard. The first
// pedestrian passage joins Triton Square to the Laparelli walkway.
// Distances in metres measured from the two OSM tunnel portals.
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const court=-3.15
export function bankGrade(x,z,y){
  if(z<=74.1||z>=182.4||x<=-85||x>=-15)return y
  // Keep the roof and the bus-stand side on their own level. The eastern
  // cut-off follows the ditch parapet, a metre east of the buried path.
  const path=z<93.99?-22.92-(z-75.44)*.27008:z<121.79?-27.93-(z-93.99)*.31655:
    -36.73-(z-121.79)*.37986
  const l=ease((x-path+4.35+4.89*ease((z-84)/10))/2.6)
  const r=ease((path+4.52-x)/2.93)
  const west=ease((x+42.88+.34*(z-94))/3.21)
  const entry=ease((z-74.1)/1.34)*ease((133.23-z)/4.38)*r*
    Math.max(l,ease((z-88)/6.29)*west)
  const start=Math.max(0,Math.min(1,(z-75.44)/18.55))
  const bankRoad=court*start
  const cutoff=z<128.74?-39.37-(z-128.74)*.295:
    z<154?-39.37-(z-128.74)*.245:-45.56+(z-154)*1.337
  const side=Math.max(-82.12,z<145?-82.1+(z-129)*1.244:-62.19+.417*(z-145))
  const ne=ease((z-117.31-.308*(x+71))/4.656)
  // Clip the court at the exact line of the linking curtain. The passage
  // behind the magazine stays at court level, even though the buses are
  // several metres lower a short distance to the west.
  const curtain=ease((x+71.61+.67144*(z-114.51)+.60)/1.25)
  const passage=ease((z-114.51-.43083*(x+71.61)+2.7)/2.4)*
    ease((141-z)/6)*ease((-40-x)/4)*ease((z-109)/4)*ease((x+85)/3.35)
  const inner=curtain*Math.max(passage,ne*ease((x-side+2.12)/4.1)*
    ease((cutoff-x+3.392)/3.494)*ease((166.87-z)/7.151))
  // The long elevation of Binja Ġlormu Cassar turns away from the rotunda
  // into a lower side court. Fade behind its end retaining wall.
  const a=x+55.26,b=z-155.88,u=-.32165*a+.94688*b,d=.94688*a+.32165*b
  const terrace=ease((u+6.71)/5.11)*ease((28.621-u)/5.74)*ease((d+5.24)/4.22)*ease((14.689-d)/5.84)
  const courtMask=Math.max(inner,terrace)
  const level=court-.774*ease((u-1.526)/11.04)*terrace
  y+=(bankRoad-y)*entry
  return y+(level-y)*courtMask
}
