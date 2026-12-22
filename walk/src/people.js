import * as T from 'three';
import { allowed, collision, ground } from './route.js';

const {sin,cos,PI,hypot,min,max}=Math;
const tau=2*PI;
const clamp=x=>max(0,min(1,x));
const blend=x=>clamp(x)**2*(3-2*clamp(x));
const mix=(a,b,t)=>a+(b-a)*t;
const up=new T.Vector3(0,1,0);

// Hand-placed pedestrian lanes keep the narrow central axis and the view
// through the gate clear. Pairs share a travel clock but take different strides.
// Each row is [x,z, destination x,z, speed, initial progress, clothes, scale].
// With zero speed, the two destination fields are gaze direction and activity.
// Short journeys along the hill respect the opening of the lane and
// the raised terrace. Uphill walkers use the opposite side of the road.
export const lowerWalkers=[
  // Visitors in the Pinto courtyard, then the separate high ramparts.
  [1105.03,-101,1132.16,-87.56,1.009,.583,3,1.013],
  [1066.7558,-118.8977,1089.0304,-102.4071,1.123,.37,14,.948],
  [1037.3,-114.11,1059,-126.18,1.018,.761,8,1.026],
  [1119.044,-83.962,1089.58,-99.318,.969,.055,17,.972],
  [1073,-164.51,1093,-161.92,1.076,.459,5,1.003],
  [1173.88,-117.12,1165,-122.4,.992,.568,9,.957],
  [1243.86,-5.105,1246.85,8.41,1.047,.204,15,.97],
  // Along the outer road, clear of the boundary of the service yard.
  [560.41,-325.12,588.18,-332.16,1.102,.173,2,.985],
  [592.1,-331.57,636,-341.13,1.197,.917,13,1.014],
  [652.03,-343.36,708.87,-333.04,1.068,.443,6,.972],
  [719,-327.16,751.91,-321.58,1.066,.618,8,1.001],
  [646.16,-224.95,670.1,-225.647,.952,.653,1,1.024],
  [739.87,-230.18,707.14,-227.28,1.11,.723,4,.957],
  [699.526,105.86,740.418,105.2,.984,.874,10,.995],
  // Pedestrian approaches to Triton Square, the platforms and the annexes.
  [-34,2.4,-4,2.18,1.066,0.797,3,0.991],
  [-3,-2.57,-35,-1.84,1.096,0.415,6,0.973],
  [-19,-13,-24,21,1.126,0.033,9,0.955],
  [-42,9,-25,13.4,1.156,0.651,12,0.937],
  [-36,-14,-22,-6,1.186,0.269,15,1.009],
  [-42.21,-6,-56.13,-19.38,1.216,0.887,18,0.991],
  [-60,-18,-47,-15,1.036,0.505,2,0.973],
  [-76,-17,-47,-24,1.066,0.123,5,0.955],
  [-76.02,16,-56.79,26,1.096,0.741,8,0.937],
  [-48.24,18.21,-34,11.811,1.126,0.359,11,1.009],
  [-43,17,-44.41,2,1.156,0.977,14,0.991],
  [-87,6,-84,-5,1.186,0.595,17,0.973],
  [-29,23,-56.5,33,1.216,0.213,1,0.955],
  [-34,19,-21,42,1.036,0.831,4,0.937],
  [-22.5,69,-19,34.54,1.066,0.449,7,1.009],
  [-28.15,95,-34.9,116.7,1.096,0.067,10,0.991],
  [-39.3,130,-44.54,140.91,1.126,0.685,13,0.973],
  [-50.6,141.11,-43.73,131.07,1.156,0.303,16,0.955],
  [-30,65,-44,57,1.186,0.921,0,0.937],
  [-67.4,70.6,-63,60,1.216,0.539,3,1.009],
  [-58.37,66.7,-62,59.7,1.036,0.157,6,0.991],
  [-85.4,94,-118,139,1.126,0.011,15,0.937],
  [10.41,131.45,41,136.5,1.216,0.865,5,0.973],
  [39.39,141.71,17.7,135.4,1.036,0.483,8,0.955],
  [49.5,92,47.5,121,1.066,0.101,11,0.937],
  [-120.4,-175,-128.4,-175,1.096,0.719,14,1.009],
  [-35.64,-276.7,-19.34,-278.34,1.126,0.337,17,0.991],
  [-77,-30.64,-56.6,-18,1.216,0.191,7,0.937],
  [-62.59,34.47,-53.25,28.85,1.036,0.809,10,1.009],
  [-30.14,14.66,-56.3,22.59,1.096,0.045,16,0.973],
  [-43,10,-58,24,1.126,0.663,0,0.955],
  [-33.72,107.46,-36,118.3,1.156,0.281,3,0.937],
  [-49,140,-47.94,145.49,1.186,0.899,6,1.009],
  [-61,140.9,-53.44,142.23,1.216,0.517,9,0.991],
  [-121,145,-108.65,126.11,1.036,0.135,12,0.973],
  [-111,125,-82,86,1.126,0.989,2,1.009],
  [-39.82,-13.66,-30.12,10.47,1.186,0.225,8,0.973],
  [-32,12,-37.2,-4.73,1.216,0.843,11,0.955],
  [-62,24.5,-37.1,19.64,1.036,0.461,14,0.937],
  [-78,16,-83,1,1.066,0.079,17,1.009],
  [-39,-20,-45,2,1.096,0.697,1,0.991],
  // The gallery walk, low quay and the two sides of the ferry approach.
  [470.19,-283.64,511.274,-284.446,1.08,.463,15,.993],
  [529.58,-287.65,512.449,-286.116,1.134,.302,12,.964],
  [337.24,-313.25,350.69,-307.52,1.033,.388,19,.976],
  [352.81,-306.496,382.725,-304.76,1.146,.637,8,.943],
  [385.21,-306.604,388.31,-316.822,1.19,.333,10,1.017],
  [372.513,-319.257,380.571,-327.573,1.05,.415,3,.988],
  [362.14,-287.938,340.572,-291.464,1.024,.617,17,1.019],
  [294.217,-302.733,279.396,-303.392,1.042,.428,6,.961],
  [108.007,-301.218,103.662,-273.827,1.115,.442,14,1.026],
  [129.902,-328.337,164.773,-317.699,1.025,.622,13,.958],
  [203.62,-303.407,200.121,-291.797,1.166,.399,7,1.031],
  [944.498,-51.516,998.214,-55.198,1.132,.409,16,1.014],
  [992.555,-54.581,950.821,-50.972,1.061,.499,14,.957],
  [1016.671,-51.145,1015.987,-31.014,1.116,.714,6,.974],
  [978.295,45.619,979.783,92.328,1.153,.564,11,.951],
  [997.88,54.681,1000.362,90.839,.994,.887,3,.985],
  [692.238,217.37,740.8,216.594,1.133,.296,18,.968],
  [735.251,218.821,691.626,219.429,.919,.516,3,1.015],
  [745.676,170.419,746.7,214.613,1.128,.617,7,.949],
  [796.639,218.238,750.206,219.63,.936,.465,5,.995],
  [753.157,216.996,791.975,217.166,1.067,.152,13,1.021],
  [803.615,210.486,804.373,170.117,.998,.186,12,.953],
  [850.443,218.38,811.735,217.457,1.148,.391,6,.989],
  [855.54,172.334,856.713,206.173,1.035,.194,1,1.026],
  // The workshops, the turn into San Mikiel and the two harbour roads.
  // Keep walkers on one level of the wall throughout each journey.
  [677.591,-184.271,711.176,-185.682,.985,.522,2,1.022],
  [672.195,-201.744,673.626,-225.214,1.01,.281,13,.948],
  [694.166,-285.692,697.415,-242.014,1.051,.626,8,.994],
  [699.125,-295.738,727.912,-292.846,1.157,.153,17,.974],
  [746.428,-280.378,758.617,-250.12,1.014,.851,5,1.018],
  [759.546,-220.085,765.784,-182.423,.957,.491,11,.976],
  [781.82,-186.629,787.32,-162.728,.961,.769,3,1.02],
  [805.533,-132.701,795.815,-171.369,1.119,.474,18,.977],
  // Walk on the open side of the Admiralty steps. The two friends keep
  // to the middle of Old Mint and part before the narrow Vassalli stairs.
  [163.437,-171.287,163.298,-215.411,1.174,.637,18,.987],
  [164.871,-214.369,164.821,-174.617,1.16,.337,12,1.013],
  [162.59,-224.174,162.112,-262.011,1.201,.207,1,.988],
  [164.277,-259.478,164.596,-229.847,1.021,.513,14,1.005],
  [152.136,-267.765,110.114,-267.542,1.08,.447,6,.974],
  [116.523,-167.552,162.436,-167.632,1.143,.751,0,.951],
  [232.487,-169.124,172.216,-168.293,1.076,.448,3,1.025],
  [232.825,-167.999,172.554,-167.168,1.076,.448,7,.956],
  [181.225,-221.564,202.734,-222.062,.868,.159,9,1.045],
  [232.278,-220.207,207.786,-219.662,.792,.715,4,.954],
  [238.994,-171.313,238.721,-218.156,1.135,.387,2,1.02],
  [238.697,-226.674,238.258,-270.683,1.08,.151,8,.966],
  [243.484,-220.939,265.394,-220.779,.849,.415,13,.979],
  [270.758,-273.088,271.862,-219.421,1.166,.501,16,1.016],
  [272.419,-214.748,273.829,-174.208,1.079,.196,20,.955],
  [331.742,-200.539,283.215,-207.44,1.089,.534,5,.963],
  [493.249,-224.327,436.297,-225.094,1.227,.268,10,.993],
  [432.576,-254.237,432.62,-228.203,1.109,.473,0,.966]
]
// Two independent passing lines on the flanks of the Mizzi plinth.
// Keep the centre line open for the view from St Zachary.
export const cathedralLanes=[
  [294.55,58.21,338.59,57.36,1.119,.554,6,1.021],
  [320.6,60.543,338.64,60.441,1.058,.349,13,.961],
  [243.32,10.05,243.96,79.62,1.17,.39,10,.98],
  [241.46,15.24,241.267,66.98,1.23,.62,15,1.017],
  [242.55,68.15,243.19,109.2,1.066,.477,7,1.023],
  [170.653,61.625,224,59.4,1.143,.526,12,.972],
  [236.5,59.78,307.52,58.9,1.052,.062,2,1.028],
  [242.68,58.12,290.98,58.35,1.234,.907,8,.984]
]
const lanes=[
  [5.5,-1.66, 49,-1.66,1.08,.142,0,.946],
  [5.85,-.65, 49.35,-.65,1.08,.142,1,1.027],
  [36.2,2.54, 4.2,2.54,1.23,.59,2,1.01],
  [21.6,4.82,.18,1,0,0,3,.968], [22.81,5.03,3.33,1,0,0,4,1.048],
  [27.55,-4.12,-1.39,2,0,0,5,.98],
  [81,3.73, 32.1,3.73,1.17,.51,6,.985],
  [63.9,6.91,-.26,1,0,0,7,1.04], [65.2,6.55,2.91,1,0,0,8,.971],
  [54,-1.92, 139,-1.92,1.24,.3,9,.995], [54.28,-.95,139.28,-.95,1.24,.3,10,.928],
  [149,3.51,89,3.51,1.06,.68,11,1.037],
  [114,7.43,1.65,2,0,0,12,.966],
  [158,-.75,141,-.75,1.09,.31,13,1.005],
  [145.35,5.8,.36,1,0,0,14,.95], [146.55,6.13,3.49,1,0,0,1,1.013],
  [166.02,11.3,164.72,67,1.16,.21,6,.973],
  [160.91,64.12,161.88,10.62,1.29,.4,9,1.016],
  [159.1,78,155.5,99,1.05,.62,4,1.034],
  [140.38,148,142.96,118,1.21,.4,3,.976],
  [142,171.9,-.72,1,0,0,7,.988], [142.93,171.07,2.36,1,0,0,10,.937],
  [155.32,187.15,166.91,200.33,1.0,.66,0,.94],
  [156.08,186.48,167.67,199.66,1.0,.66,13,1.01],
  [170.43,228.1,170.05,207,1.25,.6,11,1.011],
  [172.68,243.1,177.7,258.2,1.08,.14,5,.955],
  [180,274.8,178.93,263.3,.96,.59,2,1.035],
  [159.84,270.47,-1.25,2,0,0,12,.94],
  // Viewers at the square and the fountain leave the main sightline open.
  [135.8,130.6,.64,2,0,0,5,.962], [135.76,132.12,-.18,1,0,0,2,1.01],
  [136.44,134.24,137.26,158.63,1.06,.66,8,.967],
  [137.17,134.13,137.99,158.52,1.06,.66,7,1.038],
  [145.78,154.36,2.15,1,0,0,1,1.008], [145.46,155.49,-1.62,1,0,0,10,.955],
  [118.15,136.27,129.58,131.42,1.11,.465,14,.97],
  [128.28,150.99,.85,2,0,0,4,1.014],
  [29.7,-2.58,73.31,-2.58,1.16,.13,7,.99],
  [27.12,1.16,72.58,1.16,1.05,.056,8,.971],
  [27.43,.341,72.89,.341,1.05,.056,11,1.03],
  [63.24,2.775,6.12,2.775,1.345,.63,13,.949],
  [74.65,-3.31,112.36,-3.25,.99,.642,4,.977],
  [124.43,2.447,150.31,2.481,1.22,.713,9,1.006],
  [124.36,1.643,150.24,1.677,1.22,.713,3,.975],
  [162.42,13.16,162.42,54.41,1.02,.768,1,1.023],
  [161.54,75.69,156.9,94.34,1.183,.068,13,.954],
  [168.02,218.85,166.72,205.25,1.22,.614,12,.963],
  [168.74,218.74,167.44,205.14,1.22,.614,7,1.021],
  [172.39,264.33,1.06,2,0,0,3,.992],
  [181.37,295.65,1.12,2,0,0,6,.985], [182.36,295.18,1.21,2,0,0,4,1.02],
  // The walk behind the arcade columns passes the signs and display racks.
  [65.6,-9.07,114.42,-9.36,1.04,.34,15,.974],
  [81.4,-9.98,-1.45,3,0,0,17,1.01],
  // South Street, north of Wembley. The two window shoppers look towards
  // opposite walls, leaving the centre clear for the two passing walkers.
  [163.91,-6.91,164.37,-51.86,1.13,.64,18,.982],
  [165.38,-48.71,164.91,-8.1,1.27,.745,16,1.033],
  [162.81,-16.58,3.04,3,0,0,19,.971], [165.97,-34.12,-.11,3,0,0,20,.963],
  // A browser at the corner and a pair walking towards Melita Street.
  [171.67,-2.59,-1.61,3,0,0,15,1.014],
  [173.59,.08,236.74,.94,1.102,.218,17,.952],
  [173.31,.972,236.46,1.832,1.102,.218,11,1.018],
  [229.87,5.1,176.89,5.91,1.224,.45,20,.99],
  // The more distant blocks of Republic Street and two cross streets.
  [226.45,4.013,311.88,4.517,1.195,.328,18,.96],
  [333.25,.49,250.62,.15,1.247,.274,9,1.028],
  [334.64,2.74,422.67,2.02,1.107,.47,7,1.032],
  [177.38,-58.24,233.62,-59.12,1.25,.49,4,1.026],
  [126.52,73.34,153.93,72.617,1.108,.675,12,.945],
  // The arcaded square, the palace and the outdoor tables on Merchants.
  [398.3,-.68,493.25,-1.98,1.17,.675,12,.998],
  [398.3,.27,493.25,-1.04,1.17,.675,4,.972],
  [520,1.836,439,2.7,1.24,.52,18,.962],
  [486.86,6.21,486.74,21.987,1.14,.42,15,.98],
  [494.19,36.77,494.61,4.68,.97,.79,9,1.025],
  [494.52,27.35,3.01,2,0,0,10,.976],
  [491.3,11.886,1.727,2,0,0,11,.947],
  [490.75,33.91,-1.827,1,0,0,7,.994],
  [513.46,41.4,512.33,1.141,1.27,.645,3,.979],
  [516.37,-2.15,597.22,-2.3,1.201,.409,20,.977],
  [582.73,-3.09,503.88,-2.85,1.221,.723,2,1.042],
  [575.67,-6.39,575.24,-32.37,1.048,.745,5,1.056],
  [576.57,-6.41,576.14,-32.39,1.048,.745,8,.963],
  [527.86,-9.82,527.27,-32.21,1.106,.619,14,.929],
  [546.87,-25.1,1.027,2,0,0,6,1.02],
  [541.06,-12.27,-.22,1,0,0,4,.944],
  [539.93,-11.77,.56,2,0,0,17,.986],
  [586.75,-13.55,-.485,2,0,0,12,1.005],
  [547.34,-29.89,1.74,2,0,0,0,.979],
  [599.05,12.77,601.84,101.28,1.182,.686,8,1.01],
  [515.6,104.05,513.01,47.731,1.095,.413,16,.964],
  [456.43,54.93,503.18,55.115,1.101,.374,11,1.019],
  [433.63,-60.21,500.11,-61.21,1.252,.837,3,.97],
  [507.22,109.093,596.05,109.56,1.139,.467,13,1.038],
  [506.56,110.058,595.39,110.526,1.139,.467,6,.97],
  [578.31,105.65,451.23,107.78,1.193,.224,1,1.008],
  [532.34,115.313,.36,1,0,0,9,1.016], [533.51,115.713,-2.574,1,0,0,18,.976],
  [544.8,116.113,1.695,3,0,0,20,.981],
  // Pairs on the approach to the Chamber and a quieter descent along
  // the two footways. Keep the sightline to the church steps open.
  [598.5,-1.086,675.29,-1.121,1.16,.38,2,1.012],
  [598.5,-1.873,675.29,-1.899,1.16,.38,17,.974],
  [678.35,.278,604.93,.835,1.245,.294,8,.998],
  [648.38,1.438,1.08,2,0,0,4,.99],
  [684.92,-1.857,706.72,-1.887,1.38,.772,3,1.012],
  [735.99,-.248,681.23,-.103,1.03,.533,14,.952],
  [735.99,-1.047,681.23,-.902,1.03,.539,8,1.011],
  [722.11,-3.44,742.95,-3.411,1.17,.639,1,.994],
  [678.45,-56.37,680.45,-9.13,1.21,.428,0,.982],
  [741.81,-32.31,743.01,23.37,1.16,.472,6,1.033],
  [729.05,-63.16,605.36,-61.87,1.26,.221,13,1.021],
  // Lower Republic. A pair passes the painted galleries, then the
  // crowds thin out toward Hospital Street and the St Elmo forecourt.
  [749.9,-1.25,795.6,-2.31,1.16,.19,4,.987],
  [750.11,-.37,795.81,-1.43,1.16,.19,15,1.021],
  [818.33,-3.35,751.83,-2.4,1.193,.594,2,.954],
  [808.27,-1.38,878.22,-2.756,1.172,.223,13,.991],
  [937.31,-6.38,858.44,-3.86,1.26,.528,8,1.025],
  [885.1,-2.85,953.12,-5.18,1.076,.373,19,.966],
  [967.05,-10.939,1006.38,-24.69,1.091,.575,7,1.015],
  [977.68,26.69,968.18,.32,1.149,.414,0,.986],
  [981.81,30.65,992.24,33.44,.965,.84,6,1.018],
  [1019.71,65.11,1038.12,45.58,1.031,.547,9,.969],
  [1048.1,40.79,1064.57,39.71,.931,.747,16,1.011],
  [1047.36,42.24,1.47,2,0,0,14,.957],
  [983.24,98.08,914.35,101.37,1.126,.445,18,.979],
  [799.95,5.73,803.1,98.85,1.221,.481,1,1.025],
  [854.52,72.87,852.26,7.97,1.106,.24,10,.984],
  [700.8,105.36,794.63,103.141,1.171,.817,12,.946],
  [673.19,106.211,616.05,107.372,1.224,.465,0,1.027],
  // St John's Square and Great Siege Square. The centre of the west
  // portal and the approach to the bronze figures stay open.
  [342.31,12.1,343.05,101.5,1.144,.719,17,.982],
  [345.83,92.6,344.16,24.15,1.093,.205,20,1.011],
  cathedralLanes[0],cathedralLanes[1],
  [340.72,50.86,.517,2,0,0,4,.963],
  [348.27,63.02,2.16,1,0,0,11,1.019],
  [347.64,64.09,-.922,1,0,0,15,.972],
  [365.20,4.94,417.32,4.17,1.101,.275,1,.995],
  [366.67,4.08,418.79,3.31,1.101,.275,3,.955],
  [414,14.68,392.2,15.53,1.002,.448,19,1.025],
  [385.69,14.82,1.08,2,0,0,7,1.021],
  [427.66,18.96,428.64,95.39,1.205,.268,9,1.023],
  // Teatru Manoel and Mount Carmel, descending towards the spire.
  [510.56,-72.02,510.69,-104.13,1.228,.193,10,.989],
  [509.48,-114.55,508.83,-161.29,1.109,.507,0,.941],
  [509.99,-161.4,510.74,-115.35,1.199,.69,11,1.016],
  [505.66,-109.61,433.24,-108.4,1.173,.452,18,1.022],
  [517.73,-107.82,588.142,-108.21,1.131,.228,7,.94],
  [507.29,-184.44,507.01,-216.32,.999,.261,15,.985],
  [508.47,-218.79,508.47,-182.21,1.239,.175,19,.97],
  [516.54,-168.86,592.55,-170.103,1.229,.149,9,1.028],
  [487.55,-169.41,433.23,-168.29,1.085,.493,3,.973],
  [514.39,-269.52,509.08,-228.23,1.224,.441,1,1.022],
  [512.63,-244.87,-.063,2,0,0,14,.948],
  [583.65,-224.13,519.81,-223.51,1.121,.337,17,.976],
  [585.1,-225.14,521.26,-224.52,1.121,.337,2,1.033],
  [596.23,-234.23,595.78,-253.67,1.174,.614,5,.966],
  [591.68,-247.75,2.967,2,0,0,4,1.017],
  [600.76,-213.9,600.25,-178.94,1.218,.128,8,1.008],
  [364.53,-166.6,419.33,-168.1,1.086,.671,20,.956],
  [250.15,-104.3,332.49,-105.62,1.24,.235,16,1.018],
  // The quiet climb through Hastings. Longer lanes run along the curtain,
  // with shorter promenade walks and a lookout on St Michael's Bastion.
  [63.74,-163.05,68.25,-176.93,1.106,.672,12,.959],
  [72.74,-184.98,81.7,-234.25,1.033,.545,4,1.01],
  [71.87,-185.13,80.83,-234.4,1.033,.545,8,.956],
  [88.13,-279.65,82.95,-251.31,1.141,.445,10,1.009],
  [100.44,-318.17,76.9,-323.62,1.102,.427,20,.977],
  [66.9,-325.36,55.31,-325.31,.944,.487,2,.957],
  [54.48,-342.1,-2.057,2,0,0,5,.97],
  [74.59,-330.94,78.31,-347.85,.993,.734,16,1.015],
  // St Ursula's stepped pavement and the bastion walk below it.
  [253.47,228.42,340.76,226.52,.953,.413,11,1.011],
  [343.24,224.74,255.62,226.53,.924,.187,14,.972],
  [356.95,225.75,414.14,224.41,1.005,.348,1,.964],
  [464.23,221.37,383.91,223.06,1.122,.536,6,1.028],
  [475.75,222.16,553.63,222.68,1.198,.653,9,.961],
  [370.75,270.12,447.81,281.93,1.125,.558,19,.938],
  [371.06,269.211,448.12,281.021,1.125,.558,4,1.032],
  [539.58,289.42,461.43,283.88,1.075,.203,13,.982],
  [401.25,278.74,1.919,2,0,0,3,.945],
  [345.511,220.15,343.88,177.65,1.071,.402,16,.998],
  [428.174,174.14,428.59,215.81,1.212,.419,12,.98],
  [523.17,168.84,597.81,167,1.093,.615,5,.976],
  [689.59,165.29,741.22,165.43,1.205,.243,8,1.019],
  [617.52,219.06,674.16,217.71,.997,.346,18,.96],
  // A few people taking the side street between the two longer crowds.
  // Keep them clear of the curved window grilles and the terraces.
  [678.714,39.723,678.021,5.167,1.071,.581,11,.972],
  [682.051,8.947,683.184,48.314,1.258,.141,17,1.028],
  [683.643,93.424,682.848,54.147,1.159,.476,4,.945],
  [682.072,112.636,682.26,160.244,1.197,.192,8,1.011],
  [683.531,212.244,682.956,171.855,.967,.687,18,.961],
  [687.794,176.613,688.635,216.067,1.172,.135,6,1.015],
  [688.884,227.651,689.625,268.091,.899,.486,2,.965],
  [683.795,265.784,684.563,227.844,.865,.83,15,1.034],
  // Lower Barrakka, from the split at the entrance to the terrace.
  [704.67,320.16,715.3,323.21,1.031,.566,14,.969],
  [700.66,333.66,698.99,345.29,.948,.748,7,1.016],
  [708.12,327.87,.957,2,0,0,10,.945],
  [719.66,336.61,724.09,339.42,.932,.347,20,1.026],
  [729.85,358.61,732.31,349.17,.914,.563,0,.952],
  [752.69,335.92,741.15,331.81,.955,.34,16,.99],
  [755.72,364.02,765.52,343.67,.982,.421,3,.969],
  [773.35,345.46,759.75,374.21,1.006,.627,11,1.026],
  [766.88,355.68,.196,2,0,0,19,.96],
  [767.41,354.84,.242,2,0,0,18,1.011],
  [791.08,372.84,802.4,355.63,.831,.173,6,.97],
  [798.62,365.62,.819,2,0,0,2,1.015],
  // Merchants Street. Allow space between the passing pairs and the
  // flags, food counters, telephone kiosk and church steps.
  [169.82,111.56,236.66,111.38,1.167,.583,6,.992],
  [170.09,112.52,236.93,112.34,1.167,.583,1,1.046],
  [237.7,108.32,181.73,108.618,1.03,.371,3,.993],
  [241.04,110.439,299.473,108.952,1.288,.458,11,1.019],
  [318.7,111.28,258.68,112.16,1.116,.664,7,.995],
  [318.52,112.21,258.5,113.09,1.116,.664,2,1.033],
  [290.08,109.668,351.39,108.74,1.207,.673,9,1.01],
  [345.2,112.307,403.79,111.337,1.163,.537,18,.961],
  [345.59,113.156,404.18,112.186,1.163,.537,14,1.02],
  [448.06,106.59,365.92,107.89,1.017,.419,1,.958],
  [390.24,109.906,483.91,109.046,1.116,.655,16,.968],
  [446.38,107.601,510.2,105.614,1.274,.739,20,1.01],
  [723.19,107.572,660.1,109.44,1.24,.448,18,.978],
  [811.776,102.964,889.719,100.989,1.075,.291,8,1.007],
  // Outside the museum, the university and the two convent streets.
  [601.254,71.229,601.954,104.738,1.183,.514,12,1.013],
  [600.866,161.865,601.041,113.549,1.066,.232,4,.976],
  [607.577,168.221,678.662,166.108,1.18,.247,2,1.04],
  [668.018,165.674,613.318,166.12,1.16,.167,11,.998],
  [668.696,166.405,614.063,166.821,1.16,.167,13,.957],
  [601.529,178.113,601.105,214.479,1.221,.645,10,1.016],
  [608.713,220.288,678.145,217.755,1.16,.286,7,.989],
  [661.209,220.675,599.813,222.626,1.197,.778,9,1.018],
  [599.65,239.348,599.296,265.399,.835,.232,18,.976],
  [603.354,270.838,603.299,279.331,.769,.837,16,.967],
  // Old Bakery and the two landings on Bull Street. The centre of the
  // St Dominic staircase is planted. Use the clear passage to its west.
  [689.669,-111.296,729.948,-112.262,1.037,.746,11,.961],
  [753.522,-109.476,730.462,-110.09,1.171,.182,3,1.011],
  [741.884,-8.552,740.651,-59.989,1.166,.513,10,.993],
  [739.805,-105.462,740.186,-68.855,1.049,.297,9,1.009],
  [740.406,-119.103,740.352,-155.812,.796,.593,4,1.008],
  [755.477,-162.416,715.322,-162.523,1.152,.391,6,.957],
  [759.719,-126.142,758.926,-157.417,.846,.263,14,.981],
  [769.62,-71.426,761.787,-105.669,.894,.416,8,1.014],
  ...lowerWalkers,...cathedralLanes.slice(2)
];

