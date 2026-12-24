/* Keyboard tones + drum kit, all synthesized with Web Audio (no downloads). */
(function(){
const TY={s:'sine',t:'triangle',w:'sawtooth',q:'square'};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const I=[];
function add(g,n,s){s.g=g;s.n=n;s.id=I.length;I.push(s)}
/* layer = [wave, freq multiple, gain, detune cents, decay seconds (0 = follow envelope)]
   A attack, D decay time, S sustain level (0 = dies away on its own), kd = higher notes decay faster,
   lp = [start cutoff x pitch, end x pitch, seconds, Q], fm = [ratio, index, seconds, end share],
   vib = [Hz, cents, delay], tr = [Hz, depth], nz = [gain, seconds, pitch x, Q, keeps going],
   fmt = vowel filters, drv = distortion, oct = octave shift, rel = release, rv = reverb */
const DRAW=[['s',.5,.5],['s',1,1],['s',2,.8],['s',3,.45],['s',4,.35],['s',6,.15],['s',8,.1]];
const STR=[['w',1,.35,-10],['w',1,.35,0],['w',1,.35,10],['w',2,.12,5]];
/* Piano */
add('Piano','Grand Piano',{L:[['s',1,.9],['s',2,.5,0,1.3],['s',3,.3,0,.8],['s',4,.2,0,.55],['s',5,.12,0,.4],['s',6,.08,0,.3],['t',1,.25,5]],A:.003,D:1.7,S:0,kd:.5,lp:[9,3,.6,.7],nz:[.1,.03,6,.8],rel:.2,rv:.25});
add('Piano','Bright Piano',{L:[['s',1,.8],['s',2,.7,0,1.5],['s',3,.55,0,1],['s',4,.4,0,.7],['s',5,.3,0,.5],['s',6,.2,0,.4],['s',7,.12,0,.3],['s',8,.08,0,.25]],A:.002,D:1.5,S:0,kd:.5,lp:[14,5,.8,.7],nz:[.12,.03,7,.8],rel:.18,rv:.2});
add('Piano','Honky-Tonk Piano',{L:[['s',1,.6,-14],['s',1,.6,14],['s',2,.35,-10,1.2],['s',2,.35,10,1.2],['s',3,.25,0,.8],['s',4,.15,0,.5]],A:.003,D:1.3,S:0,kd:.5,lp:[10,4,.5,.7],nz:[.1,.03,6,.8],rel:.15,rv:.15});
add('Piano','Electric Piano',{L:[['s',1,1],['s',12,.05,0,.05]],fm:[1,1.6,.7,.15],tr:[5,.12],A:.004,D:1.6,S:0,kd:.4,rel:.25,rv:.2});
add('Piano','FM E-Piano',{L:[['s',1,1],['s',2,.2,0,.5]],fm:[2,2.5,.35,.3],A:.003,D:1.3,S:.05,kd:.4,rel:.2,rv:.25});
add('Piano','Clavinet',{L:[['w',1,.8],['q',1,.3]],A:.002,D:.35,S:.2,lp:[12,3,.06,3],rel:.04});
add('Piano','Harpsichord',{L:[['w',1,.6],['q',2,.3],['w',1,.3,8]],A:.001,D:.7,S:0,lp:[14,6,.2,1],nz:[.15,.01,8,.7],rel:.04,rv:.2});
/* Bells and mallets */
add('Bells & Mallets','Music Box',{L:[['s',1,1]],fm:[3.5,1.1,.2,0],A:.002,D:1.1,S:0,kd:.3,oct:1,rel:.3,rv:.3});
add('Bells & Mallets','Celesta',{L:[['s',1,1],['s',4,.2,0,.25]],A:.003,D:1.3,S:0,kd:.3,oct:1,rel:.3,rv:.3});
add('Bells & Mallets','Glockenspiel',{L:[['s',1,1],['s',2.76,.5,0,.4],['s',5.4,.25,0,.2]],A:.002,D:1.6,S:0,kd:.3,oct:1,rel:.3,rv:.3});
add('Bells & Mallets','Vibraphone',{L:[['s',1,1],['s',4,.15,0,.4]],tr:[5.5,.3],A:.003,D:3,S:0,kd:.3,nz:[.04,.02,4,1],rel:.5,rv:.3});
add('Bells & Mallets','Marimba',{L:[['s',1,1],['s',4,.35,0,.07],['s',10,.1,0,.03]],A:.002,D:.55,S:0,kd:.6,rel:.08,rv:.15});
add('Bells & Mallets','Xylophone',{L:[['s',1,1],['s',3,.5,0,.1],['s',6,.25,0,.05]],A:.001,D:.35,S:0,kd:.4,rel:.05,rv:.15});
add('Bells & Mallets','Tubular Bells',{L:[['s',1,1,0,3],['s',2,.6,0,2.5],['s',2.76,.5,0,2],['s',4.2,.3,0,1.4],['s',5.4,.2,0,1],['s',6.8,.12,0,.7]],A:.002,D:3.5,S:0,kd:.2,rel:.5,rv:.5});
add('Bells & Mallets','Kalimba',{L:[['t',1,1],['s',6,.15,0,.1]],A:.002,D:.9,S:0,kd:.4,nz:[.05,.01,6,1],rel:.2,rv:.25});
/* Organ */
add('Organ','Drawbar Organ',{L:DRAW,A:.008,D:.05,S:1,tr:[6.5,.08],vib:[6.5,3,0],nz:[.05,.01,4,1],rel:.04,rv:.2});
add('Organ','Rock Organ',{L:DRAW,A:.006,D:.05,S:1,drv:2.5,vib:[6.5,4,0],rel:.04,rv:.15});
add('Organ','Church Organ',{L:[['s',.5,.7],['s',1,1],['s',2,.7],['s',3,.4],['s',4,.5],['s',6,.2],['s',8,.15]],A:.07,D:.1,S:1,nz:[.03,0,3,1,1],rel:.3,rv:.7});
add('Organ','Accordion',{L:[['w',1,.5,-9],['w',1,.5,9],['q',2,.15]],lp:[5,5,0,.6],A:.05,D:.1,S:1,tr:[5.5,.12],vib:[5.5,6,.2],rel:.08,rv:.2});
/* Strings */
add('Strings','String Ensemble',{L:STR,lp:[4,4,0,.5],A:.3,D:.1,S:1,vib:[5.2,6,.4],rel:.4,rv:.55});
add('Strings','Slow Strings',{L:STR,lp:[4,4,0,.5],A:.8,D:.1,S:1,vib:[5.2,6,.5],rel:1,rv:.6});
add('Strings','Violin',{L:[['w',1,.6],['w',1,.4,7]],lp:[6,6,0,1.5],A:.09,D:.1,S:1,vib:[5.5,15,.15],rel:.12,rv:.3});
add('Strings','Cello',{L:[['w',1,.6],['w',1,.4,-6],['s',2,.2]],lp:[4,3,.1,1],A:.12,D:.1,S:1,vib:[4.8,10,.2],oct:-1,rel:.2,rv:.35});
add('Strings','Harp',{L:[['s',1,1],['s',2,.45,0,.6],['s',3,.25,0,.4],['s',4,.12,0,.3]],A:.003,D:1.8,S:0,kd:.5,nz:[.06,.01,8,1],rel:.35,rv:.45});
add('Strings','Pizzicato',{L:[['w',1,.9],['s',1,.4]],lp:[10,1.5,.04,1],A:.002,D:.12,S:0,rel:.05,rv:.15});
/* Brass */
add('Brass','Brass Section',{L:[['w',1,.45,-6],['w',1,.45,6]],lp:[1.2,5,.1,1.3],A:.05,D:.15,S:.85,rel:.12,rv:.3});
add('Brass','Trumpet',{L:[['w',1,.8],['q',1,.2]],lp:[2,9,.05,2],A:.03,D:.1,S:.9,vib:[5.3,10,.3],rel:.08,rv:.25});
add('Brass','Analog Brass',{L:[['w',1,.5,-11],['w',1,.5,11],['w',.5,.3]],lp:[1,4,.12,2.5],A:.08,D:.15,S:.8,rel:.2,rv:.25});
/* Winds */
add('Winds','Saxophone',{L:[['w',1,.55],['q',1,.35],['s',2,.1]],lp:[4,5,.04,2.5],A:.04,D:.1,S:.9,vib:[5,9,.25],nz:[.06,0,2,.9,1],rel:.1,rv:.25});
add('Winds','Flute',{L:[['s',1,1],['t',2,.12]],A:.07,D:.1,S:1,vib:[5,10,.3],nz:[.09,0,4,1.5,1],rel:.12,rv:.3});
add('Winds','Clarinet',{L:[['q',1,.7]],lp:[3,3,0,.7],A:.05,D:.1,S:1,vib:[5,6,.3],nz:[.04,0,2,1,1],rel:.1,rv:.25});
add('Winds','Oboe',{L:[['w',1,.6]],lp:[5,5,0,4],A:.05,D:.1,S:1,vib:[5.5,10,.2],nz:[.04,0,3,1,1],rel:.1,rv:.25});
add('Winds','Pan Flute',{L:[['s',1,1]],A:.08,D:.1,S:1,vib:[4.5,8,.4],nz:[.28,0,3,3,1],rel:.15,rv:.4});
add('Winds','Whistle',{L:[['s',1,1]],A:.12,D:.1,S:1,vib:[6,20,.25],nz:[.03,0,6,2,1],oct:1,rel:.1,rv:.25});
/* Guitar and bass */
add('Guitar & Bass','Nylon Guitar',{L:[['w',1,.5],['s',1,.6],['s',2,.2,0,.3]],lp:[8,1.8,.18,1],A:.002,D:1.1,S:0,kd:.4,nz:[.12,.01,5,1],rel:.15,rv:.25});
add('Guitar & Bass','Steel Guitar',{L:[['w',1,.55],['w',1,.3,6],['s',2,.2]],lp:[14,2.5,.2,1.2],A:.002,D:.9,S:0,kd:.4,nz:[.1,.01,6,1],rel:.12,rv:.25});
add('Guitar & Bass','Clean Electric Guitar',{L:[['w',1,.5],['s',1,.5],['w',1,.3,9],['t',2,.15,0,.4]],lp:[7,3,.3,2],A:.003,D:1.6,S:.12,rel:.1,rv:.3});
add('Guitar & Bass','Overdrive Guitar',{L:[['w',1,.6],['w',1,.4,7]],lp:[8,4,.3,1],drv:6,A:.003,D:1.5,S:.35,rel:.08,rv:.2});
add('Guitar & Bass','Synth Bass',{L:[['w',1,.7],['s',.5,.7],['q',1,.2]],lp:[8,1.5,.12,4],oct:-1,A:.003,D:.4,S:.6,rel:.06});
add('Guitar & Bass','Acoustic Bass',{L:[['s',1,1],['t',2,.3,0,.4]],lp:[5,2,.15,.7],oct:-1,A:.008,D:.9,S:.15,kd:.4,nz:[.15,.02,3,1],rel:.1,rv:.1});
/* Synth */
add('Synth','Saw Lead',{L:[['w',1,.5,-7],['w',1,.5,7]],lp:[6,6,0,1],A:.01,D:.1,S:.9,vib:[5,6,.35],rel:.1,rv:.2});
add('Synth','Square Lead',{L:[['q',1,.6],['q',1,.4,9]],lp:[7,7,0,1.5],A:.01,D:.1,S:.9,vib:[5.5,8,.3],rel:.08,rv:.2});
add('Synth','Super Saw',{L:[['w',1,.25,-22],['w',1,.25,-11],['w',1,.25,0],['w',1,.25,11],['w',1,.25,22]],lp:[6,6,0,1],A:.02,D:.1,S:1,rel:.2,rv:.3});
add('Synth','Warm Pad',{L:[['w',1,.35,-8],['w',1,.35,8],['t',1,.4],['s',.5,.3]],lp:[3,3,0,.8],A:.6,D:.1,S:1,vib:[4.5,5,.5],rel:.9,rv:.6});
add('Synth','Choir Ahh',{L:[['w',1,.8],['w',1,.5,8]],fmt:[[800,6,1],[1150,8,.6],[2900,10,.25]],A:.25,D:.1,S:1,vib:[5.2,12,.25],rel:.45,rv:.6});
add('Synth','Space Pad',{L:[['w',1,.3,-12],['q',1,.2,12],['s',2,.3,3]],lp:[1,6,2.5,3],A:1,D:.1,S:1,tr:[.3,.2],rel:1.2,rv:.8});
add('Synth','Pluck Synth',{L:[['w',1,.6],['q',1,.3,-5]],lp:[14,1.5,.09,3],A:.002,D:.35,S:0,rel:.08,rv:.2});
add('Synth','8-Bit Chip',{L:[['q',1,.5]],A:.002,D:.1,S:1,rel:.03});

/* levels so every tone is about as loud as the others (measured, see vol.json step) */
const VOL={"Grand Piano": 0.69, "Bright Piano": 0.68, "Honky-Tonk Piano": 0.82, "Electric Piano": 0.84, "FM E-Piano": 0.64, "Clavinet": 1.13, "Harpsichord": 1.97, "Music Box": 0.81, "Celesta": 0.76, "Glockenspiel": 0.69, "Vibraphone": 0.58, "Marimba": 1.15, "Xylophone": 1.36, "Tubular Bells": 0.55, "Kalimba": 1.09, "Drawbar Organ": 0.33, "Rock Organ": 0.41, "Church Organ": 0.32, "Accordion": 0.95, "String Ensemble": 1.31, "Slow Strings": 1.62, "Violin": 1.01, "Cello": 1.13, "Harp": 0.68, "Pizzicato": 1.78, "Brass Section": 1.28, "Trumpet": 0.7, "Analog Brass": 1.1, "Saxophone": 0.7, "Flute": 0.51, "Clarinet": 0.59, "Oboe": 1.13, "Pan Flute": 0.51, "Whistle": 0.52, "Nylon Guitar": 0.87, "Steel Guitar": 2.03, "Clean Electric Guitar": 0.78, "Overdrive Guitar": 0.52, "Synth Bass": 0.62, "Acoustic Bass": 0.74, "Saw Lead": 1.11, "Square Lead": 0.63, "Super Saw": 1.31, "Warm Pad": 1.07, "Choir Ahh": 1.96, "Space Pad": 1.11, "Pluck Synth": 1.68, "8-Bit Chip": 0.84};
I.forEach(s=>{s.vol=VOL[s.n]||1});

function noiseBuf(ctx){const b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
function curve(k){const c=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;c[i]=Math.tanh(k*x)/Math.tanh(k)}return c}
const CURVES={};
function makeBus(ctx){
  const inp=ctx.createGain(),lpf=ctx.createBiquadFilter(),comp=ctx.createDynamicsCompressor(),master=ctx.createGain();
  lpf.type='lowpass';lpf.frequency.value=20000;lpf.Q.value=.8;
  comp.threshold.value=-14;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.004;comp.release.value=.2;master.gain.value=.9;
  inp.connect(lpf);lpf.connect(comp);comp.connect(master);master.connect(ctx.destination);
  const rv=ctx.createGain(),conv=ctx.createConvolver(),wet=ctx.createGain(),len=Math.floor(ctx.sampleRate*1.8),ir=ctx.createBuffer(2,len,ctx.sampleRate);
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  conv.buffer=ir;wet.gain.value=.4;rv.connect(conv);conv.connect(wet);wet.connect(lpf);
  return{in:inp,rv,lpf,nz:noiseBuf(ctx)}}

function voiceOn(ctx,bus,S,n,v,t){
  const oct=Math.pow(2,S.oct||0),f=440*Math.pow(2,(n-69)/12)*oct,vel=Math.max(.05,v/127);
  const ps=Math.pow(2,-(n-60)/12*(S.kd||0)),A=S.A||.005,D=(S.D||.5)*ps,Sl=S.S||0,R=S.rel||.1;
  const out=ctx.createGain(),env=ctx.createGain(),mix=ctx.createGain(),stops=[];
  const peak=.5*S.vol*(.3+.7*vel);
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(peak,t+A);env.gain.setTargetAtTime(peak*Sl,t+A,D);
  let vl=null,fmo=null;
  if(S.vib){vl=ctx.createOscillator();const g=ctx.createGain();vl.frequency.value=S.vib[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(S.vib[1],t+S.vib[2]+.25);vl.connect(g);vl.start(t);stops.push(vl);vl.g=g}
  if(S.fm){fmo=ctx.createOscillator();fmo.frequency.value=f*S.fm[0];const g=ctx.createGain(),dev=S.fm[1]*(.4+.6*vel)*f*S.fm[0];g.gain.setValueAtTime(dev,t);g.gain.setTargetAtTime(dev*S.fm[3],t,S.fm[2]*ps);fmo.connect(g);fmo.start(t);stops.push(fmo);fmo.g=g}
  S.L.forEach((l,i)=>{
    const o=ctx.createOscillator(),g=ctx.createGain();o.type=TY[l[0]];o.frequency.value=f*l[1];if(l[3])o.detune.value=l[3];
    g.gain.setValueAtTime(l[2],t);if(l[4])g.gain.setTargetAtTime(0,t,l[4]*ps);
    if(vl)vl.g.connect(o.detune);if(fmo&&i===0)fmo.g.connect(o.frequency);
    o.connect(g);g.connect(mix);o.start(t);stops.push(o)});
  let head=mix;
  if(S.drv){const ws=ctx.createWaveShaper();ws.curve=CURVES[S.drv]||(CURVES[S.drv]=curve(S.drv));ws.oversample='2x';head.connect(ws);head=ws}
  if(S.lp){const fl=ctx.createBiquadFilter();fl.type='lowpass';fl.Q.value=S.lp[3]||.7;
    if(S.lp[2]){fl.frequency.setValueAtTime(clamp(f*S.lp[0]*(.55+.9*vel),80,16000),t);fl.frequency.setTargetAtTime(clamp(f*S.lp[1],80,16000),t,S.lp[2])}else fl.frequency.value=clamp(f*S.lp[1],80,16000);
    head.connect(fl);head=fl}
  if(S.fmt){S.fmt.forEach(m=>{const b=ctx.createBiquadFilter(),g=ctx.createGain();b.type='bandpass';b.frequency.value=m[0];b.Q.value=m[1];g.gain.value=m[2]*1.6;head.connect(b);b.connect(g);g.connect(env)})}
  else head.connect(env);
  if(S.nz){const src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=bus.nz;src.loop=true;bp.type='bandpass';bp.frequency.value=clamp(f*S.nz[2],200,12000);bp.Q.value=S.nz[3]||1;
    g.gain.setValueAtTime(S.nz[0]*(S.nz[4]?1:3),t);if(!S.nz[4])g.gain.setTargetAtTime(0,t,S.nz[1]);
    src.connect(bp);bp.connect(g);g.connect(env);src.start(t);stops.push(src)}
  if(S.tr){const l=ctx.createOscillator(),g=ctx.createGain();l.frequency.value=S.tr[0];g.gain.value=peak*S.tr[1];l.connect(g);g.connect(env.gain);l.start(t);stops.push(l)}
  env.connect(out);out.connect(bus.in);
  if(S.rv&&bus.rv){const s=ctx.createGain();s.gain.value=S.rv;out.connect(s);s.connect(bus.rv)}
  const auto=Sl<.02,stopAt=t+A+D*8+.1,stopAll=tt=>stops.forEach(s=>{try{s.stop(tt)}catch(e){}});
  if(auto)stopAll(stopAt);
  const o={o:{stop:stopAll},g:out,rel:R,off(tt){out.gain.setTargetAtTime(0,tt,R);if(!auto)stopAll(tt+R*8+.05)}};
  return o}

/* drum kit */
const DR=['Kick','Snare','Clap','Hi-hat','Open hat','Tom','Cowbell'];
function drum(ctx,bus,k,t,vel){
  const out=ctx.createGain();out.gain.value=vel*[.85,1.3,3.5,1.4,1.2,.9,1.3][k];out.connect(bus.in);
  const nz=(freq,q,type)=>{const s=ctx.createBufferSource(),b=ctx.createBiquadFilter();s.buffer=bus.nz;b.type=type||'bandpass';b.frequency.value=freq;b.Q.value=q||1;s.connect(b);return{s,b}};
  const env=(node,a,d,pk)=>{const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);node.connect(g);g.connect(out);return g};
  const osc=(type,f0,f1,dt)=>{const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dt);return o};
  if(k===0){const o=osc('sine',160,42,.14);env(o,.002,.42,1.1);o.start(t);o.stop(t+.5);const c=nz(3000,1);env(c.b,.001,.02,.3);c.s.start(t);c.s.stop(t+.05)}
  else if(k===1){const o=osc('triangle',210,160,.08);env(o,.001,.13,.55);o.start(t);o.stop(t+.2);const c=nz(2200,.7);env(c.b,.001,.2,.9);c.s.start(t);c.s.stop(t+.25)}
  else if(k===2){[0,.011,.022].forEach((d,i)=>{const c=nz(1300,1.2);const g=ctx.createGain();g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.8,t+d+.002);g.gain.exponentialRampToValueAtTime(.0001,t+d+(i<2?.012:.16));c.b.connect(g);g.connect(out);c.s.start(t+d);c.s.stop(t+d+.2)})}
  else if(k===3){const c=nz(8000,.8,'highpass');env(c.b,.001,.05,.55);c.s.start(t);c.s.stop(t+.08)}
  else if(k===4){const c=nz(7500,.8,'highpass');env(c.b,.002,.32,.5);c.s.start(t);c.s.stop(t+.4)}
  else if(k===5){const o=osc('sine',200,95,.18);env(o,.002,.35,1);o.start(t);o.stop(t+.4)}
  else{const b=ctx.createBiquadFilter();b.type='bandpass';b.frequency.value=800;b.Q.value=1.4;b.connect(out);[560,845].forEach(f=>{const o=ctx.createOscillator();o.type='square';o.frequency.value=f;const g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.4,t+.002);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.connect(g);g.connect(b);o.start(t);o.stop(t+.32)})}
}
window.SYN={list:I,groups:[...new Set(I.map(s=>s.g))],makeBus,voiceOn,drum,DRUMS:DR};
})();
