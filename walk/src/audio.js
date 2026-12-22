import {triton} from './forecourtPlan.js'
// Local synthesis only. No microphone, network, or external sample libraries.
// The mono sources share a short stereo impulse response. Distant reflections
// of the salute are delayed separately to suggest the breadth of the harbour.
const TAU = Math.PI * 2;
const clamp = x => Math.max(0, Math.min(1, x));
const between = (a,b) => a + (b-a)*Math.random();
const noise = () => 2*Math.random()-1;

function fade(a,b,x) {
  const k=clamp((x-a)/(b-a));
  return k*k*(3-2*k);
}

function sample(ctx,seconds,generate,rate=24000) {
  const length=Math.ceil(seconds*rate);
  const buffer=ctx.createBuffer(1,length,rate);
  const data=buffer.getChannelData(0);
  let max=.000001;
  for(let i=0;i<length;i++) {
    data[i]=generate(i/rate,i,rate);
    max=Math.max(max,Math.abs(data[i]));
  }
  for(let i=0;i<length;i++) data[i]/=max;
  return buffer;
}

// One damped resonant band. Frequencies are in Hz, not output-device samples.
function resonator(hz,bandwidth,rate=24000) {
  const r=Math.exp(-Math.PI*bandwidth/rate), a=2*r*Math.cos(TAU*hz/rate);
  let y=0,z=0,prev=0,prev2=0;
  return x => {
    const next=a*y-r*r*z+(1-r)*(x-prev2);
    prev2=prev; prev=x; z=y; y=next;
    return next;
  };
}

function footstep(ctx) {
  const heel=resonator(between(92,138),53);
  const sole=resonator(between(285,435),165);
  const grit=resonator(between(1800,3100),1630);
  const knock=between(.038,.078), attack=between(57,88), balance=between(.38,.76);
  const pitch=between(104,148);
  return sample(ctx,.36,t=>{
    const white=noise(), toe=Math.max(0,t-knock);
    const heelHit=fade(0,.002,t)*Math.exp(-attack*t);
    const toeHit=fade(0,.004,toe)*Math.exp(-39*toe);
    const scuff=fade(.008,.048,t)*(1-fade(.062,.16,t))*(.68+.32*Math.sin(t*396));
    const shock=heelHit+toeHit*balance;
    const body=heel(white*shock)*5.3+sole(white*shock)*2.25;
    const click=grit(white*(shock*.38+scuff*.125));
    const thump=.165*Math.sin(TAU*(pitch*t+.41*(1-Math.exp(-t*120))))*Math.exp(-46*t);
    return Math.tanh((body+click+thump)*1.8);
  });
}

function peal(ctx) {
  // A bell's hum, prime, minor third, fifth and nominal have independent decay.
  const parts=[[.5,.24,2.95],[1,.62,2.16],[1.199,.42,1.46],[1.499,.21,1.14],
    [2.005,.68,1.88],[2.697,.19,.71],[3.188,.13,.53],[4.15,.08,.33],[5.43,.05,.24]];
  const buffer=ctx.createBuffer(1,8*24000,24000);
  const data=buffer.getChannelData(0);
  for(const [ratio,gain,decay] of parts) {
    const hz=ratio*312.9, phase=between(0,TAU), beating=between(.5,1.62);
    let level=gain;
    const fall=Math.exp(-1/(24000*decay));
    for(let i=0;i<data.length;i++) {
      const t=i/24000;
      data[i]+=level*(Math.sin(TAU*hz*t+phase)+.27*Math.sin(TAU*(hz+beating)*t+phase));
      level*=fall;
    }
  }
  for(let i=0;i<data.length;i++) {
    const t=i/24000;
    data[i]=.36*(data[i]+noise()*.19*Math.exp(-74*t))*fade(0,.004,t)*(1-fade(6.8,8,t));
  }
  return buffer;
}

