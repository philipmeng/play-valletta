import {infirmaryCoastGrade} from './infirmaryCoastGrade.js'
import {barrieraGrade} from './barrieraGrade.js'
import {liesseGrade} from './liesseGrade.js'
import {lascarisGrade} from './lascarisGrade.js'
import {mandraggGrade} from './mandraggGrade.js'

// Local profiles where the 4 m survey straddles a retaining wall or a
// tunnel. Stations are [x,z,level] in the same local datum as coast.js.
// The levels interpolate between intact samples on the same street, with
// shared landings at junctions. They are estimates, not surveyed kerbs.
const cells=new Map()
function profile(halfWidth,fade,points){
  const radius=halfWidth+fade
  for(let i=1;i<points.length;i++){
    const [x,z,y]=points[i-1],[u,v,h]=points[i],dx=u-x,dz=v-z
    const s={x,z,y,dx,dz,dy:h-y,length2:dx*dx+dz*dz,halfWidth,fade,r2:radius*radius}
    for(let a=Math.floor((Math.min(x,u)-radius)/16);a<=Math.floor((Math.max(x,u)+radius)/16);a++){
      for(let b=Math.floor((Math.min(z,v)-radius)/16);b<=Math.floor((Math.max(z,v)+radius)/16);b++){
        const key=a+128*b
        if(!cells.has(key))cells.set(key,[])
        cells.get(key).push(s)
      }
    }
  }
}

// Upper and lower roads along the Lascaris defences occupy different
// terraces. The middle of Lascaris Wharf passes underneath a high bank.
profile(2.2,5,[[212.52,293.4,3.77],[230.62,288.94,-1.55],[231.16,276.5,-4.2],
  [260,270.8,-9.3],[301.69,262.55,-17.4],[336.68,255.24,-20.6],[344.66,251.89,-21.9]])
profile(2.1,5,[[213.06,262.64,5.48],[244.15,256.35,2.7],[290.8,249.7,-13.97],[302.57,250.91,-16.31]])
profile(2,4.9,[[244.48,240,4.72],[244.15,256.35,2.7]])
profile(2.1,5.6,[[241.98,341.48,-32.5],[244.5,304.46,-29.3],[239.39,288.27,-28.5],
  [266.6,281.35,-28.35],[316.59,268.62,-30.4],[337.2,271.56,-31],[341.53,275.69,-31.5]])
// The pedestrian cut at the end of Sant' Anton and the quay footway
// both run through the retaining banks, below the sampled ground above.
profile(1.2,5.2,[[212.52,293.4,3.77],[211.85,298.81,2.1],[217.12,312.87,-4.5],
  [218.39,318.34,-7.1],[208.8,321.96,-7.7]])
profile(1.1,4,[[211.74,285.55,4.67],[229.4,283.39,-2.68],[231.16,276.5,-4.2]])
profile(1.2,5.3,[[344.03,261.16,-26.85],[337.2,271.56,-31],[331.87,283,-32.66]])
profile(1.25,6.4,[[251.64,347.63,-42.46],[236.71,359.32,-43.34],
  [224.9,359.96,-43.52],[223.99,366.82,-43.8]])
profile(3.4,11,[[167.8,371,-45],[194.6,367.98,-44.7],[223.99,366.82,-43.8],
  [238.57,364.22,-43.6],[248.84,357.43,-42.9],[253.22,350.55,-42.45],[263.21,349.98,-42.45]])
// The single walkable surface cannot represent both the Battery Street
// bridge and the Liesse passage underneath. Share an intermediate level
// at the crossing so both approaches remain continuous.
profile(2,5,[[377,246.15,-25.4],[357.17,245.61,-23.0],[352.18,255.42,-23.6],
  [341.53,275.69,-30.8],[339.15,281.05,-32.07]])
profile(2,5,[[344.66,251.89,-21.9],[352.18,255.42,-23.6],[360.78,259.46,-21.05]])
profile(1.35,4.1,[[372.2,281.35,-29.3],[405.3,285.05,-33.1],[422,286.92,-37.0],
  [434.07,288.27,-41.65],[440.26,295.53,-45.75]])
// Continue the rising quay to the landing at the Siege Bell. The garden
// above it has its own level and masonry face.
profile(3.3,8.5,[[633,331.44,-45.2],[654.89,339.43,-44.7],[699.74,358.77,-35.25],
  [741.45,385.57,-24.85],[749.95,387.51,-23.3],[754.57,385.83,-22.95],[761.7,382.36,-22.6]])
// At the foot of St Sebastian Street the upper road is on the rampart.
// Keep the Fountain Street junctions on the lower side of the wall.
profile(2.2,5.4,[[820,-71.33,-30.6],[852.36,-72.3,-34.7],[910.56,-75.37,-39.5],
  [939,-77.34,-39],[957.9,-77.65,-37.9],[957.61,-57.71,-36.6]])
profile(2.1,5,[[852.71,-48.28,-33.4],[852.36,-72.3,-34.7]])
profile(2.1,5,[[907.98,-20.58,-29.35],[908.8,-35,-33.8],[909.48,-49.89,-38],[910.56,-75.37,-39.5]])
profile(1.65,5.8,[[970,-53.8,-35.7],[986,-55.1,-33.4],[1004.76,-55.27,-27.85],[1013.68,-55.87,-24.78]])
profile(2.1,5,[[748,-162.2,-34],[758.53,-162.18,-33.8],[763.53,-165.07,-33.3]])
// Keep the entrance landing at 3 St Anne's level between the two
// flights of St Joseph Street. Interpolate their end levels from the DTM.
profile(1.84,2.55,[[776.74,-43.15,-21.68],[779.83,-43.08,-21.95],
  [786.56,-42.81,-24.03],[790.73,-42.97,-24.065],[796.22,-43.27,-25.231],[798.59,-43.24,-25.32]])
