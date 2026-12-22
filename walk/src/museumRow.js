import {paulShipwreckCuts} from './paulShipwreck.js'
import {gangCuts} from './gangBlock.js'
import {lowerMelitaCuts} from './melitaLower.js'
import {descentCuts} from './melitaDescent.js'
import {melitaBlockCuts} from './melitaBlock.js'
import {melitaCrest,crestCuts} from './melitaCrest.js'
import {melitaFortySeven,melitaFortySevenCuts} from './melitaFortySeven.js'
import {museumMelita,museumMelitaCuts,museumMelitaRoof} from './museumMelita.js'
import {johnApproach,johnApproachCuts} from './johnApproach.js'
import {zacharyWest,zacharyWestRoof,zacharyWestCuts} from './zacharyWest.js'
import {zacharySouth,zacharySouthRoof,zacharySouthCuts} from './zacharySouth.js'
import {savoyShops,savoyCuts,savoyRoof} from './savoy.js'
import {johnSquare,johnSquareCuts,johnSquareRoof} from './johnSquare.js'
import {francis,francisCuts} from './francis.js'
import {provenceCuts,melitaCuts,provenceEastCuts} from './provence.js'
import {melitaNorth,melitaNorthCuts} from './melitaNorth.js'
import {melitaEast,melitaEastCuts} from './melitaEast.js'
import {melitaWest,melitaWestCuts,melitaWestTop,melitaAgius} from './melitaWest.js'
import {zachary,zacharyCuts,zacharyRoof} from './zachary.js'
import {cathedralSquare,cathedralSquareCuts} from './cathedralSquare.js'
import {melitaRolexReturn,melitaShops,melitaShopsCuts,melitaShopsTop} from './melitaShops.js'
import {kingsOwn,kingsCuts} from './kingsOwn.js'

// Heights in the walk's absolute reference frame. The high block above
// Carts Street ends on a lower parapet over the pharmacy at St John.
const roof=new Map([
  [730422131,3.41],[730430041,15.55],[33808115,14.2],[31233115,16.77],[540662451,16.48],
  [547689934,16.21],[547689935,16.58],[547689938,16.65]
])
export const republicHeights=id=>johnSquareRoof(id)??savoyRoof(id)??roof.get(id)??melitaShopsTop(id)??melitaWestTop(id)??zacharyRoof(id)??zacharyWestRoof(id)??zacharySouthRoof(id)??museumMelitaRoof(id)

export function republicCuts(id,e,L){
  if(id===33459935&&e===5)return paulShipwreckCuts
  if(id===730430042||id==='W6'||id==='W7')return gangCuts(id,e)
  if(id===551049888||id===1224769966||e===1&&(id===551049430||id===551049429||id===551048892))
    return lowerMelitaCuts(id,e,L)
  if(id==='W5'||id===540667356||id===1224769967)return descentCuts(id,e)
  if(id===6061483||id===404358695)return melitaBlockCuts(id,e,L)
  if(id===730422131&&e===3)return crestCuts
  if(id===730430040&&e===8)return melitaFortySevenCuts
  if(id===31233115)return e===1?provenceCuts(L):e===0?melitaCuts(L):undefined
  if(id===540662452&&e===5)return provenceEastCuts(L)
  const arches=cathedralSquareCuts(id,e,L)
  if(id===540662453&&e===10)return [...arches,...johnApproachCuts(id,e,L),...melitaShopsCuts(id,e,L)]
  if(id===730430041&&e===4)return [...johnApproachCuts(id,e,L),...arches]
  return museumMelitaCuts(id,e)??zacharyWestCuts(id,e)??zacharySouthCuts(id,e)??arches??zacharyCuts(id,e)??melitaNorthCuts(id,e,L)??melitaEastCuts(id,e)??melitaWestCuts(id,e,L)??
    johnSquareCuts(id,e)??savoyCuts(id,e)??francisCuts(id,e)??kingsCuts(id,e)??melitaShopsCuts(id,e,L)
}

export function republicFacades(w,f,id,e,top){
  if(id===730422131&&e===3){melitaCrest(w,f,top);return true}
  if(id===730430040&&e===8){melitaFortySeven(w,f,top);return true}
  if(museumMelita(w,f,id,e,top))return true
  if(id===547689938&&e===4)melitaAgius(w,f,top)
  if(id===540662453&&e===10)melitaRolexReturn(w,f,top)
  if(id===540662453&&e===10||id===730430041&&e===4)johnApproach(w,f,id,e,top)
  return zacharyWest(w,f,id,e,top)||zacharySouth(w,f,id,e,top)||
    cathedralSquare(w,f,id,e,top)||zachary(w,f,id,e,top)||melitaEast(w,f,id,e,top)||
    melitaWest(w,f,id,e,top)||melitaNorth(w,f,id,e,top)||
    johnSquare(w,f,id,e,top)||savoyShops(w,f,id,e,top)||francis(w,f,id,e,top)||kingsOwn(w,f,id,e,top)||melitaShops(w,f,id,e,top)
}