// Distant conversational texture. Short voiced phrases with independently
// moving pitch, vowel formants and consonants, without intelligible dialogue.
function crowd(ctx) {
  const rate=12000, duration=17;
  const buf=ctx.createBuffer(1,rate*duration,rate), out=buf.getChannelData(0);
  const formants=[[580,1210],[410,1880],[690,1430],[500,970],[390,2260],[310,1030],[720,1170]];
  for(let person=0;person<16;person++) {
    const base=between(96,159)*(person%2?1.37:1), distance=between(.31,1);
    let offset=between(0,1.92);
    while(offset<duration) {
      const n=2+Math.floor(between(0,9)), startPitch=between(.9,1.2)*base;
      for(let j=0;j<n;j++) {
        const [f1,f2]=formants[Math.floor(Math.random()*formants.length)];
        const low=resonator(f1,147,rate), high=resonator(f2,235,rate);
        const syllable=between(.095,.29), tone=startPitch*between(.94,1.17)*(1-.16*j/n);
        const amp=distance*between(.46,1), breath=between(.012,.042);
        const length=Math.round(rate*syllable), start=Math.floor(offset*rate);
        let phase=0;
        for(let i=0;i<length;i++) {
          const t=i/length;
          phase=(phase+tone*(1-.085*t)/rate)%1;
          const source=(phase<.38?phase/.38:(1-phase)/.62)-.5+noise()*breath;
          out[(start+i)%out.length]+=amp*fade(0,.12,t)*(1-fade(.55,1,t))*
            (.34*source+low(source)*1.45+high(source)*.62);
        }
        offset+=syllable*between(.91,1.26);
      }
      offset+=between(.45,1.84);
    }
  }
  // Crossfade the seam so no clipped phrase clicks when this loop repeats.
  const tail=Math.round(rate*.34);
  for(let i=0;i<tail;i++) {
    const weight=fade(0,tail,i);
    out[i]=out[i]*weight+out[out.length-tail+i]*(1-weight);
  }
  for(let i=0;i<out.length;i++) out[i]=Math.tanh(out[i]*.67);
  return buf;
}

function gull(ctx) {
  let phase=0;
  const rasp=resonator(1590,770);
  return sample(ctx,.8,t=>{
    const f=604+354*fade(.02,.168,t)-473*fade(.185,.64,t)+13*Math.sin(47*t)+noise()*16;
    phase+=TAU*f/24000;
    const voiced=Math.sin(phase)+.36*Math.sin(phase*2+.4)+.145*Math.sin(phase*3);
    const envelope=fade(0,.053,t)*(1-fade(.21,.72,t))*(.87+.13*Math.cos(29*t));
    return envelope*(voiced+rasp(noise())*.77);
  });
}

function sparrow(ctx) {
  let phase=0;
  return sample(ctx,.166,t=>{
    phase+=TAU*(2650+1050*fade(0,.045,t)-1500*fade(.041,.121,t)+125*Math.sin(131*t))/24000;
    return fade(0,.017,t)*(1-fade(.04,.159,t))*(Math.sin(phase)+.144*Math.sin(2*phase));
  });
}

function horn(ctx) {
  return sample(ctx,2.9,t=>{
    const swell=t-.004*(1-Math.exp(-t*18));
    const v=Math.sin(TAU*131*swell)+.6*Math.sin(TAU*164.9*swell)+.23*Math.sin(TAU*262.2*swell);
    return v*fade(0,.29,t)*(1-fade(1.71,2.89,t))*(.9+.1*Math.sin(14*t));
  });
}

function cameraClick(ctx) {
  const spring=resonator(2210,209), body=resonator(738,162);
  return sample(ctx,.225,t=>{
    let impulse=0;
    for(const [when,gain] of [[0,.52],[.009,.83],[.032,.32],[.081,1],[.093,.71],[.118,.33]]) {
      if(t>=when) impulse+=gain*Math.exp(-(t-when)*201);
    }
    const strike=impulse*noise();
    return strike*.4+spring(strike)*1.8+body(strike)*2;
  });
}

function cannon(ctx) {
  const thud=resonator(66,34), body=resonator(118,82), crack=resonator(1490,1700);
  return sample(ctx,3.2,t=>{
    const n=noise(), flash=n*Math.exp(-36*t);
    const pressure=Math.sin(TAU*(42*t+1.1*(1-Math.exp(-t*45))))*Math.exp(-9*t);
    const boom=thud(n)*7.2*Math.exp(-2.62*t)+body(n)*3.4*Math.exp(-5*t);
    const report=crack(flash)*2.1+flash*.36;
    return fade(0,.0014,t)*Math.tanh((pressure*.75+boom+report)*1.43);
  });
}

function streetImpulse(ctx) {
  const rate=ctx.sampleRate;
  const buffer=ctx.createBuffer(2,Math.ceil(rate*1.45),rate);
  for(let channel=0;channel<2;channel++) {
    const samples=buffer.getChannelData(channel);
    let y=0;
    for(let i=0;i<samples.length;i++) {
      const t=i/rate;
      y+=.32*(noise()-y);
      samples[i]=y*fade(.025,.069,t)*Math.exp(-4.55*t)*.035*Math.sqrt(44100/rate);
    }
    for(const [t,level] of [[.021,.34],[.039,.25],[.067,.19],[.107,.11],[.19,.08]]) {
      samples[Math.round((t+between(0,.006))*rate)]+=level;
    }
  }
  return buffer;
}