// Shirt, trousers, skin, hair, cut, headwear, accessory.
const wardrobe=[
  [0xbb5336,0xc25e40,0xbf805c,0x41291d,'dress','straw','bag'],
  [0x9ab6c4,0x324258,0xd79d75,0x463326,'short','crop','pack'],
  [0x264d65,0xd5bc92,0xa06540,0x30231c,'short','cap','shades'],
  [0xf3ead9,0x496d79,0xce8e6b,0x5c3423,'skirt','bun','bag'],
  [0x61735d,0xd8cbaf,0xd6a47e,0x86756a,'long','crop','shades'],
  [0xe4b650,0x344959,0x8c5439,0x30211c,'long','bob','bag'],
  [0x407f78,0x437e79,0xce9472,0x32221b,'dress','bun','shades'],
  [0xf1e6cc,0x977457,0x895339,0x291d18,'long','crop','pack'],
  [0x996457,0x393e50,0xd6976d,0x7d4d2d,'skirt','straw','bag'],
  [0xb57648,0x4e5d60,0x935c3e,0x271e18,'short','cap','pack'],
  [0xf7edda,0x895948,0xe0ab84,0x7b4d31,'short','bob','shades'],
  [0x566186,0xcac1a7,0xc78e62,0x564334,'long','crop','shades'],
  [0x7d98a9,0xe1c9a6,0x975a39,0x231e1b,'skirt','bun','pack'],
  [0xefe4cd,0x294650,0xc98963,0x463730,'short','straw','shades'],
  [0x735981,0xe3d6bc,0xc8885d,0x382820,'long','bob','bag'],
  [0x457a8c,0xe5d8b9,0xbe8157,0x432b21,'long','bob','bag'],
  [0xeee2ca,0x57706f,0x9c5f3b,0x30201c,'short','cap','pack'],
  [0xa54d43,0xae5548,0xd69c76,0x4f3827,'dress','bun','bag'],
  [0xb3b8a5,0x34454d,0x704531,0x281d18,'long','crop','shades'],
  [0xe0aa54,0xf4ead4,0xe1ac86,0x553323,'skirt','bob','bag'],
  [0xeee6dc,0x476179,0xc48761,0x615046,'long','straw','shades']
];

