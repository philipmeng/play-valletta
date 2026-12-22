import {streetMask} from './terrain.js'
import * as T from 'three'

// A contact mask in local metres. Occlusion is soft at the edge of a building
// and narrow at the foot of a bollard. Draw once for the whole route.
function pavingOcclusion(w,mobile){
  const surface=document.createElement('canvas')
  const scale=mobile?2:2.6
  surface.width=1520*scale;surface.height=900*scale
  const ctx=surface.getContext('2d')
  ctx.fillStyle='white';ctx.fillRect(0,0,surface.width,surface.height)
  ctx.scale(scale,scale);ctx.translate(184,448)
  for(const box of w.colliders){
    if(box.x+box.r< -184||box.x-box.r>1336||box.z+box.r< -448||box.z-box.r>452)continue
    ctx.save();ctx.translate(box.x,box.z);ctx.rotate(Math.atan2(-box.s,box.c))
    const size=Math.min(1,Math.max(.16,box.a*box.b*.3))
    for(const [width,strength] of [[1.55,.045],[.82,.052],[.44,.082],[.23,.093],[.115,.17]]){
      const pad=width*Math.sqrt(size)
      ctx.fillStyle='rgba(12,12,13,'+strength+')'
      ctx.fillRect(-box.a-pad,-box.b-pad,2*(box.a+pad),2*(box.b+pad))
    }
    ctx.restore()
  }
  const map=new T.CanvasTexture(surface)
  map.flipY=false
  return map
}