function filter(ctx,type,frequency,q=.65) {
  const f=ctx.createBiquadFilter();
  f.type=type; f.frequency.value=frequency; f.Q.value=q;
  return f;
}

export class Soundscape {
  constructor() {
    this.enabled=false;
    this.paused=false;
    this.ctx=null;
    this.beds=[];
    this.clock=0;
    this.bellAt=between(8,14);
    this.gullAt=between(4,9);
    this.birdAt=0;
    this.hornAt=0;
    this.nextFoot=.72;
    this.moving=false;
    this.left=false;
    this.nearGarden=false;this.nearPort=false;
    this.heading=0;
    this.lastShot=-20;
  }

  setEnabled(value) {
    this.enabled=Boolean(value);
    const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
    if(this.enabled && !this.ctx && Audio) {
      try {
        this.ctx=new Audio({latencyHint:'interactive'});
        // Resume in the input handler, before any buffer synthesis.
        this.ctx.resume().catch(()=>{});
        this.build();
      } catch {
        this.ctx?.close().catch(()=>{});
        this.ctx=null;
        this.enabled=false;
      }
    }
    this.sync();
  }

  pause(value) {
    this.paused=Boolean(value);
    this.sync();
  }

  sync() {
    const ctx=this.ctx;
    if(!ctx) return;
    clearTimeout(this.suspendTimer);
    const on=this.enabled&&!this.paused;
    if(on && ctx.state!=='running') ctx.resume().catch(()=>{});
    const vol=this.master.gain;
    vol.cancelScheduledValues(ctx.currentTime);
    vol.setTargetAtTime(on?.79:0,ctx.currentTime,on?.036:.018);
    if(!on) {
      this.moving=false;
      this.suspendTimer=setTimeout(()=>{
        if((this.paused||!this.enabled)&&ctx.state==='running') ctx.suspend().catch(()=>{});
      },150);
    }
  }

  build() {
    const ctx=this.ctx;
    this.master=ctx.createGain();
    this.master.gain.value=0;
    this.master.connect(ctx.destination);
    const limiter=ctx.createDynamicsCompressor();
    limiter.threshold.value=-14;
    limiter.knee.value=8;
    limiter.ratio.value=10;
    limiter.attack.value=.003;
    limiter.release.value=.26;
    this.bus=filter(ctx,'highpass',33);
    this.bus.connect(limiter).connect(this.master);
    this.ambience=ctx.createGain();
    this.ambience.connect(this.bus);
    this.room=ctx.createConvolver();
    this.room.normalize=false;
    this.room.buffer=streetImpulse(ctx);
    this.wet=ctx.createGain();
    this.wet.gain.value=.24;
    this.room.connect(this.wet).connect(this.bus);
    this.steps=Array.from({length:8},()=>footstep(ctx));
    this.click=cameraClick(ctx);
    this.blast=cannon(ctx);
    this.seabird=gull(ctx);
    this.chirp=sparrow(ctx);
    this.ferry=horn(ctx);
    const white=sample(ctx,9,noise);
    for(const side of [-1,1]) {
      this.loop(white,'air',side,90,1000,.8);
      this.loop(white,'rustle',side,940,4400,1.07);
      this.loop(white,'traffic',side,48,211,.89);
      this.loop(white,'sea',side,198,1550,.88);
      this.loop(white,'spray',side,725,6400,1.18);
    }
    // Defer the two longer buffers until after the start gesture has returned.
    setTimeout(()=>{
      if(this.ctx!==ctx || ctx.state==='closed') return;
      this.bell=peal(ctx);
    },250);
    setTimeout(()=>{
      if(this.ctx!==ctx || ctx.state==='closed') return;
      const voices=crowd(ctx);
      for(const side of [-1,1]) this.loop(voices,'voices',side,120,1470,side<0?.969:1.041);
    },490);
  }

  loop(buffer,kind,side,lo,hi,rate) {
    const ctx=this.ctx;
    const source=ctx.createBufferSource(),gain=ctx.createGain();
    source.buffer=buffer;source.loop=true;
    if(kind==='voices') source.loopEnd=buffer.duration-.34;
    source.playbackRate.value=rate*between(.978,1.023);
    gain.gain.value=0;
    const pan=ctx.createStereoPanner();
    pan.pan.value=side*.65;
    source.connect(filter(ctx,'highpass',lo)).connect(filter(ctx,'lowpass',hi))
      .connect(gain).connect(pan).connect(this.ambience);
    source.start(0,between(0,buffer.duration-.4));
    this.beds.push({kind,side,gain:gain.gain,pan:pan.pan});
  }

