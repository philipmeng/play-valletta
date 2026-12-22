import {test} from 'node:test'
import assert from 'node:assert/strict'
import {details,buildingGroups} from '../src/explore.js'
import {detailIndex} from '../src/mapControls.js'
import {streetPages,drawPreview} from '../src/detailChooser.js'

test('the first batch is small but search reaches every street in the original order',()=>{
  const search=detailIndex(buildingGroups,details)
  for(const term of ['', 'gallery', 'Theuma', 'Turġien', 'the-no-such-shop-zz']){
    const ids=search(term)
    const pages=[...streetPages(buildingGroups,new Set(ids))]
    const groups=pages.flat()
    assert.deepEqual(groups.flatMap(([,rows])=>rows.map(([i])=>i)),ids)
    // The long lower Republic Street group has 35 entries. It gets its
    // own batch so a second heading never interrupts one street.
    const size=page=>page.reduce((n,[,rows])=>n+rows.length,0)
    for(const page of pages)assert.ok(size(page)<=24||page.length===1)
    if(!term){
      assert.ok(pages.length>1)
      assert.ok(size(pages[0])<=24)
      assert.deepEqual(groups,buildingGroups)
    }
    if(term==='Theuma')assert.equal(details[pages[0][0][1][0][0]].slug,'theuma-house')
    if(term.endsWith('-zz'))assert.deepEqual(pages,[])
  }
})

function draw(web,materials){
  const calls=[]
  const canvas={getContext:()=>({drawImage:(...args)=>calls.push(args)})}
  drawPreview(canvas,'street',web,materials)
  assert.equal(calls.length,1)
  assert.deepEqual(calls[0].slice(5),[0,0,152,106])
  return calls[0]
}

test('hosted previews stay inside the selected tile and undo the square atlas stretch',()=>{
  const atlasImage={width:512,height:384}
  for(const [tile,aspect] of [[0,2],[6,.5],[11,1.5]]){
    const web={cols:4,size:128,atlasImage,files:{street:{tile,aspect}}}
    const [source,x,y,w,h]=draw(web)
    assert.equal(source,atlasImage)
    assert.ok(w<=128&&h<=128)
    assert.equal(x+w/2,128*(tile%4)+64)
    assert.equal(y+h/2,128*Math.floor(tile/4)+64)
    assert.ok(Math.abs(w*aspect/h-76/53)<1e-8)
  }
})

test('offline previews use the loaded photo without fetching it again',()=>{
  const image={width:1520,height:2010}
  assert.deepEqual(draw(undefined,{street:{map:{image}}}),[image,0,475,1520,1060,0,0,152,106])
})