// The architecture has a cached shadow map. Render just the moving people into
// a smaller orthographic mask each frame, using the same light direction.
export function movingShadows(renderer,w,mobile){
  const {scene,camera}=w,side=mobile?768:1280
  const dim=32
  const target=new T.WebGLRenderTarget(side,side,{depthBuffer:false})
  const light=new T.OrthographicCamera(-dim,dim,dim,-dim,.2,310)
  const view=new T.Matrix4(),color=new T.Color(),sunOffset=new T.Vector3(-80,116,64)
  const black=new T.MeshBasicMaterial({color:0,fog:false,toneMapped:false,side:T.DoubleSide,depthTest:false})
  const ao=pavingOcclusion(w,mobile),streets=streetMask()
  light.layers.set(2)
  // The pedestrian batches use world-space instance matrices. Keep a small
  // read-only render list for this second camera without reparenting them or
  // traversing all the street and building meshes a second time per frame.
  const walkers=new T.Scene()
  walkers.matrixWorldAutoUpdate=false
  walkers.overrideMaterial=black
  for(const obj of scene.children){
    if(obj.isInstancedMesh&&obj.name.startsWith('Pedestrians')&&!obj.name.endsWith('shadow')){
      obj.layers.enable(2)
      walkers.children.push(obj)
    }
  }
  const ground=[w.mats.paving,w.mats.street,w.mats.gardenStone,w.mats.gallerySetts,scene.getObjectByName('City Gate • cut limestone and bridge paving')?.material]
  for(const mat of ground.filter(Boolean)){
    const pavement=mat===w.mats.paving,gate=mat===ground.at(-1)
    const compile=mat.onBeforeCompile.bind(mat)
    const cacheKey=mat.customProgramCacheKey()
    mat.customProgramCacheKey=()=>cacheKey+(pavement?'-photo-paving':gate?'-gate-revetment':'-walk-shadows')
    mat.onBeforeCompile=s=>{
      compile(s)
      if(pavement){s.uniforms.cityStreets={value:streets};streetSurface(s,mat.republic,w.mats['nc-republic'].map)}
      if(gate)gateStone(s,w.mats.gatePhoto.map)
      s.uniforms.walkMatrix={value:view}
      s.uniforms.walkMask={value:target.texture}
      s.uniforms.footing={value:ao}
      s.vertexShader='varying vec3 walkPosition;\n'+s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nwalkPosition = (modelMatrix * vec4(position, 1.)).xyz;')
      s.fragmentShader='varying vec3 walkPosition; uniform mat4 walkMatrix; uniform sampler2D walkMask; uniform sampler2D footing;\n'+s.fragmentShader
      s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        vec2 maskPt = (walkMatrix * vec4(walkPosition, 1.)).xy;
        float cover = 1.-smoothstep(.80,.995,max(abs(maskPt.x),abs(maskPt.y)));
        float shade = 1. - texture2D(walkMask, maskPt*.5+.5).r;
        vec2 groundUV=(walkPosition.xz+vec2(184.,448.))/vec2(1520.,900.);
        float localAO = texture2D(footing, groundUV).r;
        float inside = step(0.,groundUV.x)*step(0.,groundUV.y)*step(groundUV.x,1.)*step(groundUV.y,1.);
        {
          float horizontal = smoothstep(.72,.95,abs(inverseTransformDirection(normal,viewMatrix).y));
          float sunlit=smoothstep(.003,.072,dot(reflectedLight.directDiffuse,vec3(.33)));
          outgoingLight *= 1. - cover*shade*horizontal*(.092+sunlit*.545);
          outgoingLight *= mix(1.,localAO,.82*horizontal*inside);
        }
        #include <opaque_fragment>
      `)
    }
  }
  return function drawMask(){
    light.position.copy(camera.position).add(sunOffset)
    light.lookAt(camera.position);light.updateMatrixWorld()
    view.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)
    const bg=renderer.getClearColor(color),alpha=renderer.getClearAlpha()
    const cached=renderer.shadowMap.needsUpdate
    renderer.shadowMap.needsUpdate=false
    renderer.setRenderTarget(target);renderer.setClearColor(0xffffff,1)
    renderer.render(walkers,light)
    renderer.setRenderTarget(null);renderer.setClearColor(bg,alpha)
    renderer.shadowMap.needsUpdate=cached
  }
}

// A small field of the public paving from Txllxt TxllxT's street view.
// Project unobstructed stone only. Sample coarse and fine detail separately
// so that the courses turn the corner while the grains do not repeat in rows.
// The photographic adaptation is CC BY-SA 4.0. See sources.txt.
function streetSurface(shader,texture,asphalt){
  shader.uniforms.roadPhoto={value:asphalt}
  shader.uniforms.republicPhoto={value:texture}
  shader.fragmentShader='uniform sampler2D roadPhoto; uniform sampler2D cityStreets; uniform sampler2D republicPhoto;\n'+shader.fragmentShader
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    {
      vec2 st = walkPosition.xz;
      bool crossStreet=(st.y>6.1 || st.y< -5.2) && (
        (st.x>158.8 && st.x<175.8) || abs(st.x-120.)<5.2 ||
        abs(st.x-243.)<6. || abs(st.x-343.)<5. || abs(st.x-428.)<5. ||
        abs(st.x-512.)<6. || abs(st.x-600.)<5. || abs(st.x-680.)<4. || abs(st.x-742.)<4.);
      bool piazza=st.x>511.6 && st.x<599. && st.y> -39. && st.y<4.32;
      bool regina=st.x>471. && st.x<509. && st.y>=4.3 && st.y<46.;
      // The buff slabs end at South Street. Small, dark setts and light
      // stone diagonals are visible in both directions in rc-east and rc-west.
      float lateral=st.y-2.86+.004*(st.x-167.);
      bool setts=st.x>=166.85 && st.x<600. && !piazza && !regina && abs(lateral)<6.67 && (st.x<594.||st.y<4.12);
      vec2 pavement=setts?vec2(st.x,lateral)/vec2(.362,.234):
        (crossStreet? st.yx: st.xy)/vec2(.674,.309);
      if(piazza)pavement=(st-vec2(555.21,-15.8))/vec2(.824,.456);
      if(regina)pavement=(st-vec2(489.,27.)).yx/vec2(.525,.276);
      // Old Theatre has three distinct sections. The restaurant terraces
      // sit on transverse slate flags, with a narrower carriageway past
      // Old Bakery and small paving stones again behind the basilica.
      float run=-st.y;
      float theatreAxis=run<108. ? 511.1 : run<171. ? 510.366-(run-113.)*.0195 : 508.192-(run-174.5)*.0036;
      float theatreDistance=abs(st.x-theatreAxis);
      bool tables=theatreDistance<4.2 && run>38.79 && run<104.45 && abs(run-61.32)>2.73;
      bool stageRoad=run>=113.3 && run<167.25 && theatreDistance<2.42;
      bool convent=run>=174.46 && run<221.27 && theatreDistance<2.67;
      if(tables||convent||stageRoad){
        pavement=vec2(st.x-theatreAxis,st.y)/(tables?vec2(.798,.416):vec2(.51,.297));
      }
      // Misraħ Mattia Preti. The long paving joints follow the benches
      // and the harbour-side edge of the square, independent of the road.
      vec2 plaza=mat2(-.9878,.156,-.156,-.9878)*(st-vec2(347.24,-244.87));
      bool preti=abs(plaza.x)<9.28 && plaza.y>-.68 && plaza.y<21.04;
      if(preti)pavement=plaza/vec2(.618,.408);
      vec2 px=max(vec2(.0001),fwidth(pavement));
      pavement.x+=.5*mod(floor(pavement.y),2.);
      vec2 cell=floor(pavement);
      vec2 f=fract(pavement);
      vec3 key=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
      key+=dot(key,key.yzx+33.33);
      vec3 pick=fract((key.xxy+key.yzz)*key.zyx);
      vec2 slab = mix(f,1.-f,step(vec2(.5),pick.xy));
      // Source coordinates are measured on the 960 x 1439 preview.
      // Explicit derivatives avoid mipmap smears on the grout lines.
      vec2 loc = vec2(83.,1079.)+vec2(501.,90.)*pick.xy;
      loc.y+=.185*loc.x;
      vec2 longAxis=vec2(139.,-55.);
      vec2 shortAxis=vec2(56.,18.);
      vec2 point=loc+slab.x*longAxis+slab.y*shortAxis;
      vec2 unit=vec2(1./960.,-1./1439.);
      vec3 sampleStone = textureGrad(republicPhoto,point*unit+vec2(0.,1.),
        longAxis*px.x*unit,shortAxis*px.y*unit).rgb;
      vec2 edge=min(f,1.-f);
      vec2 joint=smoothstep(vec2(.004,.008)-.52*px,vec2(.006,.012)+.52*px,edge);
      float grout=mix(.56,1.,joint.x*joint.y);
      float lip=smoothstep(.972,1.,f.y)*(1.-smoothstep(.06,.19,px.y));
      float fades=1.-smoothstep(.47,1.48,max(px.x,px.y));
      vec3 surface=sampleStone*vec3(.883,.894,.904)*(.79+.338*pick.z);
      float aa=max(.008,fwidth(st.x)+fwidth(lateral));
      if(setts){
        float station=mod(st.x-166.85,10.78);
        float crossLine=abs(station-5.39);
        float band=min(abs(crossLine-abs(lateral)*1.051)*.69,abs(abs(lateral)-5.14));
        band=min(band,5.39-crossLine);
        float limestone=1.-smoothstep(.118-.48*aa,.138+.48*aa,band);
        vec3 sett=surface*vec3(.224,.251,.296);
        vec3 inlay=surface*vec3(1.12,1.128,1.114);
        surface=mix(sett,inlay,limestone);
        grout=mix(grout,.984,limestone);
      }
      // Outside the square the dark carriageway drops between pale
      // footways. Worn edges and tar repairs break the longitudinal sheen.
      if(st.x>=600. && st.x<959. && (abs(st.y+1.7)<5.82 ||
        (st.y> -112. && abs(st.x-(680.4+.032*st.y))<3.72) ||
        (st.y> -112. && abs(st.x-(742.6+.028*st.y))<3.65))){
        vec2 marks=st*vec2(.169,.824);
        float dust=sin(marks.x+sin(marks.y*.32))*.012+.009*cos(marks.y);
        // Break up the paving albedo with two frequencies of aggregate.
        // The old slab joints must not continue across the tarmac.
        float axis=st.y+1.17+.009*(st.x-611.);
        float rut=1.-smoothstep(.03,.49,abs(abs(axis+.09*sin(st.x*.21))-.84));
        vec2 fine=mat2(.7,.71,-.71,.7)*st*1.27;
        float fleck=texture2D(map,fine).g+texture2D(map,st.yx*.30).g;
        float grit=.112+.089*fleck+dust-.014*rut;
        surface=vec3(.916,.951,.99)*grit;
        grout=1.;lip=0.;
      }
      if(piazza || regina){
        // Grey-brown slabs around the jets, with flush drainage in steel
        // bands. The library has shorter setts and a paler central aisle.
        vec2 c=st-vec2(555.21,-15.8);
        c=abs(vec2(c.x-.01*c.y,c.y+.01*c.x));
        float rim=max(c.x-11.49,c.y-5.20);
        if(piazza){
          float cut=1.-smoothstep(.021-.25*aa,.046+.25*aa,abs(rim));
          float damp=1.-smoothstep(-.12,.04,rim);
          surface*=vec3(.406,.416,.457)*mix(1.,.57,damp);
          surface=mix(surface,vec3(.072,.077,.079),cut);
          vec2 seam=abs(c-vec2(36.9,17.94));
          surface*=1.-.43*(1.-smoothstep(.062,.096+aa,min(seam.x,seam.y)));
        }else{
          surface*=vec3(.5,.541,.617)*(.82+.17*step(abs(st.x-489.),5.4));
        }
      }
      // The limestone line in the grey-brown setts opens into linked
      // polygonal loops along Merchants Street. Use the changing alignment
      // of the measured centre line and filter both edges at grazing angles.
      float centre=st.x<246.?110.57+(246.-st.x)*.027:110.57-(st.x-246.)*.0091;
      float across=st.y-centre;
      float merchantField=smoothstep(150.,157.,st.x)*(1.-smoothstep(677.,684.,st.x))*(1.-smoothstep(4.95,7.18,abs(across)));
      if(merchantField>0.){
        vec2 q=vec2(st.x,across)/vec2(.34,.182);
        vec2 footprint=fwidth(q);
        q.x+=.5*mod(floor(q.y),2.);
        vec2 h=abs(fract(q)-.5)*2.;
        float line=smoothstep(.83,1.,max(h.x,h.y))*(1.-smoothstep(.27,1.3,max(footprint.x,footprint.y)));
        vec2 seed=fract(floor(q)*vec2(.1031,.1139));
        float tile=fract(17.13*(seed.x+.543)*(seed.y+.341));
        vec2 d=vec2(abs(mod(st.x-159.9,11.74)-5.87),abs(across));
        float loop=max(d.y-1.81,(d.x+.746*d.y-5.77)*.802);
        float band=1.-smoothstep(.112-aa*.42,.145+aa*.47,abs(loop));
        float field=merchantField;
        vec3 stone=sampleStone*(.316+.133*tile)*vec3(.938,.976,1.05);
        vec3 inlaid=mix(stone,vec3(.462,.404,.308),band*.923)*(1.-.37*line);
        surface=mix(surface,inlaid,field);
        grout=mix(grout,1.,field);lip*=1.-field;
      }
      // Cut flagstones on Strait Street. Long joints run across the
      // descent, with shorter staggered joints and grated drains at the sides.
      float offset=st.y+56.54+.026*clamp(st.x-118.,0.,125.)+
        .0065*clamp(st.x-243.,0.,425.)+.021*clamp(st.x-678.,0.,113.);
      float strait=smoothstep(117.,124.,st.x)*(1.-smoothstep(791.,797.,st.x))*
        (1.-smoothstep(3.36,4.4,abs(offset)));
      if(strait>0.){
        vec2 slab=vec2(st.x/.368,offset/.756);
        vec2 fw=fwidth(slab);
        slab.y+=.5*mod(floor(slab.x),2.);
        vec2 edge=abs(fract(slab)-.5)*2.;
        float recess=smoothstep(.934,1.,max(edge.x,edge.y))*(1.-smoothstep(.24,.9,max(fw.x,fw.y)));
        vec2 n=fract(floor(slab)*vec2(.0713,.1073));
        float grain=fract(51.78*(n.x+.558)*(n.y+.229));
        float pitch=abs(mod(st.x-2.,1.47)-.735);
        float rib=(1.-smoothstep(.018,.041+aa,pitch))*step(st.x,228.);
        float kerb=1.-smoothstep(.034,.062+aa,abs(abs(offset)-2.39));
        float drain=(1.-smoothstep(.13,.16+aa,abs(abs(offset)-2.117)))*
          (1.-smoothstep(.32,.36+aa,abs(mod(st.x,6.63)-3.315)));
        float slot=smoothstep(.35,.69,abs(sin(st.x*64.)));
        vec3 slabs=sampleStone*vec3(.783,.814,.845)*(.77+.24*grain);
        slabs*=1.-.41*recess-.26*kerb-.19*rib;
        slabs=mix(slabs,vec3(.047,.044,.041)*(.43+slot),drain);
        surface=mix(surface,slabs,strait);
        grout=mix(grout,1.,strait);lip*=1.-strait;
      }
      float fade=smoothstep(40.,45.,st.x)*(1.-smoothstep(115.,127.,st.y));
      diffuseColor.rgb=mix(diffuseColor.rgb,
        mix(diffuseColor.rgb,surface,st.x>=600. ? .963 : setts ? .973 : .81)*mix(1.,grout+.094*lip,fades),fade);
      vec3 lane=texture2D(cityStreets,(st+vec2(184.,448.))/vec2(1520.,900.)).rgb;
      if(st.y< -94.||st.x>745.||st.y>166.||(st.x>604. && st.y>20.)){
        vec3 fine=texture2D(map,st*.86).rgb;
        float cloud=texture2D(map,st*.073).g;
        float speckle=dot(fine,vec3(.31,.49,.2));
        // An unobstructed patch in the foreground of the 2012 North
        // Street frame. Mirror two projections at unequal scales so the
        // worn wheel tracks and aggregate have no visible tile boundary.
        vec2 a=abs(fract((st.yx+vec2(.018*st.x,0.))*vec2(.092,.066))-.5)*2.;
        vec2 b=abs(fract(mat2(.88,.48,-.48,.88)*st*.266)-.5)*2.;
        vec3 aggregate=texture2D(roadPhoto,vec2(.625,.018)+a*vec2(.23,.164)).rgb;
        vec3 gravel=texture2D(roadPhoto,vec2(.675,.022)+b*vec2(.148,.106)).rgb;
        float grit=.73+speckle*.54+.79*cloud;
        vec3 tarmac=(.53*aggregate+.34*gravel+vec3(.043,.047,.053))*grit;
        diffuseColor.rgb=mix(diffuseColor.rgb,tarmac,lane.r*(1.-merchantField)*(1.-strait));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.168,.123)*(.69+speckle),lane.b);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.135,.167,.051)*(.47+speckle+.74*cloud),lane.g);
        if(preti){
          vec3 flagstone=mix(vec3(.421,.404,.379),sampleStone*vec3(.872,.927,1.057),.451);
          diffuseColor.rgb=flagstone*(.821+pick.x*.153+.12*speckle)*mix(1.,grout+.041*lip,fades);
        }
        if(stageRoad||convent){
          float kerb=stageRoad?1.462:(st.x>theatreAxis&&run>197.4?1.32:1.678);
          vec3 limestone=sampleStone*vec3(.91,.94,.98)*(.79+.31*pick.z);
          float mortar=mix(1.,grout+.081*lip,fades);
          vec3 road=stageRoad?tarmac:limestone*vec3(.527,.544,.576)*mortar;
          float rim=1.-smoothstep(.02,.042+aa,abs(theatreDistance-kerb));
          float paint=abs(abs(theatreDistance-kerb+.161)-.056);
          float stripe=(1.-smoothstep(.019,.031+aa*.3,paint))*(1.-smoothstep(.061,.21,aa));
          if(stageRoad)road=mix(road,vec3(.83,.539,.114),stripe*clamp(.307+speckle,.38,.87));
          float outer=smoothstep(kerb-.2*aa,kerb+.25*aa,theatreDistance);
          diffuseColor.rgb=mix(road,limestone*mortar,outer)*(1.-.42*rim);
        }
      }
      // The carriageway ends at Old Bakery. Pave the three distinct
      // stair streets with pale flagstones, aligned across the descent.
      // Vertical risers cannot sample a horizontal xz projection.
      if((st.x>704. && st.x<763. && st.y< -115.55 && st.y> -160.81) ||
         (st.x>778.98 && st.x<796.4 && st.y> -44.57 && st.y< -40.86)){
        bool acrossLane=st.y> -60.;
        vec2 pos=acrossLane?st.yx:st.xy;
        float tread=acrossLane?.457:.729;
        vec2 flags=pos/vec2(.834,tread);
        vec2 fw=max(vec2(.001),fwidth(flags));
        flags.x+=.5*mod(floor(flags.y),2.);
        vec2 cuts=abs(fract(flags)-.5)*2.;
        vec2 seam=smoothstep(vec2(.975)-fw*.58,vec2(.99)+fw*.57,cuts);
        float seams=max(seam.x,seam.y)*(1.-smoothstep(.14,.8,max(fw.x,fw.y)));
        float fall=abs(inverseTransformDirection(normalize(vNormal),viewMatrix).y);
        vec3 textureTone=texture2D(map,vMapUv).rgb;
        vec3 flagsColor=mix(vec3(.524,.485,.399),sampleStone,.204)*(.841+.19*pick.y);
        vec3 toe=vec3(.37,.314,.245)+.224*textureTone;
        diffuseColor.rgb=mix(toe,flagsColor*(1.-.294*seams),smoothstep(.45,.85,fall));
      }
      if(tables){
        float gutter=1.-smoothstep(.024,.044+aa,abs(theatreDistance-2.554));
        float edge=1.-smoothstep(.009,.024+aa,abs(theatreDistance-2.369));
        float flow=mix(1.,grout+.127*lip,fades);
        float variation=.704+.496*pick.z;
        vec3 flag=sampleStone*vec3(.313,.352,.427)*flow*variation;
        diffuseColor.rgb=flag*(1.-.44*gutter-.253*edge);
      }
    }
  `)
}

// The original cut faces stay three-dimensional. The projection is bounded
// away from pedestrians, the pole brackets, the lift opening and the sky.
function gateStone(shader,texture){
  shader.uniforms.gatePhoto={value:texture}
  shader.fragmentShader='uniform sampler2D gatePhoto;\n'+shader.fragmentShader
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    {
      float sideZ=walkPosition.z-.8;
      float r=abs(sideZ);
      float ht=walkPosition.y;
      float front=33.38+.082*ht;
      if(ht>.01&&ht<8.35&&abs(walkPosition.x-front)<.026&&r>3.97){
        vec2 pixel;
        if(sideZ<0.)pixel=vec2(155.+181.*clamp((14.78-r)/10.78,0.,1.),458.-ht*14.3);
        else if(r<14.)pixel=vec2(563.+124.*clamp((r-4.)/7.04,0.,1.),469.-ht*15.65);
        else pixel=vec2(789.+111.*clamp((r-14.4)/5.08,0.,1.),501.-ht*19.2);
        vec3 stone=texture2D(gatePhoto,pixel/vec2(960.,-594.)+vec2(0.,1.)).rgb;
        diffuseColor.rgb=mix(diffuseColor.rgb,stone*1.04,.68);
      }
    }
  `)
}