  play(buffer,level,rate=1,pan=0,delay=0,cutoff=0) {
    const ctx=this.ctx;
    if(!ctx||!this.enabled||this.paused||!buffer) return;
    const source=ctx.createBufferSource(), gain=ctx.createGain(), pos=ctx.createStereoPanner();
    source.buffer=buffer;
    source.playbackRate.value=rate;
    gain.gain.value=level;
    pos.pan.value=Math.max(-1,Math.min(1,pan));
    const lowpass=cutoff ? filter(ctx,'lowpass',cutoff) : null;
    if(lowpass) source.connect(lowpass).connect(gain);
    else source.connect(gain);
    gain.connect(pos);
    pos.connect(this.bus);
    pos.connect(this.room);
    source.onended=()=>{
      source.disconnect();lowpass?.disconnect();gain.disconnect();pos.disconnect();
    };
    source.start(ctx.currentTime+delay);
  }

  land(force) {
    if(!this.steps?.length)return
    this.play(this.steps[0],.19*force,.81,-.09,0,3060)
    this.play(this.steps.at(-1),.126*force,.87,.09,.044,2410)
    this.nextFoot=0;this.moving=true
  }

  shutter() {
    this.play(this.click,.12,between(.975,1.025));
  }

  salute() {
    if(!this.ctx||!this.enabled||this.paused) return;
    const now=this.ctx.currentTime;
    if(now-this.lastShot<1) return;
    this.lastShot=now;
    const bearing=.64*Math.sin(1.15-this.heading);
    this.play(this.blast,.79,.99,bearing);
    for(const [delay,level,speed,pan,freq] of [[.147,.235,.885,-.72,1570],[.391,.16,.8,.75,815],
      [.775,.105,.835,.27,650],[1.39,.055,.74,-.39,495]]) {
      this.play(this.blast,level,speed,pan,delay,freq);
    }
    const duck=this.ambience.gain;
    duck.cancelScheduledValues(now);
    duck.setTargetAtTime(.48,now,.016);
    duck.setTargetAtTime(1,now+.38,.59);
  }