// Elliptical cross sections create continuous contours and let the profile
// move forwards or backwards, for example at the ankle, chin and brow.
function form(rings,n=10,pleat=0) {
  const xyz=[],indices=[],colors=[];
  rings.forEach(([y,rx,rz,shift=0,tone=1],i)=>{
    for(let j=0;j<n;j++) {
      const a=j*tau/n,r=1+pleat*(j%2?1:-1);
      xyz.push(shift+rx*cos(a)*r,y,rz*sin(a)*r);
      colors.push(tone,tone,tone);
      if(i>0) {
        const base=(i-1)*n,j0=base+j,j1=base+(j+1)%n;
        indices.push(j0,j0+n,j1,j1,j0+n,j1+n);
      }
    }
  });
  const end=n*(rings.length-1);
  for(let j=1;j<n-1;j++) indices.push(0,j,j+1,end,end+j+1,end+j);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setIndex(indices);g.computeVertexNormals();
  return g;
}

function shadowMaterial() {
  const n=64,pixels=new Uint8Array(n*n*4);
  for(let i=0;i<n*n;i++) {
    const r=((i%n-31.5)**2+(Math.floor(i/n)-31.5)**2)/1024;
    pixels.set([255,255,255,Math.round(135*Math.max(0,1-r)**3)],i*4);
  }
  const map=new T.DataTexture(pixels,n,n);
  map.magFilter=T.LinearFilter;map.needsUpdate=true;
  return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
}

