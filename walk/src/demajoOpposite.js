import * as T from 'three'
import {surface,glass} from './storefront.js'
import {frame} from './theatreStreet.js'
import {entry,returns} from './christopher.js'

// The last part of the western wall, beyond the bookshop at Strait Street.
// VAL 1863 resolves the paired projecting bays, their lower loggias and
// the row of shallow lintels on the top storey. The lower shop widths and
// finishes are estimates. All heights are absolute except at entrances.
const cream='light',stone='stone',old='dark',brass=0xae9362,coal=0x373733
const green=0x3a5149,clay=0x806a58,dust=0xc5b9a0,both=[-1,1]
const entries=[
  [18.534,2.414,.747,2.639],[22.916,1.371,.514,2.783],[26.883,2.622,.829,2.876],
  [30.26,1.389,.593,2.795],[34.167,1.441,.531,2.864],[38.262,2.778,.972,3.019]
]
export const oppCuts=entries.map(([centre,width,depth,height])=>({centre,width,depth,height}))
const pane=['ak-gallery',500,373,[306,122,336,122,339,145,308,145]]
const dark=['ak-gallery',500,373,[164,122,193,122,193,145,164,145]]
const faded=['ak-madonna',374,500,[325,349,369,345,369,493,333,497]]
const blade=['ob-scappi',500,373,[306,93,327,86,327,142,305,149]]

