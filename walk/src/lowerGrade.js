// The 2018 terrain & surface profiles both fall from 41 near Archbishop
// Street to 36 at St Christopher and 28 at St Dominic. Preserve the level
// of the existing palace square, smooth the metre-quantised samples, then
// taper the crossfall toward Strait Street. See planning/lower-republic.md.
const stations=[[600,0],[611,.39],[626,1.27],[644,2.42],[664,3.85],
  [680,4.97],[685,5.36],[701,7.42],[718,9.94],[737,12.79],[745,13.35],
  [761,15.93],[790,19.89],[804,20.76],[853,23.73],[930,27],[1082,29]]
const limit=t=>Math.min(1,Math.max(0,t))
export function descent(x,z){
  if(x<=600)return 0
  let i=1
  while(i<stations.length-1&&stations[i][0]<x)i++
  const [a,h]=stations[i-1],[b,k]=stations[i]
  const north=limit((-z-7)/55),south=limit((z-5)/49)
  const blend=limit((x-600)/75),east=limit((x-682)/60)
  return h+(k-h)*limit((x-a)/(b-a))+
    blend*(north*(4.97-1.63*east)-south*(1.16+1.6*east))
}

// Segments follow the individual walls, including the small kink at the
// church. +1 faces south. Kerbs drop at the two ends of each footway.
export const walks=[
  [602.68,-6.07,676.34,-5.39,1,1.52],[602.01,4.28,676.64,2.99,-1,1.66],
  [683.11,-5.89,708.04,-6.03,1,1.46],[708.04,-6.03,719.91,-5.73,1,1.46],
  [719.91,-5.73,739.07,-6.19,1,1.46],[682.98,2.33,738.27,1.89,-1,1.55],
  [745.96,-6.56,796.01,-6.71,1,1.43],[746.16,2.52,796.87,1.35,-1,1.83],
  [802.44,-7.26,848.2,-8.03,1,1.43],[803.08,1.39,848.4,1.2,-1,1.42],
  [855.9,-8.19,902.69,-8.66,1,1.42],[856.37,.18,903.47,.11,-1,1.35],
  [911.09,-8.72,942.9,-10.17,1,1.61],[911.65,1.72,946.31,2.71,-1,1.81],
  [949.65,2.37,961.37,2.26,-1,1.65],[948.4,-9.7,957.8,-10.34,1,1.54]
].map(([x,z,end,b,side,width])=>({x,z,end,side,width,slope:(b-z)/(end-x)}))
export function lip(x){
  if(x<799)return .109*limit(Math.min(Math.abs(x-602), Math.abs(x-679.6)-3, Math.abs(x-739), Math.abs(x-746), Math.abs(x-797))*.74)
  const edge=walks.find(s=>x>=s.x&&x<=s.end)
  return edge ? .102*limit(Math.min(x-edge.x,edge.end-x)*.82) : 0
}
export function footway(x,z){
  if(x<602||x>967||z< -13||z>8)return 0
  for(const s of walks){
    if(x<s.x||x>s.end)continue
    const d=(z-s.z-s.slope*(x-s.x))*s.side
    if(d>=-1&&d<=s.width+.14)return lip(x)*limit(.5+(s.width-d)/.28)
  }
  return 0
}