function instances(scene) {
  const batches={},body=new T.MeshLambertMaterial({vertexColors:true});
  const make=(key,g,capacity,mat=body,shadow=true)=>{
    if(!g.getAttribute('color'))g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));
    const mesh=new T.InstancedMesh(g,mat,Math.ceil(capacity*lanes.length/30));
    mesh.name='Pedestrians • '+key;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.castShadow=false;mesh.receiveShadow=shadow;mesh.frustumCulled=false;
    mesh.count=0;
    batches[key]=mesh;scene.add(mesh);
  };
  make('shadow',new T.PlaneGeometry(1,1).rotateX(-PI/2),96,shadowMaterial(),false);
  make('soft',new T.SphereGeometry(1,10,7),630);
  make('trim',new T.BoxGeometry(1,1,1),480,body,false);
  make('disc',new T.CylinderGeometry(1,1,1,16),200);
  make('shirt',form([
    [-.067,.14,.191,0,.8],[-.055,.138,.19],[.065,.114,.167,0,.91],
    [.179,.108,.155,.004],[.305,.13,.175,.008],[.411,.134,.189,.011],
    [.493,.109,.202],[.53,.087,.168],[.566,.064,.077,0,.84]
  ],14),32);
  make('skirt',form([
    [-.445,.22,.254,.028,.82],[-.425,.22,.256,.025],[-.205,.174,.217,.014],
    [-.056,.146,.199],[.066,.119,.17],[.125,.11,.154,0,.87]
  ],24,.035),20);
  make('rucksack',form([
    [-.22,.075,.123,0,.75],[-.2,.09,.149],[-.16,.096,.153],
    [.118,.089,.149],[.158,.077,.138],[.195,.054,.092],[.201,.035,.057]
  ],14),24);
  make('head',form([
    [-.116,.046,.039,.038,.73],[-.095,.072,.062,.024,.9],[-.05,.096,.077,.006],
    [.001,.105,.084,.002],[.04,.101,.085],[.085,.08,.071,-.006],[.111,.046,.039,-.009]
  ],14),32);
  make('hair',form([
    [.018,.094,.084,-.011,.76],[.036,.109,.094,-.008],[.081,.102,.087,-.01],
    [.113,.076,.067,-.012],[.131,.032,.035,-.016]
  ],14),32);
  make('thigh',form([
    [-.066,.75,.77],[.051,1,1],[.31,.99,.93],[.68,.816,.84],[.988,.73,.73],[1.06,.57,.63]
  ]),65);
  make('calf',form([
    [-.052,.78,.83],[.066,.92,.97],[.305,1,1],[.58,.76,.78],[.893,.545,.59],[1.035,.54,.59]
  ]),65);
  make('sleeve',form([
    [-.08,.67,.64,0,.84],[.013,.89,.88],[.255,1,1],[.91,.92,.911],[1,.92,.925,0,.83]
  ]),65);
  make('arm',form([
    [-.05,.71,.78],[.05,.91,.92],[.28,1,1],[.81,.731,.76],[1.11,.636,.645]
  ],8),140);
  // A bag or backpack adds eight strap segments to this batch, even at
  // distance. Reserve room for the complete wardrobe at the busiest corner.
  make('cloth',form([[-.02,.89,.91],[.2,1,1],[.78,.91,.9],[.945,.95,.94],[1,.93,.91,0,.8]]),228);
  make('shoe',form([
    [.01,.132,.05,.043,.72],[.034,.132,.056,.043],[.063,.124,.055,.043],
    [.081,.078,.052,-.001],[.113,.06,.047,-.012,.78]
  ],12),65);
  const local=new T.Matrix4(),matrix=new T.Matrix4(),rotation=new T.Quaternion(),euler=new T.Euler();
  const point=new T.Vector3(),scale=new T.Vector3(),direction=new T.Vector3(),color=new T.Color();
  function emit(parent,key,tint) {
    const mesh=batches[key],index=mesh.count++;
    local.compose(point,rotation,scale);
    matrix.multiplyMatrices(parent,local);
    mesh.setMatrixAt(index,matrix);
    mesh.setColorAt(index,color.setHex(tint));
  }
  function piece(parent,key,tint,x,y,z,sx=1,sy=1,sz=1,pitch=0,yaw=0,roll=0) {
    point.set(x,y,z);scale.set(sx,sy,sz);
    rotation.setFromEuler(euler.set(roll,-yaw,pitch,'YXZ'));
    emit(parent,key,tint);
  }
  function limb(parent,key,tint,a,b,rx,rz=rx) {
    point.copy(a);
    direction.subVectors(b,a);
    scale.set(rx,direction.length(),rz);
    rotation.setFromUnitVectors(up,direction.normalize());
    emit(parent,key,tint);
  }
  const list=Object.values(batches);
  function begin() { for(const b of list)b.count=0; }
  // emit() repacks nearby walkers from slot zero on every tick. Three keeps
  // the full allocation, but only this prefix is drawn by either pass.
  function upload(attribute,count) {
    // A first allocation or skipped draw can leave the previous range queued.
    attribute.clearUpdateRanges();
    attribute.addUpdateRange(0,count*attribute.itemSize);
    attribute.needsUpdate=true;
  }
  function finish() {
    for(const b of list) {
      b.visible=b.count>0;
      if(!b.visible)continue;
      upload(b.instanceMatrix,b.count);
      upload(b.instanceColor,b.count);
    }
  }
  return {piece,limb,begin,finish};
}