function wire(f,points,r=.014,c=coal){
  const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
  f.solid(0,0,0,new T.TubeGeometry(path,Math.max(points.length*2,8),r,5),c)
}
function sill(f,x,y,b,d=.287){
  f.box(x,y-.083,d*.399,b-.092,.132,d*.751,stone)
  f.box(x,y-.028,d*.494,b,.069,d,cream)
}
function balance(w,f){
  // Reuse one turned profile on every exposed parapet. The square ends
  // sit inside the coping and plinth. Expanded balconies share no walls.
  const section=[[.094,.01],[.099,.069],[.072,.104],[.095,.17],[.101,.216],
    [.083,.275],[.046,.369],[.044,.457],[.069,.496],[.056,.525],[.094,.55],[.094,.604]]
  const lathe=new T.LatheGeometry(section.map(a=>new T.Vector2(...a)),9)
  const points=[]
  function rail(x,y,d,span,side=false){
    const n=Math.max(2,Math.floor((span-.111)/.249))
    for(let i=0;i<n;i++){
      const a=span*((i+.5)/n-.5)
      points.push([...f.at(x+(side?0:a),d+(side?a:0)),y+.137])
    }
    for(const [v,h,b,m]of [[.087,.166,.169,stone],[.761,.109,.184,cream],[.829,.046,.222,0x9d8e79]])
      f.box(x,y+v,d,side?b:span,h,side?span:b,m)
  }
  function finish(){
    const mesh=new T.InstancedMesh(lathe,w.mats.light,points.length),matrix=new T.Matrix4()
    for(const [i,[x,z,y]] of points.entries())mesh.setMatrixAt(i,matrix.makeTranslation(x,y,z))
    mesh.name='Stone balusters opposite Demajo House'
    mesh.matrixAutoUpdate=false;mesh.castShadow=mesh.receiveShadow=true
    mesh.computeBoundingSphere();w.scene.add(mesh)
    const {center,radius}=mesh.boundingSphere
    w.tick(()=>{if(w.camera)mesh.visible=Math.hypot(center.x-w.camera.position.x,center.z-w.camera.position.z)<radius+135})
  }
  return {rail,finish}
}
function pairedDeck(f,turn,x,y,b,leftReturn,rightReturn,low=false){
  const d=low?.827:1.018
  f.box(x,y-.104,d*.496,b+.112,.207,d+.14,stone)
  f.box(x,y-.027,d*.507,b+.154,.064,d+.185,cream)
  f.box(x,y-.239,d*.474,b+.052,.081,d+.063,0xc5ab86)
  // Broad stepped blocks, three per balcony, clearly legible in VAL 1863.
  for(const i of [-1,0,1]){
    const u=x+i*(b*.5-.158)
    for(const [v,h,a,w]of [[.316,.147,1,.271],[.441,.119,.842,.225],[.572,.152,.624,.205]])
      f.box(u,y-v,a*d*.486,w,h,a*d,stone)
  }
  const l=x-b/2,r=x+b/2
  for(const u of [l,r]){
    f.box(u,y+.374,d,.243,.773,.238,stone)
    f.box(u,y+.789,d,.291,.126,.266,cream)
    f.box(u,y+.11,d,.292,.219,.262,stone)
  }
  turn.rail(x,y,d,b-.213)
  for(const [u,present]of [[l,leftReturn],[r,rightReturn]])if(present)turn.rail(u,y,(d+.019)*.5,d-.204,true)
}
function casement(f,x,y,b,h,m,mode=0,base=.012){
  f.box(x,y+h/2,base+.037,b+.047,h+.044,.067,0x383634)
  if(mode===1)surface(f,blade,x,y,base+.079,b-.019,h-.023)
  else surface(f,mode===2?dark:pane,x,y,base+.079,b-.019,h-.023)
  frame(f,x,y+h/2,base+.118,b,h,.063,m,.08)
  f.box(x,y+h/2,base+.124,.062,h,.069,m)
  f.box(x,y+h*.716,base+.121,b,.048,.062,m)
  if(mode===1){
    f.box(x,y+h*.393,base+.144,b,.072,.071,m)
    for(let i=0;i<5;i++)f.box(x,y+h*(.082+i*.178),base+.137,b,.014,.051,m)
  }else f.box(x,y+h*.378,base+.113,b,.035,.049,m)
  for(const s of both)f.box(x+s*(b/2+.079),y+h/2,.071,.149,h+.219,.16,cream)
  f.box(x,y+h+.065,.067,b+.321,.16,.138,stone)
  sill(f,x,y,b+.352,.247)
}
function condenser(f,x,y){
  f.box(x,y,.33,.918,.696,.481,0xc6c5b7)
  f.box(x-.097,y,.573,.625,.601,.021,0x3c433d)
  for(let k=-5;k<=5;k++)f.box(x-.097,y+k*.053,.592,.617,.019,.031,0xb0b2aa)
  for(const s of both){
    f.box(x+s*.347,y-.368,.27,.046,.067,.629,0x827a6f)
    f.box(x+s*.347,y-.448,.083,.055,.314,.071,0x797367)
  }
  wire(f,[[x+.381,y+.038,.318],[x+.605,y+.009,.24],[x+.613,y-.565,.151],[x+.583,y-.742,.116],[x+.147,y-.797,.117]],.026,dust)
}
function premise(w,f,i){
  const v=entries[i],[x,b,d,h]=v,y=returns(f,v),z=.059-d
  for(const s of both)f.box(x+s*(b+.178)/2,y+h/2,.086,.186,h+.368,.164,stone)
  sill(f,x,y+h+.179,b+.541,.263)
  f.box(x,y+.071,.104,b+.27,.228,.271,cream)
  w.block(...f.at(x,.146),b+.427,.312,f.yaw)
  f.box(x,y+h/2,z,b,h,.083,coal)
  if(i===0||i===5){
    surface(f,faded,x,y+.109,z+.052,b-.074,h-.281)
    for(let j=0;j<27;j++)f.box(x,y+.114+(h-.327)*(j/26),z+.088,b-.08,.012,.039,i?0x594b43:0x776051)
    for(const s of both)f.box(x+s*(b-.099)/2,y+h/2,z+.11,.093,h,.126,i?green:clay)
    f.box(x,y+.156,z+.097,b-.063,.135,.109,coal)
    f.box(x,y+.181,z+.182,.151,.076,.045,0x997747)
    f.box(x,y+h-.122,z+.193,b,.242,.338,i?green:clay)
    for(const s of both)f.box(x,y+h-.121+s*.089,z+.376,b,.045,.057,i?0x273d31:0x675649)
  }else{
    // An unlettered glazed lobby. The shuttered premises have no invented
    // brand names or merchandise, and the glass has no through route.
    for(const s of both){
      const u=x+s*b*.239
      f.box(u,y+h*.317,z+.152,b*.446,h*.576,.16,green)
      frame(f,u,y+h*.33,z+.244,b*.386,h*.443,.041,0x283d32)
      surface(f,dark,u,y+.725,z+.258,b*.412,h-1.101)
      f.box(u,y+.431,z+.236,b*.417,.643,.052,green)
      frame(f,u,y+.432,z+.278,b*.36,.456,.04,0x233930)
      for(const t of [.748,h-.363,h-.181])f.box(u,y+t,z+.291,b*.478,.071,.069,green)
      f.box(u-s*b*.168,y+1.101,z+.343,.036,.481,.071,brass)
      glass(w,f,u,y+.76,z+.283,b*.411,h-1.16)
      f.box(x+s*b*.461,y+h/2,z+.164,.126,h,.341,green)
    }
    f.box(x,y+h/2,z+.247,.123,h,.146,green)
    f.box(x,y+h-.195,z+.143,b,.356,.314,green)
  }
}
function vent(f,x,y,b,h){
  f.box(x,y+h/2,.053,b,h,.079,0x34332e)
  frame(f,x,y+h/2,.11,b+.115,h+.123,.091,0xc3aa82)
  for(let j=-2;j<=2;j++)f.box(x+j*b/5,y+h/2,.144,.023,h,.033,coal)
  for(const t of [.18,.77])f.box(x,y+t*h,.148,b,.024,.033,coal)
}
export function demOpposite(w,f,top){
  const a=16,b=f.L,span=b-a,x=(a+b)/2,baluster=balance(w,f)
  for(let i=0;i<entries.length;i++){
    const v=entries[i],[u,width]=v
    if([0,2,5].includes(i))premise(w,f,i)
    else{
      entry(f,v,[0,green,0,clay,0x4b514b][i],true)
      f.box(u,f.grade(u)+.046,.093,width+.197,.228,.242,cream)
      w.block(...f.at(u,.127),width+.218,.277,f.yaw)
      for(let j=0;j<3;j++)f.box(u+width*.5+.33,f.grade(u)+1.392+j*.135,.111,.218,.117,.088,0x786855)
    }
  }
  const base=top-11.224
  for(const u of [16.324,24.352,32.109,b-.34]){
    const low=f.grade(u)-.347
    f.box(u,(low+top)/2,.067,.456,top-low,.144,stone)
    f.box(u,low+.605,.098,.532,1.263,.208,old)
    sill(f,u,top-.335,.628,.386)
  }
  for(const [i,u] of [20.117,28.233,36.576].entries()){
    // The lower pair is a recessed double loggia. Above it are two
    // separate flights of open balconies. The uppermost row is flush.
    const half=i===2?1.676:1.491
    for(const side of both){
      const t=u+side*half
      const floor=i===0?base:base-.098*i
      for(const [j,Y] of [floor,floor+2.903,floor+5.896].entries()){
        if(j===0){
          f.box(t,Y+1.266,.04,half*2-.08,2.625,.07,0x917653)
          f.box(t,Y+2.445,.28,half*2,.146,.554,stone)
        }
        casement(f,t,Y+.037,j===0?1.435:1.208,j===0?2.307:2.166,(i+j)%2?dust:green,j===1&&side>0?1:2,j?.014:.093)
        pairedDeck(f,baluster,t,Y,half*2-.146,side<0,side>0,j===0)
        if(!j){
          for(const k of [side,0]){
            const q=k===0?u:t+side*(half-.097)
            if(side>0&&!k)continue
            f.box(q,Y+1.333,.435,.231,2.74,.882,stone)
            f.box(q,Y+2.459,.444,.291,.151,.933,cream)
          }
        }
      }
      casement(f,t,top-2.434,1.092,1.553,side===1?dust:green,(i+(side===1?1:0))%3)
      sill(f,t,top-.682,1.523,.337)
      f.box(t,top-.81,.092,1.304,.073,.187,old)
      if(i===2||i===1&&side>0){
        const y=base-3.119
        vent(f,t,y+.129,1.181,1.469)
        sill(f,t,y+1.81,1.547,.269)
      }
    }
  }
  casement(f,40.465,base+3.25,.805,1.649,0x505454,1)
  for(const t of [base+.259,base+6.034])vent(f,40.484,t,.696,1.36)
  for(const u of [20.917,24.637,31.898,35.935])vent(f,u,f.grade(u)+1.424,.642,1.166)
  for(const [y,h,d,m]of [[top-.069,.133,.296,cream],[top-.254,.161,.193,stone],
    [top-2.641,.093,.308,cream],[top-2.767,.181,.193,stone],[base-.227,.143,.225,old]])
    f.box(x,y,d*.423,span,h,d,m)
  condenser(f,24.341,base+4.028)
  for(const u of [16.266,32.211,40.997]){
    const y=f.grade(u)-.07
    f.column(u,(top+y-.429)/2,.172,.061,.065,top-y-.429,0x796e61)
    for(let k=y+.373;k<top-.468;k+=2.289)f.column(u,k,.172,.087,.087,.092,0x574d41)
  }
  wire(f,[[16.037,base-.317,.197],[17.06,base-.461,.163],[22.751,base-.619,.193],[24.216,base-.452,.17],[28.049,base-.633,.168],[32.165,base-.48,.183],[37.384,base-.74,.186],[b-.04,base-.41,.185]],.023)
  wire(f,[[31.929,top-.029,.246],[32.114,top-1.368,.242],[31.879,top-2.522,.244],[32.115,top-3.196,.241],[32.158,base+2.797,.21]],.019,0xc2baa9)
  baluster.finish()
}
