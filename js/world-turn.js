(()=>{
const script=document.currentScript;let turning=false;
const style=document.createElement('style');style.textContent=`.world-curl{position:fixed;right:0;bottom:0;width:225px;height:90px;z-index:10001;border:0;background:transparent;color:#6b6356;font:16px Georgia,serif;cursor:pointer;text-align:right;padding:0 85px 12px 0;display:flex;align-items:flex-end;justify-content:flex-end;white-space:nowrap}.world-curl:after{content:'';position:absolute;right:0;bottom:0;width:82px;height:82px;background:linear-gradient(135deg,transparent 49%,#b8dcf2 50%);clip-path:polygon(100% 0,100% 100%,0 100%)}.world-curl:before{content:'';position:absolute;right:0;bottom:0;width:82px;height:82px;background:#f5efe2;clip-path:polygon(100% 0,0 100%,12% 12%);filter:drop-shadow(-4px -4px 5px #0004);z-index:1}.world-curl:hover:before,.world-curl:hover:after{width:90px;height:90px}.world-turn-sheet{position:fixed;inset:0;z-index:2147483647;pointer-events:auto;background:linear-gradient(90deg,#d8cbb5,#fff9eb 12%,#f5efe2 88%,#d8cbb5);transform-origin:left center;animation:worldTurn .32s ease-in-out forwards}@keyframes worldTurn{from{transform:perspective(1400px) rotateY(89deg)}to{transform:perspective(1400px) rotateY(0deg)}}`;document.head.append(style);
// Native same-origin document snapshots keep the actual next world underneath the turning page.
const prefetch=url=>{const l=document.createElement('link');l.rel='prefetch';l.href=url;document.head.append(l)};
const target=script.dataset.next || (location.pathname.includes('/living-world/')?'../weather_world/index.html':null);
if(target)prefetch(target);
window.paperTurnTo=url=>{if(turning)return;turning=true;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){location.assign(url);return;}
 if('onpageswap' in window && 'onpagereveal' in window){location.assign(url);return;}
 const sheet=document.createElement('div');sheet.className='world-turn-sheet';document.body.append(sheet);
 try{sessionStorage.setItem('paper-universe:turn-arrival','1')}catch(_){}
 let done=false;const go=()=>{if(done)return;done=true;location.assign(url)};
 sheet.addEventListener('animationend',go,{once:true});setTimeout(go,500);
};
if(script.dataset.next){const b=document.createElement('button');b.className='world-curl';b.textContent=script.dataset.label+' ▸';b.onclick=()=>window.paperTurnTo(script.dataset.next);document.body.append(b);const fix=document.createElement('style');fix.textContent='#remove,#reset{position:relative} .world-curl{bottom:0}';document.head.append(fix);const reset=document.getElementById('reset');if(reset){let p=reset.parentElement; p.style.bottom='95px';}}
window.addEventListener('pageshow',e=>{if(e.persisted){turning=false;document.querySelector('.world-turn-sheet')?.remove()}});
})();
