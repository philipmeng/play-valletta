import * as T from 'three'

// A gull flaps in short bursts and banks with the curvature of its flight.
export function buildGulls(w){
  const white=new T.MeshLambertMaterial({color:0xf8f4e7,side:T.DoubleSide})
  const back=new T.MeshLambertMaterial({color:0xc5cbd0,side:T.DoubleSide})
  const black=new T.MeshLambertMaterial({color:0x313639,side:T.DoubleSide})
  const body=new T.SphereGeometry(.09,9,6).scale(2.66,.96,1)
  const wing=(points,mat)=>{
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
    geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals()
    return new T.Mesh(geo,mat)
  }
  const birds=[]
  for(let i=0;i<7;i++){
    const root=new T.Group(),panels=[]
    root.add(new T.Mesh(body,white))
    const head=new T.Mesh(body,white);head.scale.set(.29,.76,.75);head.position.set(.206,.042,0);root.add(head)
    root.add(wing([-.19,0,.071,-.19,0,-.071,-.375,.02,-.11,-.375,.02,.11],white))
    for(const side of [-1,1]){
      const shoulder=new T.Group(),wrist=new T.Group()
      shoulder.add(wing([.104,0,0,.109,.022,.356,-.076,.034,.356,-.15,0,0],back))
      wrist.add(wing([.109,0,0,.019,-.022,.241,-.1,-.025,.248,-.076,.01,0],white))
      wrist.add(wing([.019,-.022,.241,-.133,-.071,.468,-.122,-.074,.407,-.1,-.025,.248],black))
      wrist.position.set(0,.022,.356)
      shoulder.add(wrist);shoulder.scale.z=side;root.add(shoulder)
      panels.push([shoulder,wrist,side])
    }
    birds.push({root,panels})
    w.scene.add(root)
  }
  w.tick(t=>{
    const at=w.camera.position
    birds.forEach(({root,panels},i)=>{
      const nearGate=i>4
      root.visible=nearGate?at.x<77:at.z>165
      if(!root.visible)return
      const a=t*(.116+.011*i)+i*2.41,r=nearGate?28+i*2:46+i*7
      const phi=t*6.2+i*2.73
      const flap=Math.max(0,Math.sin(.64*t+i*1.4))**3
      root.position.set((nearGate?-11:175)+r*Math.cos(a), (nearGate?16:8)+3.29*Math.sin(a*1.65+i*2)+i*1.62,(nearGate?13:364)+r*.78*Math.sin(a))
      root.rotation.set(-.21+.14*Math.sin(a),-Math.atan2(.78*Math.cos(a),-Math.sin(a)),.055*Math.cos(a*1.65+i*2),'YXZ')
      for(const [s,m,side] of panels){
        s.rotation.x=-side*(.19+flap*.82*Math.sin(phi))
        m.rotation.x=side*(.11+flap*(.55-.43*Math.sin(phi-1.35)))
      }
    })
  })
}