  update(dt,d,speed,heading,time,position) {
    if(!this.ctx||!this.enabled||this.paused||this.ctx.state!=='running') return;
    const now=this.ctx.currentTime;
    this.heading=heading;
    this.clock+=Math.min(dt,.12);
    const t=this.clock;
    // Beyond the tour, the projected route distance can be hundreds of
    // metres from the listener. Locate the sea, crowds and reverb in space.
    let garden=fade(386,423,d),port=fade(422,467,d)
    let street=fade(30,61,d)*(1-fade(237,283,d))
    let main=fade(19,56,d)*(1-fade(147,181,d))
    let square=fade(245,283,d)*(1-fade(371,408,d))
    let arcade=0,ambient=d,jets=0,direction=0,terrace=0
    if(position){
      const {x,z}=position
      const band=(v,start,end,r)=>fade(start-r,start,v)*(1-fade(end,end+r,v))
      garden=band(z,241,315,17)*band(x,132,203,12)
      port=garden*fade(248,294,z)
      main=fade(33,63,x)*band(z,-6,7,21)*(1-.64*fade(603,679,x))
      square=band(x,109,175,29)*band(z,124,181,34)
      arcade=band(x,60,116,3)*band(z,-11,-8,2.5)
      street=fade(34,51,x)*(1-.91*square)*(1-garden)
      const dx=555.215-x,dz=-15.81-z
      jets=1-fade(1.5,22,Math.hypot(Math.max(0,Math.abs(dx)-10),Math.max(0,Math.abs(dz)-4)))
      direction=Math.sin(Math.atan2(dz,dx)-heading)
      if(x<8){
        const rx=triton[0]-x,rz=triton[1]-z
        jets=1.32*(1-fade(17,65,Math.hypot(rx,rz)))
        direction=Math.sin(Math.atan2(rz,rx)-heading)
        const platform=band(x,-130,-57,23)*band(z,55,149,17)
        square=Math.max(square,platform)
        // Reduce wind inside each stone vault, with several metres of
        // transition between the entrance and the open walkway.
        const passage=band(z,78.2,91.7,3.91)+band(z,123.2,127.6,1.7)
        street=Math.max(street,passage*band(x+.302*z,-1.2,1.95,1.46))
      }
      terrace=Math.max(band(x,474,506,12)*band(z,7,36,11),band(x,517,556,9)*band(z,111,123,11))
      terrace=Math.max(terrace,.56*band(x,689,697,8)*band(z,.45,3,5),.67*band(x,728,738,8)*band(z,.41,4,5))
      street*=1-.85*band(x,516,595,9)*band(z,-36,-4,8)
      arcade=Math.max(arcade,band(x,472,509,2)*band(z,53.4,56.76,1.6))
      ambient=.86*x+.54*z
    }
    const open=1-street*.83;
    this.wet.gain.setTargetAtTime(.21+.47*street+.13*square+.21*arcade,now,.32);

    for(const b of this.beds) {
      const s=b.side;
      const gust=.8+.14*Math.sin(time*.66+s*2.3)+.115*Math.sin(time*.33+.17*ambient+s);
      let level=0, pan=s*.7;
      switch(b.kind) {
        case 'air': level=(.022+.05*open+.019*port)*gust; break;
        case 'rustle': level=(.004+.006*open+.016*garden)*gust*gust; break;
        case 'traffic':
          level=(.034+.061*(1-fade(9,65,d))+.063*square+.034*port)*(.89+.11*Math.sin(.35*time+s));
          pan=s*.42+.28*Math.sin((square?2.61:3.34)-heading);break;
        case 'sea':
          level=port*(.016+.025*(.5+.5*Math.cos(time*.87+s))**2);
          pan=s*.4+.42*Math.sin(1.23-heading);break;
        case 'spray':
          level=jets*(.058+.025*Math.sin(1.36*time+s)+.021*Math.sin(.53*time));
          pan=.59*direction+s*.33;break;
        case 'voices':
          level=(.026+.059*main+.031*(1-fade(35,61,d))+.021*square+.027*garden+.049*terrace)
            *(.83+.14*Math.sin(.25*time+s)+.09*Math.cos(ambient*.32+s));
          pan=s*.52+.34*Math.sin(ambient*.113-heading+s);break;
      }
      b.gain.setTargetAtTime(level,now,.23);
      b.pan.setTargetAtTime(pan,now,.135);
    }

    if(speed>.13) {
      if(!this.moving) this.nextFoot=.69;
      this.moving=true;
      this.nextFoot+=Math.min(.1,dt)*speed/Math.min(1.26,.52+.144*speed);
      if(this.nextFoot>=1) {
        this.nextFoot%=1;
        this.left=!this.left;
        const index=Math.floor(Math.random()*this.steps.length);
        const intensity=.108+.068*clamp(speed/4);
        this.play(this.steps[index],intensity*between(.82,1.05),
          between(.93,1.082)*(garden>.7?.958:1),this.left?-.14:.14,0,garden>.72?3350:5200);
      }
    } else this.moving=false;

    if(t>this.bellAt && this.bell) {
      const bearing=.73*Math.sin(.47-heading);
      const tone=between(.972,1.03);
      this.play(this.bell,.092-.032*garden,tone,bearing);
      if(Math.random()>.41) this.play(this.bell,.062,tone*.84,bearing-.07,1.62);
      this.bellAt=t+between(44,74);
    }
    if(!this.nearGarden&&garden>.08) {
      this.gullAt=t+between(2,6);
      this.birdAt=t+between(.2,2);
    }
    if(!this.nearPort&&port>.22) this.hornAt=t+between(4,12);
    if(t>this.gullAt&&((position?position.x<48:d<48)||garden>.04)) {
      const bearing=.8*Math.sin((garden>.04?1.83:-1.62)-heading),tone=between(.87,1.09);
      this.play(this.seabird,between(.019,.036),tone,bearing,0,3200);
      if(Math.random()<.6) this.play(this.seabird,.018,tone*1.08,bearing*.84,.74,2700);
      this.gullAt=t+between(19,39);
    }
    if(garden>.08&&t>this.birdAt) {
      const side=between(-.95,.95);
      const count=Math.floor(between(2,5));
      for(let i=0;i<count;i++) this.play(this.chirp,between(.008,.017),between(.82,1.16),side,i*.214);
      this.birdAt=t+between(4.7,12.2);
    }
    if(port>.22&&t>this.hornAt) {
      this.play(this.ferry,.035,between(.81,1.06),.67*Math.sin(1.6-heading));
      this.hornAt=t+between(50,90);
    }
    this.nearGarden=garden>.08;this.nearPort=port>.22;
  }
}