// Constant speed through the middle with half a second to come to rest.
// At each end people pause and look about before turning to walk back.
function travel(p,t) {
  const {x,z,dx,dz,length,heading,speed,progress}=p;
  if(!speed) return {x,z,yaw:heading,meters:0,moving:0};
  const ramp=.52, movingTime=length/speed+ramp, period=movingTime+2.8;
  const age=t+progress*length/speed+ramp*.5, leg=Math.floor(age/period), k=age%period;
  const q=min(k,movingTime), turn=blend((k-movingTime-.69)/1.5);
  const ease=min(q,movingTime-q,ramp), moving=clamp(ease/ramp);
  const meters=q<ramp?speed*q*q/(2*ramp):
    q>movingTime-ramp?length-speed*(movingTime-q)**2/(2*ramp):speed*(q-ramp/2);
  const d=leg%2 ? length-meters:meters;
  return {x:x+dx*d,z:z+dz*d,yaw:heading+(leg%2+turn)*PI,meters:leg*length+meters,moving};
}

function frame(parent,x,y,z,yaw,pitch=0,roll=0,s=1) {
  const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(roll,-yaw,pitch,'YXZ'));
  m.scale(new T.Vector3(s,s,s));m.setPosition(x,y,z);
  return parent?m.premultiply(parent):m;
}

