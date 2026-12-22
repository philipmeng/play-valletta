import test from 'node:test'
import assert from 'node:assert/strict'
import {grandTour} from '../src/grandTour.js'
import {along,dist} from '../src/route.js'
import {joinTour,advanceTour,tourCard,tourLength} from '../src/tourGuide.js'
import {guideSpeed} from '../src/motion.js'

for(const pace of [1,8])test('tour at '+pace+'× visits every landmark exactly once, with time to read',()=>{
  const tour=joinTour(grandTour.path[0],[])
  const seen=new Set(),time=new Map()
  let done=false,previous=0
  for(let n=0;n<30000&&!done;n++){
    done=advanceTour(tour,.089,guideSpeed(pace))
    assert.ok(tour.at>=previous&&tour.at-previous<=.089*guideSpeed(pace)+1e-8)
    const card=tourCard(tour)
    if(card.reading){
      seen.add(card.stage.title)
      time.set(card.stage.title,(time.get(card.stage.title)??0)+.089)
    }
    previous=tour.at
  }
  assert.ok(done)
  assert.equal(tour.at,tourLength)
  assert.deepEqual([...seen],grandTour.stops.map(s=>s.title))
  for(const [title,duration] of time)assert.ok(duration>=3,title)
})
test('a paused tour resumes on the same leg even where viewpoints share a path',()=>{
  for(let i=0;i<tourLength-1;i+=1.7){
    const view=along(i,grandTour.path)
    const tour=joinTour(view,[],i)
    assert.equal(tour.at,i)
    assert.ok(dist(along(tour.at,tour.points),view)<1e-5)
  }
})
test('joining from the street connects continuously and keeps the original destination',()=>{
  const view=along(75,grandTour.path)
  view.z+=.65
  const tour=joinTour(view,[])
  assert.ok(tour)
  assert.ok(dist(tour.points[0],view)<.001)
  assert.equal(tour.points.at(-1).d,tour.stages.at(-1).d)
  assert.ok(dist(tour.points.at(-1),grandTour.path.at(-1))<.0001)
  for(let i=1;i<tour.points.length;i++)assert.ok(tour.points[i].d>tour.points[i-1].d)
})