// The last few metres beside the museum are below a retaining wall.
// Preserve the lower entrance level until the stairs turn the corner.
profile(1.35,3.45,[[264.48,-289.74,-27.86],[268.3,-297.25,-28.28],
  [272.3,-305.16,-28.41],[275.65,-301.27,-29.18],[279.67,-304.21,-29.89]])
// Tie the original survey to both sides of the crossing. stMarkGrade.js
// resolves the actual tunnel floor and Great Siege Road deck independently.
profile(2.1,5.5,[[292.4,-303.98,-31.55],[298.98,-302.44,-31],[306.77,-300.4,-30.5],
  [319.7,-297.01,-34.45],[339.41,-291.43,-38.65],[354.57,-287.5,-41.32],
  [368.06,-285.94,-43.14],[380.23,-287.27,-44.73],[388.7,-300.51,-46]])
// The quay road runs below the bastion. Keep the row of lower windows
// on St Mark Street in the same inclined plane as the pavement outside.
profile(1.34,3.6,[[340.26,-288.4,-38.83],[360.22,-283.72,-41.97]])
profile(1.43,3.28,[[346.77,-295.34,-40.75],[361.92,-290.5,-42.72]])
profile(1.59,3.3,[[348.55,-301.34,-45.45],[366.96,-296.06,-45.69]])
profile(2.46,4,[[336.88,-313.56,-45.53],[350.88,-307.33,-45.75],[385.26,-305.29,-46]])
profile(4.4,5,[[376.85,-308.96,-46.09],[386.21,-319.67,-46.18],[381.72,-333.12,-46.28]])
profile(3.8,5,[[362.31,-315.55,-46.05],[371.56,-321.05,-46.19],[381.72,-333.12,-46.28]])
profile(1.44,2.85,[[420.73,-315.57,-45.96],[454.35,-319.06,-45.97]])
profile(2.1,5,[[303.61,-287.76,-28.11],[307.42,-296.43,-29.75],
  [306.77,-300.4,-30.5],[305.3,-309.28,-28.95]])
profile(2,5,[[770.18,-278.59,-39],[776.14,-253.81,-41.4],[790.71,-257.66,-43.33]])
profile(2,5,[[776.14,-253.81,-41.4],[780,-238.65,-39],[785,-219.1,-39.6]])
profile(2.3,6,[[284.97,-366.82,-42.2],[313.91,-316.98,-37.16],[318.64,-304.56,-34.82],[319.7,-297.01,-34.45]])
profile(2.6,7,[[388.7,-300.51,-46],[403,-300.94,-45.75],[420,-303.73,-43.05],[437,-307.49,-42.55]])
profile(2,6,[[1042,-176,-45.5],[970.33,-125.06,-45.37]])
// Local breaks in the uphill streets between Marsamxett and Hastings.
profile(2.4,5,[[342.31,-60.59,-2.93],[342.35,-106.26,-15.2],[342.35,-128,-19.1],[342.35,-146,-20.7]])
profile(2,5,[[183.5,-291,-4.92],[199.46,-290.58,-4.29],[203.71,-303.42,-2.32]])
profile(2,5,[[186,-283.42,-7.55],[209.09,-283.45,-10.39],[215,-299.17,-10.94],[223.34,-321.37,-14.26]])

// Keep the pedestrian apron on the quay side of the escarpment. The
// last run passes below the former police station to the sea opening.
profile(1.324,2.993,[[326.97,-310.92,-44.762],[319.562,-316.684,-44.874],
  [315.055,-324.713,-45.085],[311.27,-334.02,-45.168],[306.06,-346.18,-44.962]])
profile(1.49,2.468,[[311.125,-335.56,-45.175],[315.293,-337.881,-45.238],
  [319.74,-340.472,-45.728],[324.309,-342.845,-46.326]])
profile(1.194,2.367,[[199.46,-290.58,-4.29],[197.452,-288.576,-5.834],[194.606,-285.824,-7.922],[201.721,-284.154,-9.461]])

function waterfront(x,z,level){
  if(z<0)return mandraggGrade(x,z,level)
  if(z<264)return infirmaryCoastGrade(x,z,level)
  if(x<232)return lascarisGrade(x,z,level)
  if(x<331)level=liesseGrade(x,z,level)
  return barrieraGrade(x,z,level)
}

export function streetLevel(x,z,level){
  const local=cells.get(Math.floor(x/16)+128*Math.floor(z/16))
  if(!local)return waterfront(x,z,level)
  let height=0,total=0,mix=0
  for(const s of local){
    const a=x-s.x,b=z-s.z
    const t=Math.max(0,Math.min(1,(a*s.dx+b*s.dz)/s.length2))
    const d2=(a-t*s.dx)**2+(b-t*s.dz)**2
    if(d2>=s.r2)continue
    const f=Math.max(0,(Math.sqrt(d2)-s.halfWidth)/s.fade)
    const strength=1-f*f*(3-2*f)
    const weight=strength/(.25+d2)
    height+=weight*(s.y+t*s.dy)
    total+=weight
    mix=Math.max(mix,strength)
  }
  return waterfront(x,z,total?level+(height/total-level)*mix:level)
}
