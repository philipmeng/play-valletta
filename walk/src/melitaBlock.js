// The two sides of Melita Street from Merchants to St Paul Street.
// The footprint alone joins several houses with very different rooflines.
import {paulMicallef,paulMicallefCuts} from './paulMicallef.js'
import {paulMettelina,paulMettelinaCuts,johnCafe,johnCafeCuts} from './paulMettelina.js'
import {melitaParisio,melitaParisioCuts} from './melitaParisio.js'
import {melitaClarks,melitaClarksCuts,melitaClarksCorner,melitaClarksCornerCuts} from './melitaClarks.js'
import {melitaCultural,melitaCulturalCuts,melitaCulturalReturn,melitaCulturalReturnCuts,melitaCulturalSpan} from './melitaCultural.js'
import {melitaChocolate,chocolateCuts} from './melitaChocolate.js'
import {melitaCastille,melitaCastilleCuts,melitaCastilleTop} from './melitaCastille.js'
import {melitaPaul,melitaPaulCuts} from './melitaPaul.js'

const west=6061483,east=404358695,clarksRoof=24.26
const buildings=[[0,19.26,clarksRoof],[19.26,26.27,12.24],[26.27,35.46,17.08]]
export function melitaBlockCuts(id,e,L){
  if(id===west){
    if(e===1)return [...melitaCastilleCuts,...melitaPaulCuts]
    if(e===2)return [...chocolateCuts,...melitaParisioCuts]
  }
  if(id===east){
    if(e===0)return [...melitaClarksCuts,...melitaCulturalCuts]
    if(e===1)return [...melitaCulturalReturnCuts,...paulMicallefCuts,...paulMettelinaCuts]
    if(e===2)return johnCafeCuts
    if(e===7)return melitaClarksCornerCuts(L)
  }
}

// Top of each street wall in the bridge datum. Deeper, higher rooms
// are set back from the galleries, particularly at St John Street.
export const paulNorthRoofs=[[melitaCulturalSpan,20.55,20.25],[20.55,29.70,18.30],
  [29.70,35.70,16.20],[35.70,41.37,12.20],[41.37,48,14.10],[48,55.5,15.22],
  [55.5,62.93,13.83],[62.93,66.33,17.96],[66.33,77.56,13.56],[77.56,Math.hypot(90.62,1.96),10.58]]

// Keep the original perimeter for walking. The boundary between two
// house roofs is never a second collision wall on a shop threshold.
export function melitaShell(w,id,ring,face,top,bottom,shell,returns,mass){
  const build=(outline,roof,perimeter=[])=>mass(w,outline,bottom,roof,shell,perimeter)
  if(id===west){
    const p=face(1),f=face(2),cuts=melitaBlockCuts(id,2),a=21.25,b=26.65
    const left=f.at(a),right=f.at(b),back=6.65,mid=3.45
    // The three pale balconies of Canberra House finish a storey below
    // the paired timber galleries. The survey places this seam at x217.6.
    const side=face(0),end=p.at(11.82),far=p.at(11.82,-18.63),wall=side.at(side.L-18.63)
    build([wall,ring[1],...returns(p,melitaCastilleCuts,melitaCastilleTop),end,far],melitaCastilleTop)
    build([ring[0],wall,far,end,...returns(p,melitaPaulCuts,top),ring[2],
      ...returns(f,cuts.filter(([u])=>u<a),top),left,f.at(a,-back),f.at(b,-back),right,
      ...returns(f,cuts.filter(([u])=>u>b),top),...ring.slice(3)],top,ring)
    // Two setbacks at the gift shop, between the taller adjoining bays.
    build([left,...returns(f,cuts.filter(([u])=>u>a&&u<b),18.30),right,
      f.at(b,-mid),f.at(a,-mid)],18.30)
    build([f.at(a,-mid),f.at(b,-mid),f.at(b,-back),f.at(a,-back)],21)
  }else{
    const f=face(0),p=face(1),m=face(7)
    // The final two old bays of Merchants Street belong to the tall
    // corner store. Meet its skew rear wall exactly on that division.
    const depth=(m.L-62.058)*2/7,joint=m.at(m.L-depth)
    const rear=u=>u===0?joint:f.at(u,-depth)
    const j=face(2),seam=melitaCulturalSpan,turn=77.56,back=5.32
    const cuts=melitaBlockCuts(id,1)
    build([rear(35.46),f.at(35.46),...returns(f,melitaCulturalCuts,top),
      ring[1],...returns(p,melitaCulturalReturnCuts,top),p.at(seam),p.at(seam,-back),
      p.at(29.7,-back),p.at(29.7,-13.2),p.at(turn,-13.2),p.at(turn,-j.L),
      ...ring.slice(4),joint],top,ring)
    for(const [a,b,h]of paulNorthRoofs){
      const outline=[p.at(a),...returns(p,cuts.filter(([u])=>u>a&&u<b),h),p.at(b)]
      if(a===turn)outline.push(...returns(j,johnCafeCuts.filter(([u])=>u<back),h),j.at(back))
      else outline.push(p.at(b,-back))
      build([...outline,p.at(a,-back)],h)
      if(a>=29.7&&a<turn)build([p.at(a,-back),p.at(b,-back),p.at(b,-13.2),p.at(a,-13.2)],
        a===48?17.12:Math.min(18.02,h+1.51))
    }
    for(const [a,b,h]of [[back,11.97,13.26],[11.97,j.L,12.31]])
      build([j.at(a),...returns(j,johnCafeCuts.filter(([u])=>u>a&&u<b),h),j.at(b),
        p.at(turn,-b),p.at(turn,-a)],h)
    for(const [a,b,h]of buildings){
      const cuts=melitaClarksCuts.filter(([u])=>u>a&&u<b)
      const outline=[f.at(a),...returns(f,cuts,h),f.at(b),rear(b),rear(a)]
      if(a===0)outline.push(...returns(m,melitaClarksCornerCuts(m.L),h))
      build(outline,h)
    }
  }
}

export function melitaFront(w,f,id,e,top){
  if(id===west&&e===2){
    melitaChocolate(w,f,top)
    melitaParisio(w,f,top)
  }else if(id===west&&e===1){
    melitaCastille(w,f,melitaCastilleTop)
    melitaPaul(w,f,top)
  }else if(id===east&&e===0){
    melitaClarks(w,f,clarksRoof)
    melitaCultural(w,f,top)
  }else if(id===east&&e===1){
    melitaCulturalReturn(w,f,top)
    paulMicallef(w,f,top)
    paulMettelina(w,f)
  }else if(id===east&&e===2){
    johnCafe(w,f)
  }else if(id===east&&e===7){
    melitaClarksCorner(w,f,clarksRoof)
    return false // Castellania still occupies the rest of Merchants Street.
  }else return false
  return true
}
