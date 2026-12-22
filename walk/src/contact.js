import * as T from 'three'

// Recover short-range contact shadows from the visible surfaces. Depth comes
// from the ordinary city draw, so shutters, foliage and moving feet participate
// without drawing the neighbourhood a second time. Balanced and Light, and GPUs
// without renderable floating-point colour, retain the baked ground occlusion.
export function contactShade(renderer,camera,mobile){
  if(mobile||!renderer.extensions.has('EXT_color_buffer_float'))return null
  const gl=renderer.getContext()
  const samples=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)
  if(!samples?.length)return null
  const rt=new T.WebGLRenderTarget(1,1,{
    type:T.HalfFloatType,samples:Math.min(4,samples[0]),depthTexture:new T.DepthTexture(1,1),
    minFilter:T.NearestFilter,magFilter:T.NearestFilter
  })
  const scene=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const px=new T.Vector2(),rayScale=new T.Vector2()
  const mat=new T.ShaderMaterial({
    depthTest:false,depthWrite:false,
    uniforms:{image:{value:rt.texture},depthMap:{value:rt.depthTexture},px:{value:px},
      rayScale:{value:rayScale},clipPlanes:{value:new T.Vector2(camera.near,camera.far)}},
    vertexShader:`
      varying vec2 coord;
      void main(){ coord=uv;gl_Position=vec4(position.xy,0.,1.); }
    `,
    fragmentShader:`
      varying vec2 coord;
      uniform sampler2D image,depthMap;
      uniform vec2 px,rayScale,clipPlanes;
      vec3 reconstruct(vec2 v){
        float z=texture2D(depthMap,v).r;
        float d=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,z);
        return d*vec3((2.*v-1.)*rayScale,-1.);
      }
      vec3 tangentAt(vec3 p,vec2 dp){
        vec3 a=reconstruct(coord+dp)-p,b=p-reconstruct(coord-dp);
        return abs(a.z)<abs(b.z)?a:b;
      }
      void main(){
        vec3 color=texture2D(image,coord).rgb;
        vec3 p=reconstruct(coord);
        if(-p.z<94.){
          vec3 N=normalize(cross(tangentAt(p,vec2(px.x,0.)),tangentAt(p,vec2(0.,px.y))));
          // Equal angular spacing on successive turns of a spiral. Rotate by
          // an interleaved pattern to keep fine railings free of banding.
          float phi=6.2831853*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          vec2 dir=vec2(cos(phi),sin(phi));
          float radius=clamp(.46+.015*(-p.z),.48,1.22);
          vec2 spread=radius/(-p.z*2.*rayScale);
          float occ=0.;
          for(int i=0;i<16;i++){
            float f=(float(i)+.49)/16.;
            vec2 shift=dir*spread*(f*f*.88+.045);
            vec3 v=reconstruct(clamp(coord+shift,.5*px,1.-.5*px))-p;
            float d=length(v);
            float cosine=dot(N,v)/max(d,.00001);
            occ+=max(0.,cosine-.089)*(1.-smoothstep(.11*radius,radius,d))*smoothstep(.004,.027,d);
            dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
          }
          float amount=clamp(occ*.125,0.,.48)*(1.-smoothstep(55.,94.,-p.z));
          color*=vec3(1.)-amount*vec3(1.,.944,.875);
        }
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  })
  const screen=new T.Mesh(new T.PlaneGeometry(2,2),mat)
  screen.frustumCulled=false;scene.add(screen)
  return {
    draw(world){
      const {width,height}=renderer.domElement
      rt.setSize(width,height);px.set(1/width,1/height)
      const projection=camera.projectionMatrix.elements
      rayScale.set(1/projection[0],1/projection[5])
      renderer.setRenderTarget(rt);renderer.render(world,camera)
      renderer.setRenderTarget(null);renderer.render(scene,ortho)
    },
    clear(){rt.setSize(1,1)}
  }
}
