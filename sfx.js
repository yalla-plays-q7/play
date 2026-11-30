(function(){
var AC=window.AudioContext||window.webkitAudioContext,ctx=null,mute=false,eng=null;
try{mute=localStorage.getItem("yp_mute")==="1"}catch(e){}
function init(){if(!AC)return null;if(!ctx){try{ctx=new AC()}catch(e){return null}}if(ctx.state==="suspended")ctx.resume();return ctx}
function tone(f,t0,d,type,vol,f2){var c=init();if(!c||mute)return;var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+(t0||0);o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.2,t+.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}
function noise(t0,d,vol,fc){var c=init();if(!c||mute)return;var n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(var i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);var s=c.createBufferSource();s.buffer=b;var f=c.createBiquadFilter();f.type="lowpass";f.frequency.value=fc||1200;var g=c.createGain();g.gain.value=vol||.3;s.connect(f);f.connect(g);g.connect(c.destination);s.start(c.currentTime+(t0||0))}
var S={
 tap:function(){tone(660,0,.06,"triangle",.12)},
 ok:function(){tone(660,0,.12,"sine",.22);tone(880,.1,.12,"sine",.22);tone(1320,.2,.2,"sine",.2)},
 no:function(){tone(220,0,.18,"sawtooth",.18,150);tone(150,.16,.28,"sawtooth",.18,90)},
 tick:function(){tone(1000,0,.05,"square",.1)},
 win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.12,.22,"triangle",.22)});tone(1047,.5,.5,"triangle",.2)},
 lose:function(){[392,330,262,196].forEach(function(f,i){tone(f,i*.2,.3,"sawtooth",.15)})},
 coin:function(){tone(988,0,.07,"square",.12);tone(1319,.07,.18,"square",.12)},
 crash:function(){noise(0,.5,.5,900);tone(120,0,.4,"sawtooth",.25,40)},
 engineStart:function(){var c=init();if(!c||mute||eng)return;var o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain();o.type="sawtooth";o2.type="square";o.frequency.value=60;o2.frequency.value=30;g.gain.value=.035;o.connect(g);o2.connect(g);g.connect(c.destination);o.start();o2.start();eng={o:o,o2:o2,g:g}},
 engine:function(sp){if(!eng||!ctx)return;var f=55+sp/10;eng.o.frequency.setTargetAtTime(f,ctx.currentTime,.1);eng.o2.frequency.setTargetAtTime(f/2,ctx.currentTime,.1)},
 engineStop:function(){if(!eng)return;try{eng.g.gain.setTargetAtTime(0,ctx.currentTime,.05);var e=eng;setTimeout(function(){try{e.o.stop();e.o2.stop()}catch(x){}},300)}catch(x){}eng=null},
 isMuted:function(){return mute},
 setMute:function(m){mute=!!m;try{localStorage.setItem("yp_mute",mute?"1":"0")}catch(e){}if(mute)S.engineStop();btn()}
};
window.SFX=S;
var b=null;function btn(){if(b)b.textContent=mute?"🔇":"🔊"}
function ui(){b=document.createElement("button");b.setAttribute("aria-label","الصوت");b.style.cssText="position:fixed;bottom:10px;left:10px;z-index:99999;width:42px;height:42px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:20px;padding:0;cursor:pointer";btn();b.addEventListener("click",function(e){e.stopPropagation();init();S.setMute(!mute);if(!mute)S.tap()});b.addEventListener("pointerdown",function(e){e.stopPropagation()});document.body.appendChild(b)}
if(document.body)ui();else document.addEventListener("DOMContentLoaded",ui);
["pointerdown","touchstart","keydown"].forEach(function(ev){document.addEventListener(ev,function(){init()},{passive:true})});
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("button,a");if(t&&t!==b&&!t.classList.contains("ans"))S.tap()},true);
})();
