// A small hole in the building layer, between the two mapped party walls.
// The 2018 surface reaches 42–43 m here. VAL 72–74 and Panek's uphill
// view show an unbroken row. Extend only to the inner change of level.
// The negative key is local to the simulation, not an OpenStreetMap way.
export const paulInfill=[
  [756.02,160.61],[768.63,160.08],[768.58,151.72],[763.57,151.96],
  [760.95,151.99],[760.97,156.03],[756,156.03]
]
// A saved position must not reopen in the connected light wells behind the
// new front. Keep this mask inside the block, off the public pavements.
export const paulCourt=[
  [758.56,143.96],[770.78,143.95],[770.75,138.96],[774.7,138.82],
  [774.59,130.4],[783.21,130.39],[783.24,137.53],[781.81,137.52],
  [781.82,148],[780,151.71],[768.58,151.72],[763.57,151.96],
  [763.55,148.46],[758.58,148.46]
]
export const paulLot=[-1,'house','',paulInfill,[[0,[11,11.3,11.5]]]]