const v=(x,y,z)=>new T.Vector3(x,y,z);
function pose(draw,p,trip,t,dist) {
  const {piece,limb}=draw;
  const [shirt,pants,skin,hair,cut,hat,accessory]=wardrobe[p.style];
  const dress=cut==='dress'||cut==='skirt', slender=dress||hat==='bun'||hat==='bob';
  const {x,z,yaw,moving,meters}=trip;
  const base=ground(x,z), s=p.scale, near=dist<37;
  const root=frame(null,x,base,z,yaw,0,0,s);
  const forward=cos(yaw),side=sin(yaw);
  const floor=(u,b)=> (ground(x+(u*forward-b*side)*s,z+(u*side+b*forward)*s)-base)/s;
  const pitch=Math.atan((floor(.34,0)-floor(-.34,0))/.68);
  const roll=-Math.atan((floor(0,.22)-floor(0,-.22))/.44);
  const stride=1.24*s, phase=(meters/stride+p.seed)%1;
  const beat=cos(phase*tau)*moving, sway=sin(phase*tau)*moving, idle=t*1.65+p.seed*31;
  const hipY=mix(.927+.002*sin(idle),.886+.039*sin(phase*tau)**2,moving);
  const shift=-.022*sway+.009*sin(.7*idle)*(1-moving);
  const browsing=p.activity===3;
  const lean=browsing?.037+.022*sin(.39*idle):0;
  const shoulders=frame(root,0,hipY,shift,.102*beat+.024*sin(.8*idle),-.047*moving-lean,-.026*sway);
  const bodyWidth=(slender?.924:1.042)*p.width;
  piece(root,'shadow',0x513c2b,.02,.028,0,1.26,1,.856,pitch,0,roll);
  if(!dress)piece(root,'soft',pants,-.009,hipY-.024,shift,.113,.119,.166*bodyWidth);
  piece(shoulders,'shirt',shirt,0,dress?.144:0,0,dress?.916:.95,dress?.744:1,bodyWidth);
  if(dress) piece(shoulders,'skirt',pants,-.003,0,0,1,1,bodyWidth,.024*beat);
  if(near) {
    if(dress)piece(shoulders,'disc',0x70442e,0,.105,0,.133,.028,.188*bodyWidth);
    if(p.style===10) {
      for(let i=0;i<5;i++) {
        const h=.211+i*.043;
        piece(shoulders,'disc',0x345567,.007,h,0,
          min(.14,.122+i*.006),.018,(.169+i*.0063)*bodyWidth);
      }
    }
    if(!slender&&hat!=='cap') {
      for(const a of [-1,1])piece(shoulders,'trim',shirt,.085,.504,a*.047,.046,.105,.058,-.58,.1,.48*a);
      for(let i=0;i<4;i++)piece(shoulders,'soft',0xe7ddc4,.133-.006*i,.405-.072*i,0,.006,.006,.006);
    }
  }
  piece(shoulders,'disc',skin,.009,.586,0,.061,.135,.057);
  piece(shoulders,'disc',shirt,.003,.557,0,.078,.027,.077);
  const talk=p.activity===1, look=p.activity===2;
  // Window shoppers scan from the shelf to the upper display. Their gaze
  // lingers on each side while their feet remain planted in front of it.
  const glance=browsing?.267*Math.tanh(1.84*sin(.342*idle)):
    .13*sin(.61*idle)+.082*sin(idle*.267)+(talk?.058*sin(idle*1.5):0);
  const tilt=browsing?-.117+.132*cos(.457*idle):(look?.087:0)+.031*cos(idle*1.27);
  const head=frame(shoulders,.025,.703,0,glance,tilt);
  piece(head,'head',skin,0,0,0);
  piece(head,'hair',hair,0,0,0);
  piece(head,'soft',hair,-.064,.008,0,.06,.099,.077);
  if(hat==='bun'||hat==='straw'&&slender) {
    piece(head,'soft',hair,-.117,.038,0,.065,.065,.065);
  } else if(hat==='bob') {
    piece(head,'soft',hair,-.078,-.022,0,.065,.13,.098);
    for(const a of [-1,1])piece(head,'soft',hair,-.022,-.016,.081*a,.066,.12,.029,0,0,a*.067);
  }
  if(hat==='straw') {
    piece(head,'disc',0xd9b67d,-.003,.073,0,.202,.014,.182,-.075);
    piece(head,'disc',0xd8b176,-.009,.114,0,.117,.09,.106,-.075);
    piece(head,'disc',0x67432b,-.009,.098,0,.119,.025,.108,-.075);
    piece(head,'soft',0xe6c995,-.013,.152,0,.117,.023,.105);
  } else if(hat==='cap') {
    piece(head,'soft',pants,-.008,.071,0,.121,.081,.107);
    piece(head,'soft',pants,.107,.043,0,.092,.012,.092,-.115);
  }
  if(near) {
    piece(head,'soft',skin,.098,-.022,0,.022,.025,.015,-.21);
    const glasses=accessory==='shades'||hat==='straw'||p.style===1;
    for(const a of [-1,1]) {
      piece(head,'soft',skin,-.014,-.02,a*.083,.019,.032,.014);
      if(glasses) {
        piece(head,'soft',0x262c2d,.104,.002,a*.042,.012,.029,.038,0,a*.24);
        piece(head,'trim',0x4a382c,.044,.011,a*.078,.116,.009,.008,0,-a*.17);
      } else {
        piece(head,'soft',0x49352a,.098,-.001,a*.037,.004,.004,.011);
        piece(head,'soft',hair,.098,.013,a*.038,.004,.004,.018,0,.18*a);
      }
    }
    if(glasses)piece(head,'trim',0x423831,.106,.009,0,.011,.009,.034);
    piece(head,'soft',0x8f5a47,.094,-.066,0,.004,.003,.019);
  }

  if(accessory==='pack') {
    piece(shoulders,'rucksack',0x755440,-.17,.287,0);
    piece(shoulders,'rucksack',0x9d7551,-.246,.216,0,.49,.419,.83);
    piece(shoulders,'trim',0x4d3929,-.285,.227,0,.016,.012,.213);
    piece(shoulders,'trim',0xd2ac78,-.292,.215,.071,.011,.039,.014);
    piece(shoulders,'trim',0xbc9b68,-.254,.354,0,.019,.038,.062);
    for(const a of [-1,1]) {
      limb(shoulders,'cloth',0x5f4936,v(-.114,.419,.117*a),v(-.014,.532,.119*a),.022);
      limb(shoulders,'cloth',0x5f4936,v(-.014,.532,.119*a),v(.102,.441,.119*a),.022);
      limb(shoulders,'cloth',0x5f4936,v(.102,.441,.119*a),v(.093,.21,.125*a),.019);
      limb(shoulders,'cloth',0x5f4936,v(.093,.21,.125*a),v(-.11,.121,.139*a),.019);
    }
  } else if(accessory==='bag') {
    const bag=frame(shoulders,-.034,.033,.184,.012,-.07+.082*sway);
    piece(bag,'soft',0x6b412b,0,0,0,.126,.096,.053);
    piece(bag,'trim',0x8b5530,0,.03,.038,.202,.079,.025);
    piece(bag,'soft',0xd4ad65,.007,-.002,.056,.014,.014,.006);
    limb(shoulders,'cloth',0x694128,v(.023,.535,-.13),v(.103,.48,-.078),.012);
    limb(shoulders,'cloth',0x694128,v(.103,.48,-.078),v(.142,.357,-.031),.012);
    limb(shoulders,'cloth',0x694128,v(.142,.357,-.031),v(.085,.128,.143),.012);
    limb(shoulders,'cloth',0x694128,v(.085,.128,.143),v(-.014,.068,.193),.012);
    limb(shoulders,'cloth',0x694128,v(.023,.535,-.13),v(-.097,.474,-.096),.013);
    limb(shoulders,'cloth',0x694128,v(-.097,.474,-.096),v(-.132,.31,.012),.013);
    limb(shoulders,'cloth',0x694128,v(-.132,.31,.012),v(-.091,.114,.155),.013);
  }

  for(const a of [-1,1]) {
    // The planted foot moves backwards at exactly walking speed in the root
    // frame. Only the swing phase eases forward and clears the pavement.
    const cycle=(phase+(a>0?.5:0))%1,stance=.56,u=clamp((cycle-stance)/(1-stance));
    const footX=mix(.058*a,1.24*(stance*.5-cycle+blend(u)),moving);
    const footZ=a*mix(.112,.082,moving);
    const lift=.119*sin(PI*u)**1.45*moving;
    const soleY=floor(footX,footZ);
    const ankle=v(footX,.083+soleY+lift,footZ);
    const hip=v(-.012,hipY,shift+.087*a);
    const delta=ankle.clone().sub(hip), d=delta.length();
    const bend=Math.sqrt(max(.001,.44**2-d*d*.25));
    const knee=hip.clone().lerp(ankle,.5).addScaledVector(v(-delta.y,delta.x,0).normalize(),bend);
    const long=cut==='long', shorts=cut==='short';
    if(long) {
      limb(root,'cloth',pants,hip.clone().lerp(knee,.168),knee,.098,.088);
      limb(root,'cloth',pants,knee,ankle,.078,.068);
    } else if(dress) {
      // Cover the upper leg with cloth and keep the calf inside the moving hem.
      const hem=knee.clone().lerp(hip,.21);
      hem.x=max(-.074,min(.109,hem.x));
      limb(root,'calf',skin,hem,ankle,.06,.051);
    } else {
      limb(root,'thigh',skin,hip.clone().lerp(knee,.35),knee,.083,.073);
      limb(root,'calf',skin,knee,ankle,.065,.057);
      if(shorts)limb(root,'cloth',pants,hip.clone().lerp(knee,.168),hip.clone().lerp(knee,.86),.11,.095);
    }
    const rock=-.29*sin(tau*u)*moving;
    const shoe=frame(root,footX,soleY+lift,footZ,.046*a,pitch+rock);
    piece(shoe,'shoe',p.style%3===0?0x93593b:0xeee6d3,0,0,0);
    piece(shoe,'disc',0xc0af93,.043,.014,0,.135,.021,.056);
    if(near) {
      piece(root,'shadow',0x39271a,footX+.035,soleY+.025,footZ,.48-lift,.9,.253-lift,pitch,0,roll);
      if(p.style%3)piece(shoe,'trim',0xd2c9b3,.071,.072,0,.046,.009,.078,-.245);
    }

    const armSwing=(a<0?-beat:beat)*.40;
    const reach=talk&&a===1?.36+.27*sin(idle*1.54):0;
    const shoulder=v(.005,.47,a*.19*bodyWidth);
    const theta=.02+armSwing+reach;
    const elbow=v(.282*sin(theta)-.02,.47-.282*cos(theta),a*(.218*bodyWidth+.015+reach*.076));
    const bendArm=theta+.252+reach*1.7;
    const wrist=v(elbow.x+.252*sin(bendArm),elbow.y-.252*cos(bendArm),a*(.224*bodyWidth+.022));
    limb(shoulders,'arm',skin,shoulder.clone().lerp(elbow,.16),elbow,.052);
    limb(shoulders,'arm',skin,elbow,wrist,.047);
    piece(shoulders,'soft',shirt,shoulder.x,shoulder.y,shoulder.z,.075,.051,.065);
    if(near)piece(shoulders,'soft',skin,elbow.x,elbow.y,elbow.z,.043,.043,.043);
    limb(shoulders,'sleeve',shirt,shoulder,shoulder.clone().lerp(elbow,dress?.28:.58),.078,.069);
    piece(shoulders,'soft',skin,wrist.x+.052*sin(bendArm),wrist.y-.052*cos(bendArm),wrist.z,.043,.081,.029,bendArm);
    if(near) {
      piece(shoulders,'soft',skin,wrist.x+.036,wrist.y-.024,wrist.z-.016*a,.016,.038,.017,bendArm);
      if(a<0&&p.style%2===0)limb(shoulders,'cloth',0x514534,wrist.clone().lerp(elbow,.083),wrist.clone().lerp(elbow,.15),.039);
    }
  }
}

