// OpenStreetMap contributors, ODbL. Local X,Z in metres. The cut follows
// the counterscarp to the entrance, under the viaduct, then back along the
// inner defences. The two remote ends are closed inside the outer works.
export const northRim=[
  [1097.49,-56.59],[1082.49,-40.5],[1078.18,-45.73],[1076.86,-44.63],
  [1070.97,-50.9],[1056.75,-39.44],[1038.18,-29.68],[1020.7,-25.83],
  [1016.39,-18.17],[1012.28,-11.78],[1002.07,2.8],[998.53,19.39]
]
export const southRim=[
  [1048.57,42.73],[1046.1,84.87],[1044.28,106.66],[1025.13,119.19],
  [1022.89,128.9],[1017.57,141.5],[1027.27,141.89],[1032.55,137.42],
  [1042.46,130.63],[1053.13,123.39],[1062.71,117.61]
]
export const escarp=[
  [1062.71,117.61],[1063.7,106.65],[1065.61,89.94],[1069.43,42.73],
  [1069.49,39.89],[1074.32,37.83],[1074.4,33.85],[1080.99,35.12],
  [1075.16,19.58],[1064.49,18.67],[1062.58,23.86],
  [1018.13,2.38],[1017.5,-1.21],[1066.73,-12.65],[1074.69,-15.37],
  [1108.27,-52.56]
]
export const bridgeStart=[1045.66,41.44],bridgeEnd=[1069.49,39.89]
// The triangular excavation below the last houses is separated from
// the main dry ditch by St Sebastian Street. Ways 552910490 and 552910491.
export const squareCut=[[967.87,-5.1],[971.15,6.51],[975.15,10.79],
  [987.4,14.07],[997.36,-16.68]]
export const ditchCuts=[[
  ...northRim,bridgeStart,...southRim.slice(0,-1),...escarp
],squareCut]

// Deliberately leave a three-metre opening right up to the Victorian gate.
// The visitor deck is built over the void. No invisible ground crosses it.
export const fortBlocks=[squareCut,[
  ...northRim,[1042.25,39.846],[1045.54,39.828],[1068.89,38.31],
  [1069.18,41.496],[1048.52,42.94],...southRim.slice(1),
  [1086.73,101.62],[1208.02,24.55],[1227.19,28.63],[1244.12,-19.51],
  [1207.27,-84.79],[1172.21,-114.79],[1119.5,-64.99]
]]
