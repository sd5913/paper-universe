(()=>{
const root=new URL('../',document.currentScript.src);
const unlocked=()=>{try{return localStorage.getItem('paper-universe:fairy-awake')==='1'}catch(_){return false}};
const img=document.createElement('img');img.src=new URL('assets/unlocked-fairy.png',root);img.alt='';img.setAttribute('aria-hidden','true');
Object.assign(img.style,{position:'fixed',pointerEvents:'none',zIndex:'2147483646',display:'none',transformOrigin:'center',filter:'drop-shadow(3px 6px 8px rgba(55,65,50,.26))'});document.body.append(img);
let x=0,y=0,tx=0,ty=0,active=false,last=0;
window.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!unlocked())return;tx=e.clientX;ty=e.clientY;if(!active){x=tx;y=ty;active=true}},{passive:true});
function hide(){active=false;img.style.display='none'}
document.documentElement.addEventListener('pointerleave',hide);window.addEventListener('blur',hide);window.addEventListener('pageshow',hide);
function frame(t){const dt=Math.min(50,t-last||16.7);last=t;if(active&&unlocked()){const h=106*innerHeight/560,w=h*252/256;const ease=1-Math.pow(.91,dt/16.667);const old=x;x+=(Math.max(w/2,Math.min(innerWidth-w/2,tx))-x)*ease;y+=(Math.max(h/2,Math.min(innerHeight-h/2,ty))+Math.sin(t*.0042)*5*innerHeight/560-y)*ease;const tilt=Math.max(-.22,Math.min(.22,(x-old)*.03*860/innerWidth));img.style.display='block';img.style.width=w+'px';img.style.height=h+'px';img.style.left=(x-w/2)+'px';img.style.top=(y-h/2)+'px';img.style.transform=`rotate(${tilt}rad) scaleX(${1+Math.sin(t*.0132)*.038})`;}else img.style.display='none';requestAnimationFrame(frame)}requestAnimationFrame(frame);
})();