export function buildPeople(w) {
  const draw=instances(w.scene);
  const people=lanes.map(([x,z,x2,z2,speed,progress,style,scale],i)=>{
    const length=speed?hypot(x2-x,z2-z):1;
    const endX=speed?x2:x, endZ=speed?z2:z;
    return {x,z,speed,progress,style,scale,length,
      left:min(x,endX)-115,right:max(x,endX)+115,top:min(z,endZ)-115,bottom:max(z,endZ)+115,
      dx:speed?(x2-x)/length:cos(x2),dz:speed?(z2-z)/length:sin(x2),
      heading:speed?Math.atan2(z2-z,x2-x):x2,activity:speed?0:z2,
      seed:(i*.61803+.041)%1,width:.974+.048*(.5+.5*sin(i*94)),avoid:0,pass:1};
  });
  w.tick((time,dt)=>{
    const eye=w.camera?.position;
    if(!eye)return;
    draw.begin();
    for(const p of people) {
      // Cull whole streets before computing the phase of a distant walk.
      // The shared clock keeps the journey continuous on returning to it.
      if(eye.x<p.left||eye.x>p.right||eye.z<p.top||eye.z>p.bottom)continue;
      const trip=travel(p,time);
      const dx=trip.x-eye.x,dz=trip.z-eye.z,r=hypot(dx,dz);
      if(r>115)continue;
      if(r>1.75)p.pass=(-dx*p.dz+dz*p.dx<0)?-1:1;
      let target=0;
      if(r<2.4) {
        const side=-dx*p.dz+dz*p.dx;
        const width=.96*blend((2.4-r)/1.52);
        target=p.pass*max(0,width-p.pass*side);
      }
      p.avoid+=((target-p.avoid)*min(1,dt*7));
      const x=trip.x-p.dz*p.avoid,z=trip.z+p.dx*p.avoid;
      if(Math.abs(p.avoid)>.006&&allowed({x,z})&&!collision({x,z},w.colliders,.32)&&
        (Math.abs(p.avoid)<.58||!collision({x:(trip.x+x)*.5,z:(trip.z+z)*.5},w.colliders,.32))) {
        trip.x=x;trip.z=z;
      }
      if(hypot(trip.x-eye.x,trip.z-eye.z)<.52)continue;
      pose(draw,p,trip,time,r);
    }
    draw.finish();
  });
}
