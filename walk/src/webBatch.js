import {BufferAttribute} from 'three'

// Temporary storage for one web material and neighbourhood. Reserve room for
// a primitive at a time, with no reallocation or recopy of preceding pages.
// The first primitive fits exactly, which also covers one-off large meshes.
function nextSize(previous,required,limit){
  return Math.max(required,Math.min(previous*2,limit))
}

function snorm(v){return Math.round(Math.min(1,Math.max(-1,v))*32767)}
function outside(r,g,b){return r<0||r>1||g<0||g>1||b<0||b>1}

// A fully used single page can become the final attribute without a copy.
// Never keep a short view of a larger staging buffer attached to the scene.
function collect(pages,name,count,size,Type,normalized=false){
  const first=pages[0][name],length=count*size
  if(pages.length===1&&first.length===length&&first.constructor===Type)
    return new BufferAttribute(first,size,normalized)
  const array=new Type(length)
  let offset=0
  for(const page of pages){
    const n=page.count*size
    array.set(page[name].subarray(0,n),offset)
    offset+=n
  }
  return new BufferAttribute(array,size,normalized)
}

export class WebBatch {
  constructor(m,flat){
    this.m=m
    this.flat=flat
    this.vertices=[]
    this.elements=[]
    this.paints=[]
    this.count=0
    this.indexCount=0
    this.wide=false
    this.hdr=false
  }
  append(g,world){
    const {position,normal,uv,color}=g.attributes
    const {flat,m}=this,tex=m.userData.uvScale
    const {p,n,mat,normalMat,color:paint}=world
    const size=position.count
    if(!size)return
    let page=this.vertices[this.vertices.length-1]
    if(!page||page.count+size>page.capacity){
      const capacity=nextSize(page?.capacity??0,size,8192)
      page={count:0,capacity,
        positions:new Float32Array(capacity*3),
        normals:new Int16Array(capacity*3),
        // Keep linear light until all colours are known. An HDR value in
        // the last primitive changes the format for this entire batch.
        colors:!flat&&m.vertexColors?new Float64Array(capacity*3):null,
        uv:!flat||tex?new Float32Array(capacity*2):null}
      this.vertices.push(page)
    }
    const {positions,normals,colors,uv:coords}=page
    if(flat){
      // All vertices of a painted moulding share one linear RGB value.
      // Record that colour once and expand it into the final buffer.
      let run=this.paints[this.paints.length-1]
      if(!run||run.count===run.values.length){
        run={count:0,values:new Float64Array(512)}
        this.paints.push(run)
      }
      const {r,g,b}=paint
      run.values[run.count++]=size
      run.values[run.count++]=r
      run.values[run.count++]=g
      run.values[run.count++]=b
      if(outside(r,g,b))this.hdr=true
    }
    let k=3*page.count,t=2*page.count
    for(let j=0;j<size;j++,k+=3,t+=2){
      p.fromBufferAttribute(position,j).applyMatrix4(mat)
      n.fromBufferAttribute(normal,j).applyNormalMatrix(normalMat)
      positions[k]=p.x;positions[k+1]=p.y;positions[k+2]=p.z
      normals[k]=snorm(n.x);normals[k+1]=snorm(n.y);normals[k+2]=snorm(n.z)
      if(colors){
        const r=color?.getX(j)??1,g=color?.getY(j)??1,b=color?.getZ(j)??1
        colors[k]=r;colors[k+1]=g;colors[k+2]=b
        if(outside(r,g,b))this.hdr=true
      }
      if(tex){
        const horizontal=Math.abs(n.y)>.68
        coords[t]=(horizontal||Math.abs(n.x)<=.72?p.x:p.z)/tex
        coords[t+1]=(horizontal?-p.z:p.y)/tex
      }else if(coords){
        coords[t]=uv?.getX(j)??0;coords[t+1]=uv?.getY(j)??0
      }
    }
    page.count+=size
    const index=g.index?.array,length=index?index.length:size
    let part=this.elements[this.elements.length-1]
    const Index=this.count+size>65535?Uint32Array:Uint16Array
    if(!part||part.count+length>part.indices.length||part.indices.constructor!==Index){
      const capacity=nextSize(part?.indices.length??0,length,16384)
      part={count:0,indices:new Index(capacity)}
      this.elements.push(part)
    }
    const first=this.count,start=part.count,indices=part.indices
    for(let j=0;j<length;j++){
      const id=first+(index?index[j]:j)
      indices[start+j]=id
      // The largest 16-bit index is reserved for primitive restart.
      if(id>=65535)this.wide=true
    }
    part.count+=length
    this.count+=size
    this.indexCount+=length
  }
  finish(g){
    const pages=this.vertices,n=this.count
    if(n){
      g.setAttribute('position',collect(pages,'positions',n,3,Float32Array))
      g.setAttribute('normal',collect(pages,'normals',n,3,Int16Array,true))
      if(this.flat||pages[0].colors){
        const array=this.hdr?new Float32Array(3*n):new Uint16Array(3*n)
        let at=0
        if(this.flat){
          for(const {count,values} of this.paints){
            for(let i=0;i<count;i+=4){
              const end=at+values[i]*3
              const r=this.hdr?values[i+1]:Math.round(values[i+1]*65535)
              const g=this.hdr?values[i+2]:Math.round(values[i+2]*65535)
              const b=this.hdr?values[i+3]:Math.round(values[i+3]*65535)
              while(at<end){array[at++]=r;array[at++]=g;array[at++]=b}
            }
          }
        }else for(const page of pages){
          const length=page.count*3
          if(this.hdr)array.set(page.colors.subarray(0,length),at)
          else for(let j=0;j<length;j++)array[at+j]=Math.round(page.colors[j]*65535)
          at+=length
        }
        g.setAttribute('color',new BufferAttribute(array,3,!this.hdr))
      }
      if(pages[0].uv)g.setAttribute('uv',collect(pages,'uv',n,2,Float32Array))
      g.setIndex(collect(this.elements,'indices',this.indexCount,1,this.wide?Uint32Array:Uint16Array))
    }else g.setIndex([])
    pages.length=0
    this.elements.length=0
    this.paints.length=0
  }
}
