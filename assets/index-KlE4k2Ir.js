(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();const W2="modulepreload",V2=function(e){return"/cozy-preview/"+e},ah={},p=function(t,n,s){let o=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),a=r?.nonce||r?.getAttribute("nonce");o=Promise.allSettled(n.map(l=>{if(l=V2(l),l in ah)return;ah[l]=!0;const c=l.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${d}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":W2,c||(f.as="script"),f.crossOrigin="",f.href=l,a&&f.setAttribute("nonce",a),document.head.appendChild(f),c)return new Promise((h,g)=>{f.addEventListener("load",h),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return o.then(r=>{for(const a of r||[])a.status==="rejected"&&i(a.reason);return t().catch(i)})},U2="fdd3ab772b06",kc="cozy-sw-killed";let lh=!1;async function Q2(e){try{const t=new AbortController,n=setTimeout(()=>t.abort(),4e3),s=await fetch(e+"sw-switch.json?t="+Date.now(),{cache:"no-store",signal:t.signal});if(clearTimeout(n),!s.ok)return!1;const o=await s.json();return!!o&&o.sw==="off"}catch{return!1}}async function N2(e){const t=location.origin+e,n=e==="/kids-house-game/";try{for(const s of await navigator.serviceWorker.getRegistrations())(s.scope===t||s.scope.startsWith(t))&&await s.unregister()}catch{}try{if("caches"in self)for(const s of await caches.keys())(n&&s==="cozy-v1"||s.startsWith("cozy:"+e+":"))&&await caches.delete(s)}catch{}}async function q2(e){if(!("serviceWorker"in navigator))return;const t=navigator.serviceWorker;if(await Q2(e.base)){await N2(e.base);let o=!1;try{o=sessionStorage.getItem(kc)==="1",sessionStorage.setItem(kc,"1")}catch{o=!0}t.controller&&!o&&location.reload();return}try{sessionStorage.removeItem(kc)}catch{}t.addEventListener("message",o=>{const i=o.data;i&&i.type==="cozy-sw"&&typeof i.build=="string"&&!i.build.startsWith("__")&&i.build!==U2&&!lh&&(lh=!0,F2(e))}),t.addEventListener("controllerchange",()=>{try{t.controller?.postMessage({type:"cozy-build?"})}catch{}});let n;try{n=await t.register(e.base+"sw.js")}catch{return}try{t.controller?.postMessage({type:"cozy-build?"})}catch{}let s=Date.now();document.addEventListener("visibilitychange",()=>{document.visibilityState!=="visible"||Date.now()-s<10*6e4||(s=Date.now(),n?.update().catch(()=>{}))})}function F2(e){const t=()=>location.reload(),n=()=>{if(e.safeNow&&!e.safeNow()){setTimeout(n,2e3);return}(e.showNote??j2)(t)};n()}function j2(e){if(document.querySelector(".updateNote"))return;const t=document.createElement("div");t.className="toast grownNotice updateNote",t.setAttribute("role","status"),t.innerHTML='<span>New stuff! Tap to refresh</span><button type="button">Refresh</button>',t.addEventListener("click",e),(document.getElementById("toastLane")??document.body).appendChild(t)}const Z2=150;function G2(e,t,n){const s=n.gap??Z2,o=Math.max(n.minY,Math.min(n.maxY,e.y)),i=a=>Math.max(n.minX,Math.min(n.maxX,a)),r=a=>t.every(l=>Math.abs(l.x-a)>=s||Math.abs(l.y-o)>=s*.6);for(let a=0;a<=12;a++)for(const l of a?[1,-1]:[1]){const c=i(e.x+l*a*s*.6);if(r(c))return{x:c,y:o}}return{x:i(e.x),y:o}}const cr="#5a3d5c",ae=(e=4)=>`stroke="${cr}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`,_c=["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#4dabf7","#b197fc"],Zn=1e3,Gn=700,$c="M 30 660 C 150 640, 200 540, 330 545 S 540 650, 690 600 S 925 470, 850 375 S 640 330, 520 355 S 270 385, 250 285 S 330 145, 480 150 S 700 200, 790 150",ls={x:115,y:170},wn={x:880,y:120},vn={x:600,y:480},cs={x:400,y:260},W0=(e,t,n=1,s="#5cc985")=>`<g transform="translate(${e} ${t}) scale(${n})"><ellipse cx="0" cy="22" rx="20" ry="6" fill="#000" opacity=".1"/><rect x="-5" y="2" width="10" height="20" rx="4" fill="#c99366" ${ae(3)}/><circle cx="0" cy="-10" r="20" fill="${s}" ${ae(3)}/><circle cx="-12" cy="-2" r="12" fill="${s}" ${ae(3)}/><circle cx="12" cy="-3" r="13" fill="${s}" ${ae(3)}/><circle cx="-5" cy="-16" r="5" fill="#fff" opacity=".35"/></g>`,Gs=(e,t,n=1)=>`<g transform="translate(${e} ${t}) scale(${n})" fill="#fff"><ellipse cx="0" cy="10" rx="46" ry="22"/><ellipse cx="-36" cy="16" rx="28" ry="16"/><ellipse cx="38" cy="14" rx="30" ry="18"/><ellipse cx="10" cy="2" rx="24" ry="18"/></g>`,qi=(e,t,n,s=1)=>`<g transform="translate(${e} ${t}) scale(${s})">${[0,72,144,216,288].map(o=>`<circle cx="${(Math.cos(o*Math.PI/180)*8).toFixed(1)}" cy="${(Math.sin(o*Math.PI/180)*8).toFixed(1)}" r="6.5" fill="${n}" ${ae(2)}/>`).join("")}<circle r="4.5" fill="#ffd43b" ${ae(2)}/></g>`,ds=(e,t,n)=>`<g transform="translate(${e} ${t})">${[0,72,144,216,288].map(s=>`<circle cx="${Math.cos(s*Math.PI/180)*4}" cy="${Math.sin(s*Math.PI/180)*4}" r="3.6" fill="${n}"/>`).join("")}<circle r="2.6" fill="#ffd43b"/></g>`;function Y2(){return`<svg class="mapBg" viewBox="0 0 ${Zn} ${Gn}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${Zn}" height="${Gn}" rx="34" fill="#a6e3a0"/>
  <g fill="#b6f0c8"><ellipse cx="160" cy="420" rx="150" ry="90"/><ellipse cx="760" cy="250" rx="170" ry="70"/><ellipse cx="480" cy="640" rx="140" ry="50"/><ellipse cx="930" cy="600" rx="90" ry="110"/></g>
  <g fill="#93d78e" opacity=".7"><ellipse cx="420" cy="260" rx="70" ry="30"/><ellipse cx="80" cy="560" rx="60" ry="26"/><ellipse cx="700" cy="420" rx="50" ry="22"/></g>
  <!-- pond -->
  <ellipse cx="120" cy="470" rx="72" ry="40" fill="#8ecae6" ${ae()}/><ellipse cx="108" cy="462" rx="42" ry="16" fill="#bde6f7"/><path d="M150 480 q8 -6 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <!-- side paths to the park and the ranch -->
  <path d="M250 285 Q190 250 150 215" fill="none" stroke="${cr}" stroke-width="30" stroke-linecap="round"/><path d="M250 285 Q190 250 150 215" fill="none" stroke="#f2dcb8" stroke-width="22" stroke-linecap="round"/>
  <!-- the street -->
  <path d="${$c}" fill="none" stroke="${cr}" stroke-width="58" stroke-linecap="round"/>
  <path id="mapRoad" d="${$c}" fill="none" stroke="#f2dcb8" stroke-width="48" stroke-linecap="round"/>
  <path d="${$c}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="18 16" stroke-linecap="round" opacity=".9"/>
  <!-- town square -->
  <g transform="translate(${vn.x} ${vn.y})"><circle r="74" fill="#f7e6c8" ${ae()}/><circle r="74" fill="none" stroke="#e6cfa6" stroke-width="10" stroke-dasharray="10 12" transform="scale(.82)"/>
    <circle r="30" fill="#bde6f7" ${ae()}/><circle r="13" fill="#fff6e6" ${ae(3)}/><path d="M0 -13 Q-8 -32 -16 -20 M0 -13 Q8 -32 16 -20 M0 -13 V-34" fill="none" stroke="#74c0fc" stroke-width="4" stroke-linecap="round"/>
    ${ds(-52,-40,"#ff8fab")}${ds(54,-38,"#b197fc")}${ds(-56,40,"#ffd43b")}${ds(52,44,"#ff8fab")}</g>
  ${[[60,330,"#ff8fab"],[300,470,"#b197fc"],[430,560,"#ffd43b"],[760,520,"#ff8fab"],[950,260,"#b197fc"],[600,260,"#ffd43b"],[380,90,"#ff8fab"],[40,120,"#b197fc"],[960,420,"#ffd43b"],[840,640,"#b197fc"],[210,620,"#ff8fab"]].map(([e,t,n])=>ds(+e,+t,String(n))+ds(+e+14,+t+8,String(n))).join("")}
  </svg>`}function ch(e,t,n=Zn,s=Gn){const o=[];let i=7;const r=()=>(i=(i*9301+49297)%233280)/233280;for(let a=0;a<260&&o.length<34;a++){const l=30+r()*(n-60),c=40+r()*(s-70);t(l,c)||e.some(d=>Math.hypot(d.x-l,d.y-c)<d.r)||(e.push({x:l,y:c,r:46}),o.push(W0(l,c,.75+r()*.45,["#5cc985","#4fbf7a","#78d39a"][a%3])))}return`<svg class="mapTrees" viewBox="0 0 ${n} ${s}" xmlns="http://www.w3.org/2000/svg">${o.join("")}</svg>`}function K2(e,t){const n=e/2,s=`M ${n} 36 C ${n-36} ${t*.28}, ${n+28} ${t*.48}, ${n-8} ${t*.68} S ${n+18} ${t*.86}, ${n} ${t-28}`;return`<svg class="mapBg" viewBox="0 0 ${e} ${t}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${e}" height="${t}" rx="28" fill="#a6e3a0"/>
  <g fill="#b6f0c8"><ellipse cx="${e*.22}" cy="${t*.22}" rx="90" ry="48"/><ellipse cx="${e*.78}" cy="${t*.42}" rx="80" ry="40"/><ellipse cx="${e*.3}" cy="${t*.72}" rx="100" ry="46"/></g>
  <ellipse cx="78" cy="${t*.58}" rx="46" ry="28" fill="#8ecae6" ${ae()}/><ellipse cx="70" cy="${t*.56}" rx="24" ry="10" fill="#bde6f7"/>
  <path d="${s}" fill="none" stroke="${cr}" stroke-width="44" stroke-linecap="round"/>
  <path d="${s}" fill="none" stroke="#f2dcb8" stroke-width="34" stroke-linecap="round"/>
  <path d="${s}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 12" stroke-linecap="round" opacity=".9"/>
  ${[[40,250,"#ff8fab"],[500,280,"#b197fc"],[70,520,"#ffd43b"],[490,640,"#ff8fab"],[50,860,"#74c0fc"],[500,980,"#ffd43b"]].map(([o,i,r])=>ds(+o,+i,String(r))+ds(+o+16,+i+10,String(r))).join("")}
  </svg>`}const X2=(e,t,n=1,s="#4fbf7a")=>`<g transform="translate(${e} ${t}) scale(${n})"><ellipse cx="0" cy="10" rx="28" ry="8" fill="#000" opacity=".08"/><circle cx="-14" cy="-2" r="16" fill="${s}" ${ae(3)}/><circle cx="14" cy="0" r="18" fill="${s}" ${ae(3)}/><circle cx="0" cy="-12" r="14" fill="${s}" ${ae(3)}/><circle cx="-4" cy="-16" r="4" fill="#fff" opacity=".28"/></g>`,J2=(e,t,n="#ff8fab")=>`<g transform="translate(${e} ${t})"><ellipse cx="-7" cy="-2" rx="8" ry="5" fill="${n}" ${ae(2)} transform="rotate(-24)"/><ellipse cx="7" cy="-2" rx="8" ry="5" fill="${n}" ${ae(2)} transform="rotate(24)"/><ellipse cx="-6" cy="4" rx="6" ry="4" fill="#b197fc" ${ae(1.6)} transform="rotate(18)"/><ellipse cx="6" cy="4" rx="6" ry="4" fill="#b197fc" ${ae(1.6)} transform="rotate(-18)"/><path d="M0 -6 V8" ${ae(2)}/></g>`;function ew(e,t,n){const s=e/2,o=(f,h,g)=>h>t*.4&&h<t-28&&Math.abs(f-s)>52&&!n.some(y=>Math.hypot(y.x-f,y.y-h)<y.r+g),i=[.07,.15,.22,.78,.85,.93],r=[.46,.54,.62,.7,.78,.86,.93],a=["#ff8fab","#b197fc","#ffd43b","#74c0fc","#69db7c"],l=[];let c=0;r.forEach((f,h)=>{i.forEach((g,y)=>{const b=Math.round(e*g+((h+y)%2?8:-6)),$=Math.round(t*f);if((h+y)%3===0){if(!o(b,$,34))return;l.push(X2(b,$,.85+y%2*.15,["#4fbf7a","#5cc985","#3dae6a"][(h+y)%3]))}else{if(!o(b,$,18))return;const m=a[(h*2+y)%a.length];l.push(qi(b,$,m,.85)),(h+y)%2===0&&o(b+18,$+12,14)&&l.push(qi(b+18,$+12,a[(h+y+2)%a.length],.7))}c++})});const d=[[e*.2,t*.5],[e*.8,t*.66],[e*.18,t*.84]];for(const[f,h]of d)o(f,h,16)&&l.push(J2(Math.round(f),Math.round(h),c%2?"#ffd43b":"#ff8fab"));return`<svg class="mapMeadowFill" viewBox="0 0 ${e} ${t}" xmlns="http://www.w3.org/2000/svg">${l.join("")}</svg>`}const tw=`<svg class="mapSkyArt" viewBox="0 0 900 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
  ${Gs(280,28,1.05)}${Gs(430,8,.8)}${Gs(560,36,.95)}
  ${Gs(250,88,.75)}${Gs(390,108,1.05)}${Gs(540,96,.85)}${Gs(640,78,.7)}
  <g fill="none" stroke-linecap="round">
    ${["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#4dabf7"].map((e,t)=>`<path d="M300 ${118+t*6} A70 48 0 0 1 430 ${112+t*6}" stroke="${e}" stroke-width="5"/>`).join("")}
  </g>
</svg>`,nw=`<svg class="mapMeadowArt" viewBox="0 0 900 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path d="M0 108 C 90 62 170 118 280 84 C 390 50 470 112 590 78 C 700 48 790 100 900 72 V 220 H0 Z" fill="#c9f2c4"/>
  <path d="M0 148 C 130 108 250 168 400 132 C 540 100 680 168 900 128 V 260 H0 Z" fill="#9be39a"/>
  <path d="M0 200 C 160 168 320 230 500 196 C 660 168 780 220 900 190 V 320 H0 Z" fill="#7dce78"/>
  <g stroke="#c99366" stroke-width="7" stroke-linecap="round">
    <path d="M16 168 H884"/><path d="M16 194 H884"/>
    ${Array.from({length:17},(e,t)=>`<path d="M${28+t*52} 146 V218"/>`).join("")}
  </g>
  <g stroke="#fff6e6" stroke-width="3" stroke-linecap="round" opacity=".9">
    <path d="M16 164 H884"/><path d="M16 190 H884"/>
  </g>
  ${[[48,188,"#ff8fab",.85],[120,176,"#ffd43b",.7],[200,198,"#b197fc",.9],[280,172,"#ff8fab",.75],[360,204,"#74c0fc",.8],[450,178,"#ffd43b",.85],[530,200,"#ff8fab",.75],[620,174,"#b197fc",.8],[700,196,"#69db7c",.7],[790,180,"#ffd43b",.85]].map(([e,t,n,s])=>qi(+e,+t,String(n),+s)).join("")}
  ${[[80,248,"#ff8fab"],[160,268,"#b197fc"],[250,242,"#ffd43b"],[340,274,"#ff8fab"],[430,250,"#74c0fc"],[520,270,"#b197fc"],[610,246,"#ffd43b"],[700,272,"#ff8fab"],[790,252,"#69db7c"]].map(([e,t,n])=>qi(+e,+t,String(n),1.05)).join("")}
  ${[[110,304,"#ffd43b"],[230,292,"#ff8fab"],[360,308,"#b197fc"],[490,294,"#74c0fc"],[620,306,"#ff8fab"],[750,296,"#ffd43b"]].map(([e,t,n])=>qi(+e,+t,String(n),.9)).join("")}
</svg>`,dh=`<svg viewBox="0 0 200 170"><ellipse class="parkLawn" cx="100" cy="100" rx="94" ry="62" fill="#7fd68a" ${ae()}/>
  <ellipse cx="62" cy="120" rx="30" ry="14" fill="#8ecae6" ${ae(3)}/>
  <path d="M96 60 L80 120 M96 60 L112 120 M150 60 L134 120 M150 60 L166 120 M92 60 H154" fill="none" stroke="#ff6b6b" stroke-width="7" stroke-linecap="round"/><path d="M96 60 L80 120 M96 60 L112 120 M150 60 L134 120 M150 60 L166 120 M92 60 H154" fill="none" ${ae(2)}/>
  <path d="M112 62 V100 M134 62 V100" ${ae(2.5)}/><rect x="104" y="98" width="16" height="7" rx="3" fill="#ffd43b" ${ae(2.5)}/><rect x="126" y="98" width="16" height="7" rx="3" fill="#74c0fc" ${ae(2.5)}/>
  ${W0(40,66,1)}
  <path d="M150 128 L176 88 H186 L162 132 Z" fill="#b197fc" ${ae(3)}/><path d="M178 88 V132" ${ae(4)}/>
</svg>`,fh=`<svg viewBox="0 0 220 180"><ellipse class="ranchGrass" cx="110" cy="132" rx="104" ry="44" fill="#a6e3a0" ${ae()}/>
  ${_c.map((e,t)=>`<path d="M${20+t*7} 120 A${90-t*7} ${84-t*7} 0 0 1 ${200-t*7} 120" fill="none" stroke="${e}" stroke-width="7"/>`).join("")}
  <path d="M60 140 V82 L80 58 H140 L160 82 V140 Z" fill="#ef5b5b" ${ae(4)}/>
  <path d="M56 84 L80 54 H140 L164 84" fill="none" stroke="${cr}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  ${_c.map((e,t)=>`<path d="M56 84 L80 54 H140 L164 84" fill="none" stroke="${e}" stroke-width="1.3" transform="translate(0 ${-3+t*1.2})"/>`).join("")}
  <rect x="88" y="100" width="44" height="40" rx="3" fill="#d94848" ${ae(3)}/><path d="M88 100 L132 140 M132 100 L88 140" stroke="#fff6e6" stroke-width="3"/>
  <rect x="94" y="70" width="32" height="18" rx="4" fill="#fff6e6" ${ae(3)}/>
  <path d="M10 150 H52 M168 150 H212 M14 140 V158 M30 140 V158 M46 140 V158 M174 140 V158 M190 140 V158 M206 140 V158" stroke="#fff6e6" stroke-width="5" stroke-linecap="round"/><path d="M10 150 H52 M168 150 H212" ${ae(1.5)}/>
  <g transform="translate(178 122) scale(.42)"><ellipse cx="0" cy="0" rx="34" ry="18" fill="#fff" ${ae(5)}/><path d="M24 -8 L40 -34 L54 -26 L36 2 Z" fill="#fff" ${ae(5)}/>${_c.slice(0,4).map((e,t)=>`<path d="M38 ${-34+t*5} q-14 4 -20 14" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round"/>`).join("")}<path d="M-20 14 V34 M20 14 V34" ${ae(6)}/></g>
</svg>`,ph=`<svg viewBox="0 0 190 156">
  <ellipse cx="95" cy="118" rx="88" ry="32" fill="#ffd0e6" ${ae()}/>
  <path d="M28 108 V62 L95 28 L162 62 V108 Z" fill="#fff0f6" ${ae(4)}/>
  <path d="M22 66 L95 22 L168 66" fill="#ff6b9a" ${ae(4)}/>
  <path d="M22 66 L95 22 L168 66" fill="none" stroke="#ffd43b" stroke-width="3" stroke-dasharray="6 5"/>
  <rect x="78" y="78" width="34" height="30" rx="4" fill="#ff8ec8" ${ae(3)}/>
  <path d="M95 86 C90 80 82 82 86 90 C90 96 95 100 95 100 C95 100 100 96 104 90 C108 82 100 80 95 86 Z" fill="#ff4d94" stroke="#fff" stroke-width="1.5"/>
  <rect x="42" y="74" width="22" height="16" rx="3" fill="#66d9e8" ${ae(2)}/><rect x="126" y="74" width="22" height="16" rx="3" fill="#d0bfff" ${ae(2)}/>
  ${[36,52,68,84,100,116,132,148].map((e,t)=>`<circle class="clubBulb" cx="${e}" cy="58" r="3.2" fill="${["#ff7eb3","#ffd43b","#66d9e8","#d0bfff"][t%4]}" ${ae(1.4)}/>`).join("")}
  <circle cx="154" cy="48" r="3" fill="#fff" opacity=".9"/><circle cx="40" cy="44" r="2.4" fill="#fff" opacity=".85"/>
</svg>`,xf=`<svg viewBox="0 0 48 48"><path d="M6 12 L17 8 L31 13 L42 9 V36 L31 40 L17 35 L6 39 Z" fill="#fff3b0" ${ae(3)}/><path d="M17 8 V35 M31 13 V40" ${ae(2.5)}/><path d="M9 30 Q16 22 22 27 T38 18" fill="none" stroke="#ff8fab" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 4"/><circle cx="36" cy="18" r="4" fill="#ff6b6b" ${ae(2)}/></svg>`,Mf=e=>e.indexOf("data-chibi")>=0?e.replace('viewBox="0 0 200 320"','viewBox="24 0 152 168"'):e.replace('viewBox="0 0 100 160"','viewBox="14 2 72 74"'),V0=e=>String(e||"").replace(/^pack:/,"").toLowerCase(),sw={piano:"keys",keyboard:"keys",stove:"stove","yard-swing":"swing","cc-macrame-swing":"swing","little-slide":"slide",aquarium:"water","cc-cottage-aquarium":"water",fish:"water","pink-fountain":"water","lily-pond":"water",birdbath:"water","doll-house":"dollhouse"};function Lf(e){return sw[V0(e)]??null}const ow=e=>V0(e)==="rubber-ducky",Ys={play:110,listen:260,stir:140,swing:70,slide:90,look:200,kneel:120},hh=9e3;function iw(e,t,n,s,o={}){const i=Lf(e);if(!i)return null;switch(i){case"keys":return o.keysPlaying?.has(t)?!s&&n<=Ys.play?{kind:"play",d:n}:n<=Ys.listen?{kind:"listen",d:n+40}:null:null;case"stove":return!s&&o.opened?.has(t)&&n<=Ys.stir?{kind:"stir",d:n}:null;case"swing":return!s&&n<=Ys.swing?{kind:"swing",d:n}:null;case"slide":return!s&&n<=Ys.slide?{kind:"slide",d:n}:null;case"water":return n<=Ys.look?{kind:"look",d:n+20}:null;case"dollhouse":return!s&&n<=Ys.kneel?{kind:"kneel",d:n}:null}}const El=e=>String(e||"").replace(/^pack:/,"").toLowerCase(),rw={"cute-speaker":"stereo","cc-record-player":"stereo","retro-radio":"stereo","music-box":"musicbox",tv:"tv",fireplace:"fire","brick-fireplace":"fire","wc-woodstove":"fire",woodstove:"fire","wc-stone-hearth":"fire","fire-pit":"fire"};function ys(e){return rw[El(e)]??null}function U0(e){return ys(e)!==null}function Ef(e){const t=El(e);return t==="ball"||t==="beach-ball"||t==="balloon"?"bounce":t==="teddy"||/plush/.test(t)?"hug":null}const Yn=e=>/(^|-)tub$/.test(El(e)),Ts=e=>/fridge$/.test(El(e)),aw={stereo:220,musicbox:160,tv:280,fire:230},hd=70,Sf=130,lw=.4,cw=6,uh=2e4,ze=900,dw=["stereo","tv","fire","musicbox"];function Q0(e,t){let n=2166136261;const s=e+"|"+t;for(let o=0;o<s.length;o++)n^=s.charCodeAt(o),n=Math.imul(n,16777619);return(n>>>0)%1e3/1e3}const xc=(e,t)=>Math.hypot(e.x-t.x,(e.y-t.y)*1.5);function fw(e,t,n={}){const s=new Map,o=[...t].sort((a,l)=>a.id<l.id?-1:a.id>l.id?1:0),i=e.filter(a=>a.on&&ys(a.kind)&&!(ys(a.kind)==="musicbox"&&n.musicBoxDone?.has(a.id))),r=[];for(const a of o){if(a.lying)continue;let l=null;for(const c of dw){for(const d of i){if(ys(d.kind)!==c)continue;const f=xc(a,d);if(f>aw[c]||a.seated&&c!=="tv"&&c!=="musicbox")continue;const h=c==="stereo"?"dance":c==="tv"?"watch":c==="fire"?"warm":"sway";(!l||f<l.d||f===l.d&&d.id<l.it.id)&&(l={c:a,it:d,d:f,kind:h})}if(l)break}if(!l)for(const c of e){const d=iw(c.kind,c.id,xc(a,c),!!a.seated,{...n,opened:n.opened??n.fridgesOpen});if(d&&(!l||d.d<l.d||d.d===l.d&&c.id<l.it.id)&&(l={c:a,it:c,d:d.d,kind:d.kind}),a.seated)continue;const f=Ef(c.kind);let h=null,g=xc(a,c);f&&g<=hd?h=f:Ts(c.kind)&&n.fridgesOpen?.has(c.id)&&g<=Sf?h="nibble":Yn(c.kind)&&Math.abs(a.x-c.x)<=(c.w??240)*lw&&Math.abs(a.y-c.y)<=40&&(h="bathe"),h&&(!l||g<l.d||g===l.d&&c.id<l.it.id)&&(l={c:a,it:c,d:g,kind:h})}l&&r.push(l)}r.sort((a,l)=>a.d-l.d||(a.c.id<l.c.id?-1:1));for(const a of r.slice(0,cw))s.set(a.c.id,{kind:a.kind,item:a.it.id,phase:Q0(a.it.id,a.c.id),face:a.it.x<a.c.x?-1:1});return s}function po(e,t,n){return-((n+e*t)%t)}const _t=e=>"preview:"+e,pw=400,Sl=["#ffe0c4","#f6d2b5","#f1c27d","#e0ac69","#c9956c","#c68642","#a86b3c","#8d5524","#5c3a1e","#3d2914"],Tl=["#2b1d16","#5b3a29","#a0522d","#f4d58d","#ff8fab","#8ecae6","#b388d6","#ff9f43","#1d1416","#c8602a","#7a4b32","#f7f1e8"],Tf=["#5a321c","#3f9b52","#3d7ec4","#c48a3a","#7b4fb8"],Qt=["#ff7aa8","#ffd166","#5aa9e6","#80ed99","#c9a0dc","#ff9f68","#ffffff","#5a3d5c","#ff8f7a","#7ec8c3","#f7f3ee","#f4a3c8","#6b8e4e","#e8d5b5","#ef6b6b","#3d4a6b"],Al=["short","bob","buns","topbun","pixie","long","wavy","puffs","afro","curlybob","coily","boxbraids","braids","sidebraid","crown","pony","sidepony","pigtails","lowbun","locs","halfup","bangs","sidebangs","wavybob"],Pl=["classic","stripes","hoodie","sweater","tank","puff","ruffle","button","jersey","cardigan","bib","raincoat"],Rl=["pants","jeans","shorts","skirt","tutu","leggings","overalls","joggers"],Cl=["","twirl","sundress","party","pinafore","jumper","ballet","nightgown","raindress"],Il=["classic","sneakers","lightup","boots","rainboots","sandals","maryjanes","slippers"],Bl=["round","big","sleepy","sparkle","soft","bright"],qo=["glasses","square","sunnies","bow","bigbow","headband","flower","cap","beanie","sunhat","catears","earmuffs"],hw=new Set(Al),uw=new Set(Pl),gw=new Set(Rl),mw=new Set(Cl),yw=new Set(Il),ww=new Set(Bl),bw=new Set(qo),vw=new Set(["short","pixie","coily","afro","bangs"]),kw=new Set(["buns","puffs"]),_w=new Set(["topbun","lowbun"]),$w={hair:"buns",hairC:"#5b3a29",skin:"#f1c27d",eyes:"round",eyeC:"#5a321c",freckles:!1,blush:!0,top:"classic",topC:"#ff7aa8",bottom:"pants",bottomC:"#5aa9e6",dress:"",dressC:"#ff7aa8",shoes:"classic",shoesC:"#5a3d5c",accC:"#ffd166"};function xw(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Co(e,t){return typeof e=="string"&&t.has(e)}function In(e,t){if(typeof e!="string")return null;const n=e.trim().toLowerCase();for(let s=0;s<t.length;s++)if(t[s]===n)return t[s];return null}function Sr(e){if(!xw(e))return null;let t=0;try{t=JSON.stringify(e).length}catch{return null}if(t>pw)return null;const n={v:1};Co(e.hair,hw)&&(n.hair=e.hair);const s=In(e.hairC,Tl);s&&(n.hairC=s);const o=In(e.skin,Sl);o&&(n.skin=o),Co(e.eyes,ww)&&(n.eyes=e.eyes);const i=In(e.eyeC,Tf);i&&(n.eyeC=i),(e.freckles===!0||e.freckles===!1)&&(n.freckles=e.freckles),(e.blush===!0||e.blush===!1)&&(n.blush=e.blush),Co(e.top,uw)&&(n.top=e.top);const r=In(e.topC,Qt);r&&(n.topC=r),Co(e.bottom,gw)&&(n.bottom=e.bottom);const a=In(e.bottomC,Qt);a&&(n.bottomC=a),Co(e.dress,mw)&&(n.dress=e.dress);const l=In(e.dressC,Qt);l&&(n.dressC=l),Co(e.shoes,yw)&&(n.shoes=e.shoes);const c=In(e.shoesC,Qt);if(c&&(n.shoesC=c),Array.isArray(e.acc)){const f=[];for(let h=0;h<e.acc.length&&f.length<2;h++){const g=e.acc[h];typeof g=="string"&&bw.has(g)&&f.indexOf(g)<0&&f.push(g)}n.acc=f}const d=In(e.accC,Qt);return d&&(n.accC=d),n}function Hs(e){const t=$w,n=e??{};return{v:1,hair:n.hair??t.hair,hairC:n.hairC??t.hairC,skin:n.skin??t.skin,eyes:n.eyes??t.eyes,eyeC:n.eyeC??t.eyeC,freckles:n.freckles??t.freckles,blush:n.blush??t.blush,top:n.top??t.top,topC:n.topC??t.topC,bottom:n.bottom??t.bottom,bottomC:n.bottomC??t.bottomC,dress:n.dress??t.dress,dressC:n.dressC??t.dressC,shoes:n.shoes??t.shoes,shoesC:n.shoesC??t.shoesC,acc:n.acc?n.acc.slice():[],accC:n.accC??t.accC}}function gh(e){const t=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!t){const s=/^#([0-9a-f]{3})$/i.exec(e.trim());return s?[parseInt(s[1][0]+s[1][0],16),parseInt(s[1][1]+s[1][1],16),parseInt(s[1][2]+s[1][2],16)]:null}const n=parseInt(t[1],16);return[n>>16&255,n>>8&255,n&255]}function Zr(e,t){const n=In(e,t);if(n)return n;const s=gh(e);if(!s)return t[0];let o=t[0],i=1e12;for(let r=0;r<t.length;r++){const a=gh(t[r]);if(!a)continue;const l=(s[0]-a[0])*(s[0]-a[0])+(s[1]-a[1])*(s[1]-a[1])+(s[2]-a[2])*(s[2]-a[2]);l<i&&(i=l,o=t[r])}return o}function Mw(e){return vw.has(e)?0:kw.has(e)?2:_w.has(e)?3:1}function Lw(e){for(let t=0;t<e.length;t++){const n=e[t];if(n==="glasses"||n==="square"||n==="sunnies")return 2}for(let t=0;t<e.length;t++){const n=e[t];if(n==="cap"||n==="beanie"||n==="sunhat")return 3}for(let t=0;t<e.length;t++){const n=e[t];if(n==="bow"||n==="bigbow")return 1}return 0}function Ol(e){const t=Hs(e),n=t.dress!=="";return{skin:t.skin,hair:t.hairC,hairStyle:Mw(t.hair),shirt:n?t.dressC:t.topC,pants:n?t.dressC:t.bottomC,acc:Lw(t.acc)}}const Ew=["short","bob","buns","topbun"];function dr(e){const t=typeof e.hairStyle=="number"&&e.hairStyle>=0&&e.hairStyle<=3?Math.round(e.hairStyle):0,n=e.acc===1?["bow"]:e.acc===2?["glasses"]:e.acc===3?["cap"]:[],s=Zr(String(e.shirt??""),Qt);return{v:1,hair:Ew[t],hairC:Zr(String(e.hair??""),Tl),skin:Zr(String(e.skin??""),Sl),eyes:"round",eyeC:"#5a321c",freckles:!1,blush:!0,top:"classic",topC:s,bottom:"pants",bottomC:Zr(String(e.pants??""),Qt),dress:"",dressC:s,shoes:"classic",shoesC:"#5a3d5c",acc:n,accC:"#ffd166"}}function fr(e){const t=Sr(e)??{},n=Hs(t);return{...Ol(n),look2:n}}const Sw=new Set(["glasses","square","sunnies"]),Tw=new Set(["bow","bigbow","flower","headband"]),Aw=new Set(["cap","beanie","sunhat","catears","earmuffs"]);function Qa(e){return Sw.has(e)?"face":Tw.has(e)?"bow":Aw.has(e)?"hat":"other"}function it(e,t){return t[Math.floor(e()*t.length)]}function Dl(e=Math.random){const t=e()<.38,n=e();let s=[];if(n<.22)s=[];else if(n<.68)s=[it(e,qo)];else{const o=it(e,qo),i=qo.filter(r=>Qa(r)!==Qa(o));s=[o,it(e,i)]}return{v:1,hair:it(e,Al),hairC:it(e,Tl),skin:it(e,Sl),eyes:it(e,Bl),eyeC:it(e,Tf),freckles:e()<.4,blush:e()<.85,top:it(e,Pl),topC:it(e,Qt),bottom:it(e,Rl),bottomC:it(e,Qt),dress:t?it(e,Cl.filter(o=>o!=="")):"",dressC:it(e,Qt),shoes:it(e,Il),shoesC:it(e,Qt),acc:s,accC:it(e,Qt)}}function Pw(e,t=Math.random){const n=e.characters[0];if(!n)return e;const s=Dl(t),o=Ol(s),i=e.characters.slice();return i[0]={...n,...o,look2:s},{...e,characters:i}}function N0(e){const t=e.characters[0];if(!t||t.look2)return e;const n=e.characters.slice();return n[0]={...t,look2:{...dr(t),eyes:"sparkle"}},{...e,characters:n}}function Rw(e){const t=[e.skin,e.hair,e.hairStyle,e.shirt,e.pants,e.acc,e.look2?JSON.stringify(e.look2):""].join("|");return e.costume?t+"|cos:"+e.costume:t}const mh={m:10,d:24},yh={m:11,d:2},Na={yellow:"#ffd166",denim:"#4f7fb8",rose:"#f28fb0",mint:"#7fd8b8"},Cw=["helper-yellow","helper-denim","helper-rose","helper-mint","witch","cat","ghost","skeleton","bat"],Iw=new Set(Cw),wh={helper:"Yellow Helper",witch:"Witch hat",cat:"Black cat",ghost:"Ghost sheet",skeleton:"Bone PJs",bat:"Bat cape"};function To(e){return typeof e=="string"&&Iw.has(e)?e:null}function Bw(e=new Date){const t=e.getMonth()+1,n=e.getDate();return t===mh.m?n>=mh.d:t===yh.m?n<=yh.d:!1}function Ow(){const e=typeof globalThis<"u"?globalThis:{};if(typeof e.__costumeDate=="string"){const t=new Date(e.__costumeDate+"T12:00:00");if(!isNaN(+t))return t}return new Date}function zl(){return Bw(Ow())}function Dw(e){if(!e||e.costume==null)return null;const t=To(e.costume);return t&&zl()?t:null}const Tr=3600,uo=470,Kn=590,ao=["goat","sheep","piglet","chicks","bunny","cow"],zw=[1085,1215,1345,1470,1600,1735],Hw=520,Af=1900,Pf=[600,800,1e3,1200,1400,1600],ud=435,Ww=["Chestnut","Snowy","Midnight","Sunny","Rainbow"],q0=[2470,2600,2730,2860,2990],go=540,Vw=["pet","carrot","apple","hay"],gd=6,Uw=e=>3175+e*68,Qw=8e4,md=20,Nw=1500,F0=["egg","carrot","flower"],qw={egg:"ranch-egg",carrot:"ranch-carrot",flower:"ranch-bouquet"},Fw=()=>({egg:0,carrot:0,flower:0}),jw=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n?e:null;function Rf(e){const t=Fw();if(!e||typeof e!="object")return t;for(const n of F0)t[n]=jw(e[n],0,md)??0;return t}function Cf(e){const t=Array(gd).fill(null);if(Array.isArray(e))for(let n=0;n<gd;n++){const s=e[n];if(!s||s.seed!=="carrot"&&s.seed!=="flower")continue;const o=Number(s.at),i=Number(s.wet);Number.isFinite(o)&&Number.isFinite(i)&&(t[n]={seed:s.seed,at:o,wet:i})}return t}function Hl(e,t){if(!e||!e.wet)return 0;const n=(t-e.wet)/Qw;return n>=1?3:n>=.4?2:1}function yd(e,t,n,s,o=0){const i=e.slice(),r={...t};switch(n.op){case"plant":return i[n.i]?"taken":(i[n.i]={seed:n.seed,at:s,wet:0},{plots:i,basket:r,garden:!0});case"water":{const a=i[n.i];return a?a.wet?"wet":(i[n.i]={...a,wet:s},{plots:i,basket:r,garden:!0}):"empty"}case"pick":{const a=i[n.i];return a?Hl(a,s)<3?"notReady":r[a.seed]>=md?"full":(r[a.seed]++,i[n.i]=null,{plots:i,basket:r,garden:!0,got:a.seed}):"empty"}case"egg":return s-o<Nw?"slow":r.egg>=md?"full":(r.egg++,{plots:i,basket:r,garden:!1,got:"egg"});case"use":return r.carrot<=0?"none":(r.carrot--,{plots:i,basket:r,garden:!1});case"take":return r[n.kind]<=0?"none":(r[n.kind]--,{plots:i,basket:r,garden:!1})}}const ps=80,Zw=30*24*60*60*1e3,Gw=5,j0=6,os=["#ffd6e8","#fff3b0","#d8f5e8","#e6d6ff","#d6efff"],Yw=/^m[A-Za-z0-9]{4,40}$/,Kw=/^[A-Za-z0-9:_\/.-]{1,80}$/;function Mc(e,t=Date.now()){const n=Math.floor((t-e)/864e5);return n<=0?"today":n===1?"yesterday":n<7?"a few days ago":"a while ago"}function Xw(e,t=Date.now()){const n=e?.letters;if(!Array.isArray(n))return null;const s=[];for(const i of n.slice(-30*2)){if(!i||typeof i!="object")continue;const r=i;if(typeof r.id!="string"||!Yw.test(r.id)||typeof r.from!="string")continue;const a=r.from.normalize("NFC").replace(/\s+/g," ").trim();if(!a||a.length>24||typeof r.fromPid!="string"||!Kw.test(r.fromPid)||typeof r.text!="string"||r.text.length>ps||typeof r.at!="number"||!Number.isFinite(r.at)||t-r.at>Zw||r.at>t+864e5||!Number.isInteger(r.color)||r.color<0||r.color>=Gw||!Number.isInteger(r.sticker)||r.sticker<0||r.sticker>=j0)continue;const l=r.text.normalize("NFKC").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,"").replace(/\s+/g," ").trim();if(l.length>ps)continue;const c={id:r.id,from:a,fromPid:r.fromPid,text:l,color:r.color,sticker:r.sticker,at:r.at};r.read===!0&&(c.read=!0),s.push(c)}const o=s.slice(-30);return o.length?{letters:o}:null}function If(e){return e?.letters.filter(t=>!t.read&&t.text).length??0}const Jw=/^[A-Za-z0-9:_\/.-]{1,80}$/,Z0=/crib|bassinet|high-?chair|cat-bed|pet-bed|dog-bed|kennel|tulip|flower|toadstool|mobile/,Lc={bed:{head:{x:.24,y:.42},pillow:{x:.1,y:.27,w:.22,h:.18},mattress:{x:.36,y:.34,w:.36,h:.16},clip:"starter"},"wooden-bed":{head:{x:.22,y:.53},pillow:{x:.12,y:.36,w:.24,h:.18},mattress:{x:.38,y:.46,w:.32,h:.16},clip:"wooden"},"checker-bed":{head:{x:.23,y:.34},pillow:{x:.09,y:.16,w:.25,h:.22},mattress:{x:.38,y:.28,w:.32,h:.18},clip:"checker"},"bunk-bed":{head:{x:.2,y:.51},pillow:{x:.1,y:.43,w:.26,h:.14},mattress:{x:.3,y:.47,w:.36,h:.14},clip:"bunk"},"canopy-bed":{head:{x:.38,y:.52},pillow:{x:.28,y:.46,w:.24,h:.14},mattress:{x:.48,y:.48,w:.28,h:.16},clip:"canopy"},"cc-heart-bed":{head:{x:.22,y:.67},pillow:{x:.12,y:.58,w:.26,h:.16},mattress:{x:.36,y:.64,w:.36,h:.16},clip:"heart"},"cc-canopy-daybed":{head:{x:.35,y:.6},pillow:{x:.26,y:.5,w:.26,h:.16},mattress:{x:.48,y:.54,w:.3,h:.16},clip:"daybed"},"wc-plaid-bed":{head:{x:.25,y:.29},pillow:{x:.08,y:.14,w:.3,h:.2},mattress:{x:.36,y:.18,w:.3,h:.18},clip:"wooden"}},eb=["bed","pack:wooden-bed","pack:checker-bed","pack:bunk-bed","pack:canopy-bed","pack:cc-heart-bed","pack:cc-canopy-daybed","pack:wc-plaid-bed"];function G0(e){return e==="bed"||/bunk/.test(e)||/daybed/.test(e)?!0:/(^|[-_:])bed$/.test(e)}function Y0(){return eb.slice()}function Wl(e){const t=String(e||"").toLowerCase();if(!t||Z0.test(t)||!G0(t))return null;const n=t.replace(/^pack:/,"");return Lc[n]||Lc[t]||Lc.bed}const tb={head:{x:55.0733,y:59.7445},chest:{x:60,y:114},hip:{x:60,y:138},classic:{x:60,y:52.8}},bh=48,vh=138.24;function K0(e,t){const n=-90*Math.PI/180,s=Math.cos(n),o=Math.sin(n),i=e-bh,r=t-vh,a=bh+s*i-o*r,l=vh+o*i+s*r;return{x:a-60,y:l-192}}function qa(e,t){const n=tb[e],s=K0(n.x,n.y);return{x:t?-s.x:s.x,y:s.y}}const kh=120,Ec=192,nb=.26;function sb(e,t,n,s,o=1){const i=o>0?o:1;if(n==="lie"&&s){const a=-t*i+210.24,l=-e*i+186.24;return{x:-kh*i/2+a,y:-Ec*i+l}}if(n==="lie"){const a=K0(e,t);return{x:a.x*i,y:a.y*i}}const r=n==="sit"?nb*Ec*i:0;return{x:(e-kh/2)*i,y:(t-Ec)*i+r}}function ob(e,t,n,s,o){const i=Wl(e);if(!i||t<1||n<1)return null;const r=qa("head",!1),a=(i.head.x-.5)*t-r.x,l=(i.head.y-1)*n-r.y,c=qa(s,o);return{x:.5+((o?-a:a)+c.x)/t,y:1+(l+c.y)/n}}const ib={"picnic-table":{pose:"sit",spots:[{dx:-.33,dy:-.22},{dx:.33,dy:-.22}]},"cc-window-seat":{pose:"sit",spots:[{dx:-.28,dy:-.26},{dx:.28,dy:-.26}]}},_h=.24,$h=.22,rb=-.3;function Ao(e){const t=String(e||"").toLowerCase();if(!t||Z0.test(t))return null;if(G0(t))return{pose:"lie",spots:[{dx:0,dy:0}]};const n=ib[t.replace(/^pack:/,"")];return n?{pose:n.pose,spots:n.spots.map(s=>({...s}))}:/sofa|couch|loveseat/.test(t)?{pose:"sit",spots:[{dx:-_h,dy:-.33},{dx:_h,dy:-.33}]}:/armchair/.test(t)?{pose:"sit",spots:[{dx:0,dy:-.32}]}:/bench|window-seat/.test(t)?{pose:"sit",spots:[{dx:-$h,dy:-.3},{dx:$h,dy:-.3}]}:/ottoman/.test(t)?{pose:"sit",spots:[{dx:0,dy:-.32}]}:/stool/.test(t)?{pose:"sit",spots:[{dx:0,dy:rb}]}:/rocker/.test(t)?{pose:"sit",spots:[{dx:0,dy:-.38}]}:/chair/.test(t)?{pose:"sit",spots:[{dx:0,dy:-.48}]}:null}function ab(e){const t=Wl(e);if(t)return"k-bed k-bed-"+t.clip;const n=String(e||"").toLowerCase();return/sofa|couch|loveseat/.test(n)?"k-sofa":/window-seat/.test(n)?"k-window":/bench/.test(n)?"k-bench":/picnic-table/.test(n)?"k-picnic":/ottoman/.test(n)?"k-ottoman":/stool/.test(n)?"k-stool":/chair|rocker/.test(n)?"k-chair":""}function X0(e){const t=Ao(e.kind);if(!t)return[];const n=e.scale||1,s=t.pose==="lie"?Wl(e.kind):null;if(s){const o=e.w*n,i=e.h*n,r=qa("head",!1),a=(s.head.x-.5)*o-r.x,l=(s.head.y-1)*i-r.y;return[{x:e.x+(e.flip?-a:a),y:e.footY+l,pose:"lie",n:0}]}return t.spots.map((o,i)=>{const r=o.dx*e.w*n,a=o.dy*e.h*n,l=i===1?1:0;return{x:e.x+(e.flip?-r:r),y:e.footY+a,pose:t.pose,n:l}})}function Fo(e){const t=(a,l)=>({x:a,y:l,seat:null,toast:null,moved:!0});if(e.mode!=="play")return t(e.releaseX,e.releaseY);const n=e.piece;if(!n)return e.via==="drag"?t(e.releaseX,e.releaseY):{x:e.releaseX,y:e.releaseY,seat:null,toast:null,moved:!1};if(e.via==="tap"&&e.alreadyOn===n.id)return t(n.x,n.footY);const s=new Set(e.occupied.filter(a=>a.item===n.id).map(a=>a.n)),o=X0(n).filter(a=>!s.has(a.n));if(!o.length)return e.via==="tap"?{x:e.releaseX,y:e.releaseY,seat:null,toast:"Someone is already there!",moved:!1}:t(e.releaseX,e.releaseY);let i=o[0],r=1/0;for(const a of o){const l=(a.x-e.releaseX)**2+(a.y-e.releaseY)**2;l<r&&(i=a,r=l)}return{x:i.x,y:i.y,seat:{item:n.id,pose:i.pose,n:i.n},toast:null,moved:!0}}const lb={sofa:260,armchair:150,bed:300,chair:100,stool:90,rocker:190,"yard-bench":308,"bar-stool":52.8,"bunk-bed":294,"canopy-bed":294,"cc-bubble-chair":142,"cc-canopy-daybed":276,"cc-dryer-chair":164,"cc-heart-bed":236,"cc-mani-chair":188,"cc-mushroom-stool":112,"cc-scallop-loveseat":248,"checker-bed":196,"cloud-sofa":212,"comfy-armchair":161.7,"cream-sofa":234.6,"egg-chair":126,"fancy-sofa":234.6,"gaming-chair":101.4,"lattice-bench":147,"puffy-stool":46.9,"rocking-chair":137.2,"salon-chair":111.8,"swivel-stool":46.2,"waiting-bench":166.6,"wash-chair":186.2,"wood-armchair":127.4,"wood-stool":46.2,"wooden-bed":235.2};function Dt(e){const t=String(e||"").toLowerCase().replace(/^pack:/,"");return lb[t]??320}const De=540;function As(e,t,n,s=2400){const o=Math.max(0,t)/2+70,i=40;let r=n<e-8?-1:1,a=e+r*o;return(a<i||a>s-i)&&(r=-r,a=e+r*o),a<i&&(a=i),a>s-i&&(a=s-i),{x:a,y:De}}function Bf(e){if(!e||typeof e!="object")return null;const t=e;return typeof t.item!="string"||!Jw.test(t.item)||t.pose!=="sit"&&t.pose!=="lie"||t.n!==0&&t.n!==1?null:{item:t.item,pose:t.pose,n:t.n}}function wd(e,t){if(!e)return null;const n=Bf(e);return!n||!t?.some(s=>s&&s.id===n.item)?null:n}const mo=["sleepy","hungry","playful","clean"],cb=1,db=4*6e4,fb=2*6e4,pb=75e3;function hb(e,t){return e.characters.some(n=>zf(n))?db:t===0?pb:fb}const Of=e=>String(e||"").replace(/^pack:/,"").toLowerCase(),ub=/^(cake|juice|cupcake|cookie|apple|pie|pizza|donut|sandwich|milk|bread|fruit|.*-cake|.*-pie|.*cookies?)$/,Tt=e=>ub.test(Of(e)),Jo=e=>!!Ef(e)||Of(e)==="rubber-ducky";function Df(e){if(!e||typeof e!="object")return null;const t={};for(const n of mo){const s=e[n];if(typeof s!="number"||!Number.isFinite(s))continue;const o=Math.max(0,Math.min(3,Math.round(s)));o<3&&(t[n]=o)}return Object.keys(t).length?t:null}function yo(e,t){const n=e?.needs?.[t];return typeof n=="number"?Math.max(0,Math.min(3,n)):3}function zf(e){let t=null,n=cb+1;for(const s of mo){const o=yo(e,s);o<n&&(n=o,t=s)}return t}function J0(e,t){if(t)return{...e,needs:t};if(!("needs"in e))return e;const{needs:n,...s}=e;return s}const Sc=(e,t)=>Math.hypot(e.x-t.x,(e.y-t.y)*1.5),xh=(e,t)=>!!(e.held.left&&t(e.held.left.kind)||e.held.right&&t(e.held.right.kind)),gb=e=>Dt(e.kind)*(e.scale||1)*(e.size||1);function Hf(e,t,n){const s=e.rooms[t.room]?.items??[];switch(n){case"sleepy":return t.seat?.pose==="lie"&&s.some(o=>o.id===t.seat.item);case"clean":return s.some(o=>Yn(o.kind)&&Math.abs(t.x-o.x)<=Math.max(60,gb(o)*.45)&&Math.abs(t.y-o.y)<=60);case"hungry":return xh(t,Tt)||s.some(o=>Ts(o.kind)&&Sc(t,o)<=Sf+30||Tt(o.kind)&&Sc(t,o)<=hd+40);case"playful":return xh(t,Jo)||s.some(o=>Jo(o.kind)&&Sc(t,o)<=hd+40)}}function mb(e,t){return mo.filter(n=>yo(t,n)<3&&Hf(e,t,n))}function yb(e,t,n){const s=e.characters.find(r=>r.id===t);if(!s||yo(s,n)>=3||!Hf(e,s,n))return e;const o={...s.needs??{}};delete o[n];const i=J0(s,Df(o));return{...e,characters:e.characters.map(r=>r.id===t?i:r)}}function wb(e,t,n){const s=e.characters.find(r=>r.id===t),o=yo(s,n);if(!s||o<=0)return e;const i=J0(s,Df({...s.needs??{},[n]:o-1}));return{...e,characters:e.characters.map(r=>r.id===t?i:r)}}function bb(e,t){const n=Object.values(e.rooms).flatMap(c=>c?.items??[]),s={sleepy:n.some(c=>/bed$|^bed|sofa|couch/.test(Of(c.kind))),hungry:n.some(c=>Ts(c.kind)||Tt(c.kind)),playful:n.some(c=>Jo(c.kind)),clean:n.some(c=>Yn(c.kind))},o=c=>c[(t%c.length+c.length)%c.length],i=[];for(const c of[...e.characters].sort((d,f)=>d.id<f.id?-1:1)){const d=!!zf(c);for(const f of mo)if(s[f]){const h=yo(c,f);h>0&&i.push({id:c.id,need:f,l:h,wish:d})}}if(!i.length)return null;const r=i.filter(c=>!c.wish);if(r.length){const c=r.filter(f=>f.l<3),d=c.length?o(c):o(r);return{id:d.id,need:d.need}}const a=Math.max(...i.map(c=>c.l)),l=o(i.filter(c=>c.l===a));return{id:l.id,need:l.need}}const bd=45e3,vb=["living","bedroom","kitchen","salon","nursery","bathroom","backyard"],Mh=/^[A-Za-z0-9:_\/.-]{1,80}$/,kb=/^[\p{L}\p{N}][\p{L}\p{N}' -]{0,13}$/u,Lh=["feed","burp","change","rock"];function wo(e){const t=String(e||"").toLowerCase();return!t||/mobile/.test(t)?null:/bassinet/.test(t)?"bassinet":t==="crib"||/(^|[-_:])crib$/.test(t)?"crib":null}function _b(e){return e===2?"Cozy":"Happy"}function $b(e){return e+1}function xb(e){return vb.indexOf(e)>=0}function Mb(e){const t=typeof e=="number"&&Number.isFinite(e)?Math.round(e):2;return t<=2?2:t>=4?4:3}function eg(e){if(!e||typeof e!="object")return;const t=e,n={};let s=!1;for(let o=0;o<Lh.length;o++){const i=Lh[o],r=t[i];typeof r=="number"&&Number.isFinite(r)&&(n[i]=r,s=!0)}return s?n:void 0}function un(e){const t={name:e.name,mood:e.mood,spot:e.spot,x:e.x,y:e.y,room:e.room,since:e.since};(e.spot==="crib"||e.spot==="bassinet")&&e.bed&&(t.bed=e.bed),e.spot==="mat"&&e.seat&&(t.seat=e.seat),e.spot==="arms"&&e.holder&&(t.holder=e.holder);const n=eg(e.at);return n&&(t.at=n),t}function Wf(e,t){return JSON.stringify(e)===JSON.stringify(t)}function Lb(e,t){if(!e||typeof e!="object")return null;const n=e,s=String(n.name??"").normalize("NFC").replace(/\s+/g," ").trim();if(!kb.test(s)||(s.match(/\d/g)||[]).length>2)return null;let o=n.spot==="crib"||n.spot==="bassinet"||n.spot==="arms"||n.spot==="mat"?n.spot:"mat";const i=xb(n.room)?n.room:"nursery",r=typeof n.x=="number"&&Number.isFinite(n.x)?Math.max(0,Math.min(2400,n.x)):700,a=typeof n.y=="number"&&Number.isFinite(n.y)?Math.max(0,Math.min(600,n.y)):540,l=typeof n.since=="number"&&Number.isFinite(n.since)?n.since:0,c=Mb(n.mood);let d=typeof n.bed=="string"&&Mh.test(n.bed)?n.bed:void 0,f=Bf(n.seat)??void 0,h=typeof n.holder=="string"&&Mh.test(n.holder)?n.holder:void 0;if(t){const g=t[i]?.items??[];if(o==="crib"||o==="bassinet"){let y=!1;for(let b=0;b<g.length;b++){const $=g[b];$&&$.id===d&&wo(String($.kind||""))===o&&(y=!0)}y||(o="mat",d=void 0)}if(f){let y=!1;for(let b=0;b<g.length;b++)g[b]&&g[b].id===f.item&&(y=!0);y||(f=void 0)}}return o!=="crib"&&o!=="bassinet"&&(d=void 0),o!=="mat"&&(f=void 0),o!=="arms"&&(h=void 0),o==="arms"&&!h&&(o="mat"),un({name:s,mood:c,spot:o,bed:d,seat:f,holder:h,x:r,y:a,room:i,at:eg(n.at),since:l})}function Eb(e,t){const n=e.nursery?.items??[];for(let s=0;s<n.length;s++){const o=n[s];if(!o||!o.id||wo(String(o.kind||""))!=="crib")continue;const i=typeof o.x=="number"&&Number.isFinite(o.x)?o.x:1170,r=typeof o.y=="number"&&Number.isFinite(o.y)?o.y:480;return un({name:"Bean",mood:2,spot:"crib",bed:o.id,x:i,y:r,room:"nursery",since:t})}return un({name:"Bean",mood:2,spot:"mat",x:700,y:540,room:"nursery",since:t})}function Sb(e,t,n){const s=Math.min(4,e.mood+1);return un({...e,mood:s,at:{...e.at||{},[t]:n},since:n})}function Tb(e,t){if(!e.since){const i=un({...e,since:t});return Wf(i,e)?null:i}if(e.mood<=2)return null;const n=Math.floor((t-e.since)/bd);if(n<1)return null;const s=Math.min(n,e.mood-2),o=e.mood-s;return un({...e,mood:o,since:e.since+s*bd})}function vd(e,t,n,s,o){const i=un(t?{...e,spot:"arms",holder:t,room:n,x:s,y:o,bed:void 0,seat:void 0}:{...e,spot:"mat",room:n,x:s,y:o,bed:void 0,seat:void 0,holder:void 0});return Wf(i,e)?e:i}function Ab(e,t,n,s){let o=t.spot==="crib"||t.spot==="bassinet"?t.spot:"mat",i,r;if(o==="crib"||o==="bassinet"){let l=!1;for(let c=0;c<n.length;c++){const d=n[c];d&&d.id===t.bed&&wo(d.kind)===o&&(l=!0)}l&&t.bed?i=t.bed:o="mat"}if(o==="mat"&&t.seat){let l=null;for(let f=0;f<n.length;f++)n[f]&&n[f].id===t.seat.item&&(l=n[f]);const c=l?Ao(l.kind):null;let d=!1;for(let f=0;f<s.length;f++)s[f].item===t.seat.item&&s[f].n===t.seat.n&&(d=!0);l&&c&&c.pose===t.seat.pose&&!d&&(r=t.seat)}const a=un({...e,spot:o,room:t.room,x:t.x,y:t.y,bed:i,seat:r,holder:void 0});return Wf(a,e)?e:a}function Pb(e,t,n,s){const o=e.spot==="mat"&&e.seat?.item===t,i=!!n&&(e.spot==="crib"||e.spot==="bassinet")&&e.bed===t;return!o&&!i?e:un({...e,spot:"mat",x:s?s.x:e.x,y:s?s.y:De,bed:void 0,seat:void 0,holder:void 0})}function tg(e,t){const n=t.scale||1,s=t.w*n,o=t.h*n,i=wo(e);let r=i==="bassinet"?0:-.02*s;const a=i==="bassinet"?-.52*o:-.46*o;return t.flip&&(r=-r),{x:t.x+r,y:t.footY+a}}function Rb(e){const t=(o,i)=>({x:o,y:i,spot:"mat",bed:null,seat:null});if(e.mode!=="play"||!e.piece)return t(e.releaseX,e.releaseY);const n=wo(e.piece.kind);if(n){const o=tg(e.piece.kind,e.piece);return{x:o.x,y:o.y,spot:n,bed:e.piece.id,seat:null}}const s=Fo({mode:"play",via:"drag",releaseX:e.releaseX,releaseY:e.releaseY,piece:e.piece,occupied:e.occupied});return s.seat?{x:s.x,y:s.y,spot:"mat",bed:null,seat:s.seat}:t(e.releaseX,e.releaseY)}function Cb(e,t=2400){const s=t-40>40?t-40:40;let o=e;return o>=40||(o=40),o>s&&(o=s),{x:o,y:De}}function Ib(e,t){return!e||e.spot!=="mat"||!e.seat||e.room!==t?null:{item:e.seat.item,n:e.seat.n}}const pr=["living","bedroom","kitchen","salon","nursery","bathroom","backyard"],Bb=["living","bedroom","kitchen","salon","nursery","bathroom"],ng=["living","bedroom","kitchen","salon","nursery","bathroom","backyard"],It=2400,Qn=600,sg=1e3,ci=(It-sg)/2,Fn=[.75,.875,1,1.25,1.5];function Xn(e){if(typeof e!="number"||!Number.isFinite(e))return 1;let t=1,n=1/0;for(const s of Fn){const o=Math.abs(e-s);o<n&&(n=o,t=s)}return t}function Ne(e){return(e?.scale||1)*Xn(e?.size)}function og(e,t){const n=Xn(t);if(n===1){if(e.size==null)return e;const{size:s,...o}=e;return o}return e.size===n?e:{...e,size:n}}const di=8,Ob=4,Db=5,zb=/^[A-Za-z0-9:_\/.-]{1,80}$/;function Vf(e){const t=e?.dogKennel;if(!t||typeof t!="object"||typeof t.item!="string"||!zb.test(t.item))return null;const n=e.rooms;if(!n)return null;for(const s of Object.values(n))if(s?.items?.some(o=>o&&o.id===t.item&&o.kind==="kennel"))return{item:t.item};return null}function Hb(e,t){return Vf({dogKennel:{item:t},rooms:e.rooms})!==null}const te=(e,t,n,s,o=1)=>({id:e+"-"+s,kind:e,x:t+ci,y:n,flip:!1,z:s,scale:o});function jn(){return{version:3,houseId:"local",currentRoom:"living",rooms:{living:{wallpaper:"#ffd6e0",floor:"#e8b98a",pattern:1,items:[te("sofa",470,470,1),te("lamp",230,470,2),te("plant",760,480,3),te("rug",480,530,0),te("picture",470,200,4),te("cat",600,520,5),te("window",-350,230,6),te("armchair",-300,480,7),te("bookshelf",1250,470,8),te("tree",1500,480,9),te("clock",1100,170,10)]},bedroom:{wallpaper:"#d9ccff",floor:"#f2d0a4",pattern:2,items:[te("bed",450,480,1),te("window",750,230,2),te("teddy",330,500,3),te("stars",300,180,4),te("tub",1350,480,5),te("lamp",-250,470,6),te("flowers",-150,500,7)]},salon:{wallpaper:"#ffe0f0",floor:"#f6d6ff",pattern:2,items:[te("rug",470,540,0),te("mirror",470,150,1),te("vanity",470,480,2),te("perfume",400,345,3),te("polish",450,345,4),te("hairdryer",560,340,5),te("stool",470,545,6),te("lamp",200,470,7),te("flowers",780,480,8),te("picture",780,200,9),te("chair",-250,490,10),te("mirror",-250,170,11),te("plant",1300,480,12)]},kitchen:{wallpaper:"#cdf3dc",floor:"#ffe7a8",pattern:3,items:[te("fridge",200,470,1),te("table",520,500,2),te("cake",520,395,3),te("stove",800,470,4),te("chair",380,500,5),te("chair",660,500,6),te("juice",470,395,7),te("plant",-300,480,8),te("fish",1300,480,9)]},nursery:{wallpaper:"#d6f3ff",floor:"#f3ddc4",pattern:1,items:[te("cloud-rug",480,545,0),te("crib",470,480,1),te("crib-mobile",470,155,2),te("rocker",780,490,3)]},bathroom:{wallpaper:"#d4f4fb",floor:"#f7e7d4",pattern:3,items:[te("bath-mat",180,560,0),te("shower-curtain",-40,520,1),te("soaking-tub",160,500,2),te("rubber-ducky",300,545,3),te("bath-toilet",480,500,4),te("sink-vanity",700,500,5),te("bath-mirror",700,175,6),te("towel-bar",940,200,7)]},backyard:{wallpaper:"#c5ecff",floor:"#b6e3a8",pattern:0,items:[{id:"yard-bench-1",kind:"yard-bench",x:1420,y:372,flip:!1,z:1,scale:1},{id:"tulip-bed-2",kind:"tulip-bed",x:946,y:580,flip:!1,z:2,scale:1}]}},characters:[Ps({id:"c1",skin:"#f1c27d",hair:"#5b3a29",hairStyle:2,shirt:"#ff7aa8",pants:"#5aa9e6",room:"living",x:330+ci,y:540})],soundOn:!0,dogKennel:null,yardBenchRefit:1}}function Ps(e){return{skin:"#f1c27d",hair:"#5b3a29",hairStyle:0,shirt:"#ff7aa8",pants:"#5aa9e6",size:"kid",acc:0,room:"living",x:It/2,y:540,flip:!1,held:{left:null,right:null},...e}}const Ks=(e,t,n)=>Math.max(t,Math.min(n,e)),bi=e=>e.items.reduce((t,n)=>Math.max(t,n.z),0),Wb=e=>e.items.reduce((t,n)=>Math.min(t,n.z),0);function Gr(e,t,n){return{...e,characters:e.characters.map(s=>s.id===t?n(s):s)}}function Vb(e,t,n){const s=e.baby;if(!t||!s||s.spot!=="arms"||s.holder!==t.id||n===s.room)return e;const o=t.room===s.room?t.x:s.x,i=t.room===s.room?t.y:De,r=vd(s,null,s.room,o,i);return!r||r===s?e:{...e,baby:r}}function hr(e){if(!e.seat)return e;const{seat:t,...n}=e;return n}let Fa=null;function ig(){const e=Fa;return Fa=null,e}function Yr(e,t,n,s){if(!e.baby)return e;const o=s?As(s.x,Dt(s.kind)*Ne(s),e.baby.x):null,i=Pb(e.baby,t,n,o);return i===e.baby?e:{...e,baby:i}}function Kr(e,t,n){n&&(Fa={id:t,x:n.x,kind:n.kind,scale:Ne(n)});let s=!1;const o=e.characters.map(i=>{if(i.seat?.item!==t)return i;if(s=!0,!n)return hr(i);const r=As(n.x,Dt(n.kind)*Ne(n),i.x),{seat:a,...l}=i;return{...l,x:r.x,y:r.y}});return s?{...e,characters:o}:e}function Ub(e,t,n,s){if(!s){const i=wd(e.seat,t);return i?e.seat===i?e:{...e,seat:i}:hr(e)}const o=wd(n,t);return o?{...e,seat:o}:hr(e)}function rt(e,t,n){const s=e.rooms[t];if(!s)return e;const o=n(s);return o===s?e:{...e,rooms:{...e.rooms,[t]:o}}}function Qb(e){const t=new Set;let n=!1;const s=e.map(o=>{if(!t.has(o.id))return t.add(o.id),o;n=!0;const i=String(o.id).replace(/-d\d+$/,"").replace(/[^A-Za-z0-9:_/.-]/g,"").slice(0,72)||"item";let r=2,a=(i+"-d"+r).slice(0,80);for(;t.has(a);)r+=1,a=(i+"-d"+r).slice(0,80);return t.add(a),{...o,id:a}});return n?s:e}function Nb(e){let t=!1;const n={...e.rooms};for(const s of pr){const o=e.rooms[s];if(!o||!Array.isArray(o.items))continue;const i=Qb(o.items);i!==o.items&&(n[s]={...o,items:i},t=!0)}return t?{...e,rooms:n}:e}function rg(e){if(!e||!e.rooms)return e;const t=jn().rooms,n=e.rooms;let s=!1;for(const i of pr){const r=n[i];(!r||typeof r!="object"||!Array.isArray(r.items))&&(s=!0)}const o=s?(()=>{const i={...n};for(const r of pr){const a=n[r];(!a||typeof a!="object"||!Array.isArray(a.items))&&(i[r]=t[r])}return{...e,rooms:i}})():e;return Nb(o)}function Fi(e,t){switch(Fa=null,t.type){case"room/switch":return e.rooms[t.room]?{...e,currentRoom:t.room}:e;case"item/add":return rt(e,t.room,n=>n.items.length>=80||n.items.some(s=>s.id===t.item.id)?n:{...n,items:[...n.items,{...t.item,z:bi(n)+1}]});case"item/move":{const n=e.rooms[t.room]?.items.find(o=>o.id===t.id)??null,s=rt(e,t.room,o=>({...o,items:o.items.map(i=>i.id===t.id?{...i,x:Ks(t.x,0,It),y:Ks(t.y,40,Qn)}:i)}));return t.stand?Yr(Kr(s,t.id,n),t.id,!1,n):s}case"item/flip":{const n=e.rooms[t.room]?.items.find(s=>s.id===t.id)??null;return Yr(Kr(rt(e,t.room,s=>({...s,items:s.items.map(o=>o.id===t.id?{...o,flip:!o.flip}:o)})),t.id,n),t.id,!1,n)}case"item/size":{const n=e.rooms[t.room]?.items.find(s=>s.id===t.id)??null;return!n||Xn(n.size)===Xn(t.size)?e:rt(e,t.room,s=>({...s,items:s.items.map(o=>o.id===t.id?og(o,t.size):o)}))}case"item/power":{const n=e.rooms[t.room]?.items.find(s=>s.id===t.id)??null;return!n||!U0(n.kind)||!!n.on==!!t.on?e:rt(e,t.room,s=>({...s,items:s.items.map(o=>{if(o.id!==t.id)return o;if(t.on)return{...o,on:!0};const{on:i,...r}=o;return r})}))}case"item/front":return rt(e,t.room,n=>({...n,items:n.items.map(s=>s.id===t.id?{...s,z:bi(n)+1}:s)}));case"item/back":return rt(e,t.room,n=>({...n,items:n.items.map(s=>s.id===t.id?{...s,z:Wb(n)-1}:s)}));case"item/delete":{const n=e.rooms[t.room]?.items.find(r=>r.id===t.id)??null,s=n?.kind==="kennel",o=Kr(rt(e,t.room,r=>({...r,items:r.items.filter(a=>a.id!==t.id)})),t.id,n),i=s&&e.dogKennel?.item===t.id?{...o,dogKennel:null}:o;return Yr(i,t.id,!0,n)}case"room/wallpaper":return rt(e,t.room,n=>({...n,wallpaper:t.color}));case"room/floor":return rt(e,t.room,n=>({...n,floor:t.color}));case"room/pattern":return rt(e,t.room,n=>({...n,pattern:t.pattern,wallTile:null}));case"room/wallTile":return rt(e,t.room,n=>({...n,wallTile:t.tile}));case"room/floorTile":return rt(e,t.room,n=>({...n,floorTile:t.tile}));case"char/add":return e.characters.length>=di||e.characters.some(n=>n.id===t.char.id)?e:{...e,characters:[...e.characters,t.char]};case"char/update":return Gr(e,t.id,n=>{const{look2:s,costume:o,...i}=t.patch,r={...n,...i};if("look2"in t.patch&&(s?r.look2=s:delete r.look2),"costume"in t.patch){const a=To(o);a?r.costume=a:delete r.costume}return r});case"char/move":{if(!e.rooms[t.room])return e;const n=e.characters.find(o=>o.id===t.id),s=Gr(e,t.id,o=>{const i={...o,room:t.room,x:Ks(t.x,0,It),y:Ks(t.y,60,Qn)};return Ub(i,e.rooms[t.room].items,t.seat,"seat"in t)});return Vb(s,n,t.room)}case"char/delete":{const n=e.characters.find(o=>o.id===t.id);if(!n)return e;let s={...e,characters:e.characters.filter(o=>o.id!==t.id)};if(["left","right"].forEach((o,i)=>{const r=n.held[o];r&&(s=rt(s,n.room,a=>({...a,items:[...a.items,{...r,x:n.x+(i?40:-40),y:n.y,z:bi(a)+1}]})))}),s.baby?.spot==="arms"&&s.baby.holder===t.id){const o=vd(s.baby,null,s.baby.room,s.baby.x,s.baby.y);o&&o!==s.baby&&(s={...s,baby:o})}return s}case"char/hold":{const n=e.characters.find(a=>a.id===t.id),s=e.rooms[t.room]?.items.find(a=>a.id===t.itemId);if(!n||!s||n.held[t.hand]||n.room!==t.room)return e;const o=Kr(rt(e,t.room,a=>({...a,items:a.items.filter(l=>l.id!==t.itemId)})),t.itemId,s),i=Gr(o,t.id,a=>({...a,held:{...a.held,[t.hand]:s}})),r=s.kind==="kennel"&&e.dogKennel?.item===t.itemId?{...i,dogKennel:null}:i;return Yr(r,t.itemId,!0,s)}case"char/release":{const n=e.characters.find(i=>i.id===t.id),s=n?.held[t.hand];if(!n||!s)return e;const o=Gr(e,t.id,i=>({...i,held:{...i.held,[t.hand]:null}}));return rt(o,n.room,i=>({...i,items:[...i.items,{...s,x:Ks(t.x,0,It),y:Ks(t.y,40,Qn),z:bi(i)+1}]}))}case"cat/set":return{...e,cat:t.cat};case"cat/move":return e.cat&&e.rooms[t.room]?{...e,cat:{...e.cat,room:t.room,x:Ks(t.x,100,It-100)}}:e;case"dog/set":return{...e,dog:t.dog};case"dog/kennel":return t.item===null?e.dogKennel?{...e,dogKennel:null}:e:!Hb(e,t.item)||e.dogKennel?.item===t.item?e:{...e,dogKennel:{item:t.item}};case"ranch/op":{const n=t.op;if(n.op==="take"){const i=e.rooms[n.room];if(i&&i.items.some(r=>r.id===n.id))return e}const s=yd(Cf(e.garden),Rf(e.basket),t.op,t.now,e.lastEgg??0);if(typeof s=="string")return e;let o={...e,garden:s.plots,basket:s.basket,lastEgg:t.op.op==="egg"?t.now:e.lastEgg};if(t.op.op==="take"&&o.rooms[t.op.room]){const i=t.op;o=rt(o,i.room,r=>r.items.length>=80?r:{...r,items:[...r.items,{id:i.id,kind:qw[i.kind],x:i.x,y:560,flip:!1,z:bi(r)+1,scale:1}]})}return o}case"settings/sound":return{...e,soundOn:t.on};case"game/reset":return N0(jn());case"baby/meet":return e.baby?e:{...e,baby:Eb(e.rooms,t.now)};case"baby/name":return!e.baby||!t.name||t.name===e.baby.name?e:{...e,baby:un({...e.baby,name:t.name})};case"baby/care":{if(!e.baby)return e;const n=Sb(e.baby,t.care,t.now);return n===e.baby?e:{...e,baby:n}}case"baby/hold":{if(!e.baby)return e;const n=vd(e.baby,t.holder,t.room,t.x,t.y);return!n||n===e.baby?e:{...e,baby:n}}case"baby/place":{if(!e.baby||!e.rooms[t.room])return e;const n=e.characters.filter(o=>o.room===t.room&&o.seat).map(o=>({item:o.seat.item,n:o.seat.n})),s=Ab(e.baby,t,e.rooms[t.room].items,n);return s===e.baby?e:{...e,baby:s}}case"baby/ease":{if(!e.baby)return e;const n=Tb(e.baby,t.now);return n?{...e,baby:n}:e}case"need/meet":return yb(e,t.id,t.need);case"need/drift":return wb(e,t.id,t.need)}}const vi=_t("cozy-house"),qb=_t("cozy-house-v1"),ag=1122,lg=372,Uf=1420,Qf=372;function Nf(e){return!!e&&e.kind==="yard-bench"&&e.x===ag&&e.y===lg&&e.flip===!1&&(e.scale==null||e.scale===1)&&(e.size==null||e.size===1)}function cg(e,t){if(t===1)return e.yardBenchRefit===1?e:{...e,yardBenchRefit:1};const n=e.rooms?.backyard;let s=!1,o=n?.items;if(o){const r=o.map(a=>Nf(a)?(s=!0,{...a,x:Uf,y:Qf}):a);s&&(o=r)}if(!s&&e.yardBenchRefit===1)return e;const i=s&&n?{...e.rooms,backyard:{...n,items:o}}:e.rooms;return{...e,rooms:i,yardBenchRefit:1}}function dg(e){if(!e||typeof e!="object"||e.yardBenchRefit===1)return null;const t=e.rooms?.backyard;let n=e.rooms;if(t&&Array.isArray(t.items)){let s=!1;const o=t.items.map(i=>Nf(i)?(s=!0,{...i,x:Uf,y:Qf}):i);s&&(n={...e.rooms,backyard:{...t,items:o}})}return{...e,rooms:n,yardBenchRefit:1}}function qf(e){if(!e||typeof e!="object"||!e.rooms)return jn();let t=e;if(t.version===1){const f=g=>(Number(g)||0)+ci,h={};for(const[g,y]of Object.entries(t.rooms))h[g]={...y,items:(y.items??[]).map(b=>({...b,x:f(b.x)}))};t={...t,version:2,rooms:h,character:{...t.character,x:f(t.character?.x)}}}if(t.version===2){const f=t.character??{};t={...t,version:3,characters:[Ps({...f,id:"c1",size:"kid",acc:0,held:{left:null,right:null}})]},delete t.character}if(t.version!==3)return jn();const n=jn(),s=(Array.isArray(t.characters)?t.characters:[]).slice(0,di).map((f,h)=>{const g=f?.look2,y=Ps({...f,id:String(f.id??"c"+(h+1)),held:{left:f.held?.left??null,right:f.held?.right??null}});if(delete y.look2,g!=null){const $=Sr(g);$&&(y.look2=$)}if("costume"in y){const $=To(y.costume);$?y.costume=$:delete y.costume}delete y.needs;const b=Df(f?.needs);return b&&(y.needs=b),y}),o=rg({...n,...t,rooms:{...n.rooms,...t.rooms},characters:s}),i=Eh(o),r=Vf(i),a=r===o.dogKennel?o:{...o,dogKennel:r},l=Xw(a.mailbox);let c=i===o?a:{...a,characters:i.characters};if(l)c={...c,mailbox:l};else if(c.mailbox){const{mailbox:f,...h}=c;c=h}const d=Lb(c.baby,c.rooms);if(d)c={...c,baby:d};else if("baby"in c){const{baby:f,...h}=c;c=h}return cg(Eh(Fb(c)),e?.yardBenchRefit)}function Eh(e){let t=!1;const n=e.characters.map(s=>{const o=wd(Bf(s.seat),e.rooms[s.room]?.items);return o?s.seat?.item===o.item&&s.seat.pose===o.pose&&s.seat.n===o.n?s:{...s,seat:o}:s.seat?(t=!0,hr(s)):s});return!t&&n.every((s,o)=>s===e.characters[o])?e:{...e,characters:n}}function Fb(e){const t=e.currentRoom,n=ng.includes(t),s=r=>pr.includes(r);let o=!1;const i=e.characters.map(r=>{const a=r.room;return!s(a)||!n&&a===t?(o=!0,{...r,room:"living"}):r});return n&&!o?e:{...e,currentRoom:n?e.currentRoom:"living",characters:i}}const Xs=_t("cozy-house-bak"),ki=_t("cozy-house-corrupt-"),jb=20,Zb=2,Gb=5;function Xr(e){try{const t=JSON.parse(e);return t&&typeof t=="object"&&t.rooms&&(t.version===1||t.version===2||t.version===3)?qf(t):null}catch{return null}}const Sh=e=>!!e&&(e.name==="QuotaExceededError"||e.name==="NS_ERROR_DOM_QUOTA_REACHED"||e.code===22||e.code===1014);function fg(){let e,t=!1,n=null,s=!1,o=null;try{o=localStorage.getItem(vi)??localStorage.getItem(qb)}catch{o=null}let i=!1,r=()=>{i=!0},a=!1;const l=()=>{if(!a)return!0;try{for(let x=0;x<localStorage.length;x++){const _=localStorage.key(x);if(_&&_.startsWith(ki)&&localStorage.getItem(_)===o)return a=!1,!0}localStorage.setItem(ki+Date.now(),o),a=!1;try{const x=[];for(let _=0;_<localStorage.length;_++){const C=localStorage.key(_);C&&C.startsWith(ki)&&x.push(C)}x.sort((_,C)=>Number(_.slice(ki.length))-Number(C.slice(ki.length))),x.slice(0,Math.max(0,x.length-Zb)).forEach(_=>localStorage.removeItem(_))}catch{}return!0}catch(x){return Sh(x)&&r(),!1}},c=o!==null?Xr(o):null;if(o!==null&&c){e=c,s=!0;try{localStorage.getItem(Xs)!==o&&localStorage.setItem(Xs,o)}catch{}try{const x=dg(JSON.parse(o));x&&localStorage.setItem(vi,JSON.stringify(x))}catch{}}else if(o!==null){a=o.trim()!=="",l();let x=null;try{x=localStorage.getItem(Xs)}catch{}const _=x?Xr(x):null;if(_){if(e=_,s=!0,n="restored",l())try{localStorage.setItem(vi,x)}catch{}}else e=jn(),n="unreadable"}else if((()=>{try{return localStorage.getItem(Xs)}catch{return null}})()!==null&&Xr(localStorage.getItem(Xs))){const x=localStorage.getItem(Xs);e=Xr(x),s=!0,n="restored";try{localStorage.setItem(vi,x)}catch{}}else t=!0,e=jn(),typeof navigator<"u"&&(e=navigator.webdriver?N0(e):Pw(e));const d=[],f=[],h=x=>{n=x,f.forEach(_=>_(x))};let g,y,b=!1,$=0,m=0;r=()=>{i||(i=!0,h("full"))};const u=()=>{if(clearTimeout(g),g=void 0,!!b){if(!l()){k();return}try{const x=JSON.stringify(e);if(localStorage.setItem(vi,x),b=!1,clearTimeout(y),y=void 0,m=0,s&&++$%jb===0)try{localStorage.setItem(Xs,x)}catch{}}catch(x){Sh(x)&&r(),k()}}},w=()=>{b&&u()};function k(){clearTimeout(y),y=void 0,!(++m>Gb)&&(y=window.setTimeout(()=>{y=void 0,u()},5e3))}const L=()=>{m=0,w()};return typeof window<"u"&&(document.addEventListener("visibilitychange",L),window.addEventListener("pagehide",w),window.addEventListener("beforeunload",w)),{get:()=>e,subscribe(x){d.push(x)},dispatch(x){e=Fi(e,x),d.forEach(_=>_(e,x)),b=!0,m=0,clearTimeout(g),g=window.setTimeout(u,250)},flush:w,trouble:()=>n,fullAtStart:i,onTrouble(x){f.push(x)},born:t}}const Yb=Object.freeze(Object.defineProperty({__proto__:null,CAT_COATS:Ob,DOG_BREEDS:Db,ITEM_SIZE_STEPS:Fn,MAX_CHARS:di,ROOM_H:Qn,ROOM_IDS:pr,ROOM_W:It,SCENE_ROOMS:ng,TAB_ROOMS:Bb,V1_OFFSET:ci,V1_ROOM_W:sg,YARD_BENCH_REFIT_X:Uf,YARD_BENCH_REFIT_Y:Qf,YARD_BENCH_SEED_X:ag,YARD_BENCH_SEED_Y:lg,applyItemSize:og,applyYardBenchRefit:cg,createStore:fg,drawnScale:Ne,ensureRooms:rg,initialState:jn,isSeedYardBench:Nf,itemSizeOf:Xn,migrate:qf,newCharacter:Ps,patchSavedYardBenchRefit:dg,reduce:Fi,standChar:hr,takeClearedFurniture:ig,validKennel:Vf},Symbol.toStringTag,{value:"Module"})),ws=256,bs=192,Ff=["#ffffff","#5a3d5c","#ff6b6b","#ff8fab","#ffa94d","#ffd43b","#69db7c","#2f9e44","#4dabf7","#1c5fb8","#b388d6","#7048b6","#c9905a","#7a4b2a","#ced4da","#212529"],kd=8e3,ji=12,pg=["wood","plum","gold","rainbow"],Kb=/^a[0-9a-z]{6,24}$/,Xb=/^P1[A-Za-z0-9+/]+={0,2}$/;function jf(e){return typeof e!="string"||e.length<4||e.length>kd||!Xb.test(e)||(e.length-2)%4!==0?null:e}function hg(e){return typeof e=="string"&&Kb.test(e)?e:null}function Jb(e){const t=[];let n=0;for(;n<e.length;){const s=e[n]&15;let o=1;for(;n+o<e.length&&(e[n+o]&15)===s&&o<2056;)o++;if(o<=8)t.push(o-1<<4|s);else{const i=o-9;t.push(128|i>>8<<4|s,i&255)}n+=o}return Uint8Array.from(t)}function ev(e,t=ws*bs){const n=new Uint8Array(t);let s=0;for(let o=0;o<e.length&&s<t;o++){const i=e[o];let r;if(i<128)r=(i>>4)+1;else{if(o+1>=e.length)break;r=((i>>4&7)<<8|e[++o])+9}const a=Math.min(t,s+r);n.fill(i&15,s,a),s=a}return n}const Bi="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function tv(e){let t="";for(let n=0;n<e.length;n+=3){const s=e[n],o=e[n+1],i=e[n+2];t+=Bi[s>>2]+Bi[(s&3)<<4|(o??0)>>4]+(o===void 0?"=":Bi[(o&15)<<2|(i??0)>>6])+(i===void 0?"=":Bi[i&63])}return t}function nv(e){const t=e.replace(/=+$/,""),n=[];let s=0,o=0;for(const i of t){const r=Bi.indexOf(i);if(r<0)break;s=s<<6|r,o+=6,o>=8&&(o-=8,n.push(s>>o&255))}return Uint8Array.from(n)}const Tc=e=>"P1"+tv(Jb(e));function ug(e){return!e||!jf(e)?new Uint8Array(ws*bs):ev(nv(e.slice(2)))}function _d(e,t){for(let n=e.length-1;n>0;n--){const s=Math.floor(t()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}const gg=4,Th=7,sv=30;function ov(){const e=[];let t=0;for(let n=0;n<gg;n++){e.push({id:t++,c:n,v:0});for(let s=1;s<=9;s++)for(let o=0;o<2;o++)e.push({id:t++,c:n,v:s});for(const s of["skip","rev","d2"])for(let o=0;o<2;o++)e.push({id:t++,c:n,v:s})}for(let n=0;n<4;n++)e.push({id:t++,c:4,v:"wild"});for(let n=0;n<4;n++)e.push({id:t++,c:4,v:"w4"});return e}const $d=e=>e.discard[e.discard.length-1],_i=(e,t)=>t.c===4||t.c===e.color||t.v===$d(e).v&&$d(e).c!==4,is=(e,t,n=1)=>{const s=e.hands.length;return((t+e.dir*n)%s+s)%s};function xd(e,t,n,s){const o=[];for(let i=0;i<n&&e.hands[t].length<sv;i++){if(!e.deck.length){const a=e.discard.pop();if(e.deck=_d(e.discard.map(l=>l),s),e.discard=[a],!e.deck.length)break}const r=e.deck.pop();e.hands[t].push(r),o.push(r)}return e.hands[t].length>1&&(e.slay[t]=!1),o}function iv(e,t){if(e.owe!==null&&e.hands[e.owe]?.length===1&&!e.slay[e.owe]){const n=e.owe;return e.owe=null,{victim:n,vdrew:xd(e,n,2,t).length}}return e.owe=null,{}}const Ah=e=>{const t=[0,0,0,0];return e.forEach(n=>{n.c<4&&t[n.c]++}),t.indexOf(Math.max(...t))},rv={id:"slay",name:"Slay",minPlayers:2,maxPlayers:6,setup(e,t){const n=_d(ov(),t),s=Array.from({length:e},()=>n.splice(-Th,Th));let o=n.length-1;for(;typeof n[o].v!="number";)o--;const i=n.splice(o,1)[0];return{deck:n,discard:[i],hands:s,color:i.c,turn:Math.floor(t()*e),dir:1,drawn:null,slay:s.map(()=>!1),owe:null,winner:null,ev:{n:0,p:-1,k:"start",card:i}}},cleanMove(e){return!e||typeof e!="object"?null:e.k==="play"&&Number.isInteger(e.id)&&e.id>=0&&e.id<108?{k:"play",id:e.id,...Number.isInteger(e.color)&&e.color>=0&&e.color<gg?{color:e.color}:{}}:e.k==="draw"||e.k==="pass"||e.k==="slay"?{k:e.k}:null},legal(e,t,n){if(e.winner!==null)return!1;if(n.k==="slay")return e.hands[t].length<=2&&!e.slay[t];if(t!==e.turn)return!1;if(n.k==="draw")return e.drawn===null;if(n.k==="pass")return e.drawn!==null;const s=e.hands[t].find(o=>o.id===n.id);return!s||e.drawn!==null&&s.id!==e.drawn||s.c===4&&n.color===void 0?!1:_i(e,s)},apply(e,t,n,s){const o=e.ev.n+1;if(n.k==="slay")return e.slay[t]=!0,e.owe===t&&(e.owe=null),e.ev={n:o,p:t,k:"slay"},e;const i=iv(e,s);if(n.k==="draw"){const d=xd(e,t,1,s),f=d[0];if(f&&_i(e,f))e.drawn=f.id,e.ev={n:o,p:t,k:"draw",drew:1,...i};else{if(e.drawn=null,e.ev={n:o,p:t,k:"draw",drew:d.length,...i},e.stuck=d.length?0:(e.stuck??0)+1,(e.stuck??0)>=e.hands.length){const h=Math.min(...e.hands.map(g=>g.length));return e.winner=e.hands.findIndex(g=>g.length===h),e.turn=-1,e}e.turn=is(e,t)}return e}if(n.k==="pass")return e.drawn=null,e.turn=is(e,t),e.ev={n:o,p:t,k:"pass",...i},e;e.stuck=0;const r=e.hands[t],a=r.splice(r.findIndex(d=>d.id===n.id),1)[0];e.discard.push(a),e.drawn=null,e.color=a.c===4?n.color:a.c;const l={n:o,p:t,k:"play",card:a,color:e.color,...i};if(!r.length)return e.winner=t,e.turn=-1,e.ev=l,e;r.length===1&&!e.slay[t]&&(e.owe=t);const c=e.hands.length===2;if(a.v==="rev")e.dir=e.dir===1?-1:1,e.turn=c?t:is(e,t);else if(a.v==="skip")l.skipped=is(e,t),e.turn=is(e,t,2);else if(a.v==="d2"||a.v==="w4"){const d=is(e,t);l.skipped=d;const f=a.v==="d2"?2:4;l.drew=xd(e,d,f,s).length,e.turn=is(e,t,2)}else e.turn=is(e,t);return e.ev=l,e},turn:e=>e.winner!==null?-1:e.turn,winner:e=>e.winner,view(e,t){return{top:$d(e),color:e.color,turn:e.winner!==null?-1:e.turn,dir:e.dir,deck:e.deck.length,counts:e.hands.map(n=>n.length),slay:e.slay,winner:e.winner,ev:e.ev,...t!==null&&e.hands[t]?{hand:e.hands[t],drawn:t===e.turn?e.drawn:null}:{}}},autoMove(e,t){if(t!==e.turn)return null;if(e.drawn!==null){const s=e.hands[t].find(o=>o.id===e.drawn);return s&&_i(e,s)?{k:"play",id:s.id,...s.c===4?{color:Ah(e.hands[t])}:{}}:{k:"pass"}}const n=e.hands[t].find(s=>_i(e,s)&&s.c!==4)??e.hands[t].find(s=>_i(e,s));return n?{k:"play",id:n.id,...n.c===4?{color:Ah(e.hands[t])}:{}}:{k:"draw"}},removePlayer(e,t,n){if(e.hands.length<=2)return null;const s=e.turn===t;return e.deck.unshift(...e.hands[t]),_d(e.deck,n),e.hands.splice(t,1),e.slay.splice(t,1),e.owe===t?e.owe=null:e.owe!==null&&e.owe>t&&e.owe--,e.turn>t&&e.turn--,s&&(e.drawn=null,e.dir===-1?e.turn=((t-1)%e.hands.length+e.hands.length)%e.hands.length:e.turn=t%e.hands.length),e.ev={n:e.ev.n+1,p:t,k:"left"},e}},Md=7,Ma=6,av=(e,t,n)=>{const s=e[t][n];for(const[o,i]of[[1,0],[0,1],[1,1],[1,-1]]){const r=[[t,n]];for(const a of[1,-1])for(let l=1;l<4;l++){const c=t+o*l*a,d=n+i*l*a;if(c<0||c>=Md||d<0||d>=Ma||e[c][d]!==s)break;r.push([c,d])}if(r.length>=4)return r}return null},lv={id:"four",name:"Four in a Row",minPlayers:2,maxPlayers:2,setup:(e,t)=>({b:Array.from({length:Md},()=>[]),turn:t()<.5?0:1,winner:null,draw:!1,line:null,last:null,n:0}),cleanMove:e=>e&&Number.isInteger(e.col)&&e.col>=0&&e.col<Md?{col:e.col}:null,legal:(e,t,n)=>e.winner===null&&!e.draw&&t===e.turn&&e.b[n.col].length<Ma,apply(e,t,n){e.b[n.col].push(t);const s=e.b[n.col].length-1;e.last={col:n.col,row:s,p:t},e.n++;const o=av(e.b,n.col,s);return o?(e.winner=t,e.line=o,e.turn=-1):e.b.every(i=>i.length>=Ma)?(e.draw=!0,e.turn=-1):e.turn=1-t,e},turn:e=>e.turn,winner:e=>e.winner,view:e=>e,autoMove:(e,t)=>{if(t!==e.turn)return null;const s=[3,2,4,1,5,0,6].find(o=>e.b[o].length<Ma);return s===void 0?null:{col:s}},removePlayer:()=>null},mg={slay:rv,four:lv},Ar=2600,bo=[{game:"slay",seats:6,x:720},{game:"four",seats:2,x:1500},{game:"slay",seats:4,x:2150}],cv=2e4,dv="winter",fv="Winter Cheer",pv={[dv]:fv},hv=["pack:wc-holiday-tree","pack:wc-gingerbread","pack:wc-gingerbread-village","pack:wc-bauble-garland","pack:wc-stocking-row","pack:wc-cane-lamp","pack:wc-star-topper","pack:wc-poinsettia","pack:wc-holly","pack:wc-nutcracker","pack:wc-reindeer","pack:wc-sleigh-planter","pack:wc-snowdrift","pack:wc-powder-pile","pack:wc-garden-arch","pack:wc-garden-bench","pack:wc-ribbon-sled","pack:wc-yard-pine","pack:wc-mistletoe"],uv=["Berry Wreath","Birch Log Basket","Cabin Picture","Cabin Planks","Candy Cane Lamp","Candy Stripe","Cinnamon Roll Tray","Cocoa Cart","Cocoa Pot","Cookie Oven","Cookie Plate","Cozy Red Plaid","Cozy Sock Hamper","Decorated Holiday Tree","Frosted Garden Arch","Frosted Pine","Frosty Bookcase","Frosty Dots","Fur-Trim Bench","Gingerbread Cottage","Gingerbread Village","Holly Sprig","Ice Skates","Ice-Blue Wardrobe","Kissing Mistletoe","Knit Pom Rug","Knit Stocking Row","Knit-Blanket Armchair","LED Candle Trio","Lantern","Little Powder Pile","Log Bench","Marshmallow Jar","Mint Pine Sprigs","Mitten Ottoman","Mittens on a Line","Mug Tree Shelf","Mug of Cocoa","Nutcracker Friend","Penguin Plush","Penguin Plush Chair","Peppermint Counter","Peppermint Swirl Rug","Peppermint Tiles","Pinecone Garland","Pinecone Side Table","Plaid Cabin Sofa","Poinsettia Pot","Polar Bear Plush","Red Plaid Quilt Bed","Red Ribbon Sled","Reindeer Plush","Ribbon Bauble Garland","Sled Coffee Table","Sleigh Planter","Snow-Dusted Yard Pine","Snow Globe","Snow Knit Carpet","Snow-Globe Lamp","Snowflake Mobile","Snowflake Nightstand","Snowflake Sky","Snowman Buddy","Snowshoes","Snowy Garden Bench","Snowy Window Art","Snowy Window Seat","Soft Snowdrift","Star Tree Topper","Stone Hearth Fireplace","Twinkle Light String","Twinkle-Light Floor Lamp","Winter Cheer","Woodstove","Wrapped Present Stack"],yg="halloween",gv="Spooky Cute",mv={[yg]:gv},yv=!1;function wv(e=new Date){const t=e.getMonth(),n=e.getDate();return t===9&&n>=24||t===10&&n<=2}function wg(e=new Date,t=yv){return t||wv(e)}const bv=["pack:hw-cauldron","pack:hw-cat-statue","pack:hw-witch-hat"],vv=["Autumn Leaf Garland","Black Cat Statue","Bubbly Cauldron","Friendly Sheet Ghost","Harvest Hay Bale","Heart and Moon Pumpkin","Moon and Stars Window Cling","Moonbeam Lantern","Spooky Cute","Starry Glow Pumpkin","Starry Witch Hat","Treat Bowl"],kv=["A-Frame Swing","Acorn Friend","Alarm Clock","Apple","Apple Tree","Arc Floor Lamp","Arc Lamp","Arched Mirror","Arched Shelf","Armchair","Autumn Wreath","Baby Blocks","Baby Bottle","Bakery Shelf","Ball","Balloons","Bananas","Bar Stool","Bassinet","Bath Mat","Bath Mirror","Bath Stool","Bathtub","Beach Ball","Bean Bag","Bed","Berry Basket","Big Leaf Plant","Big Monitor","Big Wardrobe","Birdbath","Birdhouse","Birdie","Blanket Basket","Blocks","Boba Buddy","Book Stack","Books","Bookshelf","Box Stack","Bread","Brush & Comb","Bubble Aquarium","Bubble Bath","Bubble Chair","Bubble-Gum Rug","Bubbly Fountain","Bubbly Plant","Bud Vase","Bulletin Board","Bunk Bed","Bunny","Bunny Plush","Bunny Slippers","Butterfly Bush","Cactus","Cactus Buddy","Cada's Mouse","Cake","Candle Jar","Canopy Bed","Canopy Daybed","Cat Bed","Cat Tower","Caterpillar Plush","Chair","Changing Table","Checker Rug","Checkered Bed","Chick","Chloe's Star Lamp","Clock","Clothes Rail","Clothesline","Cloud Beanbag","Cloud Lamp","Cloud Rug","Cloud Shelf","Cocoa Doll","Cocoa Mug","Coffee Table","Comfy Chair","Cookie Jar","Cooking Pot","Cottage Heart Pouf","Cottage Heart Rug","Counter","Cozy Fireplace","Cozy Lights","Cozy Mug","Cozy Nightstand","Cozy Reading Nook","Cozy Snake Plant","Cozy Teapot","Cream Jars","Cream Sofa","Crib","Crib Mobile","Cubby Shelf","Cube Shelf","Cupcake","Cupcake Stand","Curtains","Curvy Yellow Desk","Cute Keyboard","Cute Speaker","Daisy Pot","Daisy Rug","Desk","Desk Lamp","Desk Mic","Dino Plushie","Dish Cabinet","Dish Rack","Dog Kennel","Doll House","Donut","Dresser","Droplet Buddy","Egg Pan","Fairy-Light Garland","Fairy-Light Shelf","Fan","Fancy Sofa","Fiddle-Leaf Fig","Fig Tree","Fire Pit","Fireplace","Fish Bowl","Fish Tank","Floor Cushion","Flower Cart","Flower Floor Lamp","Flower Kettle","Flower Lamp","Flowers","Foot Spa","Fresh Egg","Fridge","Frog Plush","Fruit Bowl","Game Controller","Gaming Chair","Garden Bench","Garden Carrot","Garden Gnome","Glass Cabinet","Globe","Globe Pendants","Glossy Hair Dryer","Glow Mirror","Gold Floor Mirror","Guinea Pig","Hair Dryer","Hair-Dryer Chair","Hair-Wash Chair","Hammock","Hamster House","Hamster Pal","Hanging Lamp","Hanging Lantern","Hanging Plant","Hanging Vine Planter","Happy Fridge","Headphones","Heart Headboard Bed","Heart Pouf","Heart Rug","Heart Wall Clock","Heart Wall Light","Heart-Leaf Plant","Hedge Row","Herb Box","High Chair","Honey Doll","Ice Cream","Jewelry Box","Juice","Kettle","Kitchen Counter","Knit Cushion","Ladder Shelf","Lamp","Landscape Art","Lattice Bench","Laundry Hamper","Lava Lamp","Lemon Tree","Lemonade Cart","Lemonade Cup","Lighted Vanity","Lilac Curtain","Lily Pond","Little Rocking Horse","Little Slide","Little Sprout","Lotion Bottles","Macaron Jar","Macrame Swing Chair","Mani-Pedi Chair","Manicure Table","Microwave","Milk","Milk & Cookies","Mini Fridge","Mini Greenhouse","Mini Tree","Mint Fridge","Mint Pebble Rug","Mirror","Mixer","Moon and Stars","Moon Night-Light","Moving Box","Mushroom Stool","Music Box","Nail Dryer","Nail Polish","Nail Polish Rack","Night Light","Nightstand","Nursery Cloud Rug","Nursery Dresser","Nursery Lamp","Pancakes","Pantry","Paper Lantern","Pastel Range","Pastel Wardrobe","Patio Lights","Patio Umbrella","Pendant Lamp","Perfume","Perfume Bottle","Perfume Tray","Pet Bowl","Petal Coffee Table","Phone on a Stand","Piano","Picket Gate","Picnic Basket","Picnic Blanket","Picnic Table","Picture","Piggy Bank","Pillow","Pin Board","Pink Vanity","Pinwheel","Pizza","Plant","Plant Stand","Plant Wall","Play Mat","Play Tent","Polish Bottle","Popcorn","Pothos Plant","Pouf","Puffy Cloud Sofa","Puffy Stool","Puppy","Quinn's Cookie Pup","Radio","Rain Barrel","Rainbow Art","Rainbow Rug","Ranch Flowers","Rattle","Reagan's Frame","Reception Desk","Record Player","Ribbon Mirror","Ribbon Tray","Rice Cooker","Ring Light","Robot","Rocker","Rocking Chair","Rocking Horse","Rose Doll","Round Breakfast Table","Round Side Table","Round Woven Rug","Rubber Ducky","Rug","Runner Rug","Salon Chair","Sandbox","Scallop Curtains","Scalloped Loveseat","Seesaw","Shelf","Shower Curtain","Sink","Sink Vanity","Sloane's Rainbow Snail","Snake Plant","Soaking Tub","Soap Dish","Sofa","Sparkle Wall Light","Spice Rack","Splash Pool","Spray Bottle","Sprinkler","Stacking Rings","Star Dresser","Star Lamp","Star Mobile","Stars","Stepping Stones","Sticker Board","Story Pillow","Stove","String Lights","Striped Runner","Succulents","Sun Lounger","Sunny Art","Sunny Bean Bag","Sunny Cloud Rug","Sunny Shelf","Swing Chair","Swivel Stool","Table","Tassel Rug","Teapot","Teapot Set","Teddy","Tiered Tray","Toadstool Light","Toaster","Toilet","Towel Bar","Towel Cart","Towel Stack","Toy Bin","Toy Car","Toy cat","Toy Chest","Toy Train","Trailing Plant Shelf","Tulip Bed","Tulip Vase","Turtle","TV","TV Stand","Unicorn Plushie","Utensil Rail","Vanity","Vanity Stool","Vegetable Patch","Vlog Camera","Wagon","Waiting Bench","Wall Shelf","Wardrobe","Water-Drop Lamp","Watermelon","Wavy Floor Lamp","Window","Window Seat","Wood Armchair","Wood Bookshelf","Wood Coffee Table","Wood Desk","Wood Dresser","Wood Stool","Wood Wall Clock","Wooden Bed","Yard Sign",...uv,...vv],_v=4,Zf=16,ja=e=>String(e??"").toUpperCase().replace(/[^A-Z0-9]/g,""),$v=e=>e.length>=_v&&e.length<=Zf&&/^[A-Z0-9]+$/.test(e),xv=12,Mv=["Cada","Chloe","Quinn","Reagan","Sloane"],Lv=460,Ev=320,Ph=["Sunny Bunny","Bubbly Panda","Sparkle Kitty","Happy Hippo","Cozy Koala","Jolly Jelly","Zippy Fox","Dreamy Deer","Giggly Goose","Peachy Pup","Minty Mouse","Rainbow Duck","Cuddly Cub","Starry Owl","Bouncy Frog","Lucky Lamb","Snuggly Seal","Twinkle Tiger","Berry Bear","Cloudy Llama","Pebble Penguin","Honey Hedgehog","Marshmallow Moose","Cupcake Cat"],Zi=["Hi!","Come over!","I love your house!","Let's play!","Follow me!","Look at this!","Want a snack?","Nice!","Yes!","No thanks","Hehe","Be right back","Bye!","Let's decorate!","Wanna race?","So cute!"],bg=["👋","😀","😂","😍","😮","😢","🎉","⭐","❤️","👍","🍕","🐱","🌈","🎶","💤","✨"],Gf=60,Sv={0:"o",1:"i",3:"e",4:"a",5:"s",7:"t","@":"a",$:"s","!":"i","+":"t"},Ac=["fuck","fuk","fck","shit","sht","bitch","btch","bastard","asshole","ass","dick","cock","pussy","cunt","whore","slut","damn","crap","piss","fag","faggot","retard","nigger","nigga","porn","sex","sexy","nude","naked","boob","boobs","penis","vagina","kill","suicide","stupid","idiot","dumb","hate","loser","shutup","wtf","stfu","gtfo","bs"],Tv=["zero","oh","one","two","three","four","five","six","seven","eight","nine","ten"],Av=[/\bmy\s+(real\s+)?(full\s+|last\s+|sur)?name\s+is\b/i,/\bi\s*live\s+(at|on|in)\b/i,/\bmy\s+(address|addy|phone|number|cell|email|e-mail|school|password|pass|insta|snap|tiktok|discord)\b/i,/\b(password|passcode|zip\s*code|postcode)\b/i,/\b(snapchat|instagram|tiktok|discord|whatsapp|kik|telegram|facebook|messenger|youtube\.com)\b/i],Pv=/(https?:|www\.|\b[a-z0-9-]+\s*(\.|\(dot\)|\sdot\s)\s*(com|net|org|io|co|me|ly|gg|tv|app|xyz|us|uk|ca|de|link|site|info)\b)/i,Rv=/\S+\s*(@|\(at\)|\sat\s)\s*\S+\s*(\.|\sdot\s)\s*\w{2,}/i,Cv=/@\w/,Iv=/\b\d{1,6}\s+([a-z]+\s+){0,3}(street|st|road|rd|avenue|ave|lane|ln|drive|dr|court|ct|blvd|boulevard|way|place|pl|circle|cir|terrace|parkway|pkwy|highway|hwy|apt|apartment|unit)\b/i;function Bv(e,t=Gf){if(typeof e!="string")return{ok:!1,reason:"empty"};const n=e.normalize("NFKC").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,"").replace(/\s+/g," ").trim();if(!n)return{ok:!1,reason:"empty"};if(n.length>t)return{ok:!1,reason:"long"};if(Pv.test(n))return{ok:!1,reason:"link"};if(Rv.test(n)||Cv.test(n))return{ok:!1,reason:"contact"};if((n.match(/\d/g)??[]).length>=5||/\d[\d\s().\-]{4,}\d/.test(n)||Iv.test(n))return{ok:!1,reason:"contact"};const o=n.toLowerCase().split(/[^a-z]+/).filter(Boolean);let i=0;for(const c of o)if(i=Tv.includes(c)?i+1:0,i>=4)return{ok:!1,reason:"contact"};if(Av.some(c=>c.test(n)))return{ok:!1,reason:"personal"};const r=n.toLowerCase().replace(/[0-9@$!+]/g,c=>Sv[c]??c),a=r.split(/[^a-z]+/).filter(Boolean),l=r.replace(/[^a-z]/g,"").replace(/(.)\1{2,}/g,"$1$1");return a.some(c=>Ac.includes(c)||Ac.includes(c.replace(/(.)\1+/g,"$1")))||Ac.filter(c=>c.length>=5).some(c=>l.includes(c))?{ok:!1,reason:"words"}:{ok:!0,text:n}}const Ov={0:"o",1:"i",3:"e",4:"a",5:"s",7:"t",8:"b","@":"a",$:"s","!":"i","+":"t",v:"u","|":"k","<":"k","#":"h"};function Dv(e){return/^f+u+c+k+$/.test(e)||/^f+u+k+$/.test(e)||/^f+c+k+$/.test(e)||/^s+h+i+t+$/.test(e)||/^s+h+t+$/.test(e)||/^b+i+t+c+h+$/.test(e)||/^b+t+c+h+$/.test(e)||/^a+s+h+o+l+e+$/.test(e)||/^d+u+m+b+a+s+$/.test(e)||/^n+i+g{2,}e+r+$/.test(e)||/^n+i+g{2,}a+$/.test(e)||/^f+a+g+$/.test(e)||/^f+a+g+o+t+$/.test(e)||/^r+e+t+a+r+d+$/.test(e)||/^k+y+s+$/.test(e)}function zv(e){return/^c+u+n+t+$/.test(e)||/^a+h+o+l+e+$/.test(e)||/^k+i+k+e+$/.test(e)||/^c+h+i+n+k+$/.test(e)||/^s+p+i+c+$/.test(e)||/^c+o{2,}n+$/.test(e)||/^w+e+t+b+a+c+k+$/.test(e)||/^t+r+a+n+y+$/.test(e)||/^t+r+a+n+i+$/.test(e)||/^d+y+k+e+$/.test(e)||/^b+e+a+n+e+r+$/.test(e)||/^g+o{2,}k+$/.test(e)||/^r+a+g+h+e+a+d+$/.test(e)||/^t+o+w+e+l+h+e+a+d+$/.test(e)||/^h+e+i+l+h+i+t+l+e+r+$/.test(e)}const Hv=new Set(["spicy","spices","spicing","spicey","spicier","spiciest","cocky","chinking","spicer","gooky","slutty","twatt"]);function Wv(e,t){if(!/^[a-z]+$/.test(e)||t&&Hv.has(e))return!1;const n=[e],s=["ing","in","ers","er","ed","es","y","s"];for(let o=0;o<s.length;o++){const i=s[o];e.endsWith(i)&&e.length>i.length+2&&n.push(e.slice(0,-i.length))}for(let o=0;o<n.length;o++)if(Dv(n[o])||t&&zv(n[o]))return!0;return!1}function Vv(e){if(!e.includes("*"))return[e];const t=e.split("*").length-1,n=e.replace(/\*/g,""),s=n?[n]:[];if(t<1||t>3)return s;const o=e.split(""),i=[];for(let a=0;a<o.length;a++)o[a]==="*"&&i.push(a);const r=a=>{if(a===i.length){s.push(o.join(""));return}for(let l=97;l<=122;l++)o[i[a]]=String.fromCharCode(l),r(a+1)};return r(0),s}const Rh=["mother","sonofa","horse","bull","dip"],Ch=["face","head","you"];function jo(e,t){const n=e.replace(/ph(?=u+c+k)/g,"f").replace(/ph(?=u+k)/g,"f");if(Wv(n,t)||/^w+t+f+$/.test(n)||/^s+t+f+u+$/.test(n))return!0;for(let s=0;s<Rh.length;s++){const o=Rh[s];if(n.startsWith(o)&&n.length>o.length+2&&jo(n.slice(o.length),t))return!0}for(let s=0;s<Ch.length;s++){const o=Uv(n,Ch[s]);if(o&&jo(o,t))return!0}return!!(n.length>4&&n.endsWith("s")&&!n.endsWith("ss")&&jo(n.slice(0,-1),t))}function Uv(e,t){let n=e.length;for(let s=t.length-1;s>=0;s--){const o=t[s];if(n===0||e[n-1]!==o)return null;for(;n>0&&e[n-1]===o;)n--}return n<=2?null:e.slice(0,n)}function Za(e){let t="";for(let n=0;n<e.length;n++)t+=Ov[e[n]]??e[n];return t}const Qv={ѕ:"s",һ:"h",с:"c",а:"a",е:"e",о:"o",р:"p",і:"i",х:"x",у:"y",к:"k"};function Nv(e){const n=e.replace(/[\u00ad\u0336\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,"").normalize("NFKC").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase();let s="";for(let o=0;o<n.length;o++)s+=Qv[n[o]]??n[o];return s}const qv=new Set(["it","its","it's","is","as","a","i","uh","oh","so","he","she","hi","um","umm","hmm","hm","ah","eh","er","ow","ha","hey","yo","ok","yeah","yes","no","nah","wow","ho","ooh","ahh","uhh","ohh"]);function ur(e){return e>="a"&&e<="z"||e>="0"&&e<="9"||"@$!+*v|#<".includes(e)}function Ih(e,t){let n=t;for(;n<e.length&&e[n]==="!";)n++;if(n>=e.length||!ur(e[n])||e[n]==="!")return null;const s=e[n];let o=n+1;for(;o<e.length&&e[o]==="!";)o++;return o<e.length&&ur(e[o])?null:{ch:s,end:o}}function Fv(e,t){const n=e.length,s=" .-_~";let o=0;for(;o<n;){if(o>0&&ur(e[o-1])){o++;continue}const i=Ih(e,o);if(!i){o++;continue}const r=[i.ch];let a=i.end;for(;a<n&&s.includes(e[a]);){const l=Ih(e,a+1);if(!l)break;r.push(l.ch),a=l.end}if(r.length>=2){const l=Za(r.join("")).replace(/\*/g,"");if(jo(l,t))return!0}o=Math.max(o+1,a)}return!1}function vo(e){return e.replace(/^!+/,"").replace(/!+$/,"")}function Ga(e){return Za(vo(e)).replace(/\*/g,"")}function vg(e){return/[0-9@$!+*|#<]/.test(vo(e))}function jv(e){return vo(e).length===1}function Zv(e){const t=vo(e);return t.length<2||vg(e)?!1:/^sh+$/.test(t)||qv.has(t)}function Gv(e){let t="space";for(let n=0;n<e.length;n++){const s=e[n];if(!(s===" "||s==="	"||s===`
`||s==="\r")){if(s==="-"){t="hyphen";continue}return"punct"}}return t}function Yv(e){const t=[];let n=0,s="";for(;n<e.length;){if(!ur(e[n])){s+=e[n],n++;continue}let o=n+1;for(;o<e.length&&ur(e[o]);)o++;t.push({text:e.slice(n,o),gap:t.length===0?"start":Gv(s)}),s="",n=o}return t}function Kv(e){const t=[Za(e)];if(e.charAt(0)==="!"||e.charAt(e.length-1)==="!"){const n=e.replace(/^!+/,"").replace(/!+$/,"");n&&n!==e&&t.push(Za(n))}return t}function Xv(e){for(let t=0;t<e.length;t++){if(!/^k+i+l+$/.test(e[t]))continue;const n=e[t+1]||"",s=e[t+2]||"";if(/^y+o+u+r+s+e+l+f+$/.test(n)||/^u+r+s+e+l+f+$/.test(n)||/^u+r+$/.test(n)&&/^s+e+l+f+$/.test(s))return!0}return!1}function Jv(e,t,n){if(vo(e[n].text)!=="coon")return!1;const s=n>0?t[n-1]:"",o=t[n+1]||"";return s==="maine"||o==="cat"}function e4(e,t,n){return n===t+1&&e[n].gap==="space"&&/^a+$/.test(Ga(e[t].text))&&/^h+o+l+e+$/.test(Ga(e[n].text))}function t4(e,t,n){return vo(e[n].text)!=="dyke"?!1:n>0&&vo(e[n-1].text)==="van"}function n4(e){for(let t=0;t<e.length-1;t++)if(/^h+e+i+l+$/.test(e[t])&&/^h+i+t+l+e+r+$/.test(e[t+1]))return!0;return!1}function s4(e,t=!0){const n=Nv(e);if(Fv(n,t))return!0;const s=Yv(n),o=s.map(r=>Kv(r.text)),i=s.map(r=>Ga(r.text));if(Xv(i)||t&&n4(i))return!0;for(let r=0;r<o.length;r++)if(!(t&&(Jv(s,i,r)||t4(s,i,r))))for(let a=0;a<o[r].length;a++){const l=Vv(o[r][a]);for(let c=0;c<l.length;c++)if(jo(l[c].replace(/\*/g,""),t))return!0}for(let r=0;r<s.length;r++){let a="",l=0,c=!1,d=!1;for(let f=r;f<s.length&&f<r+8;f++){if(f>r){const h=s[f].gap,g=s[f-1].text;if(h==="punct"||h==="start"||g.endsWith("!")||s[f].text.startsWith("!")||h!=="space"&&h!=="hyphen")break}if(a+=Ga(s[f].text),jv(s[f].text)&&l++,Zv(s[f].text)&&(c=!0),vg(s[f].text)&&(d=!0),f!==r&&!(c&&l<2&&!d)&&jo(a,t)){if(t&&e4(s,r,f))break;return!0}}}return!1}function kg(e,t,n,s=!1){if(typeof e!="string")return{ok:!1,reason:"empty"};const o=e.normalize("NFKC").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,"").replace(/\s+/g," ").trim();return o?o.length>t?{ok:!1,reason:"long"}:s4(o,!s)?{ok:!1,reason:n}:{ok:!0,text:o}:{ok:!1,reason:"empty"}}function o4(e,t=Gf){return kg(e,t,"words")}const Vl={long:"That is a bit long!",link:"No links, please!",contact:"Keep numbers and contact info secret!",personal:"Keep personal info secret!",words:"Let's use kind words!",mail:"Oops, try different words!",empty:""},_g={};for(const e of["АA","аa","ВB","вb","ЕE","еe","КK","кk","МM","мm","НH","нh","ОO","оo","РP","рp","СC","сc","ТT","тt","УY","уy","ХX","хx","ІI","іi","ЈJ","јj","ЅS","ѕs","ЁE","ёe","ЇI","їi","ΑA","ΕE","ΖZ","ΗH","ΙI","ΚK","ΜM","ΝN","ΟO","ΡP","ΤT","ΥY","ΧX","αa","εe","ζz","ιi","κk","νv","οo","ρp","τt","υu","χx"])_g[e[0]]=e[1];function i4(e){let t="";for(const n of e)t+=_g[n]??n;return t}function r4(e){return i4(String(e).normalize("NFKC")).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff\p{M}]/gu,"").replace(/[\p{Extended_Pictographic}\p{S}\p{P}]+/gu,"").replace(/\s+/g," ").trim()}function a4(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(()=>{const e=[...new Set(kv.map(t=>r4(t)).filter(t=>t.length>=2))].sort((t,n)=>n.length-t.length);return new RegExp(`(^|[^A-Za-z])(?:${e.map(a4).join("|")})(?![A-Za-z])`,"gi")})();const Bh=(e,t,n)=>typeof e=="number"&&Number.isFinite(e)?Math.max(t,Math.min(n,e)):null,l4=(e,t,n=80)=>typeof e=="string"&&e.length<=n&&t.test(e)?e:null,c4=/^#[0-9a-fA-F]{3,8}$/,d4=["little","kid","adult"];function f4(e){if(!e||typeof e!="object")return null;const t={};for(const n of["skin","hair","shirt","pants"])if(n in e){const s=l4(e[n],c4,9);if(!s)return null;t[n]=s}if("hairStyle"in e){const n=Bh(e.hairStyle,0,3);if(n===null)return null;t.hairStyle=Math.round(n)}if("acc"in e){const n=Bh(e.acc,0,3);if(n===null)return null;t.acc=Math.round(n)}if("size"in e){if(!d4.includes(e.size))return null;t.size=e.size}if("flip"in e){if(typeof e.flip!="boolean")return null;t.flip=e.flip}return"look2"in e&&(t.look2=Sr(e.look2)??null),"costume"in e&&(t.costume=To(e.costume)),Object.keys(t).length?t:null}function Pr(e){const t=Ps({id:"x"}),n=f4({skin:e?.skin,hair:e?.hair,hairStyle:e?.hairStyle,shirt:e?.shirt,pants:e?.pants,size:e?.size,acc:e?.acc})??{},s=i=>n[i]??t[i],o={skin:s("skin"),hair:s("hair"),hairStyle:s("hairStyle"),shirt:s("shirt"),pants:s("pants"),size:s("size"),acc:s("acc")};if(e&&typeof e=="object"&&"look2"in e){const i=Sr(e.look2);i&&(o.look2=i)}if(e&&typeof e=="object"&&"costume"in e){const i=To(e.costume);o.costume=i??""}return o}const p4=4,h4=["Mittens","Luna","Biscuit","Pumpkin","Whiskers","Mochi","Pepper","Noodle","Ginger","Socks"],u4=["Buddy","Coco","Max","Daisy","Peanut","Rocket","Bella","Waffles","Scout","Honey"];function $g(e){const t=String(e??"").normalize("NFC").replace(/\s+/g," ").trim();return!/^[\p{L}\p{N}][\p{L}\p{N}' -]{0,13}$/u.test(t)||(t.match(/\d/g)??[]).length>2?null:Bv(t).ok?t:null}function g4(e,t=[]){return kg(e,ps,"mail")}function xg(e){return typeof e.freeMail=="boolean"?e.freeMail:e.freeChat}const Yf=2900,Ld=[{kind:"swing",x:430,y:500},{kind:"swing",x:570,y:500},{kind:"blanket",x:1730,y:548},{kind:"blanket",x:1850,y:548},{kind:"bench",x:2025,y:512},{kind:"bench",x:2105,y:512},{kind:"bench",x:2225,y:512},{kind:"bench",x:2305,y:512}],_e={top:{x:905,y:330},bottom:{x:1110,y:545},ladder:850},wt={x0:2440,x1:2840,y0:470,y1:585},m4=(e,t)=>e.where===t.where&&(e.where!=="house"||e.houseId===t.houseId&&e.room===t.room),y4=(e,t)=>m4(e,t)&&Math.abs(e.x-t.x)<=Lv&&Math.abs(e.y-t.y)<=Ev,w4=Ao("picnic-table")!==null;function Ul(e){return String(e||"").toLowerCase().replace(/^pack:/,"")==="picnic-table"?null:Ao(e)}function b4(){return w4?{picnic:1}:{}}function Oh(){return{v:p4,pet:1,mail:1,sit:1,fit:1,baby:1,amb:1,halloween:1,cos:1,needs:1,art:1,hb:1,...b4()}}function Jr(e){try{return qf(e)}catch{return e}}const Ed=_t("cozy-hood"),ei=()=>{try{return JSON.parse(localStorage.getItem(Ed)??"null")}catch{return null}},Nn=e=>{try{e?localStorage.setItem(Ed,JSON.stringify(e)):localStorage.removeItem(Ed)}catch{}};function Ql(){const e=new URLSearchParams(location.search).get("hood");return e?e.replace(/\/$/,""):"https://cozy-hood-preview.andrewmunruh.workers.dev".replace(/\/$/,"")}async function v4(e){const t=await fetch(e+"/api/create",{method:"POST"});if(!t.ok)throw new Error("create failed "+t.status);return t.json()}async function k4(e,t){const n=await fetch(`${e}/api/hood/${encodeURIComponent(t)}`);if(n.status===429)return{slow:!0};if(!n.ok)throw new Error("lookup failed");return n.json()}const $i=e=>e===void 0?"u":JSON.stringify(e,(t,n)=>n&&typeof n=="object"&&!Array.isArray(n)?Object.fromEntries(Object.keys(n).sort().map(s=>[s,n[s]])):n);function Dh(e,t){if(t.type.startsWith("item/")&&t.type!=="item/add"&&"id"in t&&"room"in t)return $i(e.rooms[t.room]?.items.find(n=>n.id===t.id)??null);if(t.type.startsWith("room/")&&t.type!=="room/switch"&&"room"in t){const n=e.rooms[t.room];return $i(n?[n.wallpaper,n.floor,n.pattern,n.wallTile??null,n.floorTile??null]:null)}if(t.type==="cat/move"||t.type==="cat/set")return $i(e.cat??null);if(t.type==="dog/set")return $i(e.dog??null);if((t.type==="char/update"||t.type==="char/move"||t.type==="char/delete"||t.type==="char/hold"||t.type==="char/release")&&"id"in t)return $i(e.characters.find(n=>n.id===t.id)??null)}const _4=new Set(["dog/kennel","baby/meet","baby/name"]),$4=1e4,x4=1e4,M4=5e3,L4=3e3,zh=e=>e.type==="item/move"?"im:"+e.id:e.type==="char/move"?"cm:"+e.id:e.type==="item/size"?"is:"+("id"in e?e.id:""):null;class Nl{constructor(t){this.cfg=t,this.ws=null,this.pid="",this.settings={freeChat:!0},this.players=new Map,this.houses=new Map,this.presence=new Map,this.status="offline",this.speaksSit=!1,this.speaksBaby=!1,this.speaksAmb=!1,this.speaksArt=!1,this.speaksNeeds=!1,this.replaced=!1,this.ranch={plots:[],skew:0},this.tables=new Map,this.handlers=new Map,this.cid=1,this.flushT=0,this.presT=0,this.lastPres=null,this.presDirty=!1,this.closedByUs=!1,this.retry=0,this.retryT=0,this.epoch=0,this.stableT=0,this.outbox=[],this.saidAt=new WeakMap,this.speaksHb=!1,this.lastRx=0,this.hbT=0,this.hbWaitT=0,this.hbMissed=0,this.hiddenAt=0,this.wakeOn=!1,this.resent={again:0,dropped:0},this.wake=n=>{if(n.type==="visibilitychange"&&document.visibilityState==="hidden"){this.hiddenAt=Date.now();return}if(this.closedByUs||this.replaced||!this.cfg.token)return;const s=this.hiddenAt?Date.now()-this.hiddenAt:0;if(this.hiddenAt=0,this.status==="offline"){this.retry=0,this.connect();return}if(this.status==="online"){if(this.speaksHb){this.hbWaitT&&(clearTimeout(this.hbWaitT),this.hbWaitT=0),this.probe(L4);return}(n.type==="online"||n.type==="pageshow"&&n.persisted||s>3e3)&&this.dropDead()}}}on(t,n){(this.handlers.get(t)??this.handlers.set(t,[]).get(t)).push(n)}emit(t,...n){this.handlers.get(t)?.forEach(s=>s(...n))}send(t){return this.ws?.readyState!==WebSocket.OPEN?!1:(this.ws.send(JSON.stringify(t)),!0)}reliable(t){this.send(t)||(t.t==="lock"?this.outbox=this.outbox.filter(n=>!(n.t==="lock"&&n.houseId===t.houseId)):(t.t==="look"||t.t==="dog")&&(this.outbox=this.outbox.filter(n=>n.t!==t.t)),(t.t==="say"||t.t==="fx")&&this.saidAt.set(t,Date.now()),this.outbox.push(t),this.outbox.length>8&&this.outbox.splice(0,this.outbox.length-8))}flushOutbox(){if(this.ws?.readyState!==WebSocket.OPEN||!this.outbox.length)return;const t=this.outbox;this.outbox=[];const n=Date.now();for(const s of t){const o=this.saidAt.get(s);o!==void 0&&n-o>$4||this.send(s)||this.outbox.push(s)}}scheduleRetry(){if(this.closedByUs||this.replaced||!this.cfg.token||this.retryT)return;const t=this.epoch,n=Math.min(15e3,400*2**Math.min(this.retry,6));this.retry++,this.retryT=window.setTimeout(()=>{this.retryT=0,!(t!==this.epoch||this.closedByUs||this.replaced||!this.cfg.token)&&this.connect()},n)}armStable(){this.stableT&&clearTimeout(this.stableT),this.stableT=window.setTimeout(()=>{this.stableT=0,this.retry=0},1e4)}clearStable(){this.stableT&&(clearTimeout(this.stableT),this.stableT=0)}stopHb(){clearInterval(this.hbT),this.hbT=0,this.hbMissed=0,this.hbWaitT&&(clearTimeout(this.hbWaitT),this.hbWaitT=0)}startHb(){this.stopHb(),this.speaksHb&&(this.hbT=window.setInterval(()=>this.probe(M4),x4))}probe(t){if(!this.speaksHb||this.status!=="online"||this.hbWaitT)return;const n=Date.now();this.send({t:"ping"})&&(this.hbWaitT=window.setTimeout(()=>{if(this.hbWaitT=0,this.status==="online"){if(this.lastRx>=n){this.hbMissed=0;return}++this.hbMissed>=2?(this.hbMissed=0,this.dropDead()):this.probe(t)}},t))}dropDead(){const t=this.ws;if(t){t.onclose=null,t.onmessage=null,t.onopen=null;try{t.close()}catch{}this.ws=null,this.clearStable(),this.stopHb(),this.status="offline",this.emit("status",this.status),this.retry=0,this.scheduleRetry()}}listenWake(t){if(t===this.wakeOn||typeof document>"u")return;this.wakeOn=t;const n=t?"addEventListener":"removeEventListener";document[n]("visibilitychange",this.wake),window[n]("pageshow",this.wake),window[n]("online",this.wake)}connect(t){this.retryT&&(clearTimeout(this.retryT),this.retryT=0),this.closedByUs=!1,this.replaced=!1,this.status="connecting",this.emit("status",this.status),this.stopHb(),this.listenWake(!0);const n=this.ws;return new Promise(s=>{let o=!1;const i=a=>{o||(o=!0,s(a))},r=new WebSocket(this.cfg.url.replace(/^http/,"ws")+"/ws/"+encodeURIComponent(this.cfg.id??this.cfg.code));if(this.ws=r,n&&n!==r)try{n.close()}catch{}r.onopen=()=>{t&&!this.cfg.token?this.send({t:"join",...t,...Oh()}):this.cfg.token?this.send({t:"hello",token:this.cfg.token,...Oh()}):i("notoken")},r.onmessage=a=>{this.lastRx=Date.now(),this.hbMissed=0;const l=JSON.parse(a.data);this.handle(l),l.t==="welcome"&&(this.armStable(),i("ok")),l.t==="error"&&i(l.code+(l.msg?":"+l.msg:"")),l.t==="removed"&&i("removed")},r.onclose=a=>{if(this.ws===r){if(this.clearStable(),this.ws=null,this.status="offline",this.stopHb(),i("closed"),a.code===4e3){this.replaced=!0,this.emit("status",this.status),this.emit("replaced");return}this.emit("status",this.status),this.scheduleRetry()}},r.onerror=()=>{}})}close(){this.closedByUs=!0,this.replaced=!1,this.epoch++,this.outbox=[],this.clearStable(),this.stopHb(),this.listenWake(!1),this.retryT&&(clearTimeout(this.retryT),this.retryT=0),this.presT&&(clearTimeout(this.presT),this.presT=0);try{this.ws?.close()}catch{}this.ws=null,this.status="offline",clearInterval(this.flushT)}handle(t){switch(t.t){case"joined":this.cfg.token=t.token,this.cfg.pid=t.pid,Nn(this.cfg);break;case"welcome":this.pid=t.pid,this.settings=t.settings,this.status="online",this.speaksSit=t.sit===1,this.speaksBaby=t.baby===1,this.speaksAmb=t.amb===1,this.speaksArt=t.art===1,this.speaksNeeds=t.needs===1,this.speaksHb=t.hb===1,this.players=new Map(t.players.map(n=>[n.pid,n]));{const n=this.houses;this.houses=new Map;for(const s of t.houses){const{state:o,...i}=s,r=n.get(s.id),a=Jr(o);this.houses.set(s.id,{meta:i,confirmed:a,pending:r?this.carry(a,r.pending):[],view:null})}}this.presence=new Map(Object.entries(t.presence)),this.presence.delete(this.pid),t.ranch&&(this.ranch={plots:t.ranch.plots,skew:t.ranch.now-Date.now()});{const n=new Map;for(const s of t.tables??[])n.set(s.tb,this.stampTable(s));this.tables=n}clearInterval(this.flushT),this.flushT=window.setInterval(()=>this.flush(),60),this.lastPres&&(this.presDirty=!0),this.flushPres(),this.flushOutbox(),this.startHb(),this.emit("welcome"),this.emit("status",this.status);break;case"act":{const n=this.houses.get(t.houseId);if(!n)return;const s=t.action,o=s.id&&s.room?n.confirmed.rooms[s.room]?.items.find(r=>r.id===s.id):void 0;n.confirmed=Fi(Jr(n.confirmed),t.action);const i=t.by===this.pid&&n.pending[0]?.cid===t.cid;i&&n.pending.shift(),n.view=null,i||this.emit("act",t.houseId,t.action,t.by,o?.kind??"");break}case"nack":{const n=this.houses.get(t.houseId);if(!n)return;const s=n.pending.find(o=>o.cid===t.cid)?.action??null;n.pending=n.pending.filter(o=>o.cid!==t.cid),t.state&&(n.confirmed=Jr(t.state)),n.view=null,this.emit("reset",t.houseId,t.reason,s);break}case"pres":t.pid!==this.pid&&(t.p?this.presence.set(t.pid,t.p):this.presence.delete(t.pid),this.emit("pres",t.pid));break;case"players":this.players=new Map(t.players.map(n=>[n.pid,n])),this.emit("players");break;case"house":{const{state:n,...s}=t.house;this.houses.set(s.id,{meta:s,confirmed:Jr(n),pending:[],view:null}),this.emit("houses");break}case"houseMeta":{const n=this.houses.get(t.meta.id);n&&(n.meta=t.meta,this.emit("houses"),this.emit("houseMeta",t.meta.id));break}case"houseGone":this.houses.delete(t.houseId),this.emit("houses"),this.emit("houseGone",t.houseId);break;case"settings":this.settings=t.settings,this.emit("settings");break;case"bubble":this.emit("bubble",t.pid,t.b);break;case"fx":this.emit("fx",t.pid,t.fx);break;case"knocked":this.emit("knocked",t.houseId,t.name);break;case"ranch":this.ranch={plots:t.plots,skew:t.now-Date.now()},this.emit("ranch");break;case"ranchFail":this.ranch={plots:t.plots,skew:t.now-Date.now()},this.emit("ranch"),this.emit("ranchFail",t.reason);break;case"noride":this.emit("noride",t.ride);break;case"table":{const n=this.stampTable(t.table);this.tables.set(n.tb,n),this.emit("table",n);break}case"tblFail":this.emit("tblFail",t.tb,t.reason);break;case"sayFail":this.emit("sayFail",t.reason);break;case"mailbox":{const n=this.houses.get(t.houseId);if(!n)return;if(t.mailbox?.letters?.length)n.confirmed={...n.confirmed,mailbox:t.mailbox};else{const{mailbox:s,...o}=n.confirmed;n.confirmed=o}n.view=null,this.emit("mailbox",t.houseId);break}case"mailFail":this.emit("mailFail",t.reason);break;case"art":this.emit("art",t.houseId,t.arts);break;case"artFail":this.emit("artFail",t.houseId,t.id,t.reason);break;case"parentInfo":this.emit("parentInfo",t);break;case"error":this.emit("error",t.code),t.code==="badtoken"&&(this.cfg.token=void 0,this.cfg.pid=void 0,Nn(this.cfg));break;case"pong":break;case"removed":this.closedByUs=!0,this.emit("removed");break}}stampTable(t){const n=this.tables.get(t.tb),s=n&&n.away===t.away&&n.receivedAt?n.receivedAt:Date.now();return{...t,receivedAt:s}}carry(t,n){const s=[];let o=t;for(const i of n){const r=Dh(o,i.action);let a;if(r!==void 0&&i.base!==void 0&&i.base!==null?a=r===i.base:a=!i.sent||_4.has(i.action.type),i.sent&&(a?this.resent.again++:this.resent.dropped++),!!a){s.push({cid:this.cid++,action:i.action,sent:!1,base:i.base});try{o=Fi(o,i.action)}catch{}}}return s}view(t){const n=this.houses.get(t);return n?n.view??=n.pending.reduce((s,o)=>Fi(s,o.action),n.confirmed):null}myHouseId(){return this.players.get(this.pid)?.houseId??""}canEdit(t){const n=this.houses.get(t);return!!n&&(!n.meta.locked||n.meta.ownerId===this.pid)}dispatch(t,n){const s=this.houses.get(t);if(!s)return;const o=zh(n),i=s.pending[s.pending.length-1];if(o&&i&&!i.sent&&zh(i.action)===o)i.action=n;else{const r=this.view(t);s.pending.push({cid:this.cid++,action:n,sent:!1,base:r?Dh(r,n)??null:null})}s.view=null}flush(){for(const[t,n]of this.houses)for(const s of n.pending)!s.sent&&this.send({t:"act",houseId:t,cid:s.cid,action:s.action})&&(s.sent=!0);this.flushPres()}setPresence(t){this.lastPres=t,this.presDirty=!0,this.presT||this.flushPres()}flushPres(){if(!(!this.presDirty||!this.lastPres)){if(!this.send({t:"pres",p:this.lastPres})){!this.closedByUs&&!this.presT&&(this.presT=window.setTimeout(()=>{this.presT=0,this.flushPres()},90));return}this.presDirty=!1,this.presT&&clearTimeout(this.presT),this.presT=window.setTimeout(()=>{this.presT=0,this.flushPres()},90)}}myPresence(){return this.lastPres}say(t){this.reliable({t:"say",b:t})}lock(t,n){this.reliable({t:"lock",houseId:t,locked:n})}setLook(t){this.reliable({t:"look",look:t});const n=this.players.get(this.pid);n&&(n.look=t)}setDog(t){this.reliable({t:"dog",dog:t});const n=this.players.get(this.pid);n&&(n.dog=t)}fx(t){this.reliable({t:"fx",fx:t})}knock(t){this.send({t:"knock",houseId:t})}ranchOp(t){this.reliable({t:"ranch",o:t})}tbl(t){this.reliable({t:"tbl",...t})}saveArt(t,n,s){return this.send({t:"art",op:"save",houseId:t,id:n,data:s})}getArt(t,n){return this.send({t:"art",op:"get",houseId:t,ids:n})}sendMail(t,n,s,o){this.reliable({t:"mail",op:"send",houseId:t,text:n,color:s,sticker:o})}readMail(t,n){this.reliable({t:"mail",op:"read",houseId:t,id:n})}dropMail(t,n){this.reliable({t:"mail",op:"drop",houseId:t,id:n})}now(){return Date.now()+this.ranch.skew}parent(t){this.cfg.parentKey&&this.reliable({t:"parent",key:this.cfg.parentKey,...t})}}function E4(e,t,n,s="living"){let o=s;const i=[],r=()=>({...e.view(t),currentRoom:o,soundOn:n.get()}),a=l=>{if(e.houses.has(t)){const c=r();i.forEach(d=>d(c,l))}};return e.on("act",(l,c)=>{l===t&&a(c)}),e.on("reset",l=>{l===t&&a({type:"game/reset"})}),{houseId:t,get:r,subscribe(l){i.push(l)},dispatch(l){if(l.type==="room/switch")o=l.room;else if(l.type==="settings/sound")n.set(l.on);else{if(l.type==="game/reset")return;if(!e.canEdit(t)||l.type.startsWith("baby/")&&!e.speaksBaby||l.type==="item/power"&&!e.speaksAmb||l.type.startsWith("need/")&&!e.speaksNeeds)return;e.dispatch(t,l)}a(l)}}}const lt="#5a3d5c",ue=`stroke="${lt}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`,Sd=[{name:"Tabby",body:"#ffb26b",stripe:"#e8893a",belly:"#ffe3c4"},{name:"Smokey",body:"#b9b6c9",stripe:"#8f8ba3",belly:"#ecebf3"},{name:"Tuxedo",body:"#4f4660",stripe:"",belly:"#ffffff"},{name:"Calico",body:"#fff6ec",stripe:"",belly:"#fff6ec"}],Td=[{name:"Pup",body:"#f2d0a4",ear:"#b07d54",snout:"#fbe7cc"},{name:"Poodle",body:"#fff0f6",ear:"#ffc8dd",snout:"#fff7fb"},{name:"Dachshund",body:"#c07a45",ear:"#7d4a26",snout:"#d99a68"},{name:"Golden",body:"#f4b860",ear:"#e09a3e",snout:"#fbd9a0"},{name:"Spotty",body:"#ffffff",ear:"#4a3f52",snout:"#ffffff"}],S4=(e,t,n,s=!1)=>s?`<path d="M${e-3} ${n} q3 3 6 0 M${t-3} ${n} q3 3 6 0" fill="none" ${ue} stroke-width="2.5"/>`:`<circle cx="${e}" cy="${n}" r="2.8" fill="${lt}"/><circle cx="${t}" cy="${n}" r="2.8" fill="${lt}"/><circle cx="${e+.9}" cy="${n-.9}" r=".9" fill="#fff"/><circle cx="${t+.9}" cy="${n-.9}" r=".9" fill="#fff"/>`,Ad=(e,t)=>`<ellipse cx="${e}" cy="${t}" rx="4" ry="2.4" fill="#ff9bb5" opacity=".75"/>`;function ti(e,t="stand"){const n=Sd[e]??Sd[0],s="#ffb3c6",o=(i,r,a,l)=>`
    <path d="M${i-13} ${r-8} L${i-10} ${r-25} L${i-1} ${r-13} Z" fill="${n.body}" ${ue}/><path d="M${i-10.5} ${r-11} L${i-9.5} ${r-20} L${i-4} ${r-13} Z" fill="${s}"/>
    <path d="M${i+1} ${r-13} L${i+11} ${r-26} L${i+13} ${r-7} Z" fill="${e===3?"#f4a259":n.body}" ${ue}/><path d="M${i+4} ${r-13} L${i+10} ${r-21} L${i+11} ${r-11} Z" fill="${s}"/>
    <circle cx="${i}" cy="${r}" r="${a}" fill="${n.body}" ${ue}/>
    ${e===3?`<path d="M${i+2} ${r-a+1} a${a} ${a} 0 0 1 ${a-3} ${a-2} q-6 2 -${a-3} -${a-3}z" fill="#f4a259"/>`:""}
    ${e===2?`<ellipse cx="${i+2}" cy="${r+7}" rx="9" ry="7" fill="#fff"/>`:""}
    ${n.stripe?`<path d="M${i-4} ${r-a+2} v5 M${i+2} ${r-a+1} v6 M${i+8} ${r-a+3} v4" ${ue} stroke="${n.stripe}" stroke-width="2.5"/>`:""}
    ${S4(i-4,i+7,r,l)}
    <path d="M${i+3} ${r+4} l-2.5 -2 h5 z" fill="#ff8fab"/><path d="M${i+.5} ${r+6} q2.5 2.5 5 0" fill="none" ${ue} stroke-width="2"/>
    ${Ad(i-8,r+5)}${Ad(i+12,r+5)}
    <path d="M${i+a-2} ${r+3} l9 -2 M${i+a-2} ${r+6} l9 2" ${ue} stroke-width="1.6"/>`;return t==="nap"?`<svg viewBox="0 0 120 100" class="catsvg nap">
    <g class="breathe"><path class="tail" d="M28 84 Q22 96 64 94" fill="none" stroke="${lt}" stroke-width="11" stroke-linecap="round"/><path d="M28 84 Q22 96 64 94" fill="none" stroke="${n.body}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="58" cy="76" rx="36" ry="18" fill="${n.body}" ${ue}/>
    ${e===3?'<ellipse cx="44" cy="72" rx="12" ry="8" fill="#f4a259"/><ellipse cx="66" cy="70" rx="9" ry="6" fill="#5a4a52"/>':""}
    ${n.stripe?`<path d="M44 62 q3 6 0 12 M56 61 q3 6 0 12 M68 62 q3 6 0 11" fill="none" ${ue} stroke="${n.stripe}" stroke-width="3"/>`:""}
    ${o(90,76,15,!0)}</g></svg>`:t==="sit"?`<svg viewBox="0 0 120 100" class="catsvg sit">
    <path class="tail" d="M50 92 Q18 96 24 70" fill="none" stroke="${lt}" stroke-width="11" stroke-linecap="round"/><path class="tail" d="M50 92 Q18 96 24 70" fill="none" stroke="${n.body}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="64" cy="70" rx="20" ry="25" fill="${n.body}" ${ue}/>
    <ellipse cx="70" cy="74" rx="10" ry="15" fill="${n.belly}"/>
    ${e===3?'<ellipse cx="54" cy="66" rx="9" ry="12" fill="#5a4a52"/>':""}
    ${n.stripe?`<path d="M50 60 q5 2 4 8 M49 72 q5 2 4 8" fill="none" ${ue} stroke="${n.stripe}" stroke-width="3"/>`:""}
    <rect x="62" y="74" width="9" height="21" rx="4.5" fill="${n.body}" ${ue}/><rect x="74" y="74" width="9" height="21" rx="4.5" fill="${n.body}" ${ue}/>
    ${e===2?'<ellipse cx="66.5" cy="93" rx="4" ry="2.5" fill="#fff"/><ellipse cx="78.5" cy="93" rx="4" ry="2.5" fill="#fff"/>':""}
    ${o(72,36,17,!1)}</svg>`:`<svg viewBox="0 0 120 100" class="catsvg stand">
    <path class="tail" d="M32 58 Q8 54 12 26" fill="none" stroke="${lt}" stroke-width="11" stroke-linecap="round"/><path class="tail" d="M32 58 Q8 54 12 26" fill="none" stroke="${n.body}" stroke-width="6" stroke-linecap="round"/>
    <rect class="leg b" x="34" y="62" width="9" height="32" rx="4.5" fill="${n.body}" ${ue}/><rect class="leg a" x="74" y="62" width="9" height="32" rx="4.5" fill="${n.body}" ${ue}/>
    <ellipse cx="58" cy="58" rx="32" ry="17" fill="${n.body}" ${ue}/>
    <ellipse cx="64" cy="66" rx="20" ry="7" fill="${n.belly}"/>
    ${e===3?'<ellipse cx="46" cy="52" rx="12" ry="9" fill="#f4a259"/><ellipse cx="68" cy="50" rx="9" ry="7" fill="#5a4a52"/>':""}
    ${n.stripe?`<path d="M44 43 q3 6 0 12 M56 42 q3 6 0 12 M68 43 q3 6 0 11" fill="none" ${ue} stroke="${n.stripe}" stroke-width="3"/>`:""}
    <rect class="leg a" x="44" y="64" width="9" height="30" rx="4.5" fill="${n.body}" ${ue}/><rect class="leg b" x="84" y="62" width="9" height="32" rx="4.5" fill="${n.body}" ${ue}/>
    ${e===2?'<ellipse cx="48.5" cy="92" rx="4" ry="2.5" fill="#fff"/><ellipse cx="88.5" cy="92" rx="4" ry="2.5" fill="#fff"/>':""}
    ${o(90,40,17,!1)}</svg>`}function gr(e,t="stand"){const n=Td[e]??Td[0],s=t==="sleep",o=e===2,i=e===1,r=e===3,a=e===4,l=o?66:58,c=o?70:62,d=94-c,f=o?102:92,h=o?50:40,g=(k,L)=>i?`<rect class="leg ${L}" x="${k+2}" y="${c}" width="6" height="${d}" rx="3" fill="${n.body}" ${ue}/><circle class="leg ${L}" cx="${k+5}" cy="91" r="6" fill="${n.body}" ${ue}/>`:`<rect class="leg ${L}" x="${k}" y="${c}" width="10" height="${d}" rx="5" fill="${n.body}" ${ue}/>`,y=i?`<circle cx="44" cy="58" r="15" fill="${n.body}" ${ue}/><circle cx="70" cy="56" r="17" fill="${n.body}" ${ue}/><ellipse cx="57" cy="58" rx="22" ry="12" fill="${n.body}"/>`:`<ellipse cx="${o?62:58}" cy="${l}" rx="${o?42:32}" ry="${o?13:17}" fill="${n.body}" ${ue}/>`,b=a?`<circle cx="46" cy="54" r="5" fill="${lt}"/><circle cx="64" cy="62" r="4" fill="${lt}"/><circle cx="72" cy="50" r="3.5" fill="${lt}"/><circle cx="38" cy="64" r="3" fill="${lt}"/>`:"",$=i?`<g class="tail"><path d="M30 52 L22 38" ${ue}/><circle cx="21" cy="34" r="7" fill="${n.body}" ${ue}/></g>`:r?`<path class="tail" d="M30 52 Q10 50 14 30 Q20 40 30 46" fill="${n.body}" ${ue}/>`:`<path class="tail" d="M30 52 Q16 44 18 30" fill="none" stroke="${lt}" stroke-width="9" stroke-linecap="round"/>`,m=!i&&!r?`<path class="tail" d="M30 52 Q16 44 18 30" fill="none" stroke="${n.body}" stroke-width="4.5" stroke-linecap="round"/>`:"",u=`
    ${i?`<circle cx="${f-2}" cy="${h-16}" r="10" fill="${n.body}" ${ue}/>`:""}
    <circle cx="${f}" cy="${h}" r="17" fill="${n.body}" ${ue}/>
    ${a?`<circle cx="${f-6}" cy="${h-8}" r="4" fill="${lt}"/>`:""}
    <ellipse cx="${f+13}" cy="${h+7}" rx="11" ry="8" fill="${n.snout}" ${ue}/>
    <circle cx="${f+22}" cy="${h+4}" r="4" fill="${lt}"/>
    <path d="M${f+14} ${h+12} q4 3 8 0" fill="none" ${ue} stroke-width="2"/>
    ${s?"":`<path class="tongue" d="M${f+16} ${h+13} q2 7 6 0" fill="#ff8fab" ${ue} stroke-width="2"/>`}
    ${s?`<path d="M${f+2} ${h-4} q3 3 6 0" fill="none" ${ue} stroke-width="2.4"/>`:`<circle cx="${f+5}" cy="${h-3}" r="3" fill="${lt}"/><circle cx="${f+6}" cy="${h-4}" r="1" fill="#fff"/>`}
    ${Ad(f+2,h+8)}
    ${i?`<circle cx="${f-9}" cy="${h+8}" r="9" fill="${n.ear}" ${ue}/>`:`<ellipse class="ear" cx="${f-9}" cy="${h+4}" rx="7" ry="${r||o?14:12}" fill="${n.ear}" ${ue} transform="rotate(12 ${f-9} ${h+4})"/>`}
    <path d="M${f-12} ${h+14} q10 6 20 2" fill="none" stroke="#ff6b6b" stroke-width="5" stroke-linecap="round"/><circle cx="${f-1}" cy="${h+19}" r="3" fill="#ffd166" ${ue} stroke-width="1.5"/>`,w=i?`<g class="tail"><path d="M42 86 L28 80" ${ue}/><circle cx="25" cy="78" r="7" fill="${n.body}" ${ue}/></g>`:`<path class="tail" d="M42 88 Q24 90 24 74" fill="none" stroke="${lt}" stroke-width="9" stroke-linecap="round"/><path class="tail" d="M42 88 Q24 90 24 74" fill="none" stroke="${n.body}" stroke-width="4.5" stroke-linecap="round"/>`;return t==="sit"||t==="sleep"?`<svg viewBox="0 0 130 100" class="dogsvg ${s?"sleep":"sit"}">${w}
    <ellipse cx="60" cy="70" rx="22" ry="24" fill="${n.body}" ${ue}/>${a?`<circle cx="54" cy="66" r="5" fill="${lt}"/><circle cx="64" cy="80" r="4" fill="${lt}"/>`:""}
    ${g(62,"a")}${g(74,"b")}<g transform="translate(-22 -2)">${u}</g></svg>`:`<svg viewBox="0 0 130 100" class="dogsvg stand">${$}${m}
    ${g(o?30:34,"b")}${g(o?82:72,"a")}
    ${y}${b}
    ${g(o?42:46,"a")}${g(o?94:84,"b")}
    ${u}</svg>`}const Mg=e=>{let t=2166136261;for(const n of e)t^=n.charCodeAt(0),t=Math.imul(t,16777619);return t>>>0},so=(e,t)=>{let n=(e^Math.imul(t,2654435761))>>>0;return n^=n>>>15,n=Math.imul(n,2246822507),n^=n>>>13,n=Math.imul(n,3266489909),n^=n>>>16,(n>>>0)/4294967296},Hh=18,T4={1:.35,2:.6};function A4(e,t,n){return e-t*T4[n]}function P4(e,t){const s=Math.floor(t/1e3/2.8);return so(Mg(e||"pup"),s)<.62?"rest":"peek"}function R4(e,t,n,s,o=!1){const i=Mg(e.name+":"+e.coat+":"+e.room+":"+Math.round(e.x)+(n?":t"+Math.round(n.x):"")),r=t/1e3,a=Math.floor(r/Hh),l=r-a*Hh;if(!n){const m=N=>Math.max(160,Math.min(2240,e.x+(so(i,N)-.5)*760)),u=m(a-1);let w=m(a);const k=so(i+7,a),L=k<.45?"nap":k<.75?"sit":"groom",x=!!(s&&L==="nap"&&so(i+13,a)<.72);x&&s&&(w=Math.max(160,Math.min(2240,s.x)));const _=Math.abs(w-u),C=Math.min(5,_/110);return l<C&&!o?{x:u+(w-u)*(l/C),mood:"walk",flip:w<u,perch:0,curl:0}:{x:w,mood:L,flip:w<u,perch:0,curl:x?1:0}}const c=Math.max(160,Math.min(2240,n.x)),d=so(i+5,a)<.45?2:1,f=Math.max(160,Math.min(2240,c+(so(i,a)-.5)*420)),h=Math.abs(c-f),g=Math.min(4.2,Math.max(.6,h/160)),y=c<f;if(l<g&&!o)return{x:f+(c-f)*(l/g),mood:"walk",flip:y,perch:0,curl:0};const b=so(i+11,a),$=b<.34?"nap":b<.67?"sit":"play";return{x:c,mood:$,flip:y,perch:d,curl:0}}const Ya="#5a3d5c",Ve=`stroke="${Ya}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`,Ho=[`<svg viewBox="0 0 48 48"><path d="M24 40 C16 32 6 26 10 16 C14 8 24 12 24 20 C24 12 34 8 38 16 C42 26 32 32 24 40 Z" fill="#ff6b9a" ${Ve}/></svg>`,`<svg viewBox="0 0 48 48"><path d="M24 6 l5 12 13 1 -10 8 3 13 -11 -7 -11 7 3 -13 -10 -8 13 -1z" fill="#ffd166" ${Ve}/></svg>`,`<svg viewBox="0 0 48 48"><circle cx="24" cy="22" r="6" fill="#ff8fab" ${Ve}/>${[0,60,120,180,240,300].map(e=>`<circle cx="${24+Math.cos(e*Math.PI/180)*12}" cy="${22+Math.sin(e*Math.PI/180)*12}" r="5" fill="#ffd166" ${Ve}/>`).join("")}<path d="M24 34 V44" ${Ve}/></svg>`,`<svg viewBox="0 0 48 48"><ellipse cx="24" cy="30" rx="14" ry="10" fill="#ffb26b" ${Ve}/><circle cx="34" cy="20" r="8" fill="#ffc46b" ${Ve}/><path d="M28 14 L30 6 L36 14" fill="#ffb26b" ${Ve}/><circle cx="32" cy="19" r="1.4" fill="${Ya}"/><circle cx="37" cy="19" r="1.4" fill="${Ya}"/></svg>`,`<svg viewBox="0 0 48 48">${["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#4dabf7"].map((e,t)=>`<path d="M8 ${30-t*4} Q24 ${10-t*3} 40 ${30-t*4}" fill="none" stroke="${e}" stroke-width="4"/>`).join("")}</svg>`,`<svg viewBox="0 0 48 48"><path d="M24 6 l3 10 10 1 -8 6 3 10 -8 -5 -8 5 3 -10 -8 -6 10 -1z" fill="#fff3b0" ${Ve}/><circle cx="12" cy="34" r="3" fill="#ff8fab" ${Ve}/><circle cx="36" cy="36" r="2.4" fill="#bde0fe" ${Ve}/></svg>`];function Wh(e){const t=e?`<g class="flag"><path d="M30 16 V6" ${Ve}/><path d="M30 6 H42 L38 11 L42 16 H30 Z" fill="#ff6b6b" ${Ve}/></g>`:`<g class="flag"><path d="M18 28 H28" ${Ve}/><path d="M18 22 H28 L25 25 L28 28 H18 Z" fill="#ffd166" ${Ve}/></g>`;return`<svg viewBox="0 0 64 72" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="32" cy="68" rx="18" ry="3" fill="#000" opacity=".12"/>
    <rect x="30" y="40" width="5" height="26" rx="2" fill="#c99366" ${Ve}/>
    <path d="M8 40 V22 Q8 8 32 8 Q56 8 56 22 V40 Z" fill="#8ecae6" ${Ve}/>
    <path d="M8 28 H56" ${Ve}/>
    <rect x="14" y="32" width="36" height="16" rx="4" fill="#fff6e6" ${Ve}/>
    <circle cx="32" cy="40" r="3" fill="${Ya}"/>
    ${t}
  </svg>`}function C4(e,t=[]){const n=g4(e,t);return n.ok?{ok:!0,text:n.text}:{ok:!1,msg:n.reason==="empty"?"Write a little note!":Vl[n.reason]||"Oops, try different words!"}}const I4={...Vl,empty:"Write a little note!",slow:"Let's wait a moment!",full:"This mailbox is full!",notyours:"That's her mailbox. Only she can open it 💌",nohouse:"That house is not on the street.",gone:"That letter is already gone.",toobig:"The mailbox is too full!",presetsOnly:"Typing is off. Pick a phrase!",unread:"She still has your letters! Wait until she reads them."};function B4(e){return I4[e]||"Let's try that again!"}function O4(e){let t="",n="",s=!1,o="",i=0,r=0,a=-1,l="",c="";const d=()=>document.getElementById("mailCue");d()?.addEventListener("click",()=>{e.openOwn()});function f(){t="",n="",document.getElementById("mailSheet")?.remove()}function h(){let m=document.getElementById("mailSheet");return m||(m=document.createElement("div"),m.id="mailSheet",m.className="sheet mailSheet",m.innerHTML='<div class="card" id="mailCard"></div>',document.body.appendChild(m),m.addEventListener("click",u=>{const w=u.target;if(w===m||w.closest('[data-m="close"]')){f();return}y(w)}),m.addEventListener("input",u=>{const w=u.target;if(w.id!=="mailText")return;const k=document.getElementById("mailCount");k&&(k.textContent=`${w.value.length}/${ps}`)})),m}function g(){if(!t)return;const m=h().querySelector("#mailText")?.value??"",u=e.mine(t),w=e.lettersOf(t),k=e.houseName(t),L=h().querySelector("#mailCard");if(n&&u&&!s){const _=w.find(C=>C.id===n);if(_&&_.text){b(_);return}n=""}if(s||!u){const _=e.freeType(),C=o?`Reply to ${e.houseName(o)||"your friend"}`:u?"Leave a letter":`Letter for ${k}`,N=_?`<textarea id="mailText" class="mailBox" maxlength="${ps}" placeholder="Hi! Come play!"></textarea>
        <div class="mailCount" id="mailCount">0/${ps}</div>`:`<h3>Phrase</h3><div class="phrases mailPhrases">${Zi.map((F,re)=>`<button type="button" data-phrase="${re}" class="${re===a?"on":""}">${Mt(F)}</button>`).join("")}</div>`;L.innerHTML=`<button class="close" data-m="close">✕</button><h2>${Mt(C)}</h2>
        <p class="hint">${_?"A short note. Your name goes on it for you.":"Pick a phrase. Your name goes on it for you."}</p>
        ${N}
        <h3>Paper</h3><div class="mailRow">${os.map((F,re)=>`<button class="swatch ${re===i?"on":""}" data-color="${re}" style="background:${F}" aria-label="Paper ${re+1}"></button>`).join("")}</div>
        <h3>Sticker</h3><div class="mailRow">${Ho.slice(0,j0).map((F,re)=>`<button class="stick ${re===r?"on":""}" data-sticker="${re}" aria-label="Sticker ${re+1}">${F}</button>`).join("")}</div>
        ${l?`<p class="mailErr" id="mailErr">${Mt(l)}</p>`:""}
        <button class="mailSend" id="mailSend" type="button">Send</button>
        ${u&&w.length?'<button class="mailRow" data-act="back" type="button" style="margin-top:8px">Back to my mail</button>':""}`;const V=h().querySelector("#mailText");if(V&&m){V.value=m;const F=document.getElementById("mailCount");F&&(F.textContent=`${m.length}/${ps}`)}return}const x=w.length?w.slice().reverse().map(_=>_.text?`<button type="button" class="letter ${_.read?"":"fresh"}" data-letter="${Mt(_.id)}" style="background:${os[_.color]??os[0]}">
        <span class="sticker">${Ho[_.sticker]??Ho[0]}</span>
        <span class="who">${Mt(_.from)}</span><span class="when">${Mt(Mc(_.at))}</span>
        <svg class="envelope" viewBox="0 0 80 36"><path d="M4 8 H76 V32 H4 Z" fill="#fff" ${Ve}/><path d="M4 8 L40 24 L76 8" fill="${os[_.color]??"#fff"}" ${Ve}/></svg>
      </button>`:`<div class="letter" style="background:${os[_.color]??os[0]}"><span class="who">Your letter</span><span class="when">${Mt(Mc(_.at))}</span><span class="statusChip ${_.read?"read":""}">${_.read?"Read":"Delivered"}</span></div>`).join(""):'<p class="hint">No letters yet. Your flag pops up when one arrives!</p>';L.innerHTML=`<button class="close" data-m="close">✕</button><h2>${Mt(k)} mailbox</h2>${x}
      <div class="mailRow"><button type="button" data-act="write">Write a letter</button></div>
      ${l?`<p class="mailErr">${Mt(l)}</p>`:""}`}function y(m){const u=m.closest(".mailPhrases [data-phrase]");if(u){a=+u.dataset.phrase,l="",g();return}const w=m.closest("[data-color]");if(w){i=+w.dataset.color,g();return}const k=m.closest("[data-sticker]");if(k){r=+k.dataset.sticker,g();return}if(m.closest("#mailSend"))return $();const L=m.closest("[data-act]")?.dataset.act;if(L==="write"){s=!0,o="",n="",l="",g();return}if(L==="back"){s=!1,o="",n="",l="",g();return}if(L==="reply"){const V=e.houseOf(m.closest("[data-from]")?.dataset.from??"");if(!V){e.toast("They are not on the street anymore.");return}o=V,s=!0,n="",l="",t=V,g();return}if(L==="drop"){const V=m.closest("[data-id]")?.dataset.id??"";if(c!==V){c=V,e.toast("Tap again to throw it away");return}c="",e.drop(t,V);return}const x=m.closest("[data-letter]");if(!x)return;const _=x.dataset.letter,N=e.lettersOf(t).find(V=>V.id===_);N&&(!e.mine(t)||!N.text||(N.read||e.read(t,_),n=_,b(N)))}function b(m){const u=D4(m.text),w=h().querySelector("#mailCard");w.innerHTML=`<button class="close" data-m="close">✕</button>
      <div class="letter open read" style="background:${os[m.color]??os[0]}" data-id="${Mt(m.id)}" data-from="${Mt(m.fromPid)}">
        <span class="sticker">${Ho[m.sticker]??Ho[0]}</span>
        <span class="who">${Mt(m.from)}</span><span class="when">${Mt(Mc(m.at))}</span>
        <svg class="envelope" viewBox="0 0 80 36"><path d="M4 8 H76 V32 H4 Z" fill="#fff" ${Ve}/><path class="flap" d="M4 8 L40 24 L76 8" fill="#fff" ${Ve}/></svg>
        <p class="words">${Mt(u??"")}</p>
        <span class="mailRow"><button type="button" data-act="reply">Reply</button><button type="button" class="throw" data-act="drop">${c===m.id?"Tap again":"Throw away"}</button></span>
      </div>
      <button type="button" data-act="back">All my mail</button>
      ${l?`<p class="mailErr">${Mt(l)}</p>`:""}`}function $(){let m="";if(e.freeType()){const w=h().querySelector("#mailText")?.value??"",k=C4(w);if(!k.ok){l=k.msg,g();const L=h().querySelector("#mailText");L&&(L.value=w);return}m=k.text}else{if(a<0||a>=Zi.length){l="Pick a phrase!",g();return}m=Zi[a]}const u=o||t;l="",e.send(u,m,i,r),e.toast("On its way!"),e.mine(u)?(s=!1,o="",t=u,g()):f()}return{open(m,u,w,k){t=m,n="",s=!w,o="",l="",c="",i=0,r=0,a=-1,g()},fail(m){l=B4(m),t?g():e.toast(l)},refresh(){t&&g()},syncCue(m){d()?.classList.toggle("show",m)}}}function D4(e){if(!e)return null;const t=e.normalize("NFKC").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,"").replace(/\s+/g," ").trim();return!t||t.length>ps?null:t}function Mt(e){return e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const Lg=()=>_t("cozy-play");function z4(){try{return localStorage.getItem(Lg())==="play"?"play":"decorate"}catch{return"decorate"}}function H4(e){try{localStorage.setItem(Lg(),e)}catch{}}function W4(e){return e==="kennel"?"kennel":e==="cat-tower"?"tower":e==="yard-swing"?"swing":e==="lamp"||/(^|:)lamp|starlamp|light/.test(e)?"lamp":e==="fridge"||e==="stove"||e==="vanity"||e==="bookshelf"||e==="window"||e==="mirror"||e==="tv"||/fridge|stove|cabinet|drawer|vanity/.test(e)?"open":Ao(e)?"sit":"wiggle"}const V4='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M18 22 V12 a3 3 0 0 1 6 0 V22" fill="#fff6e6" stroke="#5a3d5c" stroke-width="3" stroke-linecap="round"/><path d="M24 22 V10 a3 3 0 0 1 6 0 V24" fill="#fff6e6" stroke="#5a3d5c" stroke-width="3" stroke-linecap="round"/><path d="M30 24 V14 a3 3 0 0 1 6 0 V26" fill="#fff6e6" stroke="#5a3d5c" stroke-width="3" stroke-linecap="round"/><path d="M14 22 V16 a3 3 0 0 0-6 0 V28 c0 8 6 14 16 14 h4 c8 0 12-5 12-12 V26" fill="#ffe0b8" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/><path d="M34 8 l1.2 3 3 .4 -2.2 2 .6 3 -2.6-1.6 -2.6 1.6 .6-3 -2.2-2 3-.4z" fill="#ffd166" stroke="#5a3d5c" stroke-width="1.4"/></svg>',U4='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 34 L22 22 L30 30 L18 42 Q10 42 10 34 Z" fill="#ff8fab" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/><path d="M22 22 L32 12 L38 18 L28 28 Z" fill="#ffd166" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/><path d="M32 12 L36 6 L42 12 L38 18" fill="#c9a0dc" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/><path d="M14 36 h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M8 14 l2 1 M40 34 l2 2 M8 40 l3 -1" stroke="#5a3d5c" stroke-width="2" stroke-linecap="round"/></svg>';function Q4(e,t){let n="decorate";const s=e.querySelector("#modePlay"),o=e.querySelector("#modeDecorate");s.querySelector(".modeIco").innerHTML=V4,o.querySelector(".modeIco").innerHTML=U4;const i=()=>{const c=n==="play";document.body.classList.toggle("mode-play",c),s.classList.toggle("on",c),o.classList.toggle("on",!c),s.setAttribute("aria-pressed",c?"true":"false"),o.setAttribute("aria-pressed",c?"false":"true")},r=(c,d)=>{n=c,d&&H4(c),i(),t.onChange?.()};e.addEventListener("pointerdown",c=>c.stopPropagation()),e.addEventListener("click",c=>{const d=c.target.closest("[data-mode]");if(!d)return;const f=d.dataset.mode==="play"?"play":"decorate";r(f,t.ownHouse())}),i();let a=!1;return{mode:()=>n,isPlay:()=>n==="play",sync(c){r(c?z4():"play",!1)},hint:()=>{if(a||!document.body.classList.contains("phone"))return;const c=_t("cozy-mode-hint");try{if(localStorage.getItem(c)){a=!0;return}}catch{a=!0;return}a=!0;const d=document.createElement("p");d.className="modeHint",d.textContent="Play: tap things! Decorate: move things!",e.appendChild(d);let f=!1;const h=()=>{if(!f){f=!0,d.remove(),window.removeEventListener("pointerdown",h);try{localStorage.setItem(c,"1")}catch{}}};window.setTimeout(h,2800),d.addEventListener("click",h),window.addEventListener("pointerdown",h)}}}const ql=e=>String(e||"").replace(/^pack:/,"").toLowerCase();function ni(e){return/(^|-)table$/.test(ql(e))}function Vh(e){const t=Ao(e);return!t||t.pose!=="sit"?!1:/chair|stool/.test(ql(e))}const N4=62,Pd=82,q4=118,Uh=360,F4=6;function j4(e,t,n=0){const s=e-n;return{l:s,r:s+t-2*F4}}const Eg={table:200,"picnic-table":360,fridge:150,stove:170,plant:110,cake:100,juice:56};function Sg(e,t){if(t)return t(e);const n=ql(e.kind);return(Eg[n]??Dt(e.kind))*(e.scale||1)}function Z4(e,t,n,s,o){const i=As(e.x,t,n,s);if(!o)return i;const r=Math.max(0,t)/2,a=r+Pd+2,l=r+N4,c=r+q4,d=40,f=o.cost??(()=>0),h=o.bad??(()=>!1),g=o.crowded??(()=>!1),y=o.others??[],b=i.x>=e.x?1:-1,$=j=>y.some(O=>Math.abs(O.x-j)<O.hw+Pd),m=j=>j>=e.x?1:-1,u=j=>y.some(O=>m(O.x)===j&&Math.abs(O.x-e.x)<=c+Uh+120),w=u(b),k=u(-b),L=w&&!k?-b:b,x=-L,_=w===k,C=[];for(let j=a;j<=c;j+=10)C.push(j);for(let j=a-2;j>=l;j-=2)C.push(j);const N=j=>{let O=null;for(const R of j)for(const G of C){const z=e.x+R*G;if(z<d||z>s-d||h(z,De)||$(z)||g(z,De))continue;const U=f(z,De);if(!Number.isFinite(U))continue;const se=(G<a?50+(a-G):G-a)+U*.5+(R===b?0:.001);(!O||se<O.score)&&(O={x:z,y:De,score:se})}return O},V=N(_?[L,x]:[L]);if(V)return{x:V.x,y:V.y,kind:"away-side"};const F=Math.max(De,Math.min(556,(e.y??500)+20)),re=Math.max(0,r-20);let be=null;for(let j=0;j<=re;j+=20)for(const O of j===0?[0]:[-j,j]){const R=e.x+O;if(R<d||R>s-d||h(R,F)||$(R)||g(R,F))continue;const G=f(R,F);if(!Number.isFinite(G))continue;const z=Math.abs(O)+G*.5;(!be||z<be.score)&&(be={x:R,y:F,score:z})}if(be)return{x:be.x,y:be.y,kind:"in-front"};if(!_){const j=N([x]);if(j)return{x:j.x,y:j.y,kind:"other-side"}}let ve=null;for(let j=c+10;j<=a+Uh;j+=10)for(const O of[L,x]){const R=e.x+O*j;if(R<d||R>s-d||h(R,De))continue;const G=f(R,De);if(!Number.isFinite(G))continue;const z=$(R)?2:g(R,De)?1:0,U=j-a+G*.5+(O===L?0:300);(!ve||z<ve.tier||z===ve.tier&&U<ve.score)&&(ve={x:R,y:De,score:U,tier:z})}if(ve)return o.onFar?.({kind:"far",tableX:e.x,x:ve.x,y:ve.y}),{x:ve.x,y:ve.y,kind:"far"};if(i.x>=d&&i.x<=s-d&&!h(i.x,De))return o.onFar?.({kind:"fallback",tableX:e.x,x:i.x,y:De}),{...i,kind:"fallback"};for(const j of[e.x+L*a,e.x+x*a])if(j>=d&&j<=s-d&&!h(j,De))return o.onFar?.({kind:"fallback",tableX:e.x,x:j,y:De}),{x:j,y:De,kind:"fallback"};return o.onFar?.({kind:"fallback",tableX:e.x,x:i.x,y:De}),{...i,kind:"fallback"}}const G4=320,Y4=180,Rd=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function K4(e,t,n,s){if(s&&ni(s.kind))return s;const o=e.filter(c=>ni(c.kind));let i=null,r=1/0;const a=s&&Tt(s.kind)?s:{x:t,y:n},l=s&&Tt(s.kind)?Y4:0;for(const c of o){const d=Math.max(l,Dt(c.kind)*.55+40),f=Rd(a,c);f<=d&&f<r&&(i=c,r=f)}return i}function X4(e,t,n,s){if(s&&Yn(s.kind))return s;for(const o of e){if(!Yn(o.kind))continue;const i=Dt(o.kind);if(Math.abs(t-o.x)<=Math.max(60,i*.45)&&Math.abs(n-o.y)<=80)return o}return null}function J4(e,t,n,s){const o=Dt(e.kind),i=As(e.x,o,t,s),r=[i];if(n>1){const a=As(e.x,o,e.x+(e.x-i.x),s);r.push({x:a.x,y:a.y})}return r}function Fl(e){const t=e.roomW??2400,{releaseX:n,releaseY:s,hit:o,items:i,occupied:r,held:a,seatPiece:l}=e,c=a.filter(m=>Tt(m.kind));if(o&&Vh(o.kind)){const m=l(o);if(m){const u=Fo({mode:"play",via:"drag",releaseX:n,releaseY:s,piece:m,occupied:r});if(u.seat)return{x:u.x,y:u.y,seat:u.seat,releases:[]}}}const d=X4(i,n,s,o),f=K4(i,n,s,o),h=!!(o&&Ao(o.kind)?.pose==="lie"),g=d||(h?o:null),y=[];if(g&&c.length){const m=J4(g,n,c.length,t);for(let u=0;u<c.length;u++){const w=m[Math.min(u,m.length-1)];y.push({hand:c[u].hand,x:w.x,y:w.y||De})}}if(d)return{x:d.x,y:d.y+8,seat:null,releases:y};if(f){let m=null,u=1/0;for(const L of i){if(!Vh(L.kind)||Rd(L,f)>G4)continue;const x=l(L);if(!x)continue;const _=Fo({mode:"play",via:"drag",releaseX:n,releaseY:s,piece:x,occupied:r});if(!_.seat)continue;const C=Rd(L,{x:n,y:s});C<u&&(u=C,m={x:_.x,y:_.y,seat:_.seat})}if(m)return{...m,releases:y};if(!e.standCost){const L=As(f.x,Dt(f.kind),n,t);return{x:L.x,y:L.y,seat:null,releases:y,beside:!0}}const w=Sg(f,e.itemWidth),k=Z4(f,w,n,t,{cost:(L,x)=>e.standCost(L,x,f),crowded:L=>i.some(x=>{if(x.id===f.id||x.y<=f.y-60)return!1;const _=e.itemWidth?e.itemWidth(x):(Eg[ql(x.kind)]??(Dt(x.kind)<320?Dt(x.kind):170))*(x.scale||1);return Math.abs(L-x.x)<_/2+Pd}),others:e.standers,onFar:L=>{e.onFar?e.onFar(L):console.warn("[table-drop] far-spot fallback",JSON.stringify(L))}});return{x:k.x,y:k.y,seat:null,releases:y,beside:!0,besideKind:k.kind,besideTable:{x:f.x,w}}}const b=o?l(o):null,$=Fo({mode:"play",via:"drag",releaseX:n,releaseY:s,piece:b,occupied:r});return{x:$.x,y:$.y,seat:$.seat,releases:y}}const e6=200,t6=120;function n6(e,t){return t.some(n=>Math.hypot(n.x-e.x,n.y-e.y)<=Sf)}function s6(e,t){const n=new Set;for(const s of e)Ts(s.kind)&&n6(s,t)&&n.add(s.id);return n}function o6(e){return e?.held?[e.held.left,e.held.right].some(t=>!!t&&Tt(t.kind)):!1}function Tg(e,t){return e.rooms[t]?.items??[]}function i6(e,t){if(t.seat?.pose==="lie")return null;const n=Tg(e,t.room),s=n.filter(c=>ni(c.kind));if(!s.length)return null;let o=null,i=1/0;for(const c of s){const d=Math.hypot(c.x-t.x,c.y-t.y);d<=e6&&d<i&&(i=d,o=c)}if(!o)return null;const r=t.seat?.pose==="sit",a=o6(t);if(!r&&!a)return null;const l=n.some(c=>Tt(c.kind)&&Math.hypot(c.x-o.x,c.y-o.y)<=t6);return!a&&!l?null:{item:o.id}}function r6(e,t,n){const s=new Map(e.characters.map(o=>[o.id,o]));for(const o of t){if(n.has(o.id))continue;const i=s.get(o.id);if(!i)continue;const r=i6(e,i);r&&n.set(o.id,{kind:"nibble",item:r.item,phase:Q0(r.item,o.id),face:i.x>=(Tg(e,i.room).find(a=>a.id===r.item)?.x??i.x)?-1:1})}return n}const a6=200;function Kf(e){return["left","right"]}function l6(e){for(const t of Kf()){const n=e.held[t];if(n&&Tt(n.kind))return{hand:t,itemId:n.id,kind:n.kind}}return null}function c6(e){for(const t of Kf())if(!e.held[t])return t;return null}function Qh(e,t){return!e||e.startsWith("p:")?!0:t?(t instanceof Set?t:new Set(t)).has(e):!1}function Cd(e){const{state:t,fromId:n,toId:s}=e;if(!s||s===n)return{ok:!1,reason:"no-target"};if(Qh(s,e.playerIds)||Qh(n,e.playerIds))return{ok:!1,reason:"notyours"};const o=t.characters.find(c=>c.id===n),i=t.characters.find(c=>c.id===s);if(!o)return{ok:!1,reason:"no-snack"};if(!i)return{ok:!1,reason:"notyours"};const r=l6(o);if(!r)return{ok:!1,reason:"no-snack"};if(o.room!==i.room)return{ok:!1,reason:"too-far"};if(Math.hypot(o.x-i.x,o.y-i.y)>a6)return{ok:!1,reason:"too-far"};const l=c6(i);return l?{ok:!0,fromId:n,toId:s,fromHand:r.hand,toHand:l,itemId:r.itemId,kind:r.kind,room:o.room,x:i.x,y:i.y}:{ok:!1,reason:"hands-full"}}function Id(e){return[{type:"char/release",id:e.fromId,hand:e.fromHand,x:e.x,y:e.y},{type:"char/hold",id:e.toId,hand:e.toHand,room:e.room,itemId:e.itemId}]}function La(e,t){let n=null,s=null,o=0;for(const i of e.characters)for(const r of Kf())i.held[r]?.id===t&&(n=i.id,s=r,o++);for(const i of Object.values(e.rooms))for(const r of i.items)r.id===t&&o++;return{holder:n,hand:s,itemId:t,copies:o}}function Bd(e,t){const n=La(e,t.itemId);if(n.copies!==1||n.holder===t.toId||n.holder===t.fromId||n.holder)return null;const s=e.characters.find(o=>o.id===t.fromId);return!s||s.held[t.fromHand]?null:{type:"char/hold",id:t.fromId,hand:t.fromHand,room:s.room,itemId:t.itemId}}const Ag=new Map;let Pg=!1;function Jn(){return Pg}function d6(e){Pg=e}function es(e){return Ag.get(e)}function f6(e,t){Ag.set(e,t)}const Rg=!0;let Oi=null;function Xf(){return Oi??Rg}function p6(e){const t=new URLSearchParams(e.replace(/^\?/,"")).get("art");t==="v1"?Oi=!1:t==="v2"?Oi=!0:Oi=null;const n=Oi??Rg;return d6(n),n}const Rs=[600,1800,4500],h6=e=>new Promise(t=>setTimeout(t,e));async function Cg(e,t=Rs){let n;for(let s=0;;s++){try{return await e()}catch(o){n=o}if(s>=t.length)break;await h6(t[s])}throw n}function u6(e,t=Rs){const n=Number(e.dataset.tries||"0");if(n>=t.length)return!1;const s=e.getAttribute("src");return s?(e.dataset.tries=String(n+1),setTimeout(()=>{!e.isConnected||e.getAttribute("src")!==s||(e.removeAttribute("src"),e.setAttribute("src",s))},t[n]),!0):!1}async function Ws(e,t=Rs){try{return await Cg(e,t)}catch(n){throw m6(),n}}let Nh=!1,qh=!1;function g6(){Nh||typeof window>"u"||(Nh=!0,window.addEventListener("vite:preloadError",e=>{}))}function m6(){if(qh||typeof document>"u"||(qh=!0,document.getElementById("artRetryNote")))return;const e=document.createElement("div");e.id="artRetryNote",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.textContent="Some pictures could not load. You can still play!";const t=document.createElement("button");t.type="button",t.className="artRetryNoteOk",t.textContent="OK",t.addEventListener("click",()=>e.remove()),e.appendChild(t);const n=()=>{(document.body||document.documentElement).appendChild(e)};document.body?n():document.addEventListener("DOMContentLoaded",n,{once:!0})}const Ka=Object.assign({"../../assets/art/any/armchair.webp":()=>p(()=>import("./armchair-DNUcj0LU.js"),[]).then(e=>e.default),"../../assets/art/any/ball.webp":()=>p(()=>import("./ball-CLPa09gM.js"),[]).then(e=>e.default),"../../assets/art/any/balloon.webp":()=>p(()=>import("./balloon-DUDI6dkT.js"),[]).then(e=>e.default),"../../assets/art/any/bookshelf.webp":()=>p(()=>import("./bookshelf-Cc9ub96u.js"),[]).then(e=>e.default),"../../assets/art/any/chair.webp":()=>p(()=>import("./chair-CF6WU_Hk.js"),[]).then(e=>e.default),"../../assets/art/any/clock.webp":()=>p(()=>import("./clock-fvC-SFdk.js"),[]).then(e=>e.default),"../../assets/art/any/lamp.webp":()=>p(()=>import("./lamp-lkxZMSWs.js"),[]).then(e=>e.default),"../../assets/art/any/picture.webp":()=>p(()=>import("./picture-CnQHfmcC.js"),[]).then(e=>e.default),"../../assets/art/any/plant.webp":()=>p(()=>import("./plant-CsffKA5j.js"),[]).then(e=>e.default),"../../assets/art/any/rug.webp":()=>p(()=>Promise.resolve().then(()=>pT),void 0).then(e=>e.default),"../../assets/art/any/sofa.webp":()=>p(()=>import("./sofa-6tZenqTj.js"),[]).then(e=>e.default),"../../assets/art/any/table.webp":()=>p(()=>import("./table-Du-POmgi.js"),[]).then(e=>e.default),"../../assets/art/any/tv.webp":()=>p(()=>import("./tv-BKQjbyQq.js"),[]).then(e=>e.default),"../../assets/art/any/window.webp":()=>p(()=>Promise.resolve().then(()=>_E),void 0).then(e=>e.default),"../../assets/art/backyard/beach-ball.webp":()=>p(()=>import("./beach-ball-C2DPMVE1.js"),[]).then(e=>e.default),"../../assets/art/backyard/birdbath.webp":()=>p(()=>import("./birdbath-DDDcDsdu.js"),[]).then(e=>e.default),"../../assets/art/backyard/birdhouse.webp":()=>p(()=>import("./birdhouse-CESGhgYG.js"),[]).then(e=>e.default),"../../assets/art/backyard/butterfly-bush.webp":()=>p(()=>import("./butterfly-bush-_zoxtB6t.js"),[]).then(e=>e.default),"../../assets/art/backyard/garden-gnome.webp":()=>p(()=>import("./garden-gnome-6WYwIojF.js"),[]).then(e=>e.default),"../../assets/art/backyard/hammock.webp":()=>p(()=>import("./hammock-CKbEyd70.js"),[]).then(e=>e.default),"../../assets/art/backyard/hedge-row.webp":()=>p(()=>import("./hedge-row-BWgMAPBC.js"),[]).then(e=>e.default),"../../assets/art/backyard/lemonade-cart.webp":()=>p(()=>import("./lemonade-cart-CKZ-MF9v.js"),[]).then(e=>e.default),"../../assets/art/backyard/lemonade-cup.webp":()=>p(()=>import("./lemonade-cup-DQrobp0e.js"),[]).then(e=>e.default),"../../assets/art/backyard/lily-pond.webp":()=>p(()=>import("./lily-pond-Bc4ljnyH.js"),[]).then(e=>e.default),"../../assets/art/backyard/little-slide.webp":()=>p(()=>import("./little-slide-CE81KiKR.js"),[]).then(e=>e.default),"../../assets/art/backyard/patio-lights.webp":()=>p(()=>import("./patio-lights-DBzxlerO.js"),[]).then(e=>e.default),"../../assets/art/backyard/patio-umbrella.webp":()=>p(()=>import("./patio-umbrella-BGJn0_g4.js"),[]).then(e=>e.default),"../../assets/art/backyard/picket-gate.webp":()=>p(()=>import("./picket-gate-DtT9Ltmx.js"),[]).then(e=>e.default),"../../assets/art/backyard/picnic-blanket.webp":()=>p(()=>import("./picnic-blanket-Cum9u0Qx.js"),[]).then(e=>e.default),"../../assets/art/backyard/picnic-table.webp":()=>p(()=>import("./picnic-table-rJl55Ed4.js"),[]).then(e=>e.default),"../../assets/art/backyard/pinwheel.webp":()=>p(()=>import("./pinwheel-CkkOwA13.js"),[]).then(e=>e.default),"../../assets/art/backyard/rain-barrel.webp":()=>p(()=>import("./rain-barrel-EuVOc5Ol.js"),[]).then(e=>e.default),"../../assets/art/backyard/sandbox.webp":()=>p(()=>import("./sandbox-jDqkRU9w.js"),[]).then(e=>e.default),"../../assets/art/backyard/seesaw.webp":()=>p(()=>import("./seesaw-B-Q9duGe.js"),[]).then(e=>e.default),"../../assets/art/backyard/splash-pool.webp":()=>p(()=>import("./splash-pool-CjDapJIs.js"),[]).then(e=>e.default),"../../assets/art/backyard/sprinkler.webp":()=>p(()=>import("./sprinkler-Bp29GZWA.js"),[]).then(e=>e.default),"../../assets/art/backyard/stepping-stones.webp":()=>p(()=>import("./stepping-stones-JF0sP-Iz.js"),[]).then(e=>e.default),"../../assets/art/backyard/sun-lounger.webp":()=>p(()=>import("./sun-lounger-TvBeC8KK.js"),[]).then(e=>e.default),"../../assets/art/backyard/toadstool-light.webp":()=>p(()=>import("./toadstool-light-Cydg5J6b.js"),[]).then(e=>e.default),"../../assets/art/backyard/tulip-bed.webp":()=>p(()=>import("./tulip-bed-j8_T6ExB.js"),[]).then(e=>e.default),"../../assets/art/backyard/veggie-patch.webp":()=>p(()=>import("./veggie-patch-DCJtjvzA.js"),[]).then(e=>e.default),"../../assets/art/backyard/wagon.webp":()=>p(()=>import("./wagon-BZm3ewer.js"),[]).then(e=>e.default),"../../assets/art/backyard/yard-bench.webp":()=>p(()=>import("./yard-bench-Cv1ni_vO.js"),[]).then(e=>e.default),"../../assets/art/backyard/yard-swing.webp":()=>p(()=>import("./yard-swing-BJGg_b84.js"),[]).then(e=>e.default),"../../assets/art/bathroom/bath-mat.webp":()=>p(()=>import("./bath-mat-CGqMmSpc.js"),[]).then(e=>e.default),"../../assets/art/bathroom/bath-mirror.webp":()=>p(()=>import("./bath-mirror-0G_LD9ek.js"),[]).then(e=>e.default),"../../assets/art/bathroom/bath-stool.webp":()=>p(()=>import("./bath-stool-Cxq0W4Pr.js"),[]).then(e=>e.default),"../../assets/art/bathroom/bath-toilet.webp":()=>p(()=>import("./bath-toilet-D3I7IIUo.js"),[]).then(e=>e.default),"../../assets/art/bathroom/laundry-hamper.webp":()=>p(()=>import("./laundry-hamper-BkR0Wz0-.js"),[]).then(e=>e.default),"../../assets/art/bathroom/rubber-ducky.webp":()=>p(()=>import("./rubber-ducky-B3u_V1zb.js"),[]).then(e=>e.default),"../../assets/art/bathroom/shower-curtain.webp":()=>p(()=>import("./shower-curtain-CfLothKE.js"),[]).then(e=>e.default),"../../assets/art/bathroom/sink-vanity.webp":()=>p(()=>import("./sink-vanity-avyqYHvc.js"),[]).then(e=>e.default),"../../assets/art/bathroom/soaking-tub.webp":()=>p(()=>import("./soaking-tub-C4H_s4uu.js"),[]).then(e=>e.default),"../../assets/art/bathroom/soap-dish.webp":()=>p(()=>import("./soap-dish-Dp5i3rho.js"),[]).then(e=>e.default),"../../assets/art/bathroom/towel-bar.webp":()=>p(()=>import("./towel-bar-B_pk-phm.js"),[]).then(e=>e.default),"../../assets/art/bedroom/bed.webp":()=>p(()=>import("./bed-Cl9DoI6l.js"),[]).then(e=>e.default),"../../assets/art/bedroom/mirror.webp":()=>p(()=>import("./mirror-BmFhe6_i.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~alarm-clock.webp":()=>p(()=>import("./pack~alarm-clock-DsMqTNwb.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~bedtime-snack.webp":()=>p(()=>import("./pack~bedtime-snack-CwkMDndV.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~big-monitor.webp":()=>p(()=>import("./pack~big-monitor-D9xBH6Uo.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~big-wardrobe.webp":()=>p(()=>import("./pack~big-wardrobe-HcZmD6rX.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~book-stack.webp":()=>p(()=>import("./pack~book-stack-BRgispDw.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~bubble-bath.webp":()=>p(()=>import("./pack~bubble-bath-COKGg9Dp.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~bunk-bed.webp":()=>p(()=>import("./pack~bunk-bed-DlPI8ODZ.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~bunny-slippers.webp":()=>p(()=>import("./pack~bunny-slippers-l0Ai2DZM.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~canopy-bed.webp":()=>p(()=>import("./pack~canopy-bed-CnOUh6Bv.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cat-bed.webp":()=>p(()=>import("./pack~cat-bed-jijdjakI.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~caterpillar-plush.webp":()=>p(()=>import("./pack~caterpillar-plush-C0OwOmuR.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cc-canopy-daybed.webp":()=>p(()=>import("./pack~cc-canopy-daybed-DydxR9An.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cc-cloud-beanbag.webp":()=>p(()=>import("./pack~cc-cloud-beanbag-BBONqsoo.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cc-cloud-lamp.webp":()=>p(()=>import("./pack~cc-cloud-lamp-BmZ472wV.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cc-fairy-garland.webp":()=>p(()=>import("./pack~cc-fairy-garland-BHwDj5iz.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cc-heart-bed.webp":()=>p(()=>import("./pack~cc-heart-bed-C77MyR5W.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cc-jewel-box.webp":()=>p(()=>import("./pack~cc-jewel-box-sQHP3Cwa.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cc-reading-nook.webp":()=>p(()=>import("./pack~cc-reading-nook-CsNeycvH.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cc-star-dresser.webp":()=>p(()=>import("./pack~cc-star-dresser-DA2R4QIn.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cc-window-seat.webp":()=>p(()=>import("./pack~cc-window-seat-C48Rguem.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~checker-bed.webp":()=>p(()=>import("./pack~checker-bed-DRGxzSHq.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~clothes-rail.webp":()=>p(()=>import("./pack~clothes-rail-C3j6Nz76.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cloud-rug.webp":()=>p(()=>import("./pack~cloud-rug-DojbAFjK.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cloud-shelf.webp":()=>p(()=>import("./pack~cloud-shelf-AnKv1aGf.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~cork-board.webp":()=>p(()=>import("./pack~cork-board-DfnUAUG4.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~curvy-desk.webp":()=>p(()=>import("./pack~curvy-desk-BYWcXROd.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~daisy-pot.webp":()=>p(()=>import("./pack~daisy-pot-B0c7zAXE.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~desk-mic.webp":()=>p(()=>import("./pack~desk-mic-rqXd4kwj.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~desk.webp":()=>p(()=>import("./pack~desk-CCYyeXW4.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~dino-plush.webp":()=>p(()=>import("./pack~dino-plush-DkHbQcgG.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~doll-house.webp":()=>p(()=>import("./pack~doll-house-YDCKziqJ.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~dresser.webp":()=>p(()=>import("./pack~dresser-C6nwNjAN.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~egg-chair.webp":()=>p(()=>import("./pack~egg-chair-DU7fUuJW.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~floor-fan.webp":()=>p(()=>import("./pack~floor-fan-BLpz7F62.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~frog-plush.webp":()=>p(()=>import("./pack~frog-plush-H14K3f0H.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~game-controller.webp":()=>p(()=>import("./pack~game-controller-D3oYYAQ-.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~gaming-chair.webp":()=>p(()=>import("./pack~gaming-chair-ZBwgVPrD.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~guinea-pig.webp":()=>p(()=>import("./pack~guinea-pig-DPIqea0G.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~hamster-cage.webp":()=>p(()=>import("./pack~hamster-cage-B96Cssh7.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~hamster-pet.webp":()=>p(()=>import("./pack~hamster-pet-Cvf204rb.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~headphones.webp":()=>p(()=>import("./pack~headphones-CQB9V8aN.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~heart-rug.webp":()=>p(()=>import("./pack~heart-rug-Bv8hxzxL.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~keyboard.webp":()=>p(()=>import("./pack~keyboard-DeZ4vIwp.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~lava-lamp.webp":()=>p(()=>import("./pack~lava-lamp-CHXJUd92.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~moon-night-light.webp":()=>p(()=>import("./pack~moon-night-light-BM_Yu-aW.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~nightstand.webp":()=>p(()=>import("./pack~nightstand-Coz5lz4g.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~paper-lantern.webp":()=>p(()=>import("./pack~paper-lantern-KLCCw2t-.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~pastel-wardrobe.webp":()=>p(()=>import("./pack~pastel-wardrobe-BGo5v24q.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~phone-stand.webp":()=>p(()=>import("./pack~phone-stand-DkITkIic.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~piggy-bank.webp":()=>p(()=>import("./pack~piggy-bank-BvruDXQr.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~plant-stand.webp":()=>p(()=>import("./pack~plant-stand-PN6YMQ3-.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~play-tent.webp":()=>p(()=>import("./pack~play-tent-CAn9y4lt.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~star-mobile.webp":()=>p(()=>import("./pack~star-mobile-C65pHL5x.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~toy-chest.webp":()=>p(()=>import("./pack~toy-chest-CCoXCM2Q.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~toy-robot.webp":()=>p(()=>import("./pack~toy-robot-C4w9ruxo.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~toy-train.webp":()=>p(()=>import("./pack~toy-train-CCY6v45R.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~unicorn-plush.webp":()=>p(()=>import("./pack~unicorn-plush-BQM30sq1.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~vlog-camera.webp":()=>p(()=>import("./pack~vlog-camera-fqu7FuU4.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~wardrobe.webp":()=>p(()=>import("./pack~wardrobe-I04Doflm.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~wh-dresser.webp":()=>p(()=>import("./pack~wh-dresser-AB8z2u9d.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~wh-nightstand.webp":()=>p(()=>import("./pack~wh-nightstand-CNei9R8d.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~wood-desk.webp":()=>p(()=>import("./pack~wood-desk-BovaaQew.js"),[]).then(e=>e.default),"../../assets/art/bedroom/pack~wooden-bed.webp":()=>p(()=>import("./pack~wooden-bed-DRuaOxAn.js"),[]).then(e=>e.default),"../../assets/art/bedroom/stars.webp":()=>p(()=>import("./stars-B-_1Uhi4.js"),[]).then(e=>e.default),"../../assets/art/bedroom/story-pillow.webp":()=>p(()=>import("./story-pillow-C53joZXs.js"),[]).then(e=>e.default),"../../assets/art/bedroom/teddy.webp":()=>p(()=>import("./teddy-BfWdCSac.js"),[]).then(e=>e.default),"../../assets/art/bedroom/tub.webp":()=>p(()=>import("./tub-jBZNDbL2.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-bakery-shelf.webp":()=>p(()=>import("./pack~cc-bakery-shelf-DxlB9xOk.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-breakfast-table.webp":()=>p(()=>import("./pack~cc-breakfast-table-D2YPezZT.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-bubble-chair.webp":()=>p(()=>import("./pack~cc-bubble-chair-DKb4WvKy.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-cupcake-stand.webp":()=>p(()=>import("./pack~cc-cupcake-stand-DmYK-4Hu.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-dryer-chair.webp":()=>p(()=>import("./pack~cc-dryer-chair-DmzzPwrg.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-flower-kettle.webp":()=>p(()=>import("./pack~cc-flower-kettle-DnNFg1vb.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-light-vanity.webp":()=>p(()=>import("./pack~cc-light-vanity-C4kTfQ4w.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-macaron-jar.webp":()=>p(()=>import("./pack~cc-macaron-jar-C4jd-6MZ.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-mani-chair.webp":()=>p(()=>import("./pack~cc-mani-chair-B1M7wSax.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-mint-fridge.webp":()=>p(()=>import("./pack~cc-mint-fridge-CYM93gwH.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-pastel-range.webp":()=>p(()=>import("./pack~cc-pastel-range-BaKvL1x2.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-perfume-tray.webp":()=>p(()=>import("./pack~cc-perfume-tray-C9m1uuTm.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-ribbon-mirror.webp":()=>p(()=>import("./pack~cc-ribbon-mirror-CP3Id1P-.js"),[]).then(e=>e.default),"../../assets/art/cottage/pack~cc-teapot-set.webp":()=>p(()=>import("./pack~cc-teapot-set-Sh3-x8eW.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~arched-shelf.webp":()=>p(()=>import("./pack~arched-shelf-ZP2zbvbL.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~blob-rug.webp":()=>p(()=>import("./pack~blob-rug-Du4wSYaf.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~bubbly-plant.webp":()=>p(()=>import("./pack~bubbly-plant-DOKimOCX.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~bud-vase.webp":()=>p(()=>import("./pack~bud-vase-DRTVK3rW.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~comb-brush.webp":()=>p(()=>import("./pack~comb-brush-CpdahK7E.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~cream-jars.webp":()=>p(()=>import("./pack~cream-jars-DoeDfhN_.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~drop-lamp.webp":()=>p(()=>import("./pack~drop-lamp-B0mzhGoX.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~droplet-buddy.webp":()=>p(()=>import("./pack~droplet-buddy-OBcFFQmI.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~fancy-sofa.webp":()=>p(()=>import("./pack~fancy-sofa-DSJSLwz5.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~flower-cart.webp":()=>p(()=>import("./pack~flower-cart-B48k2LJX.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~foot-spa.webp":()=>p(()=>import("./pack~foot-spa-5A9PVZa7.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~globe-pendants.webp":()=>p(()=>import("./pack~globe-pendants-DXxO-0g2.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~glow-mirror.webp":()=>p(()=>import("./pack~glow-mirror-trAPPG0M.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~gold-floor-mirror.webp":()=>p(()=>import("./pack~gold-floor-mirror-Bo5QJcuJ.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~hair-dryer.webp":()=>p(()=>import("./pack~hair-dryer-DBGDeUp2.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~heart-plant.webp":()=>p(()=>import("./pack~heart-plant-CdQWzJHX.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~heart-pouf.webp":()=>p(()=>import("./pack~heart-pouf-C0i-NFoI.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~lilac-curtain.webp":()=>p(()=>import("./pack~lilac-curtain-ByvXUGIT.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~lotion-trio.webp":()=>p(()=>import("./pack~lotion-trio-BIg_qrq8.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~mani-lamp.webp":()=>p(()=>import("./pack~mani-lamp-Dv5eyP_r.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~nail-table.webp":()=>p(()=>import("./pack~nail-table-Ca5Z7Wb-.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~pebble-rug.webp":()=>p(()=>import("./pack~pebble-rug-DcjYEmIt.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~perfume-bottle.webp":()=>p(()=>import("./pack~perfume-bottle-DxCufYl9.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~pink-fountain.webp":()=>p(()=>import("./pack~pink-fountain-CFCu_fWX.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~pink-vanity.webp":()=>p(()=>import("./pack~pink-vanity-BaqHZ_Qs.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~polish-bottle.webp":()=>p(()=>import("./pack~polish-bottle-B2ILiK2Y.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~polish-rack.webp":()=>p(()=>import("./pack~polish-rack-Ba4IBkd5.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~reception-desk.webp":()=>p(()=>import("./pack~reception-desk-ChKYb2Ag.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~salon-chair.webp":()=>p(()=>import("./pack~salon-chair-DX6P6E4d.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~scent-candle.webp":()=>p(()=>import("./pack~scent-candle-BZ7OX3YS.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~spray-bottle.webp":()=>p(()=>import("./pack~spray-bottle-Df4-NEdU.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~star-wall-sign.webp":()=>p(()=>import("./pack~star-wall-sign-10ikD7wM.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~swivel-stool.webp":()=>p(()=>import("./pack~swivel-stool-DSUqmRKW.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~tiered-tray.webp":()=>p(()=>import("./pack~tiered-tray-2DKLkfK_.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~towel-cart.webp":()=>p(()=>import("./pack~towel-cart-ZvOFIu7o.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~towel-stack.webp":()=>p(()=>import("./pack~towel-stack-EDHTj1IJ.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~vine-planter.webp":()=>p(()=>import("./pack~vine-planter-CBs6XXFi.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~waiting-bench.webp":()=>p(()=>import("./pack~waiting-bench-C-tKIfsJ.js"),[]).then(e=>e.default),"../../assets/art/glossy/pack~wash-chair.webp":()=>p(()=>import("./pack~wash-chair-eJoH6ils.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-candy-bowl.webp":()=>p(()=>import("./pack~hw-candy-bowl-z7nlp1GY.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-cat-statue.webp":()=>p(()=>import("./pack~hw-cat-statue-BDFCmmG-.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-cauldron.webp":()=>p(()=>import("./pack~hw-cauldron-Bw8zZxns.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-ghost-sheet.webp":()=>p(()=>import("./pack~hw-ghost-sheet-uEC5s3ZV.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-hay-bale.webp":()=>p(()=>import("./pack~hw-hay-bale-rPzEkMiW.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-heart-pumpkin.webp":()=>p(()=>import("./pack~hw-heart-pumpkin-D7K9zgfF.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-leaf-garland.webp":()=>p(()=>import("./pack~hw-leaf-garland-DY2NNYlc.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-moon-cling.webp":()=>p(()=>import("./pack~hw-moon-cling-K8zIYhfb.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-moon-lantern.webp":()=>p(()=>import("./pack~hw-moon-lantern-C3hMi0Ts.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-star-pumpkin.webp":()=>p(()=>import("./pack~hw-star-pumpkin-CwkPeGsR.js"),[]).then(e=>e.default),"../../assets/art/halloween/pack~hw-witch-hat.webp":()=>p(()=>import("./pack~hw-witch-hat-YRGsDi94.js"),[]).then(e=>e.default),"../../assets/art/kitchen/apple.webp":()=>p(()=>import("./apple-BDa0Ipjl.js"),[]).then(e=>e.default),"../../assets/art/kitchen/berry-basket.webp":()=>p(()=>import("./berry-basket-z1Rm1ypn.js"),[]).then(e=>e.default),"../../assets/art/kitchen/cake.webp":()=>p(()=>import("./cake-CDrRxmjT.js"),[]).then(e=>e.default),"../../assets/art/kitchen/donut.webp":()=>p(()=>import("./donut-DBMhrMrO.js"),[]).then(e=>e.default),"../../assets/art/kitchen/fridge.webp":()=>p(()=>import("./fridge-DC5W3m5V.js"),[]).then(e=>e.default),"../../assets/art/kitchen/juice.webp":()=>p(()=>import("./juice-BHz3g6Oh.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~bananas.webp":()=>p(()=>import("./pack~bananas-CGvoV_mG.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~bar-stool.webp":()=>p(()=>import("./pack~bar-stool-kZw0EBoe.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~bread-loaf.webp":()=>p(()=>import("./pack~bread-loaf-C2hAdBjQ.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~chick.webp":()=>p(()=>import("./pack~chick-DFs7qQ4S.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~china-hutch.webp":()=>p(()=>import("./pack~china-hutch-BrAJJu-B.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~cocoa-mug.webp":()=>p(()=>import("./pack~cocoa-mug-C6QGwvvz.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~cookie-jar.webp":()=>p(()=>import("./pack~cookie-jar-CFA4F-rC.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~cooking-pot.webp":()=>p(()=>import("./pack~cooking-pot-CqkD438y.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~cupcake.webp":()=>p(()=>import("./pack~cupcake-CaukIYeh.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~dish-rack.webp":()=>p(()=>import("./pack~dish-rack-fSH4Nxjb.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~fruit-bowl.webp":()=>p(()=>import("./pack~fruit-bowl-BHMKWhLB.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~frying-pan.webp":()=>p(()=>import("./pack~frying-pan-CpIkYvtj.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~happy-fridge.webp":()=>p(()=>import("./pack~happy-fridge-C0JgsuQs.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~herb-box.webp":()=>p(()=>import("./pack~herb-box-BPkYhHVn.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~high-chair.webp":()=>p(()=>import("./pack~high-chair-CwJcZkT4.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~ice-cream.webp":()=>p(()=>import("./pack~ice-cream-Bvngp9VY.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~kettle.webp":()=>p(()=>import("./pack~kettle-BbInY_9a.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~kitchen-counter.webp":()=>p(()=>import("./pack~kitchen-counter-JZQyi4vS.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~kitchen-sink.webp":()=>p(()=>import("./pack~kitchen-sink-DNNgCqX_.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~lemon-tree.webp":()=>p(()=>import("./pack~lemon-tree-DB7EFLYH.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~microwave.webp":()=>p(()=>import("./pack~microwave-CEveiPpI.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~milk-bottle.webp":()=>p(()=>import("./pack~milk-bottle-CUQviIWU.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~pancakes.webp":()=>p(()=>import("./pack~pancakes-B3g8r9_b.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~pantry-shelf.webp":()=>p(()=>import("./pack~pantry-shelf-CBvTqzJO.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~pendant-lamp.webp":()=>p(()=>import("./pack~pendant-lamp-863t-y_9.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~pet-bowl.webp":()=>p(()=>import("./pack~pet-bowl-BVx7MJ3n.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~rice-cooker.webp":()=>p(()=>import("./pack~rice-cooker-CR0R_fMt.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~runner-rug.webp":()=>p(()=>import("./pack~runner-rug-khpV9koB.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~spice-rack.webp":()=>p(()=>import("./pack~spice-rack-Bb2fECLl.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~stand-mixer.webp":()=>p(()=>import("./pack~stand-mixer-Cc12hcA3.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~teapot.webp":()=>p(()=>import("./pack~teapot-DbGmGSk-.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~toaster.webp":()=>p(()=>import("./pack~toaster-C7Q5keZK.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~utensil-rail.webp":()=>p(()=>import("./pack~utensil-rail-5WZRpD_3.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pack~watermelon-slice.webp":()=>p(()=>import("./pack~watermelon-slice-C52sVm4c.js"),[]).then(e=>e.default),"../../assets/art/kitchen/pizza.webp":()=>p(()=>import("./pizza-D-Cud-mH.js"),[]).then(e=>e.default),"../../assets/art/kitchen/stove.webp":()=>p(()=>import("./stove-D_-V6Kzg.js"),[]).then(e=>e.default),"../../assets/art/living/_pop~cada-mouse.webp":()=>p(()=>Promise.resolve().then(()=>U6),void 0).then(e=>e.default),"../../assets/art/living/_pop~quinn-pup.webp":()=>p(()=>Promise.resolve().then(()=>Q6),void 0).then(e=>e.default),"../../assets/art/living/_pop~sloane-snail.webp":()=>p(()=>Promise.resolve().then(()=>N6),void 0).then(e=>e.default),"../../assets/art/living/bunny.webp":()=>p(()=>import("./bunny-CObFAG48.js"),[]).then(e=>e.default),"../../assets/art/living/cactus.webp":()=>p(()=>import("./cactus-ZhSDibna.js"),[]).then(e=>e.default),"../../assets/art/living/cat-tower.webp":()=>p(()=>import("./cat-tower-D8zuZTAN.js"),[]).then(e=>e.default),"../../assets/art/living/cat.webp":()=>p(()=>import("./cat-D3BztbTL.js"),[]).then(e=>e.default),"../../assets/art/living/dog.webp":()=>p(()=>import("./dog-CaRYped2.js"),[]).then(e=>e.default),"../../assets/art/living/egg~cada-mouse.webp":()=>p(()=>import("./egg~cada-mouse-qwyybszI.js"),[]).then(e=>e.default),"../../assets/art/living/egg~chloe-starlamp.webp":()=>p(()=>import("./egg~chloe-starlamp-CdRast8x.js"),[]).then(e=>e.default),"../../assets/art/living/egg~quinn-pup.webp":()=>p(()=>import("./egg~quinn-pup-CJe2EZ7X.js"),[]).then(e=>e.default),"../../assets/art/living/egg~reagan-frame.webp":()=>p(()=>import("./egg~reagan-frame-ldfvmD0a.js"),[]).then(e=>e.default),"../../assets/art/living/egg~sloane-snail.webp":()=>p(()=>import("./egg~sloane-snail-r5qvwW98.js"),[]).then(e=>e.default),"../../assets/art/living/fish.webp":()=>p(()=>import("./fish-maRwHAJ7.js"),[]).then(e=>e.default),"../../assets/art/living/floor-cushion.webp":()=>p(()=>import("./floor-cushion-xmeTGRs4.js"),[]).then(e=>e.default),"../../assets/art/living/flowers.webp":()=>p(()=>import("./flowers-CRQe1ixJ.js"),[]).then(e=>e.default),"../../assets/art/living/kennel.webp":()=>p(()=>import("./kennel-5tTNQe8j.js"),[]).then(e=>e.default),"../../assets/art/living/pack~acorn-friend.webp":()=>p(()=>import("./pack~acorn-friend-DRuBUVCM.js"),[]).then(e=>e.default),"../../assets/art/living/pack~aquarium.webp":()=>p(()=>import("./pack~aquarium-YU79BMEH.js"),[]).then(e=>e.default),"../../assets/art/living/pack~arc-floor-lamp.webp":()=>p(()=>import("./pack~arc-floor-lamp-DXBWn_jm.js"),[]).then(e=>e.default),"../../assets/art/living/pack~bean-bag.webp":()=>p(()=>Promise.resolve().then(()=>hT),void 0).then(e=>e.default),"../../assets/art/living/pack~bird-cage.webp":()=>p(()=>import("./pack~bird-cage-BG5Oo83y.js"),[]).then(e=>e.default),"../../assets/art/living/pack~blanket-basket.webp":()=>p(()=>import("./pack~blanket-basket-D9HUE-PH.js"),[]).then(e=>e.default),"../../assets/art/living/pack~box-stack.webp":()=>p(()=>import("./pack~box-stack-DlrNN9pK.js"),[]).then(e=>e.default),"../../assets/art/living/pack~brick-fireplace.webp":()=>p(()=>import("./pack~brick-fireplace-WBAkEMcM.js"),[]).then(e=>e.default),"../../assets/art/living/pack~building-blocks.webp":()=>p(()=>import("./pack~building-blocks-B9tOTAc-.js"),[]).then(e=>e.default),"../../assets/art/living/pack~bulletin-board.webp":()=>p(()=>import("./pack~bulletin-board-BanI9ESo.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cactus-buddy.webp":()=>p(()=>import("./pack~cactus-buddy-XIo1SKh4.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-cottage-aquarium.webp":()=>p(()=>import("./pack~cc-cottage-aquarium-BEaUEbqv.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-fairy-shelf.webp":()=>p(()=>import("./pack~cc-fairy-shelf-Dm4QJ5ID.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-flower-lamp.webp":()=>p(()=>import("./pack~cc-flower-lamp-69A_4yj-.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-heart-clock.webp":()=>p(()=>import("./pack~cc-heart-clock-BG6oca1G.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-heart-pouf.webp":()=>p(()=>import("./pack~cc-heart-pouf-ryX-n2Mr.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-heart-rug.webp":()=>p(()=>import("./pack~cc-heart-rug-Cv9FadVw.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-macrame-swing.webp":()=>p(()=>import("./pack~cc-macrame-swing-CaIFr-gR.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-mushroom-stool.webp":()=>p(()=>import("./pack~cc-mushroom-stool-D7K_Q0GF.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-petal-table.webp":()=>p(()=>import("./pack~cc-petal-table-C9vJSQzw.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-plant-wall.webp":()=>p(()=>import("./pack~cc-plant-wall-DF5W5IvZ.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-record-player.webp":()=>p(()=>import("./pack~cc-record-player-PdVEHYb8.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-scallop-curtains.webp":()=>p(()=>import("./pack~cc-scallop-curtains-Vt3j-c2C.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cc-scallop-loveseat.webp":()=>p(()=>import("./pack~cc-scallop-loveseat-D_1065-V.js"),[]).then(e=>e.default),"../../assets/art/living/pack~checker-rug.webp":()=>p(()=>import("./pack~checker-rug-Wy0CMZSF.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cloud-sofa.webp":()=>p(()=>import("./pack~cloud-sofa-DpVszcfk.js"),[]).then(e=>e.default),"../../assets/art/living/pack~coffee-table.webp":()=>p(()=>import("./pack~coffee-table-K_hB0tW1.js"),[]).then(e=>e.default),"../../assets/art/living/pack~comfy-armchair.webp":()=>p(()=>import("./pack~comfy-armchair-DnTSpyVq.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cream-sofa.webp":()=>p(()=>import("./pack~cream-sofa-uxsQUYph.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cubby-shelf.webp":()=>p(()=>import("./pack~cubby-shelf-B9YB2weQ.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cube-shelf.webp":()=>p(()=>import("./pack~cube-shelf-Do0yoJlP.js"),[]).then(e=>e.default),"../../assets/art/living/pack~cute-speaker.webp":()=>p(()=>import("./pack~cute-speaker-CENJbaPd.js"),[]).then(e=>e.default),"../../assets/art/living/pack~daisy-rug.webp":()=>p(()=>import("./pack~daisy-rug-CDZ68mcS.js"),[]).then(e=>e.default),"../../assets/art/living/pack~desk-lamp.webp":()=>p(()=>import("./pack~desk-lamp-luSxwyT9.js"),[]).then(e=>e.default),"../../assets/art/living/pack~fiddle-leaf-fig.webp":()=>p(()=>import("./pack~fiddle-leaf-fig-COblJUVe.js"),[]).then(e=>e.default),"../../assets/art/living/pack~fireplace.webp":()=>p(()=>import("./pack~fireplace-BvqJ4MHf.js"),[]).then(e=>e.default),"../../assets/art/living/pack~flower-lamp.webp":()=>p(()=>import("./pack~flower-lamp-CJJ-dlUk.js"),[]).then(e=>e.default),"../../assets/art/living/pack~glass-cabinet.webp":()=>p(()=>import("./pack~glass-cabinet-SVsj9HQm.js"),[]).then(e=>e.default),"../../assets/art/living/pack~globe.webp":()=>p(()=>import("./pack~globe-Dzwb85OX.js"),[]).then(e=>e.default),"../../assets/art/living/pack~hanging-lantern.webp":()=>p(()=>import("./pack~hanging-lantern-ja5xkGId.js"),[]).then(e=>e.default),"../../assets/art/living/pack~hanging-planter.webp":()=>p(()=>import("./pack~hanging-planter-1gi5Hm9x.js"),[]).then(e=>e.default),"../../assets/art/living/pack~heart-light.webp":()=>p(()=>import("./pack~heart-light-DC4iBLQP.js"),[]).then(e=>e.default),"../../assets/art/living/pack~knit-cushion.webp":()=>p(()=>import("./pack~knit-cushion-Cc4lRuF-.js"),[]).then(e=>e.default),"../../assets/art/living/pack~ladder-shelf.webp":()=>p(()=>import("./pack~ladder-shelf-CaRkqiRJ.js"),[]).then(e=>e.default),"../../assets/art/living/pack~landscape-art.webp":()=>p(()=>import("./pack~landscape-art-BKlaJPEw.js"),[]).then(e=>e.default),"../../assets/art/living/pack~lattice-bench.webp":()=>p(()=>import("./pack~lattice-bench-B9WpfEX6.js"),[]).then(e=>e.default),"../../assets/art/living/pack~leaf-wreath.webp":()=>p(()=>import("./pack~leaf-wreath-uVfnSIfS.js"),[]).then(e=>e.default),"../../assets/art/living/pack~monstera-plant.webp":()=>p(()=>import("./pack~monstera-plant-B_coetMK.js"),[]).then(e=>e.default),"../../assets/art/living/pack~moving-box.webp":()=>p(()=>import("./pack~moving-box-DHeeeIdL.js"),[]).then(e=>e.default),"../../assets/art/living/pack~piano.webp":()=>p(()=>import("./pack~piano-Yyj5R1RA.js"),[]).then(e=>e.default),"../../assets/art/living/pack~popcorn.webp":()=>p(()=>import("./pack~popcorn-BuLbtFAV.js"),[]).then(e=>e.default),"../../assets/art/living/pack~pothos-plant.webp":()=>p(()=>import("./pack~pothos-plant-DzlDgqg0.js"),[]).then(e=>e.default),"../../assets/art/living/pack~pouf.webp":()=>p(()=>import("./pack~pouf-BTaH4suE.js"),[]).then(e=>e.default),"../../assets/art/living/pack~puffy-stool.webp":()=>p(()=>import("./pack~puffy-stool-B-6LB9NQ.js"),[]).then(e=>e.default),"../../assets/art/living/pack~rainbow-rug.webp":()=>p(()=>import("./pack~rainbow-rug-EDbn-dZ1.js"),[]).then(e=>e.default),"../../assets/art/living/pack~rainbow-wall-art.webp":()=>p(()=>import("./pack~rainbow-wall-art-BK2LQVaU.js"),[]).then(e=>e.default),"../../assets/art/living/pack~retro-radio.webp":()=>p(()=>import("./pack~retro-radio-WYNMXhqc.js"),[]).then(e=>e.default),"../../assets/art/living/pack~ring-light.webp":()=>p(()=>import("./pack~ring-light-B6vjhEQO.js"),[]).then(e=>e.default),"../../assets/art/living/pack~rocking-chair.webp":()=>p(()=>import("./pack~rocking-chair-CQ0WHDK5.js"),[]).then(e=>e.default),"../../assets/art/living/pack~rocking-horse.webp":()=>p(()=>import("./pack~rocking-horse-C6dNjXKJ.js"),[]).then(e=>e.default),"../../assets/art/living/pack~round-rug.webp":()=>p(()=>import("./pack~round-rug-BZ0FhUPv.js"),[]).then(e=>e.default),"../../assets/art/living/pack~side-table-round.webp":()=>p(()=>import("./pack~side-table-round-DoF65A6c.js"),[]).then(e=>e.default),"../../assets/art/living/pack~snake-plant.webp":()=>p(()=>import("./pack~snake-plant-BmYEkWGH.js"),[]).then(e=>e.default),"../../assets/art/living/pack~sprout-pot.webp":()=>p(()=>import("./pack~sprout-pot-DiXUsL4M.js"),[]).then(e=>e.default),"../../assets/art/living/pack~star-lamp.webp":()=>p(()=>import("./pack~star-lamp-6-4l-lps.js"),[]).then(e=>e.default),"../../assets/art/living/pack~sticker-board.webp":()=>p(()=>import("./pack~sticker-board-Crwbck5M.js"),[]).then(e=>e.default),"../../assets/art/living/pack~string-lights.webp":()=>p(()=>import("./pack~string-lights-Cas7h1DK.js"),[]).then(e=>e.default),"../../assets/art/living/pack~stripe-runner.webp":()=>p(()=>import("./pack~stripe-runner-CuXUhFNW.js"),[]).then(e=>e.default),"../../assets/art/living/pack~succulent-trio.webp":()=>p(()=>import("./pack~succulent-trio-Do8O7eY8.js"),[]).then(e=>e.default),"../../assets/art/living/pack~sunny-art.webp":()=>p(()=>import("./pack~sunny-art-h82-3Sd5.js"),[]).then(e=>e.default),"../../assets/art/living/pack~sv-bean-bag.webp":()=>p(()=>Promise.resolve().then(()=>uT),void 0).then(e=>e.default),"../../assets/art/living/pack~sv-cloud-rug.webp":()=>p(()=>import("./pack~sv-cloud-rug-DmAgh1BY.js"),[]).then(e=>e.default),"../../assets/art/living/pack~sv-wall-shelf.webp":()=>p(()=>import("./pack~sv-wall-shelf-CcIezwct.js"),[]).then(e=>e.default),"../../assets/art/living/pack~tassel-rug.webp":()=>p(()=>import("./pack~tassel-rug-DZANcJOt.js"),[]).then(e=>e.default),"../../assets/art/living/pack~throw-pillow.webp":()=>p(()=>import("./pack~throw-pillow-CO9pMMz-.js"),[]).then(e=>e.default),"../../assets/art/living/pack~toy-car.webp":()=>p(()=>import("./pack~toy-car-VuveyeLU.js"),[]).then(e=>e.default),"../../assets/art/living/pack~trailing-plant.webp":()=>p(()=>import("./pack~trailing-plant-ejZgP7bb.js"),[]).then(e=>e.default),"../../assets/art/living/pack~tulip-vase.webp":()=>p(()=>import("./pack~tulip-vase-CcpvFlG9.js"),[]).then(e=>e.default),"../../assets/art/living/pack~turtle.webp":()=>p(()=>import("./pack~turtle-Bn1sANuv.js"),[]).then(e=>e.default),"../../assets/art/living/pack~tv-stand.webp":()=>p(()=>import("./pack~tv-stand-CnWFCgTD.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wall-clock.webp":()=>p(()=>import("./pack~wall-clock-BhhKLuq0.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wall-shelf.webp":()=>p(()=>import("./pack~wall-shelf-1JASyKwJ.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wavy-floor-lamp.webp":()=>p(()=>import("./pack~wavy-floor-lamp-B53r_e3m.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wh-arc-floor-lamp.webp":()=>p(()=>import("./pack~wh-arc-floor-lamp-BXaC16sM.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wh-book-stack.webp":()=>p(()=>import("./pack~wh-book-stack-t51h0scM.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wh-fiddle-leaf-fig.webp":()=>p(()=>import("./pack~wh-fiddle-leaf-fig-BIG8VejE.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wh-pendant-lamp.webp":()=>p(()=>import("./pack~wh-pendant-lamp-E0Vxk-T2.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wh-snake-plant.webp":()=>p(()=>import("./pack~wh-snake-plant-BhAMe7Q2.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wh-string-lights.webp":()=>p(()=>import("./pack~wh-string-lights-DQyga6dY.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wood-armchair.webp":()=>p(()=>import("./pack~wood-armchair-FBkbAvXv.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wood-bookshelf.webp":()=>p(()=>import("./pack~wood-bookshelf-DPZ9BD1s.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wood-coffee-table.webp":()=>p(()=>import("./pack~wood-coffee-table-wKKy_41i.js"),[]).then(e=>e.default),"../../assets/art/living/pack~wood-stool.webp":()=>p(()=>import("./pack~wood-stool-Bp9UA7Rn.js"),[]).then(e=>e.default),"../../assets/art/living/ranch-bouquet.webp":()=>p(()=>import("./ranch-bouquet-Ds6Pxbb7.js"),[]).then(e=>e.default),"../../assets/art/living/ranch-carrot.webp":()=>p(()=>import("./ranch-carrot-DEktCamx.js"),[]).then(e=>e.default),"../../assets/art/living/ranch-egg.webp":()=>p(()=>import("./ranch-egg-DANU-mnz.js"),[]).then(e=>e.default),"../../assets/art/living/tree.webp":()=>p(()=>import("./tree-BEoke6pN.js"),[]).then(e=>e.default),"../../assets/art/nursery/baby-bottle.webp":()=>p(()=>import("./baby-bottle-eH02ZpRF.js"),[]).then(e=>e.default),"../../assets/art/nursery/baby-shelf.webp":()=>p(()=>import("./baby-shelf-BnBA4LnN.js"),[]).then(e=>e.default),"../../assets/art/nursery/baby.webp":()=>p(()=>import("./baby-G3Mhmbzp.js"),[]).then(e=>e.default),"../../assets/art/nursery/bassinet.webp":()=>p(()=>import("./bassinet-Dcb727Ie.js"),[]).then(e=>e.default),"../../assets/art/nursery/blocks.webp":()=>p(()=>import("./blocks-C_dNzrHE.js"),[]).then(e=>e.default),"../../assets/art/nursery/bunny-plush.webp":()=>p(()=>import("./bunny-plush-CReNy0hM.js"),[]).then(e=>e.default),"../../assets/art/nursery/changing-table.webp":()=>p(()=>import("./changing-table-8B47rw6t.js"),[]).then(e=>e.default),"../../assets/art/nursery/cloud-rug.webp":()=>p(()=>import("./cloud-rug-CnOFLK5B.js"),[]).then(e=>e.default),"../../assets/art/nursery/crib-mobile.webp":()=>p(()=>import("./crib-mobile-C5s-3ue5.js"),[]).then(e=>e.default),"../../assets/art/nursery/crib.webp":()=>p(()=>import("./crib-CGm5_7n1.js"),[]).then(e=>e.default),"../../assets/art/nursery/doll-cocoa.webp":()=>p(()=>import("./doll-cocoa-BpjP2qgw.js"),[]).then(e=>e.default),"../../assets/art/nursery/doll-honey.webp":()=>p(()=>import("./doll-honey-DFaB2lOw.js"),[]).then(e=>e.default),"../../assets/art/nursery/doll-rose.webp":()=>p(()=>import("./doll-rose-BRjLLFSK.js"),[]).then(e=>e.default),"../../assets/art/nursery/moon-art.webp":()=>p(()=>import("./moon-art-D58c34zl.js"),[]).then(e=>e.default),"../../assets/art/nursery/music-box.webp":()=>p(()=>import("./music-box-BFejHRIi.js"),[]).then(e=>e.default),"../../assets/art/nursery/night-light.webp":()=>p(()=>import("./night-light-CE5H5B5n.js"),[]).then(e=>e.default),"../../assets/art/nursery/nursery-curtains.webp":()=>p(()=>import("./nursery-curtains-B23Kt1ZB.js"),[]).then(e=>e.default),"../../assets/art/nursery/nursery-dresser.webp":()=>p(()=>import("./nursery-dresser-C2NMk5Ie.js"),[]).then(e=>e.default),"../../assets/art/nursery/nursery-lamp.webp":()=>p(()=>import("./nursery-lamp-kB1hvqKc.js"),[]).then(e=>e.default),"../../assets/art/nursery/play-mat.webp":()=>p(()=>import("./play-mat-BiJMY-uv.js"),[]).then(e=>e.default),"../../assets/art/nursery/rattle.webp":()=>p(()=>import("./rattle-D2HX4sEW.js"),[]).then(e=>e.default),"../../assets/art/nursery/rocker.webp":()=>p(()=>import("./rocker-BI-azLzU.js"),[]).then(e=>e.default),"../../assets/art/nursery/rocking-horse.webp":()=>p(()=>import("./rocking-horse-DqsQLxfe.js"),[]).then(e=>e.default),"../../assets/art/nursery/stacking-rings.webp":()=>p(()=>import("./stacking-rings-CDdBQ47A.js"),[]).then(e=>e.default),"../../assets/art/nursery/toy-bin.webp":()=>p(()=>import("./toy-bin-alXY-1yk.js"),[]).then(e=>e.default),"../../assets/art/pets/cat-calico-nap.webp":()=>p(()=>Promise.resolve().then(()=>JM),void 0).then(e=>e.default),"../../assets/art/pets/cat-calico-sit.webp":()=>p(()=>Promise.resolve().then(()=>eL),void 0).then(e=>e.default),"../../assets/art/pets/cat-calico-stand.webp":()=>p(()=>Promise.resolve().then(()=>tL),void 0).then(e=>e.default),"../../assets/art/pets/cat-smokey-nap.webp":()=>p(()=>Promise.resolve().then(()=>nL),void 0).then(e=>e.default),"../../assets/art/pets/cat-smokey-sit.webp":()=>p(()=>Promise.resolve().then(()=>sL),void 0).then(e=>e.default),"../../assets/art/pets/cat-smokey-stand.webp":()=>p(()=>Promise.resolve().then(()=>oL),void 0).then(e=>e.default),"../../assets/art/pets/cat-tabby-nap.webp":()=>p(()=>Promise.resolve().then(()=>iL),void 0).then(e=>e.default),"../../assets/art/pets/cat-tabby-sit.webp":()=>p(()=>Promise.resolve().then(()=>rL),void 0).then(e=>e.default),"../../assets/art/pets/cat-tabby-stand.webp":()=>p(()=>Promise.resolve().then(()=>aL),void 0).then(e=>e.default),"../../assets/art/pets/cat-tuxedo-nap.webp":()=>p(()=>Promise.resolve().then(()=>lL),void 0).then(e=>e.default),"../../assets/art/pets/cat-tuxedo-sit.webp":()=>p(()=>Promise.resolve().then(()=>cL),void 0).then(e=>e.default),"../../assets/art/pets/cat-tuxedo-stand.webp":()=>p(()=>Promise.resolve().then(()=>dL),void 0).then(e=>e.default),"../../assets/art/pets/dog-dachshund-sit.webp":()=>p(()=>Promise.resolve().then(()=>fL),void 0).then(e=>e.default),"../../assets/art/pets/dog-dachshund-sleep.webp":()=>p(()=>Promise.resolve().then(()=>pL),void 0).then(e=>e.default),"../../assets/art/pets/dog-dachshund-stand.webp":()=>p(()=>Promise.resolve().then(()=>hL),void 0).then(e=>e.default),"../../assets/art/pets/dog-golden-sit.webp":()=>p(()=>Promise.resolve().then(()=>uL),void 0).then(e=>e.default),"../../assets/art/pets/dog-golden-sleep.webp":()=>p(()=>Promise.resolve().then(()=>gL),void 0).then(e=>e.default),"../../assets/art/pets/dog-golden-stand.webp":()=>p(()=>Promise.resolve().then(()=>mL),void 0).then(e=>e.default),"../../assets/art/pets/dog-poodle-sit.webp":()=>p(()=>Promise.resolve().then(()=>yL),void 0).then(e=>e.default),"../../assets/art/pets/dog-poodle-sleep.webp":()=>p(()=>Promise.resolve().then(()=>wL),void 0).then(e=>e.default),"../../assets/art/pets/dog-poodle-stand.webp":()=>p(()=>Promise.resolve().then(()=>bL),void 0).then(e=>e.default),"../../assets/art/pets/dog-pup-sit.webp":()=>p(()=>Promise.resolve().then(()=>vL),void 0).then(e=>e.default),"../../assets/art/pets/dog-pup-sleep.webp":()=>p(()=>Promise.resolve().then(()=>kL),void 0).then(e=>e.default),"../../assets/art/pets/dog-pup-stand.webp":()=>p(()=>Promise.resolve().then(()=>_L),void 0).then(e=>e.default),"../../assets/art/pets/dog-spotty-sit.webp":()=>p(()=>Promise.resolve().then(()=>$L),void 0).then(e=>e.default),"../../assets/art/pets/dog-spotty-sleep.webp":()=>p(()=>Promise.resolve().then(()=>xL),void 0).then(e=>e.default),"../../assets/art/pets/dog-spotty-stand.webp":()=>p(()=>Promise.resolve().then(()=>ML),void 0).then(e=>e.default),"../../assets/art/ranch/animal-bunny.webp":()=>p(()=>Promise.resolve().then(()=>LL),void 0).then(e=>e.default),"../../assets/art/ranch/animal-cow.webp":()=>p(()=>Promise.resolve().then(()=>EL),void 0).then(e=>e.default),"../../assets/art/ranch/animal-goat.webp":()=>p(()=>Promise.resolve().then(()=>SL),void 0).then(e=>e.default),"../../assets/art/ranch/animal-piglet.webp":()=>p(()=>Promise.resolve().then(()=>TL),void 0).then(e=>e.default),"../../assets/art/ranch/animal-sheep.webp":()=>p(()=>Promise.resolve().then(()=>AL),void 0).then(e=>e.default),"../../assets/art/ranch/apple-tree.webp":()=>p(()=>Promise.resolve().then(()=>PL),void 0).then(e=>e.default),"../../assets/art/ranch/basket.webp":()=>p(()=>Promise.resolve().then(()=>RL),void 0).then(e=>e.default),"../../assets/art/ranch/hen-house.webp":()=>p(()=>Promise.resolve().then(()=>CL),void 0).then(e=>e.default),"../../assets/art/ranch/horse-chestnut-bare.webp":()=>p(()=>Promise.resolve().then(()=>IL),void 0).then(e=>e.default),"../../assets/art/ranch/horse-chestnut-saddle.webp":()=>p(()=>Promise.resolve().then(()=>BL),void 0).then(e=>e.default),"../../assets/art/ranch/horse-midnight-bare.webp":()=>p(()=>Promise.resolve().then(()=>OL),void 0).then(e=>e.default),"../../assets/art/ranch/horse-midnight-saddle.webp":()=>p(()=>Promise.resolve().then(()=>DL),void 0).then(e=>e.default),"../../assets/art/ranch/horse-rainbow-bare.webp":()=>p(()=>Promise.resolve().then(()=>zL),void 0).then(e=>e.default),"../../assets/art/ranch/horse-rainbow-saddle.webp":()=>p(()=>Promise.resolve().then(()=>HL),void 0).then(e=>e.default),"../../assets/art/ranch/horse-snowy-bare.webp":()=>p(()=>Promise.resolve().then(()=>WL),void 0).then(e=>e.default),"../../assets/art/ranch/horse-snowy-saddle.webp":()=>p(()=>Promise.resolve().then(()=>VL),void 0).then(e=>e.default),"../../assets/art/ranch/horse-sunny-bare.webp":()=>p(()=>Promise.resolve().then(()=>UL),void 0).then(e=>e.default),"../../assets/art/ranch/horse-sunny-saddle.webp":()=>p(()=>Promise.resolve().then(()=>QL),void 0).then(e=>e.default),"../../assets/art/ranch/tractor.webp":()=>p(()=>Promise.resolve().then(()=>NL),void 0).then(e=>e.default),"../../assets/art/salon/hairdryer.webp":()=>p(()=>import("./hairdryer-T-lQmTcl.js"),[]).then(e=>e.default),"../../assets/art/salon/perfume.webp":()=>p(()=>import("./perfume-DfvRZm2S.js"),[]).then(e=>e.default),"../../assets/art/salon/polish.webp":()=>p(()=>import("./polish-CXaer2Bw.js"),[]).then(e=>e.default),"../../assets/art/salon/ribbon-tray.webp":()=>p(()=>import("./ribbon-tray-CTIaqA2-.js"),[]).then(e=>e.default),"../../assets/art/salon/stool.webp":()=>p(()=>import("./stool-CUwUwak6.js"),[]).then(e=>e.default),"../../assets/art/salon/vanity.webp":()=>p(()=>import("./vanity-BVbX2a77.js"),[]).then(e=>e.default),"../../assets/art/sunny-vibes/pack~arched-mirror.webp":()=>p(()=>import("./pack~arched-mirror-sCVjVNZ2.js"),[]).then(e=>e.default),"../../assets/art/sunny-vibes/pack~boba-cup.webp":()=>p(()=>import("./pack~boba-cup-BpOopnbk.js"),[]).then(e=>e.default),"../../assets/art/sunny-vibes/pack~mini-fridge.webp":()=>p(()=>import("./pack~mini-fridge-Bz5tI6Y7.js"),[]).then(e=>e.default),"../../assets/art/welcome-home/pack~apple-tree.webp":()=>p(()=>import("./pack~apple-tree-C3QlGloI.js"),[]).then(e=>e.default),"../../assets/art/welcome-home/pack~cozy-mug.webp":()=>p(()=>import("./pack~cozy-mug-BnfHOl91.js"),[]).then(e=>e.default),"../../assets/art/welcome-home/pack~fire-pit.webp":()=>p(()=>import("./pack~fire-pit-CRZJkqqE.js"),[]).then(e=>e.default),"../../assets/art/welcome-home/pack~mini-greenhouse.webp":()=>p(()=>import("./pack~mini-greenhouse-Br8akUdc.js"),[]).then(e=>e.default),"../../assets/art/welcome-home/pack~picnic-basket.webp":()=>p(()=>import("./pack~picnic-basket-COs0Y3zn.js"),[]).then(e=>e.default),"../../assets/art/welcome-home/pack~sale-sign.webp":()=>p(()=>import("./pack~sale-sign-BseEiyKa.js"),[]).then(e=>e.default),"../../assets/art/welcome-home/pack~wh-kitchen-counter.webp":()=>p(()=>import("./pack~wh-kitchen-counter-CxgMV92B.js"),[]).then(e=>e.default),"../../assets/art/welcome-home/pack~wh-teapot.webp":()=>p(()=>import("./pack~wh-teapot-ApJalB1d.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-bauble-garland.webp":()=>p(()=>import("./pack~wc-bauble-garland-BS872JcY.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-berry-wreath.webp":()=>p(()=>import("./pack~wc-berry-wreath-DVV9MTc6.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-birch-basket.webp":()=>p(()=>import("./pack~wc-birch-basket-BG8oUtxN.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-cabin-picture.webp":()=>p(()=>import("./pack~wc-cabin-picture-D8rQKKtK.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-candle-trio.webp":()=>p(()=>import("./pack~wc-candle-trio-B31yzqPC.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-cane-lamp.webp":()=>p(()=>import("./pack~wc-cane-lamp-UTO0nZql.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-cinnamon-tray.webp":()=>p(()=>import("./pack~wc-cinnamon-tray-Cf5bYwPY.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-cocoa-cart.webp":()=>p(()=>import("./pack~wc-cocoa-cart-BrV30F2C.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-cocoa-mug.webp":()=>p(()=>import("./pack~wc-cocoa-mug-CuYF_PaO.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-cocoa-pot.webp":()=>p(()=>import("./pack~wc-cocoa-pot-DQ72uD3S.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-cookie-oven.webp":()=>p(()=>import("./pack~wc-cookie-oven-BjGR4uSY.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-cookie-plate.webp":()=>p(()=>import("./pack~wc-cookie-plate-BL4xbKJ8.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-frost-bookcase.webp":()=>p(()=>import("./pack~wc-frost-bookcase-ZuAQpRxg.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-frosted-pine.webp":()=>p(()=>import("./pack~wc-frosted-pine-BXtEGG7O.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-fur-bench.webp":()=>p(()=>import("./pack~wc-fur-bench-DxlUyCxG.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-garden-arch.webp":()=>p(()=>import("./pack~wc-garden-arch-BKeNR5KV.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-garden-bench.webp":()=>p(()=>import("./pack~wc-garden-bench-D3YKVzBC.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-gingerbread-village.webp":()=>p(()=>import("./pack~wc-gingerbread-village-BSiu2hp-.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-gingerbread.webp":()=>p(()=>import("./pack~wc-gingerbread-BRxJDmPf.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-globe-lamp.webp":()=>p(()=>import("./pack~wc-globe-lamp-D7wlZ9-V.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-holiday-tree.webp":()=>p(()=>import("./pack~wc-holiday-tree-DyKJPhVv.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-holly.webp":()=>p(()=>import("./pack~wc-holly-EcLJkkKT.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-ice-skates.webp":()=>p(()=>import("./pack~wc-ice-skates-DgS-2YH3.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-ice-wardrobe.webp":()=>p(()=>import("./pack~wc-ice-wardrobe-D3zrHXz4.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-knit-armchair.webp":()=>p(()=>import("./pack~wc-knit-armchair-BmhTXUUC.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-lantern.webp":()=>p(()=>import("./pack~wc-lantern-ph0Ia33S.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-log-bench.webp":()=>p(()=>import("./pack~wc-log-bench-D3yNeXrb.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-marshmallow-jar.webp":()=>p(()=>import("./pack~wc-marshmallow-jar-D5Ztz0iN.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-mistletoe.webp":()=>p(()=>import("./pack~wc-mistletoe-CtoUqYPF.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-mitten-line.webp":()=>p(()=>import("./pack~wc-mitten-line-Ci3Kmp5r.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-mitten-ottoman.webp":()=>p(()=>import("./pack~wc-mitten-ottoman-DB5mhikk.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-mug-shelf.webp":()=>p(()=>import("./pack~wc-mug-shelf-CCpd1wVv.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-nutcracker.webp":()=>p(()=>import("./pack~wc-nutcracker-CgbCT2qv.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-penguin-chair.webp":()=>p(()=>import("./pack~wc-penguin-chair-vB1NvNe-.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-penguin-plush.webp":()=>p(()=>import("./pack~wc-penguin-plush-C-Ne4Dxi.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-peppermint-counter.webp":()=>p(()=>import("./pack~wc-peppermint-counter-BTPfnOd_.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-peppermint-rug.webp":()=>p(()=>import("./pack~wc-peppermint-rug-CGd8vlnV.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-pinecone-garland.webp":()=>p(()=>import("./pack~wc-pinecone-garland-DMA6H6aW.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-pinecone-table.webp":()=>p(()=>import("./pack~wc-pinecone-table-CcVoxsAa.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-plaid-bed.webp":()=>p(()=>import("./pack~wc-plaid-bed-D_HMoB7K.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-plaid-sofa.webp":()=>p(()=>import("./pack~wc-plaid-sofa-DOYDgV7y.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-poinsettia.webp":()=>p(()=>import("./pack~wc-poinsettia-Duqpulvr.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-polar-plush.webp":()=>p(()=>import("./pack~wc-polar-plush-Bzs7ScmG.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-pom-rug.webp":()=>p(()=>import("./pack~wc-pom-rug-Bs5AyRsW.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-powder-pile.webp":()=>p(()=>import("./pack~wc-powder-pile-CWO-ggBd.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-present-stack.webp":()=>p(()=>import("./pack~wc-present-stack-CNmQKSu2.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-reindeer.webp":()=>p(()=>import("./pack~wc-reindeer-DwfFEqVn.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-ribbon-sled.webp":()=>p(()=>import("./pack~wc-ribbon-sled-CANHuWV2.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-sled-table.webp":()=>p(()=>import("./pack~wc-sled-table-De30wycC.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-sleigh-planter.webp":()=>p(()=>import("./pack~wc-sleigh-planter-CRfX9J_0.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-snow-globe.webp":()=>p(()=>import("./pack~wc-snow-globe-BQQApiF3.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-snow-mobile.webp":()=>p(()=>import("./pack~wc-snow-mobile-wJ-9gloW.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-snow-nightstand.webp":()=>p(()=>import("./pack~wc-snow-nightstand-CBsj30cl.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-snow-window.webp":()=>p(()=>import("./pack~wc-snow-window-D3bSRYDd.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-snowdrift.webp":()=>p(()=>import("./pack~wc-snowdrift-CEfDanJO.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-snowman.webp":()=>p(()=>import("./pack~wc-snowman-BekK-aTM.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-snowshoes.webp":()=>p(()=>import("./pack~wc-snowshoes-CrVHwfcR.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-sock-hamper.webp":()=>p(()=>import("./pack~wc-sock-hamper-DkaXaCbw.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-star-topper.webp":()=>p(()=>import("./pack~wc-star-topper-B-l5aKYW.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-stocking-row.webp":()=>p(()=>import("./pack~wc-stocking-row-C4vslf6n.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-stone-hearth.webp":()=>p(()=>import("./pack~wc-stone-hearth-4EAifiID.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-twinkle-lamp.webp":()=>p(()=>import("./pack~wc-twinkle-lamp--9BNC_tg.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-twinkle-string.webp":()=>p(()=>import("./pack~wc-twinkle-string-jHZReebI.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-window-seat.webp":()=>p(()=>import("./pack~wc-window-seat-CuMHYvCM.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-woodstove.webp":()=>p(()=>import("./pack~wc-woodstove-BH7aoOI1.js"),[]).then(e=>e.default),"../../assets/art/winter/pack~wc-yard-pine.webp":()=>p(()=>import("./pack~wc-yard-pine-CsbndyBY.js"),[]).then(e=>e.default)});function Jf(e){const t=e.split("/").pop()||"";if(t.length<6||t.slice(-5).toLowerCase()!==".webp")return null;const n=decodeURIComponent(t.slice(0,-5)).replace(/~/g,":");return!n||n.startsWith("_")?null:n}const Ig=new Set;for(const e in Ka){const t=Jf(e);t&&Ig.add(t)}function y6(e){return Ig.has(e)}const Pc=new Map;function w6(e){for(const t in Ka)if(Jf(t)===e)return Ka[t]}const b6=6e4,Rc=new Map;function v6(e){const t=Pc.get(e);if(t)return t;const n=Rc.get(e);if(n!==void 0&&Date.now()-n<b6)return Promise.resolve(null);const s=w6(e);if(!s)return Promise.resolve(null);const o=Ws(s).then(i=>(Rc.delete(e),f6(e,i),e)).catch(()=>(Pc.delete(e),Rc.set(e,Date.now()),null));return Pc.set(e,o),o}function jl(e){const t=[...new Set(e)];return Promise.all(t.map(v6)).then(n=>n.filter(s=>s!==null))}function k6(){const e=[];for(const t in Ka){const n=Jf(t);n&&e.push(n)}return jl(e)}function _6(e,t=[]){return p6(e)?jl(t):Promise.resolve([])}const Zl=Object.freeze(Object.defineProperty({__proto__:null,boot:_6,hasArt:y6,loadAllArt:k6,loadArtKinds:jl},Symbol.toStringTag,{value:"Module"})),Te="#5a3d5c",Je=`stroke="${Te}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`,ea=[{body:"#ffd6e0",roof:"#ff7aa8",door:"#8fd3ff",trim:"#fff6e6"},{body:"#d9f2ff",roof:"#5aa9e6",door:"#ffd166",trim:"#ffffff"},{body:"#e3f9d9",roof:"#5cc985",door:"#ff9f68",trim:"#fffbe6"},{body:"#fff1b8",roof:"#ff9f43",door:"#c9a0dc",trim:"#ffffff"},{body:"#eadcff",roof:"#9b7bd8",door:"#80ed99",trim:"#fff6fb"},{body:"#ffe0c7",roof:"#e07a5f",door:"#5fb0d8",trim:"#fffaf0"},{body:"#d8f5ef",roof:"#2fb3a3",door:"#ff8fab",trim:"#ffffff"},{body:"#fde2f3",roof:"#e879c6",door:"#ffd166",trim:"#fff"}];function Xa(e,t={}){const n=ea[(e%ea.length+ea.length)%ea.length],s=e%2===1,o=t.lit?"#fff3b0":"#cfe8ff",i=s?`<path d="M22 138 Q22 36 160 30 Q298 36 298 138 Z" fill="${n.roof}" ${Je}/><path d="M60 110 Q70 60 120 50" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>`:`<path d="M14 140 L160 26 L306 140 Z" fill="${n.roof}" ${Je}/><path d="M70 110 L140 56" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>`;return`<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="160" cy="294" rx="150" ry="8" fill="#000" opacity=".12"/>
  <rect x="${s?232:220}" y="${s?36:44}" width="30" height="56" rx="6" fill="${n.trim}" ${Je}/>
  <rect x="44" y="124" width="232" height="168" rx="20" fill="${n.body}" ${Je}/>
  ${i}
  <g class="houseWin" fill="${o}"><circle cx="160" cy="${s?92:98}" r="18" ${Je}/><rect x="62" y="160" width="62" height="58" rx="18" ${Je}/><rect x="196" y="160" width="62" height="58" rx="18" ${Je}/></g>
  <path d="M160 ${s?74:80} V${s?110:116} M142 ${s?92:98} H178" ${Je}/>
  <path d="M93 160 V218 M62 189 H124" ${Je}/><path d="M227 160 V218 M196 189 H258" ${Je}/>
  <rect x="56" y="216" width="74" height="16" rx="8" fill="${n.trim}" ${Je}/><rect x="190" y="216" width="74" height="16" rx="8" fill="${n.trim}" ${Je}/>
  <circle cx="72" cy="212" r="7" fill="#ff8fab" ${Je}/><circle cx="92" cy="208" r="7" fill="#ffd166" ${Je}/><circle cx="112" cy="212" r="7" fill="#ff8fab" ${Je}/>
  <circle cx="208" cy="212" r="7" fill="#c9a0dc" ${Je}/><circle cx="228" cy="208" r="7" fill="#80ed99" ${Je}/><circle cx="248" cy="212" r="7" fill="#c9a0dc" ${Je}/>
  <path d="M132 292 V226 Q132 196 160 196 Q188 196 188 226 V292 Z" fill="${n.door}" ${Je}/>
  <circle cx="176" cy="250" r="5" fill="${Te}"/><path d="M146 222 Q160 212 174 222" stroke="#fff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>
  <rect x="118" y="286" width="84" height="10" rx="5" fill="${n.trim}" ${Je}/>
</svg>`}const Ut={street:`<svg viewBox="0 0 48 48"><circle cx="16" cy="15" r="7" fill="#ffd166" stroke="${Te}" stroke-width="3"/><circle cx="32" cy="15" r="7" fill="#ff8fab" stroke="${Te}" stroke-width="3"/><circle cx="13.5" cy="14.5" r="1.2" fill="${Te}"/><circle cx="18.5" cy="14.5" r="1.2" fill="${Te}"/><circle cx="29.5" cy="14.5" r="1.2" fill="${Te}"/><circle cx="34.5" cy="14.5" r="1.2" fill="${Te}"/><path d="M13 18 q3 2.2 6 0 M29 18 q3 2.2 6 0" fill="none" stroke="${Te}" stroke-width="1.6" stroke-linecap="round"/><path d="M8 40 Q16 28 24 33 Q32 38 40 28" fill="none" stroke="#5cc985" stroke-width="4" stroke-linecap="round"/><circle cx="16" cy="36" r="2.2" fill="#fff" stroke="${Te}" stroke-width="1.5"/><circle cx="32" cy="32" r="2.2" fill="#fff" stroke="${Te}" stroke-width="1.5"/></svg>`,home:`<svg viewBox="0 0 48 48"><path d="M8 22 L24 8 L40 22 V40 H8 Z" fill="#ffd166" stroke="${Te}" stroke-width="3" stroke-linejoin="round"/><path d="M20 40 V28 H28 V40" fill="#fff" stroke="${Te}" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="20" r="2.4" fill="${Te}"/></svg>`,lockOn:`<svg viewBox="0 0 48 48"><path d="M15 22 V16 Q15 7 24 7 Q33 7 33 16 V22" fill="none" stroke="${Te}" stroke-width="4"/><rect x="10" y="21" width="28" height="21" rx="7" fill="#ffd166" stroke="${Te}" stroke-width="3"/><circle cx="24" cy="31" r="3.5" fill="${Te}"/></svg>`,lockOff:`<svg viewBox="0 0 48 48"><path d="M15 22 V16 Q15 7 24 7 Q31 7 32.5 13" fill="none" stroke="${Te}" stroke-width="4" stroke-linecap="round"/><rect x="10" y="21" width="28" height="21" rx="7" fill="#b6f0a8" stroke="${Te}" stroke-width="3"/><circle cx="24" cy="31" r="3.5" fill="${Te}"/></svg>`,chat:`<svg viewBox="0 0 48 48"><path d="M8 12 Q8 6 14 6 H34 Q40 6 40 12 V26 Q40 32 34 32 H22 L13 40 V32 Q8 32 8 26 Z" fill="#fff3b0" stroke="${Te}" stroke-width="3" stroke-linejoin="round"/><circle cx="17" cy="19" r="2.5" fill="${Te}"/><circle cx="24" cy="19" r="2.5" fill="${Te}"/><circle cx="31" cy="19" r="2.5" fill="${Te}"/></svg>`,shield:`<svg viewBox="0 0 48 48"><path d="M24 5 L39 11 V23 Q39 36 24 43 Q9 36 9 23 V11 Z" fill="#c9a0dc" stroke="${Te}" stroke-width="3" stroke-linejoin="round"/><path d="M17 24 L22 29 L31 19" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,solo:`<svg viewBox="0 0 48 48"><path d="M8 24 L24 9 L40 24 V41 H8 Z" fill="#ffd166" stroke="${Te}" stroke-width="3" stroke-linejoin="round"/><rect x="19" y="28" width="10" height="13" rx="4" fill="#fff" stroke="${Te}" stroke-width="2.5"/><path d="M33 7 l2 4 4 .5 -3 3 .7 4 -3.7-2 -3.7 2 .7-4 -3-3 4-.5z" fill="#ff8fab" stroke="${Te}" stroke-width="1.5"/></svg>`};function X(e,t=2600){const n=document.createElement("div");n.className="toast",n.textContent=e,(document.getElementById("toastLane")??document.body).appendChild(n),setTimeout(()=>n.classList.add("out"),t),setTimeout(()=>n.remove(),t+400)}function Bg(e){document.querySelector(".grownNotice")?.remove();const t=document.createElement("div");t.className="toast grownNotice",t.setAttribute("role","status"),t.innerHTML='<b>For grown-ups</b><span></span><button type="button">OK</button>',t.querySelector("span").textContent=e,t.querySelector("button").addEventListener("click",()=>{t.classList.add("out"),setTimeout(()=>t.remove(),400)}),(document.getElementById("toastLane")??document.body).appendChild(t)}function Og(){return new Promise(e=>{let t=0,n=0,s="",o=0;const i=document.createElement("div");i.className="sheet adult",i.innerHTML='<div class="card adultCard"></div>',document.body.appendChild(i);const r=i.firstElementChild,a=()=>{t=6+Math.floor(Math.random()*4),n=3+Math.floor(Math.random()*7),s="",l()},l=()=>{r.innerHTML=`<button class="close" data-k="x">✕</button><h2>Grown-ups only</h2><p class="q" data-q="${t*n}">What is ${t} × ${n}?</p>
        <div class="ans">${s||"&nbsp;"}</div>
        <div class="pad">${[1,2,3,4,5,6,7,8,9,"⌫",0,"OK"].map(d=>`<button data-k="${d}">${d}</button>`).join("")}</div>`},c=d=>{i.remove(),e(d)};r.addEventListener("click",d=>{const f=d.target.closest("[data-k]")?.dataset.k;if(f){if(f==="x")return c(!1);if(f==="⌫")s=s.slice(0,-1);else if(f==="OK"){if(+s===t*n)return c(!0);if(++o>=3)return c(!1);r.classList.add("shake"),setTimeout(()=>r.classList.remove("shake"),400),a();return}else s.length<3&&(s+=f);l()}}),i.addEventListener("click",d=>{d.target===i&&c(!1)}),a()})}const Dg=new Set,Cc=new Set,zg=[];let Fh=!1;function Hg(){Fh||typeof document>"u"||(Fh=!0,document.addEventListener("visibilitychange",()=>{if(document.hidden)for(const e of Dg)e.state==="running"&&(Cc.add(e),e.suspend().catch(()=>{}));else{for(const e of Cc)e.resume().catch(()=>{});Cc.clear();for(const e of zg)try{e()}catch{}}}))}function ep(e){return Hg(),Dg.add(e),e}function Wg(e){Hg(),zg.push(e)}let Pn=null,tp=!0;const $6=e=>{tp=e};function ke(e,t,n="sine",s=0,o=.15){if(tp)try{Pn??=ep(new(window.AudioContext||window.webkitAudioContext)),Pn.state==="suspended"&&Pn.resume().catch(()=>{});const i=Pn.createOscillator(),r=Pn.createGain(),a=Pn.currentTime,l=Math.max(40,e*(.94+Math.random()*.12));i.type=n,i.frequency.setValueAtTime(l,a),s&&i.frequency.exponentialRampToValueAtTime(Math.max(40,l*s),a+t);const c=Math.min(.02,Math.max(.008,t*.22));if(r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),a+c),r.gain.exponentialRampToValueAtTime(.001,a+Math.max(t,c+.02)),n==="square"||n==="sawtooth"){const d=Pn.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(1400,a),d.Q.setValueAtTime(.7,a),i.connect(d).connect(r).connect(Pn.destination)}else i.connect(r).connect(Pn.destination);i.start(a),i.stop(a+t+.02)}catch{}}const B={pick:()=>ke(520,.12,"sine",1.6),drop:()=>{ke(380,.1,"triangle",.7),setTimeout(()=>ke(620,.08,"sine"),60)},pop:()=>ke(800,.15,"square",.3,.08),click:()=>ke(660,.07,"triangle"),swish:()=>ke(300,.25,"sine",2.5,.1),meow:()=>{ke(700,.12,"triangle",1.3,.1),setTimeout(()=>ke(900,.22,"triangle",.6,.1),110)},purr:()=>[0,90,180,270,360].forEach(e=>setTimeout(()=>ke(70,.09,"sawtooth",1,.05),e)),woof:()=>{ke(260,.09,"square",.6,.09),setTimeout(()=>ke(220,.12,"square",.5,.09),130)},spin:()=>ke(400,.35,"sine",2.2,.08),boing:()=>ke(200,.3,"sine",3,.1),splash:()=>[0,50,110].forEach((e,t)=>setTimeout(()=>ke(900-t*200,.12,"triangle",.4,.06),e)),moo:()=>{ke(160,.5,"sawtooth",.8,.07),setTimeout(()=>ke(140,.45,"sawtooth",.85,.06),380)},baa:()=>[0,90,180].forEach(e=>setTimeout(()=>ke(420,.1,"sawtooth",.95,.05),e)),bleat:()=>[0,70,140,210].forEach(e=>setTimeout(()=>ke(520,.07,"square",1.05,.04),e)),oink:()=>{ke(300,.12,"square",.6,.07),setTimeout(()=>ke(330,.12,"square",.55,.07),160)},peep:()=>[0,120,240].forEach((e,t)=>setTimeout(()=>ke(1800+t*150,.07,"sine",1.2,.08),e)),squeak:()=>ke(1400,.1,"sine",1.5,.08),neigh:()=>{ke(700,.5,"sawtooth",.6,.05),[0,60,120,180,240].forEach(e=>setTimeout(()=>ke(620-e,.06,"triangle",1,.04),300+e))},honk:()=>{ke(330,.18,"square",1,.07),setTimeout(()=>ke(330,.25,"square",1,.07),230)},munch:()=>[0,110,220,330].forEach(e=>setTimeout(()=>ke(180+Math.random()*60,.05,"square",.6,.05),e)),cluck:()=>[0,100,180].forEach((e,t)=>setTimeout(()=>ke(600+t*80,.06,"square",.8,.05),e)),plant:()=>{ke(260,.1,"triangle",.6),setTimeout(()=>ke(520,.1,"sine"),90)},water:()=>[0,60,120,180,240].forEach((e,t)=>setTimeout(()=>ke(1200-t*120,.08,"sine",.7,.05),e)),pickup:()=>[660,880,990].forEach((e,t)=>setTimeout(()=>ke(e,.1,"triangle"),t*60)),sparkle:()=>[880,1100,1320].forEach((e,t)=>setTimeout(()=>ke(e,.12),t*70))},jh=new Map;function x6(e,t){const n=(e?"s":"o")+(t?"f":"n"),s=jh.get(n);if(s)return s;const r=`<svg viewBox="0 0 200 260" aria-hidden="true">
    <ellipse cx="100" cy="248" rx="70" ry="8" fill="#000" opacity=".12"/>
    <path d="M40 148 Q26 228 100 238 Q174 228 160 148 Q146 190 100 200 Q54 190 40 148 Z" fill="${t?"#fff6fb":"#ffc2d4"}" stroke="#5a3d5c" stroke-width="6" stroke-linejoin="round"/>
    <path d="M52 178 Q100 198 148 178" fill="none" stroke="#9ad7f5" stroke-width="12" stroke-linecap="round"/>
    <circle cx="100" cy="92" r="58" fill="#f3c7a0" stroke="#5a3d5c" stroke-width="6"/>
    <path d="M76 50 Q66 16 100 38 Q114 8 130 46 Q112 28 100 40 Q88 30 76 50 Z" fill="#8d5524" stroke="#5a3d5c" stroke-width="6" stroke-linejoin="round"/>
    ${e?'<path d="M72 96 Q84 90 96 96" fill="none" stroke="#5a3d5c" stroke-width="5" stroke-linecap="round"/><path d="M104 96 Q116 90 128 96" fill="none" stroke="#5a3d5c" stroke-width="5" stroke-linecap="round"/>':'<circle cx="82" cy="96" r="7" fill="#5a3d5c"/><circle cx="118" cy="96" r="7" fill="#5a3d5c"/><circle cx="84" cy="93" r="2.4" fill="#fff"/><circle cx="120" cy="93" r="2.4" fill="#fff"/>'}
    <path d="M86 118 Q100 130 114 118" fill="none" stroke="#5a3d5c" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="64" cy="112" rx="12" ry="7" fill="#ff9bb5" opacity=".8"/>
    <ellipse cx="136" cy="112" rx="12" ry="7" fill="#ff9bb5" opacity=".8"/>
    <circle cx="152" cy="168" r="12" fill="#f3c7a0" stroke="#5a3d5c" stroke-width="5"/>
  </svg>`;return jh.set(n,r),r}const Gi="#5a3d5c";function Gl(e){return e&&/^#[0-9a-fA-F]{6}$/.test(e)?e.toLowerCase():"#f1c27d"}const ta={x:60,y:118,w:56,h:40};function M6(e,t,n){return n==="lie"&&e==="over"?null:t&&n==="lie"?{d:"M72 172 C36 200 40 228 88 220",sleeve:"M72 172 C52 186 44 196 42 204",hx:88,hy:220}:t&&n==="sit"?e==="under"?{d:"M72 172 C40 190 46 220 108 228",sleeve:"M72 172 C56 178 46 184 42 188",hx:108,hy:228}:{d:"M128 172 C154 192 150 214 118 208",sleeve:"M128 172 C142 180 148 186 150 190",hx:118,hy:208}:t?e==="under"?{d:"M72 172 C40 196 48 222 112 214",sleeve:"M72 172 C56 178 46 184 42 188",hx:112,hy:214}:{d:"M128 172 C158 180 154 200 124 196",sleeve:"M128 172 C144 178 150 184 154 188",hx:124,hy:196}:n==="lie"?{d:"M22 84 C10 112 14 136 46 130",sleeve:"",hx:46,hy:130}:e==="under"?{d:"M22 84 C14 104 12 128 44 130",sleeve:"",hx:44,hy:130}:{d:"M78 84 C90 98 86 118 64 114",sleeve:"",hx:64,hy:114}}function L6(e,t,n){const s=`M${e-8} ${t-1} Q${e-9} ${t-11} ${e} ${t-11} Q${e+9} ${t-11} ${e+9} ${t} Q${e+9} ${t+9} ${e} ${t+10} Q${e-9} ${t+9} ${e-8} ${t-1} Z`,o=`<ellipse cx="${e+8}" cy="${t-2}" rx="3.2" ry="5" fill="${n}" stroke="${Gi}" stroke-width="3.4" transform="rotate(-24 ${e+8} ${t-2})"/>`;return`<path class="cradle-hand" data-cx="${e}" data-cy="${t}" d="${s}" fill="${n}" stroke="${Gi}" stroke-width="3.9"/>${o}`}function Rr(e,t,n,s,o){const i=M6(e,t,s);if(!i)return"";const r=Gl(n),a=o&&/^#[0-9a-fA-F]{6}$/.test(o)?o.toLowerCase():"",l='fill="none" stroke-linecap="round" stroke-linejoin="round"',c=t?16:12,d=t?20.2:15.5;let f=`<path d="${i.d}" ${l} stroke="${Gi}" stroke-width="${d}"/><path d="${i.d}" ${l} stroke="${r}" stroke-width="${c}"/>`;t&&i.sleeve&&a&&(f+=`<path d="${i.sleeve}" ${l} stroke="${Gi}" stroke-width="29"/><path d="${i.sleeve}" ${l} stroke="${a}" stroke-width="22"/>`);const h=t?L6(i.hx,i.hy,r):`<circle class="cradle-hand" data-cx="${i.hx}" data-cy="${i.hy}" cx="${i.hx}" cy="${i.hy}" r="7" fill="${r}" stroke="${Gi}" stroke-width="3.5"/>`;return`<g class="arm cradle">${f}${h}</g>`}const na=110,xi=148,Zh=80,Gh=57,E6=60,S6=133,T6=42,A6=30,P6=60,R6=129,sa=["feed","burp","change","rock"],Ic=["Bean","Pip","Mochi","Bunny","Dot","Sunny"];function C6(e){let t=null,n=null,s=null,o=!1,i=Number.NaN,r=0,a=0,l=!1,c=!1;const d=typeof navigator<"u"&&!!navigator.webdriver;function f(O,R,G,z,U){O.style.left=(R-z/2)/It*100+"%",O.style.top=(G-U)/Qn*100+"%",O.style.width=z/It*100+"%",O.style.height=U/Qn*100+"%"}function h(O){const R=O.scale&&O.scale>0?O.scale:1,G=O.pose==="sit"||O.pose==="lie"?O.pose:null,z=O.chibi&&O.pose!=="sit"&&O.pose!=="lie",U=z?ta.x:O.chibi?P6:E6,q=z?ta.y:O.chibi?R6:S6,se=z?ta.w:O.chibi?T6:Zh,Se=z?ta.h:O.chibi?A6:Gh,xe=sb(U,q,G,!!O.lieFlip,R),Ge=G==="lie"?xe.x:O.flip?-xe.x:xe.x,W=se*R,Q=Se*R;return{x:O.x+Ge,y:O.y+xe.y+Q/2,w:W,h:Q}}function g(O,R){let G=null,z=0;for(let U=0;U<sa.length;U++){const q=sa[U],se=O.at?.[q]??0;se>0&&R-se>=0&&R-se<1100&&se>=z&&(G=q,z=se)}return G}function y(O){if(O.mood<=2||!e.canSend()){window.clearTimeout(r),i=Number.NaN;return}if(i===O.since)return;window.clearTimeout(r),i=O.since;const R=Math.max(0,O.since+bd-e.clock());r=window.setTimeout(()=>{i=Number.NaN;const G=e.get().baby;!G||G.mood<=2||!e.canSend()||e.dispatch({type:"baby/ease",now:e.clock()})},R)}function b(O,R){window.clearTimeout(a);let G=0;for(let z=0;z<sa.length;z++){const U=O.at?.[sa[z]]??0;R-U>=0&&R-U<1100&&U>G&&(G=U)}G&&(a=window.setTimeout(()=>j(),Math.max(0,1100-(R-G))))}function $(O,R){if(typeof document.elementsFromPoint!="function")return null;const G=document.elementsFromPoint(O,R),z=e.get(),U=z.rooms[z.currentRoom]?.items??[];for(let q=0;q<G.length;q++){const se=G[q];if(!se||typeof se.closest!="function"||se.closest(".baby, .babyCare, .babyMeet"))continue;const Se=se.closest(".item");if(!Se)continue;const xe=Se.dataset.id||"";for(let Ge=0;Ge<U.length;Ge++){const W=U[Ge];if(W.id===xe&&(wo(W.kind)||e.box(W)))return W}}return null}function m(O){O.addEventListener("pointerdown",R=>{if(R.button!==0)return;const G=e.get().baby;if(!G)return;if(R.preventDefault(),R.stopPropagation(),G.spot==="arms"&&G.holder&&G.holder!==e.holderId()&&e.holderHere(G.holder)){X("Someone is cuddling!");return}if(!e.editable()){e.locked();return}if(!e.canSend())return;const z=e.owner(),U=z,q=R.clientX,se=R.clientY,Se=R.pointerId;let xe=!1;const Ge=Q=>{if(Q.pointerId!==Se||(Math.hypot(Q.clientX-q,Q.clientY-se)>6&&(xe=!0),!U||!xe))return;o=!0;const ot=e.toRoom(Q.clientX,Q.clientY);f(O,ot.x,ot.y,na,xi)},W=Q=>{if(Q.pointerId!==Se)return;window.removeEventListener("pointermove",Ge),window.removeEventListener("pointerup",W),window.removeEventListener("pointercancel",W);const ot=o&&xe&&U;if(o=!1,Q.type==="pointercancel"){j();return}if(ot){const xt=document.elementFromPoint(Q.clientX,Q.clientY)?.closest(".tab[data-room]");if(xt&&xt.dataset.room){const wi=xt.dataset.room,H2=e.toRoom(Q.clientX,Q.clientY),rh=Cb(H2.x,It);wi!==e.get().currentRoom&&e.dispatch({type:"room/switch",room:wi}),e.dispatch({type:"baby/place",room:wi,x:rh.x,y:rh.y,spot:"mat",bed:null,seat:null,now:e.clock()}),B.drop();return}const js=e.toRoom(Q.clientX,Q.clientY),mn=$(Q.clientX,Q.clientY),vc=mn?e.box(mn):null,Zs=Rb({mode:e.play()?"play":"decorate",releaseX:Math.max(0,Math.min(It,js.x)),releaseY:Math.max(0,Math.min(Qn,js.y)),piece:vc,occupied:e.occupied()});e.dispatch({type:"baby/place",room:e.get().currentRoom,x:Zs.x,y:Zs.y,spot:Zs.spot,bed:Zs.bed,seat:Zs.seat,now:e.clock()}),B.drop();return}if(xe){j();return}const mt=e.get().baby;if(!mt)return;if(mt.spot==="arms"&&mt.holder===e.holderId()){const xt=e.toRoom(Q.clientX,Q.clientY);e.dispatch({type:"baby/hold",holder:null,room:e.get().currentRoom,x:Math.max(0,Math.min(It,xt.x)),y:Math.max(40,Math.min(Qn,xt.y)),now:e.clock()}),B.drop();return}const Ye=e.holderSpot(),We=Ye?h(Ye):null,Ie=We?We.x:mt.x,$t=We?Math.max(40,We.y):mt.y;e.dispatch({type:"baby/hold",holder:e.holderId(),room:e.get().currentRoom,x:Ie,y:$t,now:e.clock()}),B.pick()};window.addEventListener("pointermove",Ge),window.addEventListener("pointerup",W),window.addEventListener("pointercancel",W)})}function u(){return t&&t.isConnected||(t=document.createElement("div"),t.className="baby",t.dataset.baby="1",t.innerHTML='<div class="hit"></div><div class="babySpin"><div class="babyRock"><div class="babyInner"></div></div></div><div class="babyZzz" hidden>z z z</div><div class="babyBurp" hidden><i></i></div>',e.layer.appendChild(t),m(t)),t}function w(O,R){const G=O.querySelector(".babyWord");G&&(G.textContent=_b(R));const z=O.querySelectorAll(".babyBlossom"),U=$b(R);for(let se=0;se<z.length;se++)z[se].classList.toggle("on",se<U);const q=O.querySelector(".babyMeter");q&&(q.dataset.mood=String(R))}function k(O){const R=$g(O);if(!R){X("Try another name!");return}const G=e.get().baby;!G||G.name===R||(e.dispatch({type:"baby/name",name:R}),B.click())}function L(O){n=document.createElement("div"),n.className="babyCare",n.dataset.babyCare="1";const R=[];for(let U=0;U<5;U++)R.push('<i class="babyBlossom"></i>');const G=[];for(let U=0;U<Ic.length;U++)G.push(`<button type="button" data-preset="${Ic[U]}">${Ic[U]}</button>`);n.innerHTML=`<p class="babyWord"></p><span class="babyMeter"><span class="babyBlossoms">${R.join("")}</span></span>
      <button type="button" data-care="feed">Bottle</button>
      <button type="button" data-care="burp">Burp</button>
      <button type="button" data-care="change">Diaper</button>
      <button type="button" data-care="rock">Rock</button>
      <button type="button" data-baby-name-open>Name</button>
      <div class="babyNames" hidden>
        <input type="text" maxlength="14" autocomplete="off" enterkeyhint="done" aria-label="Baby name" value="">
        ${G.join("")}
      </div>`,w(n,O.mood),n.addEventListener("pointerdown",U=>U.stopPropagation()),n.addEventListener("click",U=>{const q=U.target,se=q.closest("[data-care]");if(se&&se.dataset.care){if(!e.editable()){e.locked();return}if(!e.canSend())return;const xe=se.dataset.care;e.dispatch({type:"baby/care",care:xe,now:e.clock()}),xe==="rock"?B.purr():xe==="feed"?B.sparkle():B.click();return}if(q.closest("[data-baby-name-open]")){if(!e.owner())return;c=!c;const xe=n?.querySelector(".babyNames");xe&&(xe.hidden=!c);const Ge=n?.querySelector("input");c&&Ge&&(Ge.value=e.get().baby?.name??"",Ge.focus());return}const Se=q.closest("[data-preset]");if(Se&&e.owner()){k(Se.dataset.preset||"");return}}),n.querySelector("input")?.addEventListener("keydown",U=>{U.key==="Enter"&&(U.preventDefault(),k(U.target.value))}),e.stageWrap.appendChild(n)}function x(O,R){if(!e.play()){_();return}const G=n&&document.activeElement&&n.contains(document.activeElement);if((!n||!n.isConnected)&&L(O),!n)return;n.hidden=!1,w(n,O.mood);const z=n.querySelector("[data-baby-name-open]");z&&(z.hidden=!R);const U=n.querySelector(".babyNames");U&&(U.hidden=!R||!c);const q=n.querySelector("input");q&&!G&&(q.value=O.name),C()}function _(){c=!1,n&&(n.remove(),n=null),C()}function C(){const O=!!(n&&n.isConnected&&!n.hidden),R=document.body.classList.contains("baby-card");document.body.classList.toggle("baby-card",O),R!==O&&window.dispatchEvent(new Event("resize"))}function N(O){if(!O||d){s&&(s.remove(),s=null);return}if(s&&s.isConnected){s.hidden=!1;return}s=document.createElement("button"),s.type="button",s.className="babyMeet",s.textContent="Meet the baby",s.addEventListener("pointerdown",R=>R.stopPropagation()),s.addEventListener("click",()=>{if(!e.editable()){e.locked();return}!e.canSend()||e.get().baby||(e.dispatch({type:"baby/meet",now:e.clock()}),B.sparkle())}),e.stageWrap.appendChild(s)}function V(){const O=e.get().rooms.nursery?.items??[];for(let R=0;R<O.length;R++)if(wo(O[R].kind)==="crib")return!0;return!1}function F(O,R){O.classList.remove("baby-lie","baby-lie-r","baby-cradle","cradle-lie","flipped");const G=e.get().currentRoom;if((R.spot==="crib"||R.spot==="bassinet")&&R.bed){const z=e.get().rooms[R.room]?.items.find(q=>q.id===R.bed)??null,U=z?e.box(z):null;if(z&&U){const q=tg(z.kind,U);f(O,q.x,q.y+xi/2,na,xi),O.style.zIndex=String(1e3+z.z+1),O.classList.add("baby-lie"),z.flip&&O.classList.add("baby-lie-r");return}}if(R.spot==="arms"){const z=R.holder?e.holderSpot(R.holder):null,U=z?h(z):null,q=U?U.x:R.x,se=U?U.y:R.y,Se=U?U.w:Zh,xe=U?U.h:Gh;f(O,q,se,Se,xe),O.style.zIndex=String(5e3+Math.round(z?z.y:R.y)+2),O.classList.add("baby-cradle"),O.style.setProperty("--spin-w",(xe/Se*100).toFixed(4)+"%"),O.style.setProperty("--spin-h",(Se/xe*100).toFixed(4)+"%"),z&&z.pose==="lie"&&O.classList.add("cradle-lie"),z&&(z.pose==="lie"?z.lieFlip:z.flip)&&O.classList.add("flipped");return}if(R.spot==="mat"&&R.seat){const z=e.seatAt(G,R.seat,R);f(O,z.x,z.y,na,xi);const U=e.get().rooms[G]?.items.find(q=>q.id===R.seat?.item);O.style.zIndex=String(1e3+(U?.z??0)+1),R.seat.pose==="lie"&&(O.classList.add("baby-lie"),U?.flip&&O.classList.add("baby-lie-r"));return}f(O,R.x,R.y,na,xi),O.style.zIndex=String(5e3+Math.round(R.y))}function re(O){if(O.spot!=="arms"||!O.holder)return!1;const R=e.get().characters.find(G=>G.id===O.holder);return!!R&&R.room!==O.room}function be(O){o||!re(O)||!e.canSend()||!e.editable()||e.dispatch({type:"baby/hold",holder:null,room:O.room,x:O.x,y:De,now:e.clock()})}function ve(O){if(o||re(O)||O.spot!=="arms"||O.holder!==e.holderId()||!e.canSend()||!e.editable())return;const R=e.holderSpot();if(!R)return;const G=e.get().currentRoom;if(O.room===G)return;const z=h(R);e.dispatch({type:"baby/hold",holder:O.holder,room:G,x:z.x,y:Math.max(40,z.y),now:e.clock()})}function j(){const O=e.get(),R=O.baby,G=!!R&&R.spot==="arms"&&!!R.holder&&!!e.holderSpot(R.holder),z=!!R&&R.spot==="arms"&&R.holder===e.holderId()&&!!e.holderSpot(),U=!!(R&&e.inHouse()&&(R.room===O.currentRoom||G||z));if(!R||!U){t&&(t.remove(),t=null),o=!1,_(),window.clearTimeout(r),i=Number.NaN;const Ie=!d&&!R&&e.inHouse()&&e.owner()&&e.editable()&&e.canSend()&&O.currentRoom==="nursery"&&V();N(Ie);return}N(!1),Jn()&&!es("baby")&&!l&&(l=!0,jl(["baby"]).then(()=>j()));const q=u(),se=e.clock(),Se=g(R,se),xe=Se==="rock",Ge=Se==="change",W=!xe&&!Ge&&Jn()?es("baby"):"",Q=q.querySelector(".babyInner"),ot=(W||"svg")+(xe?"s":"")+(Ge?"f":"");Q&&q.dataset.look!==ot&&(Q.innerHTML=W?`<img class="artimg" alt="" draggable="false" src="${W}">`:x6(xe,Ge),q.dataset.look=ot),q.dataset.babySpot=R.spot,q.dataset.babyMood=String(R.mood),q.dataset.babyName=R.name,q.classList.toggle("is-feed",Se==="feed"),q.classList.toggle("is-burp",Se==="burp"),q.classList.toggle("is-change",Se==="change"),q.classList.toggle("is-rock",Se==="rock");const mt=q.querySelector(".babyZzz"),Ye=q.querySelector(".babyBurp"),We=(R.spot==="crib"||R.spot==="bassinet")&&!Se;mt&&(mt.hidden=!We),Ye&&(Ye.hidden=Se!=="burp"),o&&q.isConnected||F(q,R),x(R,e.owner()),y(R),b(R,se),be(R),ve(R)}return{render:j}}const I6={hip:0,head:3,armL:26,armR:-22,legL:-76,legR:76,legLLift:8,legRLift:8},B6={hip:0,head:-8,armL:18,armR:-12,legL:-4,legR:6,legLLift:0,legRLift:0};function Yl(e){return e==="sit"?I6:e==="lie"?B6:null}const tt="#5a3d5c",pe=(e=4)=>`stroke="${tt}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`,np=600,an=250,Js=(e,t,n=1,s="#5cc985")=>`<g transform="translate(${e} ${t}) scale(${n})">
  <rect x="-12" y="-10" width="24" height="70" rx="8" fill="#c99366" ${pe()}/>
  <circle cx="0" cy="-60" r="58" fill="${s}" ${pe()}/><circle cx="-30" cy="-40" r="34" fill="${s}" ${pe()}/><circle cx="32" cy="-38" r="36" fill="${s}" ${pe()}/>
  <circle cx="-18" cy="-78" r="9" fill="#fff" opacity=".35"/></g>`,O6=(e,t,n)=>`<g transform="translate(${e} ${t})"><path d="M0 0 V-16" ${pe(3)}/>${[0,72,144,216,288].map(s=>`<circle cx="${Math.cos(s*Math.PI/180)*6}" cy="${-20+Math.sin(s*Math.PI/180)*6}" r="5" fill="${n}" ${pe(2)}/>`).join("")}<circle cx="0" cy="-20" r="4" fill="#ffd166" ${pe(2)}/></g>`,Yh=e=>`<g transform="translate(${e} 0)">
  <rect x="-80" y="452" width="160" height="12" rx="6" fill="#ff9f68" ${pe()}/><rect x="-80" y="470" width="160" height="12" rx="6" fill="#ff9f68" ${pe()}/>
  <rect x="-70" y="500" width="10" height="34" rx="4" fill="#8d6e63" ${pe(3)}/><rect x="60" y="500" width="10" height="34" rx="4" fill="#8d6e63" ${pe(3)}/>
  <rect x="-86" y="490" width="172" height="14" rx="7" fill="#ffb385" ${pe()}/></g>`;function D6(){const e=Yf,t=Array.from({length:Math.floor((wt.x1-wt.x0+40)/34)},(n,s)=>`<path d="M${wt.x0-20+s*34} 470 V428 l8 -10 l8 10 V470 Z" fill="#fff6e6" ${pe(3)}/>`).join("");return`<svg class="parkScene" viewBox="0 0 ${e} ${np}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="pkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#eaf7ff"/></linearGradient>
  <pattern id="pkCheck" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#fff"/><rect width="15" height="15" fill="#ff8fab"/><rect x="15" y="15" width="15" height="15" fill="#ff8fab"/></pattern></defs>
  <rect width="${e}" height="440" fill="url(#pkSky)"/>
  ${[180,900,1600,2300].map((n,s)=>`<g transform="translate(${n} ${70+s%2*30})"><ellipse cx="0" cy="0" rx="70" ry="24" fill="#fff"/><ellipse cx="40" cy="-14" rx="40" ry="22" fill="#fff"/><ellipse cx="-36" cy="-8" rx="30" ry="18" fill="#fff"/></g>`).join("")}
  <circle cx="${e-220}" cy="90" r="46" fill="#ffe066" ${pe(4)}/>
  <path d="M-50 360 Q500 220 1100 340 T2300 330 T${e+100} 350 V460 H-50 Z" fill="#b6f0c8"/>
  <rect x="0" y="410" width="${e}" height="190" fill="#9fe0aa"/><path d="M0 410 H${e}" ${pe(4)}/>
  <path d="M0 560 Q700 520 1400 565 T${e} 545 V600 H0 Z" fill="#f6e3c3" opacity=".9"/>
  ${Js(260,390,.9)}${Js(720,380,1.05,"#4fbf7a")}${Js(1230,385,.8)}${Js(1640,380,1,"#4fbf7a")}${Js(1990,388,.85)}${Js(2380,380,.95)}${Js(2860,390,.9,"#4fbf7a")}
  ${[[300,470,"#ff8fab"],[690,455,"#c9a0dc"],[1210,470,"#ffd166"],[1960,450,"#8ecae6"],[2390,470,"#ff8fab"],[1580,590,"#c9a0dc"],[140,585,"#ffd166"]].map(([n,s,o])=>O6(+n,+s,String(o))).join("")}
  <!-- gate back to the street -->
  <g><rect x="40" y="300" width="22" height="200" rx="6" fill="#c99366" ${pe()}/><rect x="168" y="300" width="22" height="200" rx="6" fill="#c99366" ${pe()}/>
    <path d="M30 312 Q115 240 200 312" fill="none" stroke="${tt}" stroke-width="16" stroke-linecap="round"/><path d="M30 312 Q115 240 200 312" fill="none" stroke="#ff9f68" stroke-width="9" stroke-linecap="round"/>
    <rect x="62" y="252" width="106" height="36" rx="12" fill="#fff6e6" ${pe(3)}/><text x="115" y="278" text-anchor="middle" font-size="22" font-weight="900" fill="${tt}" font-family="Nunito, system-ui, sans-serif">PARK</text></g>
  <!-- swing set (seats are separate so they can swing) -->
  <g><path d="M350 ${an} L310 500 M350 ${an} L390 500 M650 ${an} L610 500 M650 ${an} L690 500" stroke="${tt}" stroke-width="14" stroke-linecap="round"/>
    <path d="M350 ${an} L310 500 M350 ${an} L390 500 M650 ${an} L610 500 M650 ${an} L690 500" stroke="#8ecae6" stroke-width="7" stroke-linecap="round"/>
    <rect x="330" y="${an-10}" width="340" height="20" rx="10" fill="#ff8fab" ${pe()}/></g>
  <!-- slide -->
  <g><path d="M${_e.ladder-20} 560 V${_e.top.y} M${_e.ladder+30} 560 V${_e.top.y}" stroke="${tt}" stroke-width="12" stroke-linecap="round"/>
    <path d="M${_e.ladder-20} 560 V${_e.top.y} M${_e.ladder+30} 560 V${_e.top.y}" stroke="#c9a0dc" stroke-width="6" stroke-linecap="round"/>
    ${[380,420,460,500,540].map(n=>`<path d="M${_e.ladder-20} ${n} H${_e.ladder+30}" ${pe(5)}/>`).join("")}
    <rect x="${_e.ladder-30}" y="${_e.top.y-14}" width="100" height="18" rx="8" fill="#ffd166" ${pe()}/>
    <path d="M${_e.ladder+60} ${_e.top.y-10} C 1000 ${_e.top.y} 1010 520 ${_e.bottom.x+40} 548 L${_e.bottom.x+40} 572 C 990 548 975 ${_e.top.y+30} ${_e.ladder+60} ${_e.top.y+14} Z" fill="#ffd166" ${pe()}/>
    <path d="M${_e.ladder+70} ${_e.top.y-2} C 990 ${_e.top.y+8} 1000 525 ${_e.bottom.x+30} 552" fill="none" stroke="#fff3b0" stroke-width="6" stroke-linecap="round"/></g>
  <!-- splash pond -->
  <g class="pondArt"><ellipse cx="1420" cy="515" rx="185" ry="52" fill="#8ecae6" ${pe()}/><ellipse cx="1420" cy="510" rx="150" ry="36" fill="#b5e3f5"/>
    <ellipse cx="1340" cy="520" rx="24" ry="9" fill="#80ed99" ${pe(3)}/><ellipse cx="1500" cy="505" rx="20" ry="8" fill="#80ed99" ${pe(3)}/>
    <g transform="translate(1440 500)"><ellipse cx="0" cy="0" rx="20" ry="12" fill="#ffd166" ${pe(3)}/><circle cx="16" cy="-12" r="9" fill="#ffd166" ${pe(3)}/><path d="M24 -12 l8 2 l-8 3 z" fill="#ff9f68" ${pe(2)}/><circle cx="18" cy="-14" r="1.8" fill="${tt}"/></g></g>
  <!-- picnic blanket -->
  <g><path d="M1670 530 L1910 530 L1940 580 L1640 580 Z" fill="url(#pkCheck)" ${pe()}/>
    <g transform="translate(1915 520)"><rect x="-26" y="-20" width="52" height="32" rx="8" fill="#e6b88a" ${pe(3)}/><path d="M-18 -20 Q0 -46 18 -20" fill="none" ${pe(4)}/><circle cx="-10" cy="-24" r="7" fill="#ff6b6b" ${pe(2)}/></g></g>
  ${Yh(2065)}${Yh(2265)}
  <!-- dog area -->
  <g>${t}<path d="M${wt.x0-20} 440 H${wt.x1+20}" ${pe(3)}/>
    <g transform="translate(${wt.x0+10} 380)"><rect x="-6" y="0" width="12" height="70" fill="#c99366" ${pe(3)}/><rect x="-55" y="-34" width="110" height="38" rx="10" fill="#fff6e6" ${pe(3)}/>
      <text x="0" y="-8" text-anchor="middle" font-size="20" font-weight="900" fill="${tt}" font-family="Nunito, system-ui, sans-serif">DOGS 🐾</text></g>
    <g transform="translate(${wt.x1-30} 470)"><path d="M-50 0 V-60 L0 -100 L50 -60 V0 Z" fill="#ff8fab" ${pe()}/><path d="M-62 -54 L0 -108 L62 -54" fill="none" stroke="${tt}" stroke-width="14" stroke-linecap="round"/><path d="M-62 -54 L0 -108 L62 -54" fill="none" stroke="#c9a0dc" stroke-width="8" stroke-linecap="round"/><path d="M-20 0 V-30 a20 20 0 0 1 40 0 V0 Z" fill="#5a3d5c"/></g>
    <g transform="translate(${wt.x0+120} 500)"><rect x="-12" y="-30" width="24" height="34" rx="8" fill="#ff6b6b" ${pe(3)}/><rect x="-18" y="-18" width="36" height="8" rx="4" fill="#ff6b6b" ${pe(3)}/><circle cx="0" cy="-32" r="10" fill="#ff6b6b" ${pe(3)}/></g></g>
  </svg>`}const z6=`<svg viewBox="0 0 60 240" preserveAspectRatio="none"><path d="M10 0 V222 M50 0 V222" stroke="${tt}" stroke-width="4"/><rect x="0" y="216" width="60" height="14" rx="6" fill="#ff9f68" ${pe(3)}/></svg>`,H6=`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#ffd166" ${pe(3)}/><path d="M6 16 Q20 24 34 16 M8 27 Q20 19 32 27" fill="none" stroke="#fff" stroke-width="3"/></svg>`,W6=`<svg viewBox="0 0 48 48"><rect x="20" y="28" width="8" height="14" rx="3" fill="#c99366" stroke="${tt}" stroke-width="3"/><circle cx="24" cy="20" r="13" fill="#5cc985" stroke="${tt}" stroke-width="3"/><circle cx="19" cy="16" r="3" fill="#fff" opacity=".5"/></svg>`,Vg=`<svg viewBox="0 0 48 48"><ellipse cx="24" cy="31" rx="10" ry="8" fill="#ff8fab" stroke="${tt}" stroke-width="3"/><circle cx="13" cy="20" r="4.5" fill="#ff8fab" stroke="${tt}" stroke-width="3"/><circle cx="20" cy="13" r="4.5" fill="#ff8fab" stroke="${tt}" stroke-width="3"/><circle cx="28" cy="13" r="4.5" fill="#ff8fab" stroke="${tt}" stroke-width="3"/><circle cx="35" cy="20" r="4.5" fill="#ff8fab" stroke="${tt}" stroke-width="3"/></svg>`,V6=`<svg viewBox="0 0 48 48"><path d="M8 40 V20 Q24 4 40 20 V40" fill="none" stroke="${tt}" stroke-width="4" stroke-linecap="round"/><path d="M8 40 V20 Q24 4 40 20 V40" fill="none" stroke="#ff9f68" stroke-width="2"/><path d="M16 40 V26 M24 40 V22 M32 40 V26" stroke="${tt}" stroke-width="3" stroke-linecap="round"/></svg>`,Ug="/cozy-preview/assets/_pop~cada-mouse-DI1-rdPA.webp",U6=Object.freeze(Object.defineProperty({__proto__:null,default:Ug},Symbol.toStringTag,{value:"Module"})),Qg="/cozy-preview/assets/_pop~quinn-pup-BNjRkBlA.webp",Q6=Object.freeze(Object.defineProperty({__proto__:null,default:Qg},Symbol.toStringTag,{value:"Module"})),Ng="/cozy-preview/assets/_pop~sloane-snail-B9PsYK5P.webp",N6=Object.freeze(Object.defineProperty({__proto__:null,default:Ng},Symbol.toStringTag,{value:"Module"})),cn="#5a3d5c",Ae=`stroke="${cn}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`,oa='<ellipse cx="50" cy="97" rx="34" ry="3" fill="#000" opacity=".12"/>',q6=`<svg viewBox="0 0 40 30"><path d="M4 30 V16 Q4 2 20 2 Q36 2 36 16 V30 Z" fill="#3b2a3d" ${Ae}/><circle cx="14" cy="18" r="1.6" fill="#fff" opacity=".8"/><circle cx="22" cy="18" r="1.6" fill="#fff" opacity=".8"/></svg>`,F6=`<svg viewBox="0 0 48 30"><path d="M4 27 Q10 22 22 23 L42 23 Q46 27 42 28 H6 Z" fill="#cdeccf" ${Ae}/><circle cx="26" cy="15" r="11" fill="#ffb3c6" ${Ae}/><path d="M26 15 m-5 0 a5 5 0 1 1 5 5" fill="none" ${Ae}/><path d="M8 23 L5 13 M12 23 L12 13" ${Ae}/></svg>`,j6=`<svg viewBox="0 0 30 30"><path d="M15 2 l3.6 8 8.4 1 -6.3 5.8 1.8 8.4 -7.5 -4.4 -7.5 4.4 1.8 -8.4 L3 11 l8.4 -1z" fill="#fff3b0" ${Ae}/></svg>`,Z6=`<svg viewBox="0 0 30 22"><ellipse cx="15" cy="13" rx="13" ry="8" fill="#e6b88a" ${Ae}/><circle cx="10" cy="11" r="1.8" fill="${cn}"/><circle cx="18" cy="14" r="1.8" fill="${cn}"/><circle cx="16" cy="9" r="1.5" fill="${cn}"/></svg>`,G6=`<svg viewBox="0 0 30 28"><path d="M15 26 C3 18 1 10 6 5 C10 1 14 4 15 7 C16 4 20 1 24 5 C29 10 27 18 15 26 Z" fill="#ffc8dd" ${Ae}/></svg>`,Ja=[{name:"Cada",room:"living",x:150,y:382,w:40,h:30,taps:3,spot:q6,hello:"Squeak! Hi Cada!",item:{kind:"egg:cada-mouse",name:"Cada's Mouse",cat:"secrets",w:80,holdable:!0,svg:`${oa}<path d="M78 74 Q96 68 92 52" stroke="#ff9bb5" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="54" cy="76" rx="28" ry="18" fill="#d6d6e8" ${Ae}/><circle cx="28" cy="40" r="13" fill="#d6d6e8" ${Ae}/><circle cx="62" cy="38" r="13" fill="#d6d6e8" ${Ae}/><circle cx="28" cy="40" r="7" fill="#ffc8dd"/><circle cx="62" cy="38" r="7" fill="#ffc8dd"/><circle cx="45" cy="56" r="20" fill="#e4e4f2" ${Ae}/><text x="50" y="96" font-size="11" font-weight="900" text-anchor="middle" fill="${cn}">C</text>`}},{name:"Sloane",room:"living",x:2290,y:383,w:48,h:30,taps:3,spot:F6,hello:"Hi Sloane! ✨",item:{kind:"egg:sloane-snail",name:"Sloane's Rainbow Snail",cat:"secrets",w:110,holdable:!0,svg:`${oa}<path d="M6 92 Q14 80 36 82 L84 82 Q94 90 84 94 H10 Z" fill="#cdeccf" ${Ae}/><circle cx="56" cy="52" r="32" fill="#ff8fab" ${Ae}/><circle cx="56" cy="52" r="24" fill="#ffd166"/><circle cx="56" cy="52" r="17" fill="#80ed99"/><circle cx="56" cy="52" r="10" fill="#8ecae6"/><circle cx="56" cy="52" r="4" fill="#c9a0dc"/><circle cx="56" cy="52" r="32" fill="none" ${Ae}/><path d="M14 82 L8 60 M24 82 L24 60" ${Ae}/><circle cx="8" cy="58" r="4" fill="${cn}"/><circle cx="24" cy="58" r="4" fill="${cn}"/>`}},{name:"Chloe",room:"bedroom",x:2230,y:92,w:30,h:30,taps:5,spot:j6,item:{kind:"egg:chloe-starlamp",name:"Chloe's Star Lamp",cat:"secrets",w:100,holdable:!0,svg:`${oa}<circle cx="50" cy="38" r="34" fill="#fff3b0" opacity=".6"/><path d="M50 6 l8 17 19 2.5 -14 13 4 19 -17 -9.5 -17 9.5 4 -19 -14 -13 19 -2.5z" fill="#ffd166" ${Ae}/><rect x="46" y="66" width="8" height="22" rx="4" fill="#c9a0dc" ${Ae}/><ellipse cx="50" cy="90" rx="22" ry="6" fill="#b388d6" ${Ae}/><text x="50" y="93" font-size="8" font-weight="900" text-anchor="middle" fill="#fff">CHLOE</text>`}},{name:"Quinn",room:"kitchen",x:80,y:588,w:30,h:22,taps:4,spot:Z6,hello:"Woof! Hi Quinn!",item:{kind:"egg:quinn-pup",name:"Quinn's Cookie Pup",cat:"secrets",w:110,holdable:!0,svg:`${oa}<ellipse cx="56" cy="76" rx="30" ry="20" fill="#e6b88a" ${Ae}/><circle cx="50" cy="44" r="27" fill="#f2d0a4" ${Ae}/><ellipse cx="24" cy="46" rx="10" ry="17" fill="#b07d54" ${Ae}/><ellipse cx="76" cy="46" rx="10" ry="17" fill="#b07d54" ${Ae}/><circle cx="84" cy="80" r="10" fill="#e6b88a" ${Ae}/><circle cx="81" cy="78" r="1.8" fill="${cn}"/><circle cx="87" cy="82" r="1.8" fill="${cn}"/><text x="50" y="30" font-size="10" font-weight="900" text-anchor="middle" fill="${cn}">Q</text>`}},{name:"Reagan",room:"salon",x:2300,y:352,w:30,h:28,taps:5,spot:G6,item:{kind:"egg:reagan-frame",name:"Reagan's Frame",cat:"secrets",w:120,wall:!0,svg:`<rect x="8" y="10" width="84" height="84" rx="16" fill="#ff8fab" ${Ae}/><rect x="18" y="20" width="64" height="64" rx="10" fill="#fff3f7" ${Ae}/><text x="50" y="72" font-size="52" font-weight="900" text-anchor="middle" fill="#e879c6" stroke="${cn}" stroke-width="2.5">R</text><circle cx="14" cy="16" r="6" fill="#ffd166" ${Ae}/><circle cx="86" cy="88" r="6" fill="#ffd166" ${Ae}/><path d="M76 24 l2 4 4 .5 -3 3 .7 4 -3.7 -2 -3.7 2 .7 -4 -3 -3 4 -.5z" fill="#ffd166"/>`}}],Y6=Ja.map(e=>({...e.item,rooms:["any"],secret:e.name})),qg=_t("cozy-secrets"),Kl=()=>{try{return new Set(JSON.parse(localStorage.getItem(qg)??"[]"))}catch{return new Set}},K6=e=>{try{localStorage.setItem(qg,JSON.stringify([...e]))}catch{}};function X6(e){const t=document.createElement("div");t.className="eggs",e.world.appendChild(t);const n=new Map;for(const o of Ja){const i=document.createElement("div");i.className="eggspot",i.dataset.egg=o.name,i.style.left=(o.x-o.w/2)/e.roomW*100+"%",i.style.top=(o.y-o.h)/e.roomH*100+"%",i.style.width=o.w/e.roomW*100+"%",i.style.height=o.h/e.roomH*100+"%",i.innerHTML=o.spot,t.appendChild(i),i.addEventListener("pointerdown",r=>r.stopPropagation()),i.addEventListener("click",r=>{r.stopPropagation();const a=Date.now(),l=n.get(o.name)??{n:0,t:0};if(l.n=a-l.t<1500?l.n+1:1,l.t=a,n.set(o.name,l),i.classList.remove("poke"),i.offsetWidth,i.classList.add("poke"),e.tap(),l.n<o.taps)return;l.n=0;const c=Kl(),d=!c.has(o.name);c.add(o.name),K6(c),J6(o,i),e.sparkle(),e.onFound(o.name,d)})}const s=()=>{const o=e.currentRoom();t.querySelectorAll(".eggspot").forEach(i=>{i.style.display=Ja.find(r=>r.name===i.dataset.egg).room===o?"":"none"})};return s(),{update:s}}const Kh=Object.assign({"../assets/art/living/_pop~cada-mouse.webp":Ug,"../assets/art/living/_pop~quinn-pup.webp":Qg,"../assets/art/living/_pop~sloane-snail.webp":Ng}),Fg={};for(const e in Kh)Fg["egg:"+e.split("_pop~").pop().slice(0,-5)]=Kh[e];function J6(e,t){if(e.hello){const s=document.createElement("div");s.className="eggpop";const o=Xf()?Fg[e.item.kind]:void 0;if(s.innerHTML=`<div class="eggcritter"><svg viewBox="0 0 100 100">${e.item.svg}</svg></div><div class="bubble">${e.hello}</div>`,o){const i=s.querySelector(".eggcritter"),r=i.innerHTML,a=new Image;a.alt="",a.className="eggpic",a.onerror=()=>{i.innerHTML=r},a.src=o,i.replaceChildren(a)}t.appendChild(s),setTimeout(()=>s.remove(),3200)}const n=document.createElement("div");n.className="eggbanner",n.innerHTML=`<span class="sp">✨</span><span class="nm">${[...e.name].map((s,o)=>`<i style="animation-delay:${o*70}ms">${s}</i>`).join("")}</span><span class="sp">✨</span>`,document.body.appendChild(n),setTimeout(()=>n.classList.add("out"),2600),setTimeout(()=>n.remove(),3100),jg()}function jg(e=70){const t=["#ff8fab","#ffd166","#8ecae6","#80ed99","#c9a0dc","#ff9f68"],n=document.createElement("div");n.className="confetti",document.body.appendChild(n);for(let s=0;s<e;s++){const o=document.createElement("i");o.style.left=Math.random()*100+"vw",o.style.background=t[s%t.length],o.style.animationDelay=Math.random()*.5+"s",o.style.animationDuration=1.6+Math.random()*1.2+"s",o.style.setProperty("--r",Math.random()*720-360+"deg"),o.style.setProperty("--dx",Math.random()*160-80+"px"),s%3===0&&(o.style.borderRadius="50%"),n.appendChild(o)}setTimeout(()=>n.remove(),3600)}const ek=`[
  {
    "type": "item",
    "slug": "comfy-armchair",
    "name": "Comfy Chair",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "svg": "living/comfy-armchair.svg",
    "widthUnits": 161.7,
    "heightUnits": 162.5,
    "gameW": 161.7,
    "viewBox": [
      1.0,
      2.5,
      98.0,
      98.5
    ]
  },
  {
    "type": "item",
    "slug": "daisy-rug",
    "name": "Daisy Rug",
    "room": "living",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "svg": "living/daisy-rug.svg",
    "widthUnits": 306.0,
    "heightUnits": 108.0,
    "gameW": 306.0,
    "viewBox": [
      -1.0,
      64.0,
      102.0,
      36.0
    ]
  },
  {
    "type": "item",
    "slug": "monstera-plant",
    "name": "Big Leaf Plant",
    "room": "living",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "svg": "living/monstera-plant.svg",
    "widthUnits": 158.2,
    "heightUnits": 145.6,
    "gameW": 158.2,
    "viewBox": [
      -6.5,
      -3.0,
      113.0,
      104.0
    ]
  },
  {
    "type": "item",
    "slug": "canopy-bed",
    "name": "Canopy Bed",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "svg": "bedroom/canopy-bed.svg",
    "widthUnits": 294.0,
    "heightUnits": 294.0,
    "gameW": 294.0,
    "viewBox": [
      1.0,
      3.0,
      98.0,
      98.0
    ]
  },
  {
    "type": "item",
    "slug": "cat-bed",
    "name": "Cat Bed",
    "room": "bedroom",
    "category": "pets",
    "tag": "pet",
    "size": "medium",
    "svg": "bedroom/cat-bed.svg",
    "widthUnits": 112.8,
    "heightUnits": 91.2,
    "gameW": 112.8,
    "viewBox": [
      3.0,
      25.0,
      94.0,
      76.0
    ]
  },
  {
    "type": "item",
    "slug": "moon-night-light",
    "name": "Moon Night-Light",
    "room": "bedroom",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "svg": "bedroom/moon-night-light.svg",
    "widthUnits": 57.7,
    "heightUnits": 70.0,
    "gameW": 57.7,
    "holdable": true,
    "viewBox": [
      7.0,
      1.0,
      82.5,
      100.0
    ]
  },
  {
    "type": "item",
    "slug": "dino-plush",
    "name": "Dino Plushie",
    "room": "bedroom",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "svg": "bedroom/dino-plush.svg",
    "widthUnits": 78.3,
    "heightUnits": 90.9,
    "gameW": 78.3,
    "holdable": true,
    "viewBox": [
      11.0,
      0.0,
      87.0,
      101.0
    ]
  },
  {
    "type": "item",
    "slug": "happy-fridge",
    "name": "Happy Fridge",
    "room": "kitchen",
    "category": "furniture",
    "tag": "appliance",
    "size": "large",
    "svg": "kitchen/happy-fridge.svg",
    "widthUnits": 132.6,
    "heightUnits": 170.0,
    "gameW": 132.6,
    "viewBox": [
      11.0,
      1.0,
      78.0,
      100.0
    ]
  },
  {
    "type": "item",
    "slug": "toaster",
    "name": "Toaster",
    "room": "kitchen",
    "category": "decor",
    "tag": "appliance",
    "size": "small",
    "svg": "kitchen/toaster.svg",
    "widthUnits": 70.4,
    "heightUnits": 73.6,
    "gameW": 70.4,
    "holdable": true,
    "viewBox": [
      9.0,
      9.0,
      88.0,
      92.0
    ]
  },
  {
    "type": "item",
    "slug": "fruit-bowl",
    "name": "Fruit Bowl",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "svg": "kitchen/fruit-bowl.svg",
    "widthUnits": 75.2,
    "heightUnits": 70.0,
    "gameW": 75.2,
    "holdable": true,
    "viewBox": [
      3.0,
      13.5,
      94.0,
      87.5
    ]
  },
  {
    "type": "item",
    "slug": "coffee-table",
    "name": "Coffee Table",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "svg": "living/coffee-table.svg",
    "widthUnits": 159.8,
    "heightUnits": 102.0,
    "gameW": 159.8,
    "viewBox": [
      3.0,
      41.0,
      94.0,
      60.0
    ]
  },
  {
    "type": "item",
    "slug": "bean-bag",
    "name": "Bean Bag",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "svg": "living/bean-bag.svg",
    "widthUnits": 112.8,
    "heightUnits": 87.6,
    "gameW": 112.8,
    "viewBox": [
      3.0,
      28.0,
      94.0,
      73.0
    ]
  },
  {
    "type": "item",
    "slug": "pouf",
    "name": "Pouf",
    "room": "living",
    "category": "furniture",
    "tag": "seating",
    "size": "small",
    "svg": "living/pouf.svg",
    "widthUnits": 62.4,
    "heightUnits": 52.0,
    "gameW": 62.4,
    "viewBox": [
      11.0,
      36.0,
      78.0,
      65.0
    ]
  },
  {
    "type": "item",
    "slug": "rocking-chair",
    "name": "Rocking Chair",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "svg": "living/rocking-chair.svg",
    "widthUnits": 137.2,
    "heightUnits": 136.5,
    "gameW": 137.2,
    "viewBox": [
      1.0,
      3.5,
      98.0,
      97.5
    ]
  },
  {
    "type": "item",
    "slug": "cubby-shelf",
    "name": "Cubby Shelf",
    "room": "living",
    "category": "furniture",
    "tag": "storage",
    "size": "medium",
    "svg": "living/cubby-shelf.svg",
    "widthUnits": 159.8,
    "heightUnits": 125.8,
    "gameW": 159.8,
    "viewBox": [
      3.0,
      27.0,
      94.0,
      74.0
    ]
  },
  {
    "type": "item",
    "slug": "piano",
    "name": "Piano",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "svg": "living/piano.svg",
    "widthUnits": 186.2,
    "heightUnits": 174.8,
    "gameW": 186.2,
    "viewBox": [
      1.0,
      9.0,
      98.0,
      92.0
    ]
  },
  {
    "type": "item",
    "slug": "fireplace",
    "name": "Fireplace",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "svg": "living/fireplace.svg",
    "widthUnits": 204.0,
    "heightUnits": 180.0,
    "gameW": 204.0,
    "viewBox": [
      -1.0,
      11.0,
      102.0,
      90.0
    ]
  },
  {
    "type": "item",
    "slug": "tv-stand",
    "name": "TV Stand",
    "room": "living",
    "category": "furniture",
    "tag": "storage",
    "size": "medium",
    "svg": "living/tv-stand.svg",
    "widthUnits": 176.4,
    "heightUnits": 90.0,
    "gameW": 176.4,
    "viewBox": [
      1.0,
      51.0,
      98.0,
      50.0
    ]
  },
  {
    "type": "item",
    "slug": "arc-floor-lamp",
    "name": "Arc Lamp",
    "room": "living",
    "category": "decor",
    "tag": "lighting",
    "size": "medium",
    "svg": "living/arc-floor-lamp.svg",
    "widthUnits": 135.0,
    "heightUnits": 146.2,
    "gameW": 135.0,
    "viewBox": [
      3.0,
      3.5,
      90.0,
      97.5
    ]
  },
  {
    "type": "item",
    "slug": "string-lights",
    "name": "String Lights",
    "room": "living",
    "category": "decor",
    "tag": "lighting",
    "size": "large",
    "svg": "living/string-lights.svg",
    "widthUnits": 262.6,
    "heightUnits": 68.9,
    "gameW": 262.6,
    "wall": true,
    "viewBox": [
      -0.5,
      17.5,
      101.0,
      26.5
    ]
  },
  {
    "type": "item",
    "slug": "tassel-rug",
    "name": "Tassel Rug",
    "room": "living",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "svg": "living/tassel-rug.svg",
    "widthUnits": 294.0,
    "heightUnits": 100.5,
    "gameW": 294.0,
    "viewBox": [
      1.0,
      67.0,
      98.0,
      33.5
    ]
  },
  {
    "type": "item",
    "slug": "rainbow-rug",
    "name": "Rainbow Rug",
    "room": "living",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "svg": "living/rainbow-rug.svg",
    "widthUnits": 254.8,
    "heightUnits": 66.3,
    "gameW": 254.8,
    "viewBox": [
      1.0,
      68.5,
      98.0,
      25.5
    ]
  },
  {
    "type": "item",
    "slug": "rainbow-wall-art",
    "name": "Rainbow Art",
    "room": "living",
    "category": "decor",
    "tag": "wall-art",
    "size": "medium",
    "svg": "living/rainbow-wall-art.svg",
    "widthUnits": 130.2,
    "heightUnits": 67.2,
    "gameW": 130.2,
    "wall": true,
    "viewBox": [
      -3.5,
      27.0,
      108.5,
      56.0
    ]
  },
  {
    "type": "item",
    "slug": "wall-shelf",
    "name": "Wall Shelf",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "svg": "living/wall-shelf.svg",
    "widthUnits": 156.8,
    "heightUnits": 100.0,
    "gameW": 156.8,
    "wall": true,
    "viewBox": [
      1.0,
      14.5,
      98.0,
      62.5
    ]
  },
  {
    "type": "item",
    "slug": "globe",
    "name": "Globe",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "svg": "living/globe.svg",
    "widthUnits": 49.7,
    "heightUnits": 63.7,
    "gameW": 49.7,
    "holdable": true,
    "viewBox": [
      9.0,
      10.0,
      71.0,
      91.0
    ]
  },
  {
    "type": "item",
    "slug": "tulip-vase",
    "name": "Tulip Vase",
    "room": "living",
    "category": "plants",
    "tag": "plant",
    "size": "small",
    "svg": "living/tulip-vase.svg",
    "widthUnits": 44.8,
    "heightUnits": 76.4,
    "gameW": 44.8,
    "holdable": true,
    "viewBox": [
      22.0,
      5.5,
      56.0,
      95.5
    ]
  },
  {
    "type": "item",
    "slug": "fiddle-leaf-fig",
    "name": "Fig Tree",
    "room": "living",
    "category": "plants",
    "tag": "plant",
    "size": "large",
    "svg": "living/fiddle-leaf-fig.svg",
    "widthUnits": 118.8,
    "heightUnits": 195.7,
    "gameW": 118.8,
    "viewBox": [
      18.5,
      -2.0,
      62.5,
      103.0
    ]
  },
  {
    "type": "item",
    "slug": "hanging-planter",
    "name": "Hanging Plant",
    "room": "living",
    "category": "plants",
    "tag": "plant",
    "size": "small",
    "svg": "living/hanging-planter.svg",
    "widthUnits": 67.0,
    "heightUnits": 98.0,
    "gameW": 67.0,
    "wall": true,
    "viewBox": [
      17.0,
      -2.5,
      67.0,
      98.0
    ]
  },
  {
    "type": "item",
    "slug": "snake-plant",
    "name": "Snake Plant",
    "room": "living",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "svg": "living/snake-plant.svg",
    "widthUnits": 68.2,
    "heightUnits": 103.4,
    "gameW": 68.2,
    "viewBox": [
      19.0,
      7.0,
      62.0,
      94.0
    ]
  },
  {
    "type": "item",
    "slug": "succulent-trio",
    "name": "Succulents",
    "room": "living",
    "category": "plants",
    "tag": "plant",
    "size": "small",
    "svg": "living/succulent-trio.svg",
    "widthUnits": 81.0,
    "heightUnits": 66.2,
    "gameW": 81.0,
    "holdable": true,
    "viewBox": [
      5.0,
      27.5,
      90.0,
      73.5
    ]
  },
  {
    "type": "item",
    "slug": "throw-pillow",
    "name": "Pillow",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "svg": "living/throw-pillow.svg",
    "widthUnits": 53.4,
    "heightUnits": 52.2,
    "gameW": 53.4,
    "holdable": true,
    "viewBox": [
      5.5,
      14.0,
      89.0,
      87.0
    ]
  },
  {
    "type": "item",
    "slug": "blanket-basket",
    "name": "Blanket Basket",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "svg": "living/blanket-basket.svg",
    "widthUnits": 77.4,
    "heightUnits": 72.9,
    "gameW": 77.4,
    "viewBox": [
      7.0,
      20.0,
      86.0,
      81.0
    ]
  },
  {
    "type": "item",
    "slug": "building-blocks",
    "name": "Blocks",
    "room": "living",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "svg": "living/building-blocks.svg",
    "widthUnits": 69.0,
    "heightUnits": 63.0,
    "gameW": 69.0,
    "holdable": true,
    "viewBox": [
      5.0,
      17.0,
      92.0,
      84.0
    ]
  },
  {
    "type": "item",
    "slug": "toy-car",
    "name": "Toy Car",
    "room": "living",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "svg": "living/toy-car.svg",
    "widthUnits": 65.8,
    "heightUnits": 54.6,
    "gameW": 65.8,
    "holdable": true,
    "viewBox": [
      3.0,
      23.0,
      94.0,
      78.0
    ]
  },
  {
    "type": "item",
    "slug": "rocking-horse",
    "name": "Rocking Horse",
    "room": "living",
    "category": "decor",
    "tag": "toy",
    "size": "medium",
    "svg": "living/rocking-horse.svg",
    "widthUnits": 128.7,
    "heightUnits": 127.4,
    "gameW": 128.7,
    "viewBox": [
      0.5,
      3.0,
      99.0,
      98.0
    ]
  },
  {
    "type": "item",
    "slug": "popcorn",
    "name": "Popcorn",
    "room": "living",
    "category": "food",
    "tag": "food",
    "size": "small",
    "svg": "living/popcorn.svg",
    "widthUnits": 41.8,
    "heightUnits": 50.9,
    "gameW": 41.8,
    "holdable": true,
    "viewBox": [
      12.0,
      8.5,
      76.0,
      92.5
    ]
  },
  {
    "type": "item",
    "slug": "bird-cage",
    "name": "Birdie",
    "room": "living",
    "category": "pets",
    "tag": "pet",
    "size": "medium",
    "svg": "living/bird-cage.svg",
    "widthUnits": 99.0,
    "heightUnits": 111.7,
    "gameW": 99.0,
    "viewBox": [
      5.0,
      -0.5,
      90.0,
      101.5
    ]
  },
  {
    "type": "item",
    "slug": "turtle",
    "name": "Turtle",
    "room": "living",
    "category": "pets",
    "tag": "pet",
    "size": "small",
    "svg": "living/turtle.svg",
    "widthUnits": 67.9,
    "heightUnits": 46.2,
    "gameW": 67.9,
    "holdable": true,
    "viewBox": [
      1.0,
      35.0,
      97.0,
      66.0
    ]
  },
  {
    "type": "item",
    "slug": "aquarium",
    "name": "Fish Tank",
    "room": "living",
    "category": "pets",
    "tag": "pet",
    "size": "medium",
    "svg": "living/aquarium.svg",
    "widthUnits": 163.2,
    "heightUnits": 134.4,
    "gameW": 163.2,
    "viewBox": [
      -1.0,
      17.0,
      102.0,
      84.0
    ]
  },
  {
    "type": "item",
    "slug": "bunk-bed",
    "name": "Bunk Bed",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "svg": "bedroom/bunk-bed.svg",
    "widthUnits": 294.0,
    "heightUnits": 300.0,
    "gameW": 294.0,
    "viewBox": [
      1.0,
      1.0,
      98.0,
      100.0
    ]
  },
  {
    "type": "item",
    "slug": "dresser",
    "name": "Dresser",
    "room": "bedroom",
    "category": "furniture",
    "tag": "storage",
    "size": "medium",
    "svg": "bedroom/dresser.svg",
    "widthUnits": 141.0,
    "heightUnits": 126.0,
    "gameW": 141.0,
    "viewBox": [
      3.0,
      17.0,
      94.0,
      84.0
    ]
  },
  {
    "type": "item",
    "slug": "nightstand",
    "name": "Nightstand",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "small",
    "svg": "bedroom/nightstand.svg",
    "widthUnits": 69.7,
    "heightUnits": 59.5,
    "gameW": 69.7,
    "viewBox": [
      9.0,
      31.0,
      82.0,
      70.0
    ]
  },
  {
    "type": "item",
    "slug": "wardrobe",
    "name": "Wardrobe",
    "room": "bedroom",
    "category": "furniture",
    "tag": "storage",
    "size": "medium",
    "svg": "bedroom/wardrobe.svg",
    "widthUnits": 150.5,
    "heightUnits": 178.5,
    "gameW": 150.5,
    "viewBox": [
      7.0,
      -1.0,
      86.0,
      102.0
    ]
  },
  {
    "type": "item",
    "slug": "desk",
    "name": "Desk",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "svg": "bedroom/desk.svg",
    "widthUnits": 166.6,
    "heightUnits": 166.6,
    "gameW": 166.6,
    "viewBox": [
      1.0,
      3.0,
      98.0,
      98.0
    ]
  },
  {
    "type": "item",
    "slug": "toy-chest",
    "name": "Toy Chest",
    "room": "bedroom",
    "category": "furniture",
    "tag": "storage",
    "size": "medium",
    "svg": "bedroom/toy-chest.svg",
    "widthUnits": 126.0,
    "heightUnits": 114.8,
    "gameW": 126.0,
    "viewBox": [
      5.0,
      19.0,
      90.0,
      82.0
    ]
  },
  {
    "type": "item",
    "slug": "play-tent",
    "name": "Play Tent",
    "room": "bedroom",
    "category": "decor",
    "tag": "toy",
    "size": "large",
    "svg": "bedroom/play-tent.svg",
    "widthUnits": 180.0,
    "heightUnits": 200.0,
    "gameW": 180.0,
    "viewBox": [
      5.0,
      1.0,
      90.0,
      100.0
    ]
  },
  {
    "type": "item",
    "slug": "egg-chair",
    "name": "Swing Chair",
    "room": "bedroom",
    "category": "furniture",
    "tag": "seating",
    "size": "medium",
    "svg": "bedroom/egg-chair.svg",
    "widthUnits": 126.0,
    "heightUnits": 154.5,
    "gameW": 126.0,
    "viewBox": [
      9.0,
      -2.0,
      84.0,
      103.0
    ]
  },
  {
    "type": "item",
    "slug": "alarm-clock",
    "name": "Alarm Clock",
    "room": "bedroom",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "svg": "bedroom/alarm-clock.svg",
    "widthUnits": 40.7,
    "heightUnits": 51.2,
    "gameW": 40.7,
    "holdable": true,
    "viewBox": [
      13.0,
      8.0,
      74.0,
      93.0
    ]
  },
  {
    "type": "item",
    "slug": "lava-lamp",
    "name": "Lava Lamp",
    "room": "bedroom",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "svg": "bedroom/lava-lamp.svg",
    "widthUnits": 33.0,
    "heightUnits": 50.0,
    "gameW": 33.0,
    "holdable": true,
    "viewBox": [
      17.0,
      1.0,
      66.0,
      100.0
    ]
  },
  {
    "type": "item",
    "slug": "paper-lantern",
    "name": "Paper Lantern",
    "room": "bedroom",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "svg": "bedroom/paper-lantern.svg",
    "widthUnits": 91.8,
    "heightUnits": 98.5,
    "gameW": 91.8,
    "wall": true,
    "viewBox": [
      -1.0,
      -2.5,
      102.0,
      109.5
    ]
  },
  {
    "type": "item",
    "slug": "heart-rug",
    "name": "Heart Rug",
    "room": "bedroom",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "svg": "bedroom/heart-rug.svg",
    "widthUnits": 217.8,
    "heightUnits": 77.0,
    "gameW": 217.8,
    "viewBox": [
      0.5,
      65.0,
      99.0,
      35.0
    ]
  },
  {
    "type": "item",
    "slug": "cloud-rug",
    "name": "Cloud Rug",
    "room": "bedroom",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "svg": "bedroom/cloud-rug.svg",
    "widthUnits": 258.7,
    "heightUnits": 98.8,
    "gameW": 258.7,
    "viewBox": [
      1.5,
      63.0,
      99.5,
      38.0
    ]
  },
  {
    "type": "item",
    "slug": "cloud-shelf",
    "name": "Cloud Shelf",
    "room": "bedroom",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "svg": "bedroom/cloud-shelf.svg",
    "widthUnits": 118.2,
    "heightUnits": 60.6,
    "gameW": 118.2,
    "wall": true,
    "viewBox": [
      0.5,
      20.5,
      98.5,
      50.5
    ]
  },
  {
    "type": "item",
    "slug": "star-mobile",
    "name": "Star Mobile",
    "room": "bedroom",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "svg": "bedroom/star-mobile.svg",
    "widthUnits": 102.3,
    "heightUnits": 105.1,
    "gameW": 102.3,
    "wall": true,
    "viewBox": [
      3.5,
      -2.5,
      93.0,
      95.5
    ]
  },
  {
    "type": "item",
    "slug": "cork-board",
    "name": "Pin Board",
    "room": "bedroom",
    "category": "decor",
    "tag": "wall-art",
    "size": "medium",
    "svg": "bedroom/cork-board.svg",
    "widthUnits": 127.4,
    "heightUnits": 98.8,
    "gameW": 127.4,
    "wall": true,
    "viewBox": [
      1.0,
      11.0,
      98.0,
      76.0
    ]
  },
  {
    "type": "item",
    "slug": "bunny-slippers",
    "name": "Bunny Slippers",
    "room": "bedroom",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "svg": "bedroom/bunny-slippers.svg",
    "widthUnits": 54.0,
    "heightUnits": 45.6,
    "gameW": 54.0,
    "holdable": true,
    "viewBox": [
      5.0,
      25.0,
      90.0,
      76.0
    ]
  },
  {
    "type": "item",
    "slug": "book-stack",
    "name": "Books",
    "room": "bedroom",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "svg": "bedroom/book-stack.svg",
    "widthUnits": 47.3,
    "heightUnits": 38.5,
    "gameW": 47.3,
    "holdable": true,
    "viewBox": [
      7.0,
      31.0,
      86.0,
      70.0
    ]
  },
  {
    "type": "item",
    "slug": "piggy-bank",
    "name": "Piggy Bank",
    "room": "bedroom",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "svg": "bedroom/piggy-bank.svg",
    "widthUnits": 52.8,
    "heightUnits": 51.6,
    "gameW": 52.8,
    "holdable": true,
    "viewBox": [
      9.0,
      15.0,
      88.0,
      86.0
    ]
  },
  {
    "type": "item",
    "slug": "doll-house",
    "name": "Doll House",
    "room": "bedroom",
    "category": "decor",
    "tag": "toy",
    "size": "medium",
    "svg": "bedroom/doll-house.svg",
    "widthUnits": 109.2,
    "heightUnits": 131.6,
    "gameW": 109.2,
    "viewBox": [
      11.0,
      7.0,
      78.0,
      94.0
    ]
  },
  {
    "type": "item",
    "slug": "toy-robot",
    "name": "Robot",
    "room": "bedroom",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "svg": "bedroom/toy-robot.svg",
    "widthUnits": 60.2,
    "heightUnits": 72.4,
    "gameW": 60.2,
    "holdable": true,
    "viewBox": [
      7.0,
      -2.5,
      86.0,
      103.5
    ]
  },
  {
    "type": "item",
    "slug": "unicorn-plush",
    "name": "Unicorn Plushie",
    "room": "bedroom",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "svg": "bedroom/unicorn-plush.svg",
    "widthUnits": 66.3,
    "heightUnits": 90.1,
    "gameW": 66.3,
    "holdable": true,
    "viewBox": [
      11.0,
      -5.0,
      78.0,
      106.0
    ]
  },
  {
    "type": "item",
    "slug": "toy-train",
    "name": "Toy Train",
    "room": "bedroom",
    "category": "decor",
    "tag": "toy",
    "size": "medium",
    "svg": "bedroom/toy-train.svg",
    "widthUnits": 114.4,
    "heightUnits": 115.0,
    "gameW": 114.4,
    "viewBox": [
      1.0,
      -3.5,
      104.0,
      104.5
    ]
  },
  {
    "type": "item",
    "slug": "plant-stand",
    "name": "Plant Stand",
    "room": "bedroom",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "svg": "bedroom/plant-stand.svg",
    "widthUnits": 78.1,
    "heightUnits": 107.8,
    "gameW": 78.1,
    "viewBox": [
      14.5,
      3.0,
      71.0,
      98.0
    ]
  },
  {
    "type": "item",
    "slug": "daisy-pot",
    "name": "Daisy Pot",
    "room": "bedroom",
    "category": "plants",
    "tag": "plant",
    "size": "small",
    "svg": "bedroom/daisy-pot.svg",
    "widthUnits": 37.7,
    "heightUnits": 57.2,
    "gameW": 37.7,
    "holdable": true,
    "viewBox": [
      21.0,
      13.0,
      58.0,
      88.0
    ]
  },
  {
    "type": "item",
    "slug": "hamster-cage",
    "name": "Hamster House",
    "room": "bedroom",
    "category": "pets",
    "tag": "pet",
    "size": "medium",
    "svg": "bedroom/hamster-cage.svg",
    "widthUnits": 112.8,
    "heightUnits": 119.4,
    "gameW": 112.8,
    "viewBox": [
      3.0,
      1.5,
      94.0,
      99.5
    ]
  },
  {
    "type": "item",
    "slug": "guinea-pig",
    "name": "Guinea Pig",
    "room": "bedroom",
    "category": "pets",
    "tag": "pet",
    "size": "small",
    "svg": "bedroom/guinea-pig.svg",
    "widthUnits": 51.6,
    "heightUnits": 41.7,
    "gameW": 51.6,
    "holdable": true,
    "viewBox": [
      9.0,
      31.5,
      86.0,
      69.5
    ]
  },
  {
    "type": "item",
    "slug": "kitchen-counter",
    "name": "Counter",
    "room": "kitchen",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "svg": "kitchen/kitchen-counter.svg",
    "widthUnits": 166.6,
    "heightUnits": 146.2,
    "gameW": 166.6,
    "viewBox": [
      1.0,
      15.0,
      98.0,
      86.0
    ]
  },
  {
    "type": "item",
    "slug": "kitchen-sink",
    "name": "Sink",
    "room": "kitchen",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "svg": "kitchen/kitchen-sink.svg",
    "widthUnits": 166.6,
    "heightUnits": 162.3,
    "gameW": 166.6,
    "viewBox": [
      1.0,
      5.5,
      98.0,
      95.5
    ]
  },
  {
    "type": "item",
    "slug": "bar-stool",
    "name": "Bar Stool",
    "room": "kitchen",
    "category": "furniture",
    "tag": "seating",
    "size": "small",
    "svg": "kitchen/bar-stool.svg",
    "widthUnits": 52.8,
    "heightUnits": 68.8,
    "gameW": 52.8,
    "viewBox": [
      17.0,
      15.0,
      66.0,
      86.0
    ]
  },
  {
    "type": "item",
    "slug": "high-chair",
    "name": "High Chair",
    "room": "kitchen",
    "category": "furniture",
    "tag": "furniture",
    "size": "small",
    "svg": "kitchen/high-chair.svg",
    "widthUnits": 88.0,
    "heightUnits": 99.0,
    "gameW": 88.0,
    "viewBox": [
      7.0,
      11.0,
      80.0,
      90.0
    ]
  },
  {
    "type": "item",
    "slug": "china-hutch",
    "name": "Dish Cabinet",
    "room": "kitchen",
    "category": "furniture",
    "tag": "storage",
    "size": "medium",
    "svg": "kitchen/china-hutch.svg",
    "widthUnits": 164.5,
    "heightUnits": 171.5,
    "gameW": 164.5,
    "viewBox": [
      3.0,
      3.0,
      94.0,
      98.0
    ]
  },
  {
    "type": "item",
    "slug": "pantry-shelf",
    "name": "Pantry",
    "room": "kitchen",
    "category": "furniture",
    "tag": "storage",
    "size": "medium",
    "svg": "kitchen/pantry-shelf.svg",
    "widthUnits": 137.6,
    "heightUnits": 153.6,
    "gameW": 137.6,
    "viewBox": [
      7.0,
      5.0,
      86.0,
      96.0
    ]
  },
  {
    "type": "item",
    "slug": "microwave",
    "name": "Microwave",
    "room": "kitchen",
    "category": "decor",
    "tag": "appliance",
    "size": "small",
    "svg": "kitchen/microwave.svg",
    "widthUnits": 89.3,
    "heightUnits": 70.3,
    "gameW": 89.3,
    "viewBox": [
      3.0,
      27.0,
      94.0,
      74.0
    ]
  },
  {
    "type": "item",
    "slug": "kettle",
    "name": "Kettle",
    "room": "kitchen",
    "category": "decor",
    "tag": "appliance",
    "size": "small",
    "svg": "kitchen/kettle.svg",
    "widthUnits": 49.2,
    "heightUnits": 56.4,
    "gameW": 49.2,
    "holdable": true,
    "viewBox": [
      15.0,
      7.0,
      82.0,
      94.0
    ]
  },
  {
    "type": "item",
    "slug": "rice-cooker",
    "name": "Rice Cooker",
    "room": "kitchen",
    "category": "decor",
    "tag": "appliance",
    "size": "small",
    "svg": "kitchen/rice-cooker.svg",
    "widthUnits": 55.9,
    "heightUnits": 53.0,
    "gameW": 55.9,
    "holdable": true,
    "viewBox": [
      7.0,
      19.5,
      86.0,
      81.5
    ]
  },
  {
    "type": "item",
    "slug": "stand-mixer",
    "name": "Mixer",
    "room": "kitchen",
    "category": "decor",
    "tag": "appliance",
    "size": "small",
    "svg": "kitchen/stand-mixer.svg",
    "widthUnits": 64.5,
    "heightUnits": 67.5,
    "gameW": 64.5,
    "viewBox": [
      7.0,
      11.0,
      86.0,
      90.0
    ]
  },
  {
    "type": "item",
    "slug": "pendant-lamp",
    "name": "Hanging Lamp",
    "room": "kitchen",
    "category": "decor",
    "tag": "lighting",
    "size": "medium",
    "svg": "kitchen/pendant-lamp.svg",
    "widthUnits": 78.0,
    "heightUnits": 103.5,
    "gameW": 78.0,
    "wall": true,
    "viewBox": [
      11.0,
      -2.5,
      78.0,
      103.5
    ]
  },
  {
    "type": "item",
    "slug": "runner-rug",
    "name": "Runner Rug",
    "room": "kitchen",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "svg": "kitchen/runner-rug.svg",
    "widthUnits": 207.2,
    "heightUnits": 105.0,
    "gameW": 207.2,
    "viewBox": [
      13.0,
      63.0,
      74.0,
      37.5
    ]
  },
  {
    "type": "item",
    "slug": "utensil-rail",
    "name": "Utensil Rail",
    "room": "kitchen",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "svg": "kitchen/utensil-rail.svg",
    "widthUnits": 127.4,
    "heightUnits": 94.2,
    "gameW": 127.4,
    "wall": true,
    "viewBox": [
      1.0,
      7.0,
      98.0,
      72.5
    ]
  },
  {
    "type": "item",
    "slug": "spice-rack",
    "name": "Spice Rack",
    "room": "kitchen",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "svg": "kitchen/spice-rack.svg",
    "widthUnits": 107.8,
    "heightUnits": 56.7,
    "gameW": 107.8,
    "wall": true,
    "viewBox": [
      1.0,
      25.5,
      98.0,
      51.5
    ]
  },
  {
    "type": "item",
    "slug": "cookie-jar",
    "name": "Cookie Jar",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "svg": "kitchen/cookie-jar.svg",
    "widthUnits": 43.8,
    "heightUnits": 54.0,
    "gameW": 43.8,
    "holdable": true,
    "viewBox": [
      13.5,
      11.0,
      73.0,
      90.0
    ]
  },
  {
    "type": "item",
    "slug": "teapot",
    "name": "Teapot",
    "room": "kitchen",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "svg": "kitchen/teapot.svg",
    "widthUnits": 55.5,
    "heightUnits": 43.8,
    "gameW": 55.5,
    "holdable": true,
    "viewBox": [
      5.0,
      28.0,
      92.5,
      73.0
    ]
  },
  {
    "type": "item",
    "slug": "cocoa-mug",
    "name": "Cocoa Mug",
    "room": "kitchen",
    "category": "food",
    "tag": "drink",
    "size": "small",
    "svg": "kitchen/cocoa-mug.svg",
    "widthUnits": 33.8,
    "heightUnits": 36.6,
    "gameW": 33.8,
    "holdable": true,
    "viewBox": [
      15.0,
      9.5,
      84.5,
      91.5
    ]
  },
  {
    "type": "item",
    "slug": "cooking-pot",
    "name": "Cooking Pot",
    "room": "kitchen",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "svg": "kitchen/cooking-pot.svg",
    "widthUnits": 73.5,
    "heightUnits": 66.0,
    "gameW": 73.5,
    "holdable": true,
    "viewBox": [
      1.0,
      13.0,
      98.0,
      88.0
    ]
  },
  {
    "type": "item",
    "slug": "frying-pan",
    "name": "Egg Pan",
    "room": "kitchen",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "svg": "kitchen/frying-pan.svg",
    "widthUnits": 80.4,
    "heightUnits": 40.4,
    "gameW": 80.4,
    "holdable": true,
    "viewBox": [
      3.0,
      50.5,
      100.5,
      50.5
    ]
  },
  {
    "type": "item",
    "slug": "herb-box",
    "name": "Herb Box",
    "room": "kitchen",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "svg": "kitchen/herb-box.svg",
    "widthUnits": 110.0,
    "heightUnits": 83.6,
    "gameW": 110.0,
    "viewBox": [
      0.0,
      25.0,
      100.0,
      76.0
    ]
  },
  {
    "type": "item",
    "slug": "lemon-tree",
    "name": "Lemon Tree",
    "room": "kitchen",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "svg": "kitchen/lemon-tree.svg",
    "widthUnits": 79.8,
    "heightUnits": 120.0,
    "gameW": 79.8,
    "viewBox": [
      18.0,
      1.0,
      66.5,
      100.0
    ]
  },
  {
    "type": "item",
    "slug": "bananas",
    "name": "Bananas",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "svg": "kitchen/bananas.svg",
    "widthUnits": 44.5,
    "heightUnits": 42.5,
    "gameW": 44.5,
    "holdable": true,
    "viewBox": [
      14.0,
      17.0,
      89.0,
      85.0
    ]
  },
  {
    "type": "item",
    "slug": "watermelon-slice",
    "name": "Watermelon",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "svg": "kitchen/watermelon-slice.svg",
    "widthUnits": 45.0,
    "heightUnits": 34.0,
    "gameW": 45.0,
    "holdable": true,
    "viewBox": [
      5.0,
      33.0,
      90.0,
      68.0
    ]
  },
  {
    "type": "item",
    "slug": "pancakes",
    "name": "Pancakes",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "svg": "kitchen/pancakes.svg",
    "widthUnits": 56.4,
    "heightUnits": 47.1,
    "gameW": 56.4,
    "holdable": true,
    "viewBox": [
      3.0,
      22.5,
      94.0,
      78.5
    ]
  },
  {
    "type": "item",
    "slug": "ice-cream",
    "name": "Ice Cream",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "svg": "kitchen/ice-cream.svg",
    "widthUnits": 18.4,
    "heightUnits": 39.8,
    "gameW": 18.4,
    "holdable": true,
    "viewBox": [
      27.0,
      -0.5,
      46.0,
      99.5
    ]
  },
  {
    "type": "item",
    "slug": "milk-bottle",
    "name": "Milk",
    "room": "kitchen",
    "category": "food",
    "tag": "drink",
    "size": "small",
    "svg": "kitchen/milk-bottle.svg",
    "widthUnits": 23.2,
    "heightUnits": 37.6,
    "gameW": 23.2,
    "holdable": true,
    "viewBox": [
      21.0,
      7.0,
      58.0,
      94.0
    ]
  },
  {
    "type": "item",
    "slug": "bread-loaf",
    "name": "Bread",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "svg": "kitchen/bread-loaf.svg",
    "widthUnits": 48.4,
    "heightUnits": 44.0,
    "gameW": 48.4,
    "holdable": true,
    "viewBox": [
      6.0,
      21.0,
      88.0,
      80.0
    ]
  },
  {
    "type": "item",
    "slug": "cupcake",
    "name": "Cupcake",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "svg": "kitchen/cupcake.svg",
    "widthUnits": 32.9,
    "heightUnits": 44.8,
    "gameW": 32.9,
    "holdable": true,
    "viewBox": [
      13.5,
      1.5,
      73.0,
      99.5
    ]
  },
  {
    "type": "item",
    "slug": "dish-rack",
    "name": "Dish Rack",
    "room": "kitchen",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "svg": "kitchen/dish-rack.svg",
    "widthUnits": 76.5,
    "heightUnits": 67.6,
    "gameW": 76.5,
    "viewBox": [
      5.0,
      21.5,
      90.0,
      79.5
    ]
  },
  {
    "type": "item",
    "slug": "pet-bowl",
    "name": "Pet Bowl",
    "room": "kitchen",
    "category": "pets",
    "tag": "pet",
    "size": "small",
    "svg": "kitchen/pet-bowl.svg",
    "widthUnits": 49.5,
    "heightUnits": 34.4,
    "gameW": 49.5,
    "holdable": true,
    "viewBox": [
      5.0,
      38.5,
      90.0,
      62.5
    ]
  },
  {
    "type": "item",
    "slug": "chick",
    "name": "Chick",
    "room": "kitchen",
    "category": "pets",
    "tag": "pet",
    "size": "small",
    "svg": "kitchen/chick.svg",
    "widthUnits": 37.4,
    "heightUnits": 37.6,
    "gameW": 37.4,
    "holdable": true,
    "viewBox": [
      8.5,
      17.5,
      83.0,
      83.5
    ]
  },
  {
    "type": "item",
    "slug": "retro-radio",
    "name": "Radio",
    "room": "living",
    "category": "decor",
    "tag": "appliance",
    "size": "small",
    "svg": "living/retro-radio.svg",
    "widthUnits": 63.0,
    "heightUnits": 70.0,
    "gameW": 63.0,
    "holdable": true,
    "viewBox": [
      5.0,
      1.0,
      90.0,
      100.0
    ]
  },
  {
    "type": "item",
    "slug": "floor-fan",
    "name": "Fan",
    "room": "bedroom",
    "category": "decor",
    "tag": "appliance",
    "size": "small",
    "svg": "bedroom/floor-fan.svg",
    "widthUnits": 52.8,
    "heightUnits": 78.4,
    "gameW": 52.8,
    "viewBox": [
      17.0,
      3.0,
      66.0,
      98.0
    ]
  },
  {
    "type": "item",
    "slug": "bedtime-snack",
    "name": "Milk & Cookies",
    "room": "bedroom",
    "category": "food",
    "tag": "food",
    "size": "small",
    "svg": "bedroom/bedtime-snack.svg",
    "widthUnits": 56.4,
    "heightUnits": 44.4,
    "gameW": 56.4,
    "holdable": true,
    "viewBox": [
      3.0,
      27.0,
      94.0,
      74.0
    ]
  },
  {
    "slug": "wood-bookshelf",
    "room": "any",
    "name": "Wood Bookshelf",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 124.0,
    "designW": 200,
    "widthUnits": 124.0,
    "heightUnits": 200.0,
    "viewBox": [
      19.0,
      1.0,
      62.0,
      100.0
    ],
    "svg": "packs/welcome-home/wood-bookshelf.svg"
  },
  {
    "slug": "lattice-bench",
    "room": "living",
    "name": "Lattice Bench",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 147.0,
    "designW": 150,
    "widthUnits": 147.0,
    "heightUnits": 135.0,
    "viewBox": [
      1.0,
      11.0,
      98.0,
      90.0
    ],
    "svg": "packs/welcome-home/lattice-bench.svg"
  },
  {
    "slug": "wood-coffee-table",
    "room": "living",
    "name": "Wood Coffee Table",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "gameW": 171.0,
    "designW": 190,
    "widthUnits": 171.0,
    "heightUnits": 121.6,
    "viewBox": [
      5.0,
      37.0,
      90.0,
      64.0
    ],
    "svg": "packs/welcome-home/wood-coffee-table.svg"
  },
  {
    "slug": "wood-desk",
    "room": "bedroom",
    "name": "Wood Desk",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 150.4,
    "designW": 160,
    "widthUnits": 150.4,
    "heightUnits": 137.6,
    "viewBox": [
      3.0,
      15.0,
      94.0,
      86.0
    ],
    "svg": "packs/welcome-home/wood-desk.svg"
  },
  {
    "slug": "big-wardrobe",
    "room": "bedroom",
    "name": "Big Wardrobe",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 154.0,
    "designW": 220,
    "widthUnits": 154.0,
    "heightUnits": 220.0,
    "viewBox": [
      15.0,
      1.0,
      70.0,
      100.0
    ],
    "svg": "packs/welcome-home/big-wardrobe.svg"
  },
  {
    "slug": "glass-cabinet",
    "room": "living",
    "name": "Glass Cabinet",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 118.8,
    "designW": 180,
    "widthUnits": 118.8,
    "heightUnits": 180.0,
    "viewBox": [
      17.0,
      1.0,
      66.0,
      100.0
    ],
    "svg": "packs/welcome-home/glass-cabinet.svg"
  },
  {
    "slug": "ladder-shelf",
    "room": "any",
    "name": "Ladder Shelf",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 87.0,
    "designW": 150,
    "widthUnits": 87.0,
    "heightUnits": 151.5,
    "viewBox": [
      21.0,
      0.0,
      58.0,
      101.0
    ],
    "svg": "packs/welcome-home/ladder-shelf.svg"
  },
  {
    "slug": "moving-box",
    "room": "living",
    "name": "Moving Box",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 88.2,
    "designW": 90,
    "widthUnits": 88.2,
    "heightUnits": 73.8,
    "viewBox": [
      1.0,
      19.0,
      98.0,
      82.0
    ],
    "svg": "packs/welcome-home/moving-box.svg",
    "holdable": true
  },
  {
    "slug": "box-stack",
    "room": "living",
    "name": "Box Stack",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "gameW": 128.8,
    "designW": 140,
    "widthUnits": 128.8,
    "heightUnits": 114.8,
    "viewBox": [
      5.0,
      19.0,
      92.0,
      82.0
    ],
    "svg": "packs/welcome-home/box-stack.svg"
  },
  {
    "slug": "wh-fiddle-leaf-fig",
    "room": "any",
    "name": "Fiddle-Leaf Fig",
    "type": "item",
    "pack": "welcome-home",
    "category": "plants",
    "tag": "plant",
    "size": "large",
    "gameW": 75.0,
    "designW": 150,
    "widthUnits": 75.0,
    "heightUnits": 158.2,
    "viewBox": [
      25.0,
      -4.5,
      50.0,
      105.5
    ],
    "svg": "packs/welcome-home/wh-fiddle-leaf-fig.svg"
  },
  {
    "slug": "apple-tree",
    "room": "backyard",
    "name": "Apple Tree",
    "type": "item",
    "pack": "welcome-home",
    "category": "plants",
    "tag": "plant",
    "size": "large",
    "gameW": 187.2,
    "designW": 240,
    "widthUnits": 187.2,
    "heightUnits": 235.2,
    "viewBox": [
      11.0,
      3.0,
      78.0,
      98.0
    ],
    "svg": "packs/welcome-home/apple-tree.svg"
  },
  {
    "slug": "mini-greenhouse",
    "room": "backyard",
    "name": "Mini Greenhouse",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 156.0,
    "designW": 200,
    "widthUnits": 156.0,
    "heightUnits": 188.0,
    "viewBox": [
      11.0,
      7.0,
      78.0,
      94.0
    ],
    "svg": "packs/welcome-home/mini-greenhouse.svg"
  },
  {
    "slug": "brick-fireplace",
    "room": "living",
    "name": "Cozy Fireplace",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 156.8,
    "designW": 160,
    "widthUnits": 156.8,
    "heightUnits": 150.4,
    "viewBox": [
      1.0,
      7.0,
      98.0,
      94.0
    ],
    "svg": "packs/welcome-home/brick-fireplace.svg"
  },
  {
    "slug": "wh-string-lights",
    "room": "any",
    "name": "Cozy Lights",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "lighting",
    "size": "medium",
    "gameW": 222.2,
    "designW": 220,
    "widthUnits": 222.2,
    "heightUnits": 58.3,
    "viewBox": [
      -0.5,
      7.5,
      101.0,
      26.5
    ],
    "svg": "packs/welcome-home/wh-string-lights.svg",
    "holdable": true
  },
  {
    "slug": "wh-pendant-lamp",
    "room": "any",
    "name": "Pendant Lamp",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "gameW": 54.0,
    "designW": 100,
    "widthUnits": 54.0,
    "heightUnits": 107.5,
    "viewBox": [
      23.0,
      -0.5,
      54.0,
      107.5
    ],
    "svg": "packs/welcome-home/wh-pendant-lamp.svg"
  },
  {
    "slug": "wh-arc-floor-lamp",
    "room": "any",
    "name": "Arc Floor Lamp",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "lighting",
    "size": "large",
    "gameW": 105.0,
    "designW": 150,
    "widthUnits": 105.0,
    "heightUnits": 141.8,
    "viewBox": [
      29.0,
      6.5,
      70.0,
      94.5
    ],
    "svg": "packs/welcome-home/wh-arc-floor-lamp.svg"
  },
  {
    "slug": "cream-sofa",
    "room": "living",
    "name": "Cream Sofa",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 234.6,
    "designW": 230,
    "widthUnits": 234.6,
    "heightUnits": 188.6,
    "viewBox": [
      -1.0,
      19.0,
      102.0,
      82.0
    ],
    "svg": "packs/welcome-home/cream-sofa.svg"
  },
  {
    "slug": "wooden-bed",
    "room": "bedroom",
    "name": "Wooden Bed",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 235.2,
    "designW": 240,
    "widthUnits": 235.2,
    "heightUnits": 192.0,
    "viewBox": [
      1.0,
      21.0,
      98.0,
      80.0
    ],
    "svg": "packs/welcome-home/wooden-bed.svg"
  },
  {
    "slug": "bulletin-board",
    "room": "any",
    "name": "Bulletin Board",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "gameW": 131.6,
    "designW": 140,
    "widthUnits": 131.6,
    "heightUnits": 92.4,
    "viewBox": [
      3.0,
      7.0,
      94.0,
      66.0
    ],
    "svg": "packs/welcome-home/bulletin-board.svg",
    "holdable": true
  },
  {
    "slug": "landscape-art",
    "room": "any",
    "name": "Landscape Art",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "gameW": 103.2,
    "designW": 120,
    "widthUnits": 103.2,
    "heightUnits": 84.0,
    "viewBox": [
      7.0,
      7.0,
      86.0,
      70.0
    ],
    "svg": "packs/welcome-home/landscape-art.svg",
    "holdable": true
  },
  {
    "slug": "sale-sign",
    "room": "backyard",
    "name": "Yard Sign",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "gameW": 63.8,
    "designW": 110,
    "widthUnits": 63.8,
    "heightUnits": 103.4,
    "viewBox": [
      25.0,
      7.0,
      58.0,
      94.0
    ],
    "svg": "packs/welcome-home/sale-sign.svg"
  },
  {
    "slug": "fire-pit",
    "room": "backyard",
    "name": "Fire Pit",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "gameW": 126.0,
    "designW": 140,
    "widthUnits": 126.0,
    "heightUnits": 106.4,
    "viewBox": [
      5.0,
      25.0,
      90.0,
      76.0
    ],
    "svg": "packs/welcome-home/fire-pit.svg"
  },
  {
    "slug": "hanging-lantern",
    "room": "any",
    "name": "Hanging Lantern",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "gameW": 39.6,
    "designW": 60,
    "widthUnits": 39.6,
    "heightUnits": 54.9,
    "viewBox": [
      17.0,
      -0.5,
      66.0,
      91.5
    ],
    "svg": "packs/welcome-home/hanging-lantern.svg"
  },
  {
    "slug": "round-rug",
    "room": "any",
    "name": "Round Woven Rug",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "gameW": 244.8,
    "designW": 240,
    "widthUnits": 244.8,
    "heightUnits": 86.4,
    "viewBox": [
      -1.0,
      62.0,
      102.0,
      36.0
    ],
    "svg": "packs/welcome-home/round-rug.svg"
  },
  {
    "slug": "stripe-runner",
    "room": "any",
    "name": "Striped Runner",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "gameW": 235.2,
    "designW": 240,
    "widthUnits": 235.2,
    "heightUnits": 64.8,
    "viewBox": [
      1.0,
      69.0,
      98.0,
      27.0
    ],
    "svg": "packs/welcome-home/stripe-runner.svg"
  },
  {
    "slug": "wood-armchair",
    "room": "living",
    "name": "Wood Armchair",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 127.4,
    "designW": 130,
    "widthUnits": 127.4,
    "heightUnits": 117.0,
    "viewBox": [
      1.0,
      11.0,
      98.0,
      90.0
    ],
    "svg": "packs/welcome-home/wood-armchair.svg"
  },
  {
    "slug": "wh-nightstand",
    "room": "bedroom",
    "name": "Cozy Nightstand",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "gameW": 74.0,
    "designW": 100,
    "widthUnits": 74.0,
    "heightUnits": 90.0,
    "viewBox": [
      13.0,
      11.0,
      74.0,
      90.0
    ],
    "svg": "packs/welcome-home/wh-nightstand.svg"
  },
  {
    "slug": "wh-kitchen-counter",
    "room": "kitchen",
    "name": "Kitchen Counter",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "appliance",
    "size": "large",
    "gameW": 166.6,
    "designW": 170,
    "widthUnits": 166.6,
    "heightUnits": 155.5,
    "viewBox": [
      1.0,
      9.5,
      98.0,
      91.5
    ],
    "svg": "packs/welcome-home/wh-kitchen-counter.svg"
  },
  {
    "slug": "wood-stool",
    "room": "living",
    "name": "Wood Stool",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "small",
    "gameW": 46.2,
    "designW": 70,
    "widthUnits": 46.2,
    "heightUnits": 47.6,
    "viewBox": [
      17.0,
      33.0,
      66.0,
      68.0
    ],
    "svg": "packs/welcome-home/wood-stool.svg"
  },
  {
    "slug": "wh-dresser",
    "room": "bedroom",
    "name": "Wood Dresser",
    "type": "item",
    "pack": "welcome-home",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 146.2,
    "designW": 170,
    "widthUnits": 146.2,
    "heightUnits": 158.1,
    "viewBox": [
      7.0,
      8.0,
      86.0,
      93.0
    ],
    "svg": "packs/welcome-home/wh-dresser.svg"
  },
  {
    "slug": "wh-snake-plant",
    "room": "any",
    "name": "Cozy Snake Plant",
    "type": "item",
    "pack": "welcome-home",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "gameW": 50.0,
    "designW": 90,
    "widthUnits": 50.0,
    "heightUnits": 87.8,
    "viewBox": [
      20.5,
      3.5,
      55.5,
      97.5
    ],
    "svg": "packs/welcome-home/wh-snake-plant.svg"
  },
  {
    "slug": "sprout-pot",
    "room": "any",
    "name": "Little Sprout",
    "type": "item",
    "pack": "welcome-home",
    "category": "plants",
    "tag": "plant",
    "size": "small",
    "gameW": 27.6,
    "designW": 60,
    "widthUnits": 27.6,
    "heightUnits": 44.7,
    "viewBox": [
      27.0,
      26.5,
      46.0,
      74.5
    ],
    "svg": "packs/welcome-home/sprout-pot.svg",
    "holdable": true
  },
  {
    "slug": "trailing-plant",
    "room": "any",
    "name": "Trailing Plant Shelf",
    "type": "item",
    "pack": "welcome-home",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "gameW": 94.6,
    "designW": 110,
    "widthUnits": 94.6,
    "heightUnits": 97.4,
    "viewBox": [
      7.0,
      9.0,
      86.0,
      88.5
    ],
    "svg": "packs/welcome-home/trailing-plant.svg",
    "holdable": true
  },
  {
    "slug": "acorn-friend",
    "room": "living",
    "name": "Acorn Friend",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 26.4,
    "designW": 40,
    "widthUnits": 26.4,
    "heightUnits": 36.0,
    "viewBox": [
      17.0,
      11.0,
      66.0,
      90.0
    ],
    "svg": "packs/welcome-home/acorn-friend.svg",
    "holdable": true
  },
  {
    "slug": "wh-teapot",
    "room": "kitchen",
    "name": "Cozy Teapot",
    "type": "item",
    "pack": "welcome-home",
    "category": "food",
    "tag": "food",
    "size": "small",
    "gameW": 60.2,
    "designW": 70,
    "widthUnits": 60.2,
    "heightUnits": 54.6,
    "viewBox": [
      7.5,
      23.0,
      86.0,
      78.0
    ],
    "svg": "packs/welcome-home/wh-teapot.svg",
    "holdable": true
  },
  {
    "slug": "cozy-mug",
    "room": "kitchen",
    "name": "Cozy Mug",
    "type": "item",
    "pack": "welcome-home",
    "category": "food",
    "tag": "food",
    "size": "small",
    "gameW": 28.4,
    "designW": 40,
    "widthUnits": 28.4,
    "heightUnits": 36.6,
    "viewBox": [
      19.0,
      9.5,
      71.0,
      91.5
    ],
    "svg": "packs/welcome-home/cozy-mug.svg",
    "holdable": true
  },
  {
    "slug": "wh-book-stack",
    "room": "any",
    "name": "Book Stack",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 49.2,
    "designW": 60,
    "widthUnits": 49.2,
    "heightUnits": 44.4,
    "viewBox": [
      9.0,
      27.0,
      82.0,
      74.0
    ],
    "svg": "packs/welcome-home/wh-book-stack.svg",
    "holdable": true
  },
  {
    "slug": "knit-cushion",
    "room": "any",
    "name": "Knit Cushion",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 46.8,
    "designW": 60,
    "widthUnits": 46.8,
    "heightUnits": 44.4,
    "viewBox": [
      11.0,
      27.0,
      78.0,
      74.0
    ],
    "svg": "packs/welcome-home/knit-cushion.svg",
    "holdable": true
  },
  {
    "slug": "picnic-basket",
    "room": "backyard",
    "name": "Picnic Basket",
    "type": "item",
    "pack": "welcome-home",
    "category": "food",
    "tag": "food",
    "size": "small",
    "gameW": 60.2,
    "designW": 70,
    "widthUnits": 60.2,
    "heightUnits": 59.1,
    "viewBox": [
      7.0,
      16.5,
      86.0,
      84.5
    ],
    "svg": "packs/welcome-home/picnic-basket.svg",
    "holdable": true
  },
  {
    "slug": "leaf-wreath",
    "room": "any",
    "name": "Autumn Wreath",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 96.0,
    "designW": 80,
    "widthUnits": 96.0,
    "heightUnits": 96.0,
    "viewBox": [
      -10.0,
      -10.0,
      120.0,
      120.0
    ],
    "svg": "packs/welcome-home/leaf-wreath.svg"
  },
  {
    "slug": "wall-clock",
    "room": "any",
    "name": "Wood Wall Clock",
    "type": "item",
    "pack": "welcome-home",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 60.2,
    "designW": 70,
    "widthUnits": 60.2,
    "heightUnits": 60.2,
    "viewBox": [
      7.0,
      7.0,
      86.0,
      86.0
    ],
    "svg": "packs/welcome-home/wall-clock.svg",
    "holdable": true
  },
  {
    "slug": "ring-light",
    "room": "any",
    "name": "Ring Light",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "lighting",
    "size": "large",
    "gameW": 105.4,
    "designW": 170,
    "widthUnits": 105.4,
    "heightUnits": 173.4,
    "viewBox": [
      19.0,
      -1.0,
      62.0,
      102.0
    ],
    "svg": "packs/sunny-vibes/ring-light.svg"
  },
  {
    "slug": "phone-stand",
    "room": "bedroom",
    "name": "Phone on a Stand",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 27.0,
    "designW": 50,
    "widthUnits": 27.0,
    "heightUnits": 45.0,
    "viewBox": [
      23.0,
      11.0,
      54.0,
      90.0
    ],
    "svg": "packs/sunny-vibes/phone-stand.svg",
    "holdable": true
  },
  {
    "slug": "gaming-chair",
    "room": "bedroom",
    "name": "Gaming Chair",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 101.4,
    "designW": 130,
    "widthUnits": 101.4,
    "heightUnits": 130.0,
    "viewBox": [
      11.0,
      1.0,
      78.0,
      100.0
    ],
    "svg": "packs/sunny-vibes/gaming-chair.svg"
  },
  {
    "slug": "curvy-desk",
    "room": "bedroom",
    "name": "Curvy Yellow Desk",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 180.0,
    "designW": 200,
    "widthUnits": 180.0,
    "heightUnits": 168.0,
    "viewBox": [
      5.0,
      17.0,
      90.0,
      84.0
    ],
    "svg": "packs/sunny-vibes/curvy-desk.svg"
  },
  {
    "slug": "cloud-sofa",
    "room": "living",
    "name": "Puffy Cloud Sofa",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 212.0,
    "designW": 200,
    "widthUnits": 212.0,
    "heightUnits": 168.0,
    "viewBox": [
      -3.5,
      17.0,
      106.0,
      84.0
    ],
    "svg": "packs/sunny-vibes/cloud-sofa.svg"
  },
  {
    "slug": "arched-mirror",
    "room": "salon",
    "name": "Arched Mirror",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 112.0,
    "designW": 160,
    "widthUnits": 112.0,
    "heightUnits": 160.0,
    "viewBox": [
      15.0,
      1.0,
      70.0,
      100.0
    ],
    "svg": "packs/sunny-vibes/arched-mirror.svg"
  },
  {
    "slug": "clothes-rail",
    "room": "bedroom",
    "name": "Clothes Rail",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 135.0,
    "designW": 150,
    "widthUnits": 135.0,
    "heightUnits": 138.0,
    "viewBox": [
      5.0,
      9.0,
      90.0,
      92.0
    ],
    "svg": "packs/sunny-vibes/clothes-rail.svg"
  },
  {
    "slug": "cube-shelf",
    "room": "any",
    "name": "Cube Shelf",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 106.6,
    "designW": 130,
    "widthUnits": 106.6,
    "heightUnits": 122.2,
    "viewBox": [
      9.0,
      7.0,
      82.0,
      94.0
    ],
    "svg": "packs/sunny-vibes/cube-shelf.svg"
  },
  {
    "slug": "big-monitor",
    "room": "bedroom",
    "name": "Big Monitor",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "appliance",
    "size": "medium",
    "gameW": 103.4,
    "designW": 110,
    "widthUnits": 103.4,
    "heightUnits": 107.8,
    "viewBox": [
      3.0,
      3.0,
      94.0,
      98.0
    ],
    "svg": "packs/sunny-vibes/big-monitor.svg"
  },
  {
    "slug": "keyboard",
    "room": "bedroom",
    "name": "Cute Keyboard",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "appliance",
    "size": "small",
    "gameW": 65.8,
    "designW": 70,
    "widthUnits": 65.8,
    "heightUnits": 32.2,
    "viewBox": [
      3.0,
      55.0,
      94.0,
      46.0
    ],
    "svg": "packs/sunny-vibes/keyboard.svg",
    "holdable": true
  },
  {
    "slug": "vlog-camera",
    "room": "bedroom",
    "name": "Vlog Camera",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 51.6,
    "designW": 60,
    "widthUnits": 51.6,
    "heightUnits": 46.8,
    "viewBox": [
      9.0,
      23.0,
      86.0,
      78.0
    ],
    "svg": "packs/sunny-vibes/vlog-camera.svg",
    "holdable": true
  },
  {
    "slug": "desk-mic",
    "room": "bedroom",
    "name": "Desk Mic",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 27.0,
    "designW": 50,
    "widthUnits": 27.0,
    "heightUnits": 47.0,
    "viewBox": [
      23.0,
      7.0,
      54.0,
      94.0
    ],
    "svg": "packs/sunny-vibes/desk-mic.svg",
    "holdable": true
  },
  {
    "slug": "star-lamp",
    "room": "any",
    "name": "Star Lamp",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "lighting",
    "size": "medium",
    "gameW": 82.0,
    "designW": 100,
    "widthUnits": 82.0,
    "heightUnits": 102.0,
    "viewBox": [
      9.0,
      -1.0,
      82.0,
      102.0
    ],
    "svg": "packs/sunny-vibes/star-lamp.svg"
  },
  {
    "slug": "flower-lamp",
    "room": "any",
    "name": "Flower Lamp",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "gameW": 48.0,
    "designW": 80,
    "widthUnits": 48.0,
    "heightUnits": 77.6,
    "viewBox": [
      20.0,
      4.0,
      60.0,
      97.0
    ],
    "svg": "packs/sunny-vibes/flower-lamp.svg"
  },
  {
    "slug": "boba-cup",
    "room": "kitchen",
    "name": "Boba Buddy",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "food",
    "tag": "food",
    "size": "small",
    "gameW": 26.4,
    "designW": 40,
    "widthUnits": 26.4,
    "heightUnits": 41.4,
    "viewBox": [
      17.0,
      -2.5,
      66.0,
      103.5
    ],
    "svg": "packs/sunny-vibes/boba-cup.svg",
    "holdable": true
  },
  {
    "slug": "mini-fridge",
    "room": "kitchen",
    "name": "Mini Fridge",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "appliance",
    "size": "medium",
    "gameW": 77.0,
    "designW": 110,
    "widthUnits": 77.0,
    "heightUnits": 88.0,
    "viewBox": [
      15.0,
      21.0,
      70.0,
      80.0
    ],
    "svg": "packs/sunny-vibes/mini-fridge.svg"
  },
  {
    "slug": "bubble-bath",
    "room": "bedroom",
    "name": "Bubble Bath",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 166.6,
    "designW": 170,
    "widthUnits": 166.6,
    "heightUnits": 156.4,
    "viewBox": [
      1.0,
      9.0,
      98.0,
      92.0
    ],
    "svg": "packs/sunny-vibes/bubble-bath.svg"
  },
  {
    "slug": "checker-rug",
    "room": "any",
    "name": "Checker Rug",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "gameW": 244.8,
    "designW": 240,
    "widthUnits": 244.8,
    "heightUnits": 86.4,
    "viewBox": [
      -1.0,
      62.0,
      102.0,
      36.0
    ],
    "svg": "packs/sunny-vibes/checker-rug.svg"
  },
  {
    "slug": "sv-cloud-rug",
    "room": "any",
    "name": "Sunny Cloud Rug",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "gameW": 224.4,
    "designW": 220,
    "widthUnits": 224.4,
    "heightUnits": 83.6,
    "viewBox": [
      -1.0,
      61.0,
      102.0,
      38.0
    ],
    "svg": "packs/sunny-vibes/sv-cloud-rug.svg"
  },
  {
    "slug": "caterpillar-plush",
    "room": "bedroom",
    "name": "Caterpillar Plush",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 94.0,
    "designW": 100,
    "widthUnits": 94.0,
    "heightUnits": 74.0,
    "viewBox": [
      0.0,
      27.0,
      94.0,
      74.0
    ],
    "svg": "packs/sunny-vibes/caterpillar-plush.svg",
    "holdable": true
  },
  {
    "slug": "frog-plush",
    "room": "bedroom",
    "name": "Frog Plush",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 44.4,
    "designW": 60,
    "widthUnits": 44.4,
    "heightUnits": 45.0,
    "viewBox": [
      13.0,
      26.0,
      74.0,
      75.0
    ],
    "svg": "packs/sunny-vibes/frog-plush.svg",
    "holdable": true
  },
  {
    "slug": "hamster-pet",
    "room": "bedroom",
    "name": "Hamster Pal",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "pets",
    "tag": "pet",
    "size": "small",
    "gameW": 39.0,
    "designW": 50,
    "widthUnits": 39.0,
    "heightUnits": 41.0,
    "viewBox": [
      11.0,
      19.0,
      78.0,
      82.0
    ],
    "svg": "packs/sunny-vibes/hamster-pet.svg",
    "holdable": true
  },
  {
    "slug": "sunny-art",
    "room": "any",
    "name": "Sunny Art",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "gameW": 77.4,
    "designW": 90,
    "widthUnits": 77.4,
    "heightUnits": 84.6,
    "viewBox": [
      7.0,
      3.0,
      86.0,
      94.0
    ],
    "svg": "packs/sunny-vibes/sunny-art.svg",
    "holdable": true
  },
  {
    "slug": "pothos-plant",
    "room": "any",
    "name": "Pothos Plant",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "gameW": 48.6,
    "designW": 90,
    "widthUnits": 48.6,
    "heightUnits": 62.6,
    "viewBox": [
      23.0,
      31.5,
      54.0,
      69.5
    ],
    "svg": "packs/sunny-vibes/pothos-plant.svg"
  },
  {
    "slug": "cactus-buddy",
    "room": "any",
    "name": "Cactus Buddy",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "plants",
    "tag": "plant",
    "size": "small",
    "gameW": 33.0,
    "designW": 50,
    "widthUnits": 33.0,
    "heightUnits": 46.5,
    "viewBox": [
      17.0,
      8.0,
      66.0,
      93.0
    ],
    "svg": "packs/sunny-vibes/cactus-buddy.svg",
    "holdable": true
  },
  {
    "slug": "checker-bed",
    "room": "bedroom",
    "name": "Checkered Bed",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 196.0,
    "designW": 200,
    "widthUnits": 196.0,
    "heightUnits": 144.0,
    "viewBox": [
      1.0,
      29.0,
      98.0,
      72.0
    ],
    "svg": "packs/sunny-vibes/checker-bed.svg"
  },
  {
    "slug": "puffy-stool",
    "room": "living",
    "name": "Puffy Stool",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "small",
    "gameW": 46.9,
    "designW": 70,
    "widthUnits": 46.9,
    "heightUnits": 52.8,
    "viewBox": [
      16.0,
      25.5,
      67.0,
      75.5
    ],
    "svg": "packs/sunny-vibes/puffy-stool.svg"
  },
  {
    "slug": "sv-wall-shelf",
    "room": "any",
    "name": "Sunny Shelf",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "gameW": 122.2,
    "designW": 130,
    "widthUnits": 122.2,
    "heightUnits": 56.6,
    "viewBox": [
      3.0,
      33.0,
      94.0,
      43.5
    ],
    "svg": "packs/sunny-vibes/sv-wall-shelf.svg"
  },
  {
    "slug": "headphones",
    "room": "bedroom",
    "name": "Headphones",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 43.0,
    "designW": 50,
    "widthUnits": 43.0,
    "heightUnits": 36.8,
    "viewBox": [
      7.0,
      11.5,
      86.0,
      73.5
    ],
    "svg": "packs/sunny-vibes/headphones.svg",
    "holdable": true
  },
  {
    "slug": "game-controller",
    "room": "bedroom",
    "name": "Game Controller",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 45.5,
    "designW": 50,
    "widthUnits": 45.5,
    "heightUnits": 36.0,
    "viewBox": [
      4.5,
      29.0,
      91.0,
      72.0
    ],
    "svg": "packs/sunny-vibes/game-controller.svg",
    "holdable": true
  },
  {
    "slug": "heart-light",
    "room": "any",
    "name": "Heart Wall Light",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "gameW": 60.2,
    "designW": 70,
    "widthUnits": 60.2,
    "heightUnits": 60.2,
    "viewBox": [
      7.0,
      7.0,
      86.0,
      86.0
    ],
    "svg": "packs/sunny-vibes/heart-light.svg"
  },
  {
    "slug": "sv-bean-bag",
    "room": "living",
    "name": "Sunny Bean Bag",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "gameW": 114.4,
    "designW": 130,
    "widthUnits": 114.4,
    "heightUnits": 98.2,
    "viewBox": [
      5.5,
      25.5,
      88.0,
      75.5
    ],
    "svg": "packs/sunny-vibes/sv-bean-bag.svg"
  },
  {
    "slug": "cute-speaker",
    "room": "living",
    "name": "Cute Speaker",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "appliance",
    "size": "small",
    "gameW": 29.0,
    "designW": 50,
    "widthUnits": 29.0,
    "heightUnits": 45.0,
    "viewBox": [
      21.0,
      11.0,
      58.0,
      90.0
    ],
    "svg": "packs/sunny-vibes/cute-speaker.svg",
    "holdable": true
  },
  {
    "slug": "wavy-floor-lamp",
    "room": "any",
    "name": "Wavy Floor Lamp",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "lighting",
    "size": "large",
    "gameW": 45.0,
    "designW": 90,
    "widthUnits": 45.0,
    "heightUnits": 86.4,
    "viewBox": [
      25.0,
      5.0,
      50.0,
      96.0
    ],
    "svg": "packs/sunny-vibes/wavy-floor-lamp.svg"
  },
  {
    "slug": "pastel-wardrobe",
    "room": "bedroom",
    "name": "Pastel Wardrobe",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 132.0,
    "designW": 200,
    "widthUnits": 132.0,
    "heightUnits": 200.0,
    "viewBox": [
      17.0,
      1.0,
      66.0,
      100.0
    ],
    "svg": "packs/sunny-vibes/pastel-wardrobe.svg"
  },
  {
    "slug": "desk-lamp",
    "room": "any",
    "name": "Desk Lamp",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "gameW": 43.2,
    "designW": 60,
    "widthUnits": 43.2,
    "heightUnits": 51.6,
    "viewBox": [
      15.0,
      15.0,
      72.0,
      86.0
    ],
    "svg": "packs/sunny-vibes/desk-lamp.svg",
    "holdable": true
  },
  {
    "slug": "side-table-round",
    "room": "living",
    "name": "Round Side Table",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "furniture",
    "tag": "furniture",
    "size": "small",
    "gameW": 68.8,
    "designW": 80,
    "widthUnits": 68.8,
    "heightUnits": 64.0,
    "viewBox": [
      7.0,
      21.0,
      86.0,
      80.0
    ],
    "svg": "packs/sunny-vibes/side-table-round.svg"
  },
  {
    "slug": "sticker-board",
    "room": "any",
    "name": "Sticker Board",
    "type": "item",
    "pack": "sunny-vibes",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "gameW": 103.4,
    "designW": 110,
    "widthUnits": 103.4,
    "heightUnits": 77.0,
    "viewBox": [
      3.0,
      7.0,
      94.0,
      70.0
    ],
    "svg": "packs/sunny-vibes/sticker-board.svg",
    "holdable": true
  },
  {
    "slug": "salon-chair",
    "name": "Salon Chair",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 111.8,
    "designW": 130,
    "widthUnits": 111.8,
    "heightUnits": 127.4,
    "viewBox": [
      7.0,
      3.0,
      86.0,
      98.0
    ],
    "svg": "packs/glossy/salon-chair.svg"
  },
  {
    "slug": "wash-chair",
    "name": "Hair-Wash Chair",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 186.2,
    "designW": 190,
    "widthUnits": 186.2,
    "heightUnits": 174.8,
    "viewBox": [
      1.0,
      9.0,
      98.0,
      92.0
    ],
    "svg": "packs/glossy/wash-chair.svg"
  },
  {
    "slug": "glow-mirror",
    "name": "Glow Mirror",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "lighting",
    "size": "medium",
    "gameW": 103.4,
    "designW": 110,
    "widthUnits": 103.4,
    "heightUnits": 103.4,
    "viewBox": [
      3.0,
      -1.0,
      94.0,
      94.0
    ],
    "svg": "packs/glossy/glow-mirror.svg"
  },
  {
    "slug": "pink-vanity",
    "name": "Pink Vanity",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 159.8,
    "designW": 170,
    "widthUnits": 159.8,
    "heightUnits": 166.6,
    "viewBox": [
      3.0,
      3.0,
      94.0,
      98.0
    ],
    "svg": "packs/glossy/pink-vanity.svg"
  },
  {
    "slug": "polish-rack",
    "name": "Nail Polish Rack",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "gameW": 99.0,
    "designW": 110,
    "widthUnits": 99.0,
    "heightUnits": 103.4,
    "viewBox": [
      5.0,
      3.0,
      90.0,
      94.0
    ],
    "svg": "packs/glossy/polish-rack.svg"
  },
  {
    "slug": "polish-bottle",
    "name": "Polish Bottle",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 18.6,
    "designW": 30,
    "widthUnits": 18.6,
    "heightUnits": 29.4,
    "viewBox": [
      19.0,
      3.0,
      62.0,
      98.0
    ],
    "svg": "packs/glossy/polish-bottle.svg",
    "holdable": true
  },
  {
    "slug": "cream-jars",
    "name": "Cream Jars",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 47.0,
    "designW": 50,
    "widthUnits": 47.0,
    "heightUnits": 31.0,
    "viewBox": [
      3.0,
      39.0,
      94.0,
      62.0
    ],
    "svg": "packs/glossy/cream-jars.svg",
    "holdable": true
  },
  {
    "slug": "lotion-trio",
    "name": "Lotion Bottles",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 49.2,
    "designW": 60,
    "widthUnits": 49.2,
    "heightUnits": 43.2,
    "viewBox": [
      9.0,
      29.0,
      82.0,
      72.0
    ],
    "svg": "packs/glossy/lotion-trio.svg"
  },
  {
    "slug": "hair-dryer",
    "name": "Glossy Hair Dryer",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 42.0,
    "designW": 50,
    "widthUnits": 42.0,
    "heightUnits": 40.0,
    "viewBox": [
      9.0,
      15.0,
      84.0,
      80.0
    ],
    "svg": "packs/glossy/hair-dryer.svg",
    "holdable": true
  },
  {
    "slug": "towel-cart",
    "name": "Towel Cart",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "gameW": 93.6,
    "designW": 120,
    "widthUnits": 93.6,
    "heightUnits": 112.8,
    "viewBox": [
      11.0,
      7.0,
      78.0,
      94.0
    ],
    "svg": "packs/glossy/towel-cart.svg"
  },
  {
    "slug": "nail-table",
    "name": "Manicure Table",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 169.2,
    "designW": 180,
    "widthUnits": 169.2,
    "heightUnits": 140.4,
    "viewBox": [
      3.0,
      23.0,
      94.0,
      78.0
    ],
    "svg": "packs/glossy/nail-table.svg"
  },
  {
    "slug": "arched-shelf",
    "name": "Arched Shelf",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 98.6,
    "designW": 170,
    "widthUnits": 98.6,
    "heightUnits": 170.0,
    "viewBox": [
      21.0,
      1.0,
      58.0,
      100.0
    ],
    "svg": "packs/glossy/arched-shelf.svg"
  },
  {
    "slug": "pink-fountain",
    "name": "Bubbly Fountain",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "decor",
    "size": "large",
    "gameW": 126.0,
    "designW": 140,
    "widthUnits": 126.0,
    "heightUnits": 131.6,
    "viewBox": [
      5.0,
      7.0,
      90.0,
      94.0
    ],
    "svg": "packs/glossy/pink-fountain.svg"
  },
  {
    "slug": "fancy-sofa",
    "name": "Fancy Sofa",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 234.6,
    "designW": 230,
    "widthUnits": 234.6,
    "heightUnits": 202.4,
    "viewBox": [
      -1.0,
      13.0,
      102.0,
      88.0
    ],
    "svg": "packs/glossy/fancy-sofa.svg"
  },
  {
    "slug": "lilac-curtain",
    "name": "Lilac Curtain",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "decor",
    "size": "large",
    "gameW": 176.4,
    "designW": 180,
    "widthUnits": 176.4,
    "heightUnits": 172.8,
    "viewBox": [
      1.0,
      1.0,
      98.0,
      96.0
    ],
    "svg": "packs/glossy/lilac-curtain.svg"
  },
  {
    "slug": "reception-desk",
    "name": "Reception Desk",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 186.2,
    "designW": 190,
    "widthUnits": 186.2,
    "heightUnits": 163.4,
    "viewBox": [
      1.0,
      15.0,
      98.0,
      86.0
    ],
    "svg": "packs/glossy/reception-desk.svg"
  },
  {
    "slug": "bubbly-plant",
    "name": "Bubbly Plant",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "gameW": 53.1,
    "designW": 90,
    "widthUnits": 53.1,
    "heightUnits": 81.0,
    "viewBox": [
      20.0,
      11.0,
      59.0,
      90.0
    ],
    "svg": "packs/glossy/bubbly-plant.svg"
  },
  {
    "slug": "vine-planter",
    "name": "Hanging Vine Planter",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "gameW": 56.7,
    "designW": 90,
    "widthUnits": 56.7,
    "heightUnits": 99.9,
    "viewBox": [
      18.5,
      -0.5,
      63.0,
      111.0
    ],
    "svg": "packs/glossy/vine-planter.svg"
  },
  {
    "slug": "droplet-buddy",
    "name": "Droplet Buddy",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 32.0,
    "designW": 50,
    "widthUnits": 32.0,
    "heightUnits": 49.0,
    "viewBox": [
      18.0,
      3.0,
      64.0,
      98.0
    ],
    "svg": "packs/glossy/droplet-buddy.svg",
    "holdable": true
  },
  {
    "slug": "flower-cart",
    "name": "Flower Cart",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 173.4,
    "designW": 170,
    "widthUnits": 173.4,
    "heightUnits": 153.0,
    "viewBox": [
      -1.0,
      11.0,
      102.0,
      90.0
    ],
    "svg": "packs/glossy/flower-cart.svg"
  },
  {
    "slug": "globe-pendants",
    "name": "Globe Pendants",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "lighting",
    "size": "medium",
    "gameW": 92.4,
    "designW": 110,
    "widthUnits": 92.4,
    "heightUnits": 84.2,
    "viewBox": [
      8.0,
      -0.5,
      84.0,
      76.5
    ],
    "svg": "packs/glossy/globe-pendants.svg"
  },
  {
    "slug": "drop-lamp",
    "name": "Water-Drop Lamp",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "gameW": 32.4,
    "designW": 60,
    "widthUnits": 32.4,
    "heightUnits": 58.5,
    "viewBox": [
      23.0,
      -0.5,
      54.0,
      97.5
    ],
    "svg": "packs/glossy/drop-lamp.svg"
  },
  {
    "slug": "gold-floor-mirror",
    "name": "Gold Floor Mirror",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 52.2,
    "designW": 90,
    "widthUnits": 52.2,
    "heightUnits": 90.0,
    "viewBox": [
      21.0,
      1.0,
      58.0,
      100.0
    ],
    "svg": "packs/glossy/gold-floor-mirror.svg"
  },
  {
    "slug": "heart-pouf",
    "name": "Heart Pouf",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "small",
    "gameW": 58.4,
    "designW": 80,
    "widthUnits": 58.4,
    "heightUnits": 62.0,
    "viewBox": [
      13.5,
      23.5,
      73.0,
      77.5
    ],
    "svg": "packs/glossy/heart-pouf.svg"
  },
  {
    "slug": "swivel-stool",
    "name": "Swivel Stool",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "small",
    "gameW": 46.2,
    "designW": 70,
    "widthUnits": 46.2,
    "heightUnits": 51.8,
    "viewBox": [
      17.0,
      27.0,
      66.0,
      74.0
    ],
    "svg": "packs/glossy/swivel-stool.svg"
  },
  {
    "slug": "spray-bottle",
    "name": "Spray Bottle",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 26.4,
    "designW": 40,
    "widthUnits": 26.4,
    "heightUnits": 37.6,
    "viewBox": [
      19.0,
      7.0,
      66.0,
      94.0
    ],
    "svg": "packs/glossy/spray-bottle.svg",
    "holdable": true
  },
  {
    "slug": "comb-brush",
    "name": "Brush & Comb",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "toy",
    "size": "small",
    "gameW": 36.2,
    "designW": 50,
    "widthUnits": 36.2,
    "heightUnits": 44.5,
    "viewBox": [
      11.0,
      10.0,
      72.5,
      89.0
    ],
    "svg": "packs/glossy/comb-brush.svg",
    "holdable": true
  },
  {
    "slug": "towel-stack",
    "name": "Towel Stack",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 49.2,
    "designW": 60,
    "widthUnits": 49.2,
    "heightUnits": 43.2,
    "viewBox": [
      9.0,
      29.0,
      82.0,
      72.0
    ],
    "svg": "packs/glossy/towel-stack.svg",
    "holdable": true
  },
  {
    "slug": "blob-rug",
    "name": "Bubble-Gum Rug",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "gameW": 224.4,
    "designW": 240,
    "widthUnits": 224.4,
    "heightUnits": 92.4,
    "viewBox": [
      3.0,
      59.5,
      93.5,
      38.5
    ],
    "svg": "packs/glossy/blob-rug.svg"
  },
  {
    "slug": "pebble-rug",
    "name": "Mint Pebble Rug",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "rug",
    "size": "medium",
    "gameW": 156.8,
    "designW": 160,
    "widthUnits": 156.8,
    "heightUnits": 57.6,
    "viewBox": [
      1.0,
      62.0,
      98.0,
      36.0
    ],
    "svg": "packs/glossy/pebble-rug.svg"
  },
  {
    "slug": "heart-plant",
    "name": "Heart-Leaf Plant",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "plants",
    "tag": "plant",
    "size": "small",
    "gameW": 34.2,
    "designW": 60,
    "widthUnits": 34.2,
    "heightUnits": 54.3,
    "viewBox": [
      21.5,
      10.5,
      57.0,
      90.5
    ],
    "svg": "packs/glossy/heart-plant.svg",
    "holdable": true
  },
  {
    "slug": "bud-vase",
    "name": "Bud Vase",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 21.6,
    "designW": 40,
    "widthUnits": 21.6,
    "heightUnits": 39.6,
    "viewBox": [
      23.0,
      2.0,
      54.0,
      99.0
    ],
    "svg": "packs/glossy/bud-vase.svg",
    "holdable": true
  },
  {
    "slug": "perfume-bottle",
    "name": "Perfume Bottle",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 27.6,
    "designW": 40,
    "widthUnits": 27.6,
    "heightUnits": 37.2,
    "viewBox": [
      15.5,
      8.0,
      69.0,
      93.0
    ],
    "svg": "packs/glossy/perfume-bottle.svg",
    "holdable": true
  },
  {
    "slug": "scent-candle",
    "name": "Candle Jar",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "gameW": 24.8,
    "designW": 40,
    "widthUnits": 24.8,
    "heightUnits": 38.2,
    "viewBox": [
      19.0,
      5.5,
      62.0,
      95.5
    ],
    "svg": "packs/glossy/scent-candle.svg",
    "holdable": true
  },
  {
    "slug": "foot-spa",
    "name": "Foot Spa",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "appliance",
    "size": "medium",
    "gameW": 84.6,
    "designW": 90,
    "widthUnits": 84.6,
    "heightUnits": 62.1,
    "viewBox": [
      3.0,
      32.0,
      94.0,
      69.0
    ],
    "svg": "packs/glossy/foot-spa.svg"
  },
  {
    "slug": "mani-lamp",
    "name": "Nail Dryer",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "appliance",
    "size": "small",
    "gameW": 54.0,
    "designW": 60,
    "widthUnits": 54.0,
    "heightUnits": 44.4,
    "viewBox": [
      5.0,
      27.0,
      90.0,
      74.0
    ],
    "svg": "packs/glossy/mani-lamp.svg",
    "holdable": true
  },
  {
    "slug": "tiered-tray",
    "name": "Tiered Tray",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "gameW": 46.8,
    "designW": 60,
    "widthUnits": 46.8,
    "heightUnits": 60.0,
    "viewBox": [
      11.0,
      1.0,
      78.0,
      100.0
    ],
    "svg": "packs/glossy/tiered-tray.svg",
    "holdable": true
  },
  {
    "slug": "star-wall-sign",
    "name": "Sparkle Wall Light",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "gameW": 76.0,
    "designW": 80,
    "widthUnits": 76.0,
    "heightUnits": 76.0,
    "viewBox": [
      2.5,
      2.5,
      95.0,
      95.0
    ],
    "svg": "packs/glossy/star-wall-sign.svg"
  },
  {
    "slug": "waiting-bench",
    "name": "Waiting Bench",
    "type": "item",
    "pack": "glossy",
    "room": "salon",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "gameW": 166.6,
    "designW": 170,
    "widthUnits": 166.6,
    "heightUnits": 108.8,
    "viewBox": [
      1.0,
      37.0,
      98.0,
      64.0
    ],
    "svg": "packs/glossy/waiting-bench.svg"
  },
  {
    "type": "item",
    "slug": "cc-scallop-loveseat",
    "name": "Scalloped Loveseat",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-scallop-loveseat.svg",
    "widthUnits": 96,
    "heightUnits": 82,
    "gameW": 248,
    "viewBox": [
      2,
      18,
      96,
      82
    ],
    "room": "living"
  },
  {
    "type": "item",
    "slug": "cc-heart-pouf",
    "name": "Cottage Heart Pouf",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-heart-pouf.svg",
    "widthUnits": 80,
    "heightUnits": 72,
    "gameW": 124,
    "viewBox": [
      10,
      28,
      80,
      72
    ],
    "room": "living"
  },
  {
    "type": "item",
    "slug": "cc-flower-lamp",
    "name": "Flower Floor Lamp",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-flower-lamp.svg",
    "widthUnits": 56,
    "heightUnits": 98,
    "gameW": 86,
    "viewBox": [
      22,
      2,
      56,
      98
    ],
    "room": "living"
  },
  {
    "type": "item",
    "slug": "cc-petal-table",
    "name": "Petal Coffee Table",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-petal-table.svg",
    "widthUnits": 96,
    "heightUnits": 72,
    "gameW": 196,
    "viewBox": [
      2,
      28,
      96,
      72
    ],
    "room": "living"
  },
  {
    "type": "item",
    "slug": "cc-heart-rug",
    "name": "Cottage Heart Rug",
    "category": "decor",
    "tag": "decor",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-heart-rug.svg",
    "widthUnits": 100,
    "heightUnits": 68,
    "gameW": 250,
    "viewBox": [
      0,
      30,
      100,
      68
    ],
    "room": "living"
  },
  {
    "type": "item",
    "slug": "cc-record-player",
    "name": "Record Player",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-record-player.svg",
    "widthUnits": 88,
    "heightUnits": 78,
    "gameW": 148,
    "viewBox": [
      6,
      22,
      88,
      78
    ],
    "room": "living"
  },
  {
    "type": "item",
    "slug": "cc-macrame-swing",
    "name": "Macrame Swing Chair",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-macrame-swing.svg",
    "widthUnits": 84,
    "heightUnits": 98,
    "gameW": 168,
    "viewBox": [
      8,
      2,
      84,
      98
    ],
    "room": "living"
  },
  {
    "type": "item",
    "slug": "cc-fairy-shelf",
    "name": "Fairy-Light Shelf",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-fairy-shelf.svg",
    "widthUnits": 92,
    "heightUnits": 70,
    "gameW": 176,
    "viewBox": [
      4,
      16,
      92,
      70
    ],
    "room": "living",
    "wall": true,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "cc-canopy-daybed",
    "name": "Canopy Daybed",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-canopy-daybed.svg",
    "widthUnits": 96,
    "heightUnits": 98,
    "gameW": 276,
    "viewBox": [
      2,
      2,
      96,
      98
    ],
    "room": "bedroom"
  },
  {
    "type": "item",
    "slug": "cc-star-dresser",
    "name": "Star Dresser",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-star-dresser.svg",
    "widthUnits": 76,
    "heightUnits": 92,
    "gameW": 156,
    "viewBox": [
      12,
      8,
      76,
      92
    ],
    "room": "bedroom"
  },
  {
    "type": "item",
    "slug": "cc-heart-bed",
    "name": "Heart Headboard Bed",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-heart-bed.svg",
    "widthUnits": 96,
    "heightUnits": 96,
    "gameW": 236,
    "viewBox": [
      2,
      4,
      96,
      96
    ],
    "room": "bedroom"
  },
  {
    "type": "item",
    "slug": "cc-fairy-garland",
    "name": "Fairy-Light Garland",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-fairy-garland.svg",
    "widthUnits": 100,
    "heightUnits": 48,
    "gameW": 210,
    "viewBox": [
      0,
      8,
      100,
      48
    ],
    "room": "bedroom",
    "wall": true,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "cc-cloud-beanbag",
    "name": "Cloud Beanbag",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-cloud-beanbag.svg",
    "widthUnits": 92,
    "heightUnits": 74,
    "gameW": 156,
    "viewBox": [
      4,
      26,
      92,
      74
    ],
    "room": "bedroom"
  },
  {
    "type": "item",
    "slug": "cc-jewel-box",
    "name": "Jewelry Box",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "cottage",
    "svg": "packs/cottage/cc-jewel-box.svg",
    "widthUnits": 68,
    "heightUnits": 80,
    "gameW": 72,
    "viewBox": [
      16,
      18,
      68,
      80
    ],
    "room": "bedroom",
    "holdable": true
  },
  {
    "type": "item",
    "slug": "cc-cloud-lamp",
    "name": "Cloud Lamp",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "cottage",
    "svg": "packs/cottage/cc-cloud-lamp.svg",
    "widthUnits": 64,
    "heightUnits": 94,
    "gameW": 74,
    "viewBox": [
      18,
      6,
      64,
      94
    ],
    "room": "bedroom",
    "holdable": true
  },
  {
    "type": "item",
    "slug": "cc-window-seat",
    "name": "Window Seat",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-window-seat.svg",
    "widthUnits": 92,
    "heightUnits": 94,
    "gameW": 214,
    "viewBox": [
      4,
      6,
      92,
      94
    ],
    "room": "bedroom"
  },
  {
    "type": "item",
    "slug": "cc-pastel-range",
    "name": "Pastel Range",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-pastel-range.svg",
    "widthUnits": 88,
    "heightUnits": 88,
    "gameW": 172,
    "viewBox": [
      6,
      12,
      88,
      88
    ],
    "room": "kitchen"
  },
  {
    "type": "item",
    "slug": "cc-mint-fridge",
    "name": "Mint Fridge",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-mint-fridge.svg",
    "widthUnits": 68,
    "heightUnits": 96,
    "gameW": 132,
    "viewBox": [
      16,
      4,
      68,
      96
    ],
    "room": "kitchen"
  },
  {
    "type": "item",
    "slug": "cc-cupcake-stand",
    "name": "Cupcake Stand",
    "category": "food",
    "tag": "food",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-cupcake-stand.svg",
    "widthUnits": 76,
    "heightUnits": 90,
    "gameW": 128,
    "viewBox": [
      12,
      10,
      76,
      90
    ],
    "room": "kitchen",
    "holdable": false
  },
  {
    "type": "item",
    "slug": "cc-teapot-set",
    "name": "Teapot Set",
    "category": "food",
    "tag": "food",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-teapot-set.svg",
    "widthUnits": 92,
    "heightUnits": 72,
    "gameW": 150,
    "viewBox": [
      4,
      28,
      92,
      72
    ],
    "room": "kitchen",
    "holdable": false
  },
  {
    "type": "item",
    "slug": "cc-bakery-shelf",
    "name": "Bakery Shelf",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-bakery-shelf.svg",
    "widthUnits": 84,
    "heightUnits": 94,
    "gameW": 156,
    "viewBox": [
      8,
      6,
      84,
      94
    ],
    "room": "kitchen"
  },
  {
    "type": "item",
    "slug": "cc-breakfast-table",
    "name": "Round Breakfast Table",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-breakfast-table.svg",
    "widthUnits": 92,
    "heightUnits": 78,
    "gameW": 186,
    "viewBox": [
      4,
      22,
      92,
      78
    ],
    "room": "kitchen"
  },
  {
    "type": "item",
    "slug": "cc-macaron-jar",
    "name": "Macaron Jar",
    "category": "food",
    "tag": "food",
    "size": "small",
    "pack": "cottage",
    "svg": "packs/cottage/cc-macaron-jar.svg",
    "widthUnits": 56,
    "heightUnits": 92,
    "gameW": 64,
    "viewBox": [
      22,
      8,
      56,
      92
    ],
    "room": "kitchen",
    "holdable": true
  },
  {
    "type": "item",
    "slug": "cc-flower-kettle",
    "name": "Flower Kettle",
    "category": "food",
    "tag": "food",
    "size": "small",
    "pack": "cottage",
    "svg": "packs/cottage/cc-flower-kettle.svg",
    "widthUnits": 76,
    "heightUnits": 84,
    "gameW": 78,
    "viewBox": [
      12,
      16,
      76,
      84
    ],
    "room": "kitchen",
    "holdable": true
  },
  {
    "type": "item",
    "slug": "cc-light-vanity",
    "name": "Lighted Vanity",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-light-vanity.svg",
    "widthUnits": 92,
    "heightUnits": 98,
    "gameW": 196,
    "viewBox": [
      4,
      2,
      92,
      98
    ],
    "room": "salon"
  },
  {
    "type": "item",
    "slug": "cc-bubble-chair",
    "name": "Bubble Chair",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-bubble-chair.svg",
    "widthUnits": 84,
    "heightUnits": 92,
    "gameW": 142,
    "viewBox": [
      8,
      8,
      84,
      92
    ],
    "room": "salon"
  },
  {
    "type": "item",
    "slug": "cc-mani-chair",
    "name": "Mani-Pedi Chair",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-mani-chair.svg",
    "widthUnits": 96,
    "heightUnits": 84,
    "gameW": 188,
    "viewBox": [
      2,
      16,
      96,
      84
    ],
    "room": "salon"
  },
  {
    "type": "item",
    "slug": "cc-ribbon-mirror",
    "name": "Ribbon Mirror",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-ribbon-mirror.svg",
    "widthUnits": 68,
    "heightUnits": 94,
    "gameW": 112,
    "viewBox": [
      16,
      4,
      68,
      94
    ],
    "room": "salon",
    "wall": true,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "cc-perfume-tray",
    "name": "Perfume Tray",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "cottage",
    "svg": "packs/cottage/cc-perfume-tray.svg",
    "widthUnits": 92,
    "heightUnits": 62,
    "gameW": 108,
    "viewBox": [
      4,
      36,
      92,
      62
    ],
    "room": "salon",
    "holdable": false
  },
  {
    "type": "item",
    "slug": "cc-dryer-chair",
    "name": "Hair-Dryer Chair",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-dryer-chair.svg",
    "widthUnits": 88,
    "heightUnits": 96,
    "gameW": 164,
    "viewBox": [
      6,
      4,
      88,
      96
    ],
    "room": "salon"
  },
  {
    "type": "item",
    "slug": "cc-heart-clock",
    "room": "any",
    "name": "Heart Wall Clock",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "cottage",
    "svg": "packs/cottage/cc-heart-clock.svg",
    "widthUnits": 72,
    "heightUnits": 82,
    "gameW": 84,
    "viewBox": [
      14,
      10,
      72,
      82
    ],
    "wall": true,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "cc-scallop-curtains",
    "room": "any",
    "name": "Scallop Curtains",
    "category": "decor",
    "tag": "decor",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-scallop-curtains.svg",
    "widthUnits": 96,
    "heightUnits": 94,
    "gameW": 196,
    "viewBox": [
      2,
      4,
      96,
      94
    ],
    "wall": true,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "cc-mushroom-stool",
    "room": "living",
    "name": "Mushroom Stool",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-mushroom-stool.svg",
    "widthUnits": 80,
    "heightUnits": 84,
    "gameW": 112,
    "viewBox": [
      10,
      16,
      80,
      84
    ]
  },
  {
    "type": "item",
    "slug": "cc-plant-wall",
    "room": "any",
    "name": "Plant Wall",
    "category": "plants",
    "tag": "plants",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-plant-wall.svg",
    "widthUnits": 92,
    "heightUnits": 90,
    "gameW": 176,
    "viewBox": [
      4,
      6,
      92,
      90
    ],
    "wall": true,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "cc-cottage-aquarium",
    "room": "living",
    "name": "Bubble Aquarium",
    "category": "pets",
    "tag": "pets",
    "size": "medium",
    "pack": "cottage",
    "svg": "packs/cottage/cc-cottage-aquarium.svg",
    "widthUnits": 84,
    "heightUnits": 90,
    "gameW": 136,
    "viewBox": [
      8,
      10,
      84,
      90
    ]
  },
  {
    "type": "item",
    "slug": "cc-reading-nook",
    "room": "bedroom",
    "name": "Cozy Reading Nook",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "cottage",
    "svg": "packs/cottage/cc-reading-nook.svg",
    "widthUnits": 92,
    "heightUnits": 96,
    "gameW": 210,
    "viewBox": [
      4,
      4,
      92,
      96
    ]
  },
  {
    "type": "item",
    "slug": "wc-knit-armchair",
    "name": "Knit-Blanket Armchair",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-knit-armchair.webp",
    "widthUnits": 720,
    "heightUnits": 667,
    "gameW": 156,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-plaid-sofa",
    "name": "Plaid Cabin Sofa",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-plaid-sofa.webp",
    "widthUnits": 720,
    "heightUnits": 313,
    "gameW": 235,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-stone-hearth",
    "name": "Stone Hearth Fireplace",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-stone-hearth.webp",
    "widthUnits": 720,
    "heightUnits": 624,
    "gameW": 204,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-woodstove",
    "name": "Woodstove",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-woodstove.webp",
    "widthUnits": 359,
    "heightUnits": 720,
    "gameW": 140,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-sled-table",
    "name": "Sled Coffee Table",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-sled-table.webp",
    "widthUnits": 693,
    "heightUnits": 351,
    "gameW": 210,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-log-bench",
    "name": "Log Bench",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-log-bench.webp",
    "widthUnits": 720,
    "heightUnits": 268,
    "gameW": 210,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-window-seat",
    "name": "Snowy Window Seat",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-window-seat.webp",
    "widthUnits": 564,
    "heightUnits": 628,
    "gameW": 214,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-pinecone-table",
    "name": "Pinecone Side Table",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-pinecone-table.webp",
    "widthUnits": 536,
    "heightUnits": 720,
    "gameW": 108,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-mitten-ottoman",
    "name": "Mitten Ottoman",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-mitten-ottoman.webp",
    "widthUnits": 643,
    "heightUnits": 720,
    "gameW": 130,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-birch-basket",
    "name": "Birch Log Basket",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-birch-basket.webp",
    "widthUnits": 596,
    "heightUnits": 720,
    "gameW": 140,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-frosted-pine",
    "name": "Frosted Pine",
    "room": "living",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-frosted-pine.webp",
    "widthUnits": 419,
    "heightUnits": 720,
    "gameW": 150,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-twinkle-lamp",
    "name": "Twinkle-Light Floor Lamp",
    "room": "living",
    "category": "furniture",
    "tag": "lighting",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-twinkle-lamp.webp",
    "widthUnits": 263,
    "heightUnits": 720,
    "gameW": 96,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-holiday-tree",
    "name": "Decorated Holiday Tree",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-holiday-tree.webp",
    "widthUnits": 470,
    "heightUnits": 720,
    "gameW": 180,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-plaid-bed",
    "name": "Red Plaid Quilt Bed",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-plaid-bed.webp",
    "widthUnits": 720,
    "heightUnits": 570,
    "gameW": 290,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-ice-wardrobe",
    "name": "Ice-Blue Wardrobe",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-ice-wardrobe.webp",
    "widthUnits": 449,
    "heightUnits": 720,
    "gameW": 168,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-snow-nightstand",
    "name": "Snowflake Nightstand",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-snow-nightstand.webp",
    "widthUnits": 720,
    "heightUnits": 607,
    "gameW": 112,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-fur-bench",
    "name": "Fur-Trim Bench",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-fur-bench.webp",
    "widthUnits": 720,
    "heightUnits": 258,
    "gameW": 190,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-frost-bookcase",
    "name": "Frosty Bookcase",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-frost-bookcase.webp",
    "widthUnits": 533,
    "heightUnits": 720,
    "gameW": 170,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-globe-lamp",
    "name": "Snow-Globe Lamp",
    "room": "bedroom",
    "category": "furniture",
    "tag": "lighting",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-globe-lamp.webp",
    "widthUnits": 438,
    "heightUnits": 720,
    "gameW": 96,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-penguin-chair",
    "name": "Penguin Plush Chair",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-penguin-chair.webp",
    "widthUnits": 662,
    "heightUnits": 720,
    "gameW": 140,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-sock-hamper",
    "name": "Cozy Sock Hamper",
    "room": "bedroom",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-sock-hamper.webp",
    "widthUnits": 500,
    "heightUnits": 720,
    "gameW": 130,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-cocoa-cart",
    "name": "Cocoa Cart",
    "room": "kitchen",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-cocoa-cart.webp",
    "widthUnits": 720,
    "heightUnits": 670,
    "gameW": 170,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-peppermint-counter",
    "name": "Peppermint Counter",
    "room": "kitchen",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-peppermint-counter.webp",
    "widthUnits": 720,
    "heightUnits": 293,
    "gameW": 250,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-cookie-oven",
    "name": "Cookie Oven",
    "room": "kitchen",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-cookie-oven.webp",
    "widthUnits": 627,
    "heightUnits": 720,
    "gameW": 168,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-mug-shelf",
    "name": "Mug Tree Shelf",
    "room": "kitchen",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-mug-shelf.webp",
    "widthUnits": 720,
    "heightUnits": 283,
    "gameW": 150,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-gingerbread",
    "name": "Gingerbread Cottage",
    "room": "kitchen",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-gingerbread.webp",
    "widthUnits": 693,
    "heightUnits": 720,
    "gameW": 160,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-cookie-plate",
    "name": "Cookie Plate",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-cookie-plate.webp",
    "widthUnits": 720,
    "heightUnits": 528,
    "gameW": 120,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-marshmallow-jar",
    "name": "Marshmallow Jar",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-marshmallow-jar.webp",
    "widthUnits": 478,
    "heightUnits": 720,
    "gameW": 86,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-cocoa-pot",
    "name": "Cocoa Pot",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-cocoa-pot.webp",
    "widthUnits": 676,
    "heightUnits": 720,
    "gameW": 100,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-cinnamon-tray",
    "name": "Cinnamon Roll Tray",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-cinnamon-tray.webp",
    "widthUnits": 150,
    "heightUnits": 45,
    "gameW": 150,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-snowman",
    "name": "Snowman Buddy",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-snowman.webp",
    "widthUnits": 474,
    "heightUnits": 720,
    "gameW": 100,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-snow-globe",
    "name": "Snow Globe",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-snow-globe.webp",
    "widthUnits": 549,
    "heightUnits": 720,
    "gameW": 110,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-cocoa-mug",
    "name": "Mug of Cocoa",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-cocoa-mug.webp",
    "widthUnits": 720,
    "heightUnits": 675,
    "gameW": 78,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-mitten-line",
    "name": "Mittens on a Line",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-mitten-line.webp",
    "widthUnits": 720,
    "heightUnits": 406,
    "gameW": 170,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "wc-ice-skates",
    "name": "Ice Skates",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-ice-skates.webp",
    "widthUnits": 100,
    "heightUnits": 100,
    "gameW": 100,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-snowshoes",
    "name": "Snowshoes",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-snowshoes.webp",
    "widthUnits": 453,
    "heightUnits": 720,
    "gameW": 110,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-pinecone-garland",
    "name": "Pinecone Garland",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-pinecone-garland.webp",
    "widthUnits": 720,
    "heightUnits": 192,
    "gameW": 180,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "wc-berry-wreath",
    "name": "Berry Wreath",
    "room": "any",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-berry-wreath.webp",
    "widthUnits": 676,
    "heightUnits": 720,
    "gameW": 96,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "wc-twinkle-string",
    "name": "Twinkle Light String",
    "room": "any",
    "category": "decor",
    "tag": "lighting",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-twinkle-string.webp",
    "widthUnits": 720,
    "heightUnits": 144,
    "gameW": 180,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "wc-lantern",
    "name": "Lantern",
    "room": "any",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-lantern.webp",
    "widthUnits": 327,
    "heightUnits": 720,
    "gameW": 84,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-candle-trio",
    "name": "LED Candle Trio",
    "room": "living",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-candle-trio.webp",
    "widthUnits": 700,
    "heightUnits": 648,
    "gameW": 100,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-snow-mobile",
    "name": "Snowflake Mobile",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-snow-mobile.webp",
    "widthUnits": 441,
    "heightUnits": 720,
    "gameW": 120,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "wc-polar-plush",
    "name": "Polar Bear Plush",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-polar-plush.webp",
    "widthUnits": 570,
    "heightUnits": 720,
    "gameW": 96,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-penguin-plush",
    "name": "Penguin Plush",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-penguin-plush.webp",
    "widthUnits": 508,
    "heightUnits": 720,
    "gameW": 90,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-peppermint-rug",
    "name": "Peppermint Swirl Rug",
    "room": "any",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-peppermint-rug.webp",
    "widthUnits": 720,
    "heightUnits": 492,
    "gameW": 250,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-pom-rug",
    "name": "Knit Pom Rug",
    "room": "any",
    "category": "decor",
    "tag": "rug",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-pom-rug.webp",
    "widthUnits": 720,
    "heightUnits": 399,
    "gameW": 240,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-cabin-picture",
    "name": "Cabin Picture",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-cabin-picture.webp",
    "widthUnits": 720,
    "heightUnits": 615,
    "gameW": 110,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "wc-snow-window",
    "name": "Snowy Window Art",
    "room": "any",
    "category": "decor",
    "tag": "lighting",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-snow-window.webp",
    "widthUnits": 657,
    "heightUnits": 720,
    "gameW": 140,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "wc-present-stack",
    "name": "Wrapped Present Stack",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-present-stack.webp",
    "widthUnits": 492,
    "heightUnits": 720,
    "gameW": 110,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-bauble-garland",
    "name": "Ribbon Bauble Garland",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-bauble-garland.webp",
    "widthUnits": 720,
    "heightUnits": 204,
    "gameW": 180,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "wc-stocking-row",
    "name": "Knit Stocking Row",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-stocking-row.webp",
    "widthUnits": 720,
    "heightUnits": 538,
    "gameW": 170,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "wc-cane-lamp",
    "name": "Candy Cane Lamp",
    "room": "any",
    "category": "decor",
    "tag": "lighting",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-cane-lamp.webp",
    "widthUnits": 90,
    "heightUnits": 234,
    "gameW": 90,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-star-topper",
    "name": "Star Tree Topper",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-star-topper.webp",
    "widthUnits": 545,
    "heightUnits": 720,
    "gameW": 80,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-poinsettia",
    "name": "Poinsettia Pot",
    "room": "any",
    "category": "plants",
    "tag": "plant",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-poinsettia.webp",
    "widthUnits": 626,
    "heightUnits": 720,
    "gameW": 110,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-holly",
    "name": "Holly Sprig",
    "room": "any",
    "category": "plants",
    "tag": "plant",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-holly.webp",
    "widthUnits": 720,
    "heightUnits": 719,
    "gameW": 100,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "wc-nutcracker",
    "name": "Nutcracker Friend",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-nutcracker.webp",
    "widthUnits": 222,
    "heightUnits": 720,
    "gameW": 80,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-reindeer",
    "name": "Reindeer Plush",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-reindeer.webp",
    "widthUnits": 427,
    "heightUnits": 720,
    "gameW": 96,
    "holdable": true
  },
  {
    "type": "item",
    "slug": "wc-sleigh-planter",
    "name": "Sleigh Planter",
    "room": "any",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-sleigh-planter.webp",
    "widthUnits": 720,
    "heightUnits": 612,
    "gameW": 160,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-gingerbread-village",
    "name": "Gingerbread Village",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-gingerbread-village.webp",
    "widthUnits": 720,
    "heightUnits": 298,
    "gameW": 156,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-snowdrift",
    "name": "Soft Snowdrift",
    "room": "backyard",
    "category": "decor",
    "tag": "decor",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-snowdrift.webp",
    "widthUnits": 510,
    "heightUnits": 291,
    "gameW": 170,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-powder-pile",
    "name": "Little Powder Pile",
    "room": "backyard",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "winter",
    "png": "packs/winter/wc-powder-pile.webp",
    "widthUnits": 270,
    "heightUnits": 180,
    "gameW": 90,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-garden-arch",
    "name": "Frosted Garden Arch",
    "room": "backyard",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-garden-arch.webp",
    "widthUnits": 540,
    "heightUnits": 729,
    "gameW": 180,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-garden-bench",
    "name": "Snowy Garden Bench",
    "room": "backyard",
    "category": "furniture",
    "tag": "furniture",
    "size": "large",
    "pack": "winter",
    "png": "packs/winter/wc-garden-bench.webp",
    "widthUnits": 720,
    "heightUnits": 477,
    "gameW": 240,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-ribbon-sled",
    "name": "Red Ribbon Sled",
    "room": "backyard",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-ribbon-sled.webp",
    "widthUnits": 450,
    "heightUnits": 261,
    "gameW": 150,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-yard-pine",
    "name": "Snow-Dusted Yard Pine",
    "room": "backyard",
    "category": "plants",
    "tag": "plant",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-yard-pine.webp",
    "widthUnits": 480,
    "heightUnits": 843,
    "gameW": 160,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "wc-mistletoe",
    "name": "Kissing Mistletoe",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "winter",
    "png": "packs/winter/wc-mistletoe.webp",
    "widthUnits": 300,
    "heightUnits": 447,
    "gameW": 100,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "hw-star-pumpkin",
    "name": "Starry Glow Pumpkin",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "halloween",
    "png": "packs/halloween/hw-star-pumpkin.webp",
    "widthUnits": 680,
    "heightUnits": 720,
    "gameW": 54,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "hw-heart-pumpkin",
    "name": "Heart and Moon Pumpkin",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "halloween",
    "png": "packs/halloween/hw-heart-pumpkin.webp",
    "widthUnits": 720,
    "heightUnits": 714,
    "gameW": 54,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "hw-moon-lantern",
    "name": "Moonbeam Lantern",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "halloween",
    "png": "packs/halloween/hw-moon-lantern.webp",
    "widthUnits": 357,
    "heightUnits": 720,
    "gameW": 44,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "hw-witch-hat",
    "name": "Starry Witch Hat",
    "room": "bedroom",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "halloween",
    "png": "packs/halloween/hw-witch-hat.webp",
    "widthUnits": 720,
    "heightUnits": 703,
    "gameW": 56,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "hw-cauldron",
    "name": "Bubbly Cauldron",
    "room": "kitchen",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "halloween",
    "png": "packs/halloween/hw-cauldron.webp",
    "widthUnits": 675,
    "heightUnits": 720,
    "gameW": 70,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "hw-hay-bale",
    "name": "Harvest Hay Bale",
    "room": "living",
    "category": "furniture",
    "tag": "furniture",
    "size": "medium",
    "pack": "halloween",
    "png": "packs/halloween/hw-hay-bale.webp",
    "widthUnits": 720,
    "heightUnits": 627,
    "gameW": 96,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "hw-ghost-sheet",
    "name": "Friendly Sheet Ghost",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "halloween",
    "png": "packs/halloween/hw-ghost-sheet.webp",
    "widthUnits": 564,
    "heightUnits": 720,
    "gameW": 54,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "hw-cat-statue",
    "name": "Black Cat Statue",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "halloween",
    "png": "packs/halloween/hw-cat-statue.webp",
    "widthUnits": 336,
    "heightUnits": 720,
    "gameW": 44,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "hw-candy-bowl",
    "name": "Treat Bowl",
    "room": "kitchen",
    "category": "food",
    "tag": "food",
    "size": "small",
    "pack": "halloween",
    "png": "packs/halloween/hw-candy-bowl.webp",
    "widthUnits": 720,
    "heightUnits": 641,
    "gameW": 56,
    "holdable": false
  },
  {
    "type": "item",
    "slug": "hw-leaf-garland",
    "name": "Autumn Leaf Garland",
    "room": "living",
    "category": "decor",
    "tag": "decor",
    "size": "medium",
    "pack": "halloween",
    "png": "packs/halloween/hw-leaf-garland.webp",
    "widthUnits": 720,
    "heightUnits": 221,
    "gameW": 150,
    "holdable": false,
    "wall": true
  },
  {
    "type": "item",
    "slug": "hw-moon-cling",
    "name": "Moon and Stars Window Cling",
    "room": "bedroom",
    "category": "decor",
    "tag": "decor",
    "size": "small",
    "pack": "halloween",
    "png": "packs/halloween/hw-moon-cling.webp",
    "widthUnits": 678,
    "heightUnits": 720,
    "gameW": 60,
    "holdable": false,
    "wall": true
  }
]
`,tk=`[
  {
    "slug": "leafy-cream",
    "name": "Leafy Cream",
    "type": "wallpaper",
    "pack": "welcome-home",
    "svg": "welcome-home/leafy-cream.svg"
  },
  {
    "slug": "orange-gingham",
    "name": "Orange Gingham",
    "type": "wallpaper",
    "pack": "welcome-home",
    "svg": "welcome-home/orange-gingham.svg"
  },
  {
    "slug": "wood-panel",
    "name": "Wood Panel",
    "type": "wallpaper",
    "pack": "welcome-home",
    "svg": "welcome-home/wood-panel.svg"
  },
  {
    "slug": "wood-planks",
    "name": "Wood Planks",
    "type": "floor",
    "pack": "welcome-home",
    "svg": "welcome-home/wood-planks.svg"
  },
  {
    "slug": "terracotta-tiles",
    "name": "Terracotta Tiles",
    "type": "floor",
    "pack": "welcome-home",
    "svg": "welcome-home/terracotta-tiles.svg"
  },
  {
    "slug": "sunny-stars",
    "name": "Sunny Stars",
    "type": "wallpaper",
    "pack": "sunny-vibes",
    "svg": "sunny-vibes/sunny-stars.svg"
  },
  {
    "slug": "mint-checks",
    "name": "Mint Checks",
    "type": "wallpaper",
    "pack": "sunny-vibes",
    "svg": "sunny-vibes/mint-checks.svg"
  },
  {
    "slug": "sky-clouds",
    "name": "Sky Clouds",
    "type": "wallpaper",
    "pack": "sunny-vibes",
    "svg": "sunny-vibes/sky-clouds.svg"
  },
  {
    "slug": "butter-check-floor",
    "name": "Butter Check Floor",
    "type": "floor",
    "pack": "sunny-vibes",
    "svg": "sunny-vibes/butter-check-floor.svg"
  },
  {
    "slug": "sky-tiles",
    "name": "Sky Tiles",
    "type": "floor",
    "pack": "sunny-vibes",
    "svg": "sunny-vibes/sky-tiles.svg"
  },
  {
    "slug": "pink-hearts",
    "name": "Pink Hearts",
    "type": "wallpaper",
    "pack": "glossy",
    "svg": "glossy/pink-hearts.svg"
  },
  {
    "slug": "lilac-stripes",
    "name": "Lilac Stripes",
    "type": "wallpaper",
    "pack": "glossy",
    "svg": "glossy/lilac-stripes.svg"
  },
  {
    "slug": "mint-bubbles",
    "name": "Mint Bubbles",
    "type": "wallpaper",
    "pack": "glossy",
    "svg": "glossy/mint-bubbles.svg"
  },
  {
    "slug": "pink-check-floor",
    "name": "Pink Check Floor",
    "type": "floor",
    "pack": "glossy",
    "svg": "glossy/pink-check-floor.svg"
  },
  {
    "slug": "lilac-terrazzo",
    "name": "Lilac Terrazzo",
    "type": "floor",
    "pack": "glossy",
    "svg": "glossy/lilac-terrazzo.svg"
  },
  {
    "slug": "cloud-sky",
    "name": "Cloud Sky",
    "type": "wallpaper",
    "pack": "nursery",
    "svg": "nursery/cloud-sky.svg"
  },
  {
    "slug": "tiny-hearts",
    "name": "Tiny Hearts",
    "type": "wallpaper",
    "pack": "nursery",
    "svg": "nursery/tiny-hearts.svg"
  },
  {
    "slug": "star-sprinkle",
    "name": "Star Sprinkle",
    "type": "wallpaper",
    "pack": "nursery",
    "svg": "nursery/star-sprinkle.svg"
  },
  {
    "slug": "soft-carpet",
    "name": "Soft Carpet",
    "type": "floor",
    "pack": "nursery",
    "svg": "nursery/soft-carpet.svg"
  },
  {
    "slug": "pastel-planks",
    "name": "Pastel Planks",
    "type": "floor",
    "pack": "nursery",
    "svg": "nursery/pastel-planks.svg"
  },
  {
    "slug": "cc-lilac-gingham",
    "name": "Lilac Gingham",
    "type": "wallpaper",
    "pack": "cottage",
    "svg": "cottage/cc-lilac-gingham.svg"
  },
  {
    "slug": "cc-peach-scallops",
    "name": "Peach Scallops",
    "type": "wallpaper",
    "pack": "cottage",
    "svg": "cottage/cc-peach-scallops.svg"
  },
  {
    "slug": "cc-mint-florals",
    "name": "Mint Florals",
    "type": "wallpaper",
    "pack": "cottage",
    "svg": "cottage/cc-mint-florals.svg"
  },
  {
    "slug": "cc-pink-plaid",
    "name": "Pink Plaid",
    "type": "wallpaper",
    "pack": "cottage",
    "svg": "cottage/cc-pink-plaid.svg"
  },
  {
    "slug": "cc-butter-polka",
    "name": "Butter Polka",
    "type": "wallpaper",
    "pack": "cottage",
    "svg": "cottage/cc-butter-polka.svg"
  },
  {
    "slug": "cc-lavender-lattice",
    "name": "Lavender Lattice",
    "type": "wallpaper",
    "pack": "cottage",
    "svg": "cottage/cc-lavender-lattice.svg"
  },
  {
    "slug": "cc-rose-herringbone",
    "name": "Rose Herringbone",
    "type": "floor",
    "pack": "cottage",
    "svg": "cottage/cc-rose-herringbone.svg"
  },
  {
    "slug": "cc-cream-hex",
    "name": "Cream Hex Tiles",
    "type": "floor",
    "pack": "cottage",
    "svg": "cottage/cc-cream-hex.svg"
  },
  {
    "slug": "cc-rag-planks",
    "name": "Pastel Rag Rug",
    "type": "floor",
    "pack": "cottage",
    "svg": "cottage/cc-rag-planks.svg"
  },
  {
    "slug": "cc-mint-checks",
    "name": "Mint Gingham Floor",
    "type": "floor",
    "pack": "cottage",
    "svg": "cottage/cc-mint-checks.svg"
  },
  {
    "slug": "wc-snowflake-sky",
    "name": "Snowflake Sky",
    "type": "wallpaper",
    "pack": "winter",
    "png": "winter/wc-snowflake-sky.webp"
  },
  {
    "slug": "wc-mint-pine",
    "name": "Mint Pine Sprigs",
    "type": "wallpaper",
    "pack": "winter",
    "png": "winter/wc-mint-pine.webp"
  },
  {
    "slug": "wc-candy-stripe",
    "name": "Candy Stripe",
    "type": "wallpaper",
    "pack": "winter",
    "png": "winter/wc-candy-stripe.webp"
  },
  {
    "slug": "wc-red-plaid",
    "name": "Cozy Red Plaid",
    "type": "wallpaper",
    "pack": "winter",
    "png": "winter/wc-red-plaid.webp"
  },
  {
    "slug": "wc-frosty-dots",
    "name": "Frosty Dots",
    "type": "wallpaper",
    "pack": "winter",
    "png": "winter/wc-frosty-dots.webp"
  },
  {
    "slug": "wc-cabin-planks",
    "name": "Cabin Planks",
    "type": "floor",
    "pack": "winter",
    "png": "winter/wc-cabin-planks.webp"
  },
  {
    "slug": "wc-snow-knit",
    "name": "Snow Knit Carpet",
    "type": "floor",
    "pack": "winter",
    "png": "winter/wc-snow-knit.webp"
  },
  {
    "slug": "wc-peppermint-tiles",
    "name": "Peppermint Tiles",
    "type": "floor",
    "pack": "winter",
    "png": "winter/wc-peppermint-tiles.webp"
  }
]
`,nk="/cozy-preview/assets/alarm-clock-BCd1-e86.svg",sk="/cozy-preview/assets/bedtime-snack-BoNDQqOK.svg",ok="/cozy-preview/assets/book-stack-upnp1NwG.svg",ik="/cozy-preview/assets/bunk-bed-YZiRWNFR.svg",rk="/cozy-preview/assets/bunny-slippers-PNucIc_Q.svg",ak="/cozy-preview/assets/canopy-bed-BwWkRhe2.svg",lk="/cozy-preview/assets/cat-bed-B8ULFbHc.svg",ck="/cozy-preview/assets/cloud-rug-CFl6aZc5.svg",dk="/cozy-preview/assets/cloud-shelf-DF5b_IoZ.svg",fk="/cozy-preview/assets/cork-board-Bj5OuLbv.svg",pk="/cozy-preview/assets/daisy-pot-Cy8SrSS6.svg",hk="/cozy-preview/assets/desk-2rRtV3Vk.svg",uk="/cozy-preview/assets/dino-plush-Dq_qccf0.svg",gk="/cozy-preview/assets/doll-house-BrC3RiST.svg",mk="/cozy-preview/assets/dresser-__9TGuYc.svg",yk="/cozy-preview/assets/egg-chair-CtiaqWNQ.svg",wk="/cozy-preview/assets/floor-fan-Dt9SIAmB.svg",bk="/cozy-preview/assets/guinea-pig-CwLeNU_S.svg",vk="/cozy-preview/assets/hamster-cage-lQ6r7saV.svg",kk="/cozy-preview/assets/heart-rug-CBDvH6Q6.svg",_k="/cozy-preview/assets/lava-lamp-DEuHvlco.svg",$k="/cozy-preview/assets/moon-night-light-CAKsjYZv.svg",xk="/cozy-preview/assets/nightstand-Bgsh0YUi.svg",Mk="/cozy-preview/assets/paper-lantern-CErOGyrT.svg",Lk="/cozy-preview/assets/piggy-bank-DsHrmOcp.svg",Ek="/cozy-preview/assets/plant-stand-DDyIDaL0.svg",Sk="/cozy-preview/assets/play-tent-Bsawe52j.svg",Tk="/cozy-preview/assets/star-mobile-DzOGs-Jo.svg",Ak="/cozy-preview/assets/toy-chest-6iPrDiZH.svg",Pk="/cozy-preview/assets/toy-robot-OaCEwmDT.svg",Rk="/cozy-preview/assets/toy-train-D5GqAnpy.svg",Ck="/cozy-preview/assets/unicorn-plush-C0W1eEs9.svg",Ik="/cozy-preview/assets/wardrobe-Dn492IK0.svg",Bk="/cozy-preview/assets/bananas-aPQwdEVo.svg",Ok="/cozy-preview/assets/bar-stool-DWxhX1Ah.svg",Dk="/cozy-preview/assets/bread-loaf-C9cEAYcl.svg",zk="/cozy-preview/assets/chick-BTEVfgqU.svg",Hk="/cozy-preview/assets/china-hutch-BTmMY6rg.svg",Wk="/cozy-preview/assets/cocoa-mug-CraNCc9b.svg",Vk="/cozy-preview/assets/cookie-jar-ripj0oyT.svg",Uk="/cozy-preview/assets/cooking-pot-BWtfOm9f.svg",Qk="/cozy-preview/assets/cupcake-DFCw42xb.svg",Nk="/cozy-preview/assets/dish-rack-BpVmmU6k.svg",qk="/cozy-preview/assets/fruit-bowl-Dw9lsB3B.svg",Fk="/cozy-preview/assets/frying-pan-CTBY6MC_.svg",jk="/cozy-preview/assets/happy-fridge-D7ENuEJs.svg",Zk="/cozy-preview/assets/herb-box-CdRxefnV.svg",Gk="/cozy-preview/assets/high-chair-BQtLYlq4.svg",Yk="/cozy-preview/assets/ice-cream-DydSyNXx.svg",Kk="/cozy-preview/assets/kettle-D1nuAiG_.svg",Xk="/cozy-preview/assets/kitchen-counter-C8sTAZ-V.svg",Jk="/cozy-preview/assets/kitchen-sink-CYjDcd1n.svg",e_="/cozy-preview/assets/lemon-tree-CZz-Vy3P.svg",t_="/cozy-preview/assets/microwave-lopm-FCT.svg",n_="/cozy-preview/assets/milk-bottle-DxcUA6XT.svg",s_="/cozy-preview/assets/pancakes-CLqxnc5R.svg",o_="/cozy-preview/assets/pantry-shelf-Azdxpmzd.svg",i_="/cozy-preview/assets/pendant-lamp-fZv6y1p0.svg",r_="/cozy-preview/assets/pet-bowl-ETL_EOAP.svg",a_="/cozy-preview/assets/rice-cooker-JX0L4bi2.svg",l_="/cozy-preview/assets/runner-rug-BbUgZFy4.svg",c_="/cozy-preview/assets/spice-rack-D9kAw-vT.svg",d_="/cozy-preview/assets/stand-mixer-CZrLn00l.svg",f_="/cozy-preview/assets/teapot-CtPOJzEm.svg",p_="/cozy-preview/assets/toaster-CNk0hJDw.svg",h_="/cozy-preview/assets/utensil-rail-B0QkGP3A.svg",u_="/cozy-preview/assets/watermelon-slice-VzvgalD5.svg",g_="/cozy-preview/assets/aquarium-BlhJ9UCr.svg",m_="/cozy-preview/assets/arc-floor-lamp-DL5cEVzq.svg",y_="/cozy-preview/assets/bean-bag-CauyDuZQ.svg",w_="/cozy-preview/assets/bird-cage-xqeVahX7.svg",b_="/cozy-preview/assets/blanket-basket-B4LREUo9.svg",v_="/cozy-preview/assets/building-blocks-DbtoodPT.svg",k_="/cozy-preview/assets/coffee-table-ZYO2ApH6.svg",__="/cozy-preview/assets/comfy-armchair-tjNYbfgO.svg",$_="/cozy-preview/assets/cubby-shelf-CLzTUpiz.svg",x_="/cozy-preview/assets/daisy-rug-CvOlxjsu.svg",M_="/cozy-preview/assets/fiddle-leaf-fig-DiUNW4Q_.svg",L_="/cozy-preview/assets/fireplace-CqxIMN3Z.svg",E_="/cozy-preview/assets/globe-DN0sih3W.svg",S_="/cozy-preview/assets/hanging-planter-M9IHqztp.svg",T_="/cozy-preview/assets/monstera-plant-CLmuB_RM.svg",A_="/cozy-preview/assets/piano-Y0KQ4rD2.svg",P_="/cozy-preview/assets/popcorn-BD2d8sUH.svg",R_="/cozy-preview/assets/pouf-as0li8On.svg",C_="/cozy-preview/assets/rainbow-rug-C5ZVauOA.svg",I_="/cozy-preview/assets/rainbow-wall-art-CCXUPPen.svg",B_="/cozy-preview/assets/retro-radio-B3T98xMQ.svg",O_="/cozy-preview/assets/rocking-chair-BgoIQu5H.svg",D_="/cozy-preview/assets/rocking-horse-1WLLV43R.svg",z_="/cozy-preview/assets/snake-plant-BGDwPcMj.svg",H_="/cozy-preview/assets/string-lights-DGC0Ni2I.svg",W_="/cozy-preview/assets/succulent-trio-uPD-ljlL.svg",V_="/cozy-preview/assets/tassel-rug-DolXtxfQ.svg",U_="/cozy-preview/assets/throw-pillow-qWyWQ9cT.svg",Q_="/cozy-preview/assets/toy-car-CTJy5H4V.svg",N_="/cozy-preview/assets/tulip-vase-o2vjI1Hg.svg",q_="/cozy-preview/assets/turtle-B9Y6NDSv.svg",F_="/cozy-preview/assets/tv-stand-CcLHFc1J.svg",j_="/cozy-preview/assets/wall-shelf-CCWuZ6Xl.svg",Z_="/cozy-preview/assets/cc-bakery-shelf-BxdhLTTC.svg",G_="/cozy-preview/assets/cc-breakfast-table-DwaO0eFy.svg",Y_="/cozy-preview/assets/cc-bubble-chair-DncHA7F-.svg",K_="/cozy-preview/assets/cc-canopy-daybed-CVbt6QDr.svg",X_="/cozy-preview/assets/cc-cloud-beanbag-SM0m-3qY.svg",J_="/cozy-preview/assets/cc-cloud-lamp-BWwxoCux.svg",e8="/cozy-preview/assets/cc-cottage-aquarium-iY2D26Vq.svg",t8="/cozy-preview/assets/cc-cupcake-stand-B08kdXZL.svg",n8="/cozy-preview/assets/cc-dryer-chair-DQmosxUz.svg",s8="/cozy-preview/assets/cc-fairy-garland-BncKvkRL.svg",o8="/cozy-preview/assets/cc-fairy-shelf-CE6x7J1w.svg",i8="/cozy-preview/assets/cc-flower-kettle-ZTbAh26L.svg",r8="/cozy-preview/assets/cc-flower-lamp-CS2T2S89.svg",a8="/cozy-preview/assets/cc-heart-bed-76-z9nJg.svg",l8="/cozy-preview/assets/cc-heart-clock-ByixSFru.svg",c8="/cozy-preview/assets/cc-heart-pouf-DH5J2s2J.svg",d8="/cozy-preview/assets/cc-heart-rug-Jwmh-m0j.svg",f8="/cozy-preview/assets/cc-jewel-box-qMbIQmo4.svg",p8="/cozy-preview/assets/cc-light-vanity-DD4uQJ_7.svg",h8="/cozy-preview/assets/cc-macaron-jar-A0sT-Lvj.svg",u8="/cozy-preview/assets/cc-macrame-swing-qIcoPp0o.svg",g8="/cozy-preview/assets/cc-mani-chair-7AWb60tv.svg",m8="/cozy-preview/assets/cc-mint-fridge-Cc87e_gW.svg",y8="/cozy-preview/assets/cc-mushroom-stool-B9-y9WNf.svg",w8="/cozy-preview/assets/cc-pastel-range-D6cjzJTl.svg",b8="/cozy-preview/assets/cc-perfume-tray-DN4chcIn.svg",v8="/cozy-preview/assets/cc-petal-table-QrNho7KH.svg",k8="/cozy-preview/assets/cc-plant-wall-BMii8_kR.svg",_8="/cozy-preview/assets/cc-reading-nook-wiDgasP8.svg",$8="/cozy-preview/assets/cc-record-player-BoxZhHLy.svg",x8="/cozy-preview/assets/cc-ribbon-mirror-DiCje_iy.svg",M8="/cozy-preview/assets/cc-scallop-curtains-Bzhy2peV.svg",L8="/cozy-preview/assets/cc-scallop-loveseat-Dfi7dg3b.svg",E8="/cozy-preview/assets/cc-star-dresser-2wqSnsip.svg",S8="/cozy-preview/assets/cc-teapot-set-DnZlJvn7.svg",T8="/cozy-preview/assets/cc-window-seat-BCOise4Z.svg",A8="/cozy-preview/assets/arched-shelf-XtiqRVaT.svg",P8="/cozy-preview/assets/blob-rug-Deh5k10s.svg",R8="/cozy-preview/assets/bubbly-plant-CFTOJd5Y.svg",C8="/cozy-preview/assets/bud-vase-Dup4WQ5y.svg",I8="/cozy-preview/assets/comb-brush-oPJeQv0v.svg",B8="/cozy-preview/assets/cream-jars-D6bxrnJR.svg",O8="/cozy-preview/assets/drop-lamp-CJg63ZKz.svg",D8="/cozy-preview/assets/droplet-buddy-DTpHggFh.svg",z8="/cozy-preview/assets/fancy-sofa-kq2L0ob5.svg",H8="/cozy-preview/assets/flower-cart-BWgfg0s_.svg",W8="/cozy-preview/assets/foot-spa-DdA5_fj_.svg",V8="/cozy-preview/assets/globe-pendants-DNV5WnAO.svg",U8="/cozy-preview/assets/glow-mirror-C_dTGwQc.svg",Q8="/cozy-preview/assets/gold-floor-mirror-jfPQepmr.svg",N8="/cozy-preview/assets/hair-dryer-CAkhCf7J.svg",q8="/cozy-preview/assets/heart-plant-fSU4uLVy.svg",F8="/cozy-preview/assets/heart-pouf-BMVPBVKJ.svg",j8="/cozy-preview/assets/lilac-curtain-D_mFsZKu.svg",Z8="/cozy-preview/assets/lotion-trio-D3lKwvho.svg",G8="/cozy-preview/assets/mani-lamp-B4SmvhvS.svg",Y8="/cozy-preview/assets/nail-table-C3FitmuG.svg",K8="/cozy-preview/assets/pebble-rug-DHBZUggl.svg",X8="/cozy-preview/assets/perfume-bottle-BcNXSWTW.svg",J8="/cozy-preview/assets/pink-fountain-DQ3CIetr.svg",e$="/cozy-preview/assets/pink-vanity-qE3SwdD6.svg",t$="/cozy-preview/assets/polish-bottle-VWed8EQ-.svg",n$="/cozy-preview/assets/polish-rack-8Ph2n2nM.svg",s$="/cozy-preview/assets/reception-desk-D4Gevx64.svg",o$="/cozy-preview/assets/salon-chair-Wj2sOSW8.svg",i$="/cozy-preview/assets/scent-candle-BEUE-6Uv.svg",r$="/cozy-preview/assets/spray-bottle-Bc8iuceJ.svg",a$="/cozy-preview/assets/star-wall-sign-DvenTqvU.svg",l$="/cozy-preview/assets/swivel-stool-P-Egqq_Z.svg",c$="/cozy-preview/assets/tiered-tray-DLnZTsUF.svg",d$="/cozy-preview/assets/towel-cart-DJmR97UL.svg",f$="/cozy-preview/assets/towel-stack-C1qplZ4T.svg",p$="/cozy-preview/assets/vine-planter-Duhx9OMZ.svg",h$="/cozy-preview/assets/waiting-bench-BQuoXbE3.svg",u$="/cozy-preview/assets/wash-chair-sdgNnj79.svg",g$="/cozy-preview/assets/hw-candy-bowl-CD02D5Zj.webp",m$="/cozy-preview/assets/hw-cat-statue-DeCc_3q0.webp",y$="/cozy-preview/assets/hw-cauldron-Dct8_uZ8.webp",w$="/cozy-preview/assets/hw-ghost-sheet-kZF5Oxdt.webp",b$="/cozy-preview/assets/hw-hay-bale-BqFYl-D_.webp",v$="/cozy-preview/assets/hw-heart-pumpkin-B-0-0OAK.webp",k$="/cozy-preview/assets/hw-leaf-garland-DN-y_jMP.webp",_$="/cozy-preview/assets/hw-moon-cling-p5ei0N89.webp",$$="/cozy-preview/assets/hw-moon-lantern-ByPteKOL.webp",x$="/cozy-preview/assets/hw-star-pumpkin-Bxq_OX8C.webp",M$="/cozy-preview/assets/hw-witch-hat-BmuOG13B.webp",L$="/cozy-preview/assets/arched-mirror-ClJgTBd9.svg",E$="/cozy-preview/assets/big-monitor-jx5PnUa_.svg",S$="/cozy-preview/assets/boba-cup-CwUerXNm.svg",T$="/cozy-preview/assets/bubble-bath-8VwrkImA.svg",A$="/cozy-preview/assets/cactus-buddy-D3uacuVA.svg",P$="/cozy-preview/assets/caterpillar-plush-BhR8Pydf.svg",R$="/cozy-preview/assets/checker-bed-mtuxfPje.svg",C$="/cozy-preview/assets/checker-rug-CmSO3Y4j.svg",I$="/cozy-preview/assets/clothes-rail-BY-f9coz.svg",B$="/cozy-preview/assets/cloud-sofa-CZS1Y5s-.svg",O$="/cozy-preview/assets/cube-shelf-DoI0tLGL.svg",D$="/cozy-preview/assets/curvy-desk-eWCvec1f.svg",z$="/cozy-preview/assets/cute-speaker-DrVF9uns.svg",H$="/cozy-preview/assets/desk-lamp-C-VtrE1V.svg",W$="/cozy-preview/assets/desk-mic-BqYzh6ma.svg",V$="/cozy-preview/assets/flower-lamp-Dpz6tQ2x.svg",U$="/cozy-preview/assets/frog-plush-BhkTrE24.svg",Q$="/cozy-preview/assets/game-controller-6gvwykQG.svg",N$="/cozy-preview/assets/gaming-chair-BCyGMzy0.svg",q$="/cozy-preview/assets/hamster-pet-LBcghoJj.svg",F$="/cozy-preview/assets/headphones-Cjjqt_92.svg",j$="/cozy-preview/assets/heart-light-DfDwRHju.svg",Z$="/cozy-preview/assets/keyboard-Cbtwvtj1.svg",G$="/cozy-preview/assets/mini-fridge-qdNm4NKf.svg",Y$="/cozy-preview/assets/pastel-wardrobe-BubkWAN2.svg",K$="/cozy-preview/assets/phone-stand-VLW-DsK-.svg",X$="/cozy-preview/assets/pothos-plant-C1I15M9a.svg",J$="/cozy-preview/assets/puffy-stool-CwjoblCa.svg",ex="/cozy-preview/assets/ring-light-CdxNAXA6.svg",tx="/cozy-preview/assets/side-table-round-rCsBU0YO.svg",nx="/cozy-preview/assets/star-lamp-CHKQnzvB.svg",sx="/cozy-preview/assets/sticker-board-LUm1_I_P.svg",ox="/cozy-preview/assets/sunny-art-C25M7k02.svg",ix="/cozy-preview/assets/sv-bean-bag-DdsCYd4e.svg",rx="/cozy-preview/assets/sv-cloud-rug-BvczSj77.svg",ax="/cozy-preview/assets/sv-wall-shelf-BtJLzNMg.svg",lx="/cozy-preview/assets/vlog-camera-CBd28A7P.svg",cx="/cozy-preview/assets/wavy-floor-lamp-Iy8llzr8.svg",dx="/cozy-preview/assets/acorn-friend-BsLiZ2Z_.svg",fx="/cozy-preview/assets/apple-tree-DGIUIjY1.svg",px="/cozy-preview/assets/big-wardrobe-BnfnkPXl.svg",hx="/cozy-preview/assets/box-stack-ji13G2mP.svg",ux="/cozy-preview/assets/brick-fireplace-BGCbiSK5.svg",gx="/cozy-preview/assets/bulletin-board-DqA69wQH.svg",mx="/cozy-preview/assets/cozy-mug-CFJEPRKb.svg",yx="/cozy-preview/assets/cream-sofa-CB4EWIDp.svg",wx="/cozy-preview/assets/fire-pit-DTyRokIj.svg",bx="/cozy-preview/assets/glass-cabinet-BCHExP4F.svg",vx="/cozy-preview/assets/hanging-lantern-DZbXB8L1.svg",kx="/cozy-preview/assets/knit-cushion-DUewI6rR.svg",_x="/cozy-preview/assets/ladder-shelf-DXYDmQiE.svg",$x="/cozy-preview/assets/landscape-art-CdCqCPL2.svg",xx="/cozy-preview/assets/lattice-bench-D3zCZTQp.svg",Mx="/cozy-preview/assets/leaf-wreath-DUjq1MWh.svg",Lx="/cozy-preview/assets/mini-greenhouse-CGE5F9A_.svg",Ex="/cozy-preview/assets/moving-box-CZXbXcJO.svg",Sx="/cozy-preview/assets/picnic-basket-D72DCNRY.svg",Tx="/cozy-preview/assets/round-rug-D8ePosbv.svg",Ax="/cozy-preview/assets/sale-sign-CXWpgQt5.svg",Px="/cozy-preview/assets/sprout-pot-BbXk09mS.svg",Rx="/cozy-preview/assets/stripe-runner-ClycKEW5.svg",Cx="/cozy-preview/assets/trailing-plant-NbG7dy8O.svg",Ix="/cozy-preview/assets/wall-clock-CDC1o6eG.svg",Bx="/cozy-preview/assets/wh-arc-floor-lamp-BKVes2Fd.svg",Ox="/cozy-preview/assets/wh-book-stack-DjDFey2h.svg",Dx="/cozy-preview/assets/wh-dresser-Y-jnNt5q.svg",zx="/cozy-preview/assets/wh-fiddle-leaf-fig-B0-kGmHI.svg",Hx="/cozy-preview/assets/wh-kitchen-counter-BtBenu6u.svg",Wx="/cozy-preview/assets/wh-nightstand-DPUoV5aO.svg",Vx="/cozy-preview/assets/wh-pendant-lamp-DBg4p7hi.svg",Ux="/cozy-preview/assets/wh-snake-plant-Cj3bHF25.svg",Qx="/cozy-preview/assets/wh-string-lights-C3JVBkgW.svg",Nx="/cozy-preview/assets/wh-teapot-kevlW5hN.svg",qx="/cozy-preview/assets/wood-armchair-DNVhKBWe.svg",Fx="/cozy-preview/assets/wood-bookshelf-CvT7GAuI.svg",jx="/cozy-preview/assets/wood-coffee-table-CuAR_7Kr.svg",Zx="/cozy-preview/assets/wood-desk-DPCJq_XQ.svg",Gx="/cozy-preview/assets/wood-stool-CV7YeZwC.svg",Yx="/cozy-preview/assets/wooden-bed-Qj-sf8yq.svg",Kx="/cozy-preview/assets/wc-bauble-garland-PlBim-j0.webp",Xx="/cozy-preview/assets/wc-berry-wreath-BtfH1PGe.webp",Jx="/cozy-preview/assets/wc-birch-basket-vRxqyB3J.webp",e3="/cozy-preview/assets/wc-cabin-picture-B-lavF1R.webp",t3="/cozy-preview/assets/wc-candle-trio-CjQ7YYcj.webp",n3="/cozy-preview/assets/wc-cane-lamp-OhwvqNa-.webp",s3="/cozy-preview/assets/wc-cinnamon-tray-CxLrtplK.webp",o3="/cozy-preview/assets/wc-cocoa-cart-BkMzGgs0.webp",i3="/cozy-preview/assets/wc-cocoa-mug-qa2xzTYd.webp",r3="/cozy-preview/assets/wc-cocoa-pot-bLgiaNKD.webp",a3="/cozy-preview/assets/wc-cookie-oven-D2Ud1EPt.webp",l3="/cozy-preview/assets/wc-cookie-plate-RhDZYroJ.webp",c3="/cozy-preview/assets/wc-frost-bookcase-BMd6DAXH.webp",d3="/cozy-preview/assets/wc-frosted-pine-BupMG4GK.webp",f3="/cozy-preview/assets/wc-fur-bench-B1nXjHAR.webp",p3="/cozy-preview/assets/wc-garden-arch-pF6Ym657.webp",h3="/cozy-preview/assets/wc-garden-bench-DfSqX5kA.webp",u3="/cozy-preview/assets/wc-gingerbread-village-8pOXPPCY.webp",g3="/cozy-preview/assets/wc-gingerbread-PGlclkJ_.webp",m3="/cozy-preview/assets/wc-globe-lamp-DUCVl_3A.webp",y3="/cozy-preview/assets/wc-holiday-tree-CO0SBlqY.webp",w3="/cozy-preview/assets/wc-holly-CD8teo0a.webp",b3="/cozy-preview/assets/wc-ice-skates-D49y8YK1.webp",v3="/cozy-preview/assets/wc-ice-wardrobe-Dliflqpp.webp",k3="/cozy-preview/assets/wc-knit-armchair-84rhSw_8.webp",_3="/cozy-preview/assets/wc-lantern-81B3e5fN.webp",$3="/cozy-preview/assets/wc-log-bench-qQ1zT34_.webp",x3="/cozy-preview/assets/wc-marshmallow-jar-DeWRr-zf.webp",M3="/cozy-preview/assets/wc-mistletoe-DOV7JzzZ.webp",L3="/cozy-preview/assets/wc-mitten-line-sg-sweCl.webp",E3="/cozy-preview/assets/wc-mitten-ottoman-H5qkjso6.webp",S3="/cozy-preview/assets/wc-mug-shelf-DlWrwZYo.webp",T3="/cozy-preview/assets/wc-nutcracker-BGZe5tYy.webp",A3="/cozy-preview/assets/wc-penguin-chair-CDM1eIxo.webp",P3="/cozy-preview/assets/wc-penguin-plush-C8B27KcB.webp",R3="/cozy-preview/assets/wc-peppermint-counter-CPl6TA0h.webp",C3="/cozy-preview/assets/wc-peppermint-rug-3nakY_gB.webp",I3="/cozy-preview/assets/wc-pinecone-garland-s7ZWASw2.webp",B3="/cozy-preview/assets/wc-pinecone-table-DlJvjB-2.webp",O3="/cozy-preview/assets/wc-plaid-bed-eAhWKZdO.webp",D3="/cozy-preview/assets/wc-plaid-sofa-kvF30vEn.webp",z3="/cozy-preview/assets/wc-poinsettia-C-S-MDMu.webp",H3="/cozy-preview/assets/wc-polar-plush-BUVRTt7t.webp",W3="/cozy-preview/assets/wc-pom-rug-B-JF-heA.webp",V3="/cozy-preview/assets/wc-powder-pile-4PwHJn0i.webp",U3="/cozy-preview/assets/wc-present-stack-Do2pEHLF.webp",Q3="/cozy-preview/assets/wc-reindeer-CbKEp6CE.webp",N3="/cozy-preview/assets/wc-ribbon-sled-BHuOZe-s.webp",q3="/cozy-preview/assets/wc-sled-table-Bd2cST9J.webp",F3="/cozy-preview/assets/wc-sleigh-planter-Bfcxvgbk.webp",j3="/cozy-preview/assets/wc-snow-globe-BcGMsnmh.webp",Z3="/cozy-preview/assets/wc-snow-mobile-F06-kuT7.webp",G3="/cozy-preview/assets/wc-snow-nightstand-D6RhLncP.webp",Y3="/cozy-preview/assets/wc-snow-window-dOxdYTSk.webp",K3="/cozy-preview/assets/wc-snowdrift-B9TMNCKr.webp",X3="/cozy-preview/assets/wc-snowman-gxLBKnIO.webp",J3="/cozy-preview/assets/wc-snowshoes-CZcMT0Qx.webp",e5="/cozy-preview/assets/wc-sock-hamper-mesU3CG3.webp",t5="/cozy-preview/assets/wc-star-topper-c4tXfpV6.webp",n5="/cozy-preview/assets/wc-stocking-row-Dz0-4wTi.webp",s5="/cozy-preview/assets/wc-stone-hearth-1blXXfiH.webp",o5="/cozy-preview/assets/wc-twinkle-lamp-CYcQjW3A.webp",i5="/cozy-preview/assets/wc-twinkle-string-Olg29poj.webp",r5="/cozy-preview/assets/wc-window-seat-B7CwlRjl.webp",a5="/cozy-preview/assets/wc-woodstove-Cf0xJFnD.webp",l5="/cozy-preview/assets/wc-yard-pine-BSiQGSsq.webp",c5="/cozy-preview/assets/cc-butter-polka-CmiHLPHI.svg",d5="/cozy-preview/assets/cc-cream-hex-Bkf3o84Z.svg",f5="/cozy-preview/assets/cc-lavender-lattice-DhxILx5n.svg",p5="/cozy-preview/assets/cc-lilac-gingham-C-WPjvD8.svg",h5="/cozy-preview/assets/cc-mint-checks-BKmyOLlr.svg",u5="/cozy-preview/assets/cc-mint-florals-Dz8qRBHw.svg",g5="/cozy-preview/assets/cc-peach-scallops-GPn_mXbS.svg",m5="/cozy-preview/assets/cc-pink-plaid-VgppBwax.svg",y5="/cozy-preview/assets/cc-rag-planks-C5Hombhc.svg",w5="/cozy-preview/assets/cc-rose-herringbone-CQRix6_f.svg",b5="/cozy-preview/assets/lilac-stripes-yb9DhjTf.svg",v5="/cozy-preview/assets/lilac-terrazzo-8CaN2qhK.svg",k5="/cozy-preview/assets/mint-bubbles-BIQM5a2P.svg",_5="/cozy-preview/assets/pink-check-floor-Cy9k3Fal.svg",$5="/cozy-preview/assets/pink-hearts-BpVCT-98.svg",x5="/cozy-preview/assets/cloud-sky-CbZL0zcC.svg",M5="/cozy-preview/assets/pastel-planks-BAcEss7w.svg",L5="/cozy-preview/assets/soft-carpet-BSwTSDW1.svg",E5="/cozy-preview/assets/star-sprinkle-5bH7qjW0.svg",S5="/cozy-preview/assets/tiny-hearts-C-RHlg1h.svg",T5="/cozy-preview/assets/butter-check-floor-C8HdmZ0P.svg",A5="/cozy-preview/assets/mint-checks-rWbOdhfH.svg",P5="/cozy-preview/assets/sky-clouds-DUJlygwI.svg",R5="/cozy-preview/assets/sky-tiles-xxuodD5m.svg",C5="/cozy-preview/assets/sunny-stars-C6fsFX70.svg",I5="/cozy-preview/assets/leafy-cream-WIcyLI1T.svg",B5="/cozy-preview/assets/orange-gingham-CVNizWBt.svg",O5="/cozy-preview/assets/terracotta-tiles-j3yOSRI7.svg",D5="/cozy-preview/assets/wood-panel-Dob8WRpW.svg",z5="/cozy-preview/assets/wood-planks-4TUYjAkF.svg",H5="/cozy-preview/assets/wc-cabin-planks-Icu9n6YO.webp",W5="/cozy-preview/assets/wc-candy-stripe-cOBsT1Xj.webp",V5="/cozy-preview/assets/wc-frosty-dots-DmQgGwJW.webp",U5="/cozy-preview/assets/wc-mint-pine-5FYK_dVo.webp",Q5="/cozy-preview/assets/wc-peppermint-tiles-ChaNg2gF.webp",N5="/cozy-preview/assets/wc-red-plaid-CcQ3BMhN.webp",q5="/cozy-preview/assets/wc-snow-knit-DEFXSv74.webp",F5="/cozy-preview/assets/wc-snowflake-sky-DrRAdoDP.webp",Xh={small:80,medium:150,large:260},j5={"welcome-home":"Welcome Home","sunny-vibes":"Sunny Vibes",glossy:"Glossy",cottage:"Cozy Cottage",...pv,...mv},Zg=e=>j5[e]??e.replace(/[-_]+/g," ").replace(/\b\w/g,t=>t.toUpperCase()),Z5=Object.assign({"../assets/items/manifest.json":ek,"../assets/patterns/manifest.json":tk}),Jh=Object.assign({"../assets/items/bedroom/alarm-clock.svg":nk,"../assets/items/bedroom/bedtime-snack.svg":sk,"../assets/items/bedroom/book-stack.svg":ok,"../assets/items/bedroom/bunk-bed.svg":ik,"../assets/items/bedroom/bunny-slippers.svg":rk,"../assets/items/bedroom/canopy-bed.svg":ak,"../assets/items/bedroom/cat-bed.svg":lk,"../assets/items/bedroom/cloud-rug.svg":ck,"../assets/items/bedroom/cloud-shelf.svg":dk,"../assets/items/bedroom/cork-board.svg":fk,"../assets/items/bedroom/daisy-pot.svg":pk,"../assets/items/bedroom/desk.svg":hk,"../assets/items/bedroom/dino-plush.svg":uk,"../assets/items/bedroom/doll-house.svg":gk,"../assets/items/bedroom/dresser.svg":mk,"../assets/items/bedroom/egg-chair.svg":yk,"../assets/items/bedroom/floor-fan.svg":wk,"../assets/items/bedroom/guinea-pig.svg":bk,"../assets/items/bedroom/hamster-cage.svg":vk,"../assets/items/bedroom/heart-rug.svg":kk,"../assets/items/bedroom/lava-lamp.svg":_k,"../assets/items/bedroom/moon-night-light.svg":$k,"../assets/items/bedroom/nightstand.svg":xk,"../assets/items/bedroom/paper-lantern.svg":Mk,"../assets/items/bedroom/piggy-bank.svg":Lk,"../assets/items/bedroom/plant-stand.svg":Ek,"../assets/items/bedroom/play-tent.svg":Sk,"../assets/items/bedroom/star-mobile.svg":Tk,"../assets/items/bedroom/toy-chest.svg":Ak,"../assets/items/bedroom/toy-robot.svg":Pk,"../assets/items/bedroom/toy-train.svg":Rk,"../assets/items/bedroom/unicorn-plush.svg":Ck,"../assets/items/bedroom/wardrobe.svg":Ik,"../assets/items/kitchen/bananas.svg":Bk,"../assets/items/kitchen/bar-stool.svg":Ok,"../assets/items/kitchen/bread-loaf.svg":Dk,"../assets/items/kitchen/chick.svg":zk,"../assets/items/kitchen/china-hutch.svg":Hk,"../assets/items/kitchen/cocoa-mug.svg":Wk,"../assets/items/kitchen/cookie-jar.svg":Vk,"../assets/items/kitchen/cooking-pot.svg":Uk,"../assets/items/kitchen/cupcake.svg":Qk,"../assets/items/kitchen/dish-rack.svg":Nk,"../assets/items/kitchen/fruit-bowl.svg":qk,"../assets/items/kitchen/frying-pan.svg":Fk,"../assets/items/kitchen/happy-fridge.svg":jk,"../assets/items/kitchen/herb-box.svg":Zk,"../assets/items/kitchen/high-chair.svg":Gk,"../assets/items/kitchen/ice-cream.svg":Yk,"../assets/items/kitchen/kettle.svg":Kk,"../assets/items/kitchen/kitchen-counter.svg":Xk,"../assets/items/kitchen/kitchen-sink.svg":Jk,"../assets/items/kitchen/lemon-tree.svg":e_,"../assets/items/kitchen/microwave.svg":t_,"../assets/items/kitchen/milk-bottle.svg":n_,"../assets/items/kitchen/pancakes.svg":s_,"../assets/items/kitchen/pantry-shelf.svg":o_,"../assets/items/kitchen/pendant-lamp.svg":i_,"../assets/items/kitchen/pet-bowl.svg":r_,"../assets/items/kitchen/rice-cooker.svg":a_,"../assets/items/kitchen/runner-rug.svg":l_,"../assets/items/kitchen/spice-rack.svg":c_,"../assets/items/kitchen/stand-mixer.svg":d_,"../assets/items/kitchen/teapot.svg":f_,"../assets/items/kitchen/toaster.svg":p_,"../assets/items/kitchen/utensil-rail.svg":h_,"../assets/items/kitchen/watermelon-slice.svg":u_,"../assets/items/living/aquarium.svg":g_,"../assets/items/living/arc-floor-lamp.svg":m_,"../assets/items/living/bean-bag.svg":y_,"../assets/items/living/bird-cage.svg":w_,"../assets/items/living/blanket-basket.svg":b_,"../assets/items/living/building-blocks.svg":v_,"../assets/items/living/coffee-table.svg":k_,"../assets/items/living/comfy-armchair.svg":__,"../assets/items/living/cubby-shelf.svg":$_,"../assets/items/living/daisy-rug.svg":x_,"../assets/items/living/fiddle-leaf-fig.svg":M_,"../assets/items/living/fireplace.svg":L_,"../assets/items/living/globe.svg":E_,"../assets/items/living/hanging-planter.svg":S_,"../assets/items/living/monstera-plant.svg":T_,"../assets/items/living/piano.svg":A_,"../assets/items/living/popcorn.svg":P_,"../assets/items/living/pouf.svg":R_,"../assets/items/living/rainbow-rug.svg":C_,"../assets/items/living/rainbow-wall-art.svg":I_,"../assets/items/living/retro-radio.svg":B_,"../assets/items/living/rocking-chair.svg":O_,"../assets/items/living/rocking-horse.svg":D_,"../assets/items/living/snake-plant.svg":z_,"../assets/items/living/string-lights.svg":H_,"../assets/items/living/succulent-trio.svg":W_,"../assets/items/living/tassel-rug.svg":V_,"../assets/items/living/throw-pillow.svg":U_,"../assets/items/living/toy-car.svg":Q_,"../assets/items/living/tulip-vase.svg":N_,"../assets/items/living/turtle.svg":q_,"../assets/items/living/tv-stand.svg":F_,"../assets/items/living/wall-shelf.svg":j_,"../assets/items/packs/cottage/cc-bakery-shelf.svg":Z_,"../assets/items/packs/cottage/cc-breakfast-table.svg":G_,"../assets/items/packs/cottage/cc-bubble-chair.svg":Y_,"../assets/items/packs/cottage/cc-canopy-daybed.svg":K_,"../assets/items/packs/cottage/cc-cloud-beanbag.svg":X_,"../assets/items/packs/cottage/cc-cloud-lamp.svg":J_,"../assets/items/packs/cottage/cc-cottage-aquarium.svg":e8,"../assets/items/packs/cottage/cc-cupcake-stand.svg":t8,"../assets/items/packs/cottage/cc-dryer-chair.svg":n8,"../assets/items/packs/cottage/cc-fairy-garland.svg":s8,"../assets/items/packs/cottage/cc-fairy-shelf.svg":o8,"../assets/items/packs/cottage/cc-flower-kettle.svg":i8,"../assets/items/packs/cottage/cc-flower-lamp.svg":r8,"../assets/items/packs/cottage/cc-heart-bed.svg":a8,"../assets/items/packs/cottage/cc-heart-clock.svg":l8,"../assets/items/packs/cottage/cc-heart-pouf.svg":c8,"../assets/items/packs/cottage/cc-heart-rug.svg":d8,"../assets/items/packs/cottage/cc-jewel-box.svg":f8,"../assets/items/packs/cottage/cc-light-vanity.svg":p8,"../assets/items/packs/cottage/cc-macaron-jar.svg":h8,"../assets/items/packs/cottage/cc-macrame-swing.svg":u8,"../assets/items/packs/cottage/cc-mani-chair.svg":g8,"../assets/items/packs/cottage/cc-mint-fridge.svg":m8,"../assets/items/packs/cottage/cc-mushroom-stool.svg":y8,"../assets/items/packs/cottage/cc-pastel-range.svg":w8,"../assets/items/packs/cottage/cc-perfume-tray.svg":b8,"../assets/items/packs/cottage/cc-petal-table.svg":v8,"../assets/items/packs/cottage/cc-plant-wall.svg":k8,"../assets/items/packs/cottage/cc-reading-nook.svg":_8,"../assets/items/packs/cottage/cc-record-player.svg":$8,"../assets/items/packs/cottage/cc-ribbon-mirror.svg":x8,"../assets/items/packs/cottage/cc-scallop-curtains.svg":M8,"../assets/items/packs/cottage/cc-scallop-loveseat.svg":L8,"../assets/items/packs/cottage/cc-star-dresser.svg":E8,"../assets/items/packs/cottage/cc-teapot-set.svg":S8,"../assets/items/packs/cottage/cc-window-seat.svg":T8,"../assets/items/packs/glossy/arched-shelf.svg":A8,"../assets/items/packs/glossy/blob-rug.svg":P8,"../assets/items/packs/glossy/bubbly-plant.svg":R8,"../assets/items/packs/glossy/bud-vase.svg":C8,"../assets/items/packs/glossy/comb-brush.svg":I8,"../assets/items/packs/glossy/cream-jars.svg":B8,"../assets/items/packs/glossy/drop-lamp.svg":O8,"../assets/items/packs/glossy/droplet-buddy.svg":D8,"../assets/items/packs/glossy/fancy-sofa.svg":z8,"../assets/items/packs/glossy/flower-cart.svg":H8,"../assets/items/packs/glossy/foot-spa.svg":W8,"../assets/items/packs/glossy/globe-pendants.svg":V8,"../assets/items/packs/glossy/glow-mirror.svg":U8,"../assets/items/packs/glossy/gold-floor-mirror.svg":Q8,"../assets/items/packs/glossy/hair-dryer.svg":N8,"../assets/items/packs/glossy/heart-plant.svg":q8,"../assets/items/packs/glossy/heart-pouf.svg":F8,"../assets/items/packs/glossy/lilac-curtain.svg":j8,"../assets/items/packs/glossy/lotion-trio.svg":Z8,"../assets/items/packs/glossy/mani-lamp.svg":G8,"../assets/items/packs/glossy/nail-table.svg":Y8,"../assets/items/packs/glossy/pebble-rug.svg":K8,"../assets/items/packs/glossy/perfume-bottle.svg":X8,"../assets/items/packs/glossy/pink-fountain.svg":J8,"../assets/items/packs/glossy/pink-vanity.svg":e$,"../assets/items/packs/glossy/polish-bottle.svg":t$,"../assets/items/packs/glossy/polish-rack.svg":n$,"../assets/items/packs/glossy/reception-desk.svg":s$,"../assets/items/packs/glossy/salon-chair.svg":o$,"../assets/items/packs/glossy/scent-candle.svg":i$,"../assets/items/packs/glossy/spray-bottle.svg":r$,"../assets/items/packs/glossy/star-wall-sign.svg":a$,"../assets/items/packs/glossy/swivel-stool.svg":l$,"../assets/items/packs/glossy/tiered-tray.svg":c$,"../assets/items/packs/glossy/towel-cart.svg":d$,"../assets/items/packs/glossy/towel-stack.svg":f$,"../assets/items/packs/glossy/vine-planter.svg":p$,"../assets/items/packs/glossy/waiting-bench.svg":h$,"../assets/items/packs/glossy/wash-chair.svg":u$,"../assets/items/packs/halloween/hw-candy-bowl.webp":g$,"../assets/items/packs/halloween/hw-cat-statue.webp":m$,"../assets/items/packs/halloween/hw-cauldron.webp":y$,"../assets/items/packs/halloween/hw-ghost-sheet.webp":w$,"../assets/items/packs/halloween/hw-hay-bale.webp":b$,"../assets/items/packs/halloween/hw-heart-pumpkin.webp":v$,"../assets/items/packs/halloween/hw-leaf-garland.webp":k$,"../assets/items/packs/halloween/hw-moon-cling.webp":_$,"../assets/items/packs/halloween/hw-moon-lantern.webp":$$,"../assets/items/packs/halloween/hw-star-pumpkin.webp":x$,"../assets/items/packs/halloween/hw-witch-hat.webp":M$,"../assets/items/packs/sunny-vibes/arched-mirror.svg":L$,"../assets/items/packs/sunny-vibes/big-monitor.svg":E$,"../assets/items/packs/sunny-vibes/boba-cup.svg":S$,"../assets/items/packs/sunny-vibes/bubble-bath.svg":T$,"../assets/items/packs/sunny-vibes/cactus-buddy.svg":A$,"../assets/items/packs/sunny-vibes/caterpillar-plush.svg":P$,"../assets/items/packs/sunny-vibes/checker-bed.svg":R$,"../assets/items/packs/sunny-vibes/checker-rug.svg":C$,"../assets/items/packs/sunny-vibes/clothes-rail.svg":I$,"../assets/items/packs/sunny-vibes/cloud-sofa.svg":B$,"../assets/items/packs/sunny-vibes/cube-shelf.svg":O$,"../assets/items/packs/sunny-vibes/curvy-desk.svg":D$,"../assets/items/packs/sunny-vibes/cute-speaker.svg":z$,"../assets/items/packs/sunny-vibes/desk-lamp.svg":H$,"../assets/items/packs/sunny-vibes/desk-mic.svg":W$,"../assets/items/packs/sunny-vibes/flower-lamp.svg":V$,"../assets/items/packs/sunny-vibes/frog-plush.svg":U$,"../assets/items/packs/sunny-vibes/game-controller.svg":Q$,"../assets/items/packs/sunny-vibes/gaming-chair.svg":N$,"../assets/items/packs/sunny-vibes/hamster-pet.svg":q$,"../assets/items/packs/sunny-vibes/headphones.svg":F$,"../assets/items/packs/sunny-vibes/heart-light.svg":j$,"../assets/items/packs/sunny-vibes/keyboard.svg":Z$,"../assets/items/packs/sunny-vibes/mini-fridge.svg":G$,"../assets/items/packs/sunny-vibes/pastel-wardrobe.svg":Y$,"../assets/items/packs/sunny-vibes/phone-stand.svg":K$,"../assets/items/packs/sunny-vibes/pothos-plant.svg":X$,"../assets/items/packs/sunny-vibes/puffy-stool.svg":J$,"../assets/items/packs/sunny-vibes/ring-light.svg":ex,"../assets/items/packs/sunny-vibes/side-table-round.svg":tx,"../assets/items/packs/sunny-vibes/star-lamp.svg":nx,"../assets/items/packs/sunny-vibes/sticker-board.svg":sx,"../assets/items/packs/sunny-vibes/sunny-art.svg":ox,"../assets/items/packs/sunny-vibes/sv-bean-bag.svg":ix,"../assets/items/packs/sunny-vibes/sv-cloud-rug.svg":rx,"../assets/items/packs/sunny-vibes/sv-wall-shelf.svg":ax,"../assets/items/packs/sunny-vibes/vlog-camera.svg":lx,"../assets/items/packs/sunny-vibes/wavy-floor-lamp.svg":cx,"../assets/items/packs/welcome-home/acorn-friend.svg":dx,"../assets/items/packs/welcome-home/apple-tree.svg":fx,"../assets/items/packs/welcome-home/big-wardrobe.svg":px,"../assets/items/packs/welcome-home/box-stack.svg":hx,"../assets/items/packs/welcome-home/brick-fireplace.svg":ux,"../assets/items/packs/welcome-home/bulletin-board.svg":gx,"../assets/items/packs/welcome-home/cozy-mug.svg":mx,"../assets/items/packs/welcome-home/cream-sofa.svg":yx,"../assets/items/packs/welcome-home/fire-pit.svg":wx,"../assets/items/packs/welcome-home/glass-cabinet.svg":bx,"../assets/items/packs/welcome-home/hanging-lantern.svg":vx,"../assets/items/packs/welcome-home/knit-cushion.svg":kx,"../assets/items/packs/welcome-home/ladder-shelf.svg":_x,"../assets/items/packs/welcome-home/landscape-art.svg":$x,"../assets/items/packs/welcome-home/lattice-bench.svg":xx,"../assets/items/packs/welcome-home/leaf-wreath.svg":Mx,"../assets/items/packs/welcome-home/mini-greenhouse.svg":Lx,"../assets/items/packs/welcome-home/moving-box.svg":Ex,"../assets/items/packs/welcome-home/picnic-basket.svg":Sx,"../assets/items/packs/welcome-home/round-rug.svg":Tx,"../assets/items/packs/welcome-home/sale-sign.svg":Ax,"../assets/items/packs/welcome-home/sprout-pot.svg":Px,"../assets/items/packs/welcome-home/stripe-runner.svg":Rx,"../assets/items/packs/welcome-home/trailing-plant.svg":Cx,"../assets/items/packs/welcome-home/wall-clock.svg":Ix,"../assets/items/packs/welcome-home/wh-arc-floor-lamp.svg":Bx,"../assets/items/packs/welcome-home/wh-book-stack.svg":Ox,"../assets/items/packs/welcome-home/wh-dresser.svg":Dx,"../assets/items/packs/welcome-home/wh-fiddle-leaf-fig.svg":zx,"../assets/items/packs/welcome-home/wh-kitchen-counter.svg":Hx,"../assets/items/packs/welcome-home/wh-nightstand.svg":Wx,"../assets/items/packs/welcome-home/wh-pendant-lamp.svg":Vx,"../assets/items/packs/welcome-home/wh-snake-plant.svg":Ux,"../assets/items/packs/welcome-home/wh-string-lights.svg":Qx,"../assets/items/packs/welcome-home/wh-teapot.svg":Nx,"../assets/items/packs/welcome-home/wood-armchair.svg":qx,"../assets/items/packs/welcome-home/wood-bookshelf.svg":Fx,"../assets/items/packs/welcome-home/wood-coffee-table.svg":jx,"../assets/items/packs/welcome-home/wood-desk.svg":Zx,"../assets/items/packs/welcome-home/wood-stool.svg":Gx,"../assets/items/packs/welcome-home/wooden-bed.svg":Yx,"../assets/items/packs/winter/wc-bauble-garland.webp":Kx,"../assets/items/packs/winter/wc-berry-wreath.webp":Xx,"../assets/items/packs/winter/wc-birch-basket.webp":Jx,"../assets/items/packs/winter/wc-cabin-picture.webp":e3,"../assets/items/packs/winter/wc-candle-trio.webp":t3,"../assets/items/packs/winter/wc-cane-lamp.webp":n3,"../assets/items/packs/winter/wc-cinnamon-tray.webp":s3,"../assets/items/packs/winter/wc-cocoa-cart.webp":o3,"../assets/items/packs/winter/wc-cocoa-mug.webp":i3,"../assets/items/packs/winter/wc-cocoa-pot.webp":r3,"../assets/items/packs/winter/wc-cookie-oven.webp":a3,"../assets/items/packs/winter/wc-cookie-plate.webp":l3,"../assets/items/packs/winter/wc-frost-bookcase.webp":c3,"../assets/items/packs/winter/wc-frosted-pine.webp":d3,"../assets/items/packs/winter/wc-fur-bench.webp":f3,"../assets/items/packs/winter/wc-garden-arch.webp":p3,"../assets/items/packs/winter/wc-garden-bench.webp":h3,"../assets/items/packs/winter/wc-gingerbread-village.webp":u3,"../assets/items/packs/winter/wc-gingerbread.webp":g3,"../assets/items/packs/winter/wc-globe-lamp.webp":m3,"../assets/items/packs/winter/wc-holiday-tree.webp":y3,"../assets/items/packs/winter/wc-holly.webp":w3,"../assets/items/packs/winter/wc-ice-skates.webp":b3,"../assets/items/packs/winter/wc-ice-wardrobe.webp":v3,"../assets/items/packs/winter/wc-knit-armchair.webp":k3,"../assets/items/packs/winter/wc-lantern.webp":_3,"../assets/items/packs/winter/wc-log-bench.webp":$3,"../assets/items/packs/winter/wc-marshmallow-jar.webp":x3,"../assets/items/packs/winter/wc-mistletoe.webp":M3,"../assets/items/packs/winter/wc-mitten-line.webp":L3,"../assets/items/packs/winter/wc-mitten-ottoman.webp":E3,"../assets/items/packs/winter/wc-mug-shelf.webp":S3,"../assets/items/packs/winter/wc-nutcracker.webp":T3,"../assets/items/packs/winter/wc-penguin-chair.webp":A3,"../assets/items/packs/winter/wc-penguin-plush.webp":P3,"../assets/items/packs/winter/wc-peppermint-counter.webp":R3,"../assets/items/packs/winter/wc-peppermint-rug.webp":C3,"../assets/items/packs/winter/wc-pinecone-garland.webp":I3,"../assets/items/packs/winter/wc-pinecone-table.webp":B3,"../assets/items/packs/winter/wc-plaid-bed.webp":O3,"../assets/items/packs/winter/wc-plaid-sofa.webp":D3,"../assets/items/packs/winter/wc-poinsettia.webp":z3,"../assets/items/packs/winter/wc-polar-plush.webp":H3,"../assets/items/packs/winter/wc-pom-rug.webp":W3,"../assets/items/packs/winter/wc-powder-pile.webp":V3,"../assets/items/packs/winter/wc-present-stack.webp":U3,"../assets/items/packs/winter/wc-reindeer.webp":Q3,"../assets/items/packs/winter/wc-ribbon-sled.webp":N3,"../assets/items/packs/winter/wc-sled-table.webp":q3,"../assets/items/packs/winter/wc-sleigh-planter.webp":F3,"../assets/items/packs/winter/wc-snow-globe.webp":j3,"../assets/items/packs/winter/wc-snow-mobile.webp":Z3,"../assets/items/packs/winter/wc-snow-nightstand.webp":G3,"../assets/items/packs/winter/wc-snow-window.webp":Y3,"../assets/items/packs/winter/wc-snowdrift.webp":K3,"../assets/items/packs/winter/wc-snowman.webp":X3,"../assets/items/packs/winter/wc-snowshoes.webp":J3,"../assets/items/packs/winter/wc-sock-hamper.webp":e5,"../assets/items/packs/winter/wc-star-topper.webp":t5,"../assets/items/packs/winter/wc-stocking-row.webp":n5,"../assets/items/packs/winter/wc-stone-hearth.webp":s5,"../assets/items/packs/winter/wc-twinkle-lamp.webp":o5,"../assets/items/packs/winter/wc-twinkle-string.webp":i5,"../assets/items/packs/winter/wc-window-seat.webp":r5,"../assets/items/packs/winter/wc-woodstove.webp":a5,"../assets/items/packs/winter/wc-yard-pine.webp":l5}),eu=Object.assign({"../assets/patterns/cottage/cc-butter-polka.svg":c5,"../assets/patterns/cottage/cc-cream-hex.svg":d5,"../assets/patterns/cottage/cc-lavender-lattice.svg":f5,"../assets/patterns/cottage/cc-lilac-gingham.svg":p5,"../assets/patterns/cottage/cc-mint-checks.svg":h5,"../assets/patterns/cottage/cc-mint-florals.svg":u5,"../assets/patterns/cottage/cc-peach-scallops.svg":g5,"../assets/patterns/cottage/cc-pink-plaid.svg":m5,"../assets/patterns/cottage/cc-rag-planks.svg":y5,"../assets/patterns/cottage/cc-rose-herringbone.svg":w5,"../assets/patterns/glossy/lilac-stripes.svg":b5,"../assets/patterns/glossy/lilac-terrazzo.svg":v5,"../assets/patterns/glossy/mint-bubbles.svg":k5,"../assets/patterns/glossy/pink-check-floor.svg":_5,"../assets/patterns/glossy/pink-hearts.svg":$5,"../assets/patterns/nursery/cloud-sky.svg":x5,"../assets/patterns/nursery/pastel-planks.svg":M5,"../assets/patterns/nursery/soft-carpet.svg":L5,"../assets/patterns/nursery/star-sprinkle.svg":E5,"../assets/patterns/nursery/tiny-hearts.svg":S5,"../assets/patterns/sunny-vibes/butter-check-floor.svg":T5,"../assets/patterns/sunny-vibes/mint-checks.svg":A5,"../assets/patterns/sunny-vibes/sky-clouds.svg":P5,"../assets/patterns/sunny-vibes/sky-tiles.svg":R5,"../assets/patterns/sunny-vibes/sunny-stars.svg":C5,"../assets/patterns/welcome-home/leafy-cream.svg":I5,"../assets/patterns/welcome-home/orange-gingham.svg":B5,"../assets/patterns/welcome-home/terracotta-tiles.svg":O5,"../assets/patterns/welcome-home/wood-panel.svg":D5,"../assets/patterns/welcome-home/wood-planks.svg":z5,"../assets/patterns/winter/wc-cabin-planks.webp":H5,"../assets/patterns/winter/wc-candy-stripe.webp":W5,"../assets/patterns/winter/wc-frosty-dots.webp":V5,"../assets/patterns/winter/wc-mint-pine.webp":U5,"../assets/patterns/winter/wc-peppermint-tiles.webp":Q5,"../assets/patterns/winter/wc-red-plaid.webp":N5,"../assets/patterns/winter/wc-snow-knit.webp":q5,"../assets/patterns/winter/wc-snowflake-sky.webp":F5});function G5(e,t){if(!e||!e.trim())return[];try{const n=JSON.parse(e);return(Array.isArray(n)?n:[...Array.isArray(n?.items)?n.items:[],...Array.isArray(n?.patterns)?n.patterns:[]]).filter(o=>o&&typeof o.slug=="string"&&o.slug.trim())}catch(n){return console.warn(`[packs] ${t} is not valid JSON; ignoring`,n),[]}}const Gg=Object.entries(Z5).flatMap(([e,t])=>G5(t,e)),Y5=["svg","png","webp","SVG","PNG","WEBP"];function Yg(e,t,n,s){for(const i of Y5){const r=e[`../assets/${t}/${n}/${s}.${i}`];if(r)return r}const o=Object.keys(e).find(i=>i.split("/").pop().replace(/\.\w+$/,"")===s);return o?e[o]:void 0}const tu={furniture:"furniture",appliance:"furniture",appliances:"furniture",seating:"furniture",storage:"furniture",bed:"furniture",table:"furniture",decor:"decor",rug:"decor",rugs:"decor",lighting:"decor",light:"decor",lamp:"decor",toy:"decor",toys:"decor","wall-art":"decor",art:"decor",beauty:"decor",plant:"plants",plants:"plants",flower:"plants",flowers:"plants",food:"food",drink:"food",drinks:"food",snack:"food",pet:"pets",pets:"pets",animal:"pets",animals:"pets"};function K5(e){const t=typeof e=="string"?e.trim().toLowerCase():"";return tu[t]??tu[t.replace(/s$/,"")]??"decor"}const Zo=(e,t)=>typeof e=="string"&&e.trim()?e.trim().toLowerCase():t,Kg=e=>["wallpaper","floor"].includes(Zo(e.type,"")),nu=new Set,X5=Gg.filter(e=>!Kg(e)).flatMap(e=>{const t=Zo(e.room,"any"),n=e.slug.trim();if(nu.has(n))return[];nu.add(n);const o=[e.svg,e.png].filter(g=>typeof g=="string").map(g=>Jh["../assets/items/"+g.replace(/^\.?\//,"")]).find(Boolean)??Yg(Jh,"items",t,n);if(!o)return console.warn(`[packs] no image for items/${t}/${n}`),[];const i=Zo(e.pack,""),r=Zo(e.size,"medium"),a=K5(e.category),l=typeof e.gameW=="number"&&e.gameW>20&&e.gameW<800?e.gameW:Xh[r]??Xh.medium,c=typeof e.widthUnits=="number"&&typeof e.heightUnits=="number"&&e.widthUnits>0&&e.heightUnits>0?e.heightUnits/e.widthUnits:1,d=Math.round(l*Math.min(4,Math.max(.2,c))),f=typeof e.holdable=="boolean"?e.holdable:r!=="large"&&a!=="furniture",h=e.tag==="lighting"||/lamp|light|lantern|candle/i.test(n);return[{kind:`pack:${n}`,name:e.name||n,cat:a,rooms:[t],w:l,h:d,wall:e.wall===!0||void 0,svg:"",img:o,pack:i||void 0,holdable:f,light:h||void 0}]}),Od=Gg.filter(Kg).flatMap(e=>{const t=Zo(e.pack,"extra"),n=e.slug.trim(),o=[e.svg,e.png].filter(i=>typeof i=="string").map(i=>eu["../assets/patterns/"+i.replace(/^\.?\//,"")]).find(Boolean)??Yg(eu,"patterns",t,n);return o?[{id:`${t}/${n}`,name:e.name||n,pack:t,kind:Zo(e.type,"wallpaper"),url:o}]:(console.warn(`[packs] no image for patterns/${t}/${n}`),[])}),su=Object.fromEntries(Od.map(e=>[e.id,e])),zn="#5a3d5c",H=`stroke="${zn}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`,Xg=(e,t,n)=>`<circle cx="${e}" cy="${n}" r="2.4" fill="${zn}"/><circle cx="${t}" cy="${n}" r="2.4" fill="${zn}"/><circle cx="${e+.8}" cy="${n-.8}" r=".8" fill="#fff"/><circle cx="${t+.8}" cy="${n-.8}" r=".8" fill="#fff"/>`,Jg=(e,t,n)=>`<ellipse cx="${e}" cy="${n}" rx="3.2" ry="2" fill="#ff9bb5" opacity=".75"/><ellipse cx="${t}" cy="${n}" rx="3.2" ry="2" fill="#ff9bb5" opacity=".75"/>`,at='<ellipse cx="50" cy="97" rx="36" ry="3" fill="#000" opacity=".12"/>';function Bc(e,t,n){return`${at}<ellipse cx="50" cy="78" rx="28" ry="16" fill="${t}" ${H}/><path d="M24 62 Q50 48 76 62 V78 Q50 92 24 78 Z" fill="${t}" ${H}/>
    <circle cx="50" cy="40" r="18" fill="${e}" ${H}/>${Xg(43,57,40)}${Jg(38,62,48)}<path d="M46 50 q4 3 8 0" fill="none" ${H}/>
    <path d="M38 26 Q50 16 62 26" fill="${n}" ${H}/><circle cx="50" cy="24" r="3" fill="${n}" ${H}/>`}const em=[{kind:"crib",name:"Crib",cat:"furniture",w:260,svg:`${at}<rect x="8" y="28" width="84" height="58" rx="10" fill="#fff" ${H}/><path d="M8 42 H92 M20 28 V86 M36 28 V86 M50 28 V86 M64 28 V86 M80 28 V86" ${H}/><rect x="6" y="22" width="88" height="12" rx="6" fill="#9ad7f5" ${H}/><rect x="14" y="48" width="72" height="16" rx="6" fill="#ffe0ec"/><ellipse cx="32" cy="56" rx="8" ry="5" fill="#fff" ${H}/><ellipse cx="50" cy="56" rx="8" ry="5" fill="#c9e7ff" ${H}/>`},{kind:"bassinet",name:"Bassinet",cat:"furniture",w:170,svg:`${at}<path d="M18 78 Q8 78 10 64 L22 36 H78 L90 64 Q92 78 82 78 Z" fill="#fff" ${H}/><ellipse cx="50" cy="36" rx="32" ry="10" fill="#fff" ${H}/><path d="M22 40 Q50 52 78 40" fill="#ffe0ec" ${H}/><ellipse cx="50" cy="44" rx="16" ry="7" fill="#fff"/><path d="M30 78 L22 94 M70 78 L78 94" ${H}/><ellipse cx="50" cy="90" rx="28" ry="4" fill="none" ${H}/><path d="M14 22 Q50 4 86 22" fill="none" stroke="#9ad7f5" stroke-width="6" stroke-linecap="round"/>`},{kind:"rocker",name:"Rocker",cat:"furniture",w:190,svg:`${at}<path d="M16 88 Q50 98 84 88" fill="none" ${H}/><path d="M28 84 Q50 74 72 84" fill="#c9a0dc" ${H}/><rect x="30" y="28" width="40" height="36" rx="12" fill="#e4ccf2" ${H}/><path d="M22 48 Q18 70 30 80 H70 Q82 70 78 48 Z" fill="#f6e6ff" ${H}/><rect x="36" y="58" width="28" height="12" rx="6" fill="#ffc8dd" ${H}/><circle cx="50" cy="40" r="6" fill="#fff" opacity=".7"/>`},{kind:"changing-table",name:"Changing Table",cat:"furniture",w:230,svg:`${at}<rect x="8" y="36" width="84" height="16" rx="8" fill="#fff" ${H}/><rect x="14" y="40" width="72" height="8" rx="4" fill="#ffd6e8"/><rect x="16" y="52" width="28" height="32" rx="6" fill="#bde0fe" ${H}/><rect x="56" y="52" width="28" height="32" rx="6" fill="#c9f0d8" ${H}/><path d="M22 60 H38 M22 68 H38 M62 60 H78 M62 68 H78" ${H}/><rect x="18" y="84" width="8" height="10" rx="2" fill="${zn}"/><rect x="74" y="84" width="8" height="10" rx="2" fill="${zn}"/><rect x="34" y="22" width="18" height="12" rx="3" fill="#ffe0ec" ${H}/><rect x="54" y="24" width="16" height="10" rx="3" fill="#fff6d8" ${H}/>`},{kind:"toy-bin",name:"Toy Bin",cat:"furniture",w:150,svg:`${at}<path d="M14 40 H86 L78 90 H22 Z" fill="#ffd166" ${H}/><rect x="10" y="32" width="80" height="14" rx="7" fill="#ffe08a" ${H}/><circle cx="36" cy="58" r="8" fill="#ff8fab" ${H}/><rect x="50" y="50" width="16" height="16" rx="3" fill="#8ecae6" ${H}/><circle cx="62" cy="70" r="6" fill="#90e0a8" ${H}/>`},{kind:"baby-shelf",name:"Bookshelf",cat:"furniture",w:150,svg:`${at}<rect x="14" y="8" width="72" height="84" rx="8" fill="#f3d2b5" ${H}/><path d="M14 36 H86 M14 64 H86" ${H}/><rect x="22" y="14" width="8" height="18" rx="2" fill="#ff8fab" ${H}/><rect x="32" y="18" width="8" height="14" rx="2" fill="#8ecae6" ${H}/><rect x="44" y="14" width="8" height="18" rx="2" fill="#ffd166" ${H}/><rect x="58" y="16" width="8" height="16" rx="2" fill="#90e0a8" ${H}/><circle cx="34" cy="50" r="7" fill="#ffadad" ${H}/><rect x="50" y="44" width="18" height="14" rx="3" fill="#c9a0dc" ${H}/><ellipse cx="40" cy="78" rx="14" ry="8" fill="#fff" ${H}/>`},{kind:"doll-rose",name:"Rose Doll",cat:"decor",w:80,svg:Bc("#f6d3b0","#ffc2d4","#ff8fab")},{kind:"doll-honey",name:"Honey Doll",cat:"decor",w:80,svg:Bc("#e0ac69","#cdeffd","#ffd166")},{kind:"doll-cocoa",name:"Cocoa Doll",cat:"decor",w:80,svg:Bc("#8d5524","#d8f3dc","#c9a0dc")},{kind:"crib-mobile",name:"Crib Mobile",cat:"decor",w:150,wall:!0,svg:`<path d="M50 6 V22" ${H}/><ellipse cx="50" cy="28" rx="28" ry="8" fill="#fff" ${H}/><path d="M28 32 V48 M50 36 V58 M72 32 V48" ${H}/><circle cx="28" cy="56" r="8" fill="#ffd166" ${H}/><circle cx="50" cy="68" r="9" fill="#ff8fab" ${H}/><path d="M72 56 l6 4 -6 4 -6 -4 z" fill="#8ecae6" ${H}/><circle cx="28" cy="54" r="2" fill="#fff"/><circle cx="50" cy="66" r="2" fill="#fff"/>`},{kind:"night-light",name:"Night Light",cat:"decor",w:70,svg:`${at}<circle cx="50" cy="46" r="22" fill="#fff6c8" ${H}/><circle cx="50" cy="46" r="12" fill="#ffe08a"/><path d="M50 18 V10 M30 26 L24 20 M70 26 L76 20 M24 46 H14 M86 46 H76" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/><rect x="40" y="70" width="20" height="16" rx="4" fill="#c9a0dc" ${H}/><circle cx="50" cy="78" r="3" fill="#ff8fab"/>`},{kind:"bunny-plush",name:"Bunny Plush",cat:"decor",w:90,svg:`${at}<ellipse cx="34" cy="28" rx="8" ry="18" fill="#fff" ${H}/><ellipse cx="66" cy="28" rx="8" ry="18" fill="#fff" ${H}/><ellipse cx="34" cy="30" rx="3" ry="10" fill="#ffc8dd"/><ellipse cx="66" cy="30" rx="3" ry="10" fill="#ffc8dd"/><ellipse cx="50" cy="74" rx="26" ry="18" fill="#fff" ${H}/><circle cx="50" cy="50" r="20" fill="#fff" ${H}/>${Xg(43,57,50)}<path d="M47 58 l3 3 3 -3" fill="none" ${H}/>${Jg(38,62,58)}`},{kind:"stacking-rings",name:"Stacking Rings",cat:"decor",w:70,svg:`${at}<ellipse cx="50" cy="86" rx="26" ry="7" fill="#ff8fab" ${H}/><ellipse cx="50" cy="74" rx="20" ry="6" fill="#ffd166" ${H}/><ellipse cx="50" cy="64" rx="15" ry="5" fill="#8ecae6" ${H}/><ellipse cx="50" cy="56" rx="10" ry="4" fill="#90e0a8" ${H}/><rect x="46" y="28" width="8" height="40" rx="4" fill="#c9a0dc" ${H}/><circle cx="50" cy="24" r="7" fill="#ffb3c6" ${H}/>`},{kind:"rattle",name:"Rattle",cat:"decor",w:60,svg:`${at}<circle cx="38" cy="40" r="20" fill="#ffd166" ${H}/><circle cx="32" cy="34" r="5" fill="#fff" opacity=".7"/><rect x="50" y="52" width="10" height="28" rx="5" fill="#ff8fab" ${H} transform="rotate(-20 55 66)"/><circle cx="68" cy="82" r="8" fill="#8ecae6" ${H}/>`},{kind:"baby-bottle",name:"Baby Bottle",cat:"food",w:55,svg:`${at}<rect x="36" y="8" width="28" height="12" rx="4" fill="#c9a0dc" ${H}/><rect x="42" y="18" width="16" height="8" fill="#fff" ${H}/><path d="M30 30 H70 L66 88 Q50 96 34 88 Z" fill="#e7f6ff" ${H}/><path d="M32 48 H68 L66 80 Q50 88 34 80 Z" fill="#fff" opacity=".85"/><rect x="34" y="40" width="8" height="4" rx="1" fill="#9ad7f5"/><rect x="46" y="40" width="8" height="4" rx="1" fill="#9ad7f5"/><rect x="58" y="40" width="8" height="4" rx="1" fill="#9ad7f5"/>`},{kind:"blocks",name:"Baby Blocks",cat:"decor",w:90,svg:`${at}<rect x="14" y="58" width="28" height="28" rx="4" fill="#ff8fab" ${H}/><rect x="40" y="46" width="28" height="28" rx="4" fill="#ffd166" ${H}/><rect x="28" y="28" width="26" height="26" rx="4" fill="#8ecae6" ${H}/><path d="M20 72 H36 M48 60 H62 M34 42 H48" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`},{kind:"rocking-horse",name:"Little Rocking Horse",cat:"decor",w:180,svg:`${at}<path d="M12 86 Q50 98 88 82" fill="none" ${H}/><ellipse cx="48" cy="62" rx="26" ry="14" fill="#e6b88a" ${H}/><path d="M62 58 L84 40 Q92 36 90 48 L74 64 Z" fill="#f0d0b0" ${H}/><circle cx="82" cy="42" r="3" fill="${zn}"/><path d="M70 36 L76 24 L84 34" fill="#ff8fab" ${H}/><rect x="36" y="48" width="16" height="8" rx="3" fill="#c9a0dc" ${H}/><path d="M30 70 L22 84 M58 72 L66 86" ${H}/>`},{kind:"music-box",name:"Music Box",cat:"decor",w:80,svg:`${at}<rect x="22" y="40" width="56" height="46" rx="8" fill="#f6d6ff" ${H}/><path d="M22 40 L50 22 L78 40" fill="#e4ccf2" ${H}/><circle cx="50" cy="64" r="10" fill="#fff" ${H}/><path d="M50 58 V70 M44 64 H56" ${H}/><circle cx="50" cy="30" r="4" fill="#ffd166" ${H}/>`},{kind:"cloud-rug",name:"Nursery Cloud Rug",cat:"decor",w:340,svg:`<ellipse cx="50" cy="78" rx="46" ry="16" fill="#e7f6ff" ${H}/><circle cx="28" cy="70" r="16" fill="#f4fbff" ${H}/><circle cx="50" cy="62" r="18" fill="#fff" ${H}/><circle cx="72" cy="70" r="16" fill="#f4fbff" ${H}/><ellipse cx="50" cy="78" rx="30" ry="8" fill="#d6f0ff"/>`},{kind:"play-mat",name:"Play Mat",cat:"decor",w:300,svg:`<rect x="6" y="62" width="88" height="30" rx="14" fill="#ffe0ec" ${H}/><path d="M50 70 C42 62 30 64 34 74 C38 82 50 88 50 88 C50 88 62 82 66 74 C70 64 58 62 50 70 Z" fill="#ff8fab" ${H}/><circle cx="22" cy="76" r="5" fill="#ffd166" ${H}/><circle cx="78" cy="76" r="5" fill="#8ecae6" ${H}/>`},{kind:"moon-art",name:"Moon and Stars",cat:"decor",w:140,wall:!0,svg:`<path d="M58 18 A28 28 0 1 0 58 78 A18 18 0 1 1 58 18 Z" fill="#fff3b0" ${H}/><path d="M22 30 l3 7 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1 z" fill="#ffd166" ${H}/><path d="M78 58 l2 5 5 1 -4 4 1 5 -4 -3 -4 3 1 -5 -4 -4 5 -1 z" fill="#c9e7ff" ${H}/>`},{kind:"nursery-dresser",name:"Nursery Dresser",cat:"furniture",w:170,svg:`${at}<rect x="14" y="22" width="72" height="68" rx="8" fill="#f6e2c4" ${H}/><path d="M14 44 H86 M14 66 H86" ${H}/><circle cx="50" cy="34" r="3" fill="${zn}"/><circle cx="50" cy="55" r="3" fill="${zn}"/><circle cx="50" cy="76" r="3" fill="${zn}"/><rect x="30" y="10" width="18" height="12" rx="3" fill="#ffc2d4" ${H}/><rect x="52" y="12" width="16" height="10" rx="3" fill="#c9e7ff" ${H}/>`},{kind:"nursery-lamp",name:"Nursery Lamp",cat:"decor",w:80,svg:`${at}<path d="M28 42 L36 12 H64 L72 42 Z" fill="#fff6c8" ${H}/><rect x="46" y="42" width="8" height="40" rx="4" fill="#c9a0dc" ${H}/><ellipse cx="50" cy="88" rx="20" ry="6" fill="#b388d6" ${H}/><circle cx="46" cy="24" r="3" fill="#fff" opacity=".85"/><path d="M34 20 q6 -8 4 -2" fill="none" stroke="#ffd166" stroke-width="2"/>`},{kind:"nursery-curtains",name:"Curtains",cat:"decor",w:180,wall:!0,svg:`<rect x="16" y="10" width="68" height="50" rx="6" fill="#cfefff" ${H}/><path d="M50 10 V60 M16 34 H84" ${H}/><path d="M8 8 Q18 28 10 92" fill="#ffd6e8" ${H}/><path d="M92 8 Q82 28 90 92" fill="#ffd6e8" ${H}/><rect x="6" y="6" width="88" height="8" rx="3" fill="#f3d2b5" ${H}/>`}],dt="#5a3d5c",M=(e=3.5)=>`stroke="${dt}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`;function Le(e,t,n){const s=Math.round(t*.62);return`<ellipse cx="${e}" cy="${n}" rx="${t}" ry="3.4" fill="${dt}" opacity=".08"/><ellipse cx="${e}" cy="${(n+1.2).toFixed(1)}" rx="${s}" ry="1.55" fill="${dt}" opacity=".12"/>`}function de(e,t=2.2){return`<path d="${e}" fill="none" stroke="#fff" stroke-width="${t}" stroke-linecap="round" opacity=".75"/>`}function ut(e,t=1.15){return`<path d="${e}" fill="none" stroke="${dt}" stroke-width="${t}" stroke-linecap="round" opacity=".2"/>`}function sp(e,t,n=".7"){return`<radialGradient id="${e}" cx="40%" cy="40%" r="60%"><stop offset="0" stop-color="${t}" stop-opacity="${n}"/><stop offset="1" stop-color="${t}" stop-opacity="0"/></radialGradient>`}function op(e,t,n){return`<linearGradient id="${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${n}"/></linearGradient>`}function J5(){return typeof location>"u"?!1:/(?:^|[?&])yard=1(?:&|$)/.test(location.search)}function Dd(){return typeof location>"u"?"":new URLSearchParams(location.search).get("shot")||""}const eM={v:1,hair:"pigtails",hairC:"#a0522d",skin:"#f6d2b5",eyes:"big",eyeC:"#5a321c",freckles:!0,blush:!0,top:"classic",topC:"#ff7aa8",bottom:"skirt",bottomC:"#c9a0dc",dress:"sundress",dressC:"#ff8fab",shoes:"maryjanes",shoesC:"#ffd166",acc:["bow"],accC:"#ff7aa8"},tM=()=>fr(eM),zd={x:1084,y:578,flip:!0},vs={x:1184,y:255},ou={x:1146,y:578},Hd={x:940,y:540,flip:!0},el=1160,tm={x:824,y:398,w:96,h:230},nm={x:996,y:372,w:82,h:196},nM=[{kind:"yard-swing",x:1266,y:580,scale:132/280},{kind:"lemonade-cart",x:1254,y:471},{kind:"sandbox",x:940,y:482},{kind:"picnic-blanket",x:939,y:420}];function Ee(e){return{kind:e.kind,name:e.name,cat:e.cat,w:e.w,h:e.h,vb:e.vb,wall:e.wall,holdable:e.holdable??!1,rooms:["backyard"],svg:e.svg}}const sM=Ee({kind:"yard-swing",name:"A-Frame Swing",cat:"furniture",w:280,h:215,vb:"0 0 130 100",svg:`${Le(65,54,96)}
    <path d="M34 18 L50 18 L20 94 H4 Z" fill="#f3d2aa" ${M()}/>
    <path d="M42 24 L50 18 L18 70 H28 Z" fill="#d4a373"/>
    <path d="M80 18 L96 18 L126 94 H110 Z" fill="#e7c49a" ${M()}/>
    <path d="M108 22 L96 18 L126 94 H118 Z" fill="#c99366"/>
    ${ut("M16 50 l8 28 M112 48 l8 30")}
    <rect x="22" y="6" width="86" height="14" rx="2" fill="#f6e0c4" ${M()}/>
    <rect x="86" y="9" width="18" height="8" rx="1" fill="#d4a373"/>
    <rect x="28" y="16" width="74" height="4" fill="#e7c49a"/>
    ${de("M28 10 h30")}
    <g class="swingSeat">
      <rect x="48" y="74" width="34" height="7" rx="1" fill="#f3d2aa" ${M(2.2)}/>
      <rect x="72" y="76" width="8" height="4" fill="#d4a373"/>
      <path d="M54 20 V78 M76 20 V78" fill="none" ${M(2.2)}/>
      ${de("M52 76 h14")}
    </g>`}),oM=Ee({kind:"sandbox",name:"Sandbox",cat:"furniture",w:120,h:54,vb:"0 0 160 72",svg:`${Le(80,64,68)}
    <path d="M108 38 L146 26 L146 52 L108 64 Z" fill="#e7c49a" ${M()}/>
    <path d="M126 36 L142 28 L142 48 L126 56 Z" fill="#c99366"/>
    <path d="M12 40 H108 V64 H12 Z" fill="#f3d2aa" ${M()}/>
    <path d="M12 40 L36 18 L146 18 L108 40 Z" fill="#f6e0c4" ${M()}/>
    <path d="M112 20 L142 20 L108 38 L90 38 Z" fill="#d4a373"/>
    <path d="M34 36 L52 24 L122 24 L100 36 Z" fill="#ffe08a" ${M(2.2)}/>
    <path d="M98 26 L118 26 L100 34 L86 34 Z" fill="#f0c36a"/>
    ${ut("M48 30 q8 2 6 5 M68 28 q10 2 8 6 M58 34 h16")}
    <path d="M76 30 L100 36 L94 48 L70 42 Z" fill="#d7e6f2" ${M(2.2)}/>
    <path d="M88 34 L98 38 L94 44 L84 40 Z" fill="#b7c9d6"/>
    <path d="M52 8 L64 4 L90 34 L78 38 Z" fill="#f0d2b0" ${M()}/>
    <path d="M64 8 L72 6 L90 32 L82 34 Z" fill="#d4a373"/>
    <path d="M46 2 H66 V9 H46 Z" fill="#c99366" ${M(2)}/>
    ${de("M18 44 h26")}
    ${de("M44 22 h22")}`}),iM=Ee({kind:"little-slide",name:"Little Slide",cat:"furniture",w:150,h:188,vb:"0 0 110 140",svg:`${Le(56,44,134)}
    <path d="M50 34 H72 C94 36 102 56 98 82 L92 122 H70 L76 84 C78 60 72 46 52 44 Z" fill="#ffb3c6" ${M()}/>
    <path d="M72 38 C94 42 104 62 100 86 L94 122 H86 L92 86 C94 64 86 48 72 46 Z" fill="#e45d88"/>
    <rect x="14" y="34" width="8" height="96" rx="2" fill="#f3d2aa" ${M()}/>
    <rect x="36" y="34" width="8" height="96" rx="2" fill="#e7c49a" ${M()}/>
    <rect x="40" y="40" width="3" height="84" fill="#c99366"/>
    <rect x="14" y="52" width="30" height="5" rx="1" fill="#f6e0c4" ${M(2.2)}/>
    <rect x="14" y="70" width="30" height="5" rx="1" fill="#f6e0c4" ${M(2.2)}/>
    <rect x="14" y="88" width="30" height="5" rx="1" fill="#f6e0c4" ${M(2.2)}/>
    <rect x="14" y="106" width="30" height="5" rx="1" fill="#f6e0c4" ${M(2.2)}/>
    <rect x="6" y="18" width="56" height="22" rx="3" fill="#f3d2aa" ${M()}/>
    <rect x="6" y="34" width="56" height="6" fill="#d4a373"/>
    <path d="M48 20 H62 V40 H48 Z" fill="#c99366"/>
    ${de("M12 24 h22")}
    <rect x="12" y="6" width="5" height="16" rx="1" fill="#f0d2b0" ${M(2.2)}/>
    <rect x="40" y="6" width="5" height="16" rx="1" fill="#e7c49a" ${M(2.2)}/>
    <path d="M14 8 H43" fill="none" ${M(2.2)}/>
    <rect x="80" y="116" width="7" height="16" rx="1" fill="#f3d2aa" ${M(2)}/>
    ${de("M58 42 C74 48 86 66 86 88")}
    ${ut("M80 64 q4 16 2 28")}`}),rM=Ee({kind:"yard-bench",name:"Garden Bench",cat:"furniture",w:308,h:220,vb:"0 0 140 100",svg:`${Le(70,58,96)}
    <rect x="10" y="8" width="12" height="86" rx="2" fill="#f3d2aa" ${M()}/>
    <rect x="118" y="8" width="12" height="86" rx="2" fill="#e7c49a" ${M()}/>
    <rect x="124" y="12" width="5" height="76" fill="#c99366"/>
    <rect x="28" y="52" width="10" height="42" rx="2" fill="#f0d2b0" ${M()}/>
    <rect x="102" y="52" width="10" height="42" rx="2" fill="#d4a373" ${M()}/>
    <rect x="108" y="56" width="3" height="32" fill="#c99366"/>
    <rect x="18" y="10" width="104" height="8" rx="1" fill="#f6e0c4" ${M(2.2)}/>
    <rect x="18" y="20" width="104" height="8" rx="1" fill="#f3d2aa" ${M(2.2)}/>
    <rect x="18" y="30" width="104" height="8" rx="1" fill="#f3d2aa" ${M(2.2)}/>
    <rect x="18" y="40" width="104" height="8" rx="1" fill="#e7c49a" ${M(2.2)}/>
    <rect x="18" y="48" width="104" height="7" rx="1" fill="#f6e0c4" ${M(2.2)}/>
    <rect x="18" y="57" width="104" height="7" rx="1" fill="#f3d2aa" ${M(2.2)}/>
    <rect x="18" y="66" width="104" height="7" rx="1" fill="#e7c49a" ${M(2.2)}/>
    <rect x="108" y="12" width="10" height="5" fill="#d4a373"/>
    <rect x="108" y="22" width="10" height="5" fill="#c99366"/>
    <rect x="108" y="50" width="10" height="4" fill="#d4a373"/>
    <rect x="108" y="68" width="10" height="4" fill="#c99366"/>
    <path d="M10 46 H40 V56 H10 Z" fill="#f6e0c4" ${M()}/>
    <path d="M100 46 H130 V56 H100 Z" fill="#e7c49a" ${M()}/>
    <path d="M116 48 H128 V54 H116 Z" fill="#c99366"/>
    ${de("M22 13 h28")}
    ${de("M14 48 h16")}
    ${ut("M36 24 h48 M36 34 h44 M34 52 h52 M34 62 h46")}`}),aM=Ee({kind:"lemonade-cart",name:"Lemonade Cart",cat:"furniture",w:108,h:121,vb:"0 0 100 112",svg:`${Le(50,40,106)}
    <circle cx="30" cy="96" r="11" fill="${dt}" ${M(2.2)}/><circle cx="30" cy="96" r="4.5" fill="#ffd166"/>
    <circle cx="72" cy="96" r="11" fill="${dt}" ${M(2.2)}/><circle cx="72" cy="96" r="4.5" fill="#ffd166"/>
    <rect x="18" y="92" width="66" height="5" rx="2" fill="#c99366" ${M(2)}/>
    <rect x="16" y="46" width="68" height="46" rx="3" fill="#fff6ea" ${M()}/>
    <rect x="66" y="50" width="14" height="38" fill="#f0d2a4"/>
    ${ut("M28 56 v28 M42 56 v28 M56 56 v28")}
    ${de("M20 52 v16")}
    <rect x="12" y="38" width="76" height="12" rx="2" fill="#ffe08a" ${M()}/>
    <rect x="66" y="40" width="18" height="8" fill="#f0c45c"/>
    <path d="M14 40 L22 14 H80 L88 40 Z" fill="#ff8fab" ${M()}/>
    <path d="M34 16 L38 40 H50 L46 15 Z" fill="#fff4f7"/>
    <path d="M58 15 L62 40 H74 L70 15 Z" fill="#fff4f7"/>
    <path d="M72 16 H80 L88 40 H76 Z" fill="#e45d88"/>
    ${de("M26 20 h18")}
    <path d="M28 52 H44 L42 72 H30 Z" fill="#fff" ${M(2)}/>
    <path d="M30 58 H42 L41 72 H31 Z" fill="#ffe566"/>
    <path d="M28 54 L22 58 L28 62 Z" fill="#fff" ${M(2)}/>
    <path d="M44 56 Q52 60 44 70" fill="none" ${M(2)}/>
    <path d="M56 60 H68 L66 72 H58 Z" fill="#fff" ${M(2)}/>
    <path d="M58 64 H66 L65 72 H59 Z" fill="#ffe566"/>
    <circle cx="78" cy="64" r="7" fill="#ffe566" ${M(2)}/>
    <path d="M78 58 v12 M72 64 h12" fill="none" stroke="#e0a83a" stroke-width="1.3"/>`}),lM=Ee({kind:"sun-lounger",name:"Sun Lounger",cat:"furniture",w:168,h:86,vb:"0 0 170 90",svg:`${Le(86,68,84)}
    <path d="M16 66 H28 L32 82 H12 Z" fill="#f3d2aa" ${M()}/>
    <path d="M126 64 H140 L146 82 H120 Z" fill="#d4a373" ${M()}/>
    <path d="M136 68 H142 L146 80 H138 Z" fill="#c99366"/>
    <path d="M12 52 H156 V64 H12 Z" fill="#f3d2aa" ${M()}/>
    <path d="M122 54 H154 V62 H122 Z" fill="#d4a373"/>
    <path d="M28 34 H36 L42 52 H32 Z" fill="#e7c49a" ${M()}/>
    <path d="M50 44 H150 L154 58 H54 Z" fill="#ffd4e2" ${M()}/>
    <path d="M128 48 H150 L154 58 H132 Z" fill="#e888a8"/>
    <path d="M18 6 L60 48 L48 58 L8 16 Z" fill="#ffb3c6" ${M()}/>
    <path d="M38 34 L54 48 L48 56 L30 42 Z" fill="#e45d88"/>
    <ellipse cx="22" cy="14" rx="11" ry="7" fill="#fff" ${M(2.2)}/>
    <path d="M22 8 H30 A7 7 0 0 1 30 20 H22 Z" fill="#ffd0e0"/>
    ${de("M22 12 L50 40")}
    ${ut("M26 22 L52 46")}`}),cM=Ee({kind:"splash-pool",name:"Splash Pool",cat:"furniture",w:176,h:96,vb:"0 0 170 96",svg:`<defs>${op("ydpoolW","#f3fbff","#7ec8e3")}</defs>
    ${Le(85,72,90)}
    <ellipse cx="85" cy="58" rx="74" ry="28" fill="#8ecae6" ${M()}/>
    <path d="M22 52 Q40 34 78 40" fill="none" stroke="#ff8fab" stroke-width="16" stroke-linecap="round"/>
    <path d="M100 36 Q138 38 152 58" fill="none" stroke="#ffd166" stroke-width="14" stroke-linecap="round"/>
    <path d="M18 66 C22 82 50 90 85 90 C120 90 152 82 154 66 C148 78 120 84 85 84 C50 84 24 78 18 66 Z" fill="#5aa9c6"/>
    <ellipse cx="85" cy="54" rx="48" ry="16" fill="url(#ydpoolW)" ${M(2.2)}/>
    ${de("M36 50 q20 -10 36 0")}
    <circle cx="128" cy="48" r="4" fill="#fff" ${M(1.6)}/>
    <circle cx="128" cy="48" r="1.6" fill="#8ecae6"/>
    <path d="M70 46 q3 -8 1 0 M96 42 q4 -9 1 1" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`}),dM=Ee({kind:"picket-gate",name:"Picket Gate",cat:"furniture",w:110,h:150,vb:"0 0 100 136",svg:`${Le(50,38,130)}
    <rect x="6" y="16" width="12" height="110" rx="2" fill="#f7fff8" ${M()}/>
    <rect x="82" y="16" width="12" height="110" rx="2" fill="#e7f6ea" ${M()}/>
    <rect x="88" y="20" width="5" height="100" fill="#c5e0c8"/>
    <rect x="4" y="40" width="16" height="6" rx="1" fill="#c99366" ${M(2)}/>
    <rect x="4" y="96" width="16" height="6" rx="1" fill="#c99366" ${M(2)}/>
    <rect x="16" y="38" width="68" height="8" rx="2" fill="#fff" ${M(2.2)}/>
    <rect x="16" y="86" width="68" height="8" rx="2" fill="#fff" ${M(2.2)}/>
    <path d="M20 90 L28 98 L80 46 L72 38 Z" fill="#f7fff8" ${M(2.2)}/>
    <path d="M26 30 L32 14 L38 30 V112 H26 Z" fill="#fff" ${M(2.2)}/>
    <path d="M44 30 L50 14 L56 30 V112 H44 Z" fill="#f7fff8" ${M(2.2)}/>
    <path d="M62 30 L68 14 L74 30 V112 H62 Z" fill="#e7f6ea" ${M(2.2)}/>
    <path d="M68 22 L74 16 L74 108 H68 Z" fill="#c5e0c8"/>
    ${de("M28 36 v20")}
    <rect x="74" y="60" width="16" height="5" rx="1" fill="#c99366" ${M(2)}/>
    <circle cx="86" cy="62" r="2.6" fill="#ffd166" ${M(1.8)}/>`});function fM(){let e="";for(let t=0;t<6;t++)for(let n=0;n<13;n++)(t+n)%2===0&&(e+=`<rect x="${n*15-6}" y="${t*10}" width="15" height="10" fill="#ff8fab"/>`);return e}const pM=Ee({kind:"picnic-blanket",name:"Picnic Blanket",cat:"decor",w:110,h:36,vb:"0 0 180 59",svg:`<defs><clipPath id="ydging"><path d="M22 20 L156 12 L174 44 L36 52 Z"/></clipPath></defs>
    ${Le(96,74,54)}
    <path d="M22 20 L156 12 L174 44 L36 52 Z" fill="#fff0f5" ${M()}/>
    <g clip-path="url(#ydging)">${fM()}</g>
    <path d="M148 14 L170 42 L160 46 L138 18 Z" fill="#e45d88"/>
    <path d="M96 30 L128 26 L134 42 L100 46 Z" fill="#f3d2aa" ${M(2)}/>
    <path d="M120 28 L128 26 L134 42 L126 43 Z" fill="#c99366"/>
    <path d="M104 30 Q114 14 126 28" fill="none" ${M(2.2)}/>
    ${ut("M104 34 h22 M104 38 h24",1)}
    ${de("M34 26 l28 -3")}`});function Mi(e,t,n,s){return`<path d="M${e-1.5} ${t+16} H${e+1.5} V${t+40} H${e-1.5} Z" fill="#3d9a68"/>
    <path d="M${e} ${t+24} C${e-16} ${t+18} ${e-14} ${t+36} ${e-1} ${t+34}" fill="#74c69d" ${M(1.6)}/>
    <path d="M${e} ${t+22} C${e+16} ${t+16} ${e+12} ${t+36} ${e+1} ${t+32}" fill="#52b788"/>
    <path d="M${e} ${t+18} C${e-10} ${t+8} ${e-8} ${t} ${e} ${t+6} C${e+8} ${t} ${e+10} ${t+8} ${e} ${t+18} Z" fill="${n}" ${M(1.8)}/>
    <path d="M${e+1} ${t+6} C${e+7} ${t+4} ${e+8} ${t+13} ${e+1} ${t+15} Z" fill="${s}"/>`}const hM=Ee({kind:"tulip-bed",name:"Tulip Bed",cat:"decor",w:140,h:90,vb:"0 0 140 90",svg:`${Le(70,56,86)}
    <path d="M10 56 H130 L120 82 H20 Z" fill="#f0d2b0" ${M()}/>
    <path d="M96 58 H126 L118 78 H92 Z" fill="#d4a373"/>
    <path d="M16 56 Q70 42 124 56 Q70 64 16 56 Z" fill="#c4a484" ${M(2.2)}/>
    ${de("M22 60 h24")}
    ${Mi(32,16,"#ff8fab","#e45d88")}
    ${Mi(54,8,"#ffd166","#e0a83a")}
    ${Mi(76,4,"#ff7096","#e04578")}
    ${Mi(98,12,"#fff","#ffd0e0")}
    ${Mi(118,18,"#c9a0dc","#b388d6")}`}),uM=Ee({kind:"birdbath",name:"Birdbath",cat:"decor",w:84,h:126,vb:"0 0 80 120",svg:`<defs>${op("ydbathW","#f3fbff","#8ecae6")}</defs>
    ${Le(40,28,114)}
    <ellipse cx="40" cy="106" rx="20" ry="7" fill="#e7eef2" ${M()}/>
    <path d="M30 46 H50 C56 70 58 86 52 104 H28 C22 86 24 70 30 46 Z" fill="#f4f7f8" ${M()}/>
    <path d="M42 52 H50 C54 72 54 88 50 100 H44 Z" fill="#c5d0d6"/>
    ${de("M33 62 v22")}
    <ellipse cx="40" cy="40" rx="32" ry="13" fill="#f7fafb" ${M()}/>
    <path d="M40 28 C66 28 72 38 72 42 C72 52 58 54 40 54 C60 54 68 48 68 42 C68 36 58 32 40 34 Z" fill="#d5dee4"/>
    <ellipse cx="40" cy="38" rx="22" ry="7" fill="url(#ydbathW)" ${M(2.2)}/>
    ${de("M22 36 q10 -4 18 0")}
    <path d="M48 30 L40 24 L42 34 Z" fill="#f0c45c" ${M(1.6)}/>
    <ellipse cx="56" cy="28" rx="11" ry="6" fill="#ffd166" ${M(1.8)}/>
    <circle cx="66" cy="24" r="4.5" fill="#ffe08a" ${M(1.6)}/>
    <path d="M70 24 L77 26 L70 28 Z" fill="#e07a3f"/>
    <circle cx="67" cy="23" r="1" fill="${dt}"/>
    <path d="M54 32 V40 M60 32 V40" fill="none" stroke="#c99366" stroke-width="1.4" stroke-linecap="round"/>`}),gM=Ee({kind:"lily-pond",name:"Lily Pond",cat:"decor",w:170,h:90,vb:"0 0 170 90",svg:`<defs>${op("ydpondW","#eaf6ff","#5aa9e6")}</defs>
    ${Le(85,70,84)}
    <ellipse cx="85" cy="54" rx="74" ry="28" fill="#c4a484" ${M()}/>
    <path d="M85 30 C142 32 158 48 158 56 C158 72 126 82 85 82 C124 80 150 68 150 56 C150 44 126 36 85 36 Z" fill="#a88462"/>
    <ellipse cx="85" cy="52" rx="62" ry="20" fill="url(#ydpondW)" ${M(2.2)}/>
    ${de("M40 46 q24 -8 42 2")}
    <path fill="#95d5b2" ${M(2)} fill-rule="evenodd" d="M58 54 m-16 0 a16 7 0 1 0 32 0 a16 7 0 1 0 -32 0 M58 50 L72 54 L58 58 Z"/>
    <path d="M66 50 L74 54 L66 56 Z" fill="#3d9a68"/>
    <path fill="#74c69d" ${M(2)} fill-rule="evenodd" d="M112 48 m-18 0 a18 8 0 1 0 36 0 a18 8 0 1 0 -36 0 M112 42 L128 48 L112 54 Z"/>
    <path d="M40 58 q-4 -16 2 -22 q6 8 2 16" fill="#52b788" ${M(1.6)}/>
    <path d="M108 40 l2 -8 l4 6 l4 -7 l2 8 l-4 3 z" fill="#ff8fab" ${M(1.6)}/>
    <path d="M112 36 l3 -6 l2 5 l3 -5 l1 6 z" fill="#fff" ${M(1.4)}/>
    <circle cx="112" cy="40" r="2.4" fill="#ffd166"/>`});function Li(e,t,n,s,o=10){return`<path d="M${e} ${t-o-8} V${t-o}" fill="none" ${M(2.2)}/>
    <rect x="${e-4}" y="${t-o-2}" width="8" height="5" rx="1" fill="#c99366" ${M(1.8)}/>
    <circle cx="${e}" cy="${t}" r="${o}" fill="${n}" ${M()}/>
    <path d="M${e+1} ${t-o+3} H${e+o-1} V${t+o-3} H${e+2} Z" fill="${s}"/>
    ${de(`M${e-o+3} ${t-2} q2 -3 4 0`)}`}const mM=Ee({kind:"patio-lights",name:"Patio Lights",cat:"decor",w:190,h:70,vb:"0 0 180 70",wall:!0,svg:`<path d="M8 12 Q50 32 90 12 Q130 32 172 14" fill="none" ${M()}/>
    ${Li(28,40,"#fff6c8","#f0c45c")}
    ${Li(64,46,"#ffc2d4","#e45d88")}
    ${Li(100,36,"#fff1c2","#f0c45c")}
    ${Li(136,46,"#c9f1ff","#7eb4dc")}
    ${Li(164,34,"#ffd0e8","#e888a8",8)}`}),yM=Ee({kind:"toadstool-light",name:"Toadstool Light",cat:"decor",w:70,h:84,vb:"0 0 80 96",svg:`<defs>${sp("ydtoadG","#ffe7a0",".9")}</defs>
    ${Le(40,26,90)}
    <ellipse cx="40" cy="70" rx="18" ry="8" fill="url(#ydtoadG)"/>
    <path d="M32 58 H48 L52 84 H28 Z" fill="#fff7f8" ${M()}/>
    <path d="M42 60 H48 L50 82 H43 Z" fill="#f0d8cc"/>
    <path d="M6 58 Q40 8 74 58 Q40 74 6 58 Z" fill="#ff8fab" ${M()}/>
    <path d="M44 22 Q66 16 72 54 Q52 66 44 52 Z" fill="#e45d88"/>
    ${de("M18 48 q16 -12 26 -2")}
    <circle cx="26" cy="48" r="5" fill="#fff" ${M(2)}/>
    <circle cx="44" cy="40" r="6" fill="#fff" ${M(2)}/>
    <circle cx="36" cy="56" r="3.5" fill="#fff" ${M(2)}/>
    <path d="M22 52 h6 M40 46 h8" fill="none" stroke="#ffd0e0" stroke-width="1.2" stroke-linecap="round"/>`}),wM=Ee({kind:"stepping-stones",name:"Stepping Stones",cat:"decor",w:160,h:64,vb:"0 0 160 70",svg:`${Le(80,66,64)}
    <path d="M8 40 L24 28 L50 32 L54 50 L30 58 L10 52 Z" fill="#f7f4ef" ${M()}/>
    <path d="M34 36 L50 32 L54 50 L36 54 Z" fill="#d9d3cc"/>
    <path d="M56 44 L78 32 L108 36 L112 56 L80 64 L58 58 Z" fill="#f4f1ec" ${M()}/>
    <path d="M86 40 L108 36 L112 56 L90 58 Z" fill="#d4cdc4"/>
    <path d="M110 30 L128 20 L154 28 L150 48 L124 52 L108 42 Z" fill="#e7e2dc" ${M()}/>
    <path d="M132 26 L152 28 L148 46 L130 44 Z" fill="#d0c9c2"/>
    ${de("M16 38 q8 -4 14 0")}
    ${ut("M22 44 h12 M72 48 h16 M124 36 h12")}`}),bM=Ee({kind:"pinwheel",name:"Pinwheel",cat:"decor",w:56,h:90,vb:"0 0 70 100",holdable:!0,svg:`${Le(35,16,96)}
    <rect x="31" y="44" width="6" height="50" rx="2" fill="#c99366" ${M()}/>
    <rect x="34" y="48" width="3" height="42" fill="#c99366"/>
    <path d="M34 40 L34 8 Q54 16 48 36 Z" fill="#ff8fab" ${M(2.2)}/>
    <path d="M42 18 Q50 28 36 34 Z" fill="#e45d88"/>
    <path d="M34 40 L62 32 Q58 54 40 50 Z" fill="#ffd166" ${M(2.2)}/>
    <path d="M54 38 Q58 48 42 46 Z" fill="#e0a83a"/>
    <path d="M34 40 L34 72 Q14 64 20 44 Z" fill="#8ecae6" ${M(2.2)}/>
    <path d="M26 58 Q16 50 32 46 Z" fill="#5aa9d6"/>
    <path d="M34 40 L6 48 Q12 26 28 30 Z" fill="#c9a0dc" ${M(2.2)}/>
    <path d="M16 36 Q14 28 28 34 Z" fill="#b388d6"/>
    <circle cx="34" cy="40" r="5" fill="#fff" ${M(2.2)}/>
    <circle cx="34" cy="40" r="1.8" fill="${dt}"/>`}),vM=Ee({kind:"rain-barrel",name:"Rain Barrel",cat:"decor",w:86,h:108,vb:"0 0 80 110",svg:`${Le(40,30,104)}
    <path d="M22 30 C12 48 12 78 22 98 H58 C68 78 68 48 58 30 Z" fill="#8ecae6" ${M()}/>
    <path d="M46 34 C58 48 60 76 54 96 H58 C66 76 66 50 56 32 Z" fill="#5aa9c6"/>
    ${ut("M28 40 v48 M36 36 v54 M44 38 v50")}
    ${de("M24 42 v24")}
    <ellipse cx="40" cy="30" rx="20" ry="8" fill="#bde0fe" ${M()}/>
    <ellipse cx="46" cy="30" rx="10" ry="5" fill="#7eb4dc"/>
    <path d="M16 48 H64" fill="none" stroke="#c99366" stroke-width="4" stroke-linecap="round"/>
    <path d="M14 74 H66" fill="none" stroke="#c99366" stroke-width="4" stroke-linecap="round"/>
    <rect x="56" y="78" width="14" height="7" rx="2" fill="#d7ecff" ${M(2)}/>
    <path d="M70 81 h6" fill="none" ${M(2)}/>
    <path d="M34 18 q6 -8 12 0" fill="none" stroke="#7eb4dc" stroke-width="2.2" stroke-linecap="round"/>`}),kM=Ee({kind:"butterfly-bush",name:"Butterfly Bush",cat:"plants",w:120,h:130,vb:"0 0 100 120",svg:`${Le(50,40,114)}
    <ellipse cx="32" cy="86" rx="22" ry="18" fill="#95d5b2" ${M(2.2)}/>
    <ellipse cx="70" cy="84" rx="24" ry="20" fill="#3d9a68" ${M(2.2)}/>
    <ellipse cx="50" cy="78" rx="36" ry="28" fill="#74c69d" ${M()}/>
    <path d="M18 90 Q50 108 84 88 Q68 100 50 102 Q30 100 18 90 Z" fill="#3d9a68"/>
    ${de("M24 68 q14 -8 26 2")}
    ${ut("M28 80 q4 6 0 10 M46 72 q5 8 0 12 M66 78 q4 6 0 10")}
    <path d="M30 62 C28 44 32 26 35 24 C39 28 40 46 38 62 Z" fill="#c9a0dc" ${M(1.8)}/>
    <circle cx="33" cy="36" r="2.2" fill="#f7ecff"/><circle cx="36" cy="46" r="2.2" fill="#b388d6"/><circle cx="33" cy="54" r="2" fill="#f7ecff"/>
    <path d="M46 58 C44 36 50 14 53 12 C57 16 58 40 54 58 Z" fill="#b388d6" ${M(1.8)}/>
    <circle cx="50" cy="28" r="2.4" fill="#f7ecff"/><circle cx="53" cy="40" r="2.4" fill="#c9a0dc"/><circle cx="50" cy="50" r="2.2" fill="#f7ecff"/>
    <path d="M62 60 C62 42 68 28 71 26 C75 30 76 46 72 60 Z" fill="#a78bfa" ${M(1.8)}/>
    <circle cx="67" cy="38" r="2.2" fill="#f7ecff"/><circle cx="70" cy="48" r="2" fill="#c9a0dc"/>
    <path d="M14 26 C4 14 2 24 10 32 C14 36 18 32 18 28 Z" fill="#ff8fab" ${M(1.6)}/>
    <path d="M20 24 C30 12 34 24 26 34 C22 38 20 30 20 26 Z" fill="#c9a0dc" ${M(1.6)}/>
    <path d="M12 30 C6 36 6 46 14 46 C18 44 20 36 18 30 Z" fill="#ffd166" ${M(1.6)}/>
    <path d="M22 30 C30 36 32 46 24 48 C20 44 18 36 20 30 Z" fill="#8ecae6" ${M(1.6)}/>
    <ellipse cx="18" cy="32" rx="2" ry="7" fill="${dt}"/>
    <path d="M16 26 Q12 18 10 14 M20 26 Q24 18 28 14" fill="none" stroke="${dt}" stroke-width="1.3" stroke-linecap="round"/>`}),_M=Ee({kind:"hedge-row",name:"Hedge Row",cat:"plants",w:190,h:96,vb:"0 0 180 96",svg:`${Le(90,78,90)}
    <path d="M16 84 C28 70 40 62 52 66 C62 52 78 50 90 62 C102 50 118 52 128 66 C140 58 156 64 164 74 L164 86 L16 86 Z" fill="#2f7d52"/>
    <path d="M10 82 L10 60 C10 50 18 46 26 50 C32 34 46 32 54 48 C60 30 76 28 84 46 C92 28 108 28 116 46 C124 30 140 32 148 48 C156 36 166 42 170 54 L170 82 Z" fill="#74c69d" ${M()}/>
    <path d="M148 46 C160 38 170 50 170 70 L170 82 L140 82 L146 58 Z" fill="#52b788"/>
    <path d="M22 64 C40 54 58 58 70 50 C84 60 100 48 116 56 C128 48 146 56 158 64" fill="none" stroke="#95d5b2" stroke-width="6" stroke-linecap="round" opacity=".85"/>
    <path d="M14 68 C48 78 132 76 166 66 L168 82 L12 82 Z" fill="#3d9a68"/>
    ${ut("M28 58 q3 5 0 8 M48 54 q3 6 0 9 M70 52 q3 6 1 9 M94 52 q3 6 0 10 M118 54 q3 6 0 9 M142 56 q3 5 0 8")}
    ${de("M18 58 q10 -4 16 1")}
    ${de("M58 42 q12 -4 16 2")}`}),$M=Ee({kind:"lemonade-cup",name:"Lemonade Cup",cat:"food",w:52,h:70,vb:"0 0 70 90",holdable:!0,svg:`${Le(35,22,84)}
    <path d="M18 32 H52 L46 76 H24 Z" fill="#fff" ${M()}/>
    <path d="M40 34 H50 L46 74 H40 Z" fill="#f0e6d8"/>
    <path d="M20 44 H50 L46 76 H24 Z" fill="#ffe566"/>
    <path d="M40 46 H48 L46 74 H40 Z" fill="#f0c45c"/>
    <ellipse cx="35" cy="44" rx="15" ry="6" fill="#fff3a0" ${M(2)}/>
    <ellipse cx="35" cy="32" rx="17" ry="7" fill="#fff" ${M()}/>
    <path d="M40 42 L48 16 H58" fill="none" stroke="#ff8fab" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="20" cy="30" r="8" fill="#ffe566" ${M(1.8)}/>
    <path d="M20 23 v14 M14 30 h12" fill="none" stroke="#fff" stroke-width="1.4"/>
    <path d="M16 26 q4 4 8 0 M16 34 q4 -4 8 0" fill="none" stroke="#e0a83a" stroke-width="1.2"/>
    ${de("M24 38 v14")}`}),sm=520,xM=Ee({kind:"picnic-table",name:"Picnic Table",cat:"furniture",w:360,h:220,vb:"0 0 160 100",svg:`${Le(80,68,96)}
    <rect x="18" y="62" width="124" height="10" rx="2" fill="#e7c49a" ${M()}/>
    <rect x="118" y="64" width="20" height="7" fill="#c99366"/>
    <rect x="28" y="70" width="8" height="24" rx="1" fill="#f3d2aa" ${M(2)}/>
    <rect x="124" y="70" width="8" height="24" rx="1" fill="#d4a373" ${M(2)}/>
    <rect x="8" y="78" width="40" height="8" rx="2" fill="#f6e0c4" ${M(2)}/>
    <rect x="112" y="78" width="40" height="8" rx="2" fill="#e7c49a" ${M(2)}/>
    <rect x="22" y="36" width="116" height="14" rx="2" fill="#f6e0c4" ${M()}/>
    <rect x="110" y="38" width="24" height="10" fill="#d4a373"/>
    <rect x="36" y="48" width="8" height="18" fill="#f3d2aa" ${M(2)}/>
    <rect x="116" y="48" width="8" height="18" fill="#d4a373" ${M(2)}/>
    ${de("M28 40 h36")}
    ${ut("M40 42 h50 M34 66 h70")}`}),MM=Ee({kind:"seesaw",name:"Seesaw",cat:"furniture",w:200,h:80,vb:"0 0 180 80",svg:`${Le(90,74,76)}
    <path d="M78 58 H102 L96 74 H84 Z" fill="#f3d2aa" ${M()}/>
    <path d="M94 60 H100 L96 72 H92 Z" fill="#c99366"/>
    <rect x="10" y="40" width="160" height="12" rx="3" fill="#ffd166" ${M()} transform="rotate(-8 90 46)"/>
    <rect x="130" y="28" width="28" height="8" fill="#e0a83a"/>
    <rect x="16" y="34" width="28" height="10" rx="2" fill="#ff8fab" ${M(2)}/>
    <rect x="136" y="22" width="28" height="10" rx="2" fill="#8ecae6" ${M(2)}/>
    ${de("M24 44 h40")}`}),LM=Ee({kind:"wagon",name:"Wagon",cat:"furniture",w:130,h:90,vb:"0 0 130 90",svg:`${Le(64,50,86)}
    <circle cx="36" cy="74" r="12" fill="${dt}" ${M(2)}/><circle cx="36" cy="74" r="5" fill="#ffd166"/>
    <circle cx="96" cy="74" r="12" fill="${dt}" ${M(2)}/><circle cx="96" cy="74" r="5" fill="#ffd166"/>
    <path d="M22 40 H108 L100 68 H30 Z" fill="#e45d88" ${M()}/>
    <path d="M86 42 H106 L100 66 H84 Z" fill="#c93b68"/>
    <rect x="28" y="28" width="76" height="14" rx="3" fill="#ff8fab" ${M()}/>
    <path d="M108 36 H122 L118 58" fill="none" ${M(2.4)}/>
    ${de("M32 46 h28")}
    ${ut("M40 54 h40")}`}),EM=Ee({kind:"birdhouse",name:"Birdhouse",cat:"decor",w:70,h:120,vb:"0 0 80 130",svg:`${Le(40,22,124)}
    <rect x="34" y="70" width="12" height="50" rx="2" fill="#d4a373" ${M()}/>
    <rect x="40" y="74" width="5" height="42" fill="#c99366"/>
    <path d="M12 62 L40 28 L68 62 Z" fill="#e45d88" ${M()}/>
    <path d="M40 32 L66 60 H52 Z" fill="#c93b68"/>
    <rect x="18" y="60" width="44" height="36" rx="3" fill="#f6e0c4" ${M()}/>
    <rect x="48" y="64" width="10" height="28" fill="#e7c49a"/>
    <circle cx="40" cy="76" r="7" fill="#5a3d5c"/>
    <rect x="36" y="86" width="14" height="4" rx="1" fill="#d4a373" ${M(1.6)}/>
    ${de("M22 66 h12")}`}),SM=Ee({kind:"sprinkler",name:"Sprinkler",cat:"decor",w:80,h:70,vb:"0 0 100 80",svg:`${Le(50,28,76)}
    <ellipse cx="50" cy="66" rx="22" ry="8" fill="#74c69d" ${M()}/>
    <rect x="44" y="40" width="12" height="26" rx="3" fill="#8ecae6" ${M()}/>
    <circle cx="50" cy="36" r="8" fill="#ffd166" ${M()}/>
    <path d="M50 28 C30 16 18 20 12 10" fill="none" stroke="#8ecae6" stroke-width="3" stroke-linecap="round"/>
    <path d="M50 28 C70 14 84 18 90 8" fill="none" stroke="#8ecae6" stroke-width="3" stroke-linecap="round"/>
    <path d="M50 26 C40 8 58 4 50 2" fill="none" stroke="#c9ecff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="12" cy="10" r="2.2" fill="#c9ecff"/><circle cx="90" cy="8" r="2.2" fill="#c9ecff"/><circle cx="50" cy="2" r="2.2" fill="#fff"/>
    ${de("M46 44 v10")}`}),TM=Ee({kind:"beach-ball",name:"Beach Ball",cat:"decor",w:70,h:70,vb:"0 0 80 80",svg:`${Le(40,26,76)}
    <circle cx="40" cy="40" r="28" fill="#fff" ${M()}/>
    <path d="M40 12 A28 28 0 0 1 66 32 L40 40 Z" fill="#ff8fab"/>
    <path d="M66 48 A28 28 0 0 1 40 68 L40 40 Z" fill="#ffd166"/>
    <path d="M24 64 A28 28 0 0 1 14 36 L40 40 Z" fill="#8ecae6"/>
    <path d="M18 28 A28 28 0 0 1 40 12 L40 40 Z" fill="#b7e4c7"/>
    <circle cx="40" cy="40" r="5" fill="#fff" ${M(2)}/>
    ${de("M28 24 q6 -4 10 2")}`}),AM=Ee({kind:"patio-umbrella",name:"Patio Umbrella",cat:"furniture",w:150,h:180,vb:"0 0 120 150",svg:`${Le(60,36,144)}
    <path d="M10 58 Q60 18 110 58 L98 64 Q60 32 22 64 Z" fill="#ffb3c6" ${M()}/>
    <path d="M60 22 L108 56 L96 62 Z" fill="#e45d88"/>
    <path d="M28 40 Q44 30 60 36 Q76 28 96 42" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <rect x="56" y="58" width="8" height="78" rx="2" fill="#f3d2aa" ${M()}/>
    <rect x="60" y="62" width="3" height="70" fill="#d4a373"/>
    <rect x="40" y="128" width="40" height="8" rx="2" fill="#e7c49a" ${M(2)}/>
    ${de("M24 50 q16 -8 24 0")}`}),PM=Ee({kind:"veggie-patch",name:"Vegetable Patch",cat:"plants",w:150,h:80,vb:"0 0 150 80",svg:`${Le(75,62,76)}
    <rect x="8" y="28" width="134" height="44" rx="4" fill="#c99366" ${M()}/>
    <rect x="16" y="34" width="118" height="32" fill="#8d6e4c"/>
    <path d="M36 48 C36 36 48 34 48 46 C48 34 60 36 58 48 Z" fill="#74c69d" ${M(2)}/>
    <path d="M78 50 C78 38 90 36 90 48 C90 36 102 38 100 50 Z" fill="#52b788" ${M(2)}/>
    <path d="M112 52 L120 30 L128 52 Z" fill="#ff922b" ${M(2)}/>
    <path d="M118 32 Q124 22 130 28" fill="none" stroke="#2f7d52" stroke-width="2" stroke-linecap="round"/>
    ${de("M18 36 h24")}`}),RM=Ee({kind:"hammock",name:"Hammock",cat:"furniture",w:190,h:110,vb:"0 0 170 100",svg:`${Le(85,70,96)}
    <rect x="8" y="18" width="10" height="74" rx="2" fill="#d4a373" ${M()}/>
    <rect x="152" y="18" width="10" height="74" rx="2" fill="#c99366" ${M()}/>
    <path d="M18 28 Q85 78 152 28" fill="none" stroke="#5a3d5c" stroke-width="2"/>
    <path d="M18 36 Q85 88 152 36 L152 48 Q85 96 18 48 Z" fill="#8ecae6" ${M()}/>
    <path d="M120 40 Q140 62 150 44 L150 54 Q136 74 112 52 Z" fill="#5fb0d8"/>
    ${de("M36 46 q24 10 30 4")}
    ${ut("M40 58 q30 16 50 4")}`}),CM=Ee({kind:"garden-gnome",name:"Garden Gnome",cat:"decor",w:64,h:100,vb:"0 0 70 110",svg:`${Le(35,22,104)}
    <path d="M18 78 H52 L48 100 H22 Z" fill="#3d7ec4" ${M()}/>
    <path d="M40 80 H50 L48 98 H42 Z" fill="#2c5f96"/>
    <circle cx="35" cy="62" r="16" fill="#f6d2b5" ${M()}/>
    <path d="M20 66 Q35 78 50 66 Q46 74 35 76 Q24 74 20 66 Z" fill="#fff"/>
    <circle cx="29" cy="60" r="2" fill="${dt}"/><circle cx="41" cy="60" r="2" fill="${dt}"/>
    <path d="M16 52 L35 18 L54 52 Z" fill="#e45d88" ${M()}/>
    <path d="M35 22 L52 50 H42 Z" fill="#c93b68"/>
    <ellipse cx="35" cy="52" rx="16" ry="4" fill="#ff8fab" ${M(2)}/>
    ${de("M22 40 l8 -8")}`}),Cr=[sM,oM,iM,rM,aM,lM,cM,dM,pM,hM,uM,gM,mM,yM,wM,bM,vM,kM,_M,$M,xM,MM,LM,EM,SM,TM,AM,PM,RM,CM];function IM(e,t){for(const n of Cr)t[n.kind]||(e.push(n),t[n.kind]=n)}function Oc(e,t,n){return`<g>
    <ellipse cx="${e-22*n}" cy="${t}" rx="${26*n}" ry="${14*n}" fill="#fff"/>
    <ellipse cx="${e+18*n}" cy="${t-2*n}" rx="${30*n}" ry="${16*n}" fill="#fff"/>
    <ellipse cx="${e}" cy="${t+4*n}" rx="${34*n}" ry="${13*n}" fill="#fff"/>
  </g>`}function BM(e,t,n,s,o){const r=l=>`<rect x="${e-2}" y="${l}" width="${t-e+12+4}" height="8" rx="3" fill="#fff" ${M(2.2)}/><rect x="${(t-40).toFixed(1)}" y="${l+1}" width="30" height="6" rx="2" fill="#d5ead8"/>`;let a=r(n+26)+r(s-28);for(let l=e;l<=t;l+=o)a+=`<path d="M${l} ${n+12} L${l+12/2} ${n} L${l+12} ${n+12} V${s} H${l} Z" fill="#f7fff8" ${M(2.2)}/>`,a+=`<path d="M${(l+12*.58).toFixed(1)} ${n+10} H${l+12-1} V${s-4} H${(l+12*.58).toFixed(1)} Z" fill="#d5ead8"/>`,a+=`<path d="M${l+2} ${n+18} v22" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".75" fill="none"/>`;return a}function OM(e,t){const s=150+46*t,o=372-s;return`<g id="yardTree">
    <rect x="${e-14*t}" y="${s}" width="${28*t}" height="${o}" rx="${6*t}" fill="#e7b98a" ${M()}/>
    <rect x="${e+4*t}" y="${s+8*t}" width="${8*t}" height="${o-16*t}" fill="#c99366"/>
    ${ut(`M${e-4*t} ${s+28*t} v${36*t}`)}
    ${de(`M${e-8*t} ${s+16*t} v${22*t}`)}
    <ellipse cx="${e+8*t}" cy="${150+18*t}" rx="${78*t}" ry="${46*t}" fill="#2f7d52"/>
    <ellipse cx="${e-48*t}" cy="${150+10*t}" rx="${36*t}" ry="${30*t}" fill="#245e3e"/>
    <ellipse cx="${e-34*t}" cy="${150+16*t}" rx="${42*t}" ry="${34*t}" fill="#95d5b2" ${M(2.2)}/>
    <ellipse cx="${e}" cy="150" rx="${68*t}" ry="${50*t}" fill="#74c69d" ${M()}/>
    <ellipse cx="${e+40*t}" cy="${150+8*t}" rx="${40*t}" ry="${36*t}" fill="#3d9a68" ${M(2.2)}/>
    <ellipse cx="${e-8*t}" cy="${150-6*t}" rx="${28*t}" ry="${20*t}" fill="#b7e4c7" opacity=".95"/>
    ${ut(`M${e-20*t} ${150+8*t} q${8*t} ${6*t} 0 ${12*t} M${e+10*t} ${150-4*t} q${8*t} ${6*t} 2 ${12*t} M${e+28*t} ${150+12*t} q${6*t} ${5*t} 0 ${10*t}`)}
    ${de(`M${e-36*t} ${150-18*t} q${16*t} -8 ${28*t} 2`)}
  </g>`}function DM(){return`<svg class="yardWorld" viewBox="0 0 2400 600" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ydsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#6eb6e8"/>
        <stop offset=".48" stop-color="#c5e6fb"/>
        <stop offset="1" stop-color="#fff3df"/>
      </linearGradient>
      ${sp("ydsun","#ffe566",".55")}
    </defs>
    <rect width="2400" height="430" fill="url(#ydsky)"/>
    <circle id="ydSunGlow" cx="1180" cy="68" r="62" fill="url(#ydsun)"/>
    <circle id="ydSun" cx="1180" cy="68" r="30" fill="#ffe566"/>
    <circle cx="1170" cy="58" r="8" fill="#fff" opacity=".8"/>
    ${Oc(980,96,1.05)}${Oc(1320,78,.85)}${Oc(1500,120,.7)}
    <rect y="360" width="2400" height="240" fill="#c6ef9a"/>
    <rect y="360" width="2400" height="28" fill="#e7f8c8"/>
    <rect y="520" width="2400" height="80" fill="#9ed67a"/>
    <path d="M1040 470 q30 -12 16 -6 M1200 510 q28 -12 14 -4 M1360 548 q24 -10 12 -4" fill="none" stroke="#3d9a68" stroke-width="1.2" stroke-linecap="round" opacity=".22"/>
    ${BM(846,2118,258,372,24)}
    ${OM(1184,.8)}
    <path d="M840 120 H1076 L1054 152 H862 Z" fill="#ffb3c6" ${M()}/>
    <path d="M960 126 H1064 L1046 148 H976 Z" fill="#e45d88"/>
    ${de("M876 132 h56")}
    <rect x="864" y="150" width="196" height="222" rx="4" fill="#fff6ea" ${M()}/>
    <rect x="1044" y="156" width="12" height="210" fill="#f0dcc4"/>
    ${ut("M880 174 H1000 M880 202 H1000 M880 230 H990 M880 294 H1000 M880 334 H980")}
    <rect x="884" y="180" width="44" height="36" rx="4" fill="#c9ecff" ${M(2.2)}/>
    <rect x="912" y="184" width="12" height="28" fill="#8ecae6"/>
    <path d="M906 180 V216 M884 198 H928" fill="none" ${M(2.2)}/>
    ${de("M890 188 h12")}
  </svg>`}function zM(e,t,n,s,o){const i=(600-t)/600*100,r=(n/2400*100).toFixed(3),a=(s/600*100).toFixed(3);return o==="right"?`right:${((2400-(e+n/2))/2400*100).toFixed(3)}%;bottom:${i.toFixed(3)}%;width:${r}%;height:${a}%`:`left:${((e-n/2)/2400*100).toFixed(3)}%;bottom:${i.toFixed(3)}%;width:${r}%;height:${a}%`}function HM(){return`<svg class="doorArt" viewBox="0 0 100 230">
    <rect x="4" y="2" width="92" height="226" rx="3" fill="#f3d2aa" ${M()}/>
    <rect x="76" y="6" width="16" height="218" fill="#d4a373"/>
    <rect x="14" y="12" width="72" height="206" rx="2" fill="#f6e9ff" ${M(2.2)}/>
    <rect x="70" y="16" width="12" height="198" fill="#d4b4e6"/>
    <rect x="24" y="22" width="52" height="42" rx="3" fill="#c9ecff" ${M(2.2)}/>
    <rect x="60" y="26" width="12" height="34" fill="#8ecae6"/>
    <path d="M50 22 V64 M24 43 H76" fill="none" ${M(2.2)}/>
    ${de("M28 28 h18")}
    <rect x="24" y="76" width="52" height="56" rx="3" fill="#f7ecff" ${M(2.2)}/>
    <rect x="62" y="80" width="10" height="48" fill="#e0c8f0"/>
    ${de("M28 84 v22")}
    <rect x="24" y="144" width="52" height="56" rx="3" fill="#f7ecff" ${M(2.2)}/>
    <rect x="62" y="148" width="10" height="48" fill="#e0c8f0"/>
    <circle cx="64" cy="126" r="4.2" fill="#ffd166" ${M(2.2)}/>
    <rect x="10" y="214" width="80" height="10" rx="2" fill="#e7c49a" ${M(2.2)}/>
  </svg>`}function WM(e){const t=e==="living"?tm:nm,n=e==="living"?"backyard":"living",s=e==="living"?"Backyard":"Back inside",o=e==="yard"?"right":"left";return`<button type="button" class="yardDoor" data-yard-go="${n}" aria-label="${s}" style="${zM(t.x,t.y,t.w,t.h,o)}">${HM()}<span class="yardHintLabel"><span>${s}</span></span></button>`}function ip(e,t){const n=e.replace(/[&<>]/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[s]);return`<figure class="ysCard"><div class="ysArt">${t}</div><figcaption>${n}</figcaption></figure>`}function VM(){return`<div class="yardSheet" data-yard-sheet="1"><h1>Backyard pieces</h1><div class="ysGrid">${Cr.map(t=>ip(t.name,Ft(t))).join("")}</div></div>`}function UM(e,t){return ip(e,`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${t}</svg>`)}function QM(){const e=(a,l)=>Le(a,l,96.4),t=`
    ${e(50,40)}
    <path d="M18 58 V30 Q18 18 32 18 H68 Q82 18 82 30 V58 Z" fill="#ffb7cc" ${M()}/>
    <path d="M56 24 H76 Q80 24 80 32 V52 H56 Z" fill="#e888a8"/>
    <circle cx="34" cy="38" r="3.4" fill="#ff8fab" ${M(2)}/><circle cx="33" cy="37" r="1.1" fill="#fff"/>
    <circle cx="50" cy="36" r="3.4" fill="#ff8fab" ${M(2)}/><circle cx="49" cy="35" r="1.1" fill="#fff"/>
    <circle cx="66" cy="38" r="3.4" fill="#e45d88" ${M(2)}/><circle cx="65" cy="37" r="1.1" fill="#fff"/>
    <rect x="4" y="44" width="20" height="38" rx="10" fill="#ff7096" ${M()}/>
    <ellipse cx="14" cy="44" rx="12" ry="9" fill="#ff9ab6" ${M()}/>
    <ellipse cx="9" cy="41" rx="4" ry="2.4" fill="#fff" opacity=".7"/>
    <rect x="76" y="44" width="20" height="38" rx="10" fill="#e04878" ${M()}/>
    <ellipse cx="86" cy="44" rx="12" ry="9" fill="#e45d88" ${M()}/>
    <rect x="20" y="64" width="60" height="16" rx="6" fill="#ff8fab" ${M()}/>
    <rect x="22" y="56" width="28" height="22" rx="7" fill="#ffe0ea" ${M(2.4)}/>
    <rect x="50" y="56" width="28" height="22" rx="7" fill="#ffc2d4" ${M(2.4)}/>
    <rect x="66" y="58" width="10" height="18" rx="4" fill="#e888a8"/>
    <path d="M26 60 h20 M54 60 h16 M26 74 h20 M54 74 h16" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    <path d="M50 58 v18" fill="none" stroke="#e45d88" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="26" y="46" width="20" height="16" rx="5" fill="#fff" ${M(2.2)}/>
    <path d="M33 52 c-2.2 -3.2 -6.4 -.4 -3.4 2.6 c1 1.2 3.4 2.6 3.4 2.6 c0 0 2.4 -1.4 3.4 -2.6 c3 -3 -1.2 -5.8 -3.4 -2.6 z" fill="#ff8fab"/>
    <path d="M41 56 c-1.4 -2 -4.2 0 -2.2 1.8 c.7 .8 2.2 1.6 2.2 1.6 c0 0 1.5 -.8 2.2 -1.6 c2 -1.8 -.8 -3.8 -2.2 -1.8 z" fill="#7eb4dc"/>
    <rect x="16" y="84" width="7" height="10" rx="2" fill="${dt}"/>
    <rect x="77" y="84" width="7" height="10" rx="2" fill="${dt}"/>`,n=`
    <defs>${sp("a2lamp-glow","#ffd56a",".95")}</defs>
    ${e(50,22)}
    <path d="M34 8 L42 8 L37 40 L24 40 Z" fill="#fff6d4"/>
    <path d="M42 8 L50 8 L50 40 L37 40 Z" fill="#ffe08a"/>
    <path d="M50 8 L58 8 L63 40 L50 40 Z" fill="#f0c45c"/>
    <path d="M58 8 L66 8 L76 40 L63 40 Z" fill="#e0a83a"/>
    <path d="M24 40 L34 8 H66 L76 40 Z" fill="none" ${M()}/>
    <path d="M42 8 L37 40 M50 8 V40 M58 8 L63 40" fill="none" stroke="${dt}" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="50" cy="36" rx="20" ry="10" fill="url(#a2lamp-glow)"/>
    <rect x="46" y="40" width="8" height="42" rx="3" fill="#e4ccf2" ${M()}/>
    <rect x="50" y="44" width="4" height="34" rx="2" fill="#c49ad4"/>
    <ellipse cx="50" cy="88" rx="20" ry="6" fill="#d4b4e6" ${M()}/>
    <ellipse cx="60" cy="90" rx="8" ry="3" fill="#b888c8"/>
    <ellipse cx="42" cy="86" rx="6" ry="2" fill="#fff" opacity=".55"/>`,s=`
    ${e(50,30)}
    <ellipse cx="30" cy="40" rx="14" ry="22" fill="#b7ebc8" ${M()} transform="rotate(-30 30 40)"/>
    <path d="M34 28 C30 40 32 52 44 58" fill="#52b078"/>
    <ellipse cx="72" cy="42" rx="13" ry="20" fill="#3d9a68" ${M()} transform="rotate(26 72 42)"/>
    <path d="M50 66 C40 44 42 18 50 6 C58 18 60 44 50 66 Z" fill="#d8f6e4" ${M()}/>
    <path d="M54 18 C60 32 58 48 50 58 C56 44 58 28 54 18 Z" fill="#52b078"/>
    <path d="M50 14 V52" fill="none" stroke="#2f7a52" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
    <path d="M40 60 C34 50 24 48 22 38 C32 44 38 54 42 64 Z" fill="#74c69d" ${M(2.2)}/>
    <path d="M28 64 H74 L68 94 H34 Z" fill="#e8845a" ${M()}/>
    <path d="M58 66 H72 L68 92 H60 Z" fill="#c45c38"/>
    <rect x="22" y="58" width="58" height="10" rx="4" fill="#f0a078" ${M()}/>
    <rect x="56" y="60" width="20" height="6" rx="3" fill="#d47848"/>
    <ellipse cx="50" cy="65" rx="20" ry="3" fill="#a86a42" opacity=".4"/>
    <path d="M28 62 h14" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".65"/>`,o=Object.fromEntries(Cr.map(a=>[a.kind,a])),i=(a,l,c)=>UM(a,l)+ip(o[c].name,Ft(o[c]));return`<div class="yardSheet yardCompare" data-yard-compare="1"><h1>House style and the yard</h1><p class="ysNote">Sofa, lamp, and plant are the approved refresh. Swing, cart, and birdbath use the same light.</p><div class="ysPair">${i("Sofa",t,"yard-swing")+i("Lamp",n,"lemonade-cart")+i("Plant",s,"birdbath")}</div></div>`}const Di="#5a3d5c",ee=`stroke="${Di}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`,Ea='<ellipse cx="50" cy="97" rx="36" ry="3" fill="#000" opacity=".12"/>',om=[{kind:"soaking-tub",name:"Soaking Tub",cat:"furniture",w:250,h:200,vb:"0 0 120 96",svg:`<ellipse cx="60" cy="92" rx="48" ry="3.2" fill="#000" opacity=".12"/><rect x="18" y="78" width="10" height="12" rx="3" fill="#c9a0dc" ${ee}/><rect x="92" y="78" width="10" height="12" rx="3" fill="#c9a0dc" ${ee}/><path d="M14 58 Q8 58 10 46 L22 28 H98 L110 46 Q112 58 106 58 Z" fill="#fff" ${ee}/><ellipse cx="60" cy="30" rx="44" ry="14" fill="#fff" ${ee}/><ellipse cx="60" cy="32" rx="34" ry="9" fill="#d7f3ff"/><path d="M28 34 Q60 42 92 34" fill="none" stroke="#b9e6f8" stroke-width="4"/><rect x="96" y="8" width="8" height="22" rx="4" fill="#f7d27a" ${ee}/><path d="M100 28 Q112 34 104 44" fill="none" ${ee}/><circle cx="104" cy="46" r="3.2" fill="#a8d4ea" ${ee}/><ellipse cx="46" cy="30" rx="8" ry="3" fill="#fff" opacity=".7"/>`},{kind:"bath-toilet",name:"Toilet",cat:"furniture",w:120,h:160,vb:"0 0 100 134",svg:`<ellipse cx="50" cy="128" rx="34" ry="4" fill="#000" opacity=".12"/><rect x="28" y="8" width="44" height="36" rx="8" fill="#fff" ${ee}/><rect x="34" y="16" width="32" height="16" rx="4" fill="#e7f6ff"/><rect x="46" y="42" width="8" height="10" fill="#f4f7fb" ${ee}/><ellipse cx="50" cy="78" rx="36" ry="22" fill="#fff" ${ee}/><ellipse cx="50" cy="74" rx="24" ry="14" fill="#d7f3ff" ${ee}/><path d="M18 70 Q50 58 82 70" fill="#fff" ${ee}/><rect x="40" y="96" width="20" height="24" rx="4" fill="#f7f4ef" ${ee}/>`},{kind:"sink-vanity",name:"Sink Vanity",cat:"furniture",w:210,h:190,vb:"0 0 110 100",svg:`<ellipse cx="55" cy="96" rx="46" ry="3.2" fill="#000" opacity=".12"/><rect x="10" y="48" width="90" height="42" rx="8" fill="#f6e2c4" ${ee}/><path d="M55 48 V90" ${ee}/><circle cx="28" cy="70" r="3" fill="${Di}"/><circle cx="82" cy="70" r="3" fill="${Di}"/><rect x="16" y="90" width="8" height="6" rx="2" fill="${Di}"/><rect x="86" y="90" width="8" height="6" rx="2" fill="${Di}"/><ellipse cx="55" cy="44" rx="40" ry="12" fill="#fff" ${ee}/><ellipse cx="55" cy="44" rx="26" ry="7" fill="#d7f3ff"/><rect x="50" y="10" width="10" height="28" rx="4" fill="#f7d27a" ${ee}/><path d="M55 36 Q70 40 66 48" fill="none" ${ee}/><rect x="8" y="40" width="94" height="8" rx="3" fill="#f3d2b5" ${ee}/>`},{kind:"bath-mirror",name:"Bath Mirror",cat:"decor",w:120,h:160,wall:!0,vb:"0 0 90 120",svg:`<path d="M45 8 C70 8 82 28 82 58 C82 92 68 112 45 112 C22 112 8 92 8 58 C8 28 20 8 45 8 Z" fill="#f7d27a" ${ee}/><ellipse cx="45" cy="60" rx="26" ry="40" fill="#d7f4ff" ${ee}/><path d="M30 36 l8 -8 M28 52 l18 -16" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="38" y="2" width="14" height="8" rx="3" fill="#f28fa6" ${ee}/>`},{kind:"towel-bar",name:"Towel Bar",cat:"decor",w:170,h:116,wall:!0,vb:"0 0 150 102",svg:`<rect x="10" y="8" width="10" height="28" rx="4" fill="#f3d2b5" ${ee}/><rect x="130" y="8" width="10" height="28" rx="4" fill="#f3d2b5" ${ee}/><rect x="14" y="16" width="122" height="8" rx="4" fill="#c98d55" ${ee}/><path d="M26 24 H124 V70 Q75 100 26 70 Z" fill="#f7d7e4" ${ee}/><path d="M75 24 V88" stroke="#f28fa6" stroke-width="3"/><path d="M40 36 H110" stroke="#fff" stroke-width="3" opacity=".7"/>`},{kind:"bath-mat",name:"Bath Mat",cat:"decor",w:230,h:120,vb:"0 0 160 84",svg:`<ellipse cx="80" cy="78" rx="70" ry="5" fill="#000" opacity=".1"/><rect x="12" y="22" width="136" height="48" rx="18" fill="#f28fa6" ${ee}/><rect x="24" y="32" width="112" height="28" rx="12" fill="#f7d7e4"/><path d="M40 46 H120 M40 54 H120" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`},{kind:"rubber-ducky",name:"Rubber Ducky",cat:"decor",w:80,svg:`${Ea}<ellipse cx="48" cy="68" rx="30" ry="26" fill="#f7d27a" ${ee}/><circle cx="68" cy="40" r="18" fill="#ffe9a8" ${ee}/><path d="M82 38 H98 Q102 44 92 48 H82 Z" fill="#f28fa6" ${ee}/><ellipse cx="36" cy="74" rx="12" ry="8" fill="#f3c15a"/>`},{kind:"shower-curtain",name:"Shower Curtain",cat:"decor",w:150,h:260,holdable:!1,vb:"0 0 90 156",svg:`<rect x="8" y="8" width="74" height="8" rx="3" fill="#c98d55" ${ee}/><circle cx="22" cy="16" r="3" fill="#f7d27a" ${ee}/><circle cx="40" cy="16" r="3" fill="#f7d27a" ${ee}/><circle cx="58" cy="16" r="3" fill="#f7d27a" ${ee}/><circle cx="72" cy="16" r="3" fill="#f7d27a" ${ee}/><path d="M12 18 Q8 80 16 146 H40 Q30 80 36 18 Z" fill="#d7f4ff" ${ee}/><path d="M36 18 Q34 80 46 146 H74 Q84 80 78 18 Z" fill="#f7d7e4" ${ee}/><path d="M24 40 Q18 70 26 100 M58 40 Q66 70 58 110" fill="none" stroke="#fff" stroke-width="3" opacity=".65"/>`},{kind:"soap-dish",name:"Soap Dish",cat:"decor",w:90,svg:`${Ea}<ellipse cx="50" cy="78" rx="34" ry="12" fill="#fff" ${ee}/><ellipse cx="50" cy="74" rx="26" ry="7" fill="#e7f6ff"/><rect x="28" y="48" width="44" height="22" rx="8" fill="#f7d7e4" ${ee}/><path d="M36 56 H64" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`},{kind:"laundry-hamper",name:"Laundry Hamper",cat:"furniture",w:140,h:160,vb:"0 0 100 114",svg:`<ellipse cx="50" cy="108" rx="36" ry="4" fill="#000" opacity=".12"/><path d="M18 40 H82 L74 100 H26 Z" fill="#b9a0dc" ${ee}/><path d="M24 58 H76 M26 74 H74" stroke="#fff" stroke-width="3" opacity=".55"/><ellipse cx="50" cy="40" rx="34" ry="10" fill="#c9b6e8" ${ee}/><path d="M22 36 Q50 18 78 36" fill="#f7d7e4" ${ee}/><path d="M40 28 Q50 40 62 26" fill="none" stroke="#f28fa6" stroke-width="4" stroke-linecap="round"/>`},{kind:"bath-stool",name:"Bath Stool",cat:"furniture",w:110,svg:`${Ea}<ellipse cx="50" cy="58" rx="36" ry="12" fill="#f6e2c4" ${ee}/><ellipse cx="50" cy="54" rx="28" ry="7" fill="#fff6ea"/><path d="M22 64 L16 92 M78 64 L84 92 M36 66 L34 92 M64 66 L66 92" ${ee}/><path d="M18 90 H34 M66 90 H84" ${ee}/>`}],NM=[{kind:"floor-cushion",name:"Floor Cushion",cat:"decor",w:150,h:136,vb:"0 0 130 118",svg:`<ellipse cx="65" cy="112" rx="50" ry="4" fill="#000" opacity=".12"/><ellipse cx="65" cy="68" rx="52" ry="40" fill="#f28fa6" ${ee}/><ellipse cx="65" cy="58" rx="40" ry="24" fill="#f7d7e4"/><path d="M38 64 Q65 82 92 64" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>`},{kind:"story-pillow",name:"Story Pillow",cat:"decor",w:120,h:100,vb:"0 0 110 92",svg:`<ellipse cx="55" cy="86" rx="40" ry="4" fill="#000" opacity=".12"/><rect x="14" y="28" width="82" height="52" rx="18" fill="#a8d4ea" ${ee}/><path d="M55 40 l6 12 13 2 -10 8 2 13 -11 -7 -11 7 2 -13 -10 -8 13 -2 z" fill="#f7d27a" ${ee}/>`},{kind:"berry-basket",name:"Berry Basket",cat:"food",w:100,svg:`${Ea}<path d="M22 48 H78 L70 88 H30 Z" fill="#f3d2b5" ${ee}/><path d="M30 58 H70 M32 70 H68 M34 80 H66" ${ee}/><circle cx="40" cy="40" r="10" fill="#f28fa6" ${ee}/><circle cx="58" cy="36" r="10" fill="#c94b6a" ${ee}/><circle cx="70" cy="48" r="8" fill="#b9a0dc" ${ee}/><path d="M34 36 Q40 28 46 36" fill="none" stroke="#7dce8a" stroke-width="3"/>`},{kind:"ribbon-tray",name:"Ribbon Tray",cat:"decor",w:140,h:90,vb:"0 0 140 90",svg:`<ellipse cx="70" cy="84" rx="52" ry="4" fill="#000" opacity=".12"/><rect x="16" y="40" width="108" height="36" rx="12" fill="#fff" ${ee}/><rect x="22" y="46" width="96" height="22" rx="8" fill="#f7d7e4"/><rect x="36" y="28" width="16" height="22" rx="5" fill="#a8d4ea" ${ee}/><rect x="58" y="22" width="14" height="28" rx="5" fill="#f7d27a" ${ee}/><path d="M96 24 Q110 16 112 32 Q100 28 104 40 Q92 34 96 24 Z" fill="#f28fa6" ${ee}/>`}],Oe="#5a3d5c",A=`stroke="${Oe}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`,Io=(e,t,n)=>`<circle cx="${e}" cy="${n}" r="3" fill="${Oe}"/><circle cx="${t}" cy="${n}" r="3" fill="${Oe}"/><circle cx="${e+1}" cy="${n-1}" r="1" fill="#fff"/><circle cx="${t+1}" cy="${n-1}" r="1" fill="#fff"/>`,ia=(e,t,n)=>`<ellipse cx="${e}" cy="${n}" rx="4" ry="2.5" fill="#ff9bb5" opacity=".7"/><ellipse cx="${t}" cy="${n}" rx="4" ry="2.5" fill="#ff9bb5" opacity=".7"/>`,Be='<ellipse cx="50" cy="97" rx="38" ry="3" fill="#000" opacity=".12"/>',Tn=[{kind:"sofa",name:"Sofa",cat:"furniture",w:260,svg:`${Be}<rect x="6" y="40" width="88" height="40" rx="16" fill="#ff8fab" ${A}/><rect x="16" y="28" width="68" height="30" rx="12" fill="#ffb3c6" ${A}/><rect x="2" y="48" width="18" height="38" rx="9" fill="#ff7096" ${A}/><rect x="80" y="48" width="18" height="38" rx="9" fill="#ff7096" ${A}/><rect x="20" y="60" width="60" height="18" rx="8" fill="#ffc2d1" ${A}/><rect x="14" y="86" width="6" height="10" rx="2" fill="${Oe}"/><rect x="80" y="86" width="6" height="10" rx="2" fill="${Oe}"/>`},{kind:"armchair",name:"Armchair",cat:"furniture",w:150,svg:`${Be}<rect x="18" y="20" width="64" height="50" rx="20" fill="#8ecae6" ${A}/><rect x="6" y="46" width="22" height="40" rx="10" fill="#5fb0d8" ${A}/><rect x="72" y="46" width="22" height="40" rx="10" fill="#5fb0d8" ${A}/><rect x="24" y="58" width="52" height="24" rx="10" fill="#b8e0f2" ${A}/><rect x="20" y="86" width="6" height="10" rx="2" fill="${Oe}"/><rect x="74" y="86" width="6" height="10" rx="2" fill="${Oe}"/>`},{kind:"bed",name:"Bed",cat:"furniture",w:300,svg:`${Be}<rect x="4" y="22" width="18" height="72" rx="8" fill="#c99366" ${A}/><rect x="80" y="44" width="16" height="50" rx="7" fill="#c99366" ${A}/><rect x="14" y="54" width="76" height="30" rx="10" fill="#fff" ${A}/><rect x="40" y="50" width="54" height="36" rx="12" fill="#a78bfa" ${A}/><circle cx="56" cy="64" r="3" fill="#fff"/><circle cx="72" cy="72" r="3" fill="#fff"/><circle cx="84" cy="60" r="3" fill="#fff"/><rect x="18" y="42" width="24" height="16" rx="8" fill="#fde2e4" ${A}/>`},{kind:"table",name:"Table",cat:"furniture",w:200,svg:`${Be}<rect x="4" y="30" width="92" height="14" rx="7" fill="#f4a261" ${A}/><rect x="14" y="42" width="10" height="54" rx="5" fill="#e07a3f" ${A}/><rect x="76" y="42" width="10" height="54" rx="5" fill="#e07a3f" ${A}/><path d="M8 40 h84" stroke="#fff" stroke-width="2" opacity=".5"/>`},{kind:"chair",name:"Chair",cat:"furniture",w:100,svg:`${Be}<rect x="22" y="6" width="56" height="50" rx="14" fill="#90e0a8" ${A}/><rect x="16" y="52" width="68" height="14" rx="7" fill="#5cc985" ${A}/><rect x="22" y="64" width="9" height="32" rx="4" fill="#5cc985" ${A}/><rect x="69" y="64" width="9" height="32" rx="4" fill="#5cc985" ${A}/><circle cx="50" cy="30" r="8" fill="#fff" opacity=".6"/>`},{kind:"lamp",name:"Lamp",cat:"furniture",w:90,svg:`${Be}<path d="M24 40 L34 6 H66 L76 40 Z" fill="#ffd166" ${A}/><rect x="46" y="40" width="8" height="48" rx="4" fill="#c9a0dc" ${A}/><ellipse cx="50" cy="92" rx="22" ry="6" fill="#b388d6" ${A}/><circle cx="44" cy="20" r="3" fill="#fff" opacity=".8"/>`},{kind:"fridge",name:"Fridge",cat:"furniture",w:150,svg:`${Be}<rect x="16" y="4" width="68" height="90" rx="14" fill="#bde0fe" ${A}/><path d="M16 38 H84" ${A}/><rect x="70" y="14" width="5" height="16" rx="2" fill="${Oe}"/><rect x="70" y="46" width="5" height="22" rx="2" fill="${Oe}"/><circle cx="32" cy="22" r="5" fill="#ff8fab" ${A}/><rect x="28" y="54" width="12" height="12" rx="3" fill="#ffd166" ${A}/>`},{kind:"stove",name:"Stove",cat:"furniture",w:170,svg:`${Be}<rect x="8" y="26" width="84" height="68" rx="12" fill="#ffadad" ${A}/><rect x="8" y="18" width="84" height="14" rx="6" fill="#ffd6a5" ${A}/><rect x="20" y="46" width="60" height="36" rx="8" fill="#5a3d5c" opacity=".85"/><rect x="26" y="52" width="48" height="8" rx="4" fill="#fff" opacity=".25"/><circle cx="22" cy="38" r="3" fill="${Oe}"/><circle cx="36" cy="38" r="3" fill="${Oe}"/><circle cx="78" cy="38" r="3" fill="${Oe}"/>`},{kind:"bookshelf",name:"Shelf",cat:"furniture",w:170,svg:`${Be}<rect x="10" y="4" width="80" height="90" rx="10" fill="#d4a373" ${A}/><path d="M10 34 H90 M10 64 H90" ${A}/><rect x="18" y="12" width="8" height="22" rx="2" fill="#ff8fab" ${A}/><rect x="28" y="16" width="8" height="18" rx="2" fill="#8ecae6" ${A}/><rect x="38" y="12" width="8" height="22" rx="2" fill="#ffd166" ${A}/><rect x="60" y="42" width="8" height="22" rx="2" fill="#90e0a8" ${A}/><rect x="70" y="46" width="8" height="18" rx="2" fill="#c9a0dc" ${A}/><circle cx="34" cy="80" r="8" fill="#ffadad" ${A}/>`},{kind:"tub",name:"Bathtub",cat:"furniture",w:240,svg:`${Be}<circle cx="30" cy="40" r="7" fill="#bde0fe" ${A}/><circle cx="44" cy="34" r="9" fill="#e0f2ff" ${A}/><circle cx="60" cy="40" r="7" fill="#bde0fe" ${A}/><path d="M4 48 H96 V62 Q96 90 70 90 H30 Q4 90 4 62 Z" fill="#fff" ${A}/><rect x="2" y="44" width="96" height="10" rx="5" fill="#ffc8dd" ${A}/><rect x="22" y="88" width="8" height="8" rx="2" fill="${Oe}"/><rect x="70" y="88" width="8" height="8" rx="2" fill="${Oe}"/>`},{kind:"rug",name:"Rug",cat:"decor",w:320,svg:`<ellipse cx="50" cy="82" rx="48" ry="14" fill="#ffc8dd" ${A}/><ellipse cx="50" cy="82" rx="34" ry="9" fill="#bde0fe" ${A}/><ellipse cx="50" cy="82" rx="18" ry="4.5" fill="#fff" ${A}/>`},{kind:"picture",name:"Picture",cat:"decor",w:130,wall:!0,svg:`<rect x="10" y="20" width="80" height="64" rx="8" fill="#ffd166" ${A}/><rect x="18" y="28" width="64" height="48" rx="4" fill="#bde0fe"/><circle cx="66" cy="40" r="7" fill="#fff3b0"/><path d="M18 76 L38 50 L52 64 L62 54 L82 76 Z" fill="#90e0a8" ${A}/>`},{kind:"window",name:"Window",cat:"decor",w:180,wall:!0,svg:`<rect class="winGlass" x="12" y="8" width="76" height="76" rx="38" fill="#a2d2ff" ${A}/><g class="winDay"><circle cx="34" cy="32" r="8" fill="#fff" opacity=".7"/></g><g class="winNight"><circle cx="62" cy="28" r="7" fill="#fff6d8"/><circle cx="28" cy="24" r="1.4" fill="#fff"/><circle cx="44" cy="20" r="1.1" fill="#fff"/><circle cx="70" cy="42" r="1.2" fill="#fff"/><circle cx="36" cy="46" r="1" fill="#fff"/></g><path d="M50 8 V84 M12 50 H88" ${A}/><path d="M4 8 Q20 40 10 90 M96 8 Q80 40 90 90" stroke="#ff8fab" stroke-width="9" fill="none" stroke-linecap="round"/>`},{kind:"clock",name:"Clock",cat:"decor",w:90,wall:!0,svg:`<circle cx="50" cy="50" r="38" fill="#fff" ${A}/><circle cx="50" cy="50" r="30" fill="#fff3b0"/><path d="M50 50 V28 M50 50 L64 58" ${A}/><circle cx="50" cy="50" r="3" fill="${Oe}"/>${ia(30,70,66)}`},{kind:"stars",name:"Stars",cat:"decor",w:140,wall:!0,svg:`<path d="M30 20 l5 10 11 2 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -2z" fill="#ffd166" ${A}/><path d="M70 40 l4 8 9 1 -6 6 1 9 -8 -4 -8 4 1 -9 -6 -6 9 -1z" fill="#ffadad" ${A}/><path d="M40 66 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#a2d2ff" ${A}/>`},{kind:"balloon",name:"Balloons",cat:"decor",w:110,svg:`<path d="M38 52 Q44 74 50 96 M64 46 Q58 72 50 96" stroke="${Oe}" stroke-width="2" fill="none"/><ellipse cx="36" cy="32" rx="18" ry="22" fill="#ff8fab" ${A}/><ellipse cx="66" cy="28" rx="18" ry="22" fill="#a2d2ff" ${A}/><ellipse cx="30" cy="24" rx="4" ry="7" fill="#fff" opacity=".6"/>`},{kind:"teddy",name:"Teddy",cat:"decor",w:100,svg:`${Be}<circle cx="26" cy="22" r="10" fill="#d4a373" ${A}/><circle cx="74" cy="22" r="10" fill="#d4a373" ${A}/><ellipse cx="50" cy="72" rx="28" ry="24" fill="#d4a373" ${A}/><circle cx="50" cy="38" r="26" fill="#e6b88a" ${A}/>${Io(40,60,36)}<ellipse cx="50" cy="48" rx="8" ry="6" fill="#fff3e0"/><circle cx="50" cy="46" r="2.5" fill="${Oe}"/>${ia(32,68,46)}`},{kind:"ball",name:"Ball",cat:"decor",w:70,svg:`${Be}<circle cx="50" cy="58" r="36" fill="#ffd166" ${A}/><path d="M18 46 Q50 66 82 46 M26 82 Q50 60 74 82" stroke="#ff7096" stroke-width="7" fill="none"/>`},{kind:"tv",name:"TV",cat:"decor",w:170,svg:`${Be}<rect x="6" y="14" width="88" height="62" rx="14" fill="#c9a0dc" ${A}/><rect x="16" y="22" width="68" height="46" rx="8" fill="#a2d2ff"/><path d="M30 6 L44 14 M70 6 L56 14" ${A}/><rect x="36" y="78" width="28" height="16" rx="4" fill="#b388d6" ${A}/>${Io(42,58,42)}<path d="M44 52 q6 5 12 0" ${A} fill="none"/>`},{kind:"plant",name:"Plant",cat:"plants",w:110,svg:`${Be}<ellipse cx="34" cy="38" rx="12" ry="26" fill="#74c69d" ${A} transform="rotate(-25 34 38)"/><ellipse cx="66" cy="38" rx="12" ry="26" fill="#52b788" ${A} transform="rotate(25 66 38)"/><ellipse cx="50" cy="30" rx="12" ry="28" fill="#95d5b2" ${A}/><path d="M24 62 H76 L70 94 H30 Z" fill="#ff9f68" ${A}/><rect x="20" y="58" width="60" height="10" rx="5" fill="#ffb385" ${A}/>`},{kind:"cactus",name:"Cactus",cat:"plants",w:80,svg:`${Be}<rect x="36" y="12" width="28" height="64" rx="14" fill="#80ed99" ${A}/><path d="M36 50 H24 a8 8 0 0 1 -8 -8 V34" fill="none" stroke="${Oe}" stroke-width="3.5"/><rect x="12" y="26" width="12" height="22" rx="6" fill="#80ed99" ${A}/><circle cx="50" cy="12" r="6" fill="#ff8fab" ${A}/>${Io(44,56,40)}<path d="M28 74 H72 L66 96 H34 Z" fill="#c9a0dc" ${A}/>`},{kind:"flowers",name:"Flowers",cat:"plants",w:90,svg:`${Be}<path d="M50 70 V30 M50 60 Q30 50 30 30 M50 60 Q70 50 70 30" stroke="#52b788" stroke-width="4" fill="none"/><circle cx="50" cy="26" r="10" fill="#ff8fab" ${A}/><circle cx="30" cy="28" r="9" fill="#ffd166" ${A}/><circle cx="70" cy="28" r="9" fill="#a2d2ff" ${A}/><circle cx="50" cy="26" r="3" fill="#fff"/><path d="M32 66 H68 L62 96 H38 Z" fill="#a2d2ff" ${A}/>`},{kind:"tree",name:"Mini Tree",cat:"plants",w:140,svg:`${Be}<rect x="44" y="54" width="12" height="30" rx="4" fill="#b07d54" ${A}/><circle cx="50" cy="36" r="30" fill="#52b788" ${A}/><circle cx="38" cy="30" r="5" fill="#ff8fab"/><circle cx="62" cy="40" r="5" fill="#ff8fab"/><circle cx="52" cy="22" r="5" fill="#ff8fab"/><path d="M28 80 H72 L66 96 H34 Z" fill="#ffd166" ${A}/>`},{kind:"cake",name:"Cake",cat:"food",w:100,svg:`<rect x="16" y="50" width="68" height="40" rx="10" fill="#ffc8dd" ${A}/><path d="M16 58 q8 10 17 0 q8 10 17 0 q8 10 17 0 q8 10 17 0" fill="#fff" ${A}/><rect x="46" y="28" width="8" height="22" rx="3" fill="#a2d2ff" ${A}/><path d="M50 14 q6 8 0 12 q-6 -4 0 -12" fill="#ffd166" ${A}/><ellipse cx="50" cy="92" rx="40" ry="5" fill="#fff" ${A}/>`},{kind:"apple",name:"Apple",cat:"food",w:60,svg:`<path d="M50 30 C20 18 8 50 22 74 C32 92 44 90 50 86 C56 90 68 92 78 74 C92 50 80 18 50 30 Z" fill="#ff6b6b" ${A}/><path d="M50 30 Q52 16 58 10" ${A} fill="none"/><ellipse cx="64" cy="18" rx="9" ry="5" fill="#80ed99" ${A} transform="rotate(-20 64 18)"/><ellipse cx="34" cy="46" rx="5" ry="9" fill="#fff" opacity=".5"/>`},{kind:"donut",name:"Donut",cat:"food",w:70,svg:`<circle cx="50" cy="58" r="36" fill="#e9c46a" ${A}/><path d="M18 52 Q20 26 50 24 Q80 26 82 52 Q76 62 66 56 Q56 66 46 58 Q34 66 24 58 Z" fill="#ff8fab" ${A}/><circle cx="50" cy="52" r="10" fill="#fff" ${A}/><rect x="30" y="36" width="6" height="3" rx="1.5" fill="#a2d2ff" transform="rotate(30 33 37)"/><rect x="64" y="38" width="6" height="3" rx="1.5" fill="#ffd166"/><rect x="56" y="30" width="6" height="3" rx="1.5" fill="#80ed99" transform="rotate(-30 59 31)"/>`},{kind:"pizza",name:"Pizza",cat:"food",w:80,svg:`<path d="M10 20 Q50 6 90 20 L50 94 Z" fill="#ffd166" ${A}/><path d="M10 20 Q50 6 90 20 L86 28 Q50 16 14 28 Z" fill="#e9a96a" ${A}/><circle cx="42" cy="38" r="7" fill="#ff6b6b" ${A}/><circle cx="62" cy="44" r="6" fill="#ff6b6b" ${A}/><circle cx="50" cy="62" r="6" fill="#ff6b6b" ${A}/>`},{kind:"juice",name:"Juice",cat:"food",w:55,svg:`<path d="M24 26 H76 L70 92 H30 Z" fill="#fff" ${A}/><path d="M27 44 H73 L70 92 H30 Z" fill="#ffb347"/><path d="M24 26 H76 L70 92 H30 Z" fill="none" ${A}/><path d="M58 30 L66 4" stroke="#ff8fab" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="60" r="4" fill="#fff" opacity=".6"/>`},{kind:"cat",name:"Toy cat",cat:"pets",w:110,svg:`${Be}<path d="M78 80 Q98 70 90 50" stroke="#ffb347" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="54" cy="76" rx="30" ry="20" fill="#ffb347" ${A}/><path d="M22 30 L26 8 L40 22 M78 30 L74 8 L60 22" fill="#ffb347" ${A}/><circle cx="50" cy="42" r="28" fill="#ffc46b" ${A}/>${Io(40,60,40)}<path d="M46 50 q4 4 8 0" ${A} fill="none"/>${ia(32,68,50)}`},{kind:"dog",name:"Puppy",cat:"pets",w:120,svg:`${Be}<ellipse cx="56" cy="76" rx="30" ry="20" fill="#f5ebe0" ${A}/><circle cx="50" cy="42" r="28" fill="#fff" ${A}/><ellipse cx="22" cy="44" rx="10" ry="18" fill="#b07d54" ${A}/><ellipse cx="78" cy="44" rx="10" ry="18" fill="#b07d54" ${A}/><circle cx="60" cy="34" r="8" fill="#e6b88a" opacity=".7"/>${Io(40,60,40)}<ellipse cx="50" cy="52" rx="5" ry="4" fill="${Oe}"/><path d="M50 56 v6" ${A}/>`},{kind:"bunny",name:"Bunny",cat:"pets",w:90,svg:`${Be}<ellipse cx="36" cy="22" rx="8" ry="20" fill="#fff" ${A}/><ellipse cx="64" cy="22" rx="8" ry="20" fill="#fff" ${A}/><ellipse cx="36" cy="24" rx="3" ry="12" fill="#ffc8dd"/><ellipse cx="64" cy="24" rx="3" ry="12" fill="#ffc8dd"/><ellipse cx="50" cy="76" rx="28" ry="20" fill="#fff" ${A}/><circle cx="50" cy="52" r="22" fill="#fff" ${A}/>${Io(42,58,50)}<path d="M47 58 l3 3 3 -3" ${A} fill="none"/>${ia(36,64,58)}`},{kind:"fish",name:"Fish Bowl",cat:"pets",w:100,svg:`${Be}<circle cx="50" cy="54" r="40" fill="#cdeffd" ${A}/><path d="M14 46 H86" stroke="#8ecae6" stroke-width="3"/><path d="M60 64 l14 -8 v16 z" fill="#ff9f68" ${A}/><ellipse cx="46" cy="64" rx="16" ry="11" fill="#ffb347" ${A}/><circle cx="40" cy="62" r="2.5" fill="${Oe}"/><circle cx="32" cy="38" r="3" fill="#fff" opacity=".8"/><rect x="24" y="10" width="52" height="8" rx="4" fill="#cdeffd" ${A}/>`},{kind:"kennel",name:"Dog Kennel",cat:"pets",w:210,h:175,holdable:!1,vb:"0 0 120 100",svg:`<ellipse cx="60" cy="97" rx="48" ry="3.2" fill="#000" opacity=".12"/><path d="M14 50 L60 12 L106 50 Z" fill="#ff8fab" ${A}/><path d="M28 46 L60 22 L92 46 Z" fill="#ffd6e4"/><rect x="20" y="46" width="80" height="50" rx="10" fill="#fff6ea" ${A}/><path d="M20 56 H100" stroke="#ffc2d4" stroke-width="7"/><path d="M34 96 V58 Q60 36 86 58 V96 Z" fill="#f3e4ff" ${A}/><path d="M40 96 V64 Q60 46 80 64 V96 Z" fill="#ffe8c7"/><circle cx="86" cy="64" r="8" fill="#bde0fe" ${A}/><circle cx="84" cy="62" r="2.2" fill="#fff" opacity=".9"/><path d="M28 62 l2.4 2.4 2.4-2.4 2.4 2.4 2.4-2.4-2.4-2.4-2.4 2.4z" fill="#ff8fab" ${A}/><circle cx="30" cy="90" r="3.2" fill="#fff" ${A}/><rect x="32" y="88.4" width="14" height="3.4" rx="1.7" fill="#fff" ${A}/><circle cx="48" cy="90" r="3.2" fill="#fff" ${A}/>`},{kind:"cat-tower",name:"Cat Tower",cat:"pets",w:150,h:225,holdable:!1,vb:"0 0 100 150",svg:`<ellipse cx="50" cy="146" rx="36" ry="3.4" fill="#000" opacity=".12"/><rect x="44" y="30" width="12" height="104" rx="6" fill="#c9a0dc" ${A}/><ellipse cx="50" cy="136" rx="34" ry="10" fill="#ffc8dd" ${A}/><ellipse cx="50" cy="132" rx="26" ry="6" fill="#fff6ea"/><ellipse cx="50" cy="102" rx="30" ry="8" fill="#bde0fe" ${A}/><ellipse cx="50" cy="98" rx="22" ry="4" fill="#fff" opacity=".8"/><ellipse cx="50" cy="64" rx="28" ry="8" fill="#ffd166" ${A}/><ellipse cx="50" cy="60" rx="20" ry="4" fill="#fff6d0"/><circle cx="50" cy="22" r="8" fill="#ff8fab" ${A}/><circle cx="47" cy="19" r="2.2" fill="#fff" opacity=".75"/><g class="dangle"><circle cx="22" cy="126" r="8" fill="#ffb3c6" ${A}/><path d="M22 126 q12 5 7 16" fill="none" stroke="#ff8fab" stroke-width="3.2" stroke-linecap="round"/></g><circle cx="80" cy="92" r="3.4" fill="#ffd166" ${A}/>`},{kind:"vanity",name:"Vanity",cat:"furniture",w:230,svg:`${Be}<ellipse cx="50" cy="26" rx="24" ry="22" fill="#fff" ${A}/><ellipse cx="50" cy="26" rx="18" ry="16" fill="#cdeffd"/><path d="M38 18 l6 -6 M42 26 l10 -10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="12" r="3" fill="#ffd166" ${A}/><circle cx="74" cy="12" r="3" fill="#ffd166" ${A}/><rect x="6" y="48" width="88" height="14" rx="7" fill="#ffc8dd" ${A}/><rect x="10" y="60" width="28" height="30" rx="6" fill="#ffe0ec" ${A}/><rect x="62" y="60" width="28" height="30" rx="6" fill="#ffe0ec" ${A}/><circle cx="24" cy="75" r="3" fill="${Oe}"/><circle cx="76" cy="75" r="3" fill="${Oe}"/><rect x="12" y="90" width="6" height="7" rx="2" fill="${Oe}"/><rect x="82" y="90" width="6" height="7" rx="2" fill="${Oe}"/>`},{kind:"stool",name:"Vanity Stool",cat:"furniture",w:90,svg:`${Be}<ellipse cx="50" cy="48" rx="34" ry="14" fill="#c9a0dc" ${A}/><ellipse cx="50" cy="44" rx="28" ry="9" fill="#e4ccf2"/><path d="M28 58 L22 94 M72 58 L78 94 M50 62 V94" ${A}/><ellipse cx="50" cy="78" rx="22" ry="4" fill="none" ${A}/>`},{kind:"perfume",name:"Perfume",cat:"decor",w:50,svg:`<rect x="40" y="8" width="20" height="14" rx="5" fill="#ffd166" ${A}/><rect x="46" y="20" width="8" height="10" fill="#fff" ${A}/><path d="M20 50 Q20 30 50 30 Q80 30 80 50 V80 Q80 94 66 94 H34 Q20 94 20 80 Z" fill="#ff8fab" ${A}/><ellipse cx="36" cy="52" rx="5" ry="10" fill="#fff" opacity=".6"/><path d="M50 56 l4 8 8 1 -6 6 2 8 -8 -4 -8 4 2 -8 -6 -6 8 -1z" fill="#fff" opacity=".8"/>`},{kind:"polish",name:"Nail Polish",cat:"decor",w:40,svg:`<rect x="38" y="4" width="24" height="40" rx="8" fill="${Oe}"/><path d="M24 54 Q24 42 36 42 H64 Q76 42 76 54 V84 Q76 96 64 96 H36 Q24 96 24 84 Z" fill="#b388d6" ${A}/><ellipse cx="38" cy="62" rx="5" ry="12" fill="#fff" opacity=".55"/>`},{kind:"hairdryer",name:"Hair Dryer",cat:"decor",w:90,svg:`<path d="M60 52 L70 92 Q70 96 64 96 H58 Q52 96 52 90 L46 56 Z" fill="#a2d2ff" ${A}/><rect x="6" y="20" width="62" height="40" rx="20" fill="#bde0fe" ${A}/><ellipse cx="82" cy="40" rx="12" ry="20" fill="#ffc8dd" ${A}/><ellipse cx="82" cy="40" rx="6" ry="11" fill="#fff" ${A}/><circle cx="24" cy="40" r="7" fill="#fff" opacity=".7"/>`},{kind:"mirror",name:"Mirror",cat:"decor",w:120,wall:!0,svg:`<path d="M50 6 C74 6 88 24 88 50 C88 76 72 94 50 94 C28 94 12 76 12 50 C12 24 26 6 50 6 Z" fill="#ffd166" ${A}/><ellipse cx="50" cy="50" rx="30" ry="36" fill="#e0f4ff" ${A}/><path d="M36 34 l10 -10 M36 46 l20 -20" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="6" r="6" fill="#ff8fab" ${A}/>`}],Vs={sofa:["living"],armchair:["living"],lamp:["living","bedroom"],tv:["living"],rug:["living","bedroom"],picture:["living","bedroom"],bookshelf:["living","bedroom"],bed:["bedroom"],teddy:["bedroom"],stars:["bedroom"],tub:["bedroom"],balloon:["any"],clock:["any"],window:["any"],ball:["any"],vanity:["salon"],stool:["salon"],perfume:["salon"],polish:["salon"],hairdryer:["salon"],mirror:["salon","bedroom"],fridge:["kitchen"],stove:["kitchen"],table:["kitchen","living"],chair:["kitchen","living"]};for(const e of em)Vs[e.kind]=["nursery"];for(const e of Cr)Vs[e.kind]=["backyard"];for(const e of om)Vs[e.kind]=["bathroom"];Vs["floor-cushion"]=["living"];Vs["story-pillow"]=["bedroom"];Vs["berry-basket"]=["kitchen"];Vs["ribbon-tray"]=["salon"];Tn.push(...em,...Cr,...om,...NM);for(const e of Tn)e.rooms=Vs[e.kind]??(["food"].includes(e.cat)?["kitchen"]:["any"]);const qM=new Set(["rug","tv","tree"]);for(const e of Tn)e.holdable??=!e.wall&&e.cat!=="furniture"&&e.w<=150&&!qM.has(e.kind);const FM=[{kind:"ranch-egg",name:"Fresh Egg",cat:"ranch",w:50,holdable:!0,rooms:["any"],svg:`${Be}<path d="M50 30 C70 30 80 62 80 74 C80 90 66 96 50 96 C34 96 20 90 20 74 C20 62 30 30 50 30 Z" fill="#fff6e6" ${A}/><ellipse cx="40" cy="52" rx="6" ry="9" fill="#fff"/>`},{kind:"ranch-carrot",name:"Garden Carrot",cat:"ranch",w:70,holdable:!0,rooms:["any"],svg:`${Be}<path d="M30 40 L78 34 L40 96 Z" fill="#ff922b" ${A}/><path d="M44 50 l10 -2 M42 64 l8 -2 M44 78 l6 -1" ${A}/><path d="M72 36 Q80 14 92 14 M72 36 Q68 14 76 4 M72 36 Q90 30 96 36" fill="none" stroke="#40c057" stroke-width="7" stroke-linecap="round"/>`},{kind:"ranch-bouquet",name:"Ranch Flowers",cat:"ranch",w:80,holdable:!0,rooms:["any"],svg:`${Be}<path d="M50 94 L40 50 M50 94 L50 44 M50 94 L62 50" stroke="#40c057" stroke-width="5" stroke-linecap="round"/><path d="M36 78 L64 78 L56 96 L44 96 Z" fill="#c9a0dc" ${A}/>${[[38,40,"#ff8fab"],[50,30,"#ffd43b"],[64,40,"#74c0fc"],[44,52,"#ff922b"],[58,52,"#c9a0dc"]].map(([e,t,n])=>`<circle cx="${e}" cy="${t}" r="9" fill="${n}" ${A}/><circle cx="${e}" cy="${t}" r="3" fill="#fff3b0"/>`).join("")}`}];Tn.push(...X5,...Y6,...FM);const ce=Object.fromEntries(Tn.map(e=>[e.kind,e])),Yi=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),et=e=>e.h??e.w,rp=e=>e.img?`<img class="packimg" src="${Yi(e.img)}" alt="${Yi(e.name)}" draggable="false" />`:`<svg viewBox="${e.vb??"0 0 100 100"}" xmlns="http://www.w3.org/2000/svg">${e.svg}</svg>`,Ft=(e,t=!1)=>{const n=Jn()?es(e.kind):void 0;if(!n)return rp(e);const s=t&&!e.wall?'<i class="artshade" aria-hidden="true"></i>':"",o=e.kind==="window"?'<i class="artnight" aria-hidden="true"></i>':"";return`${s}${o}<img class="packimg artimg" data-kind="${Yi(e.kind)}" src="${Yi(n)}" alt="${Yi(e.name)}" draggable="false" />`},jM='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="22" y="22" width="56" height="56" rx="14" fill="#fff6ea" stroke="#5a3d5c" stroke-width="4"/></svg>',ZM=(e,t)=>e.img&&/\.webp(?:$|\?)/i.test(e.img)?jM:rp(e);let iu=!1;const GM='<svg class="imgmiss" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="20" y="20" width="60" height="60" rx="16" fill="#fff6ea" stroke="#5a3d5c" stroke-width="4" stroke-dasharray="9 7" opacity=".55"/></svg>',YM=e=>new Promise((t,n)=>{const s=new Image;s.onload=()=>t(),s.onerror=()=>n(new Error("image failed")),s.src=e});function KM(e,t,n,s){const[o,...i]=Rs;new Promise(r=>setTimeout(r,o)).then(()=>Cg(()=>YM(n),i)).then(()=>{if(!e.isConnected||!Jn()||es(t.kind)!==n)return;const r=document.createElement("div");r.innerHTML=Ft(t,s),e.replaceWith(...Array.from(r.childNodes))},()=>{})}function XM(){iu||typeof window>"u"||(iu=!0,document.addEventListener("load",e=>{const t=e.target;t instanceof HTMLImageElement&&t.classList.contains("imgwait")&&t.classList.remove("imgwait")},!0),window.addEventListener("error",e=>{const t=e.target;if(!(t instanceof HTMLImageElement)||t.dataset.fell==="1")return;if(t.classList.contains("artimg")){const o=ce[t.dataset.kind||""];if(!o)return;t.dataset.fell="1";const i=t.getAttribute("src")||"",r=!!t.parentElement?.querySelector(".artshade");t.parentElement?.querySelector(".artshade")?.remove(),t.parentElement?.querySelector(".artnight")?.remove();const a=document.createElement("div");a.innerHTML=rp(o);const l=a.firstElementChild;l&&(t.replaceWith(l),i&&KM(l,o,i,r));return}if(!t.classList.contains("packimg"))return;if(u6(t)){t.classList.add("imgwait");return}t.dataset.fell="1";const n=document.createElement("div");n.innerHTML=GM;const s=n.firstElementChild;s&&t.replaceWith(s)},!0))}const im="/cozy-preview/assets/cat-calico-nap-YtfdpbDg.webp",JM=Object.freeze(Object.defineProperty({__proto__:null,default:im},Symbol.toStringTag,{value:"Module"})),rm="/cozy-preview/assets/cat-calico-sit-D1667wmu.webp",eL=Object.freeze(Object.defineProperty({__proto__:null,default:rm},Symbol.toStringTag,{value:"Module"})),am="/cozy-preview/assets/cat-calico-stand-3uEzEb3G.webp",tL=Object.freeze(Object.defineProperty({__proto__:null,default:am},Symbol.toStringTag,{value:"Module"})),lm="/cozy-preview/assets/cat-smokey-nap-lOaTkxI0.webp",nL=Object.freeze(Object.defineProperty({__proto__:null,default:lm},Symbol.toStringTag,{value:"Module"})),cm="/cozy-preview/assets/cat-smokey-sit-_C3gdGqG.webp",sL=Object.freeze(Object.defineProperty({__proto__:null,default:cm},Symbol.toStringTag,{value:"Module"})),dm="/cozy-preview/assets/cat-smokey-stand-Cdf8P9_H.webp",oL=Object.freeze(Object.defineProperty({__proto__:null,default:dm},Symbol.toStringTag,{value:"Module"})),fm="/cozy-preview/assets/cat-tabby-nap-B93Gst5Y.webp",iL=Object.freeze(Object.defineProperty({__proto__:null,default:fm},Symbol.toStringTag,{value:"Module"})),pm="/cozy-preview/assets/cat-tabby-sit-Ww7lKHQz.webp",rL=Object.freeze(Object.defineProperty({__proto__:null,default:pm},Symbol.toStringTag,{value:"Module"})),hm="/cozy-preview/assets/cat-tabby-stand-DRgSjSXE.webp",aL=Object.freeze(Object.defineProperty({__proto__:null,default:hm},Symbol.toStringTag,{value:"Module"})),um="/cozy-preview/assets/cat-tuxedo-nap-BVE8WH2l.webp",lL=Object.freeze(Object.defineProperty({__proto__:null,default:um},Symbol.toStringTag,{value:"Module"})),gm="/cozy-preview/assets/cat-tuxedo-sit-CDRf8L3Y.webp",cL=Object.freeze(Object.defineProperty({__proto__:null,default:gm},Symbol.toStringTag,{value:"Module"})),mm="/cozy-preview/assets/cat-tuxedo-stand-D1hHQgPJ.webp",dL=Object.freeze(Object.defineProperty({__proto__:null,default:mm},Symbol.toStringTag,{value:"Module"})),ym="/cozy-preview/assets/dog-dachshund-sit-CSdaeXeM.webp",fL=Object.freeze(Object.defineProperty({__proto__:null,default:ym},Symbol.toStringTag,{value:"Module"})),wm="/cozy-preview/assets/dog-dachshund-sleep-D51MuT-5.webp",pL=Object.freeze(Object.defineProperty({__proto__:null,default:wm},Symbol.toStringTag,{value:"Module"})),bm="/cozy-preview/assets/dog-dachshund-stand-CTaAEwG4.webp",hL=Object.freeze(Object.defineProperty({__proto__:null,default:bm},Symbol.toStringTag,{value:"Module"})),vm="/cozy-preview/assets/dog-golden-sit-DFrpj82v.webp",uL=Object.freeze(Object.defineProperty({__proto__:null,default:vm},Symbol.toStringTag,{value:"Module"})),km="/cozy-preview/assets/dog-golden-sleep-CNdabQUH.webp",gL=Object.freeze(Object.defineProperty({__proto__:null,default:km},Symbol.toStringTag,{value:"Module"})),_m="/cozy-preview/assets/dog-golden-stand-4x9IvGBb.webp",mL=Object.freeze(Object.defineProperty({__proto__:null,default:_m},Symbol.toStringTag,{value:"Module"})),$m="/cozy-preview/assets/dog-poodle-sit-C6jNzYen.webp",yL=Object.freeze(Object.defineProperty({__proto__:null,default:$m},Symbol.toStringTag,{value:"Module"})),xm="/cozy-preview/assets/dog-poodle-sleep-BQs2iX06.webp",wL=Object.freeze(Object.defineProperty({__proto__:null,default:xm},Symbol.toStringTag,{value:"Module"})),Mm="/cozy-preview/assets/dog-poodle-stand-CLU8S245.webp",bL=Object.freeze(Object.defineProperty({__proto__:null,default:Mm},Symbol.toStringTag,{value:"Module"})),Lm="/cozy-preview/assets/dog-pup-sit-Mv9ktTAi.webp",vL=Object.freeze(Object.defineProperty({__proto__:null,default:Lm},Symbol.toStringTag,{value:"Module"})),Em="/cozy-preview/assets/dog-pup-sleep-M8R5iFqC.webp",kL=Object.freeze(Object.defineProperty({__proto__:null,default:Em},Symbol.toStringTag,{value:"Module"})),Sm="/cozy-preview/assets/dog-pup-stand-0TcMABgh.webp",_L=Object.freeze(Object.defineProperty({__proto__:null,default:Sm},Symbol.toStringTag,{value:"Module"})),Tm="/cozy-preview/assets/dog-spotty-sit-ogWfm1-x.webp",$L=Object.freeze(Object.defineProperty({__proto__:null,default:Tm},Symbol.toStringTag,{value:"Module"})),Am="/cozy-preview/assets/dog-spotty-sleep-d8a6Ckq3.webp",xL=Object.freeze(Object.defineProperty({__proto__:null,default:Am},Symbol.toStringTag,{value:"Module"})),Pm="/cozy-preview/assets/dog-spotty-stand-BR88_RXw.webp",ML=Object.freeze(Object.defineProperty({__proto__:null,default:Pm},Symbol.toStringTag,{value:"Module"})),Rm="/cozy-preview/assets/animal-bunny-C8IjPVne.webp",LL=Object.freeze(Object.defineProperty({__proto__:null,default:Rm},Symbol.toStringTag,{value:"Module"})),Cm="/cozy-preview/assets/animal-cow-BNE4y3fn.webp",EL=Object.freeze(Object.defineProperty({__proto__:null,default:Cm},Symbol.toStringTag,{value:"Module"})),Im="/cozy-preview/assets/animal-goat-BEXFo23D.webp",SL=Object.freeze(Object.defineProperty({__proto__:null,default:Im},Symbol.toStringTag,{value:"Module"})),Bm="/cozy-preview/assets/animal-piglet-CITF8sJ9.webp",TL=Object.freeze(Object.defineProperty({__proto__:null,default:Bm},Symbol.toStringTag,{value:"Module"})),Om="/cozy-preview/assets/animal-sheep-DxcQ96U2.webp",AL=Object.freeze(Object.defineProperty({__proto__:null,default:Om},Symbol.toStringTag,{value:"Module"})),Dm="/cozy-preview/assets/apple-tree-ztWRqXgk.webp",PL=Object.freeze(Object.defineProperty({__proto__:null,default:Dm},Symbol.toStringTag,{value:"Module"})),zm="/cozy-preview/assets/basket-D0ZYb-9_.webp",RL=Object.freeze(Object.defineProperty({__proto__:null,default:zm},Symbol.toStringTag,{value:"Module"})),Hm="/cozy-preview/assets/hen-house-BMb6vLOg.webp",CL=Object.freeze(Object.defineProperty({__proto__:null,default:Hm},Symbol.toStringTag,{value:"Module"})),Wm="/cozy-preview/assets/horse-chestnut-bare-ClpQBHmC.webp",IL=Object.freeze(Object.defineProperty({__proto__:null,default:Wm},Symbol.toStringTag,{value:"Module"})),Vm="/cozy-preview/assets/horse-chestnut-saddle-DjGl6zGL.webp",BL=Object.freeze(Object.defineProperty({__proto__:null,default:Vm},Symbol.toStringTag,{value:"Module"})),Um="/cozy-preview/assets/horse-midnight-bare-CN96wJg8.webp",OL=Object.freeze(Object.defineProperty({__proto__:null,default:Um},Symbol.toStringTag,{value:"Module"})),Qm="/cozy-preview/assets/horse-midnight-saddle-Zoz0ZHm8.webp",DL=Object.freeze(Object.defineProperty({__proto__:null,default:Qm},Symbol.toStringTag,{value:"Module"})),Nm="/cozy-preview/assets/horse-rainbow-bare-oUM2b_lJ.webp",zL=Object.freeze(Object.defineProperty({__proto__:null,default:Nm},Symbol.toStringTag,{value:"Module"})),qm="/cozy-preview/assets/horse-rainbow-saddle-B6LiByBH.webp",HL=Object.freeze(Object.defineProperty({__proto__:null,default:qm},Symbol.toStringTag,{value:"Module"})),Fm="/cozy-preview/assets/horse-snowy-bare-DvYLjfaE.webp",WL=Object.freeze(Object.defineProperty({__proto__:null,default:Fm},Symbol.toStringTag,{value:"Module"})),jm="/cozy-preview/assets/horse-snowy-saddle-K4Sm_Hpq.webp",VL=Object.freeze(Object.defineProperty({__proto__:null,default:jm},Symbol.toStringTag,{value:"Module"})),Zm="/cozy-preview/assets/horse-sunny-bare-zPTIKgZH.webp",UL=Object.freeze(Object.defineProperty({__proto__:null,default:Zm},Symbol.toStringTag,{value:"Module"})),Gm="/cozy-preview/assets/horse-sunny-saddle-M4nhkGvO.webp",QL=Object.freeze(Object.defineProperty({__proto__:null,default:Gm},Symbol.toStringTag,{value:"Module"})),Ym="/cozy-preview/assets/tractor-DSDXT0Gz.webp",NL=Object.freeze(Object.defineProperty({__proto__:null,default:Ym},Symbol.toStringTag,{value:"Module"})),qL={"cat-calico-stand":[1.018,1.009],"cat-smokey-sit":[1.063,1.063],"cat-smokey-stand":[1.032,1.009],"cat-tabby-stand":[1.027,1.009]},FL=qL;function Km(e){const t=FL[e];return t?` style="--fx:${t[0]};--fy:${t[1]}"`:""}const jL=Object.assign({"../../assets/art/pets/cat-calico-nap.webp":im,"../../assets/art/pets/cat-calico-sit.webp":rm,"../../assets/art/pets/cat-calico-stand.webp":am,"../../assets/art/pets/cat-smokey-nap.webp":lm,"../../assets/art/pets/cat-smokey-sit.webp":cm,"../../assets/art/pets/cat-smokey-stand.webp":dm,"../../assets/art/pets/cat-tabby-nap.webp":fm,"../../assets/art/pets/cat-tabby-sit.webp":pm,"../../assets/art/pets/cat-tabby-stand.webp":hm,"../../assets/art/pets/cat-tuxedo-nap.webp":um,"../../assets/art/pets/cat-tuxedo-sit.webp":gm,"../../assets/art/pets/cat-tuxedo-stand.webp":mm,"../../assets/art/pets/dog-dachshund-sit.webp":ym,"../../assets/art/pets/dog-dachshund-sleep.webp":wm,"../../assets/art/pets/dog-dachshund-stand.webp":bm,"../../assets/art/pets/dog-golden-sit.webp":vm,"../../assets/art/pets/dog-golden-sleep.webp":km,"../../assets/art/pets/dog-golden-stand.webp":_m,"../../assets/art/pets/dog-poodle-sit.webp":$m,"../../assets/art/pets/dog-poodle-sleep.webp":xm,"../../assets/art/pets/dog-poodle-stand.webp":Mm,"../../assets/art/pets/dog-pup-sit.webp":Lm,"../../assets/art/pets/dog-pup-sleep.webp":Em,"../../assets/art/pets/dog-pup-stand.webp":Sm,"../../assets/art/pets/dog-spotty-sit.webp":Tm,"../../assets/art/pets/dog-spotty-sleep.webp":Am,"../../assets/art/pets/dog-spotty-stand.webp":Pm}),ZL=Object.assign({"../../assets/art/ranch/animal-bunny.webp":Rm,"../../assets/art/ranch/animal-cow.webp":Cm,"../../assets/art/ranch/animal-goat.webp":Im,"../../assets/art/ranch/animal-piglet.webp":Bm,"../../assets/art/ranch/animal-sheep.webp":Om,"../../assets/art/ranch/apple-tree.webp":Dm,"../../assets/art/ranch/basket.webp":zm,"../../assets/art/ranch/hen-house.webp":Hm,"../../assets/art/ranch/horse-chestnut-bare.webp":Wm,"../../assets/art/ranch/horse-chestnut-saddle.webp":Vm,"../../assets/art/ranch/horse-midnight-bare.webp":Um,"../../assets/art/ranch/horse-midnight-saddle.webp":Qm,"../../assets/art/ranch/horse-rainbow-bare.webp":Nm,"../../assets/art/ranch/horse-rainbow-saddle.webp":qm,"../../assets/art/ranch/horse-snowy-bare.webp":Fm,"../../assets/art/ranch/horse-snowy-saddle.webp":jm,"../../assets/art/ranch/horse-sunny-bare.webp":Zm,"../../assets/art/ranch/horse-sunny-saddle.webp":Gm,"../../assets/art/ranch/tractor.webp":Ym}),ap=new Map;for(const[e,t]of Object.entries(jL)){const n=e.split("/").pop().replace(/\.webp$/i,"");ap.set(n,t)}for(const[e,t]of Object.entries(ZL)){const n=e.split("/").pop().replace(/\.webp$/i,"");ap.set(n,t)}const ru=["tabby","smokey","tuxedo","calico"],au=["pup","poodle","dachshund","golden","spotty"],lu=["goat","sheep","piglet","chicks","bunny","cow"],GL=new Set(["chicks"]),cu=["chestnut","snowy","midnight","sunny","rainbow"];function Ir(e){return Xf()?ap.get(e)??null:null}function Br(e,t="artimg sprite",n=""){return`<img class="${t}" alt="" draggable="false"${n} src="${e}">`}function si(e,t,n){const o=`cat-${ru[e]??ru[0]}-${t}`,i=Ir(o);return i?Br(i,"artimg sprite petsprite",Km(o)):n}function mr(e,t,n){const o=`dog-${au[e]??au[0]}-${t}`,i=Ir(o);return i?Br(i,"artimg sprite petsprite",Km(o)):n}function Wd(e,t){const n=lu[e]??lu[0];if(GL.has(n))return t;const s=Ir(`animal-${n}`);return s?Br(s,"artimg sprite ranchsprite"):t}function lp(e,t,n){const s=cu[e]??cu[0],o=Ir(`horse-${s}-${t?"saddle":"bare"}`);return o?Br(o,"artimg sprite ranchsprite horsesprite"):n}function Ki(e,t){const n=Ir(e);return n?Br(n,"artimg sprite ranchsprite"):t}const du=new WeakMap;function YL(e){const t=du.get(e);if(t)return t;if(!e.complete||!e.naturalWidth)return null;const n=document.createElement("canvas");n.width=e.naturalWidth,n.height=e.naturalHeight;const s=n.getContext("2d",{willReadFrequently:!0});if(!s)return null;try{s.drawImage(e,0,0)}catch{return null}const o=s.getImageData(0,0,n.width,n.height).data;return du.set(e,o),o}function KL(e,t,n){const s=e.getBoundingClientRect();if(s.width<1||s.height<1||!e.naturalWidth)return null;let o=(t-s.left)/s.width;const i=(n-s.top)/s.height;e.closest(".flipped")&&(o=1-o);const r=e.naturalWidth,a=e.naturalHeight,l=Math.min(s.width/r,s.height/a),c=r*l,d=a*l,f=(s.width-c)*.5,h=s.height-d,g=(o*s.width-f)/l,y=(i*s.height-h)/l;return g<0||y<0||g>=r||y>=a?null:{x:g,y}}function cp(e,t,n){const s=YL(e),o=s&&KL(e,t,n);if(!s||!o)return!s;const i=Math.floor(o.x),a=(Math.floor(o.y)*e.naturalWidth+i)*4+3;return s[a]>24}function XL(e,t){const n=[];try{for(let s=0;s<12;s++){const o=document.elementFromPoint(e,t);if(!o)return null;const i=o.closest("img.artimg");if(i&&!cp(i,e,t)){n.push(i),i.style.pointerEvents="none";continue}return o}return null}finally{for(let s=0;s<n.length;s++)n[s].style.pointerEvents=""}}const JL="var(--line)",e7=1.4,yt='fill="#3a1d3c" opacity=".14"',Vd='fill="#3a1d3c" opacity=".22"',Xt={l:[72,172],r:[128,172]},$n={l:[50,233],r:[150,233]},t7={l:[88,238],r:[112,238]};function D(e=3){return`stroke="${JL}" stroke-width="${(e*e7).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"`}function T(e){const n=(Math.round(e*10)/10).toFixed(1);return n.endsWith(".0")?n.slice(0,-2):n}function Ud(e,t,n,s,o){const i=o*Math.PI/180,r=e-n,a=t-s,l=Math.cos(i),c=Math.sin(i);return{x:n+r*l-a*c,y:s+r*c+a*l}}function Xi(e,t){const n=parseInt(e.slice(1),16),s=a=>Math.max(0,Math.min(255,Math.round(a))).toString(16).padStart(2,"0"),o=(n>>16&255)*(1-t),i=(n>>8&255)*(1-t),r=(n&255)*(1-t);return"#"+s(o)+s(i)+s(r)}function fu(e,t){const n=parseInt(e.slice(1),16),s=a=>Math.max(0,Math.min(255,Math.round(a))).toString(16).padStart(2,"0"),o=n>>16&255,i=n>>8&255,r=n&255;return"#"+s(o+(255-o)*t)+s(i+(255-i)*t)+s(r+(255-r)*t)}function Qd(e,t,n,s,o=0){const i=e[0],r=e[1],a=e[0]===t[0]&&e[1]===t[1]?t[0]+.01:t[0],l=t[1],c=a-i,d=l-r,f=Math.hypot(c,d)||1,h=-d/f,g=c/f,y=(i+a)/2+h*o,b=(r+l)/2+g*o,$=n/2,m=s/2,u=($+m)/2*1.04,w=[i+h*$,r+g*$],k=[a+h*m,l+g*m],L=[a-h*m,l-g*m],x=[i-h*$,r-g*$];return`M${T(w[0])} ${T(w[1])} Q${T(y+h*u)} ${T(b+g*u)} ${T(k[0])} ${T(k[1])} A${T(m)} ${T(m)} 0 0 1 ${T(L[0])} ${T(L[1])} Q${T(y-h*u)} ${T(b-g*u)} ${T(x[0])} ${T(x[1])} A${T($)} ${T($)} 0 0 1 ${T(w[0])} ${T(w[1])} Z`}function Xl(e,t,n,s,o){const i=[],r=(t-e)/s;for(let a=0;a<s;a++){const l=e+a*r,c=l+r;i.push(`Q${T((l+c)/2)} ${T(n+o)} ${T(c)} ${T(n)}`)}return i.join(" ")}function Nd(e,t,n,s,o,i=0){const r=[];for(let a=0;a<s;a++){const l=i+2*Math.PI*a/s,c=i+2*Math.PI*(a+1)/s,d=(l+c)/2,f=e+n*Math.cos(l),h=t+n*Math.sin(l),g=e+n*Math.cos(c),y=t+n*Math.sin(c),b=e+(n+o)*Math.cos(d),$=t+(n+o)*Math.sin(d);a===0&&r.push(`M${T(f)} ${T(h)}`),r.push(`Q${T(b)} ${T($)} ${T(g)} ${T(y)}`)}return r.join(" ")+" Z"}function Cs(e,t,n,s){const o=e==="arm"?Xt[t]:t7[t],i=e==="arm"?t==="l"?s.armL:s.armR:t==="l"?s.legL:s.legR,r=e==="leg"?t==="l"?s.legLLift:s.legRLift:0,a=i||r?` transform="translate(0 ${T(-r)}) rotate(${T(i)} ${o[0]} ${o[1]})"`:"",c=`<g class="${e} ${t}${e==="arm"?" hang":""}" style="transform-box:view-box;transform-origin:${o[0]}px ${o[1]}px">${n}</g>`;return a?`<g${a}>${c}</g>`:c}const ks="var(--line)";function Hn(e,t=.8,n=2.2){return e.map(s=>`<path d="${s}" fill="none" stroke="var(--hair-shade)" stroke-width="${n}" stroke-linecap="round" opacity="${t}"/>`).join("")}function zi(e,t=.32){return e.map(n=>`<path d="${n}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="${t}"/>`).join("")}function rs(){return'<path d="M54 72 Q62 44 92 38 Q70 50 63 74 Z" fill="#fff" opacity=".45"/><path d="M60 64 Q70 48 86 42" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".8"/><path d="M104 37 Q130 38 145 58 Q128 46 106 43 Z" fill="#fff" opacity=".3"/><circle cx="72" cy="50" r="2" fill="#fff" opacity=".85"/>'}function Ht(e,t,n){return n?`<path d="${e}" fill="url(#${t}h)"/>`:""}const pu="M34 112 Q28 28 100 28 Q172 28 166 112 Q164 146 146 156 L54 156 Q36 146 34 112 Z";function Gt(e,t){return`<path d="${pu}" fill="var(--hair)" ${D(3.2)}/>${Ht(pu,e,t)}`}function Dc(e,t,n,s,o,i,r=10){const a=Nd(e+2,t+3,n,12,7,s+.1),l=Nd(e,t,n-1,12,7,s);let c=`<path d="${a}" fill="var(--hair-shade)" ${D(3.2)}/><path d="${l}" fill="var(--hair)" ${D(3.2)}/>${Ht(l,o,i)}`;for(let d=0;d<r;d++){const f=d*2.5+s,h=(n-6)*Math.sqrt((d+.5)/r),g=e+h*Math.cos(f),y=t+h*Math.sin(f);c+=`<path d="M${T(g-4)} ${T(y+1)} q1 -5 4.5 -4.5 q3.5 1 2.5 4.5" fill="none" stroke="var(--hair-shade)" stroke-width="2.2" stroke-linecap="round"/>`,y<t-2&&g<e+6&&(c+=`<path d="M${T(g-2.5)} ${T(y-2.5)} q2 -2 3.5 -1" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".5"/>`)}return c+=`<ellipse cx="${T(e-10)}" cy="${T(t-12)}" rx="6" ry="3.4" fill="#fff" opacity=".55" transform="rotate(-35 ${T(e-10)} ${T(t-12)})"/>`,c+=`<path d="M${T(e-16)} ${T(t-6)} Q${T(e-6)} ${T(t-18)} ${T(e+4)} ${T(t-14)}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>`,c}function lo(e,t,n,s=6,o=[],i=7){let r=`<path d="M${e} ${t-6} V${n}" stroke="${ks}" stroke-width="${T(2*s+4.6)}" stroke-linecap="round"/><path d="M${e} ${t-6} V${n}" stroke="var(--hair)" stroke-width="${T(2*s)}" stroke-linecap="round"/>`,a=t,l=0;for(;a<n;){const c=l%2?1:-1;r+=`<path d="M${T(e-c)} ${T(a-4)} Q${T(e+c*s*1.05)} ${T(a-2)} ${T(e+c*s*.55)} ${T(a+4)} Q${T(e)} ${T(a+5.5)} ${T(e-c*1.4)} ${T(a+1)}" fill="none" stroke="var(--hair-shade)" stroke-width="1.7" stroke-linecap="round"/>`,c>0&&(r+=`<path d="M${T(e+1)} ${T(a-2)} q2.2 -.5 3 1.4" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".4"/>`),a+=i,l++}for(let c=0;c<o.length;c++){const d=o[c];r+=`<rect x="${T(e-6.2)}" y="${d-4}" width="12.4" height="8" rx="2.6" fill="var(--acc)" stroke="${ks}" stroke-width="2"/><rect x="${T(e-4)}" y="${d-2.5}" width="2.6" height="4.5" rx="1" fill="#fff" opacity=".6"/>`}return r+=`<path d="M${e-4} ${n+2} q2 5 4 6 q2 -1 4 -6" fill="var(--hair)" stroke="${ks}" stroke-width="2"/>`,r}function tl(e,t,n,s=5.5){let o=`<path d="M${e} ${t} V${n}" stroke="${ks}" stroke-width="${T(2*s+4)}" stroke-linecap="round"/><path d="M${e} ${t} V${n}" stroke="var(--hair)" stroke-width="${T(2*s)}" stroke-linecap="round"/>`;for(let i=t+8;i<n;i+=16)o+=`<path d="M${T(e-s*.7)} ${i} Q${e} ${i+5} ${T(e+s*.7)} ${i}" fill="none" stroke="var(--hair-shade)" stroke-width="1.6" opacity=".8"/>`;return o+=`<circle cx="${e}" cy="${n+3}" r="${T(s*.55)}" fill="var(--hair)" stroke="${ks}" stroke-width="2"/>`,o}function zc(e,t,n,s){return`<path d="${e}" fill="var(--hair)" ${D(3)}/>${Ht(e,t,n)}${Hn(s)}${zi(s.slice(0,2),.45)}`}function Bo(e,t,n){return`<ellipse cx="${e}" cy="${t}" rx="8" ry="5.5" fill="var(--acc)" ${D(2.4)} transform="rotate(${n} ${e} ${t})"/><ellipse cx="${e-1}" cy="${t-2}" rx="2.4" ry="1.3" fill="#fff" opacity=".6" transform="rotate(${n} ${e-1} ${t-2})"/>`}const as='<path d="M42 104 Q44 76 70 66 Q86 74 100 58 Q114 74 130 66 Q156 76 158 104" fill="none" stroke="#3a1d3c" stroke-width="9" opacity=".12"/>';function Xm(e){return e==="puffs"||e==="coily"?"puffs":e==="afro"?"afro":e==="braids"?"braids":e==="boxbraids"?"box":e==="locs"?"locs":e==="sidebraid"?"sidebraid":e==="crown"?"crown":e==="pony"?"pony":e==="sidepony"?"sidepony":e==="pigtails"?"pigtails":e==="halfup"?"halfup":e==="buns"?"buns":e==="topbun"?"topbun":e==="lowbun"?"lowbun":e==="long"?"long":e==="wavy"||e==="wavybob"?e==="wavy"?"wavy":"bob":e==="bob"||e==="curlybob"||e==="sidebangs"?"bob":e==="pixie"?"pixie":(e==="bangs"||e==="short")&&e==="bangs"?"bangs":"short"}function n7(e,t,n){const s=Xm(e);if(s==="puffs"){const o=e==="coily"?26:30;return Dc(48,52,o,0,t,n,12)+Dc(152,52,o,.3,t,n,12)+`<path d="M42 112 Q38 48 100 44 Q162 48 158 112 Q154 144 100 146 Q46 144 42 112 Z" fill="var(--hair)" ${D(3.2)}/>`+Bo(66,68,-35)+Bo(134,68,35)}if(s==="afro")return Dc(100,78,78,.2,t,n,14);if(s==="braids")return Gt(t,n)+lo(34,108,230,5.4,[196])+lo(166,108,230,5.4,[196]);if(s==="box")return Gt(t,n)+lo(30,110,228,5,[200],10)+lo(170,110,228,5,[200],10);if(s==="locs")return Gt(t,n)+tl(32,112,236)+tl(168,112,236);if(s==="sidebraid")return Gt(t,n);if(s==="pony"||s==="sidepony"||s==="halfup"){const o=s==="sidepony"?"M118 78 Q150 70 158 120 Q164 160 150 200 Q136 188 138 160 Q132 120 124 96 Z":"M126 40 Q178 28 180 92 Q184 132 168 168 Q160 196 174 220 Q148 212 145 182 Q140 156 152 124 Q160 90 132 64 Z",i=s==="halfup"?70:s==="sidepony"?86:44;return Gt(t,n)+zc(o,t,n,s==="sidepony"?["M130 96 Q150 120 146 160","M138 110 Q154 140 148 180"]:["M146 56 Q170 88 160 130","M156 66 Q176 100 166 140","M150 150 Q148 180 160 206"])+Bo(s==="sidepony"?124:128,i,s==="sidepony"?-20:25)}if(s==="pigtails")return Gt(t,n)+zc("M40 100 Q22 120 28 168 Q34 200 48 214 Q58 196 52 160 Q58 124 56 108 Z",t,n,["M40 120 Q32 150 40 184"])+zc("M160 100 Q178 120 172 168 Q166 200 152 214 Q142 196 148 160 Q142 124 144 108 Z",t,n,["M160 120 Q168 150 160 184"])+Bo(52,96,20)+Bo(148,96,-20);if(s==="buns"){let o="";for(const i of[52,148])o+=`<circle cx="${i}" cy="44" r="24" fill="var(--hair)" ${D(3.2)}/>${n?`<circle cx="${i}" cy="44" r="24" fill="url(#${t}h)"/>`:""}`,o+=Hn([`M${i-14} 48 Q${i-14} 28 ${i} 26 Q${i+16} 30 ${i+14} 48`,`M${i-8} 54 Q${i+8} 56 ${i+12} 48`]),o+=`<path d="M${i-12} 34 Q${i-4} 24 ${i+4} 26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/>`;return o+Gt(t,n)}if(s==="topbun")return`<circle cx="100" cy="30" r="26" fill="var(--hair)" ${D(3.2)}/>${n?`<circle cx="100" cy="30" r="26" fill="url(#${t}h)"/>`:""}<path d="M82 28 Q100 12 118 28" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".4"/>${Hn(["M86 36 Q100 24 114 36","M90 42 Q100 34 110 42"])}${Gt(t,n)}`;if(s==="lowbun")return Gt(t,n)+`<circle cx="100" cy="168" r="22" fill="var(--hair)" ${D(3)}/>${n?`<circle cx="100" cy="168" r="22" fill="url(#${t}h)"/>`:""}${Bo(100,148,0)}`;if(s==="long"||s==="wavy"){const o=s==="wavy"?"M36 108 Q28 160 40 210 Q52 250 46 286 Q70 270 78 230 Q60 180 58 140 Q52 120 48 108 Z M164 108 Q172 160 160 210 Q148 250 154 286 Q130 270 122 230 Q140 180 142 140 Q148 120 152 108 Z":"M38 110 Q30 170 36 240 Q42 280 34 300 L70 292 Q64 240 66 180 Q62 140 56 112 Z M162 110 Q170 170 164 240 Q158 280 166 300 L130 292 Q136 240 134 180 Q138 140 144 112 Z";return`<path d="${o}" fill="var(--hair)" ${D(3)}/>${Ht(o,t,n)}${Gt(t,n)}`}if(s==="bob"){const o=e==="curlybob"?"M30 120 Q24 170 48 196 Q70 210 100 206 Q130 210 152 196 Q176 170 170 120 Q150 150 100 156 Q50 150 30 120 Z":"M32 116 Q26 168 50 190 Q78 204 100 200 Q122 204 150 190 Q174 168 168 116 Q150 148 100 154 Q50 148 32 116 Z";return`<path d="${o}" fill="var(--hair)" ${D(3.2)}/>${Ht(o,t,n)}${Gt(t,n)}`}return Gt(t,n)}function s7(e,t,n){const s=Xm(e),o='<path d="M100 34 V56" stroke="var(--hair-shade)" stroke-width="2.2" stroke-linecap="round"/>';if(s==="puffs"||s==="braids"||s==="box"||s==="locs"||s==="afro"||s==="bangs"){const r=s==="afro"?"M48 100 Q52 48 100 40 Q148 48 152 100 Q140 78 100 70 Q60 78 48 100 Z":s==="bangs"?"M40 108 Q36 40 100 34 Q164 40 160 108 L150 96 Q130 108 100 100 Q70 108 50 96 Z":"M40 106 Q36 36 100 32 Q164 36 160 106 Q154 74 130 62 Q112 70 100 52 Q88 70 70 62 Q46 74 40 106 Z";let a=as+`<path d="${r}" fill="var(--hair)" ${D(3.2)}/>${Ht(r,t,n)}${o}`;return a+=Hn(["M84 44 Q70 52 60 70","M116 44 Q130 52 140 70","M92 40 Q80 48 74 58","M108 40 Q120 48 126 58","M76 42 Q58 56 52 82","M124 42 Q142 56 148 82"]),a+=zi(["M90 36 Q78 42 70 52","M112 36 Q124 42 132 52"]),s==="puffs"?(a+=`<path d="M44 96 q-6 4 -2 10 q4 4 0 8" fill="none" stroke="${ks}" stroke-width="7" stroke-linecap="round"/><path d="M44 96 q-6 4 -2 10 q4 4 0 8" fill="none" stroke="var(--hair)" stroke-width="3.6" stroke-linecap="round"/>`,a+=`<path d="M156 96 q6 4 2 10 q-4 4 0 8" fill="none" stroke="${ks}" stroke-width="7" stroke-linecap="round"/><path d="M156 96 q6 4 2 10 q-4 4 0 8" fill="none" stroke="var(--hair)" stroke-width="3.6" stroke-linecap="round"/>`):s==="braids"||s==="box"?(a+=lo(48,114,200,5,[156],s==="box"?10:7),a+=lo(152,114,200,5,[156],s==="box"?10:7)):s==="locs"&&(a+=tl(46,116,210,4.6)+tl(154,116,210,4.6)),a+rs()}if(s==="sidebraid"){const r="M40 108 Q36 36 100 32 Q164 36 160 100 Q140 78 100 70 Q70 80 40 108 Z";return as+`<path d="${r}" fill="var(--hair)" ${D(3.2)}/>${Ht(r,t,n)}${Hn(["M70 46 Q86 60 96 74","M120 44 Q136 58 146 74"])}${lo(150,100,210,5.6,[168],7)}${rs()}`}if(s==="crown"){const r="M40 106 Q36 36 100 32 Q164 36 160 106 Q150 80 100 74 Q50 80 40 106 Z";let a="";for(let l=0;l<7;l++){const c=58+l*14;a+=`<path d="M${c} 58 Q${c+7} 46 ${c+14} 58" fill="none" stroke="var(--hair-shade)" stroke-width="3.2" stroke-linecap="round"/>`}return as+`<path d="${r}" fill="var(--hair)" ${D(3.2)}/>${Ht(r,t,n)}${a}${rs()}`}if(s==="pony"||s==="sidepony"||s==="halfup"||s==="pigtails"){const r=s==="sidepony"?"M40 108 Q34 36 100 32 Q166 34 160 108 Q150 86 120 78 Q90 90 60 74 Q48 90 40 108 Z":"M40 108 Q34 34 100 32 Q166 34 160 108 Q156 84 144 72 Q128 86 104 80 Q86 78 72 68 Q60 84 48 84 Q42 94 40 108 Z";let a=as+`<path d="${r}" fill="var(--hair)" ${D(3.2)}/>${Ht(r,t,n)}`;return a+=`<path d="M40 104 Q36 120 44 132 Q46 116 50 106 Z" fill="var(--hair)" ${D(2.4)}/><path d="M160 104 Q164 120 156 132 Q154 116 150 106 Z" fill="var(--hair)" ${D(2.4)}/>`,a+=Hn(["M70 46 Q90 60 104 74","M128 46 Q140 60 146 74","M96 40 Q110 56 116 66"]),a+=zi(["M76 42 Q92 52 100 62"]),a+rs()}if(s==="buns"||s==="topbun"||s==="lowbun"){const r=s==="topbun"?"M44 108 Q40 50 100 46 Q160 50 156 108 Q148 82 100 74 Q52 82 44 108 Z":"M40 106 Q36 36 100 32 Q164 36 160 106 Q152 80 138 70 Q126 80 112 76 Q104 82 100 74 Q96 82 88 76 Q74 80 62 70 Q48 80 40 106 Z";let a=as+`<path d="${r}" fill="var(--hair)" ${D(3.2)}/>${Ht(r,t,n)}`;if(a+=Hn(["M80 42 Q72 56 68 68","M120 42 Q128 56 132 68","M100 36 Q98 56 100 70","M90 38 Q84 56 86 72","M110 38 Q116 56 114 72"]),a+=zi(["M86 38 Q80 46 78 54","M114 38 Q120 46 122 54"]),s==="buns")for(const[l,c]of[[42,1],[158,-1]]){const d=`M${l} 100 q${-8*c} 14 ${-2*c} 24 q${5*c} 8 ${-1*c} 14`;a+=`<path d="${d}" fill="none" stroke="${ks}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="var(--hair)" stroke-width="3.6" stroke-linecap="round"/>`}return a+rs()}if(s==="long"||s==="wavy"||s==="bob"){const r=e==="sidebangs"||e==="wavybob"?"M38 108 Q34 40 70 36 Q100 34 112 48 Q90 70 48 78 Q36 90 38 108 Z M112 48 Q140 36 164 50 Q166 100 150 108 Q130 80 112 70 Z":"M40 108 Q34 36 100 32 Q166 36 160 108 Q152 78 128 68 Q112 78 100 60 Q88 78 72 68 Q48 78 40 108 Z";return as+`<path d="${r}" fill="var(--hair)" ${D(3.2)}/>${Ht(r,t,n)}${Hn(["M78 46 Q68 64 64 80","M122 46 Q132 64 136 80","M100 38 V64"])}${zi(["M88 40 Q80 50 76 60"])}${rs()}`}if(s==="pixie"){const r="M48 104 Q44 48 100 40 Q140 46 150 78 Q156 100 140 108 Q120 86 100 90 Q70 84 52 104 Z";return as+`<path d="${r}" fill="var(--hair)" ${D(3.2)}/>${Ht(r,t,n)}${Hn(["M70 56 Q86 70 96 84","M118 52 Q132 66 138 82"])}${rs()}`}const i="M46 106 Q42 46 100 38 Q158 46 154 106 Q140 80 100 76 Q60 80 46 106 Z";return as+`<path d="${i}" fill="var(--hair)" ${D(3.2)}/>${Ht(i,t,n)}${o}${rs()}`}const oi="var(--line)";function dp(e){return Math.abs(e.legL)>=40||Math.abs(e.legR)>=40}function ko(e,t,n,s=[]){const o=s.map(i=>`<path d="${i}" fill="none" stroke="#3a1d3c" stroke-width="2.4" stroke-linecap="round" opacity=".22"/>`).join("");return(n?`<path d="${e}" fill="url(#${t}c)"/>`:"")+o}function qd(e,t,n){const s=(n+7).toFixed(1);return`<path d="${e}" fill="none" stroke="${oi}" stroke-width="${s}" stroke-linecap="round"/><path d="${e}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round"/>`}function fp(e,t,n){return Cs("arm",e,t,n).replace('class="arm ','class="arm sleeve ')}function Sa(e,t,n=!1){const[s,o]=Xt[e],i=e==="l"?-1:1;let r=qd(`M${s} ${o} L${s+7*i} ${o+20}`,"var(--top)",22);return n&&(r+=`<path d="M${s+7*i-12} ${o+17} H${s+7*i+12}" stroke="var(--top-trim)" stroke-width="4" stroke-linecap="round" opacity=".9" transform="rotate(${-18*i} ${s+7*i} ${o+17})"/>`),fp(e,r,t)}function Ji(e,t,n=!0){const[s,o]=Xt[e],[i,r]=$n[e],a=e==="l"?-1:1,l=(s+i)/2+6*a;let c=qd(`M${s-2*a} ${o-2} Q${l} ${(o+r)/2-6} ${i-a} ${r-16}`,"var(--top)",21);return n&&(c+=qd(`M${i-3*a} ${r-17} L${i-a} ${r-13}`,"var(--top-trim)",20)),fp(e,c,t)}function Fd(e,t,n=!1){const[s,o]=Xt[e],i=e==="l"?-1:1,r=s+4*i,a=o+8;let l=`<path d="${Nd(r,a,13,9,3.2)}" fill="var(--top)" ${D(2.8)}/>`;return l+=`<ellipse cx="${r-4*i}" cy="${a-5}" rx="5" ry="3" fill="#fff" opacity=".45"/>`,n&&(l+=`<path d="M${r-11} ${a+13} ${Xl(r-11,r+11,a+13,4,3)}" fill="none" stroke="#fff" stroke-width="2.4"/>`),fp(e,l,t)}function Kt(e,t){return e("l",t)+e("r",t)}const hu="M66 168 Q72 158 92 158 H108 Q128 158 134 168 L136 228 Q100 236 64 228 Z";function eo(e,t,n,s,o,i,r="",a=[],l=!1){const c=`<path d="${t}" fill="var(--top)" ${D(3)}/>${ko(t,s,o,a)}${r}`;return`<g class="shirt" data-hem="${i}">${l?c+n:n+c}</g>`}function o7(e,t,n,s,o){if(t.dress)return"";const i=t.top;if(i==="hoodie"){const l="M66 168 Q72 158 92 158 H108 Q128 158 134 168 L139 230 Q100 240 61 230 Z",c=`<path d="M120 162 Q132 164 134 170 L139 230 Q128 233 123 233 Z" ${yt}/><path d="M72 172 Q76 164 86 163" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".38"/><path d="M78 159 Q100 182 122 159 Q120 152 100 152 Q80 152 78 159 Z" fill="var(--top-trim)" ${D(2.8)}/><path d="M92 172 v18 M108 172 v18" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="92" cy="191" r="2.6" fill="#fff" ${D(1.8)}/><circle cx="108" cy="191" r="2.6" fill="#fff" ${D(1.8)}/><path d="M78 202 H122 L127 222 H73 Z" fill="var(--top)" ${D(2.6)}/><path d="M78 202 H122 L124 210 H76 Z" ${yt}/><path d="M61 226 Q100 236 139 226 L139 234 Q100 244 61 234 Z" fill="var(--top-trim)" ${D(2.8)}/>`;return eo(e,l,Kt(Ji,e),n,s,o,c,["M74 196 q-2 12 2 22","M126 190 q2 14 0 26"])}if(i==="stripes"||i==="jersey"){const l="M68 168 Q74 158 92 158 H108 Q126 158 132 168 L135 232 Q100 238 65 232 Z",c=`${n}st`,d=i==="jersey"?'<path d="M70 176 H130 L128 188 H72 Z" fill="var(--top-trim)"/><path d="M68 210 H132 L130 222 H70 Z" fill="var(--top-trim)"/>':[166,179,192,205,218,231].map(y=>`<rect x="60" y="${y}" width="80" height="6" fill="var(--top-trim)"/>`).join(""),f=i==="jersey"?'<path d="M86 160 L100 176 L114 160" fill="none" stroke="var(--top-trim)" stroke-width="5"/>':'<path d="M84 159 Q100 172 116 159" fill="none" stroke="var(--top-trim)" stroke-width="5"/>',h=s?`<path d="${l}" fill="url(#${n}c)"/>`:"";return`<g class="shirt" data-hem="${o}"><defs><clipPath id="${c}"><path d="${l}"/></clipPath></defs>${Kt(y=>Sa(y,e,!0),e)}<path d="${l}" fill="var(--top)"/><g clip-path="url(#${c})">${h}<path d="M118 160 L135 168 L138 236 H120 Z" ${yt}/>${d}</g><path d="${l}" fill="none" ${D(3)}/>${f}<path d="M78 198 q-2 12 1 24" fill="none" stroke="#3a1d3c" stroke-width="2.4" stroke-linecap="round" opacity=".22"/><path d="M122 190 q2 14 0 28" fill="none" stroke="#3a1d3c" stroke-width="2.4" stroke-linecap="round" opacity=".22"/></g>`}if(i==="sweater"||i==="cardigan"){const l=i==="cardigan"?"M68 168 Q74 158 92 158 H108 Q126 158 132 168 L134 232 H108 L100 210 L92 232 H66 Z":"M66 168 Q72 158 92 158 H108 Q128 158 134 168 L136 234 Q100 242 64 234 Z",c=`<path d="M118 166 L134 174 L136 230 Q120 236 112 228 Z" ${yt}/><path d="M74 176 Q78 168 86 166" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/><path d="M64 226 Q100 236 136 226" fill="none" stroke="var(--top-trim)" stroke-width="6" stroke-linecap="round"/>`,d=i==="cardigan"?[186,202,218].map(f=>`<circle cx="100" cy="${f}" r="2.4" fill="var(--top-trim)" ${D(1.4)}/>`).join(""):"";return eo(e,l,Kt(Ji,e),n,s,o,c+d,["M80 190 q-2 16 0 28","M120 188 q2 16 0 30"])}if(i==="tank"||i==="bib"){const l=i==="bib"?"M78 168 H122 L126 228 H74 Z":"M78 168 Q86 160 96 164 H104 Q114 160 122 168 L128 226 H72 Z",c=`<path d="M110 172 H126 L128 226 H114 Z" ${yt}/><path d="M82 176 Q84 168 92 166" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".35"/>`,d=i==="bib"?`${c}<path d="M86 150 L78 168 M114 150 L122 168" stroke="${oi}" stroke-width="8" stroke-linecap="round"/><path d="M86 150 L78 168 M114 150 L122 168" stroke="var(--top)" stroke-width="4.5" stroke-linecap="round"/><rect x="90" y="176" width="20" height="16" rx="3" fill="var(--top-trim)" ${D(1.6)}/>`:`${c}<path d="M84 166 Q100 176 116 166" fill="none" stroke="var(--top-trim)" stroke-width="4"/>`;return eo(e,l,"",n,s,o,d,["M88 190 q2 14 0 24"])}if(i==="puff"||i==="ruffle"){const l="M70 168 Q76 158 92 158 H108 Q124 158 130 168 L132 222 H68 Z",c=`<path d="M100 172 l-8 -5 v10 z M100 172 l8 -5 v10 z" fill="var(--top-trim)" ${D(1.8)}/><path d="M97 174 l-4 10 M103 174 l4 10" stroke="var(--top-trim)" stroke-width="2.6" stroke-linecap="round"/>`,d=(i==="ruffle"?`<path d="M68 166 Q74 178 82 166 Q90 180 100 166 Q110 180 118 166 Q126 180 132 166" fill="var(--top-trim)" ${D(2)}/>`:c)+`<path d="M118 162 Q128 164 130 170 L132 222 H120 Z" ${yt}/><path d="M74 176 Q76 168 84 166" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".38"/>`;return eo(e,l,Kt(Fd,e),n,s,o,d,["M86 190 q2 10 0 20","M116 188 q-2 12 0 22"],!0)}if(i==="button"){const l=hu,c=[180,196,212].map(f=>`<circle cx="100" cy="${f}" r="2.6" fill="#fff" ${D(1.6)}/>`).join(""),d=`<path d="M118 168 L134 176 L136 228 Q118 234 112 224 Z" ${yt}/><path d="M74 176 Q78 168 86 166" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/><path d="M100 164 V226" stroke="#fff" stroke-width="2" opacity=".7"/>${c}<path d="M82 160 Q100 172 118 160" fill="var(--top)" ${D(2.2)}/>`;return eo(e,l,Kt(f=>Sa(f,e,!1),e),n,s,o,d,["M78 196 q-1 12 2 20"])}if(i==="raincoat"){const l="M62 168 Q70 156 92 156 H108 Q130 156 138 168 L146 240 Q100 252 54 240 Z",c=`<path d="M120 164 L142 176 L146 236 Q124 244 116 232 Z" ${yt}/><path d="M72 176 Q76 166 88 164" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/><path d="M70 156 Q100 176 130 156" fill="none" stroke="var(--top-trim)" stroke-width="6"/><circle cx="100" cy="196" r="4" fill="var(--top-trim)" ${D(1.8)}/><path d="M78 214 H122" stroke="var(--top-trim)" stroke-width="4" stroke-linecap="round"/>`;return eo(e,l,Kt(Ji,e),n,s,o,c,["M76 190 q-4 18 -2 36","M124 188 q4 18 2 36"])}const r=hu,a=`<path d="M118 168 L134 176 L136 228 Q118 234 112 224 Z" ${yt}/><path d="M84 160 Q100 172 116 160" fill="none" stroke="var(--top-trim)" stroke-width="5"/><path d="M74 176 Q78 168 86 166" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".38"/>`;return eo(e,r,Kt(l=>Sa(l,e,!1),e),n,s,o,a,["M78 196 q-2 12 1 22","M122 194 q2 14 -1 24"])}function uu(e,t,n,s,o,i=!1,r=16){const a=e==="l"?88:112,l=e==="l"?-1:1,c=`M${a-r/2} 226 Q${a-r/2+l} ${n-20} ${a-r/2+2*l} ${n} H${a+r/2} Q${a+r/2} ${n-30} ${a+r/2-l} 226 Z`;let d=`<path d="${c}" fill="var(--bottom)" ${D(2.8)}/>`;return d+=ko(c,s,o,[`M${a-4*l} 240 Q${a} ${(226+n)/2} ${a+3*l} ${n-14}`]),e==="r"?d+=`<path d="M${a+1} 230 H${a+r/2} L${a+r/2} ${n} H${a+4} Z" ${yt}/>`:d+=`<path d="M${a-2} 238 Q${a-6} ${(226+n)/2} ${a-2} ${n-10}" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".3"/>`,i&&(d+=`<path d="M${a-r/2-1} ${n-8} H${a+r/2+1} V${n+1} H${a-r/2-1} Z" fill="var(--bottom-trim)" ${D(2)}/>`),Cs("leg",e,d,t)}function i7(e,t,n,s){if(t.dress)return'<g data-layer="bottom"></g>';const o=t.bottom;if(dp(e)&&(o==="skirt"||o==="tutu"||o==="overalls"))return`<g data-layer="bottom"><path class="skirt" d="${o==="tutu"?"M52 216 H148 L160 248 Q100 260 40 248 Z":"M62 218 H138 L152 252 Q100 264 48 252 Z"}" fill="var(--bottom)" ${D(3)}/></g>`;if(o==="skirt"){const h="M68 222 H132 L146 262 Q100 274 54 262 Z";return`<g data-layer="bottom"><path class="skirt" d="${h}" fill="var(--bottom)" ${D(3)}/>${ko(h,n,s,["M82 234 L76 258","M100 232 V266","M118 234 L126 258"])}<path d="M114 224 H132 L146 262 Q130 268 118 266 Z" ${yt}/><path d="M72 228 Q66 246 64 258" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".3"/><path d="M84 236 v10 M116 236 v10" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3" opacity=".55"/></g>`}if(o==="tutu")return'<g data-layer="bottom"></g>';if(o==="overalls"){const h="M66 220 H134 L139 264 H106 L100 254 L94 264 H61 Z";return`<g data-layer="bottom"><g class="leg" style="transform-box:view-box;transform-origin:100px 238px"><path d="${h}" fill="var(--bottom)" ${D(3)}/>${ko(h,n,s,["M78 232 Q74 248 72 260","M122 230 Q128 248 132 260"])}<path d="M118 222 H134 L139 264 H122 Z" ${yt}/><path d="M64 258 H95 M105 258 H138" stroke="var(--bottom-trim)" stroke-width="4"/></g></g>`}const r=o==="shorts"?256:292,a=o==="joggers"||o==="jeans",l=o==="leggings"?12:o==="shorts"?18:16,c=uu("l",e,r,n,s,a,l)+uu("r",e,r,n,s,a,l),d=o==="jeans"?'<path d="M88 232 V286 M112 232 V286" stroke="#c9a24a" stroke-width="1.4" stroke-dasharray="2 3" opacity=".7"/>':"";return`<g data-layer="bottom">${`<path d="M70 220 H130 V230 H70 Z" fill="var(--bottom)" ${D(2.4)}/>`}${c}${d}</g>`}function r7(e,t,n,s){if(t.dress)return'<g data-layer="bottom-over"></g>';const o=t.bottom;if(o==="overalls"){const i="M78 180 H122 L124 228 H76 Z";return`<g data-layer="bottom-over"><path d="M80 176 L72 164 M120 176 L128 164" stroke="${oi}" stroke-width="12" stroke-linecap="round"/><path d="M80 176 L72 164 M120 176 L128 164" stroke="var(--bottom)" stroke-width="7.5" stroke-linecap="round"/><path d="${i}" fill="var(--bottom)" ${D(3)}/>${ko(i,n,s,["M86 200 q14 6 28 0"])}<path d="M88 190 H112 V206 Q100 212 88 206 Z" fill="var(--bottom-trim)" ${D(2.4)}/><circle cx="82" cy="186" r="3.6" fill="#fff" ${D(2)}/><circle cx="118" cy="186" r="3.6" fill="#fff" ${D(2)}/><path d="M66 222 H134 L135 230 H65 Z" fill="var(--bottom)" ${D(3)}/><path d="M108 180 H122 L124 228 H110 Z" ${yt}/><path d="M82 182 v12" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".4"/></g>`}if(o==="tutu"){if(dp(e))return`<g data-layer="bottom-over"><path class="skirt" d="M58 220 H142 L154 246 Q100 256 46 246 Z" fill="var(--bottom)" ${D(2.4)}/></g>`;let i="";const r=[[266,50,150,8],[256,56,144,7],[246,64,136,6]];for(let l=0;l<r.length;l++){const[c,d,f,h]=r[l],g=`M${d+8} ${c-22} H${f-8} L${f} ${c} ${Xl(f,d,c,6,h)} Z`;i+=`<path class="skirt" d="${g}" fill="var(--bottom)" ${D(2.4)}/>`,i+=`<path d="M${f-20} ${c-16} L${f-6} ${c-2}" fill="none" stroke="#3a1d3c" stroke-width="2.4" stroke-linecap="round" opacity=".2"/>`}const a="M66 214 H134 V224 H66 Z";return`<g data-layer="bottom-over">${i}<path d="${a}" fill="var(--bottom-trim)" ${D(2.6)}/>${ko(a,n,s)}</g>`}return'<g data-layer="bottom-over"></g>'}function gu(e,t){return`<path d="M${e} ${t+2} c-3 -5 -9 -1 -5 3 l5 4 l5 -4 c4 -4 -2 -8 -5 -3z" fill="var(--top-trim)" opacity=".85"/>`}function a7(e,t,n,s,o){const i=t.dress;if(!i)return"";const r=`${n}dr`;let a="M72 210 H128 L150 268 Q100 282 50 268 Z",l="M72 168 Q78 158 94 158 H106 Q122 158 128 168 L130 214 H70 Z",c="",d=Kt(y=>Fd(y,e,!0),e),f=!0;i==="sundress"?(a="M76 214 H124 L140 266 Q100 276 60 266 Z",c='<path d="M78 166 Q100 180 122 166" fill="none" stroke="var(--top-trim)" stroke-width="5"/>',d="",f=!1):i==="party"?c=[[64,236],[86,228],[108,234],[130,242],[76,254],[100,250],[122,258],[92,188]].map(([b,$])=>gu(b,$)).join("")+`<path d="M100 214 l-10 -6 v12 z M100 214 l10 -6 v12 z" fill="var(--top-trim)" ${D(1.8)}/><path d="M52 262 Q100 276 148 262" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="1 5" opacity=".85"/>`:i==="pinafore"?(l="M80 176 H120 L122 214 H78 Z",c='<path d="M86 158 L80 178 M114 158 L120 178" stroke="var(--top)" stroke-width="5" stroke-linecap="round"/>',d="",f=!1,a="M74 212 H126 L142 264 Q100 274 58 264 Z"):i==="jumper"?(c=`<path d="M84 160 Q100 174 116 160" fill="var(--top-trim)" ${D(2)}/>`,d=Kt(y=>Sa(y,e,!0),e),f=!1):i==="ballet"?(a="M78 214 H122 L132 250 Q100 258 68 250 Z",c=`<path d="M70 248 ${Xl(70,130,248,5,5)}" fill="none" stroke="#fff" stroke-width="2"/>`,d=Kt(Fd,e)):i==="nightgown"?(a="M80 214 H120 L132 270 Q100 278 68 270 Z",c='<path d="M88 164 Q100 176 112 164" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>',d=Kt(Ji,e),f=!1):i==="raindress"?(a="M70 212 H130 L148 268 Q100 280 52 268 Z",c='<path d="M76 168 Q100 186 124 168" fill="none" stroke="var(--top-trim)" stroke-width="5"/><circle cx="100" cy="198" r="3.4" fill="var(--top-trim)"/>',d=Kt(Ji,e),f=!1):(a="M70 214 H130 L152 266 Q100 280 48 266 Z",l="M70 168 Q76 158 92 158 H108 Q124 158 130 168 L131 216 H69 Z",c=[[66,236],[86,228],[110,232],[132,240],[76,254],[100,248],[124,258],[56,260],[144,262],[96,266],[84,182],[114,190],[100,200]].map(([b,$])=>gu(b,$)).join("")+`<path d="M112 214 H130 L152 266 Q138 271 128 272 Z" ${yt}/><path d="M118 162 L130 168 L131 216 H120 Z" ${yt}/><path d="M50 262 Q100 276 150 262" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round" opacity=".9"/><path d="M60 226 Q56 244 54 258" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".3"/><path d="M68 210 H132 V220 H68 Z" fill="var(--top-trim)" ${D(2.6)}/><path d="M100 215 l-13 -8 v16 z M100 215 l13 -8 v16 z" fill="var(--top-trim)" ${D(2.2)}/><circle cx="100" cy="215" r="3.6" fill="var(--top-trim)" ${D(2)}/><path d="M97 218 l-5 14 M103 218 l5 14" stroke="var(--top-trim)" stroke-width="3" stroke-linecap="round"/><path d="M80 158 Q78 172 94 170 Q99 166 100 162 Q101 166 106 170 Q122 172 120 158 Q100 164 80 158 Z" fill="#fff" ${D(2.4)}/>`),dp(e)&&(a="M68 214 H132 L150 250 Q100 262 50 250 Z");const h=`${a} ${l}`,g=`<path class="skirt" d="${a}" fill="var(--top)" ${D(3)}/><path d="${l}" fill="var(--top)" ${D(3)}/><g clip-path="url(#${r})">${ko(h,n,s,["M80 226 Q74 248 70 266","M120 226 Q126 248 130 266"])}${c}</g>`;return`<g class="shirt" data-hem="${o}"><defs><clipPath id="${r}"><path d="${h}"/></clipPath></defs>${f?g+d:d+g}</g>`}function l7(e,t,n,s){const o=e==="l"?`<g transform="translate(${2*s} 0) scale(-1 1)">${n}</g>`:n;return Cs("leg",e,o,t)}function c7(e,t){const n=t.shoes;let s="";for(const o of["l","r"]){const i=o==="l"?87:113;let r="";if(n==="sneakers"||n==="lightup"){const a=n==="lightup"?`<circle cx="${i-4}" cy="292" r="2.2" fill="#ff8fab"/><circle cx="${i+4}" cy="296" r="2.2" fill="#8ecae6"/><circle cx="${i}" cy="300" r="2" fill="#ffd166"/>`:"";r=`<path d="M${i} 270 V286" fill="none" stroke="var(--sock)" stroke-width="16" stroke-linecap="round"/><path d="M${i-14} 296 Q${i-14} 284 ${i} 284 Q${i+14} 284 ${i+16} 296 Q${i+22} 298 ${i+22} 304 Q${i+22} 310 ${i+12} 310 H${i-14} Q${i-18} 310 ${i-16} 302 Z" fill="var(--shoe)" ${D(2.8)}/><path d="M${i-12} 304 H${i+18}" stroke="var(--shoe-trim)" stroke-width="3.5" stroke-linecap="round"/><path d="M${i-6} 290 l5 2 M${i-6} 295 l6 2" stroke="${oi}" stroke-width="1.8" stroke-linecap="round"/>${a}`}else if(n==="boots"||n==="rainboots"){const a=n==="rainboots"?248:258,l=n==="boots"?[[-6,272],[5,268],[-2,284],[7,290],[-8,294]].map(([c,d])=>`<circle cx="${i+c}" cy="${d}" r="2.6" fill="#fff" opacity=".9"/>`).join(""):"";r=`<path d="M${i-14} ${a} H${i+14} V296 Q${i+22} 298 ${i+22} 304 Q${i+22} 310 ${i+10} 310 H${i-14} Q${i-18} 310 ${i-16} 302 Z" fill="var(--shoe)" ${D(2.8)}/><path d="M${i-16} ${a-4} H${i+16} V${a+8} H${i-16} Z" fill="var(--shoe)" ${D(2.6)}/>`+l+(n==="rainboots"?`<path d="M${i-12} ${a+16} H${i+12}" stroke="var(--shoe-trim)" stroke-width="4" stroke-linecap="round"/>`:`<path d="M${i-6} ${a+14} V292" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".45"/>`)}else n==="maryjanes"?r=`<path d="M${i} 266 V290" fill="none" stroke="var(--sock)" stroke-width="15" stroke-linecap="round"/><path d="M${i-12} 274 ${Xl(i-12,i+12,274,4,4)} L${i+12} 268 H${i-12} Z" fill="var(--sock)" ${D(2)}/><path d="M${i-13} 298 Q${i-13} 290 ${i} 290 Q${i+13} 290 ${i+14} 298 Q${i+20} 300 ${i+20} 304 Q${i+20} 309 ${i+8} 309 H${i-12} Q${i-16} 309 ${i-14} 302 Z" fill="var(--shoe)" ${D(2.8)}/><path d="M${i-10} 294 H${i+12}" stroke="${oi}" stroke-width="2"/><circle cx="${i+8}" cy="294" r="2.2" fill="var(--acc)"/>`:n==="sandals"?r=`<path d="M${i-12} 298 Q${i-12} 286 ${i} 286 Q${i+12} 286 ${i+14} 296 Q${i+18} 298 ${i+18} 302 Q${i+18} 306 ${i+8} 306 H${i-12} Q${i-16} 306 ${i-14} 300 Z" fill="var(--skin)" ${D(2.4)}/><path d="M${i-14} 304 H${i+18}" stroke="var(--shoe)" stroke-width="5" stroke-linecap="round"/><path d="M${i-8} 292 H${i+10} M${i+2} 300 L${i+8} 290" stroke="var(--shoe)" stroke-width="4" stroke-linecap="round"/><circle cx="${i+2}" cy="293" r="3" fill="var(--shoe-trim)" ${D(1.4)}/>`:n==="slippers"?r=`<path d="M${i-14} 292 Q${i-14} 280 ${i} 278 Q${i+16} 280 ${i+18} 294 Q${i+22} 296 ${i+20} 304 H${i-14} Q${i-18} 304 ${i-16} 296 Z" fill="var(--shoe)" ${D(2.8)}/><path d="M${i-6} 286 q6 -4 12 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>`:r=`<ellipse cx="${i+2}" cy="304" rx="16" ry="7" fill="var(--shoe)" ${D(2.6)}/>`;s+=l7(o,e,r,i)}return`<g data-layer="shoes">${s}</g>`}const Jm=new Set(["cap","beanie","sunhat"]),d7=new Set(["catears","earmuffs"]);function fi(e){return e==="afro"?28:e==="topbun"?20:e==="puffs"||e==="coily"?16:e==="buns"||e==="curlybob"?12:e==="long"||e==="wavy"||e==="wavybob"?8:0}function Ei(e,t,n){if(!Jm.has(t)&&!d7.has(t))return n;const s=fi(e);return s?`<g data-hat="${t}" transform="translate(0 ${T(-s)})">${n}</g>`:n}function f7(e,t,n){let s="";for(let l=0;l<n.length;l++)Jm.has(n[l])&&(s=n[l]);if(!s)return"";const o=fi(t),i=(s==="beanie"?58:s==="cap"?64:62)-o,r=Math.min(70,i),a=t==="afro"||t==="puffs"||t==="coily"?92:78;return`<mask id="${e}hm" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" data-brim="${T(r)}"><rect x="-30" y="-50" width="260" height="420" fill="#fff"/><rect x="${T(100-a)}" y="-50" width="${T(a*2)}" height="${T(r+50)}" fill="#000"/></mask>`}function Hc(e,t,n){return`<g transform="translate(${e} ${t}) scale(${n})"><path d="M0 0 C-8 -14 -30 -14 -28 0 C-30 14 -8 14 0 0 Z" fill="var(--acc)" ${D(2.6)}/><path d="M0 0 C8 -14 30 -14 28 0 C30 14 8 14 0 0 Z" fill="var(--acc)" ${D(2.6)}/><rect x="-6" y="-7" width="12" height="14" rx="4" fill="var(--acc2)" ${D(2.2)}/></g>`}function p7(e){return`<g data-layer="accessory">${e.acc.map(n=>n==="glasses"?'<circle cx="76" cy="113" r="18" fill="#fff" opacity=".12"/><circle cx="124" cy="113" r="18" fill="#fff" opacity=".12"/><circle cx="76" cy="113" r="18" fill="none" stroke="var(--frame)" stroke-width="3.4"/><circle cx="124" cy="113" r="18" fill="none" stroke="var(--frame)" stroke-width="3.4"/><path d="M94 110 H106" stroke="var(--frame)" stroke-width="3.2"/><path d="M58 108 L42 104 M142 108 L158 104" stroke="var(--frame)" stroke-width="3.2" stroke-linecap="round"/>':n==="square"?'<rect x="58" y="98" width="34" height="28" rx="6" fill="#fff" opacity=".1" stroke="var(--frame)" stroke-width="3.4"/><rect x="108" y="98" width="34" height="28" rx="6" fill="#fff" opacity=".1" stroke="var(--frame)" stroke-width="3.4"/><path d="M92 112 H108" stroke="var(--frame)" stroke-width="3.2"/>':n==="sunnies"?'<path d="M56 104 H94 Q96 122 76 122 Q56 122 56 104 Z" fill="#3a2a40" opacity=".72" stroke="var(--frame)" stroke-width="3"/><path d="M106 104 H144 Q146 122 124 122 Q104 122 106 104 Z" fill="#3a2a40" opacity=".72" stroke="var(--frame)" stroke-width="3"/><path d="M94 110 H106" stroke="var(--frame)" stroke-width="3"/>':n==="bow"?Hc(100,78,.7):n==="bigbow"?Hc(100,70,1.15):n==="headband"?`<path d="M40 96 Q42 40 100 34 Q158 40 160 96" fill="none" stroke="${oi}" stroke-width="12" stroke-linecap="round"/><path d="M40 96 Q42 40 100 34 Q158 40 160 96" fill="none" stroke="var(--acc)" stroke-width="7" stroke-linecap="round"/>${Hc(100,32,.85)}`:n==="flower"?`<g transform="translate(138 78)">${[0,60,120,180,240,300].map(s=>`<ellipse cx="0" cy="-8" rx="5" ry="8" fill="var(--acc)" ${D(1.6)} transform="rotate(${s})"/>`).join("")}<circle r="4.5" fill="var(--acc2)" ${D(1.6)}/></g>`:n==="cap"?Ei(e.hair,"cap",`<path d="M54 64 Q56 20 100 16 Q144 20 146 64 Q128 54 100 56 Q72 54 54 64 Z" fill="var(--acc)" ${D(3)}/><path d="M48 56 Q100 66 152 56 L156 62 Q100 70 44 62 Z" fill="var(--acc)" ${D(3)}/><circle cx="100" cy="18" r="4.5" fill="#fff" ${D(2)}/>`):n==="beanie"?Ei(e.hair,"beanie",`<path d="M50 66 Q48 14 100 8 Q152 14 150 66 Q128 56 100 58 Q72 56 50 66 Z" fill="var(--acc)" ${D(3)}/><path d="M50 58 H150" stroke="var(--acc2)" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="8" r="7" fill="var(--acc2)" ${D(2.4)}/>`):n==="sunhat"?Ei(e.hair,"sunhat",`<path d="M66 56 Q68 22 100 18 Q132 22 134 56 Q118 48 100 50 Q82 48 66 56 Z" fill="var(--acc)" ${D(3)}/><path d="M18 56 Q100 68 182 56 Q170 64 100 66 Q30 64 18 56 Z" fill="var(--acc)" ${D(3)}/><path d="M72 46 Q100 38 128 46" fill="none" stroke="var(--acc2)" stroke-width="4"/>`):n==="catears"?Ei(e.hair,"catears",`<path d="M58 62 L70 18 L86 60 Z" fill="var(--acc)" ${D(2.6)}/><path d="M114 60 L130 18 L142 62 Z" fill="var(--acc)" ${D(2.6)}/><path d="M64 54 L72 30 L80 52 Z" fill="var(--acc2)"/><path d="M120 52 L128 30 L136 54 Z" fill="var(--acc2)"/>`):n==="earmuffs"?Ei(e.hair,"earmuffs",`<path d="M44 68 Q48 26 100 22 Q152 26 156 68" fill="none" stroke="var(--acc)" stroke-width="6"/><circle cx="34" cy="86" r="14" fill="var(--acc)" ${D(2.8)}/><circle cx="166" cy="86" r="14" fill="var(--acc)" ${D(2.8)}/><circle cx="34" cy="86" r="6" fill="var(--acc2)"/><circle cx="166" cy="86" r="6" fill="var(--acc2)"/>`):"").join("")}</g>`}const nl="var(--line)",jd="#f7f3ee",Si="#3d3150",ra="#f7f1e8",yr="#4a2f5e",er="#2f2433";function pp(e,t,n){return`<path d="${e}" fill="none" stroke="${nl}" stroke-width="${T(n+7)}" stroke-linecap="round"/><path d="${e}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round"/>`}function h7(e){const[t,n]=Xt[e],[s,o]=$n[e],i=e==="l"?-1:1,r=(t+s)/2+6*i;return`M${t-2*i} ${n-2} Q${r} ${(n+o)/2-6} ${s-i} ${o-16}`}function e1(e,t,n){return["l","r"].map(s=>{const o=pp(h7(s),e,21)+(n?n(s):"");return Cs("arm",s,o,t).replace('class="arm ','class="arm sleeve ')}).join("")}function t1(e,t,n){return["l","r"].map(s=>{const o=s==="l"?-1:1,i=s==="l"?88:112,r=pp(`M${i} 238 L${i+o} 280`,e,24)+(n?n(s,i):"");return Cs("leg",s,r,t)}).join("")}const n1="M70 168 Q74 160 92 160 H108 Q126 160 130 168 L134 236 Q100 244 66 236 Z";function pi(e,t){return t.hip?`<g transform="rotate(${T(t.hip)} 100 238)">${e}</g>`:e}function u7(e,t){const n="#ffd166",s=`<path d="${n1}" fill="${n}" ${D(3)}/>`,o=`<path d="M78 188 H122 V232 H78 Z" fill="${e}" ${D(2.8)}/><path d="M88 200 H112 V216 Q100 220 88 216 Z" fill="none" stroke="#3a1d3c" stroke-width="2.4" opacity=".3" stroke-linejoin="round"/><path d="M74 166 L82 190 M126 166 L118 190" stroke="${nl}" stroke-width="10" stroke-linecap="round"/><path d="M74 166 L82 190 M126 166 L118 190" stroke="${e}" stroke-width="5.5" stroke-linecap="round"/><circle cx="82" cy="192" r="4" fill="#c9ced6" ${D(1.6)}/><circle cx="118" cy="192" r="4" fill="#c9ced6" ${D(1.6)}/>`,i=`<path d="M66 228 H134 L136 248 Q100 256 64 248 Z" fill="${e}" ${D(3)}/>`,r=e1(n,t,l=>{const[c,d]=$n[l];return`<path d="M${c-9} ${d-12} h18" stroke="#3a1d3c" stroke-width="2" opacity=".25" stroke-linecap="round"/>`});return{back:"",over:t1(e,t,(l,c)=>`<path d="M${c-11} 276 h22" stroke="#3a1d3c" stroke-width="2.4" opacity=".25" stroke-linecap="round"/>`)+pi(r+s+i+o,t),head:"",sleeve:n}}function g7(e){const t=70-Math.min(10,fi(e)/2),n=`<path d="M38 ${t+10} Q100 ${t-8} 162 ${t+10}" fill="none" stroke="${nl}" stroke-width="13" stroke-linecap="round"/><path d="M38 ${t+10} Q100 ${t-8} 162 ${t+10}" fill="none" stroke="#6b6f7a" stroke-width="7.5" stroke-linecap="round"/>`,s=o=>`<circle cx="${o}" cy="${t}" r="17" fill="#c9ced6" ${D(3)}/><circle cx="${o}" cy="${t}" r="10.5" fill="#bfe3f2" ${D(2)}/><path d="M${o-5} ${t-4} q3 -4 8 -3" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`;return`<g data-costume-part="goggles">${n}${s(80)}${s(120)}<path d="M96 ${t} h8" stroke="${nl}" stroke-width="5" stroke-linecap="round"/></g>`}function m7(e){const t=60-fi(e),n=Math.max(30,Math.min(56,t-4)),s=t-n;return`<g data-costume-part="witch-hat"><path d="M64 ${t-2} Q82 ${t-n*.45} 92 ${s+8} Q98 ${s-2} 114 ${s+4} Q104 ${s+10} 106 ${s+n*.4} L136 ${t-2} Z" fill="${yr}" ${D(3)}/><path d="M70 ${t-10} Q100 ${t-16} 130 ${t-10} L133 ${t-3} Q100 ${t-9} 67 ${t-3} Z" fill="#ff9f43" ${D(2.2)}/><path d="M24 ${t+2} Q100 ${t-16} 176 ${t+2} Q100 ${t+12} 24 ${t+2} Z" fill="${yr}" ${D(3)}/><path d="M118 ${t-24} l2.6 5.4 5.8 .8 -4.2 4 1 5.8 -5.2 -2.8 -5.2 2.8 1 -5.8 -4.2 -4 5.8 -.8 Z" fill="#ffd166" ${D(1.4)}/></g>`}function y7(e){const t=fi(e);return`<g data-costume-part="cat-ears" transform="translate(0 ${T(-t)})"><path d="M52 66 L64 20 L90 56 Z" fill="${er}" ${D(2.8)}/><path d="M110 56 L136 20 L148 66 Z" fill="${er}" ${D(2.8)}/><path d="M61 56 L66 34 L80 52 Z" fill="#f4a3c8"/><path d="M120 52 L134 34 L139 56 Z" fill="#f4a3c8"/><path d="M50 72 Q100 46 150 72" fill="none" stroke="${er}" stroke-width="6" stroke-linecap="round"/></g>`}function w7(e){return pi(`<g data-costume-part="cat-tail">${pp("M118 232 Q156 240 162 206 Q166 178 182 172",er,11)}<circle cx="182" cy="172" r="6" fill="${er}"/></g>`,e)}function b7(e){const t=[30,50,70,90,110,130,150,170];let n="";for(let i=t.length-1;i>0;i--)n+=` Q${t[i]-10} ${i%2?276:266} ${t[i-1]} 262`;const s=`M64 166 Q70 154 100 152 Q130 154 136 166 Q164 196 170 262${n} Q36 196 64 166 Z`;return{back:"",over:pi(`<g data-costume-part="ghost-sheet"><path d="${s}" fill="${jd}" ${D(3)}/><path d="M70 190 Q60 230 58 258 M130 190 Q140 230 142 258 M100 190 V250" fill="none" stroke="#3a1d3c" stroke-width="2.4" opacity=".12" stroke-linecap="round"/></g>`,e),head:"",sleeve:jd,coversArms:!0}}function v7(e){const n=30-Math.min(16,fi(e));return`<g data-costume-part="ghost-hood"><path d="${`M30 112 Q28 ${n} 100 ${n} Q172 ${n} 170 112 Q172 150 150 170 Q100 182 50 170 Q28 150 30 112 Z`} M54 116 Q54 76 100 74 Q146 76 146 116 Q146 152 100 156 Q54 152 54 116 Z" fill="${jd}" fill-rule="evenodd" ${D(3)}/><path d="M44 96 Q48 ${n+26} 84 ${n+12}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>`}function k7(e){const t=`<path d="${n1}" fill="${Si}" ${D(3)}/>`,n=`<g data-costume-part="ribs" fill="none" stroke="${ra}" stroke-linecap="round"><path d="M100 172 V226" stroke-width="6"/>`+[184,198,212].map((a,l)=>`<path d="M${80+l*2} ${a} Q90 ${a-5} 100 ${a}  M${120-l*2} ${a} Q110 ${a-5} 100 ${a}" stroke-width="5.5"/>`).join("")+'<path d="M86 232 Q100 224 114 232" stroke-width="6"/></g>',s=(a,l,c,d)=>`<path d="M${T(a)} ${T(l)} L${T(c)} ${T(d)}" stroke="${ra}" stroke-width="5" stroke-linecap="round"/><circle cx="${T(a)}" cy="${T(l)}" r="4" fill="${ra}"/><circle cx="${T(c)}" cy="${T(d)}" r="4" fill="${ra}"/>`,o=e1(Si,e,a=>{const[l,c]=Xt[a],[d,f]=$n[a];return s(l+(d-l)*.2,c+(f-c)*.2,l+(d-l)*.72,c+(f-c)*.72)}),i=`<path d="M66 230 H134 L136 248 Q100 256 64 248 Z" fill="${Si}" ${D(3)}/>`;return{back:"",over:t1(Si,e,(a,l)=>s(l,246,l+(a==="l"?-1:1),274))+pi(o+i+t+n,e),head:"",sleeve:Si}}function _7(e){const t=n=>{const s=o=>T(100+n*o);return`M${s(20)} 166 Q${s(60)} 168 ${s(84)} 186 Q${s(90)} 220 ${s(80)} 256 Q${s(68)} 244 ${s(58)} 256 Q${s(48)} 242 ${s(36)} 254 Q${s(28)} 240 ${s(14)} 250 Z`};return pi(`<g data-costume-part="bat-cape"><path d="${t(-1)}" fill="${yr}" ${D(3)}/><path d="${t(1)}" fill="${yr}" ${D(3)}/><path d="M40 190 Q44 220 52 240 M160 190 Q156 220 148 240" fill="none" stroke="#fff" stroke-width="2.4" opacity=".18" stroke-linecap="round"/></g>`,e)}function $7(e){return pi(`<g data-costume-part="bat-collar"><path d="M78 164 Q72 152 82 146 L92 160 Z M122 164 Q128 152 118 146 L108 160 Z" fill="${yr}" ${D(2.4)}/><circle cx="100" cy="166" r="5" fill="#ff9f43" ${D(1.8)}/></g>`,e)}function s1(e,t,n){const s={back:"",over:"",head:"",sleeve:null};if(e.indexOf("helper-")===0){const o=Na[e.slice(7)]??Na.yellow;return{...u7(o,t),head:g7(n)}}return e==="witch"?{...s,head:m7(n)}:e==="cat"?{...s,back:w7(t),head:y7(n)}:e==="ghost"?{...b7(t),head:v7(n)}:e==="skeleton"?k7(t):e==="bat"?{...s,back:_7(t),over:$7(t)}:s}const x7=[{hip:1.5,head:4,armL:3,armR:-2,legL:0,legR:-3,legLLift:0,legRLift:0},{hip:-2,head:-5,armL:1,armR:-7,legL:4,legR:0,legLLift:2,legRLift:0},{hip:0,head:3,armL:2,armR:-2,legL:0,legR:0,legLLift:0,legRLift:0},{hip:-1.5,head:-4,armL:4,armR:-1,legL:5,legR:0,legLLift:3,legRLift:0}],M7={puffs:0,afro:0,pony:1,sidepony:1,pigtails:1,halfup:1,braids:2,boxbraids:2,locs:2,sidebraid:2,crown:2,buns:3,topbun:3,lowbun:3};function hp(e){const t=e.hair||"buns";let n=M7[t];if(n===void 0){let s=0;for(let o=0;o<t.length;o++)s=(s+t.charCodeAt(o))%4;n=s}return x7[n]}function L7(e){const t=(n,s,o,i,r)=>{const a=Ud(n,s,o,i,r),l=Ud(a.x,a.y,100,238,e.hip);return{x:l.x/2,y:l.y/2}};return{left:t($n.l[0],$n.l[1],Xt.l[0],Xt.l[1],e.armL),right:t($n.r[0],$n.r[1],Xt.r[0],Xt.r[1],e.armR)}}function E7(e){const t=Ud(100,244,100,238,e.hip);return Math.round(t.y/2*10)/10}function up(e){const t=parseInt(e.slice(1),16);return(t>>16&255)+(t>>8&255)+(t&255)}function S7(e){const t=Xi(e,.32);return up(t)<80?"#5a3a2c":t}function T7(e){return up(e)<140?"#3b2340":Xi(e,.12)}let mu=0;function A7(){return mu+=1,"a"+mu.toString(36)}function fs(e,t){return t.hip?`<g transform="rotate(${T(t.hip)} 100 238)">${e}</g>`:e}function Oo(e,t,n=!1){const s=t.head?`<g transform="rotate(${T(t.head)} 100 158)">${e}</g>`:e;return fs(`<g${n?' class="dollhead" data-dollhead="1"':' class="dollhead"'}>${s}</g>`,t)}function P7(e,t,n){let s=`<defs><radialGradient id="${e}b"><stop offset="0" style="stop-color:var(--blush)" stop-opacity=".62"/><stop offset=".55" style="stop-color:var(--blush)" stop-opacity=".28"/><stop offset="1" style="stop-color:var(--blush)" stop-opacity="0"/></radialGradient>`;return s+=`<radialGradient id="${e}s"><stop offset="0" stop-color="#3a1d3c" stop-opacity=".3"/><stop offset=".6" stop-color="#3a1d3c" stop-opacity=".12"/><stop offset="1" stop-color="#3a1d3c" stop-opacity="0"/></radialGradient>`,s+=`<radialGradient id="${e}k" cx=".42" cy=".36" r=".75"><stop offset=".55" stop-color="#3a1d3c" stop-opacity="0"/><stop offset="1" stop-color="#3a1d3c" stop-opacity=".16"/></radialGradient>`,t&&(s+=`<linearGradient id="${e}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f1020" stop-opacity=".62"/><stop offset=".5" stop-color="#1f1020" stop-opacity=".05"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient>`,s+=`<linearGradient id="${e}c" gradientUnits="userSpaceOnUse" x1="58" y1="0" x2="146" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".32" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#3a1d3c" stop-opacity="0"/><stop offset="1" stop-color="#3a1d3c" stop-opacity=".2"/></linearGradient>`,s+=`<radialGradient id="${e}h" cx=".38" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1f1020" stop-opacity=".28"/></radialGradient>`),s+n+"</defs>"}function R7(e){const t=e==="l"?-1:1,n=Xt[e][0],s=Xt[e][1],o=$n[e][0],i=$n[e][1],r=o-t,a=i-7,l=-t;let c=`<path d="${Qd([n,s],[r,a],18,13,-3*t)}" fill="var(--skin)" ${D(3)}/>`;return c+=`<path class="hand" d="M${T(o-8)} ${T(i-4)} Q${T(o-8)} ${T(i-10)} ${T(o)} ${T(i-10)} Q${T(o+8)} ${T(i-10)} ${T(o+8)} ${T(i-3)} Q${T(o+8.5)} ${T(i+9)} ${T(o)} ${T(i+9.5)} Q${T(o-8.5)} ${T(i+9)} ${T(o-8)} ${T(i-4)} Z" fill="var(--skin)" ${D(2.8)}/>`,c+=`<ellipse cx="${T(o+7*l)}" cy="${T(i-1)}" rx="3.4" ry="5" fill="var(--skin)" ${D(2.4)} transform="rotate(${-20*l} ${T(o+7*l)} ${T(i-1)})"/>`,c+=`<path d="M${T(o-3*l)} ${T(i+3)} v4 M${T(o+.5*l)} ${T(i+3.5)} v4" stroke="var(--line)" stroke-width="1.5" stroke-linecap="round" opacity=".45"/>`,c+=`<ellipse cx="${T(o-3*l)}" cy="${T(i-5)}" rx="3" ry="1.8" fill="#fff" opacity=".35"/>`,c}function yu(e){const t={rest:"",l:"",r:""},n=/<g class="arm sleeve (l|r) hang"[^>]*>/g,s=/<g[\s>]|<\/g>/g;let o=0,i;for(;i=n.exec(e);){const r=i[1];let a=1,l=-1,c;for(s.lastIndex=i.index+i[0].length;c=s.exec(e);)if(a+=c[0]==="</g>"?-1:1,a===0){l=c.index;break}if(l<0)break;t.rest+=e.slice(o,i.index),t[r]+=e.slice(i.index+i[0].length,l),o=l+4,n.lastIndex=o}return t.rest+=e.slice(o),t}function wu(e,t,n){const s=t?`<g class="arm sleeve ${e} hang">${t}</g>`:"";return Cs("arm",e,`<g class="hand">${R7(e)}</g>${s}`,n)}function bu(e){const t=e==="l"?-1:1,n=e==="l"?88:112;let s=`<path d="${Qd([n,234],[n+t,294],21,15,1.5*t)}" fill="var(--skin)" ${D(3)}/>`;return s+=`<path d="${Qd([n+5*t,244],[n+5*t,290],6,4)}" ${yt}/>`,s+=`<ellipse cx="${T(n+.5*t)}" cy="268" rx="4.5" ry="2.6" fill="#3a1d3c" opacity=".12"/>`,s+=`<path d="M${n-4} 265 q4 -2.5 8 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".35"/>`,s}function vu(e,t,n,s,o,i){const r=n?-1:1,a=o==="big"||o==="bright"?1.08:o==="soft"?.94:1,l=(m,u)=>`${T(e+m*a)} ${T(t+u*a)}`,c=13.5*a,d=17*a;let f="";if(i&&o!=="soft"){const m=[.35,.95,1.57,2.2,2.8];for(let u=0;u<m.length;u++){const w=m[u];f+=`<path d="M${T(e+5.5*Math.cos(w)*a)} ${T(t+(4+6.5*Math.sin(w))*a)} L${T(e+11.5*Math.cos(w)*a)} ${T(t+(2+14*Math.sin(w))*a)}" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".28"/>`}}const h=o==="soft"?2:2.6,g=o==="soft"?"":`<path d="M${l(-16*r,-8)} q${T(-6*r*a)} -2 ${T(-9*r*a)} ${T(-9*a)} M${l(-17*r,-2)} q${T(-6*r*a)} ${T(-.5*a)} ${T(-10*r*a)} ${T(-5*a)} M${l(-12*r,-15)} q${T(-3*r*a)} ${T(-4*a)} ${T(-4*r*a)} ${T(-9*a)}" fill="none" stroke="var(--lash)" stroke-width="2.2" stroke-linecap="round"/>`,y=o==="sparkle"||o==="bright"?`<path d="M${l(-9*r,-8)} l.7 1.6 1.6 .7 -1.6 .7 -.7 1.6 -.7 -1.6 -1.6 -.7 1.6 -.7 Z" fill="#fff" opacity=".9"/>`:"",b=i?`<ellipse cx="${e}" cy="${T(t+a)}" rx="${T(c)}" ry="${T(d)}" fill="url(#${s}i)"/>`:"",$=o==="sleepy"?`<path d="M${l(-17,-4)} Q${e} ${T(t+a)} ${l(17,-4)} L${l(18,-16)} Q${e} ${T(t-20*a)} ${l(-18,-16)} Z" fill="var(--skin)"/>`:"";return`<path d="M${l(-16,-2)} Q${l(-16,-20)} ${l(0,-20)} Q${l(16,-20)} ${l(16,-2)} Q${l(16,19)} ${l(0,19)} Q${l(-16,19)} ${l(-16,-2)} Z" fill="#fff"/><path d="M${l(-15,-4)} Q${e} ${T(t-21*a)} ${l(15,-4)} Q${e} ${T(t-14*a)} ${l(-15,-4)} Z" fill="#3a1d3c" opacity=".12"/><ellipse data-iris="1" cx="${e}" cy="${T(t+a)}" rx="${T(c)}" ry="${T(d)}" fill="var(--eye)"/>${b}${f}<ellipse cx="${e}" cy="${T(t+3*a)}" rx="${T(7*a)}" ry="${T(9*a)}" fill="#1f1020" opacity=".8"/><ellipse cx="${e}" cy="${T(t+a)}" rx="${T(11.3*a)}" ry="${T(14.8*a)}" fill="none" stroke="#fff" stroke-width="1" opacity=".22"/><ellipse cx="${e}" cy="${T(t+a)}" rx="${T(c)}" ry="${T(d)}" fill="none" stroke="#1f1020" stroke-width="2" opacity=".55"/><path d="M${l(-9,12)} Q${e} ${T(t+19.5*a)} ${l(9,12)} Q${e} ${T(t+15.5*a)} ${l(-9,12)} Z" fill="#fff" opacity=".5"/><ellipse cx="${T(e-6*r*a)}" cy="${T(t-6*a)}" rx="${T(5.8*a)}" ry="${T(6.8*a)}" fill="#fff" transform="rotate(${-15*r} ${T(e-6*r*a)} ${T(t-6*a)})"/><circle cx="${T(e+6*r*a)}" cy="${T(t+8*a)}" r="${T(2.8*a)}" fill="#fff"/><circle cx="${T(e-4*r*a)}" cy="${T(t+10*a)}" r="${T(1.3*a)}" fill="#fff" opacity=".85"/><path d="M${l(7*r,-10)} l${T(a)} ${T(2.4*a)} ${T(2.4*a)} ${T(a)} ${T(-2.4*a)} ${T(a)} ${T(-a)} ${T(2.4*a)} ${T(-a)} ${T(-2.4*a)} ${T(-2.4*a)} ${T(-a)} ${T(2.4*a)} ${T(-a)} Z" fill="#fff"/>`+y+$+`<path d="M${l(-17,-1)} Q${l(-16,-21)} ${l(0,-21)} Q${l(16,-21)} ${l(17,-3)} Q${l(14.5,-18.6)} ${l(0,-18.8)} Q${l(-14.5,-18.6)} ${l(-15.5,-1)} Z" fill="var(--lash)" stroke="var(--lash)" stroke-width="${h}" stroke-linejoin="round"/>`+g+`<path d="M${l(-11,-23)} Q${e} ${T(t-27*a)} ${l(11,-23)}" fill="none" stroke="var(--line)" stroke-width="1.3" stroke-linecap="round" opacity=".22"/><path d="M${l(-5,20.5)} Q${e} ${T(t+22*a)} ${l(5,20.5)}" fill="none" stroke="var(--lash)" stroke-width="1.3" stroke-linecap="round" opacity=".28"/>`}function C7(e,t,n,s=!1){const o=e.blush?`<ellipse cx="64" cy="135" rx="16" ry="10" fill="url(#${t}b)"/><ellipse cx="136" cy="135" rx="16" ry="10" fill="url(#${t}b)"/><path d="M60 133 l3 -3 M66 134 l3 -3 M132 133 l3 -3 M138 134 l3 -3" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>`:"";let i="";if(e.freckles){const r=[[58,132],[64,136],[70,131],[130,131],[136,136],[142,132]];for(let a=0;a<r.length;a++)i+=`<circle cx="${r[a][0]}" cy="${r[a][1]}" r="1.5" fill="var(--freckle)" opacity=".7"/>`}return o+i+'<path data-brow="l" d="M64 86 Q74 80 85 84" fill="none" stroke="var(--brow)" stroke-width="3.2" stroke-linecap="round"/><path data-brow="r" d="M115 84 Q126 80 136 86" fill="none" stroke="var(--brow)" stroke-width="3.2" stroke-linecap="round"/>'+vu(76,112,!1,t,s?"sleepy":e.eyes,n)+vu(124,112,!0,t,s?"sleepy":e.eyes,n)+'<path d="M98 131 q2 1.8 4 0" fill="none" stroke="var(--line)" stroke-width="2" stroke-linecap="round" opacity=".55"/><ellipse cx="101.5" cy="128.5" rx="1.6" ry="1" fill="#fff" opacity=".6"/><path d="M92 140 Q100 147.5 108 140" fill="none" stroke="var(--line)" stroke-width="2.8" stroke-linecap="round"/><path d="M96 142.6 Q100 145.4 104 142.6 Q100 144 96 142.6 Z" fill="#ff8fa8"/>'}function I7(e){const t="M40 102 Q38 38 100 38 Q162 38 160 102 Q160 140 132 153 Q116 160 100 160 Q84 160 68 153 Q40 140 40 102 Z";return`<ellipse cx="39" cy="114" rx="9" ry="11" fill="var(--skin)" ${D(3)}/><ellipse cx="161" cy="114" rx="9" ry="11" fill="var(--skin)" ${D(3)}/><ellipse cx="40" cy="115" rx="4" ry="6" ${Vd}/><ellipse cx="160" cy="115" rx="4" ry="6" ${Vd}/><path d="${t}" fill="var(--skin)" ${D(3.2)}/><path d="${t}" fill="url(#${e}k)"/>`}function B7(){return`<path d="M91 146 h18 v22 q-9 5 -18 0 Z" fill="var(--skin)" ${D(3)}/><path d="M91 150 h18 v9 q-9 6 -18 0 Z" ${Vd}/><path d="M70 168 Q74 160 92 160 H108 Q126 160 130 168 L134 236 Q100 244 66 236 Z" fill="var(--skin)" ${D(3)}/>`}function Zd(e,t){const n=Hs(e),s=t?.pose??hp(n),o=t?.rich!==!1,i=t?.uid??A7(),r=E7(s),a=n.shoesC,l=a.toLowerCase()==="#ffffff"?n.dress?n.dressC:n.topC:fu(a,.28),c=n.dress?n.dressC:n.topC,d=up(c)>700?"#8fdcc0":Xi(c,.18),f=["--line:#5a3d5c",`--skin:${n.skin}`,`--hair:${n.hairC}`,`--hair-shade:${S7(n.hairC)}`,`--brow:${T7(n.hairC)}`,`--eye:${n.eyeC}`,"--lash:#3b2340","--blush:#ff6f91",`--freckle:${Xi(n.skin,.35)}`,`--top:${c}`,`--top-trim:${d}`,`--bottom:${n.dress?n.dressC:n.bottomC}`,`--bottom-trim:${Xi(n.dress?n.dressC:n.bottomC,.16)}`,`--shoe:${a}`,`--shoe-trim:${l}`,"--sock:#ffffff",`--acc:${n.accC}`,`--acc2:${fu(n.accC,.18)}`,"--frame:#6e4a5e"].join(";"),h=Cs("leg","l",bu("l"),s)+Cs("leg","r",bu("r"),s),g=t?.poseName==="sit"||t?.poseName==="lie"?t.poseName:null,y=t?.costume?s1(t.costume,s,n.hair):null,b=n.dress?a7(s,n,i,o,r):o7(s,n,i,o,r),$=yu(b),m=y&&!y.coversArms?yu(y.over):null,u=!!m&&(m.l||m.r),w=u?m:$,k=wu("l",w.l,s)+wu("r",w.r,s),L=!!y?.coversArms,x=`<g data-layer="body">${h}${fs(B7()+(L?k:""),s)}${Oo(I7(i),s,!0)}</g>`,_=$.rest,C=L?"":`<g data-layer="arms">${fs(k,s)}</g>`,N=`<g class="shadow"><ellipse cx="100" cy="308" rx="52" ry="9" fill="url(#${i}s)"/><ellipse cx="87" cy="307" rx="15" ry="3.6" fill="#3a1d3c" opacity=".16"/><ellipse cx="113" cy="307" rx="15" ry="3.6" fill="#3a1d3c" opacity=".16"/></g>`,V=f7(i,n.hair,n.acc),F=V?` mask="url(#${i}hm)"`:"",re=[`<g data-layer="hair-back">${Oo(`<g${F}>${n7(n.hair,i,o)}</g>`,s)}</g>`,x,c7(s,n),fs(i7(s,n,i,o),s),fs(_,s),fs(r7(s,n,i,o),s),`<g data-layer="costume">${y?u?m.rest:y.over:""}</g>`,C,`<g data-layer="face">${Oo(C7(n,i,o,t?.poseName==="lie"),s)}</g>`,`<g data-layer="hair-front">${Oo(`<g${F}>${s7(n.hair,i,o)}</g>`,s)}</g>`,Oo(p7(n),s)];t?.holding&&re.splice(re.findIndex(R=>R.indexOf('data-layer="face"')>=0),0,fs(Rr("under",!0,n.skin,g,y?.sleeve??c),s)),y&&(y.head&&re.push(`<g data-layer="costume-head">${Oo(y.head,s)}</g>`),y.back&&re.splice(1,0,`<g data-layer="costume-back">${y.back}</g>`));const be=re.filter(R=>R&&R!=='<g data-layer="costume"></g>').join(""),ve=n.dress||n.top,j=t?.poseName?` data-pose="${t.poseName}"`:"",O=t?.costume?` data-costume="${t.costume}"`:"";return`<svg${j}${O} data-chibi="1" data-hair="${n.hair}" data-top="${ve}" viewBox="0 0 200 320" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" style="${f}">${P7(i,o,V)}${N}${be}</svg>`}function ku(e,t,n){const s=Hs(e),o=Yl(t)??hp(s),i=t==="sit"||t==="lie"?t:null,r=(n?s1(n,o,s.hair).sleeve:null)??(s.dress?s.dressC:s.topC);return`<svg viewBox="0 0 200 320" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">${fs(Rr("over",!0,s.skin,i,r),o)}</svg>`}function sl(){try{return typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("selector(&)")}catch{return!1}}function Or(e,t,n){const s=!!(t&&t.look2);e.classList.toggle("chibi",s);const o=s&&sl();e.classList.toggle("chibi-move",s&&(o||n)),e.classList.toggle("chibi-bob",s&&!o&&!n)}function o1(e){return e.look2?Dw(e):null}const ct="#5a3d5c",Me=`stroke="${ct}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`,O7=["little","kid","adult"],Is={little:.78,kid:1,adult:1.28},Hi={left:{x:15,y:113},right:{x:85,y:113}};function Jl(e,t){return e.look2?L7(t??hp(e.look2)):t?{left:{x:22,y:96},right:{x:78,y:96}}:Hi}function i1(e,t){return e===1?`<path d="M62 16 L76 8 L76 26 Z M62 16 L50 6 L48 24 Z" fill="#ff7aa8" stroke="${ct}" stroke-width="3" stroke-linejoin="round"/><circle cx="62" cy="16" r="5" fill="#ffd166" stroke="${ct}" stroke-width="3"/>`:e===2?`<circle cx="40" cy="48" r="9" fill="#fff" fill-opacity=".35" stroke="${ct}" stroke-width="3"/><circle cx="60" cy="48" r="9" fill="#fff" fill-opacity=".35" stroke="${ct}" stroke-width="3"/><path d="M49 48 h2" stroke="${ct}" stroke-width="3"/>`:e===3?`<path d="M20 30 Q22 8 50 8 Q78 8 80 30 Z" fill="${t}" stroke="${ct}" stroke-width="3.5" stroke-linejoin="round"/><path d="M60 28 Q84 26 92 32 Q80 36 60 34 Z" fill="${t}" stroke="${ct}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="50" cy="9" r="4" fill="#fff" stroke="${ct}" stroke-width="3"/>`:""}function ol(e,t,n){return n?e===1?`<path d="M20 40 Q16 86 30 92 L70 92 Q84 86 80 40 Z" fill="${t}" ${Me}/>`:e===2?`<circle cx="18" cy="34" r="12" fill="${t}" ${Me}/><circle cx="82" cy="34" r="12" fill="${t}" ${Me}/>`:e===3?`<circle cx="50" cy="8" r="13" fill="${t}" ${Me}/>`:"":e===3?`<path d="M22 42 Q20 14 50 12 Q80 14 78 42 Q66 26 50 30 Q34 26 22 42 Z" fill="${t}" ${Me}/>`:`<path d="M21 46 Q18 12 50 12 Q82 12 79 46 Q72 30 58 28 Q50 36 36 30 Q26 34 21 46 Z" fill="${t}" ${Me}/>`}function At(e,t,n){const s=Yl(t),o=o1(e);return o&&e.look2?Zd(e.look2,{rich:sl(),pose:s??void 0,poseName:t||void 0,holding:n,costume:o}):e.look2?Zd(e.look2,{rich:sl(),pose:s??void 0,poseName:t||void 0,holding:n}):t==="sit"||t==="lie"?D7(e,t,n):`<svg viewBox="0 0 100 160" xmlns="http://www.w3.org/2000/svg">
  <ellipse class="shadow" cx="50" cy="156" rx="28" ry="4" fill="#000" opacity=".12"/>
  ${ol(e.hairStyle,e.hair,!0)}
  <rect class="leg" x="34" y="118" width="13" height="34" rx="6" fill="${e.pants}" ${Me}/>
  <rect class="leg" x="53" y="118" width="13" height="34" rx="6" fill="${e.pants}" ${Me}/>
  <ellipse class="foot" cx="40" cy="152" rx="10" ry="5" fill="${ct}"/><ellipse class="foot" cx="60" cy="152" rx="10" ry="5" fill="${ct}"/>
  <rect class="arm hang" x="16" y="80" width="12" height="34" rx="6" fill="${e.skin}" ${Me} transform="rotate(12 22 82)"/>
  <rect class="arm hang" x="72" y="80" width="12" height="34" rx="6" fill="${e.skin}" ${Me} transform="rotate(-12 78 82)"/>
  <path class="shirt" data-hem="126" d="M28 82 Q28 74 40 74 H60 Q72 74 72 82 L74 126 H26 Z" fill="${e.shirt}" ${Me}/>
  <circle cx="50" cy="96" r="5" fill="#fff" opacity=".7"/>
  <rect x="44" y="64" width="12" height="12" fill="${e.skin}" ${Me}/>
  <circle cx="50" cy="44" r="30" fill="${e.skin}" ${Me}/>
  ${ol(e.hairStyle,e.hair,!1)}
  <ellipse cx="40" cy="48" rx="3.5" ry="4.5" fill="${ct}"/><ellipse cx="60" cy="48" rx="3.5" ry="4.5" fill="${ct}"/>
  <circle cx="41" cy="46.5" r="1.3" fill="#fff"/><circle cx="61" cy="46.5" r="1.3" fill="#fff"/>
  <ellipse cx="32" cy="58" rx="5" ry="3" fill="#ff8fab" opacity=".6"/><ellipse cx="68" cy="58" rx="5" ry="3" fill="#ff8fab" opacity=".6"/>
  <path d="M44 60 Q50 66 56 60" ${Me} fill="none"/>
  ${i1(e.acc??0,e.shirt)}
  <circle class="hand hang" cx="${Hi.left.x}" cy="${Hi.left.y}" r="6" fill="${e.skin}" ${Me}/><circle class="hand hang" cx="${Hi.right.x}" cy="${Hi.right.y}" r="6" fill="${e.skin}" ${Me}/>
  ${n?Rr("under",!1,Gl(e.skin),null):""}
</svg>`}function r1(e,t){const n=t==="sit"||t==="lie"?t:null;if(n==="lie")return"";const s=o1(e);return s&&e.look2?ku(e.look2,t,s):e.look2?ku(e.look2,t):`<svg viewBox="0 0 100 160" xmlns="http://www.w3.org/2000/svg">${Rr("over",!1,Gl(e.skin),n)}</svg>`}function D7(e,t,n){const s=t==="sit"?`<rect class="leg" x="34" y="108" width="13" height="28" rx="6" fill="${e.pants}" ${Me} transform="rotate(-68 40 112)"/>
  <rect class="leg" x="53" y="108" width="13" height="28" rx="6" fill="${e.pants}" ${Me} transform="rotate(68 60 112)"/>`:`<rect class="leg" x="34" y="118" width="13" height="34" rx="6" fill="${e.pants}" ${Me}/>
  <rect class="leg" x="53" y="118" width="13" height="34" rx="6" fill="${e.pants}" ${Me}/>`,o=t==="lie"?`<path d="M34 48 Q40 52 46 48" fill="none" ${Me}/><path d="M54 48 Q60 52 66 48" fill="none" ${Me}/>`:`<ellipse cx="40" cy="48" rx="3.5" ry="4.5" fill="${ct}"/><ellipse cx="60" cy="48" rx="3.5" ry="4.5" fill="${ct}"/>
  <circle cx="41" cy="46.5" r="1.3" fill="#fff"/><circle cx="61" cy="46.5" r="1.3" fill="#fff"/>`,i=`<ellipse class="shadow" cx="50" cy="156" rx="28" ry="4" fill="#000" opacity=".12"/>
  ${ol(e.hairStyle,e.hair,!0)}
  ${s}
  <ellipse class="foot" cx="40" cy="152" rx="10" ry="5" fill="${ct}"/><ellipse class="foot" cx="60" cy="152" rx="10" ry="5" fill="${ct}"/>
  <rect class="arm hang" x="16" y="80" width="12" height="34" rx="6" fill="${e.skin}" ${Me} transform="rotate(28 22 82)"/>
  <rect class="arm hang" x="72" y="80" width="12" height="34" rx="6" fill="${e.skin}" ${Me} transform="rotate(-28 78 82)"/>
  <path class="shirt" data-hem="126" d="M28 82 Q28 74 40 74 H60 Q72 74 72 82 L74 126 H26 Z" fill="${e.shirt}" ${Me}/>
  <circle cx="50" cy="96" r="5" fill="#fff" opacity=".7"/>
  <rect x="44" y="64" width="12" height="12" fill="${e.skin}" ${Me}/>
  <g class="dollhead">
  <circle class="dollhead" data-dollhead="1" cx="50" cy="44" r="30" fill="${e.skin}" ${Me}/>
  ${ol(e.hairStyle,e.hair,!1)}
  ${o}
  <ellipse cx="32" cy="58" rx="5" ry="3" fill="#ff8fab" opacity=".6"/><ellipse cx="68" cy="58" rx="5" ry="3" fill="#ff8fab" opacity=".6"/>
  <path d="M44 60 Q50 66 56 60" ${Me} fill="none"/>
  ${i1(e.acc??0,e.shirt)}
  </g>
  <circle class="hand hang" cx="22" cy="96" r="6" fill="${e.skin}" ${Me}/><circle class="hand hang" cx="78" cy="96" r="6" fill="${e.skin}" ${Me}/>
  ${n?Rr("under",!1,Gl(e.skin),t):""}`;return`<svg data-pose="${t}" viewBox="0 0 100 160" xmlns="http://www.w3.org/2000/svg">${i}</svg>`}const _u=[{id:"hair",name:"Hair"},{id:"face",name:"Face"},{id:"clothes",name:"Clothes"},{id:"shoes",name:"Shoes"},{id:"extras",name:"Extras"}],z7={id:"costume",name:"🎃 Costumes"};function H7(){return zl()?[..._u,z7]:_u}function W7(e,t){const n=To(e),s=!!n&&n.startsWith("helper-"),o=Hs(t),i=(c,d,f,h)=>`<button type="button" class="avCosTile${f?" on":""}" data-act="av-costume" data-v="${c}" aria-pressed="${f}"><span class="avCosPic">${Zd(o,{uid:"cosT"+(h||"none"),rich:!1,costume:h||null})}</span><span class="avCosName">${d}</span></button>`,r=s?n:"helper-yellow",a=i("","No costume",!n,"")+i(r,wh.helper,s,r)+["witch","cat","ghost","skeleton","bat"].map(c=>i(c,wh[c],n===c,c)).join(""),l=Object.keys(Na).map(c=>`<button type="button" class="avSw${n==="helper-"+c?" on":""}" style="background:${Na[c]}" data-act="av-costume" data-v="helper-${c}" aria-label="${c} overalls"></button>`).join("");return`<h3>Costumes</h3><p class="avHint">Halloween dress-up! Tap one. Everyone in the room sees it.</p><div class="avCosGrid">${a}</div><h3>Helper overalls color</h3><div class="avColors avCosColors">${l}</div>`}const V7={short:"Short",pixie:"Pixie",coily:"Coily",afro:"Afro",bangs:"Bangs",bob:"Bob",wavybob:"Wavy bob",curlybob:"Curly bob",sidebangs:"Side bangs",long:"Long",wavy:"Wavy",braids:"Braids",boxbraids:"Box braids",locs:"Locs",sidebraid:"Side braid",crown:"Crown",pony:"Ponytail",sidepony:"Side pony",pigtails:"Pigtails",halfup:"Half-up",buns:"Buns",puffs:"Puffs",topbun:"Top bun",lowbun:"Low bun"},U7={classic:"Tee",stripes:"Stripes",hoodie:"Hoodie",sweater:"Sweater",tank:"Tank",puff:"Puff",ruffle:"Ruffle",button:"Buttons",jersey:"Jersey",cardigan:"Cardigan",bib:"Bib",raincoat:"Raincoat"},Q7={pants:"Pants",jeans:"Jeans",shorts:"Shorts",skirt:"Skirt",tutu:"Tutu",leggings:"Leggings",overalls:"Overalls",joggers:"Joggers"},N7={"":"No dress",twirl:"Twirl",sundress:"Sundress",party:"Party",pinafore:"Pinafore",jumper:"Jumper",ballet:"Ballet",nightgown:"Nightgown",raindress:"Rain"},q7={classic:"Classic",sneakers:"Sneakers",lightup:"Light-up",boots:"Boots",rainboots:"Rain boots",sandals:"Sandals",maryjanes:"Mary Janes",slippers:"Slippers"},F7={round:"Round",big:"Big",sleepy:"Sleepy",sparkle:"Sparkle",soft:"Soft",bright:"Bright"},j7={glasses:"Glasses",square:"Square",sunnies:"Sunnies",bow:"Bow",bigbow:"Big bow",headband:"Headband",flower:"Flower",cap:"Cap",beanie:"Beanie",sunhat:"Sun hat",catears:"Cat ears",earmuffs:"Earmuffs"},Z7={little:"Little",kid:"Kid",adult:"Grown-up"};let Bn="hair";function Rn(e,t,n,s){return`<button type="button" class="avOpt${s?" on":""}" data-act="${e}" data-v="${t}">${n}</button>`}function Ta(e,t,n){return`<button type="button" class="avSw${n?" on":""}" style="background:${t}" data-act="${e}" data-v="${t}" aria-label="Color"></button>`}function to(e){return`<div class="avGrid">${e}</div>`}function Ti(e,t){return`<div class="avColors">${Qt.map(n=>Ta(e,n,n===t)).join("")}</div>`}function G7(e,t,n,s){const o=Hs(e.look2),i=e.id==="__me";Bn==="costume"&&!zl()&&(Bn="hair");const r=Bn==="costume"?W7(e.costume,e.look2):Bn==="hair"?`<h3>Style</h3>${to(Al.map(c=>Rn("av-hair",c,V7[c],o.hair===c)).join(""))}<h3>Color</h3><div class="avColors">${Tl.map(c=>Ta("av-hairC",c,o.hairC===c)).join("")}</div>`:Bn==="face"?`<h3>Skin</h3><div class="avColors">${Sl.map(c=>Ta("av-skin",c,o.skin===c)).join("")}</div><h3>Eyes</h3>${to(Bl.map(c=>Rn("av-eyes",c,F7[c],o.eyes===c)).join(""))}<h3>Eye color</h3><div class="avColors">${Tf.map(c=>Ta("av-eyeC",c,o.eyeC===c)).join("")}</div><div class="avToggles">${Rn("av-freckles",o.freckles?"0":"1","Freckles",o.freckles)}${Rn("av-blush",o.blush?"0":"1","Blush",o.blush)}</div>`:Bn==="clothes"?`<h3>Top</h3>${to(Pl.map(c=>Rn("av-top",c,U7[c],!o.dress&&o.top===c)).join(""))}${Ti("av-topC",o.topC)}<h3>Bottom</h3>${to(Rl.map(c=>Rn("av-bottom",c,Q7[c],!o.dress&&o.bottom===c)).join(""))}${Ti("av-bottomC",o.bottomC)}<h3>Dress</h3>${to(Cl.map(c=>Rn("av-dress",c,N7[c],o.dress===c)).join(""))}${Ti("av-dressC",o.dressC)}`:Bn==="shoes"?`<h3>Shoes</h3>${to(Il.map(c=>Rn("av-shoes",c,q7[c],o.shoes===c)).join(""))}${Ti("av-shoesC",o.shoesC)}`:`<h3>Extras</h3><p class="avHint">Pick up to two</p>${to(qo.map(c=>Rn("av-acc",c,j7[c],o.acc.indexOf(c)>=0)).join(""))}${Ti("av-accC",o.accC)}`,a=O7.map(c=>`<button type="button" class="avOpt sz${c===e.size?" on":""}" data-act="size" data-v="${c}">${Z7[c]}</button>`).join(""),l=i?'<div class="meNote">This is you!</div>':`<button type="button" class="del${n?" sure":""}" data-act="delc">${s}<span>${n?"Tap again":""}</span></button>`;return`<button class="close" data-act="close">✕</button><h2>Make your look!</h2>${t}<div class="dress avLook"><div class="avStageWrap"><div class="avStage chibi-move">${At(e)}</div>${l}<div class="avSizes">${a}</div></div><div class="avSide"><div class="avTabs">${H7().map(c=>`<button type="button" class="avTab${c.id===Bn?" on":""}" data-act="av-tab" data-v="${c.id}">${c.name}</button>`).join("")}</div><div class="avPane">${r}</div><div class="avBar"><button type="button" class="avSurprise" data-act="av-surprise">🎲 Surprise me</button><button type="button" class="avDone" data-act="close">Done</button></div></div></div>`}function Y7(e,t,n){if(t==="av-tab")return(n==="hair"||n==="face"||n==="clothes"||n==="shoes"||n==="extras"||n==="costume"&&zl())&&(Bn=n),null;const s=Hs(e);if(t==="av-hair"&&Al.indexOf(n)>=0)return{...s,hair:n};if(t==="av-hairC")return{...s,hairC:n};if(t==="av-skin")return{...s,skin:n};if(t==="av-eyes"&&Bl.indexOf(n)>=0)return{...s,eyes:n};if(t==="av-eyeC")return{...s,eyeC:n};if(t==="av-freckles")return{...s,freckles:n==="1"};if(t==="av-blush")return{...s,blush:n==="1"};if(t==="av-top"&&Pl.indexOf(n)>=0)return{...s,top:n,dress:""};if(t==="av-topC")return{...s,topC:n};if(t==="av-bottom"&&Rl.indexOf(n)>=0)return{...s,bottom:n,dress:""};if(t==="av-bottomC")return{...s,bottomC:n};if(t==="av-dress"&&Cl.indexOf(n)>=0)return{...s,dress:n};if(t==="av-dressC")return{...s,dressC:n};if(t==="av-shoes"&&Il.indexOf(n)>=0)return{...s,shoes:n};if(t==="av-shoesC")return{...s,shoesC:n};if(t==="av-accC")return{...s,accC:n};if(t==="av-acc"&&qo.indexOf(n)>=0){const o=n,i=s.acc.slice(),r=i.indexOf(o);if(r>=0)i.splice(r,1);else{const a=Qa(o),l=i.filter(c=>Qa(c)!==a);return l.push(o),{...s,acc:l.slice(0,2)}}return{...s,acc:i}}return null}function K7(){try{return typeof navigator<"u"&&navigator.webdriver&&!window.__forceAvatarIntro?!1:localStorage.getItem(_t("avatar-intro"))!=="1"}catch{return!1}}function X7(){try{localStorage.setItem(_t("avatar-intro"),"1")}catch{}}const Aa="#5a3d5c";function Wc(e,t,n,s,o){return`<path class="${e}" d="${t}" fill="none" stroke="${Aa}" stroke-width="${s}" stroke-linecap="round"/><path class="${e} cloth" d="${t}" fill="none" stroke="${n}" stroke-width="${o}" stroke-linecap="round"/>`}function J7(e){const t=Hs(e),n=t.skin,s=t.dress!=="",o=s||t.bottom==="skirt"||t.bottom==="tutu",i=o?n:t.bottomC,r=t.shoesC,a=s||t.bottom==="skirt"||t.bottom==="tutu";let l="";if(a){const h=s?t.dressC:t.bottomC;l+=`<path class="dress" d="M75 46 L89 46 L91 53 L73 53 Z" fill="${h}" stroke="${Aa}" stroke-width="1.1" stroke-linejoin="round"/>`}l+=Wc("thigh","M76 44 Q83 48 88 54",i,6.2,4.8),l+=`<circle class="knee" cx="88" cy="56" r="2.3" fill="${i}" stroke="${Aa}" stroke-width="1.1"/>`;const c=t.shoes==="boots"||t.shoes==="rainboots";l+=Wc("shin",c?"M88 58 Q90 64 91 68":"M88 58 Q90 65 91 70",o?n:i,5.8,4.4),!c&&(t.shoes==="sneakers"||t.shoes==="maryjanes"||t.shoes==="lightup")&&(l+=Wc("shin","M90 66 Q90.6 68 91 70","#ffffff",5.4,4));const d=t.shoes==="sandals"?n:r,f=c?66:69;return l+=`<path class="shoe" d="M90 ${f} Q90 ${f-2} 94 ${f-2} Q99 ${f-2} 100 ${f+1} Q100 ${f+5} 95 ${f+5} Q90 ${f+5} 90 ${f+2} Z" fill="${d}" stroke="${Aa}" stroke-width="1.1" stroke-linejoin="round"/>`,t.shoes==="sandals"&&(l+=`<path d="M90 ${f+5} L100 ${f+5}" stroke="${r}" stroke-width="1.3" stroke-linecap="round"/>`,l+=`<path d="M93 ${f} L97 ${f+3}" stroke="${r}" stroke-width="1.1" stroke-linecap="round"/>`),`<svg class="rideleg" viewBox="0 0 160 130">${l}</svg>`}let Ue=null,dn=null,ho=null,_n=null,ln=0,tr=0;const Vc=[261.63,293.66,329.63,392,440,523.25,587.33,659.25,783.99,880],il=[[4,-1,5,4,2,-1,3,-1],[2,3,4,-1,3,2,0,-1],[5,-1,7,6,5,-1,4,-1],[3,2,1,-1,2,-1,0,-1]],$u=[130.81,98,110,98];function a1(){try{return Ue??=ep(new(window.AudioContext||window.webkitAudioContext)),dn||(dn=Ue.createGain(),dn.gain.value=.5,dn.connect(Ue.destination)),Ue.state==="suspended"&&Ue.resume().catch(()=>{}),!0}catch{return!1}}function aa(e,t,n,s,o){if(!Ue||!dn)return;const i=Ue.createOscillator(),r=Ue.createGain();i.type=s,i.frequency.setValueAtTime(e,t),r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(o,t+.03),r.gain.exponentialRampToValueAtTime(5e-4,t+n),i.connect(r).connect(dn),i.start(t),i.stop(t+n+.05)}function l1(){if(!Ue||!ho)return;if(document.hidden&&_n){clearInterval(_n),_n=null;return}if(!tp||document.hidden){ln=Ue.currentTime+.1;return}const e=ze/2e3*(ho==="musicbox"?1.35:1);for(ln<Ue.currentTime&&(ln=Ue.currentTime+.05);ln<Ue.currentTime+.4;){const t=Math.floor(tr/8)%il.length,n=tr%8,s=il[t][n];ho==="musicbox"?s>=0&&aa(Vc[Math.min(Vc.length-1,s+3)]*2,ln,.9,"sine",.05):(s>=0&&aa(Vc[s],ln,.5,"triangle",.045),n===0&&aa($u[t],ln,1.6,"sine",.06),n===4&&aa($u[t]*1.5,ln,1,"sine",.035)),tr++,ln+=e}}function xu(e){if(e!==ho){if(ho=e,!ho){if(_n&&(clearInterval(_n),_n=null),dn&&Ue){const t=dn.gain;t.cancelScheduledValues(Ue.currentTime),t.setValueAtTime(t.value,Ue.currentTime),t.linearRampToValueAtTime(1e-4,Ue.currentTime+.4)}return}!a1()||!Ue||!dn||(dn.gain.cancelScheduledValues(Ue.currentTime),dn.gain.setValueAtTime(.5,Ue.currentTime+.42),tr=Math.floor(Date.now()/(ze/2))%(il.length*8),ln=Ue.currentTime+.45,_n||(_n=setInterval(l1,120)))}}function e9(){a1()}Wg(()=>{ho&&Ue&&!_n&&(tr=Math.floor(Date.now()/(ze/2))%(il.length*8),ln=Ue.currentTime+.1,_n=setInterval(l1,120))});const t9=2,n9=340,s9=380;function o9(e,t){const n=new Map;for(const[r,a]of t){if(a.kind!=="dance")continue;const l=e.find(c=>c.id===a.item);!l||!l.on||ys(l.kind)!=="stereo"||(n.get(a.item)??n.set(a.item,[]).get(a.item)).push(r)}let s=null;for(const r of[...n].sort((a,l)=>a[0]<l[0]?-1:1))r[1].length>=t9&&(!s||r[1].length>s[1].length)&&(s=r);if(!s)return null;const o=e.find(r=>r.id===s[0]),i=e.filter(r=>r.id!==o.id&&Ef(r.kind)&&Math.hypot(r.x-o.x,(r.y-o.y)*1.5)<=n9).map(r=>r.id).sort();return{stereo:o.id,x:o.x,y:o.y,dancers:s[1].sort(),toys:i}}const i9="http://www.w3.org/1999/xhtml",Mu=new Map;function Gd(e){if(e.startsWith("data:"))return Promise.resolve(e);let t=Mu.get(e);return t||(t=(async()=>{try{const n=new URL(e,location.href);if(n.origin!==location.origin)return"";const o=await(await fetch(n.href,{credentials:"same-origin"})).blob();return await new Promise(i=>{const r=new FileReader;r.onload=()=>i(String(r.result)),r.onerror=()=>i(""),r.readAsDataURL(o)})}catch{return""}})(),Mu.set(e,t)),t}const Yd=/url\((['"]?)([^'")]+)\1\)/g;async function Lu(e,t,n){const s=new Map;for(const i of e.matchAll(Yd)){const r=i[2];if(r.startsWith("data:")||r.startsWith("#"))continue;let a=r;try{a=new URL(r,t).href}catch{}s.set(r,a)}const o=new Map;return await Promise.all([...s].map(async([i,r])=>o.set(i,n(r)?await Gd(r):""))),e.replace(Yd,(i,r,a)=>{if(a.startsWith("data:")||a.startsWith("#"))return i;const l=o.get(a);return l?`url("${l}")`:"none"})}const r9=["transform","translate","rotate","scale","opacity","filter"];async function a9(e,t){const n=e.offsetWidth,s=e.offsetHeight,o=new Map;for(const k of document.getAnimations()){const L=k.effect?.target;if(!L||!(e===L||e.contains(L))||k.effect.pseudoElement)continue;const x=getComputedStyle(L);o.set(L,r9.map(_=>`${_}:${x.getPropertyValue(_)}`).join(";"))}const i=new Set,r=k=>{for(const L of k.matchAll(Yd))try{i.add(new URL(L[2],location.href).href)}catch{}},a=[e,...e.querySelectorAll("*")];for(const k of a)r(getComputedStyle(k).backgroundImage),r(getComputedStyle(k,"::before").backgroundImage),r(getComputedStyle(k,"::after").backgroundImage);const l=e.cloneNode(!0),c=[l,...l.querySelectorAll("*")],d=[];a.forEach((k,L)=>{const x=c[L];if(!x)return;const _=o.get(k);_&&x.setAttribute("style",(x.getAttribute("style")||"")+";"+_);const C=x.getAttribute("style");if(C&&C.includes("url(")&&d.push(Lu(C,location.href,()=>!0).then(N=>x.setAttribute("style",N))),k instanceof HTMLImageElement&&x instanceof HTMLImageElement){const N=k.currentSrc||k.src;x.removeAttribute("srcset"),x.removeAttribute("loading"),d.push(Gd(N).then(V=>{V?x.src=V:x.removeAttribute("src")}))}else if(k instanceof HTMLCanvasElement)try{const N=document.createElement("img");N.src=k.toDataURL(),N.setAttribute("style",getComputedStyle(k).cssText||`width:${k.offsetWidth}px;height:${k.offsetHeight}px`),N.className=k.className,x.replaceWith(N)}catch{}else if(k instanceof SVGImageElement){const N=k.href.baseVal;N&&d.push(Gd(N).then(V=>{V&&x.setAttribute("href",V)}))}k.tagName==="BUTTON"&&k.classList.contains("nudge")&&x.setAttribute("style","display:none")}),l.style.transform="none",l.style.left="0",l.style.top="0",l.style.position="relative",l.style.margin="0";let f="";for(const k of[...document.styleSheets])try{const L=[...k.cssRules].map(x=>x.cssText).join(`
`);f+=await Lu(L,k.href||location.href,x=>i.has(x))}catch{}f=f.replace(/:root\b/g,".pbHtml")+`
*,*::before,*::after{animation:none!important;transition:none!important}`,await Promise.all(d);const h=document.documentElement,g=document.body,y=new XMLSerializer,b=`<div xmlns="${i9}" class="pbHtml ${h.className}" style="${Eu(h.getAttribute("style")||"")};width:${n}px;height:${s}px;overflow:hidden"><style>${f.replace(/<\/style/gi,"<\\/style")}</style><body class="${Eu(g.className)}" style="margin:0;width:${n}px;height:${s}px;overflow:hidden;background:transparent"><div id="app"><div class="stageWrap" style="position:relative;margin:0;padding:0;width:${n}px;height:${s}px;inset:auto;transform:none">`+y.serializeToString(l)+"</div></div></body></div>",$=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${s}" viewBox="0 0 ${n} ${s}"><foreignObject x="0" y="0" width="${n}" height="${s}">${b}</foreignObject></svg>`,m="data:image/svg+xml;charset=utf-8,"+encodeURIComponent($),u=document.createElement("canvas");u.width=Math.round(n*t),u.height=Math.round(s*t);const w=u.getContext("2d");try{const k=new Image;k.decoding="sync",k.src=m,await k.decode().catch(()=>new Promise(L=>{k.onload=L,k.onerror=L})),w.drawImage(k,0,0,u.width,u.height),await new Promise(L=>setTimeout(L,60)),w.clearRect(0,0,u.width,u.height),w.drawImage(k,0,0,u.width,u.height)}finally{}return u}const Eu=e=>e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");function l9(e,t=new Date,n=0){const s=e.width/600,o=Math.round(26*s),i=Math.round(64*s),r=document.createElement("canvas");r.width=e.width+o*2,r.height=e.height+o+i;const a=r.getContext("2d"),l=a.createLinearGradient(0,0,r.width,r.height);l.addColorStop(0,"#ffd6e8"),l.addColorStop(.5,"#fff1c9"),l.addColorStop(1,"#d9ecff"),a.fillStyle=l,Uc(a,0,0,r.width,r.height,30*s),a.fill(),a.lineWidth=5*s,a.strokeStyle="#5a3d5c",Uc(a,2.5*s,2.5*s,r.width-5*s,r.height-5*s,28*s),a.stroke(),a.save(),n>0&&(Uc(a,o,o,e.width,e.height,n),a.clip()),a.drawImage(e,o,o),a.restore();const c=["#ff7aa8","#ffd166","#7ec8ff","#b48cff","#8ee08e"];for(let d=0;d<26;d++){const h=d/26*r.width,g=d%2?o/2:r.height-i/2+(d%4-1.5)*8*s;a.fillStyle=c[d%5],a.beginPath(),a.arc(h+10*s,(d%2,g),4*s,0,Math.PI*2),a.fill()}return c9(a,o*1.2,r.height-i/2,14*s,"#ffd166"),d9(a,r.width-o*1.3,r.height-i/2,13*s,"#ff7aa8"),a.fillStyle="#5a3d5c",a.textAlign="center",a.textBaseline="middle",a.font=`800 ${Math.round(24*s)}px ui-rounded, "SF Pro Rounded", "Nunito", system-ui, sans-serif`,a.fillText("Our cozy house · "+t.toLocaleDateString(void 0,{month:"short",day:"numeric"}),r.width/2,r.height-i/2),r}function Uc(e,t,n,s,o,i){e.beginPath(),e.moveTo(t+i,n),e.arcTo(t+s,n,t+s,n+o,i),e.arcTo(t+s,n+o,t,n+o,i),e.arcTo(t,n+o,t,n,i),e.arcTo(t,n,t+s,n,i),e.closePath()}function c9(e,t,n,s,o){e.beginPath();for(let i=0;i<10;i++){const r=-Math.PI/2+i*Math.PI/5,a=i%2?s*.45:s;e.lineTo(t+Math.cos(r)*a,n+Math.sin(r)*a)}e.closePath(),e.fillStyle=o,e.fill(),e.lineWidth=s/5,e.strokeStyle="#5a3d5c",e.stroke()}function d9(e,t,n,s,o){e.beginPath(),e.moveTo(t,n+s*.9),e.bezierCurveTo(t-s*1.6,n-s*.2,t-s*.6,n-s*1.3,t,n-s*.4),e.bezierCurveTo(t+s*.6,n-s*1.3,t+s*1.6,n-s*.2,t,n+s*.9),e.fillStyle=o,e.fill(),e.lineWidth=s/5,e.strokeStyle="#5a3d5c",e.stroke()}function f9(e,t){const n=t.getBoundingClientRect(),s=t.parentElement?.getBoundingClientRect(),o=(g,y)=>g?(parseFloat(getComputedStyle(g).borderTopRightRadius)||0)*y:0,i=e.width/(n.width||1),r=e.height/(n.height||1),a=e.width/Math.max(1,t.offsetWidth);if(!s||!n.width)return{c:e,radius:o(t,a)};const l=Math.max(n.left,s.left,0),c=Math.max(n.top,s.top,0),d=Math.min(n.right,s.right,innerWidth),f=Math.min(n.bottom,s.bottom,innerHeight);if(d-l>=n.width-2&&f-c>=n.height-2)return{c:e,radius:o(t,a)};if(d<=l||f<=c)return{c:e,radius:o(t,a)};const h=document.createElement("canvas");return h.width=Math.round((d-l)*i),h.height=Math.round((f-c)*r),h.getContext("2d").drawImage(e,(l-n.left)*i,(c-n.top)*r,h.width,h.height,0,0,h.width,h.height),{c:h,radius:o(t.parentElement,i)}}const p9=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;let Qc=!1;async function h9(e,t){if(!Qc){Qc=!0;try{const n=Math.min(2,Math.max(1,window.devicePixelRatio||1),1600/Math.max(1,e.offsetWidth)),s=a9(e,n),o=document.createElement("div");o.className="pbFlash"+(p9()?" soft":""),document.body.appendChild(o),t?.(),setTimeout(()=>o.remove(),700);const i=f9(await s,e),r=l9(i.c,new Date,i.radius),a=await new Promise(l=>r.toBlob(l,"image/png"));if(!a)return;u9(a)}catch(n){console.warn("photo booth",n)}finally{Qc=!1}}}function u9(e){document.querySelector(".pbCard")?.remove();const t=URL.createObjectURL(e),n="cozy-house-"+new Date().toISOString().slice(0,10)+".png",s=typeof File=="function"?new File([e],n,{type:"image/png"}):null,o=document.createElement("div");o.className="pbCard",o.setAttribute("role","dialog"),o.setAttribute("aria-label","Your photo"),o.innerHTML=`<div class="pbInner"><img class="pbImg" alt="Your photo" src="${t}"/><div class="pbBtns"><button type="button" class="pbSave">💾 Save</button><button type="button" class="pbClose">Close</button></div></div>`,document.body.appendChild(o);const i=()=>{o.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e3)};o.querySelector(".pbClose").addEventListener("click",i),o.addEventListener("click",r=>{r.target===o&&i()}),o.querySelector(".pbSave").addEventListener("click",async()=>{const r=navigator;if(s&&r.share&&r.canShare?.({files:[s]}))try{await r.share({files:[s]});return}catch(l){if(l?.name==="AbortError")return}const a=document.createElement("a");a.href=t,a.download=n,document.body.appendChild(a),a.click(),a.remove()})}const g9=/rug|lamp|light|plant|curtain|clock|window|lantern/;function m9(e){if(e.cat==="plants")return!0;const t=`${e.name} ${e.kind??""}`.toLowerCase();return g9.test(t)}const c1=new Set(["pack:ring-light","pack:desk-lamp",...hv,...bv]);function d1(e,t=new Date){return e.pack===yg&&!wg(t)}function f1(e){const t=e.rooms??[];return t.includes("backyard")&&!t.includes("any")}function y9(e,t){if(t==="nursery"&&e.kind&&c1.has(e.kind))return!1;if(t==="backyard")return f1(e);if(t==="all"||!t)return!0;const n=e.rooms;return!n||n.length===0||n.includes(t)?!0:n.includes("any")?e.cat==="decor"||e.cat==="furniture"?m9(e):!0:!1}function w9(e,t,n,s,o){return e.secret&&!(o&&o.has(e.secret))||d1(e)||!s&&n==="backyard"&&!f1(e)||n==="nursery"&&e.kind&&c1.has(e.kind)?!1:t.startsWith("pack:")?e.pack===t.slice(5):e.cat!==t?!1:y9(e,s?"all":n)}const p1="cozy-candy",Su=["🍬","🍭","🍫","🍪","🧁","🍎"];function h1(e){try{const t=Number(e?.getItem(p1)??0);return Number.isFinite(t)&&t>0?Math.min(9999,Math.floor(t)):0}catch{return 0}}function b9(e,t=Math.random()){const n=Math.min(9999,h1(e)+1);try{e?.setItem(p1,String(n))}catch{}return{count:n,treat:Su[Math.floor(Math.max(0,Math.min(.999,t))*Su.length)]}}function u1(e=new Date,t=typeof location<"u"?location.search:""){return/[?&]halloween=0\b/.test(t)?!1:/[?&]halloween=1\b/.test(t)||wg(e)}function v9(e){return`${String(e??"").replace(/[^\p{L}' -]/gu,"").replace(/\s+/g," ").trim().slice(0,30)||"A friend"} came trick-or-treating!`}const k9=200,_9=170,$9=210,x9=420,M9=70,rl=12e3,L9=4200,E9=3,Nc=["wave","hop","heart"];function wr(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0)%1e4/1e4}const qc=(e,t)=>Math.hypot(e.x-t.x,(e.y-t.y)*1.5),S9=(e,t)=>e.id<t.id?-1:e.id>t.id?1:0;function T9(e,t,n,s){const o=wr(e+"|"+t+"|"+n)*rl;return(s+o)%rl<L9}function A9(e,t,n,s){const o=wr(e+"|"+t+"|"+n)*rl,i=Math.floor((s+o)/rl);return Nc[Math.floor(wr(e+t+n+i)*Nc.length)%Nc.length]}function P9(e,t,n,s,o){const i={pair:new Map,duet:new Map,nearBaby:new Map,babyCoo:!1,pets:new Map},r=[...t].sort(S9),a=new Set;for(const h of r){if(!h.dancingAt||a.has(h.id))continue;let g=null,y=1/0;for(const b of r){if(b===h||a.has(b.id)||b.dancingAt!==h.dancingAt)continue;const $=qc(h,b);$<=_9&&$<y&&(y=$,g=b)}if(g){const b=wr(e+h.id+g.id);i.duet.set(h.id,{with:g.id,face:g.x<h.x?-1:1,phase:b}),i.duet.set(g.id,{with:h.id,face:h.x<g.x?-1:1,phase:b}),a.add(h.id),a.add(g.id)}}const l=r.filter(h=>!h.busy&&!h.lying),c=[];for(let h=0;h<l.length;h++)for(let g=h+1;g<l.length;g++){const y=qc(l[h],l[g]);y<=k9&&c.push({a:l[h],b:l[g],d:y})}c.sort((h,g)=>h.d-g.d||(h.a.id+h.b.id<g.a.id+g.b.id?-1:1));const d=new Set;for(const{a:h,b:g}of c){if(i.pair.size>=E9*2)break;if(d.has(h.id)||d.has(g.id)||(d.add(h.id),d.add(g.id),!T9(e,h.id,g.id,o)))continue;let y=A9(e,h.id,g.id,o);y==="hop"&&(h.seated||g.seated)&&(y="wave");const b=wr(e+h.id+g.id);i.pair.set(h.id,{kind:y,with:g.id,face:g.x<h.x?-1:1,phase:b}),i.pair.set(g.id,{kind:y,with:h.id,face:h.x<g.x?-1:1,phase:(b+.18)%1})}if(s)for(const h of r)!h.lying&&qc(h,s)<=$9&&(i.nearBaby.set(h.id,s.x<h.x?-1:1),i.babyCoo=!0);const f=r.filter(h=>h.seated||h.lying);for(const h of[...n].sort((g,y)=>g.key<y.key?-1:1)){let g=null,y=1/0;for(const u of f){const w=Math.abs(u.x-h.x);w<=x9&&w<y&&(y=w,g=u)}if(!g)continue;const b=h.x<=g.x?-1:1,$=[...i.pets.values()].some(u=>u.toward===g.id),m=g.x+b*M9*($?1.9:1);i.pets.set(h.key,{toward:g.id,dx:Math.round(m-h.x)})}return i}const Tu=new Set(Y0());function g1(e){const t=String(e||"").toLowerCase();return t?Tu.has(t)||Tu.has(t.startsWith("pack:")?t:"pack:"+t):!1}const R9={x:.28,y:.52,w:.5,h:.26};function C9(e){if(!g1(e.kind))return null;const t=e.scale??1,n=Dt(e.kind)*t,s=e.h??n*.7,o=e.x-n/2,i=e.y-s,r=R9;let a=o+r.x*n,l=o+(r.x+r.w)*n;const c=i+r.y*s,d=i+(r.y+r.h)*s;if(e.flip){const f=e.x-(l-e.x),h=e.x-(a-e.x);a=f,l=h}return{l:a,t:c,r:l,b:d}}function I9(e){const t=C9(e);if(!t)return null;const n=e.flip?-1:1,o=(t.l+t.r)/2+n*((t.r-t.l)*.2+8),i=t.t+(t.b-t.t)*.72;return{x:o,y:i,away:n}}const Fc=[{x:-28,y:26},{x:-102,y:26}];function B9(e,t){const n=[...t].sort(),s=new Map;for(let o=0;o<n.length;o++){const i=Fc[o]??{x:Fc[1].x-(o-1)*50,y:Fc[1].y};s.set(n[o],{x:e.x+e.away*i.x,y:e.y+i.y})}return s}const Au=420;function O9(e,t,n){if(!e.length||!t.length||!n.length)return null;let s=null,o=1/0;for(const l of n)for(const c of t){const d=I9(c);if(!d)continue;const f=Math.hypot(l.x-c.x,l.y-c.y);f<o&&(o=f,s=d)}if(!s||o>380)return null;const i=e.filter(l=>n.some(c=>Math.hypot(l.x-c.x,l.y-c.y)<Au)||Math.hypot(l.x-s.x,l.y-s.y)<Au);if(!i.length)return null;const r=B9(s,i.map(l=>l.key)),a=new Map;for(const l of i){const c=r.get(l.key);c&&a.set(l.key,{dx:c.x-l.x,dy:c.y-l.y})}return a}const D9={play:ze,listen:ze*4,stir:ze*2,swing:ze*3,slide:ze*4,look:ze*5,kneel:ze*3},z9={play:"<span>♪</span><span>♩</span>",listen:"<span>♪</span>"},H9={keys:"<span>♪</span><span>♫</span><span>♩</span>",stove:'<span class="steam"></span><span class="steam"></span><span class="steam"></span>',water:'<span class="bub"></span><span class="bub"></span><span class="ripple"></span>',ducky:""},nr=new Map;let no=null;function W9(e){try{no??=ep(new(window.AudioContext||window.webkitAudioContext)),no.state==="suspended"&&no.resume().catch(()=>{});const t=no.currentTime+.02,n=[523.25,587.33,659.25,783.99,880,1046.5];for(let s=0;s<6;s++){const o=no.createOscillator(),i=no.createGain();o.type="triangle",o.frequency.value=n[(e+s*(s%2?2:3))%n.length];const r=t+s*.28;i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.06,r+.02),i.gain.exponentialRampToValueAtTime(8e-4,r+.6),o.connect(i).connect(no.destination),o.start(r),o.stop(r+.65)}}catch{}}function V9(e,t,n,s){if(Lf(e)!=="keys")return!1;const o=Date.now();return(nr.get(t)??0)>o?nr.delete(t):(nr.set(t,o+hh),n&&W9(o%6),setTimeout(s,hh+60)),s(),!0}function U9(e=Date.now()){const t=new Set;return nr.forEach((n,s)=>{n>e?t.add(s):nr.delete(s)}),t}function Q9(e,t,n,s,o,i){const r=Lf(e);if(r==="keys")return s.has(t)?"keys":null;if(r==="stove")return o.has(t)?"stove":null;if(r==="water"){for(const a of n.values())if(a.item===t&&a.kind==="look")return"water";return null}return ow(e)&&i?"ducky":null}const Pu=["soc-wave","soc-hop","soc-heart","soc-l","soc-r","soc-duet","soc-baby"];let Ru=new Map,jc=new Set;const Cu=new Map;function Iu(e,t){return{x:(e.offsetLeft+e.offsetWidth/2)/t,y:(e.offsetTop+e.offsetHeight)/t}}function N9(e,t){const n=e.layer.offsetWidth/e.roomW||1,s=[],o=new Map;e.layer.querySelectorAll(":scope > .pet").forEach((f,h)=>{if(f.classList.contains("lifted")||f.classList.contains("kenneled"))return;const g=f.classList.contains("pet-cat")?"cat":f.dataset.dog||"pet"+h;s.push({key:g,...Iu(f,n)}),o.set(g,f)});const i=[];for(const[f,{d:h}]of e.dolls){const g=t.get(f);i.push({...h,id:f,busy:!!g,dancingAt:g?.kind==="dance"?g.item:void 0})}const r=P9(e.seed,i,s,e.baby,e.now),a=new Map;for(const f of i)for(const h of i)f!==h&&Math.hypot(f.x-h.x,(f.y-h.y)*1.5)<=200&&(a.get(f.id)??a.set(f.id,new Set).get(f.id)).add(h.id);for(const[f,h]of a)for(const g of h)!Ru.get(f)?.has(g)&&jc.has(f)&&jc.has(g)&&Cu.set(f,e.now+1800);Ru=a,jc=new Set(i.map(f=>f.id));for(const[f,{el:h}]of e.dolls){const g=t.get(f),y=r.pair.get(f),b=r.duet.get(f),$=r.nearBaby.get(f),m=(Cu.get(f)??0)>e.now;let u="",w=0,k=0;if(b&&g)u="soc-duet",w=b.face,k=b.phase;else if(!g&&m){u="soc-wave";const _=[...a.get(f)??[]][0],C=_?e.dolls.get(_)?.d:void 0;w=C?C.x<e.dolls.get(f).d.x?-1:1:0}else!g&&y?(u="soc-"+y.kind,w=y.face,k=y.phase):!g&&$&&(u="soc-baby",w=$);const L=u+w;if(h.dataset.soc===L)continue;if(h.classList.remove(...Pu),!u){delete h.dataset.soc;continue}h.dataset.soc=L,h.classList.add(u),w&&h.classList.add(w<0?"soc-l":"soc-r");const x=ze*2;h.style.setProperty("--soc-delay",po(k,x,e.now)+"ms"),u==="soc-duet"&&h.style.setProperty("--amb-delay",po(k,ze*2,e.now)+"ms")}for(const f of e.layer.querySelectorAll("[data-soc]"))f.dataset.id||f.dataset.pid,[...e.dolls.values()].some(h=>h.el===f)||(f.classList.remove(...Pu),delete f.dataset.soc);const l=[...e.dolls.values()].filter(f=>f.d.lying).map(f=>f.d),c=O9([...o.entries()].map(([f,h])=>({key:f,...Iu(h,n)})),e.beds??[],l);for(const[f,h]of o){const g=c?.get(f);if(g){const u=g.dx*n,w=g.dy*n,k=parseFloat(h.dataset.socDx||"0"),L=parseFloat(h.dataset.socDy||"0");if(Math.abs(u-k)<1&&Math.abs(w-L)<1)continue;h.dataset.socDx=String(u),h.dataset.socDy=String(w),h.classList.toggle("soc-trot",(Math.abs(u-k)>12||Math.abs(w-L)>12)&&!e.reduced),h.classList.add("soc-snug","soc-foot"),h.style.translate=`${u.toFixed(1)}px ${w.toFixed(1)}px`,(Math.abs(u-k)>12||Math.abs(w-L)>12)&&setTimeout(()=>h.classList.remove("soc-trot"),1300);continue}const y=r.pets.get(f),b=y?y.dx*n:0,$=h.classList.contains("soc-foot")||h.dataset.socDy;$&&(delete h.dataset.socDy,h.classList.remove("soc-foot"));const m=parseFloat(h.dataset.socDx||"0");!$&&Math.abs(b-m)<1||(h.dataset.socDx=String(b),h.classList.toggle("soc-trot",Math.abs(b-m)>12&&!e.reduced),h.classList.toggle("soc-snug",!!y),h.style.translate=b?`${b.toFixed(1)}px 0`:"",Math.abs(b-m)>12&&setTimeout(()=>h.classList.remove("soc-trot"),1300))}const d=e.layer.querySelector(":scope > .baby");d&&d.classList.toggle("soc-coo",r.babyCoo)}function q9(e){return!!(e.held?.left&&Tt(e.held.left.kind))||!!(e.held?.right&&Tt(e.held.right.kind))}function la(e,t){const n=zf(t);return!n||t.seat?.pose==="lie"||Hf(e,t,"clean")||q9(t)?null:n}function Ln(){return typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}function F9(e){!e||Ln()||(e.classList.remove("wiggle"),e.offsetWidth,e.classList.add("wiggle"),window.setTimeout(()=>e.classList.remove("wiggle"),480))}const j9=".round, .thing";function Z9(){let e=null;const t=()=>{e?.classList.remove("pressing"),e=null};document.addEventListener("pointerdown",n=>{t();const s=n.target?.closest?.(j9);s&&(s.classList.add("pressing"),e=s)},{capture:!0,passive:!0});for(const n of["pointerup","pointercancel","dragstart","blur"])window.addEventListener(n,t,{capture:!0,passive:!0});document.addEventListener("pointerup",n=>{if(Ln())return;const s=n.target?.closest("button");s&&(s.classList.remove("spring"),s.offsetWidth,s.classList.add("spring"))},!0)}const Vo=1500;function G9(e,t){return!e||!t?[]:mo.filter(n=>(t[n]??0)>(e[n]??0))}function Y9(e,t){return e.length?t&&e.includes(t)?t:e[0]??null:null}function m1(){return{playing:null,until:0,pending:null}}function K9(e,t,n){return!e.playing||n>=e.until?{q:{playing:t,until:n+Vo,pending:null},start:t}:{q:{...e,pending:t},start:null}}function X9(e,t){return e.playing&&t>=e.until?e.pending?{q:{playing:e.pending,until:t+Vo,pending:null},start:e.pending}:{q:m1(),start:null}:{q:e,start:null}}const J9=[{cls:"nb-star",a:-56,dl:0},{cls:"nb-heart",a:-28,dl:40},{cls:"nb-star",a:0,dl:20},{cls:"nb-heart",a:28,dl:50},{cls:"nb-star",a:56,dl:10},{cls:"nb-spark",a:-78,dl:30},{cls:"nb-spark",a:78,dl:60}];function eE(e){const t=e==="hungry"?"nb-crumb":e==="sleepy"?"nb-z":e==="clean"?"nb-bubble":"nb-spark",n=J9.map(s=>s.cls==="nb-heart"?`<i class="nb-heart" style="--a:${s.a}deg;--dl:${s.dl}ms">♥</i>`:`<i class="${s.cls}" style="--a:${s.a}deg;--dl:${s.dl}ms"></i>`);return n.push(t==="nb-z"?'<i class="nb-z" style="--a:12deg;--dl:35ms">z</i>':`<i class="${t}" style="--a:12deg;--dl:35ms"></i>`),`<div class="need-burst need-burst-${e}" data-need-cele="${e}" aria-hidden="true"><span class="nb-aura"></span>${n.join("")}</div>`}const y1=_t("khg.showWishes"),ca=()=>{try{return localStorage.getItem(y1)!=="0"}catch{return!0}},tE={sleepy:'<svg viewBox="0 0 40 40"><rect x="5" y="20" width="30" height="10" rx="3" fill="#8fb8ff" stroke="#5b3d5c" stroke-width="2.5"/><rect x="7" y="15" width="10" height="7" rx="3" fill="#fff" stroke="#5b3d5c" stroke-width="2.5"/><path d="M6 30 V34 M34 30 V34" stroke="#5b3d5c" stroke-width="2.5" stroke-linecap="round"/><path d="M24 6 H31 L24 13 H31" fill="none" stroke="#5b3d5c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg>',hungry:'<svg viewBox="0 0 40 40"><circle cx="20" cy="23" r="12" fill="#ff6b6b" stroke="#5b3d5c" stroke-width="2.5"/><path d="M20 11 V6" stroke="#5b3d5c" stroke-width="2.5" stroke-linecap="round"/><path d="M21 9 Q28 4 31 9 Q26 13 21 9 Z" fill="#7bd389" stroke="#5b3d5c" stroke-width="2"/></svg>',playful:'<svg viewBox="0 0 40 40"><ellipse cx="20" cy="16" rx="10" ry="12" fill="#ffd166" stroke="#5b3d5c" stroke-width="2.5"/><path d="M18 28 L22 28 L20 31 Z" fill="#ffd166" stroke="#5b3d5c" stroke-width="2"/><path d="M20 31 Q16 34 20 37" fill="none" stroke="#5b3d5c" stroke-width="2" stroke-linecap="round"/></svg>',clean:'<svg viewBox="0 0 40 40"><circle cx="15" cy="23" r="9" fill="#bfe9ff" stroke="#5b3d5c" stroke-width="2.5"/><circle cx="27" cy="14" r="6" fill="#bfe9ff" stroke="#5b3d5c" stroke-width="2.5"/><circle cx="29" cy="29" r="4" fill="#bfe9ff" stroke="#5b3d5c" stroke-width="2"/><path d="M11 19 Q13 17 15 17" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>'},nE={sleepy:"wants a nap",hungry:"wants a snack",playful:"wants to play",clean:"wants a bath"},sE='<svg viewBox="0 0 48 48"><path d="M6 28 Q24 8 42 28" fill="none" stroke="#5b3d5c" stroke-width="3" stroke-linecap="round"/><ellipse cx="24" cy="30" rx="14" ry="11" fill="#fff" stroke="#5b3d5c" stroke-width="3"/><circle cx="20" cy="30" r="5" fill="#ffd166" stroke="#5b3d5c" stroke-width="2.5"/><circle cx="31" cy="24" r="3" fill="#fff" stroke="#5b3d5c" stroke-width="2"/></svg>',oE='<svg viewBox="0 0 48 48"><ellipse cx="24" cy="30" rx="14" ry="11" fill="#eee" stroke="#5b3d5c" stroke-width="3"/><path d="M10 40 L38 18" stroke="#5b3d5c" stroke-width="3" stroke-linecap="round"/></svg>',w1=(e,t)=>e==="sleepy"?/(^|-|:)bed$|bunk-bed|canopy-bed/.test(t):e==="hungry"?Ts(t):e==="clean"?Yn(t):Jo(t);function iE(e,t,n){const s=e.rooms[t.room]?.items??[],o=a=>n==="sleepy"?/bed|crib|cot/.test(a):n==="hungry"?Ts(a)||Tt(a):n==="clean"?Yn(a):Jo(a);let i=null,r=1/0;for(const a of s)if(o(a.kind)){const l=Math.abs(a.x-t.x);l<r&&(r=l,i=a.x)}return i}function rE(e,t){const n=o=>w1(t,o);if((e.rooms[e.currentRoom]?.items??[]).some(o=>n(o.kind)))return null;const s=["living","bedroom","kitchen","salon","nursery","bathroom","backyard"];for(const o of s){if(o===e.currentRoom)continue;if((e.rooms[o]?.items??[]).some(r=>n(r.kind)))return o}return null}function aE(e){const t=new Map,n=new Map,s=new Map;let o=0,i=performance.now(),r=0,a=0;const l=document.createElement("button");l.type="button",l.className="menuRow",l.id="btnWishes",l.innerHTML='<span class="mIco" id="wishIco"></span><span class="mLabel">Show wishes</span>';const c=()=>{const u=ca();l.querySelector("#wishIco").innerHTML=u?sE:oE,l.setAttribute("aria-label",u?"Wishes on":"Wishes off"),l.setAttribute("aria-pressed",String(u))};l.addEventListener("click",()=>{try{localStorage.setItem(y1,ca()?"0":"1")}catch{}c(),B.click(),b(),X(ca()?"Wishes on":"Wishes off",1400)}),e.menuAfter?.insertAdjacentElement("afterend",l),c();function d(u,w){if(u.querySelector(":scope > .need-burst")?.remove(),u.classList.add("need-glow"),u.dataset.needCele=w,Ln()){setTimeout(()=>{u.classList.remove("need-glow"),u.dataset.needCele===w&&delete u.dataset.needCele},Vo);return}u.insertAdjacentHTML("beforeend",eE(w));const k=u.querySelector(":scope > .need-burst");k&&h(u,k),requestAnimationFrame(()=>{k&&k.isConnected&&h(u,k)});const L=u.querySelector(":scope > .inner");L?.classList.remove("need-hop"),L?.offsetWidth,L?.classList.add("need-hop"),setTimeout(()=>{u.querySelector(":scope > .need-burst")?.remove(),L?.classList.remove("need-hop"),u.classList.remove("need-glow"),u.dataset.needCele===w&&delete u.dataset.needCele},Vo)}function f(u){u.querySelector(":scope > .need-friend-heart")||Ln()||(u.insertAdjacentHTML("beforeend",'<div class="need-friend-heart" aria-hidden="true"></div>'),setTimeout(()=>u.querySelector(":scope > .need-friend-heart")?.remove(),Vo))}function h(u,w){const k=u.offsetWidth?u.getBoundingClientRect().width/u.offsetWidth:1;k>0&&Number.isFinite(k)&&w.style.setProperty("--nbs",k.toFixed(3));const L=u.querySelector(".inner svg .dollhead")||u.querySelector(".dollhead"),x=u.getBoundingClientRect();if(!x.width||!x.height)return;if(!L){w.style.left="50%",w.style.top="10%";return}const _=L.getBoundingClientRect();if(!_.width){w.style.left="50%",w.style.top="10%";return}w.style.left=((_.left+_.width/2-x.left)/x.width*100).toFixed(1)+"%",w.style.top=((_.top-x.top)/x.height*100-10).toFixed(1)+"%"}function g(u,w,k){const L=u.offsetWidth?u.getBoundingClientRect().width/u.offsetWidth:1;if(L>0&&Number.isFinite(L)&&w.style.setProperty("--nbs",L.toFixed(3)),!k){w.style.left="",w.style.bottom="";return}const x=u.querySelector(".inner svg .dollhead");if(!x)return;const _=u.getBoundingClientRect(),C=x.getBoundingClientRect();!_.width||!_.height||!C.width||(w.style.left=((C.left+C.width/2-_.left)/_.width*100).toFixed(1)+"%",w.style.bottom=((_.bottom-C.top)/_.height*100+4).toFixed(1)+"%")}function y(u){const w=u.querySelector(".inner svg .dollhead");if(!w)return;const k=u.getBoundingClientRect(),L=w.getBoundingClientRect();!k.width||!k.height||!L.width||(u.style.setProperty("--zx",((L.left+L.width*.7-k.left)/k.width*100).toFixed(1)+"%"),u.style.setProperty("--zy",((L.top-k.top)/k.height*100-14).toFixed(1)+"%"))}function b(){const u=e.get(),w=ca();for(const x of e.layer.querySelectorAll(".char[data-cid]")){const _=u.characters.find(q=>q.id===x.dataset.cid);if(!_)continue;const C={sleepy:3,hungry:3,playful:3,clean:3};for(const q of mo)C[q]=yo(_,q);const N=t.get(_.id),V=Date.now();let F=n.get(_.id)??m1();const re=X9(F,V);F=re.q;let be=re.start;const ve=G9(N,C);if(ve.length){const q=Y9(ve,la(u,_));if(q){const se=K9(F,q,V);F=se.q,se.start&&(be=se.start)}}if(n.set(_.id,F),be){d(x,be),B.sparkle();const q=u.characters.filter(se=>se.id!==_.id&&se.room===_.room&&Math.hypot(se.x-_.x,se.y-_.y)<260);for(const se of q){const Se=e.layer.querySelector(`.char[data-cid="${CSS.escape(se.id)}"]`);Se&&f(Se)}}t.set(_.id,C);const j=la(u,_),O=!!_.seat&&_.seat.pose==="lie";x.classList.toggle("need-snooze",O),O?requestAnimationFrame(()=>y(x)):(x.style.removeProperty("--zx"),x.style.removeProperty("--zy")),x.classList.toggle("need-sleepy",j==="sleepy"&&!O);let R=x.querySelector(":scope > .need-bubble");if(!j||!w){if(R){R.classList.remove("show");const q=R;setTimeout(()=>{q.classList.contains("show")||q.remove()},450)}continue}R||(R=document.createElement("div"),R.className="need-bubble",R.innerHTML='<i class="nb-dot1"></i><i class="nb-dot2"></i><span class="nb-cloud"></span>',x.appendChild(R)),R.dataset.need!==j&&(R.dataset.need=j,R.querySelector(".nb-cloud").innerHTML=tE[j],R.setAttribute("role","img"),R.setAttribute("aria-label",nE[j]));const G=iE(u,_,j),z=G==null?0:Math.max(-1,Math.min(1,(G-_.x)/300));R.style.setProperty("--lean",String(Math.round(z*100)/100));const U=R;requestAnimationFrame(()=>{g(x,U,O),U.classList.add("show")})}for(const x of t.keys())u.characters.some(_=>_.id===x)||(t.delete(x),n.delete(x));const k=new Set;if(w){for(const x of u.characters)if(x.room===u.currentRoom&&la(u,x)){for(const _ of mo)if(yo(x,_)<=1)for(const C of u.rooms[u.currentRoom]?.items??[])w1(_,C.kind)&&k.add(C.id)}}for(const x of e.layer.querySelectorAll(".item[data-id]"))x.classList.toggle("need-hint",k.has(x.dataset.id));const L=document.getElementById("tabs");if(L){const x=document.body.classList.contains("mode-play");let _=null;if(w&&x)for(const C of u.characters){if(C.room!==u.currentRoom)continue;const N=la(u,C);if(N&&(_=rE(u,N),_))break}for(const C of L.querySelectorAll("[data-room]"))C.classList.toggle("need-elsewhere",!!_&&C.dataset.room===_)}e.afterPaint?.()}function $(){if(!e.speaks())return;const u=e.get(),w=Date.now();for(const k of u.characters)if(k.room===u.currentRoom)for(const L of mb(u,k)){const x=k.id+"|"+L;w-(s.get(x)??0)<2500||(s.set(x,w),e.dispatch({type:"need/meet",id:k.id,need:L}))}}function m(u){const w=performance.now(),k=u??Math.min(w-i,5e3);if(i=w,u==null&&document.visibilityState!=="visible")return;if(!e.canDrift()||!e.speaks()){o=0;return}if(o+=k,o<hb(e.get(),a))return;o=0,a++;const L=bb(e.get(),r++);L&&e.dispatch({type:"need/drift",id:L.id,need:L.need})}e.subscribe(()=>{b(),setTimeout($,0)}),e.layer.addEventListener("pointerup",u=>{u.target.closest?.(".char[data-cid]")&&(s.clear(),$())}),setInterval(()=>{document.hidden||(m(),b())},1e3),document.addEventListener("visibilitychange",()=>{i=performance.now()}),b(),new URLSearchParams(location.search).has("needsqa")&&(window.__needs={tick:u=>m(u),visible:()=>o,paint:b,care:$,CELEBRATE_MS:Vo})}function lE(e){const t=e.scale;let n=0;e.overflowR>1&&e.overflowL>1?n=-e.overflowL:e.overflowR>1?n=e.overflowR:e.overflowL>1&&(n=-e.overflowL);const s=e.cam+n/t,o=Math.max(0,Math.min(e.maxCam,s)),i=s-o,r=e.nudgeX&&Math.abs(i)>.5?e.kidX-i:e.kidX;return{cam:o,kidX:r}}function cE(e){const t=e.trim().split(/\s+/).filter(Boolean);return t.length?t.length===1?t[0].slice(0,2).toUpperCase():(t[0][0]+t[1][0]).toUpperCase():"?"}function dE(e,t=3){const n=[...e].sort((l,c)=>l.x-c.x||l.id.localeCompare(c.id)),s=[],o=[],i=(l,c,d,f)=>d===void 0||f===void 0||l.y===void 0||l.h===void 0?l.lane===c:Math.abs(d-c*f-(l.y-l.lane*l.h))<(f+l.h)/2,r=(l,c,d,f,h)=>s.some(g=>i(g,d,f,h)&&Math.abs(g.x-l)<(g.w+c)/2+8),a=[];for(const l of n){let c=-1;for(let d=0;d<t;d++)if(!r(l.x,l.w,d,l.y,l.h)){c=d;break}c<0?a.push(l):(s.push({x:l.x,w:l.w,lane:c,y:l.y,h:l.h}),o.push({id:l.id,lane:c,initials:!1}))}for(const l of a){const c=Math.min(l.w,44);let d=0;for(let f=0;f<t;f++)if(!r(l.x,c,f,l.y,l.h)){d=f;break}s.push({x:l.x,w:c,lane:d,y:l.y,h:l.h}),o.push({id:l.id,lane:d,initials:!0})}return o}let fE=0;function b1(e=document){const t=[...e.querySelectorAll(".nametag")].filter(o=>{const i=o.getBoundingClientRect();return i.width>2&&i.height>2});if(!t.length)return;const n=t.map(o=>{o.dataset.tagId||(o.dataset.tagId="tg"+(++fE).toString(36)),o.dataset.full||(o.dataset.full=(o.textContent||"").trim()),o.classList.contains("is-initials")||(o.dataset.fullW=String(o.getBoundingClientRect().width));const i=o.getBoundingClientRect(),r=Number(o.dataset.fullW)||i.width,a=(parseFloat(getComputedStyle(o).fontSize)||16)*1.35,l=Number(o.style.getPropertyValue("--tag-lane"))||0;return{id:o.dataset.tagId,x:i.left+i.width/2,w:r,y:i.bottom+l*a,h:Math.max(a,i.height)}}),s=new Map(dE(n).map(o=>[o.id,o]));for(const o of t){const i=s.get(o.dataset.tagId||"");if(!i)continue;const r=o.dataset.full||"",a=i.initials?cE(r):r;o.textContent!==a&&(o.textContent=a),o.classList.toggle("is-initials",i.initials),o.style.setProperty("--tag-lane",String(i.lane))}}const Kd=120,pE=300,hE=.25,uE=500;function gE(e){return!Number.isFinite(e)||e<=0?Kd:Math.round(Math.min(pE,Math.max(Kd,e)))}function mE(e){return e.reduced||e.first||e.sinceResizeMs<uE||!(e.jumpFrac<=hE)?0:gE(e.avgGapMs*1.15)}let v1=-1/0;if(typeof window<"u"){const e=()=>{v1=performance.now()};window.addEventListener("resize",e),window.addEventListener("orientationchange",e)}function Bu(e,t,n){if(!e)return NaN;const s=parseFloat(e),o=parseFloat(t);return!Number.isFinite(s)||!Number.isFinite(o)?NaN:e.endsWith("%")&&t.endsWith("%")?Math.abs(o-s)/100:e.endsWith("px")&&t.endsWith("px")&&n>0?Math.abs(o-s)/n:NaN}function ec(e,t,n,s=performance.now()){if(!(e.style.left===t&&e.style.top===n)){if(e.classList.contains("other")){const o=Number(e.dataset.glideAt||0);e.dataset.glideAt=String(s);const i=o?Math.min(s-o,600):Kd,a=(Number(e.dataset.glideGap||0)||i)*.5+i*.5;e.dataset.glideGap=String(a);const l=e.parentElement,c=Math.max(Bu(e.style.left,t,l?.clientWidth??0),Bu(e.style.top,n,l?.clientHeight??0)),d=mE({first:!o||!e.style.left,jumpFrac:c,sinceResizeMs:s-v1,reduced:Ln(),avgGapMs:a});e.style.transitionDuration=d+"ms",e.dataset.glideMs=String(d)}e.style.left=t,e.style.top=n}}function k1(e,t,n=t+"s"){return`${e} ${e===1?t:n}`}function yE(e,t){const n=t?.type??"";switch(e){case"locked":return"This house is locked 🔒 You can look around!";case"notyours":return n==="char/move"||n.startsWith("item/")?"That's hers to move 💛":"Only she can do that one 💛";case"cuddling":return"Someone is cuddling!";case"nohouse":return"That house isn't on the street anymore.";case"toobig":return"This house is super full! Put something away first.";default:return""}}function wE(e,t,n){const s=n?"the "+n.toLowerCase():"something";return e?t.type==="item/move"?`${e} moved ${s}`:t.type==="item/delete"?`${e} put ${s} away`:"":""}function bE(e=5e3){const t=new Map;return(n,s=Date.now())=>{const o=t.get(n)??-1/0;if(s-o<e)return!1;if(t.set(n,s),t.size>64)for(const[i,r]of t)s-r>e&&t.delete(i);return!0}}const vE="Everyone's already playing! Ask a grown-up to add your name.",kE=e=>`${e} is already on the list 💛`,_1="/cozy-preview/assets/window-CIKRGJz0.webp",_E=Object.freeze(Object.defineProperty({__proto__:null,default:_1},Symbol.toStringTag,{value:"Module"})),$1="#5a3d5c",Rt=`stroke="${$1}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`,$E={living:"#ff8fab",bedroom:"#c9a0dc",kitchen:"#8fd6a6",salon:"#f0a0d8",nursery:"#9ad7f5",bathroom:"#7ec8d6",backyard:"#80ed99"};function x1(e){return e==="living"&&Jn()}function xE(e){if(x1(e))return`<div class="sceneWin builtin-window painted" aria-hidden="true"><div class="pwin"><img class="artimg" alt="" draggable="false" src="${_1}"><i class="artnight" aria-hidden="true"></i></div></div>`;const t=$E[e]??"#ffb3c6";return`<div class="sceneWin builtin-window" aria-hidden="true"><svg viewBox="0 0 160 180">
    <path d="M18 20 H142 V150 H18 Z" fill="#fff6ea" ${Rt}/>
    <path d="M28 30 H132 V118 H28 Z" fill="#b9e3ff" ${Rt}/>
    <path d="M80 30 V118 M28 74 H132" ${Rt} stroke-width="3"/>
    <circle cx="48" cy="52" r="10" fill="#fff" opacity=".85"/>
    <ellipse cx="108" cy="48" rx="16" ry="8" fill="#fff" opacity=".8"/>
    <path d="M40 118 Q58 96 70 118 Q90 100 112 118" fill="#7dce8a" stroke="${$1}" stroke-width="3"/>
    <rect x="96" y="86" width="8" height="32" rx="3" fill="#6b4a32" ${Rt} stroke-width="2"/>
    <circle cx="100" cy="80" r="12" fill="#5cc985" ${Rt} stroke-width="2"/>
    <path d="M8 16 Q6 80 16 154" fill="none" stroke="${t}" stroke-width="16" stroke-linecap="round"/>
    <path d="M152 16 Q154 80 144 154" fill="none" stroke="${t}" stroke-width="16" stroke-linecap="round"/>
    <rect x="46" y="146" width="68" height="12" rx="4" fill="#ffe7c2" ${Rt}/>
  </svg></div>`}function ME(){return`<div class="sceneRug" aria-hidden="true"><svg viewBox="0 0 200 80">
    <ellipse cx="100" cy="48" rx="92" ry="24" fill="#ffc8dd" ${Rt}/>
    <ellipse cx="100" cy="48" rx="64" ry="15" fill="#bde0fe" ${Rt} stroke-width="3"/>
    <ellipse cx="100" cy="48" rx="28" ry="7" fill="#fff6ea"/>
  </svg></div>
  <div class="sceneLamp" aria-hidden="true"><svg viewBox="0 0 80 160">
    <path d="M18 52 L30 8 H50 L62 52 Z" fill="#ffd166" ${Rt}/>
    <rect x="36" y="52" width="8" height="78" rx="4" fill="#c9a0dc" ${Rt}/>
    <ellipse cx="40" cy="136" rx="26" ry="8" fill="#b388d6" ${Rt}/>
    <circle cx="34" cy="28" r="4" fill="#fff" opacity=".8"/>
  </svg></div>
  <div class="scenePlant" aria-hidden="true"><svg viewBox="0 0 90 140">
    <path d="M45 128 C45 90 18 78 20 48 C40 58 44 80 45 128" fill="#5cc985" ${Rt}/>
    <path d="M45 128 C45 92 74 70 78 40 C58 54 50 82 45 128" fill="#80ed99" ${Rt}/>
    <path d="M45 128 C40 96 28 88 22 70" fill="none" stroke="#3d9a62" stroke-width="3"/>
    <path d="M30 132 H62 L56 118 H36 Z" fill="#e07a5f" ${Rt}/>
    <ellipse cx="46" cy="126" rx="16" ry="5" fill="#c4634a"/>
  </svg></div>`}function LE(e,t){return t==="backyard"?[]:[{id:e("rug"),kind:"rug",x:1152,y:540,flip:!1,z:0,scale:1},{id:e("lamp"),kind:"lamp",x:804,y:470,flip:!1,z:0,scale:1},{id:e("plant"),kind:"plant",x:1584,y:480,flip:!1,z:0,scale:1}]}let oo="",M1=null;function EE(e){M1=e,oo=""}function SE(e,t,n){const s=M1?.(t,n);if(s!=null){const a="custom|"+t;if(a===oo&&e.childElementCount)return;oo=a,e.innerHTML=s,e.dataset.room=t;return}if(t==="backyard"){const a="yard|"+t;if(a===oo&&e.childElementCount)return;oo=a,e.innerHTML="",e.dataset.room=t;return}const o=n.length===0,i=n.some(a=>/window|curtain/i.test(a.kind)),r=t+(o?"|e":"")+(i?"|w":"")+(x1(t)?"|p":"");r===oo&&e.childElementCount||(oo=r,e.innerHTML=(i?"":xE(t))+(o?ME():""),e.dataset.room=t)}let Ou=null;function TE(e,t){if(e==="backyard")return"backyard";Ou??=jn().rooms;const n=Ou[e];return!n||t.wallTile||t.floorTile||t.wallpaper.toLowerCase()!==n.wallpaper.toLowerCase()||t.floor.toLowerCase()!==n.floor.toLowerCase()||t.pattern!==n.pattern?null:"room-"+e}const AE={backyard:{w:4800,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,1200]]},barn:{w:3800,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,200]]},clubhouse:{w:5200,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,1200],[4800,400]]},park:{w:5800,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,1200],[4800,1e3]]},ranch:{w:7200,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,1200],[4800,1200],[6e3,1200]]},"room-bathroom":{w:4800,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,1200]]},"room-bedroom":{w:4800,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,1200]]},"room-kitchen":{w:4800,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,1200]]},"room-living":{w:4800,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,1200]]},"room-nursery":{w:4800,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,1200]]},"room-salon":{w:4800,h:1200,tiles:[[0,1200],[1200,1200],[2400,1200],[3600,1200]]}},Du=Object.assign({"../../assets/art/scene/backyard.webp":()=>p(()=>import("./backyard-D2asoOn9.js"),[]).then(e=>e.default),"../../assets/art/scene/barn.webp":()=>p(()=>import("./barn-CuZvC5pF.js"),[]).then(e=>e.default),"../../assets/art/scene/clubhouse.webp":()=>p(()=>import("./clubhouse-BPTDFNMs.js"),[]).then(e=>e.default),"../../assets/art/scene/map-portrait.webp":()=>p(()=>import("./map-portrait-DlLRxJXt.js"),[]).then(e=>e.default),"../../assets/art/scene/map.webp":()=>p(()=>import("./map-rTezHo5N.js"),[]).then(e=>e.default),"../../assets/art/scene/park.webp":()=>p(()=>import("./park-BHxAan6S.js"),[]).then(e=>e.default),"../../assets/art/scene/ranch.webp":()=>p(()=>import("./ranch-lUp516wp.js"),[]).then(e=>e.default),"../../assets/art/scene/room-bathroom.webp":()=>p(()=>import("./room-bathroom-D55ZdJqE.js"),[]).then(e=>e.default),"../../assets/art/scene/room-bedroom.webp":()=>p(()=>import("./room-bedroom-BUdG8DSZ.js"),[]).then(e=>e.default),"../../assets/art/scene/room-kitchen.webp":()=>p(()=>import("./room-kitchen-DBSjodA7.js"),[]).then(e=>e.default),"../../assets/art/scene/room-living.webp":()=>p(()=>import("./room-living-DE0h2-6k.js"),[]).then(e=>e.default),"../../assets/art/scene/room-nursery.webp":()=>p(()=>import("./room-nursery-Xq68P00f.js"),[]).then(e=>e.default),"../../assets/art/scene/room-salon.webp":()=>p(()=>import("./room-salon-DK6UyyJC.js"),[]).then(e=>e.default)}),tc=new Map;for(const e in Du){const t=(e.split("/").pop()||"").replace(/\.webp$/i,"");t&&!t.startsWith("_")&&tc.set(t,Du[e])}const PE=Object.assign({"../../assets/art/scene-tiles/backyard/backyard.0.webp":()=>p(()=>import("./backyard.0-vsvuydUV.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/backyard/backyard.1.webp":()=>p(()=>import("./backyard.1-CAS5z9Jh.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/backyard/backyard.2.webp":()=>p(()=>import("./backyard.2-Br8_CM3g.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/backyard/backyard.3.webp":()=>p(()=>import("./backyard.3-CBHeMOam.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/barn/barn.0.webp":()=>p(()=>import("./barn.0-NJwiAFNA.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/barn/barn.1.webp":()=>p(()=>import("./barn.1-DpG1q0gS.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/barn/barn.2.webp":()=>p(()=>import("./barn.2-Cc-3kQT6.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/barn/barn.3.webp":()=>p(()=>import("./barn.3-CecwdRcc.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/clubhouse/clubhouse.0.webp":()=>p(()=>import("./clubhouse.0-Bx9PmmVV.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/clubhouse/clubhouse.1.webp":()=>p(()=>import("./clubhouse.1-hH_Crto4.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/clubhouse/clubhouse.2.webp":()=>p(()=>import("./clubhouse.2-DmL6_81q.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/clubhouse/clubhouse.3.webp":()=>p(()=>import("./clubhouse.3-veyA6bVc.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/clubhouse/clubhouse.4.webp":()=>p(()=>import("./clubhouse.4-C0LauP6s.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/park/park.0.webp":()=>p(()=>import("./park.0-Coxx2McE.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/park/park.1.webp":()=>p(()=>import("./park.1-MU99fsV6.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/park/park.2.webp":()=>p(()=>import("./park.2-qLtJICjB.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/park/park.3.webp":()=>p(()=>import("./park.3-DZvdAEim.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/park/park.4.webp":()=>p(()=>import("./park.4-BqUTtR_s.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/ranch/ranch.0.webp":()=>p(()=>import("./ranch.0-BRve-kIf.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/ranch/ranch.1.webp":()=>p(()=>import("./ranch.1-f1mNHEPE.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/ranch/ranch.2.webp":()=>p(()=>import("./ranch.2-BjoIr_81.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/ranch/ranch.3.webp":()=>p(()=>import("./ranch.3-BI44lmlJ.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/ranch/ranch.4.webp":()=>p(()=>import("./ranch.4-r2mDWPSr.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/ranch/ranch.5.webp":()=>p(()=>import("./ranch.5-BTYXedUa.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-bathroom/room-bathroom.0.webp":()=>p(()=>import("./room-bathroom.0-D7Me058j.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-bathroom/room-bathroom.1.webp":()=>p(()=>import("./room-bathroom.1-BgoIRGci.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-bathroom/room-bathroom.2.webp":()=>p(()=>import("./room-bathroom.2-GU-7hNDf.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-bathroom/room-bathroom.3.webp":()=>p(()=>import("./room-bathroom.3-Cq2ua7Jq.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-bedroom/room-bedroom.0.webp":()=>p(()=>import("./room-bedroom.0-BE6AcThX.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-bedroom/room-bedroom.1.webp":()=>p(()=>import("./room-bedroom.1-B_0pWH1X.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-bedroom/room-bedroom.2.webp":()=>p(()=>import("./room-bedroom.2-CxQOkOm6.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-bedroom/room-bedroom.3.webp":()=>p(()=>import("./room-bedroom.3-D69Y9gTh.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-kitchen/room-kitchen.0.webp":()=>p(()=>import("./room-kitchen.0-CvZReVWW.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-kitchen/room-kitchen.1.webp":()=>p(()=>import("./room-kitchen.1-DS1Xwodh.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-kitchen/room-kitchen.2.webp":()=>p(()=>import("./room-kitchen.2-D6u50UMl.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-kitchen/room-kitchen.3.webp":()=>p(()=>import("./room-kitchen.3-BMkCpIAJ.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-living/room-living.0.webp":()=>p(()=>import("./room-living.0-A8-tCX9S.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-living/room-living.1.webp":()=>p(()=>import("./room-living.1-CALTtDMd.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-living/room-living.2.webp":()=>p(()=>import("./room-living.2-Bxe0zxSt.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-living/room-living.3.webp":()=>p(()=>import("./room-living.3-CPHtx-6b.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-nursery/room-nursery.0.webp":()=>p(()=>import("./room-nursery.0-COAEwapA.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-nursery/room-nursery.1.webp":()=>p(()=>import("./room-nursery.1-BM5pQ-Bb.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-nursery/room-nursery.2.webp":()=>p(()=>import("./room-nursery.2-2L6O5qxr.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-nursery/room-nursery.3.webp":()=>p(()=>import("./room-nursery.3-Cp8CBs_W.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-salon/room-salon.0.webp":()=>p(()=>import("./room-salon.0-CNPvSncr.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-salon/room-salon.1.webp":()=>p(()=>import("./room-salon.1-ConvfJGm.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-salon/room-salon.2.webp":()=>p(()=>import("./room-salon.2-DSXEMGpE.js"),[]).then(e=>e.default),"../../assets/art/scene-tiles/room-salon/room-salon.3.webp":()=>p(()=>import("./room-salon.3-BwNOo_v-.js"),[]).then(e=>e.default)}),ii=new Map;for(const[e,t]of Object.entries(AE)){const n=t.tiles.map(([s,o],i)=>({x:s,w:o,get:PE[`../../assets/art/scene-tiles/${e}/${e}.${i}.webp`]}));tc.has(e)&&n.length&&n.every(s=>!!s.get)&&ii.set(e,{w:t.w,parts:n})}const zu=!1;function RE(){try{const e=new URLSearchParams(location.search).get("tiles");return e==="1"?!1:e==="0"?!0:!zu}catch{return!zu}}function CE(){try{if(new URLSearchParams(location.search).get("art")==="v1")return!0}catch{}return!Xf()}const On=new Map,IE=24;function BE(e){let t=On.get(e);if(t)return t;const n=tc.get(e),s={state:"loading",p:null};for(s.p=Ws(n).then(o=>(s.state="ok",s.url=o,o)).catch(()=>(s.state="failed",On.get(e)===s&&On.delete(e),null)),On.set(e,s);On.size>IE;)On.delete(On.keys().next().value);return s}const nc=new Set;function Wi(e,t){e.querySelectorAll(":scope > img.sceneArt").forEach(s=>{s.removeAttribute("src"),s.remove()}),nc.delete(e),Ct.delete(e),Ct.size||E1();const n=t??e.__sceneMark;n&&(n.classList.remove("sceneArtOn"),delete n.dataset.sceneArt)}function L1(e){for(const t of[...nc])t!==e&&(t.dataset.sceneWant="",Wi(t,null))}function _o(e,t,n=e){const s=t&&tc.has(t)&&!CE()?t:null;if(e.dataset.sceneWant=s??"",e.__sceneMark=n,!s){Wi(e,n);return}if(L1(e),ii.has(s)&&!RE()){DE(e,s,n);return}Ct.has(e)&&Wi(e,n);const o=BE(s),i=l=>{if(e.dataset.sceneWant!==s)return;let c=e.querySelector(":scope > img.sceneArt");if(c&&c.getAttribute("src")===l&&!c.hidden){n.classList.add("sceneArtOn"),n.dataset.sceneArt=s;return}c||(c=document.createElement("img"),c.className="sceneArt",c.alt="",c.setAttribute("aria-hidden","true"),c.draggable=!1,c.decoding="async",e.prepend(c)),nc.add(e);const d=c;if(d.getAttribute("src")===l){r(d);return}d.hidden=!0,n.classList.remove("sceneArtOn"),delete n.dataset.sceneArt,d.src=l,d.decode().then(()=>{e.dataset.sceneWant===s&&d.isConnected&&d.getAttribute("src")===l&&r(d)},()=>{const f=Number(d.dataset.tries||"0");if(f<Rs.length&&e.dataset.sceneWant===s&&d.isConnected){d.dataset.tries=String(f+1),setTimeout(()=>{e.dataset.sceneWant===s&&d.isConnected&&d.getAttribute("src")===l&&(d.removeAttribute("src"),i(l))},Rs[f]);return}o.state="failed",On.get(s)===o&&On.delete(s),e.dataset.sceneWant===s&&Wi(e,n)})},r=l=>{l.hidden=!1,n.classList.add("sceneArtOn"),n.dataset.sceneArt=s};if(o.state==="ok"){i(o.url);return}if(o.state==="failed"){Wi(e,n);return}n.classList.remove("sceneArtOn"),delete n.dataset.sceneArt;const a=e.querySelector(":scope > img.sceneArt");a&&(a.hidden=!0),o.p.then(l=>{l&&i(l)})}const Ct=new Map,Hu=new Map;let sr=0;function E1(){sr&&(clearInterval(sr),sr=0)}function OE(){sr||(sr=window.setInterval(()=>{if(!document.hidden)for(const e of Ct.keys())gp(e)},200))}function DE(e,t,n){const s=ii.get(t);let o=Ct.get(e);if(!o||o.scene!==t){e.querySelectorAll(":scope > img.sceneArt").forEach(r=>{r.removeAttribute("src"),r.remove()}),n.classList.remove("sceneArtOn"),delete n.dataset.sceneArt;const i=s.parts.map((r,a)=>{const l=document.createElement("img");return l.className="sceneArt sceneTile",l.alt="",l.setAttribute("aria-hidden","true"),l.draggable=!1,l.decoding="async",l.dataset.tile=String(a),l.hidden=!0,l.style.left=r.x/s.w*100+"%",l.style.width=r.w/s.w*100+"%",l});e.prepend(...i),o={scene:t,mark:n,imgs:i,shown:!1},Ct.set(e,o)}nc.add(e),OE(),gp(e)}function gp(e){const t=Ct.get(e);if(!t||e.dataset.sceneWant!==t.scene)return;const n=ii.get(t.scene),s=e.getBoundingClientRect();if(s.width<2)return;const o=innerWidth,i=o*.25,r=[];t.imgs.forEach((a,l)=>{const c=n.parts[l],d=s.left+c.x/n.w*s.width,f=d+c.w/n.w*s.width,h=f>-i&&d<o+i;f>0&&d<o&&r.push(a),h&&!a.dataset.state&&zE(e,t,a,l)}),!t.shown&&r.length&&r.every(a=>a.dataset.state==="ok")&&(t.shown=!0,t.mark.classList.add("sceneArtOn"),t.mark.dataset.sceneArt=t.scene)}function zE(e,t,n,s){n.dataset.state="loading";const o=t.scene+"."+s,i=Hu.get(o),r=i?Promise.resolve(i):Ws(()=>ii.get(t.scene).parts[s].get()).then(c=>(Hu.set(o,c),c)),a=(c,d=0)=>{Ct.get(e)!==t||!n.isConnected||(n.src=c,n.decode().then(()=>{Ct.get(e)!==t||!n.isConnected||n.dataset.state==="loading"&&(n.hidden=!1,n.dataset.state="ok",gp(e))},()=>{if(!(Ct.get(e)!==t||!n.isConnected)){if(d<Rs.length){setTimeout(()=>{Ct.get(e)===t&&n.isConnected&&n.dataset.state==="loading"&&(n.removeAttribute("src"),a(c,d+1))},Rs[d]);return}l()}}))},l=()=>{Ct.get(e)===t&&(Ct.delete(e),Ct.size||E1(),e.querySelectorAll(":scope > img.sceneTile").forEach(c=>{c.removeAttribute("src"),c.remove()}),ii.delete(t.scene),_o(e,t.scene,t.mark))};r.then(c=>a(c),()=>l())}const Qe="#5a3d5c",I=(e=4)=>`stroke="${Qe}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`,Dr=600,hn=["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#4dabf7","#b197fc"],kn=(e,t,n=3)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${Qe}"/><circle cx="${e+1}" cy="${t-1}" r="${n/3}" fill="#fff"/>`,co=(e,t)=>`<ellipse cx="${e}" cy="${t}" rx="5" ry="3" fill="#ff9bb5" opacity=".75"/>`,HE=(e,t,n,s)=>hn.map((o,i)=>`<path d="M${e-n+i*s} ${t} A${n-i*s} ${n-i*s} 0 0 1 ${e+n-i*s} ${t}" fill="none" stroke="${o}" stroke-width="${s}"/>`).join(""),WE=(e,t,n=1,s="#5cc985")=>`<g transform="translate(${e} ${t}) scale(${n})"><rect x="-12" y="-10" width="24" height="70" rx="8" fill="#c99366" ${I()}/>
  <circle cx="0" cy="-60" r="58" fill="${s}" ${I()}/><circle cx="-30" cy="-40" r="34" fill="${s}" ${I()}/><circle cx="32" cy="-38" r="36" fill="${s}" ${I()}/></g>`,Vn=(e,t,n=1)=>`<g transform="translate(${e} ${t}) scale(${n})"><rect x="-46" y="-50" width="92" height="50" rx="14" fill="#f5d27a" ${I()}/>
  <path d="M-30 -42 V-8 M0 -44 V-6 M30 -42 V-8" stroke="#d9a93f" stroke-width="4" stroke-linecap="round"/><path d="M-46 -26 H46" stroke="#c98a2e" stroke-width="5"/></g>`,VE=(e,t,n)=>{const s=Array.from({length:Math.floor((t-e)/70)+1},(o,i)=>`<rect x="${e+i*70-7}" y="${n-58}" width="14" height="64" rx="5" fill="#fff6e6" ${I(3)}/>`).join("");return`<rect x="${e}" y="${n-46}" width="${t-e}" height="11" rx="5" fill="#fff6e6" ${I(3)}/><rect x="${e}" y="${n-22}" width="${t-e}" height="11" rx="5" fill="#fff6e6" ${I(3)}/>${s}`};function UE(){const e=Tr;return`<svg class="parkScene ranchScene" viewBox="0 0 ${e} ${Dr}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="rcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7e8ff"/><stop offset="1" stop-color="#fff4fb"/></linearGradient></defs>
  <rect width="${e}" height="440" fill="url(#rcSky)"/>
  <g opacity=".55">${HE(1900,430,620,26)}</g>
  ${[160,820,1500,2300,3e3].map((t,n)=>`<g transform="translate(${t} ${70+n%2*34})"><ellipse cx="0" cy="0" rx="70" ry="24" fill="#fff"/><ellipse cx="40" cy="-14" rx="40" ry="22" fill="#fff"/><ellipse cx="-36" cy="-8" rx="30" ry="18" fill="#fff"/></g>`).join("")}
  <g transform="translate(${e-200} 92)"><circle r="48" fill="#ffe066" ${I()}/>${kn(-15,-6,4)}${kn(13,-6,4)}<path d="M-14 12 Q0 24 14 12" fill="none" ${I(3)}/>${co(-26,8)}${co(26,8)}</g>
  <path d="M-50 370 Q600 230 1300 350 T2600 330 T${e+100} 360 V460 H-50 Z" fill="#b6f0c8"/>
  <rect x="0" y="410" width="${e}" height="190" fill="#a6e3a0"/><path d="M0 410 H${e}" ${I()}/>
  <path d="M0 566 Q900 530 1800 570 T${e} 552 V600 H0 Z" fill="#f2dcb8" opacity=".9"/>
  ${WE(3560,400,.8,"#4fbf7a")}
  <!-- entrance gate with a rainbow arch -->
  <g class="ranchSign"><g class="ranchSignArt"><rect x="40" y="290" width="24" height="210" rx="6" fill="#c99366" ${I()}/><rect x="196" y="290" width="24" height="210" rx="6" fill="#c99366" ${I()}/>
    <path d="M18 312 A112 100 0 0 1 242 312" fill="none" stroke="${Qe}" stroke-width="44" stroke-linecap="round"/>
    ${hn.map((t,n)=>`<path d="M18 312 A112 100 0 0 1 242 312" fill="none" stroke="${t}" stroke-width="${36-n*6}" stroke-linecap="round"/>`).join("")}
    <rect x="22" y="250" width="216" height="40" rx="14" fill="#fff6e6" ${I(3)}/><text x="130" y="277" text-anchor="middle" font-size="19" font-weight="900" fill="${Qe}" font-family="Nunito, system-ui, sans-serif">RAINBOW RANCH</text></g></g>
  <!-- red barn with rainbow trim and banner -->
  <g transform="translate(270 0)">
    <path d="M0 470 V250 L60 180 H270 L330 250 V470 Z" fill="#ef5b5b" ${I(5)}/>
    <path d="M-10 254 L60 172 H270 L340 254" fill="none" stroke="${Qe}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
    ${hn.map((t,n)=>`<path d="M-10 254 L60 172 H270 L340 254" fill="none" stroke="${t}" stroke-width="3" transform="translate(0 ${-7+n*2.8})" stroke-linejoin="round"/>`).join("")}
    <rect x="115" y="215" width="100" height="56" rx="10" fill="#fff6e6" ${I(4)}/><path d="M115 215 L215 271 M215 215 L115 271" stroke="#ef5b5b" stroke-width="6"/>
    <rect x="95" y="330" width="140" height="140" rx="8" fill="#fff6e6" ${I(4)}/><rect x="108" y="342" width="56" height="128" fill="#d94848" ${I(3)}/><rect x="166" y="342" width="56" height="128" fill="#d94848" ${I(3)}/>
    <path d="M108 342 L164 470 M164 342 L108 470 M166 342 L222 470 M222 342 L166 470" stroke="#fff6e6" stroke-width="6"/>
    <g class="barnBanner" transform="translate(165 300)"><g class="ranchSignArt">${hn.map((t,n)=>`<rect x="${-120+n*40}" y="-16" width="40" height="30" fill="${t}"/>`).join("")}<rect x="-120" y="-16" width="240" height="30" fill="none" ${I(3)}/>
      <text x="0" y="6" text-anchor="middle" font-size="18" font-weight="900" fill="#fff" stroke="${Qe}" stroke-width="4" paint-order="stroke" font-family="Nunito, system-ui, sans-serif">RAINBOW RANCH</text></g></g>
  </g>
  ${Vn(640,560,.8)}${Vn(1950,470,.7)}${Vn(1880,470,.55)}${Vn(3115,470,.7)}${Vn(3115,425,.55)}
  <!-- the petting zoo moved into the barn: a sign by the barn door, sunflowers where the pen was -->
  ${Array.from({length:6},(t,n)=>{const s=1030+n*66,o=70+n%3*18;return`<g transform="translate(${s} 470)"><path d="M0 0 V-${o}" stroke="#40c057" stroke-width="6" stroke-linecap="round"/><ellipse cx="${n%2?9:-9}" cy="-${o/2}" rx="11" ry="5" fill="#69db7c" ${I(2.5)}/>${[0,45,90,135,180,225,270,315].map(i=>`<ellipse cx="${Math.cos(i*Math.PI/180)*14}" cy="${-o+Math.sin(i*Math.PI/180)*14}" rx="8" ry="5" transform="rotate(${i} ${Math.cos(i*Math.PI/180)*14} ${-o+Math.sin(i*Math.PI/180)*14})" fill="#ffd43b" ${I(2)}/>`).join("")}<circle cy="-${o}" r="10" fill="#a0522d" ${I(2.5)}/></g>`}).join("")}
  <!-- pond -->
  <ellipse cx="${Et.x}" cy="${Et.y}" rx="${Et.rx}" ry="${Et.ry}" fill="#8ecae6" ${I()}/><ellipse cx="${Et.x-15}" cy="${Et.y-6}" rx="70" ry="16" fill="#bde6f7"/>
  <!-- paddock fence + HORSES sign are their own depth layer (paddockFenceSVG) -->
  <!-- garden -->
  <rect x="3140" y="520" width="420" height="70" rx="20" fill="#b07d54" ${I()}/>
  <rect x="3260" y="430" width="160" height="40" rx="12" fill="#fff6e6" ${I(3)}/><text x="3340" y="458" text-anchor="middle" font-size="21" font-weight="900" fill="${Qe}" font-family="Nunito, system-ui, sans-serif">GARDEN</text>
  <path d="M3340 470 V500" ${I(5)}/>
  </svg>`}function QE(){return`<svg class="fenceLayer" viewBox="0 0 ${Tr} ${Dr}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  ${VE(2400,3080,470)}
  <rect x="2640" y="380" width="180" height="40" rx="12" fill="#fff6e6" ${I(3)}/><text x="2730" y="408" text-anchor="middle" font-size="21" font-weight="900" fill="${Qe}" font-family="Nunito, system-ui, sans-serif">HORSES</text>
  </svg>`}const S1=[{name:"Goat",say:"Meh-eh-eh!",snd:"bleat"},{name:"Sheep",say:"Baa!",snd:"baa"},{name:"Piglet",say:"Oink oink!",snd:"oink"},{name:"Chicks",say:"Peep peep!",snd:"peep"},{name:"Bunny",say:"*wiggle wiggle*",snd:"squeak"},{name:"Cow",say:"Moooo!",snd:"moo"}],da=(e,t,n,s=94)=>e.map((o,i)=>`<rect class="leg ${i%2?"b":"a"}" x="${o}" y="${t}" width="9" height="${s-t}" rx="4" fill="${n}" ${I(3)}/>`).join("");function Xd(e){switch(e){case 0:return`<svg viewBox="0 0 120 100">${da([32,44,70,82],60,"#efe6dc")}<path class="tail" d="M24 50 l-8 -10" ${I(5)}/>
      <ellipse cx="58" cy="56" rx="34" ry="17" fill="#f4ede5" ${I()}/><g class="head"><path d="M86 30 l-6 -16 l10 10 Z M96 30 l2 -17 l5 13 Z" fill="#c9b8a8" ${I(3)}/>
      <ellipse cx="94" cy="40" rx="14" ry="16" fill="#f4ede5" ${I()}/><ellipse class="ear" cx="80" cy="36" rx="9" ry="4" fill="#e8d6c4" ${I(3)}/>${kn(98,36)}<path d="M98 56 q2 8 6 0" fill="#e8d6c4" ${I(3)}/>${co(102,46)}<circle cx="106" cy="44" r="2" fill="${Qe}"/></g></svg>`;case 1:return`<svg viewBox="0 0 120 100">${da([36,48,70,80],62,"#5a4a5c")}
      ${[[40,50],[56,44],[72,48],[86,56],[70,64],[48,64],[34,60]].map(([t,n])=>`<circle cx="${t}" cy="${n}" r="15" fill="#fff" ${I(3)}/>`).join("")}<ellipse cx="60" cy="55" rx="30" ry="14" fill="#fff"/>
      <g class="head"><ellipse cx="96" cy="46" rx="13" ry="15" fill="#6b5a6e" ${I()}/><circle cx="92" cy="32" r="8" fill="#fff" ${I(3)}/><ellipse class="ear" cx="82" cy="44" rx="8" ry="4" fill="#6b5a6e" ${I(3)}/>
      <circle cx="99" cy="42" r="3.2" fill="#fff"/><circle cx="99.5" cy="42" r="1.8" fill="${Qe}"/>${co(102,52)}</g></svg>`;case 2:return`<svg viewBox="0 0 120 100">${da([38,50,66,78],66,"#ffadc6")}<path class="tail" d="M28 54 q-10 -4 -6 -12 q6 0 2 8" fill="none" ${I(3)}/>
      <ellipse cx="58" cy="60" rx="32" ry="20" fill="#ffc2d4" ${I()}/><g class="head"><circle cx="90" cy="52" r="16" fill="#ffc2d4" ${I()}/><path d="M80 38 l2 -12 l9 8 Z" fill="#ffadc6" ${I(3)}/>
      <ellipse cx="104" cy="56" rx="7" ry="8" fill="#ff9bb8" ${I(3)}/><circle cx="102" cy="54" r="1.6" fill="${Qe}"/><circle cx="106" cy="57" r="1.6" fill="${Qe}"/>${kn(92,46)}${co(90,60)}</g></svg>`;case 3:return`<svg viewBox="0 0 120 100">${[[30,72,1],[62,66,1.15],[92,74,.95]].map(([t,n,s])=>`<g transform="translate(${t} ${n}) scale(${s})"><path d="M-4 16 v8 M4 16 v8" stroke="#ff9f43" stroke-width="3" stroke-linecap="round"/>
      <circle cx="0" cy="4" r="14" fill="#ffe066" ${I(3)}/><path d="M-8 2 q-6 4 0 8" fill="#ffd43b" ${I(2)}/><g class="head"><circle cx="5" cy="-8" r="9" fill="#ffe066" ${I(3)}/><path d="M13 -9 l7 2 l-7 3 Z" fill="#ff9f43" ${I(2)}/>${kn(7,-10,2.2)}</g></g>`).join("")}</svg>`;case 4:return`<svg viewBox="0 0 120 100"><circle class="tail" cx="30" cy="68" r="8" fill="#fff" ${I(3)}/><ellipse cx="56" cy="72" rx="28" ry="20" fill="#f6eef9" ${I()}/><ellipse cx="74" cy="90" rx="12" ry="5" fill="#f6eef9" ${I(3)}/>
      <g class="head"><ellipse class="ear" cx="78" cy="26" rx="7" ry="20" fill="#f6eef9" ${I(3)} transform="rotate(-12 78 26)"/><ellipse cx="78" cy="26" rx="3" ry="13" fill="#ffc2d4" transform="rotate(-12 78 26)"/>
      <ellipse cx="90" cy="28" rx="7" ry="20" fill="#f6eef9" ${I(3)} transform="rotate(10 90 28)"/><circle cx="86" cy="56" r="17" fill="#f6eef9" ${I()}/>${kn(92,52)}<circle cx="102" cy="58" r="2.5" fill="#ff8fab"/>${co(90,63)}</g></svg>`;default:return`<svg viewBox="0 0 120 100">${da([30,42,72,84],62,"#fff")}<path class="tail" d="M20 50 q-6 14 0 26" fill="none" ${I(3)}/>
      <rect x="18" y="38" width="80" height="34" rx="16" fill="#fff" ${I()}/><path d="M30 40 q10 8 4 20 q-10 -2 -10 -14 Z M60 42 q14 2 10 18 q-12 4 -14 -8 Z" fill="${Qe}"/><ellipse cx="60" cy="74" rx="8" ry="5" fill="#ffadc6" ${I(2)}/>
      <g class="head"><path d="M90 24 l-8 -8 M108 24 l8 -8" stroke="#f5d27a" stroke-width="5" stroke-linecap="round"/><rect x="86" y="22" width="26" height="30" rx="12" fill="#fff" ${I()}/>
      <ellipse cx="100" cy="52" rx="14" ry="10" fill="#ffc2d4" ${I(3)}/><circle cx="95" cy="52" r="1.8" fill="${Qe}"/><circle cx="105" cy="52" r="1.8" fill="${Qe}"/>${kn(94,34)}${kn(106,34)}
      <ellipse class="ear" cx="82" cy="30" rx="7" ry="4" fill="#fff" ${I(3)}/></g></svg>`}}const Et={x:2265,y:520,rx:110,ry:34},NE=476,al=[{name:"Chestnut",body:"#c97b45",mane:"#7a3f22",sock:"#fff6e6"},{name:"Snowy",body:"#fdf8f3",mane:"#d9cdc4",sock:"#e9ddd2"},{name:"Midnight",body:"#4a3f52",mane:"#2a2230",sock:"#6b5e74"},{name:"Sunny",body:"#f2c96b",mane:"#fff6e0",sock:"#fff6e0"},{name:"Rainbow Pony",body:"#fff0fa",mane:"rainbow",sock:"#ffd6ec"}];function mp(e,t=!1){const n=al[e]??al[0],s=n.mane==="rainbow",o=s?hn.map((a,l)=>{const c=124-l*1.6,d=14+l*2.4;return`<path d="M${c.toFixed(1)} ${d.toFixed(1)} q-6.5 2 -4.5 ${6+l*.35}" fill="none" stroke="${a}" stroke-width="5.5" stroke-linecap="round"/>`}).join(""):`<path d="M106 20 q-14 6 -18 30 q8 -6 10 -2 q4 -12 14 -18 Z" fill="${n.mane}" ${I(3)}/>`,i=s?`<g class="tail">${hn.map((a,l)=>`<path d="M30 58 q-18 ${8+l*3} -14 ${36+l}" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round"/>`).join("")}</g>`:`<path class="tail" d="M30 56 q-20 10 -14 44 q10 -10 8 -20 q6 -10 10 -18 Z" fill="${n.mane}" ${I(3)}/>`,r=(a,l)=>`<g class="leg ${l}"><rect x="${a}" y="78" width="12" height="44" rx="5" fill="${n.body}" ${I(3)}/><rect x="${a}" y="110" width="12" height="12" rx="4" fill="${n.sock}" ${I(3)}/></g>`;return`<svg viewBox="0 0 160 130" class="horsesvg">${i}${r(40,"a")}${r(56,"b")}${r(96,"b")}${r(112,"a")}
    <ellipse cx="80" cy="68" rx="50" ry="24" fill="${n.body}" ${I()}/>
    ${t||s?`<path class="saddle" data-top="43" d="M64 46 q16 -6 32 0 l-2 22 q-14 4 -28 0 Z" fill="${s?"#b197fc":"#e8590c"}" ${I(3)}/>`:""}
    <g class="head"><path d="M108 66 L114 30 Q118 16 132 18 L148 36 Q152 46 142 48 L130 46 L128 70 Z" fill="${n.body}" ${I()}/>
    <path d="M114 22 l2 -14 l8 12 Z" fill="${n.body}" ${I(3)}/>${o}
    ${kn(130,30,3.4)}<circle cx="146" cy="42" r="2" fill="${Qe}"/>${co(136,40)}
    ${s?`<path d="M120 14 l4 -14 l4 14 Z" fill="#ffd43b" ${I(2)}/>`:""}</g>
    ${s?'<g fill="#fff" opacity=".9"><path d="M60 60 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z"/><path d="M92 74 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 Z"/></g>':""}</svg>`}const qE=`<svg viewBox="0 0 180 170"><path d="M10 70 L90 14 L170 70" fill="#ffa94d" ${I(5)}/>
  <rect x="24" y="66" width="132" height="84" rx="8" fill="#fff6e6" ${I()}/>${hn.map((e,t)=>`<rect x="${24+t*22}" y="66" width="22" height="10" fill="${e}"/>`).join("")}
  <rect x="24" y="66" width="132" height="10" fill="none" ${I(3)}/><circle cx="90" cy="108" r="22" fill="#5a3d5c"/>
  <path d="M60 150 l-12 16 M120 150 l12 16" ${I(5)}/>
  <g class="hen"><ellipse cx="90" cy="118" rx="20" ry="14" fill="#fff" ${I(3)}/><circle cx="104" cy="104" r="10" fill="#fff" ${I(3)}/><path d="M100 94 q3 -8 8 0" fill="#ff6b6b" ${I(2)}/>
  <path d="M113 104 l7 2 -7 3 Z" fill="#ffa94d" ${I(2)}/>${kn(106,102,2)}</g>
  <text x="90" y="54" text-anchor="middle" font-size="16" font-weight="900" fill="${Qe}" font-family="Nunito, system-ui, sans-serif">EGGS</text></svg>`,FE=`<svg viewBox="0 0 170 130"><rect x="80" y="30" width="54" height="50" rx="8" fill="#bde6f7" ${I()}/><rect x="74" y="24" width="66" height="10" rx="4" fill="#ff6b6b" ${I(3)}/>
  <rect x="20" y="62" width="130" height="34" rx="12" fill="#ff6b6b" ${I()}/><rect x="28" y="40" width="10" height="24" rx="3" fill="#868e96" ${I(3)}/>
  <circle cx="122" cy="98" r="28" fill="${Qe}"/><circle cx="122" cy="98" r="13" fill="#ffd43b" ${I(3)}/><circle cx="44" cy="106" r="18" fill="${Qe}"/><circle cx="44" cy="106" r="8" fill="#ffd43b" ${I(3)}/>
  <circle cx="26" cy="76" r="5" fill="#fff3b0" ${I(2)}/></svg>`,jE=`<svg viewBox="0 0 240 300"><rect x="104" y="160" width="32" height="140" rx="10" fill="#c99366" ${I()}/>
  <circle cx="120" cy="110" r="90" fill="#5cc985" ${I()}/><circle cx="62" cy="140" r="50" fill="#5cc985" ${I()}/><circle cx="180" cy="140" r="52" fill="#5cc985" ${I()}/>
  ${[[80,90],[150,70],[175,140],[100,150],[130,115],[60,140]].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="11" fill="#ff6b6b" ${I(3)}/><path d="M${e} ${t-10} q2 -6 6 -7" fill="none" ${I(2)}/>`).join("")}</svg>`,Wu=[[80,90],[150,70],[175,140],[100,150]],T1=`<svg viewBox="0 0 40 40"><circle cx="20" cy="23" r="14" fill="#ff6b6b" ${I(3)}/><path d="M20 10 q2 -6 6 -7" fill="none" ${I(2.5)}/><ellipse cx="27" cy="8" rx="5" ry="3" fill="#5cc985" ${I(2)}/><circle cx="14" cy="18" r="3" fill="#fff" opacity=".6"/></svg>`,sc=`<svg viewBox="0 0 40 40"><path d="M12 14 L32 10 L16 36 Z" fill="#ff922b" ${I(3)}/><path d="M18 18 l5 -1 M17 24 l4 -1" ${I(2)}/><path d="M30 10 q4 -8 8 -6 M30 10 q-2 -8 2 -10 M30 10 q6 -2 8 2" fill="none" stroke="#40c057" stroke-width="4" stroke-linecap="round"/></svg>`,ZE=`<svg viewBox="0 0 40 40"><path d="M6 34 Q20 4 34 34 Z" fill="#f5d27a" ${I(3)}/><path d="M14 30 L18 14 M20 32 V10 M26 30 L22 14" stroke="#d9a93f" stroke-width="2.5" stroke-linecap="round"/></svg>`,br=`<svg viewBox="0 0 40 40"><path d="M20 4 C30 4 34 20 34 26 C34 34 28 38 20 38 C12 38 6 34 6 26 C6 20 10 4 20 4 Z" fill="#fff6e6" ${I(3)}/><circle cx="15" cy="16" r="3" fill="#fff"/></svg>`,yp=(e="#ff8fab")=>`<svg viewBox="0 0 40 40"><path d="M20 38 V20" stroke="#40c057" stroke-width="4" stroke-linecap="round"/>${[0,72,144,216,288].map(t=>`<circle cx="${20+Math.cos(t*Math.PI/180)*8}" cy="${14+Math.sin(t*Math.PI/180)*8}" r="7" fill="${e}" ${I(2.5)}/>`).join("")}<circle cx="20" cy="14" r="5" fill="#ffd43b" ${I(2)}/></svg>`,A1={carrot:sc,apple:T1,hay:ZE},GE=e=>`<svg viewBox="0 0 80 90"><g transform="translate(14 0) scale(1.3)">${A1[e].replace('<svg viewBox="0 0 40 40">',"").replace("</svg>","")}</g>
  <path d="M10 40 H70 L62 86 H18 Z" fill="${e==="carrot"?"#74c0fc":e==="apple"?"#ffa8c5":"#b2f2bb"}" ${I(4)}/><path d="M12 52 H68" stroke="#fff" stroke-width="4" opacity=".6"/></svg>`,YE=`<svg viewBox="0 0 60 50"><path d="M12 22 Q30 -6 48 22" fill="none" stroke="${Qe}" stroke-width="7" stroke-linecap="round"/><path d="M12 22 Q30 -6 48 22" fill="none" stroke="#e0a96d" stroke-width="3" stroke-linecap="round"/>
  <path d="M4 22 H56 L50 46 H10 Z" fill="#e0a96d" ${I(3.5)}/><path d="M12 30 H48 M14 38 H46" stroke="#b5793d" stroke-width="3"/></svg>`,Vu=["#ff8fab","#c9a0dc","#ffd43b","#74c0fc","#ff922b"];function P1(e,t,n){const s=`<ellipse cx="35" cy="76" rx="30" ry="11" fill="${e?.wet?"#7a4b2e":"#9c6b46"}" ${I(3)}/>`;if(!e)return`<svg viewBox="0 0 70 90">${s}<path d="M20 74 q4 -3 8 0 M36 78 q4 -3 8 0" stroke="#b5875f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;const o=Vu[n%Vu.length];let i="";t===0&&(i=`<circle cx="27" cy="72" r="3" fill="#f2dcb8" ${I(1.5)}/><circle cx="36" cy="75" r="3" fill="#f2dcb8" ${I(1.5)}/><circle cx="44" cy="71" r="3" fill="#f2dcb8" ${I(1.5)}/>`),t===1&&(i=`<path d="M35 72 V58" stroke="#40c057" stroke-width="4" stroke-linecap="round"/><ellipse cx="29" cy="57" rx="7" ry="4" fill="#69db7c" ${I(2)}/><ellipse cx="41" cy="55" rx="7" ry="4" fill="#69db7c" ${I(2)}/>`),t===2&&(i=`<path d="M35 72 V40 M35 60 Q22 54 20 42 M35 56 Q48 50 50 38" stroke="#40c057" stroke-width="4" fill="none" stroke-linecap="round"/>${e.seed==="flower"?`<circle cx="35" cy="38" r="7" fill="#b2f2bb" ${I(2)}/>`:""}`),t===3&&(i=e.seed==="carrot"?`<path d="M26 74 L44 72 L35 86 Z" fill="#ff922b" ${I(2.5)}/><path d="M35 72 Q24 50 22 38 M35 72 Q36 48 36 34 M35 72 Q46 50 50 40" stroke="#40c057" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<path d="M35 72 V34" stroke="#40c057" stroke-width="4" stroke-linecap="round"/><ellipse cx="26" cy="54" rx="8" ry="4" fill="#69db7c" ${I(2)}/>${[0,72,144,216,288].map(l=>`<circle cx="${35+Math.cos(l*Math.PI/180)*10}" cy="${28+Math.sin(l*Math.PI/180)*10}" r="8" fill="${o}" ${I(2.5)}/>`).join("")}<circle cx="35" cy="28" r="6" fill="#ffd43b" ${I(2)}/>`);const r=e.wet?"":`<g class="needWater"><path d="M56 18 q6 10 0 14 q-6 -4 0 -14 Z" fill="#74c0fc" ${I(2)}/></g>`,a=t===3?`<g class="ready"><path d="M58 20 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#ffd43b" ${I(1.5)}/></g>`:"";return`<svg viewBox="0 0 70 90">${s}${i}${r}${a}</svg>`}const KE=`<svg viewBox="0 0 48 48">${hn.map((e,t)=>`<path d="M${6+t*2.6} 38 A${18-t*2.6} ${18-t*2.6} 0 0 1 ${42-t*2.6} 38" fill="none" stroke="${e}" stroke-width="3"/>`).join("")}<path d="M4 38 H44" ${I(3)}/></svg>`,XE=`<svg viewBox="0 0 48 48"><path d="M10 34 Q24 22 38 34" fill="none" ${I(4)}/><path d="M24 30 V8 M16 16 L24 8 L32 16" fill="none" stroke="#ff6b6b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 40 H40" ${I(4)}/></svg>`,JE=`<svg viewBox="0 0 200 320"><path d="M70 310 L84 120 H116 L130 310 Z" fill="#fff6e6" ${I(4)}/><path d="M78 200 H122 M74 260 H126" ${I(3)}/><rect x="88" y="262" width="24" height="48" rx="10" fill="#b197fc" ${I(3)}/>
  <path d="M78 124 L100 92 L122 124 Z" fill="#ff8fab" ${I(4)}/>
  <g class="sails" style="transform-origin:100px 110px">${[0,90,180,270].map(e=>`<g transform="rotate(${e} 100 110)"><path d="M100 110 L104 30 L126 30 L118 104 Z" fill="${["#ffd43b","#74c0fc","#ff8fab","#69db7c"][e/90]}" ${I(3)}/><path d="M108 40 H122 M107 58 H121 M106 76 H120" ${I(2)}/></g>`).join("")}<circle cx="100" cy="110" r="10" fill="#ffa94d" ${I(3)}/></g></svg>`,eS=["GOAT","SHEEP","PIGLET","CHICKS","BUNNY","COW"],tS=e=>`<g class="lantern" style="transform-origin:${e}px 146px"><path d="M${e} 146 V178" ${I(3)}/><circle cx="${e}" cy="204" r="34" fill="#fff3b0" opacity=".45"/>
  <path d="M${e-14} 182 H${e+14} L${e+11} 226 H${e-11} Z" fill="#ffe066" ${I(3)}/><rect x="${e-17}" y="176" width="34" height="8" rx="3" fill="#495057" ${I(2.5)}/><rect x="${e-15}" y="224" width="30" height="7" rx="3" fill="#495057" ${I(2.5)}/><ellipse cx="${e}" cy="205" rx="5" ry="9" fill="#ff922b"/></g>`;function nS(){const e=Af,t=Array.from({length:Math.ceil(e/64)},(o,i)=>`<path d="M${i*64} 146 V440" stroke="#d4895f" stroke-width="3"/>`).join(""),n=Array.from({length:Math.ceil(e/46)},(o,i)=>{const r=i*46,a=160+Math.sin(i/3.1)*8;return`<path d="M${r} ${a} L${r+40} ${a} L${r+20} ${a+30} Z" fill="${hn[i%6]}" ${I(2.5)}/>`}).join(""),s=Pf.map((o,i)=>`<g><rect x="${o-96}" y="318" width="192" height="122" rx="6" fill="#f0c49a" ${I(4)}/>
    <path d="M${o-96} 350 H${o+96} M${o-96} 384 H${o+96} M${o-96} 412 H${o+96}" stroke="#d9a074" stroke-width="3"/><path d="M${o-96} 318 L${o+96} 440 M${o+96} 318 L${o-96} 440" stroke="#e0aa7e" stroke-width="7" opacity=".7"/>
    <rect x="${o-54}" y="284" width="108" height="30" rx="10" fill="#fff6e6" ${I(3)}/><text x="${o}" y="305" text-anchor="middle" font-size="17" font-weight="900" fill="${Qe}" font-family="Nunito, system-ui, sans-serif">${eS[i]}</text></g>`).join("");return`<svg class="parkScene ranchScene barnScene" viewBox="0 0 ${e} ${Dr}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="${e}" height="440" fill="#e8a87c"/>${t}
  <!-- hay loft -->
  <rect width="${e}" height="128" fill="#c98a5e"/>${Array.from({length:Math.ceil(e/64)},(o,i)=>`<path d="M${i*64+32} 0 V128" stroke="#b5764d" stroke-width="3"/>`).join("")}
  ${[120,260,420,980,1130,1290,1640,1790].map((o,i)=>Vn(o,126,i%3===1?.72:.85)).join("")}${[190,1060,1720].map(o=>Vn(o,82,.7)).join("")}
  <rect x="0" y="126" width="${e}" height="24" fill="#a8653a" ${I(4)}/>
  ${[0,1,2,3,4,5,6].map(o=>`<path d="M${120+o*280} 150 L${180+o*280} 210" stroke="#a8653a" stroke-width="12" stroke-linecap="round"/><path d="M${120+o*280} 150 L${180+o*280} 210" ${I(2)}/>`).join("")}
  <!-- ladder up to the loft -->
  <g transform="translate(1840 0)"><path d="M-22 150 L-30 440 M22 150 L30 440" stroke="#c99366" stroke-width="10" stroke-linecap="round"/>${[190,240,290,340,390].map(o=>`<path d="M${-22-(o-150)*.028} ${o} H${22+(o-150)*.028}" stroke="#c99366" stroke-width="8" stroke-linecap="round"/>`).join("")}</g>
  <!-- rainbow bunting + big rainbow banner -->
  <path d="M0 160 Q${e/2} 176 ${e} 160" fill="none" ${I(2)}/>${n}
  <g transform="translate(${e/2+60} 236)">${hn.map((o,i)=>`<rect x="${-180+i*60}" y="-26" width="60" height="44" fill="${o}"/>`).join("")}<rect x="-180" y="-26" width="360" height="44" rx="4" fill="none" ${I(4)}/>
    <path d="M-180 -26 L-200 -4 L-180 18 M180 -26 L200 -4 L180 18" fill="#ff8fab" ${I(3)}/>
    <text x="0" y="6" text-anchor="middle" font-size="26" font-weight="900" fill="#fff" stroke="${Qe}" stroke-width="5" paint-order="stroke" font-family="Nunito, system-ui, sans-serif">RAINBOW RANCH</text></g>
  <!-- round windows with daylight -->
  ${[440,1720].map(o=>`<circle cx="${o}" cy="236" r="34" fill="#c7e8ff" ${I(4)}/><path d="M${o-34} 236 H${o+34} M${o} 202 V270" ${I(3)}/>`).join("")}
  ${s}
  <!-- the big door (back outside) -->
  <rect x="24" y="200" width="206" height="244" rx="10" fill="#b5703f" ${I(4)}/>
  <rect x="38" y="214" width="178" height="230" fill="#c7e8ff"/><path d="M38 360 Q120 330 216 352 V444 H38 Z" fill="#a6e3a0"/><circle cx="180" cy="250" r="16" fill="#ffe066"/>
  <path d="M38 214 H216 V444 M38 214 V444" fill="none" ${I(4)}/>
  <!-- straw floor -->
  <rect x="0" y="438" width="${e}" height="162" fill="#f2d58a"/><path d="M0 440 H${e}" ${I(4)}/>
  ${Array.from({length:70},(o,i)=>{const r=i*137%e,a=470+i*53%120;return`<path d="M${r} ${a} l${14+i%3*4} ${i%2?-4:4}" stroke="#d9a93f" stroke-width="3" stroke-linecap="round"/>`}).join("")}
  <!-- feed station -->
  <g transform="translate(356 0)"><rect x="-70" y="456" width="140" height="34" rx="12" fill="#fff6e6" ${I(3)}/><text x="0" y="480" text-anchor="middle" font-size="16" font-weight="900" fill="${Qe}" font-family="Nunito, system-ui, sans-serif">FOOD 🥕🍎🌾</text></g>
  ${Vn(1790,590,.8)}${Vn(1700,600,.65)}
  ${[290,660,1330,1590].map(tS).join("")}
  </svg>`}const vr=600,Jt="#5a3d5c",he=(e=4)=>`stroke="${Jt}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`;function zr(e){const t=bo[e].seats,n=t<=2?140:t===4?110:100,s=(t-1)/2;return Array.from({length:t},(o,i)=>({x:bo[e].x+(i-s)*n,y:558-Math.abs(i-s)*8}))}const Uu=["#ff7eb3","#ffd43b","#66d9e8","#d0bfff","#fff"],rn=(e,t,n=1,s="#fff")=>`<path transform="translate(${e} ${t}) scale(${n})" d="M0 -9 L2.2 -2.4 L9 -2.2 L3.4 2.2 L5.4 9 L0 4.6 L-5.4 9 L-3.4 2.2 L-9 -2.2 L-2.2 -2.4 Z" fill="${s}" stroke="${Jt}" stroke-width="1.2" stroke-linejoin="round"/>`;function Jd(e,t,n,s){const o=`<path d="M36 ${t} Q ${e/2} ${t+n+8} ${e-36} ${t}" fill="none" stroke="${Jt}" stroke-width="3"/>`,i=Array.from({length:s},(r,a)=>{const l=s===1?.5:a/(s-1),c=48+l*(e-96),d=t+Math.sin(l*Math.PI)*n,f=Uu[a%Uu.length];return`<g class="bulb" style="animation-delay:-${a%8*.22}s"><line x1="${c}" y1="${d-16}" x2="${c}" y2="${d-6}" stroke="${Jt}" stroke-width="2"/><circle cx="${c}" cy="${d}" r="7.5" fill="${f}" ${he(2)}/><circle cx="${c-2}" cy="${d-2}" r="2.2" fill="#fff" opacity=".85"/></g>`}).join("");return o+i}const Ai=(e,t,n,s=1)=>`<g transform="translate(${e} ${t}) scale(${s})">
  <ellipse cx="0" cy="22" rx="42" ry="12" fill="#000" opacity=".12"/>
  <path d="M-40 10 Q-48 -22 -10 -28 Q10 -46 34 -18 Q50 2 34 18 Q8 32 -24 20 Q-42 16 -40 10 Z" fill="${n}" ${he(3)}/>
  <path d="M-18 -6 Q-4 -20 14 -4" fill="none" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>
  <circle cx="16" cy="6" r="4" fill="#fff" opacity=".35"/>
</g>`,Qu=(e,t,n)=>`<g transform="translate(${e} ${t})">
  <ellipse cx="0" cy="16" rx="28" ry="9" fill="#000" opacity=".12"/>
  <ellipse cx="0" cy="4" rx="30" ry="20" fill="${n}" ${he(3)}/>
  <ellipse cx="-6" cy="-2" rx="12" ry="7" fill="#fff" opacity=".35"/>
  <path d="M0 -16 V-28" ${he(3)}/><circle cy="-32" r="6" fill="#ffd43b" ${he(2)}/>
</g>`;function Pi(e,t,n,s,o,i=""){return`<g class="photoFrame${i}" transform="translate(${e} ${t}) rotate(${n})">
    <rect x="-40" y="-52" width="80" height="104" rx="6" fill="#fff" ${he(3.5)}/>
    <rect x="-32" y="-44" width="64" height="72" rx="4" fill="${s}"/>
    ${o}
    <rect x="-10" y="-58" width="20" height="10" rx="2" fill="#ffe8a3" opacity=".85" transform="rotate(-8)"/>
  </g>`}function fa(e,t,n,s,o){return`<g transform="translate(${e} ${t}) rotate(${n})">
    <rect x="-28" y="-34" width="56" height="68" rx="3" fill="#fff" ${he(3)}/>
    <rect x="-22" y="-28" width="44" height="40" fill="${s}"/>
    ${o}
  </g>`}function pa(e,t,n,s){return`<g transform="translate(${e} ${t})">
    <ellipse cx="0" cy="36" rx="26" ry="8" fill="#000" opacity=".12"/>
    <path d="M-18 36 L-12 -2 H12 L18 36 Z" fill="${n}" ${he(3)}/>
    <ellipse cx="0" cy="0" rx="16" ry="6" fill="#c9a27a" ${he(2)}/>
    <ellipse cx="-16" cy="-16" rx="16" ry="22" fill="${s}" ${he(3)} transform="rotate(-18)"/>
    <ellipse cx="16" cy="-18" rx="16" ry="22" fill="${s}" ${he(3)} transform="rotate(16)"/>
    <ellipse cx="0" cy="-28" rx="14" ry="20" fill="${s}" ${he(3)}/>
    <circle cx="0" cy="-36" r="6" fill="#ff8ec8" ${he(2)}/>
  </g>`}function sS(e,t){return`<g transform="translate(${e} ${t})">
    <ellipse cx="28" cy="118" rx="32" ry="8" fill="#000" opacity=".12"/>
    <rect width="56" height="118" rx="10" fill="#e7fbff" ${he()}/>
    <rect y="52" width="56" height="8" fill="#d0f4ff" ${he(2)}/>
    <rect x="44" y="18" width="6" height="22" rx="3" fill="#ffd43b" ${he(2)}/>
    <rect x="44" y="70" width="6" height="28" rx="3" fill="#ffd43b" ${he(2)}/>
    <rect x="8" y="12" width="28" height="22" rx="4" fill="#fff" ${he(2)}/>
    <circle cx="16" cy="22" r="4" fill="#ff8ec8"/><circle cx="28" cy="24" r="3" fill="#ffd43b"/>
    <path d="M18 78 C14 72 8 74 12 82 C15 88 18 90 18 90 C18 90 21 88 24 82 C28 74 22 72 18 78 Z" fill="#ff4d94" ${he(1.5)}/>
  </g>`}function oS(e,t,n){return`<g transform="translate(${e} ${t})">
    <ellipse cx="0" cy="6" rx="34" ry="9" fill="#000" opacity=".1"/>
    <path d="M-46 -16 C-50 -86 -26 -108 0 -110 C26 -108 50 -86 46 -16 Z" fill="#fff6fb" ${he()}/>
    <path d="M-32 -20 C-34 -74 -16 -90 0 -92 C16 -90 34 -74 32 -20 Z" fill="${n}"/>
    <ellipse cx="0" cy="-10" rx="40" ry="16" fill="${n}" ${he()}/>
    <ellipse cx="-8" cy="-16" rx="14" ry="6" fill="#fff" opacity=".4"/>
    <path d="M-22 -2 L-26 16 M22 -2 L26 16" fill="none" stroke="${Jt}" stroke-width="4" stroke-linecap="round"/>
  </g>`}function iS(e){const t=bo[e],n=t.game==="four"?"Four":"Slay",s=t.game==="four"?"#7ad7ea":e===0?"#ff8ec8":"#e0b0ff",o=t.game==="four"?"#b8f2ff":e===0?"#ffd0e6":"#ead9ff",i=t.seats>=6?250:t.seats>=4?200:150;return`${zr(e).map(a=>oS(a.x,a.y,o)).join("")}
  <g transform="translate(${t.x} 500)">
    <ellipse cx="0" cy="28" rx="${i+18}" ry="20" fill="#000" opacity=".1"/>
    <rect x="-18" y="8" width="14" height="36" rx="4" fill="#e7c8a0" ${he(3)}/>
    <rect x="4" y="8" width="14" height="36" rx="4" fill="#e7c8a0" ${he(3)}/>
    <ellipse cx="0" cy="-4" rx="${i}" ry="30" fill="${s}" stroke="#ffd43b" stroke-width="6"/>
    <ellipse cx="0" cy="-4" rx="${i-16}" ry="18" fill="none" stroke="#fff" stroke-width="3" opacity=".45"/>
    <ellipse cx="${-i*.25}" cy="-12" rx="${i*.35}" ry="8" fill="#fff" opacity=".28"/>
    <text x="0" y="4" text-anchor="middle" font-size="22" font-weight="900" fill="#fff" stroke="${Jt}" stroke-width="4" paint-order="stroke" font-family="Nunito, ui-rounded, system-ui, sans-serif">${n}</text>
  </g>`}const Ri=(e,t,n=1,s="#ff4d94")=>`<path transform="translate(${e} ${t}) scale(${n})" d="M0 4 C-6 -4 -14 -2 -10 6 C-7 12 0 16 0 16 C0 16 7 12 10 6 C14 -2 6 -4 0 4 Z" fill="${s}" stroke="${Jt}" stroke-width="1.6" stroke-linejoin="round"/>`;function Nu(e,t){const n=Ar,s=Math.max(1,Math.ceil(t));let o="";if(e==="top"){o=`<rect width="${n}" height="${s}" fill="#ffe0f2"/>`;for(let i=s-70,r=0;i>24;i-=150,r++)o+=Jd(n,i,r%2?22:16,r%2?26:20);for(let i=0;i<14;i++){const r=90+i*397%(n-180),a=20+i*131%Math.max(20,s-70);o+=rn(r,a,.55+i%3*.2,i%2?"#fff":"#ffd43b")}}else{o=`<defs><linearGradient id="grFloorExt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e089ab"/><stop offset="1" stop-color="#d27399"/></linearGradient></defs>
  <rect width="${n}" height="${s}" fill="url(#grFloorExt)"/>`;for(let i=46;i<s;i+=64)o+=`<rect y="${i}" width="${n}" height="3" fill="#fff" opacity=".18"/>`}return`<svg class="grExt grExt-${e}" viewBox="0 0 ${n} ${s}" preserveAspectRatio="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${o}</svg>`}function rS(){const e=Ar,t=[[120,200],[260,250],[640,210],[900,250],[1180,190],[1560,230],[1860,180],[2100,240],[2420,200],[2520,280]];return`<svg class="grScene" viewBox="0 0 ${e} ${vr}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe0f2"/><stop offset="0.45" stop-color="#f3d4ff"/><stop offset="0.78" stop-color="#e7f7ff"/><stop offset="1" stop-color="#fff1c9"/>
    </linearGradient>
    <linearGradient id="grFloor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f7b7d4"/><stop offset="1" stop-color="#e089ab"/>
    </linearGradient>
    <linearGradient id="grSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9f0ff"/><stop offset="1" stop-color="#ffe0f0"/>
    </linearGradient>
    <radialGradient id="disco" cx="38%" cy="32%" r="68%">
      <stop offset="0" stop-color="#fff"/><stop offset="0.4" stop-color="#ffe0f2"/><stop offset="1" stop-color="#d0bfff"/>
    </radialGradient>
  </defs>
  <rect width="${e}" height="${vr}" fill="url(#grWall)"/>
  <rect y="390" width="${e}" height="80" fill="#fff6fb" opacity=".45"/>
  ${Array.from({length:8},(n,s)=>`<rect x="${40+s*330}" y="400" width="280" height="62" rx="8" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>`).join("")}
  <rect y="468" width="${e}" height="132" fill="url(#grFloor)"/>
  <rect y="464" width="${e}" height="12" fill="#ffd43b" ${he(3)}/>
  ${[720,1500,2150].map((n,s)=>`<ellipse cx="${n}" cy="548" rx="${s===1?210:280}" ry="42" fill="${s===1?"#d8f6ff":s===0?"#ffe0f0":"#f3e8ff"}" stroke="#fff" stroke-width="4" opacity=".8"/>`).join("")}
  ${Jd(e,28,22,28)}
  ${Jd(e,78,16,18)}
  ${t.map(([n,s],o)=>rn(n,s,.7+o%3*.28,o%2?"#fff":"#ffd43b")).join("")}

  <g transform="translate(1180 70)">
    <rect x="20" y="20" width="220" height="150" rx="16" fill="url(#grSky)" ${he()}/>
    <path d="M20 70 H240 M130 20 V170" ${he(3)}/>
    <circle cx="78" cy="48" r="14" fill="#ffd43b" ${he(2)}/>
    <path d="M8 36 Q20 90 8 150" fill="#ff8ec8" ${he(3)}/><path d="M252 36 Q240 90 252 150" fill="#d0bfff" ${he(3)}/>
  </g>

  <g class="neonSign" transform="translate(560 168)">
    <g class="neonSignArt">
    <rect x="-228" y="-58" width="456" height="108" rx="28" fill="#2b1430" ${he(5)}/>
    <rect class="neonRing" x="-214" y="-44" width="428" height="80" rx="22" fill="none" stroke="#ff4d94" stroke-width="4"/>
    <path d="M-150 8 C-162 -14 -186 -8 -174 12 C-166 26 -150 36 -150 36 C-150 36 -134 26 -126 12 C-114 -8 -138 -14 -150 8 Z" fill="#ff4d94" stroke="#ffd0ea" stroke-width="2"/>
    <text x="6" y="16" text-anchor="middle" font-size="40" font-weight="900" fill="#ff7eb3" stroke="#fff6fb" stroke-width="2" paint-order="stroke" font-family="Nunito, ui-rounded, system-ui, sans-serif">SLAY CLUB</text>
    </g>
  </g>

  ${Pi(500,340,-6,"#ffe0f0",`${Ri(0,8,1.4)}${rn(-18,-16,.7,"#ffd43b")}${rn(18,-10,.55,"#66d9e8")}`," frameAtHead")}
  ${Pi(270,196,-8,"#ffe0f0",`${Ri(0,8,1.4)}${rn(-18,-16,.7,"#ffd43b")}${rn(18,-10,.55,"#66d9e8")}`," framePhone")}
  ${Pi(980,240,5,"#e7fbff",`<ellipse cx="0" cy="6" rx="16" ry="12" fill="#fff" ${he(2)}/><path d="M-6 6 Q0 -8 6 6" fill="none" stroke="${Jt}" stroke-width="2"/><path d="M0 18 V28 M-12 24 H12" ${he(2)}/>`)}
  ${Pi(1680,255,-4,"#fff3c4",`${rn(0,2,1.5,"#ffd43b")}`)}
  ${Pi(2360,245,6,"#f3e8ff",`${Ri(0,4,1.3,"#d0bfff")}`)}
  ${fa(400,300,8,"#fff0f6",Ri(0,-4,1.1))}
  ${fa(820,310,-7,"#e7fbff",rn(0,-6,1,"#66d9e8"))}
  ${fa(1900,300,9,"#fff6e6",rn(0,-6,1,"#ffd43b"))}
  ${fa(2280,320,-8,"#ffe0f0",Ri(0,-4,1))}

  <g class="disco" transform="translate(1288 36)">
    <line y1="0" y2="22" stroke="${Jt}" stroke-width="3"/>
    <circle cy="44" r="26" fill="url(#disco)" ${he(3)}/>
    <path d="M-14 36 L0 56 L14 36 M-8 48 H8" fill="none" stroke="#fff" stroke-width="2.5"/>
    ${rn(-30,20,.45)}${rn(32,28,.4,"#ffd43b")}
  </g>

  <g transform="translate(86 292)">
    <rect width="78" height="168" rx="12" fill="#ff8ec8" ${he()}/>
    <rect x="8" y="10" width="62" height="36" rx="8" fill="#fff6e6" ${he(2)}/>
    <text x="39" y="34" text-anchor="middle" font-size="16" font-weight="900" fill="${Jt}" font-family="Nunito, ui-rounded, system-ui, sans-serif">MAP</text>
    <circle cx="62" cy="96" r="5" fill="#ffd43b" ${he(2)}/>
    <rect x="22" y="118" width="34" height="8" rx="3" fill="#fff" opacity=".45"/>
  </g>

  ${pa(40,400,"#ffd43b","#8ce99a")}
  ${pa(1080,392,"#ff8ec8","#69db7c")}
  ${pa(1600,400,"#d0bfff","#8ce99a")}
  ${pa(2520,396,"#66d9e8","#69db7c")}
  ${sS(200,348)}
  <g transform="translate(2420 360)">
    <rect width="130" height="100" rx="14" fill="#fff6fb" ${he()}/>
    <rect y="28" width="130" height="10" fill="#ffd0e6" ${he(2)}/>
    <circle cx="28" cy="64" r="12" fill="#ffd43b" ${he(2)}/><circle cx="64" cy="66" r="10" fill="#ff8ec8" ${he(2)}/><rect x="86" y="52" width="28" height="22" rx="6" fill="#66d9e8" ${he(2)}/>
    <text x="65" y="20" text-anchor="middle" font-size="13" font-weight="900" fill="${Jt}" font-family="Nunito, ui-rounded, system-ui, sans-serif">SNACKS</text>
  </g>

  ${Ai(330,455,"#ff8ec8",1.05)}
  ${Ai(1120,468,"#d0bfff")}
  ${Ai(1360,470,"#8ce4f2",.9)}
  ${Ai(1780,462,"#ffd43b")}
  ${Qu(1480,500,"#ffb3d9")}
  ${Qu(2e3,505,"#c9b3ff")}
  ${Ai(2550,468,"#ff8ec8",.85)}

  ${bo.map((n,s)=>iS(s)).join("")}
  </svg>`}const aS=`<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="10" fill="#2b1430" stroke="${Jt}" stroke-width="3"/><path d="M24 32 C16 26 12 22 14 17 C16 13 21 14 24 18 C27 14 32 13 34 17 C36 22 32 26 24 32 Z" fill="#ff4d94" stroke="#ffd0ea" stroke-width="1.5"/><circle cx="10" cy="8" r="2.2" fill="#ffd43b"/><circle cx="24" cy="5" r="2.2" fill="#66d9e8"/><circle cx="38" cy="8" r="2.2" fill="#d0bfff"/></svg>`,K="#5a3d5c",lS=`<svg viewBox="0 0 120 100"><rect x="0" y="62" width="120" height="38" rx="14" fill="#9fe0aa" stroke="${K}" stroke-width="3"/>
  <path d="M18 70 L30 22 L42 70 M78 70 L90 22 L102 70" fill="none" stroke="#8ecae6" stroke-width="5" stroke-linecap="round"/><path d="M26 22 H94" stroke="#ff8fab" stroke-width="7" stroke-linecap="round"/>
  <path d="M50 22 V54 M66 22 V54" stroke="${K}" stroke-width="2.5"/><rect x="45" y="52" width="26" height="7" rx="3" fill="#ff9f68" stroke="${K}" stroke-width="2.5"/>
  <circle cx="104" cy="14" r="9" fill="#ffd166" stroke="${K}" stroke-width="3"/></svg>`,R1=`<svg viewBox="0 0 120 100"><path d="M20 50 L60 16 L100 50" fill="#ff8fab" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><rect x="28" y="48" width="64" height="44" rx="6" fill="#fff6e6" stroke="${K}" stroke-width="4"/>
  <rect x="52" y="64" width="16" height="28" rx="4" fill="#c9a0dc" stroke="${K}" stroke-width="3"/><rect x="34" y="58" width="13" height="13" rx="3" fill="#bfe6ff" stroke="${K}" stroke-width="3"/><rect x="73" y="58" width="13" height="13" rx="3" fill="#bfe6ff" stroke="${K}" stroke-width="3"/></svg>`,wp=`<svg viewBox="0 0 120 100"><path d="M40 18 L24 28 L14 46 L30 52 L34 44 V88 H86 V44 L90 52 L106 46 L96 28 L80 18 Q60 34 40 18 Z" fill="#8ecae6" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="60" cy="58" r="7" fill="#fff3b0" stroke="${K}" stroke-width="3"/></svg>`,$e=e=>`<div class="wnArt">${e}</div>`,C1=`<svg viewBox="0 0 120 100"><rect x="16" y="58" width="74" height="24" rx="10" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="32" cy="70" r="7" fill="#ff8fab" stroke="${K}" stroke-width="3"/><circle cx="52" cy="70" r="7" fill="#ffe066" stroke="${K}" stroke-width="3"/><circle cx="72" cy="70" r="7" fill="#8ecae6" stroke="${K}" stroke-width="3"/><path d="M86 46 l14 -16 8 8 -14 16z" fill="#ffd166" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><rect x="78" y="44" width="12" height="24" rx="4" fill="#c9a0dc" stroke="${K}" stroke-width="3"/></svg>`,cS=`<svg viewBox="0 0 120 100">${hn.map((e,t)=>`<path d="M${12+t*6} 84 A${48-t*6} ${48-t*6} 0 0 1 ${108-t*6} 84" fill="none" stroke="${e}" stroke-width="6"/>`).join("")}
  <path d="M38 92 V62 L60 44 L82 62 V92 Z" fill="#ef5b5b" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><rect x="52" y="70" width="16" height="22" fill="#fff6e6" stroke="${K}" stroke-width="3"/></svg>`,dS=`<svg viewBox="0 0 120 100"><g transform="translate(22 8) scale(1.9)">${br.replace('<svg viewBox="0 0 40 40">',"").replace("</svg>","")}</g><g transform="translate(52 22) scale(1.4)">${br.replace('<svg viewBox="0 0 40 40">',"").replace("</svg>","")}</g></svg>`,I1=(e,t,n,s)=>`<g transform="translate(${t} ${n}) scale(${s})">${e.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</g>`,fS=`<svg viewBox="0 0 120 100"><circle cx="60" cy="50" r="40" fill="#fff" stroke="${K}" stroke-width="4"/>${I1(Mf(At({skin:"#f1c27d",hair:"#5b3a29",hairStyle:2,shirt:"#ff7aa8",pants:"#5aa9e6"})).replace('viewBox="14 2 72 74"','viewBox="0 0 100 160"'),26,12,.68)}<circle cx="60" cy="50" r="40" fill="none" stroke="#ff6b9a" stroke-width="5"/></svg>`,pS=`<svg viewBox="0 0 120 100"><rect x="8" y="28" width="104" height="64" rx="16" fill="#fff0f6" stroke="${K}" stroke-width="4"/><path d="M8 40 L60 12 L112 40" fill="#ff6b9a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M60 58 C52 48 40 50 46 60 C50 68 60 74 60 74 C60 74 70 68 74 60 C80 50 68 48 60 58 Z" fill="#ff4d94" stroke="#fff" stroke-width="1.5"/>
  ${[18,34,50,66,82,98].map((e,t)=>`<circle cx="${e}" cy="24" r="4" fill="${["#ff7eb3","#ffd43b","#66d9e8","#d0bfff"][t%4]}" stroke="${K}" stroke-width="1.5"/>`).join("")}</svg>`,hS=`<svg viewBox="0 0 120 100"><rect x="28" y="8" width="64" height="84" rx="12" fill="#fff" stroke="${K}" stroke-width="4"/><rect x="28" y="8" width="64" height="84" rx="12" fill="none" stroke="#ff7eb3" stroke-width="6"/><path d="M48 36 L54 24 L60 34 L68 20 L76 34 L82 24 L88 36 Z" fill="#ffd43b" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><text x="60" y="78" text-anchor="middle" font-size="22" font-weight="900" fill="#ff4d94" font-family="Nunito, ui-rounded, system-ui, sans-serif">SLAY</text></svg>`,uS=`<svg viewBox="0 0 120 100"><rect x="10" y="16" width="100" height="72" rx="14" fill="#fff6fb" stroke="${K}" stroke-width="4"/>
  <path d="M36 58 C28 48 18 50 24 60 C28 68 36 74 36 74 C36 74 44 68 48 60 C54 50 44 48 36 58 Z" fill="#ff4d94" stroke="${K}" stroke-width="2"/>
  <path d="M78 28 L82 40 H94 L84 48 L88 60 L78 52 L68 60 L72 48 L62 40 H74 Z" fill="#66d9e8" stroke="${K}" stroke-width="2"/></svg>`,B1=`<svg viewBox="0 0 48 48"><rect x="6" y="18" width="36" height="22" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M6 26 H42 M14 18 V40 M22 18 V40 M30 18 V40 M36 18 V40" stroke="${K}" stroke-width="2.4"/><rect x="4" y="12" width="40" height="8" rx="4" fill="#9ad7f5" stroke="${K}" stroke-width="3"/><ellipse cx="20" cy="32" rx="5" ry="3" fill="#ffe0ec"/><ellipse cx="30" cy="32" rx="5" ry="3" fill="#c9e7ff"/></svg>`,gS=`<svg viewBox="0 0 120 100"><ellipse cx="60" cy="72" rx="50" ry="20" fill="#ffc2d4" stroke="${K}" stroke-width="4"/><ellipse cx="60" cy="72" rx="32" ry="11" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M60 58 C50 46 36 48 42 60 C48 70 60 78 60 78 C60 78 72 70 78 60 C84 48 70 46 60 58 Z" fill="#ff4d94" stroke="${K}" stroke-width="3"/><path d="M22 40 Q28 28 36 36" fill="none" stroke="#7dce8a" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="38" r="5" fill="#ffd166" stroke="${K}" stroke-width="2"/></svg>`,mS=`<svg viewBox="0 0 120 100"><path d="M16 50 L60 14 L104 50" fill="#ff8fab" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><rect x="26" y="48" width="68" height="40" rx="10" fill="#fff6ea" stroke="${K}" stroke-width="4"/><path d="M42 88 V60 Q60 44 78 60 V88" fill="#ffe8c7" stroke="${K}" stroke-width="3"/><circle cx="82" cy="64" r="7" fill="#bde0fe" stroke="${K}" stroke-width="3"/><circle cx="80" cy="62" r="2" fill="#fff"/></svg>`,yS=`<svg viewBox="0 0 120 100"><rect x="28" y="38" width="64" height="42" rx="8" fill="#8ecae6" stroke="${K}" stroke-width="4"/><path d="M28 44 L60 68 L92 44" fill="none" stroke="${K}" stroke-width="4"/><path d="M76 30 V16" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M76 16 H96 L90 23 L96 30 H76 Z" fill="#ff6b6b" stroke="${K}" stroke-width="3"/></svg>`,wS=`<svg viewBox="0 0 120 100"><rect x="8" y="32" width="48" height="40" rx="14" fill="#fff3b0" stroke="${K}" stroke-width="4"/><rect x="64" y="32" width="48" height="40" rx="14" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M26 44 L40 52 L26 60 Z" fill="${K}"/><circle cx="88" cy="52" r="6" fill="#ff8fab" stroke="${K}" stroke-width="3"/></svg>`,bS=`<svg viewBox="0 0 120 100"><rect x="16" y="18" width="36" height="58" rx="6" fill="#fff" stroke="${K}" stroke-width="4"/><rect x="62" y="24" width="42" height="52" rx="6" fill="#e7f6ff" stroke="${K}" stroke-width="4"/><circle cx="34" cy="66" r="2.4" fill="${K}"/><circle cx="83" cy="66" r="2.4" fill="${K}"/></svg>`,O1=`<svg viewBox="0 0 120 100"><rect x="28" y="16" width="64" height="72" rx="16" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M40 36 H80 M40 52 H80 M40 68 H80" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="92" cy="24" r="12" fill="#ff6b9a" stroke="${K}" stroke-width="3"/><text x="92" y="29" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" font-family="Nunito, ui-rounded, system-ui, sans-serif">1</text></svg>`,vS=`<svg viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="18" fill="#2a2158" stroke="${K}" stroke-width="4"/><circle cx="34" cy="42" r="14" fill="#ffd166" stroke="${K}" stroke-width="3"/><path d="M78 28 a16 16 0 1 0 0 32 a12 12 0 1 1 0 -32z" fill="#fff6e4" stroke="${K}" stroke-width="3"/><circle cx="92" cy="30" r="2" fill="#fff"/><circle cx="70" cy="24" r="1.6" fill="#fff"/><circle cx="100" cy="48" r="1.6" fill="#fff"/></svg>`,kS=`<svg viewBox="0 0 120 100"><circle cx="60" cy="52" r="34" fill="#fff6e4" stroke="${K}" stroke-width="4"/><path d="M60 52 V32 M60 52 L76 60" stroke="${K}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="52" r="3" fill="${K}"/><path d="M28 22 l4 6 M92 22 l-4 6" stroke="#ffb15c" stroke-width="4" stroke-linecap="round"/></svg>`,D1=`<svg viewBox="0 0 120 100"><path d="M60 18 L72 46 H96 L78 62 L84 90 L60 74 L36 90 L42 62 L24 46 H48 Z" fill="#ffd166" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M60 48 L28 92 H92 Z" fill="#2f6b4f" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><rect x="52" y="88" width="16" height="8" rx="2" fill="#c44558" stroke="${K}" stroke-width="3"/></svg>`,z1=[{v:10,title:"Winter Cheer!",lines:[{art:$e(D1),text:"The <b>Winter Cheer</b> pack is in your drawer!"}]},{v:9,title:"Everything's tidied into the Menu!",lines:[{art:$e(O1),text:"Everything's tidied into the <b>Menu</b>!"},{art:$e(vS),text:"The world follows the <b>clock</b>: morning, day, golden evening, and night."},{art:$e(kS),text:"Tap the <b>sun</b> and the <b>moon</b>. <b>Auto</b> follows the clock."}]},{v:8,title:"Make your look!",lines:[{art:$e(yS),text:"Leave a <b>letter</b> in a friend's mailbox!"},{art:$e(wS),text:"Tap <b>Play</b> or <b>Decorate</b>!"},{art:$e(wp),text:"<b>Make your look!</b> New hair, clothes, and colors."},{art:$e(bS),text:"Update every iPad to see the <b>new outfits</b>!"}]},{v:7,title:"New Nursery!",lines:[{art:$e(B1),text:"A new <b>Nursery</b> room, with a <b>crib</b> and a rocker!"},{art:$e(gS),text:"The <b>Cozy Cottage</b> furniture pack is in your drawer!"},{art:$e(mS),text:"A <b>dog kennel</b> and a <b>cat tower</b> for your pets!"}]},{v:6,title:"The clubhouse is open!",lines:[{art:$e(pS),text:"A glam <b>clubhouse</b> on the map!"},{art:$e(hS),text:"Play <b>Slay</b> with friends at a table!"},{art:$e(uS),text:"Line up <b>hearts</b> or <b>stars</b>!"}]},{v:5,title:"Your house looks even cozier!",lines:[{art:$e(C1),text:"Wallpaper and floors show their <b>real patterns</b> when you paint!"},{art:$e(si(0,"sit",ti(0,"sit"))),text:"Your cat is <b>big and cozy</b>, just like the toy cat."},{art:$e(R1),text:"Tap <b>home</b> to come back from the map, the park, or the ranch."}]},{v:4,title:"A map of our neighborhood!",lines:[{art:$e(xf),text:"Tap the <b>map</b> to go anywhere!"},{art:$e(fS),text:"Tap a friend's face to <b>find her</b>."},{art:$e(Wd(0,Xd(0))),text:"The petting zoo is inside the <b>barn</b> now!"}]},{v:3,title:"Rainbow Ranch is open!",lines:[{art:$e(cS),text:"Visit <b>Rainbow Ranch</b>!"},{art:$e(Wd(1,Xd(1))),text:"Pet and feed animals at the <b>petting zoo</b>."},{art:$e(lp(4,!1,mp(4))),text:"Ride <b>horses</b> and the <b>rainbow pony</b>!"},{art:$e(Ki("basket",dS)),text:"Collect <b>eggs</b> from the hens."},{art:$e(`<svg viewBox="0 0 70 90">${I1(P1({seed:"carrot",wet:1},3,0),0,0,1)}</svg>`),text:"Grow carrots and flowers in the <b>garden</b>."}]},{v:2,title:"What's new!",lines:[{art:$e(lS),text:"A new <b>park</b>! Swing, slide and splash with friends."},{art:$e(si(3,"sit",ti(3,"sit"))),text:"Adopt a <b>cat</b>! She lives in your house."},{art:$e(mr(3,"stand",gr(3,"stand"))),text:"Adopt a <b>dog</b>! Take it to the park to play fetch."}]}],H1=z1[0].v,W1={v:H1,title:"Welcome to your cozy house!",lines:[{art:$e(R1),text:"Drag furniture into your rooms."},{art:$e(wp),text:"Dress up your friends."},{art:$e(si(0,"sit",ti(0,"sit"))),text:"Adopt a pet from the Menu ☰!"}]},V1=_t("cozy-whatsnew"),_S=1;function $S(){try{const e=Number(localStorage.getItem(V1)),t=["cozy-house","cozy-house-v1","cozy-hood"].some(o=>localStorage.getItem(_t(o))!==null);if(!e&&!t)return{kind:"welcome",entries:[W1]};const n=e||_S,s=z1.filter(o=>o.v>n).slice(0,3);return s.length?{kind:"news",entries:s}:{kind:"none",entries:[]}}catch{return{kind:"none",entries:[]}}}function xS(){try{localStorage.setItem(V1,String(H1))}catch{}}function MS(e,t){const n=e==="welcome"?W1.title:t[0].title,s=t.flatMap(o=>o.lines).slice(0,5);return`<div class="wnBadge">${e==="welcome"?Vg:t[0].v>=10?D1:t[0].v>=9?O1:t[0].v>=8?wp:t[0].v>=7?B1:t[0].v>=6?aS:t[0].v>=5?C1:t[0].v>=4?xf:t[0].v>=3?KE:W6}</div>
    <h2 class="wnTitle">${n}</h2>
    <div class="wnList ${s.length>3?"many":""}">${s.map((o,i)=>`<div class="wnLine" style="animation-delay:${.15+i*.18}s">${o.art}<p>${o.text}</p></div>`).join("")}</div>
    <button class="wnGo" id="wnGo">Let's play!</button>`}const U1="cozy-sky",ef={tint:"#fff6e4",body:"#ffe9f0",pageA:"#ffe0ec",pageB:"#e6ddff",spot:"#fff6fa",fieldA:"#c9f2c7",fieldB:"#8fd18a",win:"#a2d2ff",win2:"#b9e3ff",house:"#fff3b0",mapTint:"#ffffff"},qu={tint:"#e7b4cc",body:"#f6dce8",pageA:"#ffd0e6",pageB:"#e6d2f8",spot:"#fff0f6",fieldA:"#f6d0e2",fieldB:"#dcc8f0",win:"#f6c6de",win2:"#e4d0f8",house:"#ffe0ee",mapTint:"#f3c4dc"},Fu={tint:"#ffb38a",body:"#ffe4dc",pageA:"#ffe0d6",pageB:"#f0d8ea",spot:"#fff6ee",fieldA:"#d4eec4",fieldB:"#a3cb8a",win:"#ffc48a",win2:"#ffd4b0",house:"#ffc56a",mapTint:"#ffb38a"},Wo={tint:"#2a2350",body:"#14182c",pageA:"#1c1748",pageB:"#101832",spot:"#2c2458",fieldA:"#1a2458",fieldB:"#0c1028",win:"#1a245c",win2:"#12183a",house:"#ffe9a0",mapTint:"#102044"},ha=[{m:0,opacity:.7,map:.78,glow:1,stars:1,glass:1,phase:"night",...Wo},{m:5*60,opacity:.7,map:.78,glow:.95,stars:.95,glass:1,phase:"night",...Wo},{m:5*60+35,opacity:.42,map:.34,glow:.55,stars:.42,glass:.8,phase:"dawn",...qu},{m:6*60+25,opacity:.14,map:.16,glow:.28,stars:.08,glass:.9,phase:"dawn",...qu},{m:7*60+15,opacity:0,map:0,glow:0,stars:0,glass:0,phase:"day",...ef},{m:16*60+15,opacity:0,map:0,glow:0,stars:0,glass:0,phase:"day",...ef},{m:17*60+5,opacity:.08,map:.1,glow:.4,stars:.02,glass:.55,phase:"golden",...Fu},{m:18*60+10,opacity:.18,map:.2,glow:.62,stars:.06,glass:.82,phase:"golden",...Fu},{m:19*60+5,opacity:.52,map:.68,glow:.9,stars:.55,glass:1,phase:"night",...Wo},{m:20*60+10,opacity:.7,map:.78,glow:1,stars:1,glass:1,phase:"night",...Wo},{m:24*60,opacity:.7,map:.78,glow:1,stars:1,glass:1,phase:"night",...Wo}],LS={phase:"day",opacity:0,map:0,glow:0,stars:0,glass:0,...ef},ES={phase:"night",opacity:.7,map:.78,glow:1,stars:1,glass:1,...Wo};function ju(e){const t=e.replace("#","");return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]}function on(e,t,n){const s=ju(e),o=ju(t),i=r=>Math.round(s[r]+(o[r]-s[r])*n).toString(16).padStart(2,"0");return"#"+i(0)+i(1)+i(2)}const Ci=(e,t,n)=>e+(t-e)*n;function SS(e){const t=e.getHours()*60+e.getMinutes()+e.getSeconds()/60;let n=0;for(;n<ha.length-2&&t>=ha[n+1].m;)n++;const s=ha[n],o=ha[n+1],i=Math.max(1,o.m-s.m),r=Math.max(0,Math.min(1,(t-s.m)/i));return{phase:r<.5?s.phase:o.phase,opacity:Ci(s.opacity,o.opacity,r),map:Ci(s.map,o.map,r),glow:Ci(s.glow,o.glow,r),stars:Ci(s.stars,o.stars,r),glass:Ci(s.glass,o.glass,r),tint:on(s.tint,o.tint,r),body:on(s.body,o.body,r),pageA:on(s.pageA,o.pageA,r),pageB:on(s.pageB,o.pageB,r),spot:on(s.spot,o.spot,r),fieldA:on(s.fieldA,o.fieldA,r),fieldB:on(s.fieldB,o.fieldB,r),win:on(s.win,o.win,r),win2:on(s.win2,o.win2,r),house:on(s.house,o.house,r),mapTint:on(s.mapTint,o.mapTint,r)}}function Zu(e,t){return t==="day"?LS:t==="night"?ES:SS(e)}function TS(e){return e==="day"||e==="night"||e==="auto"}function AS(e,t=!1){return t?!0:e==="lamp"||e==="window"||e==="stars"||e==="tv"||/lamp|light|lantern|candle|string-lights|night-light/i.test(e)}function Gu(){try{if(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches)return!0}catch{}if(typeof navigator>"u")return!1;const e=navigator.hardwareConcurrency;if(typeof e=="number"&&e>0&&e<=2)return!0;const t=navigator.deviceMemory;return typeof t=="number"&&t>0&&t<=2}const Yu={day:"night",night:"auto",auto:"day"},Ku={day:"Day",night:"Night",auto:"Auto"},Q1='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="8" fill="#ffd166" stroke="#5a3d5c" stroke-width="3"/><g fill="none" stroke="#ffb15c" stroke-width="3" stroke-linecap="round"><path d="M24 7 V13 M24 35 V41 M7 24 H13 M35 24 H41 M12 12 L16 16 M32 32 L36 36 M36 12 L32 16 M16 32 L12 36"/></g></svg>',PS='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 8 a14 14 0 1 0 0 32 a11 11 0 1 1 0 -32z" fill="#fff6e4" stroke="#5a3d5c" stroke-width="3"/><circle cx="14" cy="16" r="1.7" fill="#ffd166"/><circle cx="18" cy="28" r="1.2" fill="#fff"/><circle cx="11" cy="24" r="1" fill="#fff"/></svg>',RS='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="18" cy="28" r="8" fill="#ffd166" stroke="#5a3d5c" stroke-width="3"/><path d="M34 8 a9 9 0 1 0 0 18 a7 7 0 1 1 0 -18z" fill="#fff6e4" stroke="#5a3d5c" stroke-width="2.5"/><circle cx="14" cy="16" r="1.3" fill="#ffd166"/></svg>',CS={day:Q1,night:PS,auto:RS},IS="(pointer: coarse) and (max-width: 600px), (pointer: coarse) and (orientation: landscape) and (max-height: 500px)";function BS(){if(document.getElementById("skyInk"))return;const e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.id="skyInk",e.setAttribute("aria-hidden","true"),e.setAttribute("width","0"),e.setAttribute("height","0"),e.style.cssText="position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;pointer-events:none",e.innerHTML=`
    <filter id="skyNightInk" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.72 0 0 0 0.046  0 0.72 0 0 0.038  0 0 0.72 0 0.088  0 0 0 1 0"/></filter>
    <filter id="skyNightKid" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.84 0 0 0 0.026  0 0.84 0 0 0.022  0 0 0.84 0 0.050  0 0 0 1 0"/></filter>
    <filter id="skyGoldInk" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.82 0 0 0 0.180  0 0.82 0 0 0.126  0 0 0.82 0 0.097  0 0 0 1 0"/></filter>
    <filter id="skyGoldKid" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.88 0 0 0 0.120  0 0.88 0 0 0.084  0 0 0.88 0 0.065  0 0 0 1 0"/></filter>`,document.body.appendChild(e);const t=document.createElement("style");t.id="skyInkCss",t.textContent=`
    html[data-sky="night"] #layer > .item:not(.is-light) > .inner,
    html[data-sky="night"] #layer > .pet > .inner,
    html[data-sky="night"] .scenery .sceneRug svg,
    html[data-sky="night"] .scenery .scenePlant svg,
    html[data-sky="night"] .scenery .sceneWin svg { filter: url("#skyNightInk"); }
    html[data-sky="night"] #layer > .char > .inner,
    html[data-sky="night"] #layer > .char > .hands { filter: url("#skyNightKid"); }
    html[data-sky="night"] #layer > .item.sel:not(.is-light) > .inner { filter: url("#skyNightInk") drop-shadow(0 0 0 #fff) drop-shadow(0 0 6px #fff) drop-shadow(0 0 3px #ffd166); }
    html[data-sky="night"] #layer > .item.lifted:not(.is-light) > .inner { filter: url("#skyNightInk") drop-shadow(0 14px 8px rgba(0,0,0,.18)); }
    html[data-sky="night"] #layer > .char.active > .inner { filter: url("#skyNightKid") drop-shadow(0 0 4px #fff) drop-shadow(0 0 2px #ffd166); }
    html[data-sky="night"] #layer > .char.hold-target > .inner { filter: url("#skyNightKid") drop-shadow(0 0 6px #fff) drop-shadow(0 0 8px #80ed99); }
    html[data-sky="golden"] #layer > .item:not(.is-light) > .inner,
    html[data-sky="golden"] #layer > .pet > .inner,
    html[data-sky="golden"] .scenery .sceneRug svg,
    html[data-sky="golden"] .scenery .scenePlant svg,
    html[data-sky="golden"] .scenery .sceneWin svg { filter: url("#skyGoldInk"); }
    html[data-sky="golden"] #layer > .char > .inner,
    html[data-sky="golden"] #layer > .char > .hands { filter: url("#skyGoldKid"); }
    html[data-sky="golden"] #layer > .item.sel:not(.is-light) > .inner { filter: url("#skyGoldInk") drop-shadow(0 0 0 #fff) drop-shadow(0 0 6px #fff) drop-shadow(0 0 3px #ffd166); }
    html[data-sky="golden"] #layer > .item.lifted:not(.is-light) > .inner { filter: url("#skyGoldInk") drop-shadow(0 14px 8px rgba(0,0,0,.18)); }
    html[data-sky="golden"] #layer > .char.active > .inner { filter: url("#skyGoldKid") drop-shadow(0 0 4px #fff) drop-shadow(0 0 2px #ffd166); }
    html[data-sky="golden"] #layer > .char.hold-target > .inner { filter: url("#skyGoldKid") drop-shadow(0 0 6px #fff) drop-shadow(0 0 8px #80ed99); }
  `,document.head.appendChild(t)}function OS(e){BS();const t=Gu();let n=zS(),s=null,o=Zu(new Date,n),i=0;e.innerHTML=`<button type="button" class="skyBtn" aria-label="Day. Tap for night.">${Q1}</button>`;const r=e.querySelector("button"),a=g=>{o=g;const y=document.documentElement,b=Math.max(0,Math.min(1,g.glow));y.style.setProperty("--sky-opacity",g.opacity.toFixed(3)),y.style.setProperty("--sky-map-opacity",g.map.toFixed(3)),y.style.setProperty("--sky-glow",b.toFixed(3)),y.style.setProperty("--sky-stars",g.stars.toFixed(3)),y.style.setProperty("--sky-glass",g.glass.toFixed(3)),y.style.setProperty("--sky-tint",g.tint),y.style.setProperty("--sky-body",g.body),y.style.setProperty("--sky-page-a",g.pageA),y.style.setProperty("--sky-page-b",g.pageB),y.style.setProperty("--sky-spot",g.spot),y.style.setProperty("--sky-field-a",g.fieldA),y.style.setProperty("--sky-field-b",g.fieldB),y.style.setProperty("--sky-win",g.win),y.style.setProperty("--sky-win-2",g.win2),y.style.setProperty("--sky-house-win",g.house),y.style.setProperty("--sky-map-tint",g.mapTint),y.style.setProperty("--sky-glow-soft",`rgba(255, 186, 80, ${(b*.72).toFixed(3)})`),y.style.setProperty("--sky-glow-hot",`rgba(255, 220, 120, ${(b*.96).toFixed(3)})`),y.style.setProperty("--sky-glow-clear","rgba(255, 186, 80, 0)"),y.style.setProperty("--sky-glow-wash",`rgba(255, 170, 70, ${(b*.55).toFixed(3)})`),y.style.setProperty("--sky-glow-map",`rgba(255, 196, 110, ${(b*.7).toFixed(3)})`);const $=g.phase==="golden"?.24:g.phase==="dawn"?.22:0,m=g.phase==="golden"?"186, 110, 52":"140, 62, 18";y.style.setProperty("--sky-shadow",`rgba(${m}, ${$.toFixed(3)})`);const u=g.phase==="night"?.55:g.phase==="golden"?.08:g.phase==="dawn"?.16:0;y.style.setProperty("--sky-vig",`rgba(12, 10, 32, ${u.toFixed(3)})`);const w=g.phase==="golden"?"255, 196, 80":g.phase==="dawn"?"255, 214, 230":"255, 246, 214";y.style.setProperty("--sky-orb",`rgba(${w}, ${Math.min(1,g.glass).toFixed(3)})`),y.dataset.sky=g.phase,y.dataset.skyChoice=n,y.classList.toggle("sky-static",t),y.classList.toggle("sky-live",!t),r.innerHTML=CS[n],r.setAttribute("aria-label",`${Ku[n]}. Tap for ${Ku[Yu[n]].toLowerCase()}.`)},l=()=>Zu(s??new Date,n),c=()=>a(l()),d=()=>{i&&clearInterval(i),i=window.setInterval(()=>{!s&&!document.hidden&&c()},t?6e4:1e3)},f=g=>{n=g;try{localStorage.setItem(_t(U1),n)}catch{}c()};r.addEventListener("click",()=>f(Yu[n])),document.documentElement.classList.toggle("sky-static",t),c(),d(),Wg(()=>{s||c()});const h=document.getElementById("mapWorld");h&&DS(h);try{matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change",()=>{const y=Gu();document.documentElement.classList.toggle("sky-static",y),document.documentElement.classList.toggle("sky-live",!y)})}catch{}try{matchMedia(IS).addEventListener?.("change",()=>Pa())}catch{}return window.addEventListener("resize",()=>Pa()),new MutationObserver(()=>Pa()).observe(document.body,{attributes:!0,attributeFilter:["class"]}),{choice:()=>n,look:()=>o,setChoice(g){f(g)},freeze(g){s=g,c()}}}function Pa(){const e=document.getElementById("skyMount"),t=document.getElementById("menuDaySlot");e&&t&&e.parentElement!==t&&t.appendChild(e),t&&(t.hidden=!1),e&&(e.style.left="",e.style.top="")}function DS(e){const t=document.createElement("div");t.className="skyTint",t.setAttribute("aria-hidden","true");const n=document.createElement("div");n.className="skyLamps",n.setAttribute("aria-hidden","true");const s=document.createElement("div");s.className="skyBits",s.setAttribute("aria-hidden","true"),s.innerHTML='<i class="star"></i><i class="star"></i><i class="star"></i><i class="star"></i><i class="star"></i><i class="star"></i><i class="fly"></i><i class="fly"></i><i class="fly"></i><i class="fly"></i><i class="fly"></i>';const o=()=>{e.contains(t)||e.appendChild(t),e.contains(n)||e.appendChild(n),e.contains(s)||e.appendChild(s)};o(),new MutationObserver(o).observe(e,{childList:!0})}function zS(){try{const e=localStorage.getItem(_t(U1));if(TS(e))return e}catch{}return"auto"}const N1=255,HS=12;class WS{constructor(t){this.w=ws,this.h=bs,this.undo=[],this.px=ug(t??null)}checkpoint(){this.undo.push(this.px.slice()),this.undo.length>HS&&this.undo.shift()}canUndo(){return this.undo.length>0}undoStep(){const t=this.undo.pop();return t?(this.px=t,!0):!1}apply(t){switch(t.k){case"line":this.line(t.x0,t.y0,t.x1,t.y1,t.r,t.c);break;case"fill":this.fill(t.x,t.y,t.c);break;case"stamp":this.stamp(t.mask,t.x,t.y);break;case"clear":this.px.fill(0);break}}dot(t,n,s,o){const i=Math.max(.5,s),r=i*i,a=Math.max(0,Math.floor(t-i)),l=Math.min(this.w-1,Math.ceil(t+i)),c=Math.max(0,Math.floor(n-i)),d=Math.min(this.h-1,Math.ceil(n+i));for(let f=c;f<=d;f++)for(let h=a;h<=l;h++){const g=h+.5-t,y=f+.5-n;g*g+y*y<=r&&(this.px[f*this.w+h]=o)}}line(t,n,s,o,i,r){const a=Math.hypot(s-t,o-n),l=Math.max(.5,i/2),c=Math.max(1,Math.ceil(a/l));for(let d=0;d<=c;d++)this.dot(t+(s-t)*d/c,n+(o-n)*d/c,i,r)}fill(t,n,s){const o=Math.floor(t),i=Math.floor(n);if(o<0||i<0||o>=this.w||i>=this.h)return;const{w:r,h:a,px:l}=this,c=l[i*r+o];if(c===s)return;const d=[o,i];for(;d.length;){const f=d.pop(),h=d.pop();let g=h;for(;g>0&&l[f*r+g-1]===c;)g--;let y=h;for(;y<r-1&&l[f*r+y+1]===c;)y++;for(let b=g;b<=y;b++)l[f*r+b]=s,f>0&&l[(f-1)*r+b]===c&&(b===g||l[(f-1)*r+b-1]!==c)&&d.push(b,f-1),f<a-1&&l[(f+1)*r+b]===c&&(b===g||l[(f+1)*r+b-1]!==c)&&d.push(b,f+1)}}stamp(t,n,s){const o=Math.round(n-t.w/2),i=Math.round(s-t.h/2);for(let r=0;r<t.h;r++)for(let a=0;a<t.w;a++){const l=t.px[r*t.w+a];if(l===N1)continue;const c=o+a,d=i+r;c>=0&&d>=0&&c<this.w&&d<this.h&&(this.px[d*this.w+c]=l)}}save(){let t=Tc(this.px),n=this.px;for(let s=0;t.length>kd&&s<6;s++)n=VS(n,this.w,this.h,1<<s),t=Tc(n);return t.length>kd&&(t=Tc(US(n,this.w,this.h,8))),t}}function VS(e,t,n,s){const o=e.slice();for(let i=0;i<n;i++){let r=0;for(;r<t;){const a=o[i*t+r];let l=1;for(;r+l<t&&o[i*t+r+l]===a;)l++;l<=s&&r>0&&o.fill(o[i*t+r-1],i*t+r,i*t+r+l),r+=l}}return o}function US(e,t,n,s){const o=new Uint8Array(e.length);for(let i=0;i<n;i++)for(let r=0;r<t;r++)o[i*t+r]=e[Math.floor(i/s)*s*t+Math.floor(r/s)*s];return o}function QS(e,t,n,s){let o=0,i=1/0;return s.forEach((r,a)=>{const l=parseInt(r.slice(1,3),16),c=parseInt(r.slice(3,5),16),d=parseInt(r.slice(5,7),16),f=(l-e)**2*2+(c-t)**2*4+(d-n)**2*3;f<i&&(i=f,o=a)}),o}const ua="#5a3d5c",$o=new Map,tf=new Map,nf=_t("cozy-art");function NS(){try{const e=JSON.parse(localStorage.getItem(nf)??"{}");if(e&&typeof e=="object")for(const[t,n]of Object.entries(e))hg(t)&&jf(n)&&$o.set(t,n)}catch{}}function qS(e,t,n){$o.set(e,t);let s={};try{s=JSON.parse(localStorage.getItem(nf)??"{}")||{}}catch{s={}}s[e]=t;const o=Object.keys(s);if(o.length>ji)for(const i of o)i!==e&&!n.has(i)&&Object.keys(s).length>ji&&delete s[i];try{localStorage.setItem(nf,JSON.stringify(s))}catch{}}function FS(e){return $o.has(e)}function q1(e,t){!hg(e)||!jf(t)||$o.get(e)!==t&&($o.set(e,t),tf.delete(e))}function jS(e){return $o.get(e)??null}const ZS=Ff.map(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)]);function F1(e,t){const n=t.data;for(let s=0;s<e.length;s++){const o=ZS[e[s]&15];n[s*4]=o[0],n[s*4+1]=o[1],n[s*4+2]=o[2],n[s*4+3]=255}}function j1(e){const t=tf.get(e);if(t)return t;const n=$o.get(e);if(!n)return null;const s=document.createElement("canvas");s.width=ws,s.height=bs;const o=s.getContext("2d");if(!o)return null;const i=o.createImageData(ws,bs);F1(ug(n),i),o.putImageData(i,0,0);const r=s.toDataURL("image/png");return tf.set(e,r),r}function ll(e,t,n=!0){const s=pg[e]??"wood",o=`stroke="${ua}" stroke-width="3" stroke-linejoin="round"`;let i="";s==="wood"?i=`<rect x="6" y="18" width="88" height="70" rx="6" fill="#c9905a" ${o}/><path d="M10 24 H90 M10 82 H90" stroke="#a86f3e" stroke-width="1.6" opacity=".7"/>`:s==="plum"?i=`<rect x="6" y="18" width="88" height="70" rx="8" fill="#9a6fc0" ${o}/><rect x="9" y="21" width="82" height="64" rx="6" fill="none" stroke="#d7c0ef" stroke-width="1.6"/>`:s==="gold"?i=`<rect x="6" y="18" width="88" height="70" rx="5" fill="#f2c14e" ${o}/>${[14,32,50,68,86].map(l=>`<circle cx="${l}" cy="21.5" r="1.6" fill="#fff3b0"/><circle cx="${l}" cy="84.5" r="1.6" fill="#fff3b0"/>`).join("")}`:i=`<rect x="6" y="18" width="88" height="70" rx="7" fill="#ff6b6b" ${o}/>${["#ffa94d","#ffd43b","#69db7c","#4dabf7","#b388d6"].map((l,c)=>`<rect x="${7.5+c*1.1}" y="${19.5+c*1.1}" width="${85-c*2.2}" height="${67-c*2.2}" rx="6" fill="none" stroke="${l}" stroke-width="1.3"/>`).join("")}`;const r=t?`<image href="${t}" x="13" y="25" width="74" height="55.5" preserveAspectRatio="none"/>`:'<rect x="13" y="25" width="74" height="55.5" fill="#fff6ea"/><circle cx="40" cy="50" r="5" fill="#ffc8dd"/><circle cx="55" cy="56" r="4" fill="#bde0fe"/><circle cx="62" cy="44" r="3.5" fill="#fff3b0"/>',a=n?`<path d="M38 18 L50 7 L62 18" fill="none" stroke="${ua}" stroke-width="2"/><circle cx="50" cy="7" r="2.4" fill="${ua}"/>`:"";return`<svg viewBox="${n?"0 0 100 100":"4 16 92 74"}" xmlns="http://www.w3.org/2000/svg">${a}${i}${r}<rect x="13" y="25" width="74" height="55.5" fill="none" stroke="${ua}" stroke-width="1.6"/></svg>`}const Zc=[2,4,8,14],Xu=[24,34,46,60],Ju={brush:'<svg viewBox="0 0 40 40"><path d="M26 6 L34 14 L18 30 L10 22 Z" fill="#ffd43b" stroke="#5a3d5c" stroke-width="2.5" stroke-linejoin="round"/><path d="M10 22 L18 30 Q12 36 5 35 Q4 28 10 22 Z" fill="#ff6b6b" stroke="#5a3d5c" stroke-width="2.5" stroke-linejoin="round"/></svg>',fill:'<svg viewBox="0 0 40 40"><path d="M7 15 L21 9 L27 23 L13 29 Z" fill="#fff" stroke="#5a3d5c" stroke-width="2.5" stroke-linejoin="round"/><path d="M7 15 Q14 19 21 9" fill="#4dabf7" stroke="#5a3d5c" stroke-width="2"/><path d="M8 16 Q3 24 6 34 Q12 34 11 27 Q10 22 8 16 Z" fill="#4dabf7" stroke="#5a3d5c" stroke-width="2" stroke-linejoin="round"/><path d="M27 23 Q31 14 21 9" fill="none" stroke="#5a3d5c" stroke-width="2"/></svg>',eraser:'<svg viewBox="0 0 40 40"><g transform="rotate(-35 20 20)"><rect x="6" y="13" width="28" height="14" rx="3" fill="#ffc8dd" stroke="#5a3d5c" stroke-width="2.5"/><rect x="6" y="13" width="10" height="14" rx="3" fill="#fff" stroke="#5a3d5c" stroke-width="2.5"/></g><path d="M7 35 h4 M15 36 h3 M22 35 h2" stroke="#5a3d5c" stroke-width="2.5" stroke-linecap="round"/></svg>',stamp:'<svg viewBox="0 0 40 40"><path d="M20 33 C13 27 5 22 8 14 C11 7 20 10 20 16 C20 10 29 7 32 14 C35 22 27 27 20 33 Z" fill="#ff8fab" stroke="#5a3d5c" stroke-width="2.5"/></svg>'},GS='<svg viewBox="0 0 40 40"><path d="M14 10 L6 18 L14 26" fill="none" stroke="#5a3d5c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 18 H24 Q34 18 34 26 Q34 33 24 33 H18" fill="none" stroke="#5a3d5c" stroke-width="3.5" stroke-linecap="round"/></svg>',e0={brush:"Brush",fill:"Fill",eraser:"Eraser",stamp:"Stamps"},YS=["White","Plum","Red","Pink","Orange","Yellow","Green","Dark green","Blue","Dark blue","Lilac","Purple","Tan","Brown","Gray","Black"],KS={wood:"Wood",plum:"Plum",gold:"Gold",rainbow:"Rainbow"},XS='<svg viewBox="0 0 40 40"><rect x="7" y="7" width="26" height="26" rx="5" fill="#fff" stroke="#5a3d5c" stroke-width="2.5"/><path d="M12 28 L28 12" stroke="#ff8fab" stroke-width="3" stroke-linecap="round"/><circle cx="31" cy="9" r="3" fill="#ffd43b"/></svg>',t0=new Map;async function n0(e,t){const n=e.name+":"+t,s=t0.get(n);if(s)return s;const o=e.svg.includes("xmlns")?e.svg:e.svg.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '),i=new Image;i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(o);try{await i.decode()}catch{return null}const r=document.createElement("canvas");r.width=t,r.height=t;const a=r.getContext("2d",{willReadFrequently:!0});if(!a)return null;a.drawImage(i,0,0,t,t);const l=a.getImageData(0,0,t,t).data,c=new Uint8Array(t*t);for(let f=0;f<c.length;f++)c[f]=l[f*4+3]<140?N1:QS(l[f*4],l[f*4+1],l[f*4+2],Ff);const d={w:t,h:t,px:c};return t0.set(n,d),d}let Ii=null;function JS(e){if(Ii)return;const t=new WS;let n="brush",s=2,o=1,i=0,r=0;const a=document.createElement("div");a.className="studio",a.setAttribute("role","dialog"),a.setAttribute("aria-label","Art Studio"),a.innerHTML=`<div class="stuCard">
    <div class="stuHead"><h2>Art Studio</h2><button type="button" class="stuX" aria-label="Close">✕</button></div>
    <div class="stuBody">
      <div class="stuPaper"><canvas width="${ws}" height="${bs}" aria-label="Drawing paper"></canvas></div>
      <div class="stuSide">
        <div class="stuTools">${Object.keys(Ju).map(x=>`<button type="button" class="stuTool" data-tool="${x}" aria-label="${e0[x]}" aria-pressed="false">${Ju[x]}<span>${e0[x]}</span></button>`).join("")}
          <button type="button" class="stuTool stuUndo" aria-label="Undo">${GS}<span>Undo</span></button><button type="button" class="stuTool stuClear" aria-label="Clear">${XS}<span>Clear</span></button></div>
        <div class="stuGroup stuSizeGroup"><b>Size</b><div class="stuRow stuSizes">${Zc.map((x,_)=>`<button type="button" class="stuSize" data-size="${_}" aria-label="Size ${_+1}" aria-pressed="false"><i style="width:${8+x*2}px;height:${8+x*2}px"></i></button>`).join("")}</div></div>
        <div class="stuGroup stuColorGroup"><b>Colors</b><div class="stuColors">${Ff.map((x,_)=>`<button type="button" class="stuColor" data-color="${_}" aria-label="${YS[_]??"Color "+(_+1)}" aria-pressed="false" style="background:${x}"></button>`).join("")}</div></div>
        <div class="stuGroup stuStampGroup"><b>Stamps</b><div class="stuStamps">${e.stamps.map((x,_)=>`<button type="button" class="stuStamp" data-stamp="${_}" aria-label="${x.name}" aria-pressed="false">${x.svg}</button>`).join("")}</div></div>
        <div class="stuGroup stuFrameGroup"><b>Frame</b><div class="stuRow stuFrames">${pg.map((x,_)=>`<button type="button" class="stuFrame" data-frame="${_}" aria-label="${KS[x]??x} frame" aria-pressed="false">${ll(_,null,!1)}</button>`).join("")}</div></div>
        <button type="button" class="stuHang">Hang it up!</button>
      </div>
    </div></div>
    <div class="stuAsk hidden" role="alertdialog" aria-label="Start over?"><div class="stuAskCard"><p>Start a new picture?</p><div class="stuAskRow"><button type="button" class="stuAskNo" aria-label="Keep my picture">Keep it</button><button type="button" class="stuAskYes" aria-label="Yes, clear it">Clear it</button></div></div></div>`,document.body.appendChild(a),Ii=a;const l=a.querySelector("canvas"),c=l.getContext("2d"),d=c.createImageData(ws,bs),f=()=>{F1(t.px,d),c.putImageData(d,0,0)},h=()=>{a.querySelectorAll(".stuTool[data-tool]").forEach(x=>x.classList.toggle("on",x.dataset.tool===n)),a.querySelectorAll(".stuSize").forEach(x=>x.classList.toggle("on",Number(x.dataset.size)===o)),a.querySelectorAll(".stuColor").forEach(x=>x.classList.toggle("on",Number(x.dataset.color)===s)),a.querySelectorAll(".stuStamp").forEach(x=>x.classList.toggle("on",Number(x.dataset.stamp)===i)),a.querySelectorAll(".stuFrame").forEach(x=>x.classList.toggle("on",Number(x.dataset.frame)===r)),a.querySelectorAll("[aria-pressed]").forEach(x=>x.setAttribute("aria-pressed",String(x.classList.contains("on")))),a.classList.toggle("stamping",n==="stamp"),t.canUndo()!==g&&b(),a.querySelector(".stuUndo").disabled=!t.canUndo()};let g=!1,y=0;function b(){g=t.canUndo(),clearTimeout(y),y=window.setTimeout(()=>{if(!Ii)return;const x=t.canUndo()?l.toDataURL():null;a.querySelectorAll(".stuFrame").forEach(_=>{_.innerHTML=ll(Number(_.dataset.frame),x,!1)})},60)}const $=a.querySelector(".stuAsk");f(),h();const m=()=>{a.remove(),Ii=null,e.onClose?.()};a.addEventListener("click",x=>{const _=x.target.closest("button");if(_){if(e.sfx?.click(),_.classList.contains("stuX")){m();return}if(_.classList.contains("stuAskNo")){$.classList.add("hidden");return}if(_.classList.contains("stuAskYes")){$.classList.add("hidden"),t.checkpoint(),t.apply({k:"clear"}),f(),h(),b();return}if(_.dataset.tool)n=_.dataset.tool;else if(_.dataset.size)o=Number(_.dataset.size);else if(_.dataset.color)s=Number(_.dataset.color),(n==="eraser"||n==="stamp")&&(n="brush");else if(_.dataset.stamp)i=Number(_.dataset.stamp),n="stamp";else if(_.dataset.frame)r=Number(_.dataset.frame);else if(_.classList.contains("stuUndo"))t.undoStep()&&(f(),b());else if(_.classList.contains("stuClear"))$.classList.remove("hidden"),$.querySelector(".stuAskNo").focus();else if(_.classList.contains("stuHang")){const C=t.save();m(),e.onSave(C,r);return}h()}});let u=-1,w=null;const k=x=>{const _=l.getBoundingClientRect();return{x:(x.clientX-_.left)*ws/_.width,y:(x.clientY-_.top)*bs/_.height}};l.addEventListener("pointerdown",x=>{if(x.preventDefault(),u!==-1)return;const _=k(x);if(n==="fill"){t.checkpoint(),t.apply({k:"fill",x:_.x,y:_.y,c:s}),f(),h(),b(),e.sfx?.pop?.();return}if(n==="stamp"){const C=e.stamps[i];if(!C)return;n0(C,Xu[o]).then(N=>{!N||!Ii||(t.checkpoint(),t.apply({k:"stamp",mask:N,x:_.x,y:_.y}),f(),h(),b(),e.sfx?.pop?.())});return}u=x.pointerId;try{l.setPointerCapture(x.pointerId)}catch{}t.checkpoint(),w=_,t.apply({k:"line",x0:_.x,y0:_.y,x1:_.x,y1:_.y,r:Zc[o],c:n==="eraser"?0:s}),f()}),l.addEventListener("pointermove",x=>{if(x.pointerId!==u||!w)return;const _=typeof x.getCoalescedEvents=="function"?x.getCoalescedEvents():[];for(const C of _.length?_:[x]){const N=k(C);t.apply({k:"line",x0:w.x,y0:w.y,x1:N.x,y1:N.y,r:Zc[o],c:n==="eraser"?0:s}),w=N}f()});const L=x=>{x.pointerId===u&&(u=-1,w=null,h(),b())};l.addEventListener("pointerup",L),l.addEventListener("pointercancel",L),e.stamps.slice(0,3).forEach(x=>void n0(x,Xu[1]))}function eT(e){const t=document.createElement("div");t.className="paintZoom",t.setAttribute("role","dialog"),t.setAttribute("aria-label","Painting"),t.innerHTML=`<div class="pzInner">${e}</div>`,t.addEventListener("pointerup",()=>t.remove()),document.body.appendChild(t)}const Uo=[{name:"Pink",fill:"#ff7eb3",ink:"#9d174d"},{name:"Lilac",fill:"#c9b3ff",ink:"#5f3dc4"},{name:"Aqua",fill:"#66d9e8",ink:"#0b7285"},{name:"Gold",fill:"#ffd43b",ink:"#e67700"}],Lt="#5a3d5c",Gc=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),s0=e=>typeof e=="number"?e:{skip:10,rev:11,d2:12,wild:13,w4:14}[e]??0,o0=e=>typeof e.v=="number"?String(e.v):e.v==="skip"?"✕":e.v==="rev"?"↻":e.v==="d2"?"+2":e.v==="w4"?"+4":"♛",tT=e=>e.v==="skip"?"Nope":e.v==="rev"?"Flip":e.v==="d2"?"+2":e.v==="wild"||e.v==="w4"?"Crown":"",io=(e,t,n=1,s="#ffd43b")=>`<path transform="translate(${e} ${t}) scale(${n})" d="M0 -6 L1.4 -1.4 L6 -1 L1.6 1.4 L3 6 L0 3 L-3 6 L-1.6 1.4 L-6 -1 L-1.4 -1.4 Z" fill="${s}" stroke="${Lt}" stroke-width="1" stroke-linejoin="round"/>`,Ra=(e,t,n=1)=>`<path transform="translate(${e} ${t}) scale(${n})" d="M0 1.2 C-2.2 -1.6 -5.2 -0.6 -3.6 2.2 C-2.4 4 0 5.2 0 5.2 C0 5.2 2.4 4 3.6 2.2 C5.2 -0.6 2.2 -1.6 0 1.2 Z" fill="#ff4d94" stroke="${Lt}" stroke-width="1"/>`;function nT(e){return e.v==="wild"||e.v==="w4"?`<g transform="translate(14 28)">
      <path d="M4 26 L10 8 L18 16 L24 2 L30 16 L38 8 L44 26 Z" fill="#ffd43b" stroke="${Lt}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="4" y="26" width="40" height="8" rx="2" fill="#ffd43b" stroke="${Lt}" stroke-width="2.2"/>
      <circle cx="10" cy="8" r="2.4" fill="#ff7eb3"/><circle cx="24" cy="3" r="2.4" fill="#66d9e8"/><circle cx="38" cy="8" r="2.4" fill="#d0bfff"/>
      ${io(-2,0,.7)}${io(46,4,.65,"#fff")}${io(22,-4,.55,"#ff7eb3")}
    </g>${e.v==="w4"?`<text x="35" y="78" text-anchor="middle" font-size="16" font-weight="900" fill="${Lt}" font-family="Nunito, ui-rounded, system-ui, sans-serif">+4</text>`:""}`:e.v==="d2"?`<g transform="translate(12 30)">
      <circle cx="23" cy="18" r="18" fill="#fff" stroke="${Lt}" stroke-width="2.4"/>
      ${Ra(14,8,1.35)}${Ra(32,8,1.35)}
      <path d="M12 26 Q23 34 34 26" fill="none" stroke="${Lt}" stroke-width="2.4" stroke-linecap="round"/>
      ${Ra(40,22,.8)}
    </g>`:e.v==="rev"?`<g fill="none" stroke="${Lt}" stroke-width="3.2" stroke-linecap="round">
      <path d="M16 40 C42 22 54 52 34 60 C16 68 12 46 30 40"/>
      <path d="M14 38 L22 30 L24 42" stroke-linejoin="round"/>
    </g>${io(48,28,.85)}${io(20,62,.6,"#ff7eb3")}${io(50,58,.55,"#66d9e8")}`:e.v==="skip"?`<g transform="translate(12 30)">
      <circle cx="23" cy="18" r="18" fill="#fff6d8" stroke="${Lt}" stroke-width="2.4"/>
      <rect x="8" y="12" width="14" height="9" rx="3" fill="#2b1430"/><rect x="24" y="12" width="14" height="9" rx="3" fill="#2b1430"/>
      <path d="M22 16.5 H24 M5 14 H2 M41 14 H44" stroke="${Lt}" stroke-width="2" stroke-linecap="round"/>
      <path d="M12 27 Q23 32 34 27" fill="none" stroke="${Lt}" stroke-width="2.2" stroke-linecap="round"/>
    </g>`:""}function sf(e){const t=e.c===4,n=t?{fill:"#fff8ee",ink:Lt}:Uo[e.c]??Uo[0],s=typeof e.v=="number",o=tT(e),i=t?'<rect x="2" y="2" width="66" height="96" rx="13" fill="#fff8ee" stroke="#ff7eb3" stroke-width="4"/><rect x="5" y="5" width="60" height="90" rx="11" fill="none" stroke="#d0bfff" stroke-width="2"/><rect x="7.5" y="7.5" width="55" height="85" rx="9" fill="none" stroke="#66d9e8" stroke-width="1.6"/><rect x="9.5" y="9.5" width="51" height="81" rx="8" fill="none" stroke="#ffd43b" stroke-width="1.6"/>':`<rect x="2" y="2" width="66" height="96" rx="13" fill="${n.fill}" stroke="${Lt}" stroke-width="3"/><rect x="6" y="6" width="58" height="88" rx="10" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`,r='<ellipse cx="24" cy="20" rx="16" ry="8" fill="#fff" opacity=".38"/>',a=`fill="${n.ink}" stroke="#fff" stroke-width="3" paint-order="stroke" font-family="Nunito, ui-rounded, system-ui, sans-serif"`,l=`<text x="8" y="16" font-size="13" font-weight="900" ${a}>${o0(e)}</text>`+(s?`<text x="62" y="94" font-size="13" font-weight="900" text-anchor="end" ${a}>${o0(e)}</text>`:""),c=s?`<text x="35" y="68" text-anchor="middle" font-size="48" font-weight="900" fill="${n.ink}" stroke="#fff" stroke-width="6" paint-order="stroke" font-family="Nunito, ui-rounded, system-ui, sans-serif">${e.v}</text>`:`${nT(e)}${o?`<text x="35" y="92" text-anchor="middle" font-size="12" font-weight="900" ${a}>${o}</text>`:""}`;return`<svg viewBox="0 0 70 100">${i}${r}${l}${c}</svg>`}const sT=[[18,28],[40,28],[29,46],[18,64],[40,64],[29,78]].map(([e,t])=>Ra(e,t,.9)).join(""),oT=`<svg viewBox="0 0 70 100"><rect x="2" y="2" width="66" height="96" rx="13" fill="#ff4d94" stroke="${Lt}" stroke-width="3"/>
  <rect x="7" y="7" width="56" height="86" rx="10" fill="none" stroke="#ffd43b" stroke-width="3"/>
  <rect x="11" y="11" width="48" height="78" rx="8" fill="#ff7eb3"/>
  ${sT}
  <circle cx="35" cy="50" r="14" fill="#fff6fb" stroke="${Lt}" stroke-width="2.4"/>
  ${io(35,50,1.15,"#ffd43b")}
</svg>`,Z1=(e,t)=>{if(t.turn<0||t.drawn!=null&&e.id!==t.drawn)return!1;const n=t.top;return e.c===4||e.c===t.color||e.v===n.v&&n.c!==4};let of=null,Wt=null,Do=-1,i0=-1;function r0(e,t){of=e;const n=t.table,s=n.view;if(!s||!s.top){e.innerHTML="";return}n.tb!==i0&&(Wt=null,Do=-1,i0=n.tb);const o=n.you,i=o!==null&&Array.isArray(s.hand)?s.hand.slice():[];Wt!==null&&!i.some(u=>u.id===Wt)&&(Wt=null);const r=s.ev;let a=null;if(r&&r.n!==Do&&Do>=0&&r.k==="play"&&r.card){const u=e.querySelector(`[data-card="${r.card.id}"]`)||e.querySelector(`[data-p="${r.p}"]`);u&&(a=u.getBoundingClientRect())}const c=n.phase==="play"&&s.turn>=0,d=c&&o!==null&&s.turn===o,f=o!==null&&i.length<=2&&i.length>0&&!s.slay?.[o]&&d,h=d&&s.drawn==null&&n.phase==="play",g=d&&s.drawn!=null&&n.phase==="play",y=i.sort((u,w)=>u.c-w.c||s0(u.v)-s0(w.v)),b=c?n.players[s.turn]:"",$=c?d?"Your turn!":`${Gc(t.name(b))}'s turn`:"",m=Uo[s.color]??Uo[0];if(e.innerHTML=`<div class="slayFelt">
    ${$?`<div class="whose ${d?"yours":""}" id="whoseTurn">${$}<span class="slayDir" aria-hidden="true">${s.dir===1?"→":"←"}</span></div>`:""}
    <div class="slayOpps">${n.players.map((u,w)=>w===o?"":`<div class="slayOpp ${s.turn===w?"isTurn":""}" data-p="${w}" data-count="${s.counts?.[w]??0}"><span class="chipFace">${t.face(u)}</span><b>${Gc(t.name(u))}</b><span class="cnt">${s.counts?.[w]??0}</span>${t.away(u)?'<i class="awayBadge">away</i>':""}${s.slay?.[w]?"<em>SLAY!</em>":""}</div>`).join("")}</div>
    <div class="slayPile">
      <button type="button" id="slayDeck" class="slayDeck" ${h?"":"disabled"} aria-label="Draw a card">${oT}<span>${s.deck??0}</span></button>
      <div id="slayDiscard" class="slayDiscard" data-top="${s.top.id}">${sf(s.top)}</div>
      <div class="nowColor" data-color="${s.color}" style="background:${m.fill}" aria-label="${m.name}"></div>
    </div>
    ${o===null?'<p class="watching">You are watching</p>':""}
    ${Wt!==null?`<div id="crownPick" class="crownPick"><p>Pick a color for your Crown!</p><div class="crownRow">${Uo.map((u,w)=>`<button type="button" data-color="${w}" aria-label="${u.name}" style="background:${u.fill}"><span>${u.name}</span></button>`).join("")}</div></div>`:""}
    <div id="slayHand" class="slayHand ${d?"isTurn":""}">${y.map(u=>{const w=d&&n.phase==="play"&&Z1(u,s),k=w?"can":d?"dim":"wait",L=typeof u.v=="number"?Uo[u.c].name+" "+u.v:u.v==="wild"?"Crown":u.v==="w4"?"Crown plus 4":u.v==="d2"?"plus 2":u.v==="rev"?"Flip":"Nope";return`<button type="button" class="slayCard ${k} ${u.id===s.drawn?"justDrew":""} ${u.id===Wt?"picked":""}" data-card="${u.id}" data-c="${u.c}" data-v="${u.v}" aria-label="${Gc(L)}" ${w?"":"disabled"}>${sf(u)}</button>`}).join("")}</div>
    ${c&&o!==null?`<button type="button" id="slayCall" class="slayCall ${f?"ready":""}" ${f?"":"disabled"}>SLAY!</button>`:""}
    <button type="button" id="slayPass" class="slayPass ${g?"":"hidden"}" ${g?"":"disabled"}>Pass</button>
  </div>`,r&&r.n!==Do){const u=Do;if(Do=r.n,u>=0){if(r.k==="play"&&r.card){const w=e.querySelector("#slayDiscard");w&&iT(a,r.card,w.getBoundingClientRect()),r.card.v==="skip"?t.toast("Nope!"):r.card.v==="rev"?t.toast("Flip!"):r.card.v==="d2"?t.toast("+2!"):r.card.v==="w4"&&t.toast("Crown +4!"),t.sfx.swish()}r.vdrew&&t.toast("Forgot to say SLAY! Draw 2"),r.k==="slay"&&t.sfx.sparkle()}}}function iT(e,t,n){const s=document.createElement("div");s.className="flyCard",s.innerHTML=sf(t);const o=e?.width||70,i=e?.height||100;Object.assign(s.style,{left:(e?.left??innerWidth/2)+"px",top:(e?.top??80)+"px",width:o+"px",height:i+"px"}),document.body.appendChild(s),requestAnimationFrame(()=>{s.style.left=n.left+"px",s.style.top=n.top+"px",s.style.width=Math.max(n.width,70)+"px",s.style.height=Math.max(n.height,96)+"px"}),setTimeout(()=>s.remove(),560)}const rT={id:"slay",render:r0,handle(e,t){const n=t.table.view,s=t.table.you;if(!n||t.table.phase!=="play"||s===null)return!1;const o=n.hand??[];if(e.closest("#slayCall"))return o.length<=2&&o.length>0&&!n.slay?.[s]&&(t.move({k:"slay"}),t.sfx.sparkle()),!0;if(e.closest("#slayDeck"))return n.turn===s&&n.drawn==null&&(Wt=null,t.move({k:"draw"}),t.sfx.click()),!0;if(e.closest("#slayPass"))return n.turn===s&&n.drawn!=null&&(Wt=null,t.move({k:"pass"}),t.sfx.click()),!0;const i=e.closest("#crownPick [data-color]");if(i&&Wt!==null)return t.move({k:"play",id:Wt,color:+i.dataset.color}),Wt=null,t.sfx.sparkle(),!0;const r=e.closest("#slayHand [data-card]");if(!r||r.hasAttribute("disabled"))return!!r;const a=+r.dataset.card,l=o.find(c=>c.id===a);return!l||n.turn!==s||!Z1(l,n)||(l.c===4?(Wt=a,t.sfx.pop(),of&&r0(of,t)):(Wt=null,t.move({k:"play",id:a}),t.sfx.click())),!0}},G1="#5a3d5c",a0=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),aT=`<svg viewBox="0 0 48 48"><path d="M24 42 C8 30 2 22 7 13 C11 6 20 8 24 16 C28 8 37 6 41 13 C46 22 40 30 24 42 Z" fill="#ff4d94" stroke="${G1}" stroke-width="3" stroke-linejoin="round"/><path d="M16 16 Q20 12 22 18" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/></svg>`,lT=`<svg viewBox="0 0 48 48"><path d="M24 3 L29 17 H44 L32 26 L37 42 L24 33 L11 42 L16 26 L4 17 H19 Z" fill="#66d9e8" stroke="${G1}" stroke-width="3" stroke-linejoin="round"/><path d="M24 12 L26 18 H22 Z" fill="#fff" opacity=".8"/></svg>`,cT={id:"four",render(e,t){const n=t.table,s=n.view;if(!s||!Array.isArray(s.b)){e.innerHTML="";return}const o=n.you,i=o!==null&&s.turn===o&&n.phase==="play",r=new Set((s.line??[]).map(([b,$])=>b+":"+$)),a=s.last;let l="";for(let b=0;b<7;b++){const $=s.b[b];let m="";for(let w=5;w>=0;w--){const k=w<$.length?$[w]:null,L=r.has(b+":"+w)?" hot":"",x=a&&a.col===b&&a.row===w?" just":"";m+=`<span class="fourCell${k===0?" heart":k===1?" star":""}${L}${x}">${k===0?aT:k===1?lT:""}</span>`}const u=i&&$.length<6;l+=`<button type="button" class="fourCol" data-col="${b}" ${u?"":"disabled"} aria-label="Drop in column ${b+1}">${m}<span class="dropHint">${u?"▼":""}</span></button>`}const c=n.phase==="play"&&s.turn>=0,d=c?n.players[s.turn]:"",f=c?i?"Your turn!":`${a0(t.name(d))}'s turn`:"",h=o===0?"You are <b>pink hearts</b>":o===1?"You are <b>aqua stars</b>":"Pink hearts and aqua stars",g=b=>b===0?"♥":"★",y=n.players.map((b,$)=>`<div class="playerChip ${s.turn===$?"isTurn":""}"><span class="chipFace">${t.face(b)}</span><b>${a0(t.name(b))} ${g($)}</b>${t.away(b)?'<i class="awayBadge">away</i>':""}</div>`).join("");e.innerHTML=`<div class="fourPlay">
      ${f?`<div class="whose ${i?"yours":""}" id="whoseTurn">${f}</div>`:""}
      <div class="fourChips">${y}</div>
      <p class="fourLegend">${h}</p>
      <div class="fourBoard" id="fourBoard">${l}</div>
    </div>`},handle(e,t){const n=e.closest(".fourCol");if(!n)return!1;const s=t.table.view,o=t.table.you;if(n.hasAttribute("disabled")||!s||o===null||s.turn!==o||t.table.phase!=="play")return!0;const i=+n.dataset.col;return!Number.isInteger(i)||s.b[i].length>=6||(t.move({col:i}),t.sfx.click()),!0}},l0={slay:rT,four:cT},ga=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),dT={notHere:"Come into the clubhouse first!",taken:"Someone is sitting there!",playing:"You are already in this game!",playingElsewhere:"Finish your other game first!",notHost:"Waiting for the host…",needMore:"Play with friends on your street",tooMany:"That table is full!",notPlaying:"The game has not started!",notPlayer:"Sit down to play!",illegal:"You can't play that!",notAway:"She is still here!",tooSoon:"Give her a moment!",notSeated:"You are not at this table!",noMove:"No move to play!"};function fT(e){const t=document.getElementById("tableOverlay");let n=null,s="",o=0;const i=m=>m.away==null?0:m.away+Math.max(0,Date.now()-(m.receivedAt??Date.now())),r=()=>{o&&(clearInterval(o),o=0)},a=m=>{const u=!!m&&m.phase==="play"&&m.away!=null&&n!==null;u&&!o&&(o=window.setInterval(()=>f(),1e3)),u||r()},l=()=>e.hood(),c=()=>{const m=l();return!m||n===null?null:m.tables.get(n)??null},d=m=>{const u=l();return{table:m,me:u.pid,name:w=>u.players.get(w)?.nickname??"friend",face:w=>{const k=u.players.get(w)?.look;return k?Mf(At(k)):""},move:w=>u.tbl({op:"move",tb:m.tb,m:w}),away:w=>{if(w===u.pid)return!1;const k=u.players.get(w);if(k&&!k.online)return!0;const L=u.presence.get(w);return!L||L.where!=="gameroom"},toast:e.toast,sfx:e.sfx}};t.addEventListener("click",m=>{const u=m.target;if(u.closest("#tblBack")){g(),e.sfx.swish();return}if(u.closest("#tblLeave")){y();return}if(u.closest("#tblStart")){b();return}if(u.closest("#tblNudge")){$();return}const w=c();w&&l0[w.game]?.handle(u,d(w))});function f(){const m=l(),u=c();if(!m||!u){t.classList.add("hidden"),t.innerHTML="",r();return}const w=mg[u.game],k=m.pid,L=u.seats.includes(k),x=u.seats.filter(Boolean).length,_=u.phase==="play"&&u.you!==null&&u.view&&u.view.turn===u.you,C=u.view?.winPid??null;let N="";if(u.phase==="over"){const O=C?m.players.get(C)?.nickname??"Friend":"";u.game==="slay"?N=C?C===k?"You slayed!":`${ga(O)} slayed!`:"It's a tie!":N=u.view?.draw||!C?"It's a tie!":C===k?"You got four!":`${ga(O)} got four!`;const R=u.tb+":"+u.seq;C===k&&s!==R&&(s=R,e.confetti(),e.sfx.sparkle())}const V=i(u),F=u.phase==="play"&&L&&V>=cv&&u.you!==null&&!!u.view&&u.view.turn!==u.you&&u.view.turn>=0,re=u.phase!=="play"&&u.host===k&&x>=w.minPlayers&&x<=w.maxPlayers,be=L&&u.phase==="lobby"&&u.host!==k&&x>=w.minPlayers,ve=L&&u.phase==="lobby"&&x<w.minPlayers;t.classList.remove("hidden"),t.dataset.tb=String(u.tb),t.dataset.phase=u.phase,t.dataset.game=u.game,t.dataset.you=u.you===null?"":String(u.you),t.innerHTML=`<div class="tblCard ${_?"yourTurn":""} game-${u.game}">
      <div class="tblTop"><h2>${ga(w.name)}</h2><div class="seatDots">${u.seats.map(O=>`<i class="${O?"on":""} ${O===k?"me":""}"></i>`).join("")}</div></div>
      ${N?`<div class="winWrap"><div class="winBanner" id="winBanner">${N}</div></div>`:""}
      <div id="tblStage"></div>
      <div class="tblBar">
        ${re?'<button type="button" id="tblStart">Start</button>':""}
        ${be?'<p class="tblWait">Waiting for the host…</p>':""}
        ${F?'<button type="button" id="tblNudge">Play for her</button>':""}
        <button type="button" id="tblBack">Back to room</button>
        <button type="button" id="tblLeave">Leave table</button>
      </div>
      ${ve?'<p class="tblWait" id="needFriend">Play with friends on your street</p>':""}
    </div>`;const j=t.querySelector("#tblStage");u.phase==="lobby"||!u.view?j.innerHTML=h(u,m,k):l0[u.game]?.render(j,d(u)),a(u)}function h(m,u,w){return`<div class="lobby">${m.seats.map((k,L)=>`<div class="lobbySeat ${k?"filled":""} ${k===w?"me":""}">
      <span>${L+1}</span><b>${k?ga(u.players.get(k)?.nickname??"friend"):"Empty"}</b>
      ${k&&k===m.host?"<i>host</i>":""}${k===w?"<i>you</i>":""}
    </div>`).join("")}</div>`}function g(){n=null,r(),t.classList.add("hidden"),t.innerHTML=""}function y(){const m=l(),u=c();m&&u&&u.seats.includes(m.pid)&&m.tbl({op:"leave",tb:u.tb}),e.sfx.click(),g()}function b(){const m=l(),u=c();m&&u&&(m.tbl({op:"start",tb:u.tb}),e.sfx.sparkle())}function $(){const m=l(),u=c();m&&u&&(m.tbl({op:"nudge",tb:u.tb}),e.sfx.click())}return{open(m){n=m,f()},close:g,refresh:f,fail(m,u){e.toast(dT[u]||"Try that again!"),e.sfx.pop(),n===m&&f()},isOpen:()=>n}}const Y1="/cozy-preview/assets/rug-zTS04c1f.webp",pT=Object.freeze(Object.defineProperty({__proto__:null,default:Y1},Symbol.toStringTag,{value:"Module"})),K1="/cozy-preview/assets/pack~bean-bag-m3eBc9mA.webp",hT=Object.freeze(Object.defineProperty({__proto__:null,default:K1},Symbol.toStringTag,{value:"Module"})),X1="/cozy-preview/assets/pack~sv-bean-bag-TrtltuSt.webp",uT=Object.freeze(Object.defineProperty({__proto__:null,default:X1},Symbol.toStringTag,{value:"Module"})),gT=120,mT=192,yT=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);let le=null,_s=null,Wn=null,c0=!1;const J1=1200,Us=()=>{const e=document.getElementById("gameroom"),t=e?.clientHeight||600,n=e?.clientWidth||1e3;return Math.min(t/vr,n/J1)},Ca=()=>_s;function hi(){const e=le?.hood();if(!e)return null;for(const[t,n]of e.tables){const s=n.seats.indexOf(e.pid);if(s>=0){const o=zr(Number(t))[s];return{tb:Number(t),seat:s,x:o.x,y:o.y}}}return null}function wT(){const e=le?.hood();if(!e)return!1;for(const[t,n]of e.players)if(t!==e.pid&&n.online)return!0;return!1}function bT(e){if(le=e,_s=fT({hood:e.hood,toast:e.toast,confetti:()=>jg(),sfx:e.sfx}),c0)return _s;c0=!0;const t=document.getElementById("grWorld");return t.addEventListener("click",kT),t.addEventListener("pointerdown",n=>{n.target.closest(".grChair, .grTable, .grDoor, .pet")&&n.stopPropagation()}),_s}function bp(){if(!le)return;const e=Us(),t=document.getElementById("grWorld"),n=l=>l*e+"px";t.style.width=Ar*e+"px",t.style.height=vr*e+"px",t.style.setProperty("--sc",String(e));const s=document.getElementById("gameroom"),o=(s?.clientHeight||0)-6-vr*e,i=o>1?Math.round(o*.55):0,r=o>1?Math.ceil(o-i)+6:0;t.style.marginTop=i?i+"px":"";let a='<div class="sceneArtHost" id="grSceneArt"></div>'+rS();i&&(a+=`<div class="grExtWrap" style="top:${-i}px;height:${i}px">${Nu("top",i/e)}</div>`),s&&(s.style.background=i?"linear-gradient(180deg, #ffe0f2 0 50%, #d27399 50%)":""),r&&(a+=`<div class="grExtWrap" style="top:100%;height:${r}px">${Nu("bottom",r/e)}${MT(e,r,s?.clientWidth||0)}</div>`),a+=`<button class="grDoor" data-gr="map" aria-label="Back to the map" style="left:${n(78)};top:${n(268)};width:${n(86)};height:${n(170)}"></button>`,bo.forEach((l,c)=>{const d=l.seats>=6?560:l.seats>=4?440:340;a+=`<button class="grTable" data-tb="${c}" aria-label="${mg[l.game].name} table" style="left:${n(l.x-d/2)};top:${n(456)};width:${n(d)};height:${n(70)}"></button>`,zr(c).forEach((f,h)=>{const g=76*e,y=72*e,b=Math.max(g,44),$=Math.max(y,44),m=(f.x-38)*e-(b-g)/2,u=(f.y-16)*e-($-y)/2;a+=`<button class="grChair" data-tb="${c}" data-seat="${h}" aria-label="Empty chair" style="left:${m}px;top:${u}px;width:${b}px;height:${$}px"></button>`})}),a+='<div class="savatars" id="gavatars"></div>',t.innerHTML=a,_o(document.getElementById("grSceneArt"),"clubhouse",t),or()}function or(){if(!le||le.view()!=="gameroom")return;const e=document.getElementById("gavatars");if(!e)return;const t=Us(),n=new Set;for(const i of vT()){n.add(i.key);let r=e.querySelector(`.savatar[data-pid="${i.key}"]`);r||(r=document.createElement("div"),r.className="savatar "+(i.mine?"mine":"other"),r.dataset.pid=i.key,e.appendChild(r),i.mine&&xT(r));const a=JSON.stringify(i.look)+i.name+(i.away?":away":"");if(r.dataset.look!==a){const h=r.querySelector(".bubble");r.innerHTML=`<div class="inner">${At(i.look)}</div>${i.name?`<div class="nametag">${yT(i.name)}${i.away?'<i class="awayBadge">away</i>':""}</div>`:""}`,h&&r.appendChild(h),r.dataset.look=a}const l=(Is[i.look.size]??1)*t*.95,c=gT*l,d=mT*l,f=i.seated?i.y-8:i.y;ec(r,i.x*t-c/2+"px",f*t-d+"px"),r.style.width=c+"px",r.style.height=d+"px",r.style.zIndex=String(100+Math.round(i.y)),r.classList.toggle("flipped",i.flip),r.classList.toggle("away",i.away),r.classList.toggle("seated",i.seated),Or(r,i.look,i.mine)}e.querySelectorAll(".savatar").forEach(i=>{n.has(i.dataset.pid)||i.remove()}),le.refreshNear();const s=le.hood();document.querySelectorAll("#grWorld .grChair").forEach(i=>{const r=s?.tables.get(+i.dataset.tb)?.seats[+i.dataset.seat];i.classList.toggle("taken",!!r);const a=r?s.players.get(r)?.nickname:"";i.setAttribute("aria-label",a?a+" is sitting":"Empty chair")});const o=document.getElementById("grSolo");o&&o.classList.toggle("hidden",wT())}function vT(){const e=[],t=le.hood();if(t){const n=new Map;for(const[r,a]of t.tables)a.seats.forEach((l,c)=>{l&&n.set(l,zr(Number(r))[c])});const s=[...t.presence.entries()],o=le.myPres();o&&s.push([t.pid,o]);const i=new Set;for(const[r,a]of s){if(a.where!=="gameroom")continue;const l=t.players.get(r);if(!l)continue;i.add(r);const c=n.get(r);e.push({key:r,look:l.look,name:l.nickname,x:c?.x??a.x,y:c?.y??a.y,flip:a.flip,mine:r===t.pid,away:!1,seated:!!c})}for(const[r,a]of n){if(i.has(r))continue;const l=t.players.get(r);l&&e.push({key:r,look:l.look,name:l.nickname,x:a.x,y:a.y,flip:!1,mine:!1,away:!0,seated:!0})}}else{const n=le.solo();if(n?.where==="gameroom"){const s=le.soloLook();e.push({key:"solo",look:s.look,name:"",x:n.x,y:n.y,flip:n.flip,mine:!0,away:!1,seated:!1})}}return e}function kT(e){if(!le||le.view()!=="gameroom")return;const t=e.target,n=t.closest(".savatar");if(n){const c=le.hood(),d=n.dataset.pid;if(c&&d){for(const[f,h]of c.tables)if(h.seats.includes(d)){_s?.open(Number(f));return}}return}if(t.closest('[data-gr="map"]')){le.goMap();return}const s=t.closest(".grChair");if(s){_T(+s.dataset.tb,+s.dataset.seat);return}const o=t.closest(".grTable");if(o){if(!le.hood()){ey();return}_s?.open(+o.dataset.tb),le.sfx.click();return}if(t.closest(".pet")||hi())return;const i=document.getElementById("grWorld").getBoundingClientRect(),r=Us(),a=(e.clientX-i.left)/r,l=(e.clientY-i.top)/r;l<430||(Wn={x:Math.max(60,Math.min(Ar-60,a)),y:Math.max(470,Math.min(590,l))})}function _T(e,t){if(!le)return;const n=le.hood();if(!n){ey();return}const s=n.tables.get(e)?.seats[t];if(s&&s!==n.pid){le.toast((n.players.get(s)?.nickname??"Someone")+" is sitting there!"),le.sfx.pop(),_s?.open(e);return}Wn=null,n.tbl({op:"sit",tb:e,seat:t});const o=zr(e)[t];le.setPres({where:"gameroom",x:o.x,y:Math.max(470,Math.min(590,o.y)),flip:!1}),_s?.open(e),le.sfx.click()}function ey(){if(!le)return;const e=document.getElementById("grSolo");e&&(e.classList.remove("hidden"),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")),le.toast("Play with friends on your street"),le.sfx.pop()}function $T(e){if(!le||le.view()!=="gameroom"||!Wn)return;if(hi()){Wn=null;return}const t=le.hood()?le.myPres():le.solo();if(!t||t.where!=="gameroom"){Wn=null;return}const n=Wn.x-t.x,s=Wn.y-t.y,o=Math.hypot(n,s);if(o<4){Wn=null;return}const i=Math.min(o,300*e),r={where:"gameroom",x:t.x+n/o*i,y:t.y+s/o*i,flip:Math.abs(n)>2?n<0:t.flip};le.setPres(r);const a=Us(),l=document.getElementById("grScroll"),c=r.x*a-l.scrollLeft;(c<l.clientWidth*.22||c>l.clientWidth*.78)&&(l.scrollLeft=r.x*a-l.clientWidth/2)}function xT(e){e.addEventListener("pointerdown",t=>{if(!le||hi())return;const n=le.hood()?le.myPres():le.solo();if(!n||n.where!=="gameroom")return;t.preventDefault(),t.stopPropagation(),Wn=null;const s=Us(),o=document.getElementById("grWorld"),i=document.getElementById("grScroll"),r=m=>{const u=o.getBoundingClientRect();return{x:(m.clientX-u.left)/s,y:(m.clientY-u.top)/s}},a=r(t),l={x:n.x-a.x,y:n.y-a.y};let c=t,d=0,f=n.x,h=!1;const g=m=>{const u=le.hood()?le.myPres():le.solo();if(!u||u.where!=="gameroom")return;const w=r(m),k=Math.max(60,Math.min(Ar-60,w.x+l.x)),L=Math.max(470,Math.min(590,w.y+l.y));if(!h&&Math.hypot(k-u.x,L-u.y)<6)return;h=!0;const x=Math.abs(k-f)>3?k<f:u.flip;Math.abs(k-f)>3&&(f=k),le.setPres({where:"gameroom",x:k,y:L,flip:x})},y=()=>{const m=i.getBoundingClientRect(),u=c.clientX<m.left+70?-12:c.clientX>m.right-70?12:0;u&&h&&(i.scrollLeft+=u,g(c)),d=requestAnimationFrame(y)};d=requestAnimationFrame(y),e.classList.add("lifted"),le.sfx.pick();const b=m=>{m.pointerId===t.pointerId&&(c=m,g(m))},$=m=>{m.pointerId===t.pointerId&&(cancelAnimationFrame(d),window.removeEventListener("pointermove",b),window.removeEventListener("pointerup",$),e.classList.remove("lifted"),h&&le.sfx.drop())};window.addEventListener("pointermove",b),window.addEventListener("pointerup",$)})}function MT(e,t,n){if(t<120)return"";const s=n?Math.min(bo[0].x*e,n/2):bo[0].x*e,o=Math.min(560*e*1.2,t*1.7),i=o*306/960,r=Math.max(8,(t-i)*.45),a=o*.26,l=a*.78,c=(d,f,h,g,y=!1)=>`<img class="grDecor" src="${d}" alt="" aria-hidden="true" draggable="false" style="left:${f}px;top:${h}px;width:${g}px${y?";transform:scaleX(-1)":""}">`;return`<div class="grDecor grRug" aria-hidden="true" style="left:${s-o/2}px;top:${r}px;width:${o}px;height:${i}px"><img src="${Y1}" alt="" draggable="false" style="width:${o}px;margin-top:${-o*634/960}px"></div>`+c(K1,s-o/2-a*.35,r+i*.45-l*.6,a)+c(X1,s+o/2-a*.65,r+i*.45-l*.6,a*1.02,!0)}let Ia=!1;const Vi=$S(),ne=fg();ne.born&&typeof navigator<"u"&&!navigator.webdriver&&!ne.get().baby&&ne.dispatch({type:"baby/meet",now:Date.now()});let Re=ne;const ty=[],d0=new WeakSet;function ny(e){d0.has(e)||(d0.add(e),e.subscribe((t,n)=>{Re===e&&ty.forEach(s=>s(t,n))}))}ny(ne);const S={get:()=>Re.get(),dispatch(e){Re.dispatch(e)},subscribe:e=>{ty.push(e)}},ge=It,Ce=Qn,xo=390;let Y=1e3;const Bs=()=>Math.max(0,ge-Y),Hr=375,rf=(e,t)=>e.wall?Math.min(t,Hr):e.kind==="picnic-table"?Math.min(t,sm):t,sy=12,Qs=(e,t)=>{if(e.wall)return t;let n=Math.min(t,Ce-sy);return e.kind==="picnic-table"&&(n=Math.min(n,sm)),n},en=120,zt=192,vp=[{id:"living",name:"Living Room",color:"#ff8fab"},{id:"bedroom",name:"Bedroom",color:"#b388d6"},{id:"kitchen",name:"Kitchen",color:"#5cc985"},{id:"salon",name:"Salon",color:"#f0a0d8"},{id:"nursery",name:"Nursery",color:"#9ad7f5"},{id:"bathroom",name:"Bathroom",color:"#7ec8d6"}],oy=e=>vp.find(t=>t.id===e)?.color??"#ccc",kp=J5();IM(Tn,ce);const Os=[{id:"__people",name:"People",icon:"",kind:"people"},...["furniture","decor","plants","food","pets"].map((e,t)=>({id:e,name:e,icon:["armchair","balloon","flowers","donut","cat"][t],kind:"cat"}))];Os.push({id:"secrets",name:"Secrets",icon:"egg:chloe-starlamp",kind:"cat"});for(const e of Tn)Os.some(t=>t.kind==="cat"&&t.id===e.cat)||Os.push({id:e.cat,name:e.cat,icon:e.kind,kind:"cat"});for(const e of Tn)e.pack&&!d1(e)&&!Os.some(t=>t.id==="pack:"+e.pack)&&Os.push({id:"pack:"+e.pack,name:Zg(e.pack),icon:e.kind,kind:"pack"});const Yc=e=>Tn.filter(t=>w9(t,e,S.get().currentRoom,$p==="all",Kl())),LT=["#ffd6e0","#d9ccff","#cdf3dc","#cfe8ff","#fff1b8","#ffe0c7","#ffffff","#f6c1ff"],ET=["#e8b98a","#f2d0a4","#c99366","#ffe7a8","#bfe3d0","#d6d6f5","#ffc8dd","#9fb4c7"],Yt={paint:'<svg viewBox="0 0 48 48"><path d="M10 30 L28 12 L36 20 L18 38 Z" fill="#ffd166" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/><path d="M28 12 L34 6 L42 14 L36 20" fill="#ff8fab" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/><circle cx="12" cy="40" r="4" fill="#8ecae6" stroke="#5a3d5c" stroke-width="3"/></svg>',shirt:'<svg viewBox="0 0 48 48"><path d="M16 8 L6 16 L11 24 L15 21 V42 H33 V21 L37 24 L42 16 L32 8 Q24 14 16 8 Z" fill="#8ecae6" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/></svg>',soundOn:'<svg viewBox="0 0 48 48"><path d="M8 18 H16 L26 9 V39 L16 30 H8 Z" fill="#ffd166" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/><path d="M32 17 Q37 24 32 31 M36 12 Q45 24 36 36" fill="none" stroke="#5a3d5c" stroke-width="3" stroke-linecap="round"/></svg>',soundOff:'<svg viewBox="0 0 48 48"><path d="M8 18 H16 L26 9 V39 L16 30 H8 Z" fill="#ddd" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/><path d="M33 19 L43 29 M43 19 L33 29" stroke="#5a3d5c" stroke-width="3" stroke-linecap="round"/></svg>',flip:'<svg viewBox="0 0 48 48"><path d="M24 6 V42" stroke="#5a3d5c" stroke-width="3" stroke-dasharray="4 4"/><path d="M18 12 L6 36 H18 Z" fill="#8ecae6" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/><path d="M30 12 L42 36 H30 Z" fill="#fff" stroke="#5a3d5c" stroke-width="3" stroke-linejoin="round"/></svg>',front:'<svg viewBox="0 0 48 48"><rect x="6" y="6" width="22" height="22" rx="5" fill="#ddd" stroke="#5a3d5c" stroke-width="3"/><rect x="18" y="18" width="24" height="24" rx="5" fill="#ffd166" stroke="#5a3d5c" stroke-width="3"/></svg>',back:'<svg viewBox="0 0 48 48"><rect x="18" y="18" width="24" height="24" rx="5" fill="#ddd" stroke="#5a3d5c" stroke-width="3"/><rect x="6" y="6" width="22" height="22" rx="5" fill="#ffd166" stroke="#5a3d5c" stroke-width="3"/></svg>',trash:'<svg viewBox="0 0 48 48"><rect x="12" y="14" width="24" height="28" rx="5" fill="#ff8fab" stroke="#5a3d5c" stroke-width="3"/><rect x="8" y="9" width="32" height="7" rx="3.5" fill="#ffadad" stroke="#5a3d5c" stroke-width="3"/><path d="M20 21 V35 M28 21 V35" stroke="#5a3d5c" stroke-width="3" stroke-linecap="round"/></svg>',smaller:'<svg viewBox="0 0 48 48"><rect x="16" y="16" width="16" height="16" rx="4" fill="#bde0fe" stroke="#5a3d5c" stroke-width="3"/><path d="M8 24 H14 M34 24 H40" stroke="#5a3d5c" stroke-width="3" stroke-linecap="round"/></svg>',bigger:'<svg viewBox="0 0 48 48"><rect x="12" y="12" width="24" height="24" rx="5" fill="#ffd166" stroke="#5a3d5c" stroke-width="3"/><path d="M24 6 V11 M24 37 V42 M6 24 H11 M37 24 H42" stroke="#5a3d5c" stroke-width="3" stroke-linecap="round"/></svg>'},ST='<svg viewBox="0 0 48 48"><circle cx="17" cy="18" r="8" fill="#ffd166" stroke="#5b3d5c" stroke-width="3"/><circle cx="32" cy="20" r="7" fill="#ff8fab" stroke="#5b3d5c" stroke-width="3"/><path d="M5 42 Q6 28 17 28 Q28 28 29 42 Z" fill="#8ecae6" stroke="#5b3d5c" stroke-width="3" stroke-linejoin="round"/><path d="M24 42 Q25 30 32 30 Q42 30 43 42 Z" fill="#c9a0dc" stroke="#5b3d5c" stroke-width="3" stroke-linejoin="round"/></svg>',TT='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 15 H37 M11 24 H37 M11 33 H37" fill="none" stroke="#5a3d5c" stroke-width="4" stroke-linecap="round"/></svg>',AT='<svg class="mailGlyph" viewBox="0 0 48 48" aria-hidden="true"><g transform="translate(0 2)"><rect x="6" y="14" width="36" height="24" rx="4" fill="#8ecae6" stroke="#5a3d5c" stroke-width="3"/><path d="M6 16 L24 30 L42 16" fill="none" stroke="#5a3d5c" stroke-width="3"/><path d="M34 12 V6" stroke="#5a3d5c" stroke-width="3" stroke-linecap="round"/><path d="M34 6 H44 L40 10 L44 14 H34 Z" fill="#ff6b6b" stroke="#5a3d5c" stroke-width="2"/></g></svg>',iy='<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="#fff3b0" stroke="#5a3d5c" stroke-width="3"/><path d="M24 15 V33 M15 24 H33" stroke="#5a3d5c" stroke-width="4" stroke-linecap="round"/></svg>',f0='<svg viewBox="0 0 40 40" width="28" height="28"><path d="M12 36 L18 8 M28 36 L22 8 M20 30 V38" stroke="#a86f3e" stroke-width="3" stroke-linecap="round"/><rect x="8" y="8" width="24" height="18" rx="3" fill="#fff" stroke="#5a3d5c" stroke-width="2.5"/><circle cx="16" cy="16" r="3" fill="#ff8fab"/><path d="M12 24 L20 17 L28 24" fill="#69db7c" stroke="#5a3d5c" stroke-width="1.5" stroke-linejoin="round"/></svg>',PT=document.getElementById("app");PT.innerHTML=`
<div class="top">
  <div class="tabs" id="tabs"></div>
  <div class="minimap" id="minimap" aria-label="Room map"><div class="mmWall" id="mmWall"></div><div class="mmFloor" id="mmFloor"></div><div id="mmDots"></div><div class="mmView" id="mmView"></div></div>
  <div class="streetTitle" id="streetTitle">Our Neighborhood</div>
  <div class="tools">
    <button class="round hoodOnly" id="btnChat" aria-label="Talk">${Ut.chat}<span class="badge" id="chatBadge"></span></button>
    <button class="round homeBtn" id="btnHome" aria-label="Home">${Ut.home}</button>
    <button class="round barnOnly" id="btnLeavePark" aria-label="Go outside">${V6}</button>
    <button class="round rideOnly" id="btnHopOff" aria-label="Hop off the horse">${XE}</button>
    <button class="round mapBtn" id="btnMap" aria-label="Map">${xf}<span class="badge" id="mapBadge"></span></button>
    <button class="round" id="btnMenu" aria-label="Menu" aria-expanded="false">${TT}<span class="badge" id="menuBadge"></span></button>
  </div>
</div>
<div class="menuPop hidden" id="menuPop">
  <div class="menuCard" role="dialog" aria-label="Menu">
    <button type="button" class="close" id="menuClose" aria-label="Close">✕</button>
    <p class="menuGroup">My stuff</p>
    <button type="button" class="menuRow photoRow" id="btnPhoto" aria-label="Take a photo"><span class="mIco">📸</span><span class="mLabel">Take a photo</span></button>
    <button type="button" class="menuRow" id="btnPets" aria-label="Pets"><span class="mIco">${Vg}</span><span class="mLabel">Pets</span></button>
    <button type="button" class="menuRow" id="btnDress" aria-label="Characters"><span class="mIco">${Yt.shirt}</span><span class="mLabel">Characters</span></button>
    <button type="button" class="menuRow" id="btnStudio" aria-label="Art Studio"><span class="mIco">${f0}</span><span class="mLabel">Art Studio</span></button>
    <button type="button" class="menuRow" id="btnPaint" aria-label="Colors"><span class="mIco">${Yt.paint}</span><span class="mLabel">Wall &amp; floor colors</span></button>
    <button type="button" class="menuRow" id="secrets" aria-label="Surprises, 0 of 5"><span class="mIco secGift">🎁</span><span class="mLabel"><span class="secWord">Surprises </span><span class="secCount">0/5</span></span></button>
    <p class="menuGroup houseGroup">House</p>
    <button type="button" class="menuRow lockRow" id="btnLock" aria-label="Lock my house"><span class="mIco" id="lockIco">${Ut.lockOff}</span><span class="mLabel" id="lockLabel">Lock my house</span></button>
    <button type="button" class="menuRow mailRow" id="btnMail" aria-label="Mailbox"><span class="mIco">${AT}</span><span class="mLabel">Mailbox</span><span class="menuNew" id="mailNew"></span></button>
    <!-- Day / Night / Auto. The clock stays on Auto until she taps. -->
    <div id="menuDaySlot" class="menuSlot" hidden></div>
    <p class="menuGroup streetGroup">Street</p>
    <button type="button" class="menuRow grownRow" id="btnParent" aria-label="Grown-ups"><span class="mIco">${Ut.shield}</span><span class="mLabel">Grown-ups</span></button>
    <button type="button" class="menuRow soloLeave" id="btnSolo" aria-label="Play in my own house"><span class="mIco">${Ut.solo}</span><span class="mLabel">Play in my own house</span></button>
    <button type="button" class="menuRow friendRow" id="btnHood" aria-label="Friends"><span class="mIco">${Ut.street}</span><span class="mLabel">Friends</span></button>
    <p class="menuGroup">Settings</p>
    <button type="button" class="menuRow" id="btnSound" aria-label="Sound"><span class="mIco" id="soundIco"></span><span class="mLabel">Sound</span></button>
  </div>
</div>
<div class="stageWrap" id="stageWrap">
  <div class="stage" id="stage">
    <div class="world" id="world">
      <div class="wall" id="wall"></div><div class="floor" id="floor"></div><div class="baseboard"></div>
      <div class="sceneArtHost" id="sceneArt"></div>
      <div class="scenery" id="scenery"></div>
      <div class="partyFx" id="partyFx" aria-hidden="true"><i class="pl pl1"></i><i class="pl pl2"></i><i class="pl pl3"></i><i class="sp s1"></i><i class="sp s2"></i><i class="sp s3"></i><i class="sp s4"></i><i class="sp s5"></i><i class="sp s6"></i><i class="sp s7"></i><i class="sp s8"></i></div>
      <div class="layer" id="layer"></div>
      <div class="artGrip hidden" id="artGrip" role="button" aria-label="Drag to make the painting bigger or smaller"><span class="artGripDot"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M11 29 L29 11" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><path d="M9 19 L9 31 L21 31 Z M31 21 L31 9 L19 9 Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span></div>
      <div class="toolbar hidden" id="toolbar">
        <button data-a="smaller" aria-label="Smaller">${Yt.smaller}</button><button data-a="bigger" aria-label="Bigger">${Yt.bigger}</button><button data-a="flip" aria-label="Flip">${Yt.flip}</button><button data-a="front" aria-label="Bring forward">${Yt.front}</button><button data-a="back" aria-label="Send back">${Yt.back}</button><button data-a="delete" class="danger" aria-label="Put away">${Yt.trash}</button>
      </div>
    </div>
    <button class="nudge left" id="nudgeL" aria-label="Look left"><svg viewBox="0 0 40 40"><path d="M24 10 L14 20 L24 30" fill="none" stroke="#5a3d5c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button class="nudge right" id="nudgeR" aria-label="Look right"><svg viewBox="0 0 40 40"><path d="M16 10 L26 20 L16 30" fill="none" stroke="#5a3d5c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  </div>
  <button type="button" class="artFab" id="artFab" aria-label="Art Studio: paint a picture">${f0}<span>Paint</span></button>
  <div class="bin" id="bin">${Yt.trash}</div>
  <div class="houseTag" id="houseTag"></div>
</div>
<div class="drawer">
  <div class="drawerBar" id="drawerBar">
    <div class="modeDock" id="modeDock">
      <div class="modeToggle" id="modeToggle">
        <button type="button" id="modePlay" data-mode="play" aria-label="Play" aria-pressed="false"><span class="modeIco"></span><span class="modeWord">Play</span></button>
        <button type="button" id="modeDecorate" data-mode="decorate" aria-label="Decorate" aria-pressed="true"><span class="modeIco"></span><span class="modeWord">Decorate</span></button>
      </div>
    </div>
    <div class="drawerTop">
      <div class="rooms" id="roomFilter"></div>
      <div class="cats" id="cats"></div>
    </div>
    <div class="chipCue" id="chipCue" aria-hidden="true">›</div>
  </div>
  <div class="shelf" id="shelf"></div>
</div>
<div class="street park ranch hidden" id="ranch"><div class="streetScroll" id="ranchScroll"><div class="parkWorld ranchWorld" id="ranchWorld"></div></div></div>
<button class="basketChip hidden" id="basketChip" aria-label="My basket"></button>
<div class="street park hidden" id="park"><div class="streetScroll" id="parkScroll"><div class="parkWorld" id="parkWorld"></div></div></div>
<div class="street grRoom hidden" id="gameroom"><div class="streetScroll" id="grScroll"><div class="parkWorld grWorld" id="grWorld"></div></div><div id="grSolo" class="grSolo hidden">Play with friends on your street</div></div>
<div id="tableOverlay" class="tableOverlay hidden"></div>
<div class="street mapView hidden" id="street"><div class="mapSky">${tw}</div><div class="mapMeadow">${nw}</div><button class="mailCue" id="mailCue" type="button">You've got mail!</button><div class="mapWorld" id="mapWorld"></div></div>
<div class="chatTray hidden" id="chatTray"></div>
<div class="sheet hidden" id="sheet"><div class="card" id="card"></div></div>
<div class="fx" id="fx"></div>
<div id="toastLane"></div>
<div class="phoneNote" id="phoneNote"><div class="card"><h2>Turn sideways</h2><p>Turn your phone sideways for more room to play!</p><button class="phoneOk" id="phoneOk" type="button">OK!</button></div></div>
<div class="elsewhere hidden" id="elsewhere"><div class="card"><h2>You're playing on another screen</h2><p>This screen can rest. Your house is safe.</p><button class="playHere" id="elsewhereGo" type="button">Tap to play here!</button></div></div>
<div id="skyMount"></div>`;const E=e=>document.getElementById(e);document.body.classList.add("is-preview"),document.body.insertAdjacentHTML("beforeend",'<div class="previewRibbon">PREVIEW</div>');const Z=E("stage"),_p=E("world"),J=E("layer"),oe=E("toolbar"),Ba=E("bin");let je=null,He=S.get().characters[0]?.id??null,Vt="furniture",$p="",af="",RT=Date.now()%1e5;const cl=e=>`${e}-${Date.now().toString(36)}${(++RT).toString(36)}${Math.random().toString(36).slice(2,5)}`,bt="__me";let v=null,P="house",Ze=!1,me="",dl=new Map,ry=!1,ay=()=>{};const Pe=Q4(E("modeToggle"),{ownHouse:()=>!v||!me||me===v.myHouseId(),onChange:()=>{ry&&(ui.matches?Ds():Ns()),ay()}}),Oa=O4({send:(e,t,n,s)=>v?.sendMail(e,t,n,s),read:(e,t)=>v?.readMail(e,t),drop:(e,t)=>v?.dropMail(e,t),houseOf:e=>[...v?.players.values()??[]].find(t=>t.pid===e)?.houseId??"",houseName:e=>v?.houses.get(e)?.meta.name??"My House",lettersOf:e=>v?.houses.get(e)?.confirmed.mailbox?.letters??[],mine:e=>!!v&&v.houses.get(e)?.meta.ownerId===v.pid,toast:X,openOwn:()=>{const e=v?.myHouseId();e&&Qp(e)},freeType:()=>!v||xg(v.settings)});Pe.sync(!0);const hs=new Map,ri={};let ie=ci,Go=0;const xp=new Set,Wr=()=>!xp.has(S.get().currentRoom),ss=()=>{xp.add(S.get().currentRoom)};function CT(e){xp.delete(e),delete ri[e]}ry=!0;let kr=null;const oc=()=>{cancelAnimationFrame(Go),kr=null},ai=e=>Math.max(0,Math.min(Bs(),e));function ft(e){ie=ai(e),ri[S.get().currentRoom]=ie,_p.style.transform=`translate3d(${-ie}px,0,0)`,E("nudgeL").classList.toggle("off",ie<=1),E("nudgeR").classList.toggle("off",ie>=Bs()-1);const t=E("mmView");t.style.left=ie/ge*100+"%",t.style.width=Y/ge*100+"%",je&&Hy(S.get()),qr(),Nr(),qn(),Sy(),Qr()}function Vr(e){cancelAnimationFrame(Go),e=ai(e),kr=e;const t=()=>{const n=e-ie;if(Math.abs(n)<.5){ft(e),kr=null;return}ft(ie+n*.18),Go=requestAnimationFrame(t)};Go=requestAnimationFrame(t)}const pt=()=>Z.getBoundingClientRect().width/Y,IT="(pointer: coarse) and (max-width: 600px), (pointer: coarse) and (orientation: landscape) and (max-height: 500px)",ui=window.matchMedia(IT);function BT(){const e=ui.matches;document.body.classList.toggle("phone",e),document.body.classList.toggle("phone-portrait",e&&window.matchMedia("(orientation: portrait)").matches);const t=E("stageWrap");for(const n of[E("nudgeL"),E("nudgeR")]){const s=e?t:Z;n.parentElement!==s&&s.appendChild(n)}}function ly(){const e=document.querySelector(".top");if(!e)return;const t=e.getBoundingClientRect(),n=document.body.classList.contains("phone")?t.bottom:t.height;document.documentElement.style.setProperty("--chrome-h",Math.ceil(n)+"px"),cy()}function cy(){const e=document.querySelector(".top");if(!e)return;const t=Math.ceil(e.getBoundingClientRect().bottom+16)+"px",n=document.getElementById("mailCue");n&&(n.style.top=t);const s=document.getElementById("toastLane");s&&(s.style.top=t)}function OT(){const e=document.documentElement,t=document.getElementById("app");if(!(document.body.classList.contains("phone")&&!document.body.classList.contains("phone-portrait"))){t.style.top="",t.style.height="",t.style.bottom="",e.style.removeProperty("--vvh"),e.style.removeProperty("--vvt");return}const s=window.visualViewport,o=Math.round(s?s.height:window.innerHeight),i=Math.round(s?s.offsetTop:0);e.style.setProperty("--vvh",o+"px"),e.style.setProperty("--vvt",i+"px"),t.style.top=i+"px",t.style.height=o+"px",t.style.bottom="auto"}function Ns(){BT(),OT(),ly();const e=E("stageWrap"),t=document.body.classList.contains("phone"),n=e.clientWidth,s=e.clientHeight,o=Math.max(1,s-Lp());if(t?s>n*.85:s>n*.95){const a=n/Math.max(1,s);Y=Math.round(Math.max(480,Math.min(860,Ce*a)))}else if(t){const a=n/Math.max(1,o);Y=Math.round(Math.max(480,Math.min(ge,Ce*a)))}else Y=1e3;Y=Mp(Y),Z.style.width=Y+"px",Z.style.height=Ce+"px";const r=Math.min(n/Y,o/Ce);if(gy(r),Z.style.setProperty("--yard-sc",String(r||1)),t&&Z.style.setProperty("--fit",String(pt())),dy(),ie>Bs())ft(ie);else{const a=E("mmView");a.style.left=ie/ge*100+"%",a.style.width=Y/ge*100+"%"}ht(),!t&&P==="house"&&Wr()&&oh(),!t&&P==="house"&&ts(!1),FT(),P==="ranch"&&requestAnimationFrame(_f),P==="gameroom"&&requestAnimationFrame(O2),yi(),t&&P==="ranch"&&NP(),fy(),Ia&&Pe.hint(),wc(),qn()}function dy(){const e=E("stageWrap"),t=document.body.classList.contains("phone")&&P==="house";for(const n of[E("nudgeL"),E("nudgeR")]){if(!t||n.parentElement!==e){n.style.marginTop="",n.style.left="",n.style.right="",n.style.top="";continue}const s=Z.getBoundingClientRect(),o=e.getBoundingClientRect(),i=(s.top+s.bottom)/2-o.top;n.style.top=i+"px",n.style.marginTop=-n.offsetHeight/2+"px",n.style.left="",n.style.right=""}}function fy(){document.body.classList.remove("secrets-chrome"),E("secrets")?.classList.remove("compact")}function ht(e=0){if(!document.body.classList.contains("phone"))return;if(P==="house"){py();return}const t=P==="park"?"parkScroll":P==="ranch"?"ranchScroll":P==="gameroom"?"grScroll":"";if(!t)return;const n=document.getElementById(t);if(!n||n.clientWidth<20){e<8&&requestAnimationFrame(()=>ht(e+1));return}const s=n.querySelector(".savatar.mine")??n.querySelector(".savatar");if(!s){e<8&&requestAnimationFrame(()=>ht(e+1));return}zT(n,[s,...s.querySelectorAll(".nametag")])&&e<8?requestAnimationFrame(()=>ht(e+1)):DT()}function DT(){bc()&&(P==="gameroom"&&B2([...document.querySelectorAll(".neonSignArt")],document.getElementById("grScroll")),P==="ranch"&&!Ze&&(D2(),ih()))}function zT(e,t){const s=e.getBoundingClientRect(),o=Math.min(s.right,window.innerWidth)-12,i=Math.max(s.left,0)+12;let r=0,a=0;for(const c of t){const d=c.getBoundingClientRect();d.width<2||d.height<2||(r=Math.max(r,d.right-o),a=Math.max(a,i-d.left))}if(r<=1&&a<=1)return!1;const l=e.scrollLeft;return r>1&&a>1?e.scrollLeft-=a:r>1?e.scrollLeft+=r:e.scrollLeft-=a,Math.abs(e.scrollLeft-l)>.5}function py(){ts(!1)}function p0(e){let t=0;for(const n of e){const s=ce[n.kind];!s||s.wall||(t=Math.max(t,s.w*Ne(n)))}return t}function HT(){if(P!=="house"||!Pe.isPlay()||Math.min(window.innerWidth,window.innerHeight)>=500)return 0;const e=S.get().rooms,t=S.get().currentRoom;let n=p0(e[t]?.items??[]);if(t==="backyard")for(const o of Object.keys(e))o!=="backyard"&&(n=Math.max(n,p0(e[o].items)));if(n<40)return 0;const s=document.body.classList.contains("phone-portrait")?1:.55;return Math.min(ge,Math.ceil(n/s))}function Mp(e){const t=HT();return t&&e<t?t:e}function WT(){const e=Mp(Y);if(e<=Y+.5)return;Y=e,Z.style.width=Y+"px";const t=E("stageWrap"),n=Math.max(1,t.clientHeight-Lp()),s=Math.min(t.clientWidth/Y,n/Ce);if(gy(s),document.body.classList.contains("phone")&&Z.style.setProperty("--fit",String(s)),ie>Bs())ft(ie);else{const o=E("mmView");o.style.left=ie/ge*100+"%",o.style.width=Y/ge*100+"%"}Wr()&&P==="house"&&!document.body.classList.contains("phone")&&oh()}let _r=null,$r=!1;function VT(){if(P!=="house"||!Pe.isPlay()||Math.min(window.innerWidth,window.innerHeight)>=500)return null;const e=S.get();if(e.currentRoom==="backyard")return null;let t=null,n=_r;if(v&&Re!==ne){const r=we();r&&r.where==="house"&&r.room===e.currentRoom&&(t=vt(e.currentRoom,jt(v.pid,r),r).x,n||(n=jt(v.pid,r)?.item??null))}if(t===null){const r=e.characters.find(a=>a.id===He&&a.room===e.currentRoom)??e.characters.find(a=>a.room===e.currentRoom);if(!r)return null;t=vt(e.currentRoom,st(r),r).x,n||(n=st(r)?.item??null)}if(!n)return null;const s=e.rooms[e.currentRoom].items.find(r=>r.id===n),o=s&&ce[s.kind];if(!s||!o)return null;const i=o.w*Ne(s)/2;return{minX:Math.min(t-100,s.x-i),maxX:Math.max(t+100,s.x+i)}}function ts(e){if(P!=="house"||Lo)return;if(S.get().currentRoom==="backyard"&&!Wr()){qn();return}if($r)return;const t=VT();if(t){const $=t.maxX-t.minX;let m=ie;$+20*2>Y?m=t.minX-20:(t.minX-20<m&&(m=t.minX-20),t.maxX+20>m+Y&&(m=t.maxX+20-Y)),m=Math.max(0,Math.min(Bs(),m)),Math.abs(m-ie)>.5&&ft(m),qn();return}const n=document.querySelector("#layer .char.avatar.mine")??document.querySelector("#layer .char");if(!n)return;const s=pt()||1,o=Z.getBoundingClientRect(),i=8;let r=Math.min(o.right,window.innerWidth)-i,a=Math.max(o.left,0)+i;for(const b of["nudgeL","nudgeR"]){const $=E(b);if(!$||$.classList.contains("off")||$.offsetParent===null)continue;const m=$.getBoundingClientRect();m.width<2||m.height<2||(b==="nudgeL"?a=Math.max(a,m.right+6):r=Math.min(r,m.left-6))}r-a<48&&(r=Math.min(o.right,window.innerWidth)-i,a=Math.max(o.left,0)+i);const l=[n,...n.querySelectorAll(".nametag")];let c=0,d=0,f=1/0,h=-1/0;for(const b of l){const $=b.getBoundingClientRect();$.width<2||$.height<2||(c=Math.max(c,$.right-r),d=Math.max(d,a-$.left),f=Math.min(f,$.left),h=Math.max(h,$.right))}if(document.body.classList.contains("phone-portrait")&&f<1/0){const b=(f+h)/2-(a+r)/2;if(Math.abs(b)>3){ft(ie+b/s),qn();return}}const g=UT(n),y=lE({cam:ie,maxCam:Bs(),kidX:g,overflowL:d,overflowR:c,scale:s,nudgeX:e});Math.abs(y.cam-ie)>.5&&ft(y.cam),e&&Math.abs(y.kidX-g)>.5&&QT(n,y.kidX),qn()}function UT(e){if(e.dataset.pid&&v){const t=e.dataset.pid===v.pid?we():v.presence.get(e.dataset.pid);if(t&&t.where==="house")return t.x}return S.get().characters.find(t=>t.id===e.dataset.cid)?.x??0}function QT(e,t){if(e.dataset.pid&&v&&e.classList.contains("mine")){const o=we();if(!o||o.where!=="house")return;nt({...o,x:t}),kt();return}const n=e.dataset.cid;if(!n)return;const s=S.get().characters.find(o=>o.id===n);s&&S.dispatch({type:"char/move",id:n,room:S.get().currentRoom,x:t,y:s.y})}const NT={living:"Living",bedroom:"Bed",kitchen:"Kitchen",salon:"Salon",nursery:"Nursery",bathroom:"Bath"};function hy(){const e=P==="house",t=document.body.classList.contains("phone-portrait"),n=e&&!Pe.isPlay(),s=e&&Y+1<ge,o=e&&(t?n:n||s);document.body.classList.toggle("show-minimap",o)}const qT='<svg class="tabIco" width="14" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M1.6 6 L8 1.4 L14.4 6 V10.8 H1.6 Z" fill="currentColor" stroke="#5b3d5c" stroke-width="1.4" stroke-linejoin="round"/><rect x="6.6" y="7" width="2.8" height="3.8" rx=".8" fill="#fff6ea" stroke="#5b3d5c" stroke-width="1"/></svg>';function uy(){return document.body.classList.contains("phone")}function FT(){const e=uy()?"c":"f";hy(),e!==af&&(af=e,Ly(S.get()))}function ic(){ui.matches?Ds():Ns()}window.addEventListener("resize",ic);window.addEventListener("resize",()=>requestAnimationFrame(Rp));E("tabs").addEventListener("scroll",Rp,{passive:!0});ui.addEventListener("change",ic);if(typeof ResizeObserver<"u"){let e="";new ResizeObserver(()=>{const t=E("stageWrap"),n=t.clientWidth+"x"+t.clientHeight;n!==e&&(e=n,ic())}).observe(E("stageWrap"))}let h0="",Kc=!1;function u0(){const e=E("stageWrap"),t=document.querySelector(".top"),n=document.querySelector(".tools"),s=a=>a?a.clientWidth+"x"+a.clientHeight:"0",o=window.visualViewport,i=o?Math.round(o.offsetTop)+"x"+Math.round(o.height)+"x"+Math.round(o.width):"",r=document.body.classList.contains("baby-card")?"c":"";return i+" "+s(e)+" "+s(t)+" "+s(n)+r}function Lp(){const e=document.body;if(!e.classList.contains("baby-card")||!e.classList.contains("phone")||e.classList.contains("phone-portrait"))return 0;const t=document.querySelector(".babyCare"),n=t&&!t.hidden?t.getBoundingClientRect().height:0;return Math.ceil(8+(n>8?n:72)+8)}function gy(e){const t=Lp(),n=E("stageWrap").clientHeight;Z.style.left="",t>0?Z.style.top=t+Math.max(0,n-t)/2+"px":Z.style.top="",Z.style.transform=`translate(-50%,-50%) scale(${e})`}function my(){const e=E("modeToggle"),t=document.querySelector(".tools"),n=document.getElementById("modeDock"),s=document.querySelector(".drawerTop"),o=document.getElementById("roomFilter");if(!e||!t||!n||!s||!o)return!1;const i=document.body.classList.contains("phone"),r=i&&!document.body.classList.contains("phone-portrait"),a=!i&&window.matchMedia("(min-width: 900px)").matches,l=r?t:i||a?n:s;n.hidden=!(i&&!r)&&!a,n.classList.toggle("wideDock",a);let c=!1;const d=a?n:s;return o.parentElement!==d&&(a?n.appendChild(o):s.insertBefore(o,s.firstChild),c=!0),(e.parentElement!==l||a&&n.firstChild!==e)&&(r?t.insertBefore(e,t.firstChild):i||a?n.insertBefore(e,n.firstChild):s.insertBefore(e,s.firstChild),c=!0),c}function jT(){if(S.get().currentRoom==="backyard"||!document.body.classList.contains("phone-portrait")||!document.body.classList.contains("mode-play")||P!=="house")return;const e=E("stageWrap"),t=e.clientWidth,n=e.clientHeight;if(t<20||n<20||!(n>t*.85))return;const s=Math.min(ge,Mp(Math.max(280,Math.min(860,Math.round(Ce*t/n)))));if(Math.abs(s-Y)<2)return;Y=s,Z.style.width=Y+"px",Z.style.height=Ce+"px";const o=Math.min(t/Y,n/Ce);if(Z.style.transform=`translate(-50%,-50%) scale(${o})`,Z.style.setProperty("--fit",String(pt())),ie>Bs())ft(ie);else{const i=E("mmView");i.style.left=ie/ge*100+"%",i.style.width=Y/ge*100+"%"}dy(),hy()}function Ds(){if(Kc||!ui.matches)return;const e=my(),t=u0()+(document.body.classList.contains("mode-play")?"p":"d");if(!(!e&&t===h0)){Kc=!0;try{Ns(),jT(),ht(),h0=u0()+(document.body.classList.contains("mode-play")?"p":"d")}finally{Kc=!1}}}if(typeof ResizeObserver<"u"){const e=new ResizeObserver(()=>Ds()),t=document.querySelector(".top");t&&e.observe(t),e.observe(E("stageWrap"));const n=document.querySelector(".tools");n&&e.observe(n)}window.visualViewport&&(window.visualViewport.addEventListener("resize",()=>Ds()),window.visualViewport.addEventListener("scroll",()=>Ds()));Z.addEventListener("scroll",()=>{Z.scrollLeft=0,Z.scrollTop=0});const Fe=(e,t)=>{const n=Z.getBoundingClientRect();return{x:(e-n.left)/n.width*Y+ie,y:(t-n.top)/n.height*Ce}},lf=(e,t)=>{const n=Z.getBoundingClientRect();return e>n.left&&e<n.right&&t>n.top&&t<n.bottom},g0=(e,t)=>{const n=Ba.getBoundingClientRect();return e>n.left-20&&e<n.right+20&&t>n.top-20&&t<n.bottom+20},gi=e=>Is[e.size]??1,xn=new Map;function Ep(){return!v||Re===ne?!0:v.houses.get(me)?.meta.ownerId===v.pid}function Ur(e){const t=ce[e.kind];return!t||!Ul(e.kind)?null:{id:e.id,kind:e.kind,x:e.x,footY:Qs(t,e.y),flip:!!e.flip,scale:Ne(e),w:t.w,h:et(t)}}function vt(e,t,n){if(!t)return n;const s=S.get().rooms[e]?.items.find(r=>r.id===t.item),o=s&&Ur(s);if(!o)return n;const i=X0(o).find(r=>r.n===t.n);return i?{x:i.x,y:i.y}:n}function Mo(e,t,n=!1){const s=S.get(),o=[];for(const i of s.characters){if(i.id===e||i.room!==s.currentRoom)continue;const r=st(i);r&&o.push({item:r.item,n:r.n})}if(!n){const i=Ib(s.baby,s.currentRoom);i&&o.push(i)}if(v&&P==="house"){const i=(a,l)=>{if(a===t||l.where!=="house"||l.houseId!==me||l.room!==s.currentRoom)return;const c=jt(a,l);c&&o.push({item:c.item,n:c.n})};v.presence.forEach((a,l)=>i(l,a));const r=we();r&&v.pid!==t&&i(v.pid,r)}return o}function yy(e,t){t?xn.set(e,t):xn.delete(e)}function ir(e,t,n,s,o,i=!1){i||Yo.delete(e),o&&ss();const a=!v||Re===ne||!!v?.speaksSit;a?xn.delete("c:"+e):yy("c:"+e,o),a?S.dispatch({type:"char/move",id:e,room:t,x:n,y:s,seat:o}):S.dispatch({type:"char/move",id:e,room:t,x:n,y:s})}function xr(e,t,n,s,o){o&&ss();const{seat:i,...r}=e;if(v&&!v.speaksSit){yy("p:"+v.pid,o?{item:o.id,pose:o.pose,n:o.n}:null),nt({...r,x:t,y:n,flip:s});return}v&&xn.delete("p:"+v.pid),nt(o?{...r,x:t,y:n,flip:s,seat:o}:{...r,x:t,y:n,flip:s})}function st(e){return e.seat?e.seat:xn.get("c:"+e.id)??null}function jt(e,t){return t.seat?{item:t.seat.id,pose:t.seat.pose,n:t.seat.n}:xn.get("p:"+e)??null}function fl(e,t){const n=S.get(),s=document.elementsFromPoint(e,t),o=new Set;for(let i=0;i<s.length;i++){const r=s[i];if(!r||!r.closest)continue;const a=r.closest(".item");if(!a)continue;const l=a.dataset.id;if(!l||o.has(l))continue;o.add(l);const c=n.rooms[n.currentRoom].items.find(d=>d.id===l);if(c&&Ul(c.kind))return c}return null}function wy(e,t){const n=S.get(),s=document.elementsFromPoint(e,t),o=new Set;for(let i=0;i<s.length;i++){const r=s[i];if(!r||!r.closest)continue;const a=r.closest(".item");if(!a)continue;const l=a.dataset.id;if(!l||o.has(l))continue;o.add(l);const c=n.rooms[n.currentRoom].items.find(d=>d.id===l);if(c)return c}return null}function ZT(e){const t=[];for(const n of["left","right"]){const s=e.held[n];s&&Tt(s.kind)&&t.push({hand:n,kind:s.kind})}return t}const Yo=new Map;function Sp(e){const t=ce[e.kind];return t?ac(t,Ne(e)).w:Sg(e)}function cf(e,t=0,n=rc(),s=De,o){const i=Z.getBoundingClientRect();if(i.width<20)return!1;const r=i.width/Y,a=i.height/Ce,l=66,c=82,d=232,f=14,h=24,g=8,y={l:i.left+(e-l-ie)*r+t,r:i.left+(e+c-ie)*r+t,t:i.top+(s-d)*a,b:i.top+(s+f)*a},b=i.top+(s-6)*a;if(y.l<i.left+h||y.r>i.right-h)return!0;for(const $ of n)if(y.l<$.right+g&&y.r>$.left-g&&y.t<$.bottom+4&&b>$.top)return!0;if(o){const $=j4(ie,Y,t/r),m=o.r-o.l;if(Math.max(0,Math.min(o.r,$.r)-Math.max(o.l,$.l))<Math.min(m*.5,($.r-$.l)*.8)-.5)return!0}return!1}function rc(){const e=[];for(const t of[E("artFab"),E("nudgeL"),E("nudgeR"),document.querySelector(".babyCare")]){if(!t||t.hidden||t.classList.contains("hidden")||t.classList.contains("off"))continue;const n=getComputedStyle(t);if(n.display==="none"||n.visibility==="hidden")continue;const s=t.getBoundingClientRect();s.width>=2&&s.height>=2&&e.push(s)}return e}function Tp(e,t=rc(),n=De,s){if(!cf(e,0,t,n,s))return 0;const o=Z.getBoundingClientRect(),i=o.width/Y;for(let r=4;r<=o.width+400;r+=4)for(const a of[r,-r]){const l=ie-a/i;if(!(l<-.5||l>Bs()+.5)&&!cf(e,a,t,n,s))return a}return null}function by(e,t){const n=S.get(),s=[];n.baby&&n.baby.room===n.currentRoom&&!n.baby.holder&&s.push({x:n.baby.x,hw:60});for(const o of n.characters)o.id!==e&&o.room===n.currentRoom&&s.push({x:o.x,hw:60});if(v&&P==="house")for(const[o,i]of v.presence.entries())o===t||i.where!=="house"||i.houseId!==me||i.room!==n.currentRoom||s.push({x:i.x,hw:60});return s}const vy=()=>{const e=rc(),t=Z.getBoundingClientRect().width/Y;return(n,s=De,o)=>{const i=o?(()=>{const a=Sp(o);return{l:o.x-a/2,r:o.x+a/2}})():void 0,r=Tp(n,e,s,i);return r===null?1/0:Math.abs(r)/t}};function ky(e,t=De,n){if(P!=="house")return;const s=Tp(e,rc(),t,n);s&&(ss(),Vr(ie-s/(Z.getBoundingClientRect().width/Y)))}function Ap(e,t,n,s){const o=S.get(),i=o.characters.find(a=>a.id===e);if(!i)return;const r=Fl({releaseX:t,releaseY:n,hit:s,items:o.rooms[o.currentRoom].items,occupied:Mo(e),held:ZT(i),seatPiece:a=>Ur(a),standCost:vy(),standers:by(e),itemWidth:Sp});window.__lastPlayDrop=r,r.beside?Yo.set(e,{room:o.currentRoom,x:r.x,y:r.y,at:Date.now()}):Yo.delete(e);for(const a of r.releases)S.dispatch({type:"char/release",id:e,hand:a.hand,x:a.x,y:a.y});if(ir(e,o.currentRoom,r.x,r.y,r.seat,!0),r.beside){const a=r.besideTable?{l:r.besideTable.x-r.besideTable.w/2,r:r.besideTable.x+r.besideTable.w/2}:void 0;ky(r.x,r.y,a)}}function Pp(e,t,n){const s=we();if(!s||!v||s.where!=="house")return;const o=S.get(),i=Fl({releaseX:e,releaseY:t,hit:n,items:o.rooms[o.currentRoom].items,occupied:Mo(void 0,v.pid),held:[],seatPiece:a=>Ur(a),standCost:vy(),standers:by(void 0,v?.pid),itemWidth:Sp});window.__lastPlayDrop=i;const r=i.seat?{id:i.seat.item,pose:i.seat.pose,n:i.seat.n}:null;if(xr(s,i.x,i.y,s.flip,r),i.beside){const a=i.besideTable?{l:i.besideTable.x-i.besideTable.w/2,r:i.besideTable.x+i.besideTable.w/2}:void 0;ky(i.x,i.y,a)}}function m0(e){return ab(e)}const Da=new Set,pl=e=>!(e&&e.look2);function GT(){const e=S.get(),t=new Map;Da.clear();const n=(s,o)=>{const i=t.get(s);t.set(s,i===void 0?o:Math.max(i,o))};for(const s of e.characters){const o=s.room===e.currentRoom?st(s):null;o&&(n(o.item,o.n),pl(s)&&Da.add(o.item))}if(v&&P==="house"){const s=(i,r)=>{const a=r.where==="house"&&r.houseId===me&&r.room===e.currentRoom?jt(i,r):null;a&&(n(a.item,a.n),pl(v?.players.get(i)?.look)&&Da.add(a.item))};v.presence.forEach((i,r)=>s(r,i));const o=we();o&&s(v.pid,o)}return t}function YT(e,t){const n=gi(e),s=Jl(e,Yl(st(e)?.pose))[t];let o=s.x;e.flip&&(o=100-o);const i=vt(e.room,st(e),e);return{x:i.x+(o-50)/100*en*n,y:i.y-zt*n+s.y/160*zt*n}}function _y(e){const t=S.get();let n=null;for(const s of t.characters){if(s.room!==t.currentRoom)continue;const o=gi(s),i=vt(s.room,st(s),s),r=Math.abs(e.x-i.x)<en*o/2+25&&e.y>i.y-zt*o-25&&e.y<i.y+20;for(const a of["left","right"]){if(s.held[a])continue;const l=YT(s,a),c=Math.hypot(e.x-l.x,e.y-l.y);(r||c<75)&&(!n||c<n.d)&&(n={c:s,hand:a,d:c})}}return n}const $y=["none","radial-gradient(circle, rgba(255,255,255,.55) 7px, transparent 8px)","repeating-linear-gradient(90deg, rgba(255,255,255,.4) 0 26px, transparent 26px 52px)","linear-gradient(45deg, rgba(255,255,255,.35) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.35) 75%), linear-gradient(45deg, rgba(255,255,255,.35) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.35) 75%)"],xy="repeating-linear-gradient(90deg, rgba(90,61,92,.08) 0 3px, transparent 3px 125px), linear-gradient(rgba(0,0,0,.06), transparent 50%)",df=e=>`url('${e.replace(/'/g,"%27")}')`;function My(e){const t=e.rooms[e.currentRoom],n=E("wall"),s=E("floor"),o=t.wallTile?su[t.wallTile]:void 0;n.style.backgroundColor=t.wallpaper,o?(n.style.backgroundImage=df(o.url),n.style.backgroundSize="220px auto",n.style.backgroundPosition="0 0"):(n.style.backgroundImage=$y[t.pattern]??"none",n.style.backgroundSize=t.pattern===1?"44px 44px":t.pattern===3?"60px 60px":"auto",n.style.backgroundPosition=t.pattern===3?"0 0, 30px 30px":"0 0");const i=t.floorTile?su[t.floorTile]:void 0;s.style.backgroundColor=t.floor,s.style.backgroundImage=i?`${df(i.url)}, linear-gradient(rgba(0,0,0,.06), transparent 50%)`:xy,s.style.backgroundSize=i?"180px auto, auto":"auto",E("mmWall").style.background=t.wallpaper,E("mmFloor").style.background=t.floor,_o(E("sceneArt"),P==="house"?TE(e.currentRoom,t):null,Z),By(e)}function hl(e){const n=e.rooms[e.currentRoom].items.filter(o=>ce[o.kind]).map(o=>{const i=ce[o.kind];return`<i style="left:${o.x/ge*100}%;top:${(Qs(i,o.y)-et(i)*Ne(o)/2)/Ce*100}%"></i>`}).join(""),s=e.characters.filter(o=>o.room===e.currentRoom).map(o=>{const i=vt(e.currentRoom,st(o),o);return`<b style="left:${i.x/ge*100}%;top:${(i.y-90)/Ce*100}%;background:${o.shirt}"></b>`}).join("");E("mmDots").innerHTML=n+s}function Ly(e){const t=uy();af=t?"c":"f",document.body.classList.toggle("tabs-compact",t),E("tabs").innerHTML=vp.map(n=>{const s=t?NT[n.id]??n.name:n.name;return`<button class="tab ${e.currentRoom===n.id?"on":""}" data-room="${n.id}" style="--c:${n.color}" aria-label="${n.name}">${t?qT:""}${s}</button>`}).join(""),requestAnimationFrame(()=>{KT(),Rp()})}function Rp(){const e=document.getElementById("tabs");if(!e)return;const t=e.scrollWidth-e.clientWidth;e.classList.toggle("fadeL",t>2&&e.scrollLeft>2),e.classList.toggle("fadeR",t>2&&e.scrollLeft<t-2)}function KT(){const e=document.getElementById("tabs"),t=e?.querySelector(".tab.on");if(!e||!t||e.scrollWidth<=e.clientWidth+2)return;const n=t.offsetLeft-e.offsetLeft,s=n+t.offsetWidth;n<e.scrollLeft+24?e.scrollLeft=Math.max(0,n-24):s>e.scrollLeft+e.clientWidth-24&&(e.scrollLeft=s-e.clientWidth+24)}function qs(e,t,n,s,o){ec(e,(t-s/2)/ge*100+"%",(n-o)/Ce*100+"%"),e.style.width=s/ge*100+"%",e.style.height=o/Ce*100+"%"}const XT=10;function JT(e){const n=[e,...e.querySelectorAll("svg, img, canvas, .inner")].map(a=>a.getBoundingClientRect()).filter(a=>a.width>2&&a.height>2);if(!n.length)return e.getBoundingClientRect();const s=Math.min(...n.map(a=>a.left)),o=Math.max(...n.map(a=>a.right)),i=Math.min(...n.map(a=>a.top)),r=Math.max(...n.map(a=>a.bottom));return{left:s,right:o,top:i,bottom:r}}let ma=0,ff=!1,ya=null;function eA(){return[...document.querySelectorAll("#layer .char.pose-sit, #layer .char.pose-lie, #layer .avatar.pose-sit, #layer .avatar.pose-lie")].map(e=>{const t=e.getBoundingClientRect();return`${t.left.toFixed(1)},${t.right.toFixed(1)}`}).join("|")}function tA(){const e=[...document.querySelectorAll("#layer .char img, #layer .avatar img")].filter(t=>!t.complete);return e.length?Promise.all(e.map(t=>new Promise(n=>{t.addEventListener("load",()=>n(),{once:!0}),t.addEventListener("error",()=>n(),{once:!0})}))).then(()=>{}):Promise.resolve()}function Ey(e){e.querySelectorAll("img").forEach(t=>{t.complete||t.addEventListener("load",()=>Qr(),{once:!0})})}function Qr(){const e=++ma,t=()=>{if(e!==ma)return;let s="",o=0,i=0;const r=()=>{if(e!==ma)return;Sy();const a=eA();o++,a===s?i++:(i=0,s=a),!(i>=2)&&(o>40||requestAnimationFrame(r))};requestAnimationFrame(r)};(document.fonts?.ready??Promise.resolve()).then(()=>tA()).then(()=>{e===ma&&requestAnimationFrame(()=>requestAnimationFrame(t))})}function nA(){if(ya)return;const e=()=>{ff||Qr()};document.fonts?.ready?.then(e),window.addEventListener("resize",e),window.addEventListener("load",e),ya=new ResizeObserver(()=>e());try{ya.observe(Z),J&&ya.observe(J)}catch{}}function Sy(){ff=!0;try{sA()}finally{ff=!1}}function sA(){const e=S.get(),t=e.currentRoom;for(const n of e.characters){if(n.room!==t)continue;const s=St.get(n.id),o=st(n),i=o?.pose??null;if(!s||!i)continue;const r=gi(n);ul(s,vt(t,o,n),en*r,zt*r)}if(v&&Re!==ne&&P==="house"){const n=[...v.presence.entries()],s=we();s&&n.push([v.pid,s]);for(const[o,i]of n){if(i.where!=="house"||i.houseId!==me||i.room!==t)continue;const r=hs.get(o),a=jt(o,i),l=a?.pose??null,c=v.players.get(o);if(!r||!l||!c)continue;const d=Is[c.look.size]??1;ul(r,vt(t,a,i),en*d,zt*d)}}}function ul(e,t,n,s){const o=Z.getBoundingClientRect();if(o.width<20)return;const i=pt()||1,r=XT,a=o.left+(0-ie)*i,l=o.left+(ge-ie)*i,c=o.top,d=o.bottom;let f=t.x,h=t.y;for(let g=0;g<3;g++){const y=JT(e);let b=0,$=0;if(y.left<a+r&&(b+=a+r-y.left),y.right>l-r&&(b-=y.right-(l-r)),y.top<c+r&&($+=c+r-y.top),y.bottom>d-r&&($-=y.bottom-(d-r)),!b&&!$)return;f+=b/i,h+=$/i,qs(e,f,h,n,s)}}function ac(e,t){let n=e.w*t,s=et(e)*t;if((e.kind==="kennel"||e.kind==="cat-tower")&&document.body.classList.contains("phone")){const o=Math.max(.2,pt()||1),i=44*ge/(Math.max(1,Y)*o),r=44/o;n<i&&(n=i),s<r&&(s=r)}return{w:n,h:s}}function oA(e,t,n){const s=j1(t),o=t+":"+n+":"+(s?1:0);e.dataset.sig!==o&&(e.dataset.sig=o,e.innerHTML=`<div class="inner">${ll(n,s)}</div>`,s||iA(t))}const Xc=new Set;let Jc=0;const ed=new Set;function iA(e){!v||Re===ne||Xc.has(e)||FS(e)||(Xc.add(e),ed.add(e),Jc||(Jc=window.setTimeout(()=>{Jc=0;const t=[...ed];ed.clear(),v&&me&&v.getArt(me,t),t.forEach(n=>setTimeout(()=>Xc.delete(n),8e3))},60)))}function Ty(e){const t=new Set;for(const n of Object.values(e.rooms))for(const s of n?.items??[])s.art&&t.add(s.art);return t}const rA=[...["Heart","Star","Flower","Kitty","Rainbow","Sparkle"].map((e,t)=>({name:e,svg:Ho[t]})),...["dog","bunny","fish","flowers","balloon","cake"].filter(e=>ce[e]).map(e=>({name:ce[e].name,svg:`<svg viewBox="${ce[e].vb??"0 0 100 100"}" xmlns="http://www.w3.org/2000/svg">${ce[e].svg}</svg>`}))];function Ay(){if(P!=="house"){X("The Art Studio is at home. Pop inside to paint!");return}if(!gt()){X("Paint at home, or in a friend's open house!");return}JS({stamps:rA,sfx:B,onSave:(e,t)=>cA(e,t)})}const y0=new Set;function aA(e){const t=E("artGrip"),n=je?e.rooms[e.currentRoom].items.find(l=>l.id===je):void 0,s=n&&J.querySelector(`.item[data-id="${n.id}"]`);if(Pe.isPlay()||!n||n.kind!=="picture"||!n.art||!s||!gt()){t.classList.add("hidden");return}const o=s.getBoundingClientRect(),i=Math.min(o.width,o.height)>=120?14:0,r=Fe(o.right-i,o.bottom-i),a=Z.getBoundingClientRect().width/Math.max(1,Y)||1;t.style.left=r.x/ge*100+"%",t.style.top=r.y/Ce*100+"%",t.style.width=t.style.height=64/a+"px",(t.classList.contains("hidden")||t.dataset.for!==n.id)&&(t.dataset.for=n.id,y0.has(n.id)||(y0.add(n.id),t.classList.remove("pulse"),t.offsetWidth,t.classList.add("pulse"))),t.classList.remove("hidden")}E("artGrip").addEventListener("pointerdown",e=>{if(e.preventDefault(),e.stopPropagation(),!gt()||!je)return;const t=S.get().currentRoom,n=je,s=S.get().rooms[t].items.find($=>$.id===n),o=J.querySelector(`.item[data-id="${n}"]`);if(!s||!o)return;const i=o.getBoundingClientRect(),r=i.left+i.width/2,a=i.top+i.height/2,l=i.width/2,c=i.height/2,d=Math.max(1,Math.hypot(l,c)),f=l/d,h=c/d,g=($,m)=>($-r)*f+(m-a)*h,y=Math.max(20,g(e.clientX,e.clientY)),b=Xn(s.size);E("artGrip").classList.remove("pulse"),E("artGrip").classList.add("active"),oe.classList.add("hidden"),An(e,{edgeScroll:!1,onMove($){const m=b*Math.max(0,g($.clientX,$.clientY))/y;let u=Fn[0];for(const k of Fn)Math.abs(k-m)<Math.abs(u-m)&&(u=k);const w=S.get().rooms[t].items.find(k=>k.id===n);w&&Xn(w.size)!==u&&(S.dispatch({type:"item/size",room:t,id:n,size:u}),B.click())},onUp(){E("artGrip").classList.remove("active"),Cy(t,n),Bt(S.get())}})});E("artFab").addEventListener("click",()=>{B.click(),Ay()});function Py(){E("artFab").classList.toggle("hidden",P!=="house"||!gt())}const za=new Map;function Ry(e){const t=Z.getBoundingClientRect(),n=E("nudgeL").getBoundingClientRect(),s=E("nudgeR").getBoundingClientRect(),o=(c,d)=>c.width>0&&!d.classList.contains("off")&&getComputedStyle(d).visibility!=="hidden"&&getComputedStyle(d).display!=="none"&&+getComputedStyle(d).opacity>.05,i=o(n,E("nudgeL"))?n.right+10:t.left+6,r=o(s,E("nudgeR"))?s.left-10:t.right-6;let a=Fe(i,0).x+e,l=Fe(r,0).x-e;if(a=Math.max(e,a),l=Math.min(ge-e,l),l<a){const c=(a+l)/2;a=l=Math.max(e,Math.min(ge-e,c))}return{lo:a,hi:l}}function lA(){const e=ce.picture,t=e.w/2,n=et(e),s=Math.min(Hr,200+n/2),o=s-n;let{lo:i,hi:r}=Ry(t);const a=[];for(const f of document.querySelectorAll("#layer > :not(.char), #scenery > *")){const h=f.getBoundingClientRect();if(!h.width)continue;const g=Fe(h.left,h.top),y=Fe(h.right,h.bottom),b=f.classList.contains("yardDoor")?50:1;a.push({l:g.x,r:y.x,t:g.y,b:y.y,k:b})}const l=ie+Y/2;i=Math.min(Math.max(i,l-Y*.3),r),r=Math.max(Math.min(r,l+Y*.3),i);let c=Math.max(i,Math.min(r,l)),d=1/0;for(let f=i;f<=r+.1;f+=Math.max(4,(r-i)/60)){let h=0;for(const y of a)h+=y.k*Math.max(0,Math.min(f+t+12,y.r)-Math.max(f-t-12,y.l))*Math.max(0,Math.min(s+12,y.b)-Math.max(o-12,y.t));const g=h*10+Math.abs(f-l);g<d&&(d=g,c=f)}return c}function Cy(e,t){const n=S.get().rooms[e].items.find(h=>h.id===t);if(!n||n.kind!=="picture"||!n.art)return;const s=ce.picture,o=Ne(n),i=s.w*o/2,r=et(s)*o,a=Z.getBoundingClientRect(),l=Fe(a.left,0).x,c=Fe(a.right,0).x;let d=n.x,f=Math.min(Hr,Math.max(r+16,n.y));if(d+i>l&&d-i<c){const{lo:h,hi:g}=Ry(i);d=Math.max(h,Math.min(g,d));const y=J.querySelector(".yardDoor"),b=y?.getBoundingClientRect();if(b&&b.width){const $=Fe(b.left,b.top),m=Fe(b.right,b.bottom);if(d+i>$.x-8&&d-i<m.x+8&&f>$.y&&f-r<m.y){const u=$.x-8-i,w=m.x+8+i,k=x=>x>=h-.5&&x<=g+.5,L=[u,w].filter(k).sort((x,_)=>Math.abs(x-d)-Math.abs(_-d));L.length&&(d=L[0])}}}(Math.abs(d-n.x)>.5||Math.abs(f-n.y)>.5)&&S.dispatch({type:"item/move",room:e,id:t,x:d,y:f})}function cA(e,t){const n="a"+Date.now().toString(36)+Math.random().toString(36).slice(2,8),s=S.get(),o=s.currentRoom;q1(n,e);const i=lA();if(v&&Re!==ne&&me){za.set(n,{houseId:me,room:o,frame:t,x:i}),v.saveArt(me,n,e);return}qS(n,e,Ty(s)),Iy(o,n,t,i)}function Iy(e,t,n,s){const o=ce.picture,i={id:cl("picture"),kind:"picture",x:s,y:Math.min(Hr,200+et(o)/2),flip:!1,z:0,scale:1,art:t,...n?{frame:n}:{}};S.dispatch({type:"item/add",room:e,item:i}),je=i.id,Bt(S.get());const r=J.querySelector(`.item[data-id="${i.id}"]`);Xe(r),mi(r),B.sparkle()}function Bt(e){const t=e.rooms[e.currentRoom],n=new Set;for(const s of t.items){const o=ce[s.kind];if(!o)continue;n.add(s.id);let i=J.querySelector(`.item[data-id="${s.id}"]`);i||(i=document.createElement("div"),i.className="item",i.dataset.id=s.id,i.innerHTML=`<div class="inner">${Ft(o,!0)}</div>`,J.appendChild(i),i.addEventListener("pointerdown",l=>MA(i,l))),i.dataset.kind=s.kind,s.art&&oA(i,s.art,s.frame??0),i.classList.toggle("is-light",AS(s.kind,!!o.light)),i.classList.toggle("is-twinkle",s.kind==="pack:wc-holiday-tree"||s.kind==="pack:wc-twinkle-string");const r=ac(o,Ne(s));qs(i,s.x,Qs(o,s.y),r.w,r.h);const a=1e3+s.z;if(i.style.zIndex=String(a),i.style.setProperty("--iz",String(a)),s.art){const l=J.querySelector(".yardDoor");l&&pf(i.getBoundingClientRect(),l.getBoundingClientRect())&&(i.style.zIndex=String(Math.max(a,(parseInt(l.style.zIndex||"2",10)||2)+1)))}i.classList.toggle("flipped",s.flip),i.classList.toggle("sel",je===s.id)}J.querySelectorAll(".item").forEach(s=>{n.has(s.dataset.id)||s.remove()}),By(e),hA(),lc(),Hy(e),hl(e),Py(),Ms()}function lc(){const e=S.get(),t=GT(),n=new Set;t.forEach((i,r)=>{const a=e.rooms[e.currentRoom]?.items.find(y=>y.id===r),l=a&&ce[a.kind],c=a&&m0(a.kind);if(!a||!l||!c||c==="k-picnic"&&Da.has(r))return;n.add(r);let d=J.querySelector(`.seatFront[data-id="${r}"]`);d||(d=document.createElement("div"),d.className="seatFront",d.dataset.id=r,J.appendChild(d));const f=J.querySelector(`.item[data-id="${r}"] .inner`),h=d.querySelector(".inner");(!h||f&&h.innerHTML!==f.innerHTML)&&(d.innerHTML=`<div class="inner">${f?f.innerHTML:Ft(l,!0)}</div>`),d.className="seatFront "+c+(a.flip?" flipped":"");const g=ac(l,Ne(a));qs(d,a.x,Qs(l,a.y),g.w,g.h),d.style.zIndex=String(1e3+a.z+3)}),J.querySelectorAll(".seatFront").forEach(i=>{n.has(i.dataset.id||"")||i.remove()});const s=e.rooms[e.currentRoom],o=i=>!!i&&!!s&&s.items.some(r=>r.id===i&&m0(r.kind)==="k-picnic");for(const i of e.characters){const r=J.querySelector(`.char[data-cid="${i.id}"]`);r&&r.classList.toggle("classic-picnic",i.room===e.currentRoom&&pl(i)&&o(st(i)?.item))}v&&P==="house"&&v.presence.forEach((i,r)=>{const a=J.querySelector(`.char.avatar[data-pid="${r}"]`);a&&a.classList.toggle("classic-picnic",pl(v?.players.get(r)?.look)&&o(jt(r,i)?.item))})}let Lo=!1,w0=0;function Cp(e){performance.now()-w0<80||(w0=performance.now(),iR(e))}function dA(e,t){const n=Z.querySelector(".yardDoor");if(!n)return null;const s=o=>{if(!o)return!1;const i=o.getBoundingClientRect();return i.width>2&&i.height>2&&e>=i.left&&e<=i.right&&t>=i.top&&t<=i.bottom};return s(n.querySelector(".yardHintLabel"))||s(n.querySelector(".doorArt"))||s(n)?n:null}function fA(e){e.addEventListener("pointerdown",t=>{if(t.button!==0)return;t.stopPropagation();const n=e.dataset.yardGo==="backyard"?"backyard":"living",s=t.clientX,o=t.clientY,i=t.pointerId;Lo=!0;const r=a=>{a.pointerId===i&&(window.removeEventListener("pointerup",r,!0),window.removeEventListener("pointercancel",r,!0),Lo=!1,a.type!=="pointercancel"&&(Math.hypot(a.clientX-s,a.clientY-o)>14||(a.preventDefault(),a.stopPropagation(),Cp(n))))};window.addEventListener("pointerup",r,!0),window.addEventListener("pointercancel",r,!0)})}Z.addEventListener("pointerdown",e=>{if(e.button!==0)return;const t=dA(e.clientX,e.clientY);if(!t||e.target instanceof Node&&t.contains(e.target)||e.target instanceof Element&&e.target.closest("#artGrip, #toolbar")||e.target instanceof Element&&e.target.closest('.item[data-kind="picture"][data-sig]'))return;e.stopPropagation(),e.preventDefault();const n=t.dataset.yardGo==="backyard"?"backyard":"living",s=e.clientX,o=e.clientY,i=e.pointerId;Lo=!0;const r=a=>{a.pointerId===i&&(window.removeEventListener("pointerup",r,!0),window.removeEventListener("pointercancel",r,!0),Lo=!1,a.type!=="pointercancel"&&(Math.hypot(a.clientX-s,a.clientY-o)>14||(a.preventDefault(),a.stopPropagation(),Cp(n))))};window.addEventListener("pointerup",r,!0),window.addEventListener("pointercancel",r,!0)},!0);function pf(e,t){return e.width>2&&t.width>2&&e.left<t.right-1&&e.right>t.left+1&&e.top<t.bottom-1&&e.bottom>t.top+1}function td(e){const t=e.getBoundingClientRect();let n=0;J.querySelectorAll(".item").forEach(s=>{if(s.classList.contains("is-light"))return;const o=ce[s.dataset.kind||""];if(!o||o.wall||!pf(s.getBoundingClientRect(),t))return;const i=parseInt(s.style.zIndex||"0",10)||0;i>n&&(n=i)}),e.style.zIndex=n?String(n+2):"2",J.querySelectorAll(".item[data-sig]").forEach(s=>{pf(s.getBoundingClientRect(),t)&&(s.style.zIndex=String(Math.max(parseInt(s.style.zIndex||"0",10)||0,parseInt(e.style.zIndex,10)+1)))})}function By(e){const t=e.rooms[e.currentRoom];SE(E("scenery"),e.currentRoom,t.items),E("scenery").querySelectorAll(".yardDoor").forEach(o=>o.remove());const n=e.currentRoom==="living"?"backyard":e.currentRoom==="backyard"?"living":"",s=J.querySelector(".yardDoor");if(!n)J.querySelectorAll(".yardDoor").forEach(o=>o.remove());else if(!s||s.dataset.yardGo!==n){J.querySelectorAll(".yardDoor").forEach(i=>i.remove()),J.insertAdjacentHTML("beforeend",WM(n==="backyard"?"living":"yard"));const o=J.querySelector(".yardDoor");o&&fA(o)}Z.classList.toggle("room-yard",e.currentRoom==="backyard"),_l(),Lo||qn()}const St=new Map;function pA(e){const t=gi(e),n=en*t,s=zt*t,o=Jl(e,Yl(st(e)?.pose)),i=e.look2?.85:1;return["left","right"].map(r=>{const a=e.held[r],l=a&&ce[a.kind];if(!a||!l)return"";const c=Ne(a),d=Math.min(.7,120*t/Math.max(l.w,et(l))/c)*i,f=l.w*c*d,h=et(l)*c*d,g=o[r].x/100*n,y=o[r].y/160*s,b=Jo(a.kind)&&e.size!=="little"?.7:.62;return`<div class="held ${a.flip?"flipped":""}" data-hand="${r}" style="left:${(g-f/2)/n*100}%;top:${(y-h*b)/s*100}%;width:${f/n*100}%;height:${h/s*100}%"><div class="inner">${Ft(l)}</div></div>`}).join("")}function hA(){let e=J.querySelector("#skyPuddles");e||(e=document.createElement("div"),e.id="skyPuddles",e.className="skyPuddles"),J.appendChild(e);const t=[...J.querySelectorAll(".item.is-light")];for(;e.children.length>t.length;)e.lastElementChild.remove();for(;e.children.length<t.length;)e.appendChild(document.createElement("i"));t.forEach((n,s)=>{const o=e.children[s],i=parseFloat(n.style.left),r=parseFloat(n.style.top),a=parseFloat(n.style.width),l=parseFloat(n.style.height),c=n.dataset.kind==="window"||n.dataset.kind==="tv";o.style.left=i-.6*a+"%",o.style.top=r-(c?.38:.5)*l+"%",o.style.width=2.2*a+"%",o.style.height=2*l+"%",o.style.zIndex=String(parseInt(n.style.zIndex||"1000",10))})}let cc=()=>{};function rr(e){const t=e.baby;return t&&t.spot==="arms"&&t.holder?t.holder:""}const us=new Map;function Oy(e){for(const[t,n]of us)t.indexOf(e+":")===0&&(n.remove(),us.delete(t))}function Dy(e,t){const n=e+":"+t,s=us.get(n);s&&(s.remove(),us.delete(n))}function zy(e,t,n,s,o){const i=e+":"+t;for(const[a,l]of us)a.indexOf(e+":")===0&&a!==i&&(l.remove(),us.delete(a));let r=us.get(i);if((!r||!r.isConnected)&&(r=document.createElement("div"),r.className="cradle-front",r.dataset.for=t,r.innerHTML='<div class="inner"></div>',J.appendChild(r),us.set(i,r)),r.dataset.arm!==s){const a=r.querySelector(".inner");a&&(a.innerHTML=s),r.dataset.arm=s}r.style.left=n.style.left,r.style.top=n.style.top,r.style.width=n.style.width,r.style.height=n.style.height,r.style.zIndex=String(5e3+Math.round(o)+4),r.classList.toggle("flipped",n.classList.contains("flipped")),r.classList.toggle("pose-sit",n.classList.contains("pose-sit")),r.classList.toggle("pose-lie",n.classList.contains("pose-lie")),r.classList.toggle("pose-lie-r",n.classList.contains("pose-lie-r"))}function fn(e){const t=e.characters.filter(n=>n.room===e.currentRoom);for(const[n,s]of St)t.some(o=>o.id===n)||(s.remove(),St.delete(n));for(const n of t){let s=St.get(n.id);s||(s=document.createElement("div"),s.className="char",s.dataset.cid=n.id,s.innerHTML='<div class="inner"></div><div class="hands"></div>',J.appendChild(s),St.set(n.id,s),TA(s));const o=st(n),i=o?.pose??null,r=rr(e)===n.id,a=Rw(n)+(i||"")+(r?"h":"");s.dataset.look!==a&&(s.querySelector(".inner").innerHTML=At(n,i,r),s.dataset.look=a),s.classList.toggle("holding",r);const l=pA(n);s.dataset.held!==l&&(s.querySelector(".hands").innerHTML=l,s.dataset.held=l);const c=gi(n),d=vt(e.currentRoom,o,n);if(s.classList.toggle("flipped",n.flip),s.classList.toggle("pose-sit",i==="sit"),s.classList.toggle("pose-lie",i==="lie"),s.classList.toggle("pose-lie-r",i==="lie"&&!!e.rooms[e.currentRoom].items.find(h=>h.id===o?.item)?.flip),qs(s,d.x,d.y,en*c,zt*c),i&&(ul(s,d,en*c,zt*c),Ey(s)),s.style.zIndex=String(o?1e3+(e.rooms[e.currentRoom].items.find(h=>h.id===o.item)?.z??0)+1+o.n:5e3+Math.round(n.y)),s.classList.toggle("active",n.id===He),Or(s,n,n.id===He),s.classList.toggle("pose-swing",Nt?.id===n.id),r){const h=r1(n,i);h?zy("doll",n.id,s,h,d.y):Dy("doll",n.id)}const f=Jl(n);s.style.setProperty("--hx-l",f.left.x+"%"),s.style.setProperty("--hx-r",f.right.x+"%")}t.some(n=>st(n)?.pose)&&Qr(),(rr(e)===""||!t.some(n=>n.id===rr(e)))&&Oy("doll"),Ms(),hl(e),cc(),qr(),Nr()}function yn(){const e=Z.getBoundingClientRect(),t=e.width/Math.max(1,Y),n=6,o=document.body.classList.contains("phone")?1/Math.max(.2,t):1,i=oe.offsetWidth,r=oe.offsetHeight,a=parseFloat(oe.style.left)/100*ge,l=parseFloat(oe.style.top)/100*Ce,c=oe.classList.contains("below"),d=a,f=c?l+r/2:l-r/2,h=o*i/2,g=o*r/2,y=k=>e.left+(n+k-ie)*t,b=k=>e.top+(n+k)*t,$=y(d-h),m=y(d+h),u=b(f-g),w=b(f+g);return{left:$,right:m,top:u,bottom:w,width:m-$,height:w-u}}function uA(){const e=Z.getBoundingClientRect(),t=4;let n=Math.max(e.left,0)+t,s=Math.min(e.right,window.innerWidth)-t,o=Math.max(e.top,0)+t,i=Math.min(e.bottom,window.innerHeight)-t;for(const r of["nudgeL","nudgeR"]){const a=E(r);if(!a||a.classList.contains("off")||a.offsetParent===null)continue;const l=a.getBoundingClientRect();l.width<2||l.height<2||(r==="nudgeL"?n=Math.max(n,l.right+4):s=Math.min(s,l.left-4))}return s-n<48&&(n=Math.max(e.left,0)+t,s=Math.min(e.right,window.innerWidth)-t),{left:n,right:s,top:o,bottom:i}}function Cn(e,t){oe.style.left=e/ge*100+"%",oe.style.top=t/Ce*100+"%"}function Hy(e){aA(e);const t=je&&e.rooms[e.currentRoom].items.find(b=>b.id===je);if(Pe.isPlay()||!t||!ce[t.kind]){oe.classList.add("hidden"),oe.classList.remove("below"),oe.style.maxWidth="",E("artFab").classList.remove("tucked");return}E("artFab").classList.add("tucked");const n=ce[t.kind],s=Qs(n,t.y),o=s-et(n)*Ne(t),i=t.kind==="picture"&&t.art?12+64/(Z.getBoundingClientRect().width/Math.max(1,Y)||1):12;oe.classList.remove("hidden"),oe.style.maxWidth="",oe.classList.remove("below"),Cn(t.x,o-i);const r=uA();yn().top<r.top&&(oe.classList.add("below"),Cn(t.x,s+i));let a=yn();const l=r.right-r.left;if(a.width>l-2&&l>60){const b=oe.offsetWidth*((l-8)/Math.max(1,a.width));oe.style.maxWidth=Math.max(76,b)+"px",!oe.classList.contains("below")&&yn().top<r.top&&(oe.classList.add("below"),Cn(t.x,s+i)),a=yn()}let c=0,d=0;if(a.left<r.left&&(c=r.left-a.left),a.right+c>r.right&&(c=r.right-a.right),a.width>r.right-r.left&&(c=(r.left+r.right)/2-(a.left+a.right)/2),a.top<r.top&&(d=r.top-a.top),a.bottom+d>r.bottom&&(d=r.bottom-a.bottom),Math.abs(c)>=.5||Math.abs(d)>=.5){const b=Z.getBoundingClientRect().width/Math.max(1,Y)||1,$=parseFloat(oe.style.left)/100*ge+c/b,m=parseFloat(oe.style.top)/100*Ce+d/b;Cn($,m)}if(t.kind==="picture"&&t.art){const b=J.querySelector(`.item[data-id="${t.id}"]`),$=E("artGrip"),m=(_,C)=>Math.max(0,Math.min(_.right,C.right)-Math.max(_.left,C.left))*Math.max(0,Math.min(_.bottom,C.bottom)-Math.max(_.top,C.top)),u=()=>$.classList.contains("hidden")?0:m($.getBoundingClientRect(),oe.getBoundingClientRect()),w=()=>b?m(b.getBoundingClientRect(),oe.getBoundingClientRect())+8*u():0,k=w();if(k>0){const _={l:oe.style.left,t:oe.style.top,below:oe.classList.contains("below")};oe.classList.toggle("below",!_.below),Cn(t.x,_.below?o-i:s+i);const C=yn(),N=Z.getBoundingClientRect().width/Math.max(1,Y)||1;let V=0,F=0;C.left<r.left&&(V=r.left-C.left),C.right+V>r.right&&(V=r.right-C.right),C.top<r.top&&(F=r.top-C.top),C.bottom+F>r.bottom&&(F=r.bottom-C.bottom),(V||F)&&Cn(parseFloat(oe.style.left)/100*ge+V/N,parseFloat(oe.style.top)/100*Ce+F/N),w()>=k&&(oe.style.left=_.l,oe.style.top=_.t,oe.classList.toggle("below",_.below))}if(u()>0){const _=$.getBoundingClientRect(),C=yn(),N=Z.getBoundingClientRect().width/Math.max(1,Y)||1,V=_.left-6-C.right,F=_.right+6-C.left,re=C.left+V>=r.left,be=C.right+F<=r.right,ve=re&&(!be||-V<=F)?V:be?F:0;ve&&Cn(parseFloat(oe.style.left)/100*ge+ve/N,parseFloat(oe.style.top)/100*Ce)}const L=()=>[...J.querySelectorAll(".char")].map(_=>{const C=_.getBoundingClientRect();return new DOMRect(C.left,C.top,C.width,C.height*.42)}),x=()=>{const _=yn(),C=new DOMRect(_.left,_.top,_.width,_.height);return L().reduce((N,V)=>N+m(V,C),0)};if(x()>0){const _=Z.getBoundingClientRect().width/Math.max(1,Y)||1,C=()=>{const z=yn();return new DOMRect(z.left,z.top,z.width,z.height)},N=()=>$.classList.contains("hidden")?0:m($.getBoundingClientRect(),C()),V=()=>b?m(b.getBoundingClientRect(),C()):0,F=()=>(N()>0?1e9:0)+x()*20+V(),re=()=>({l:oe.style.left,t:oe.style.top,below:oe.classList.contains("below")}),be=z=>{oe.style.left=z.l,oe.style.top=z.t,oe.classList.toggle("below",z.below)},ve=()=>{const z=yn();let U=0,q=0;z.left<r.left&&(U=r.left-z.left),z.right+U>r.right&&(U=r.right-z.right),z.top<r.top&&(q=r.top-z.top),z.bottom+q>r.bottom&&(q=r.bottom-z.bottom),(U||q)&&Cn(parseFloat(oe.style.left)/100*ge+U/_,parseFloat(oe.style.top)/100*Ce+q/_)};let j=re(),O=F();const R=(z,U)=>{oe.classList.toggle("below",z),Cn(t.x+U/_,z?s+i:o-i),ve();const q=F();q<O-.5&&(O=q,j=re())},G=yn();for(const z of[!j.below,j.below]){R(z,0);const U=Z.getBoundingClientRect().left+(6+t.x-ie)*_,q=G.width/2;for(const se of L())R(z,se.left-8-q-U),R(z,se.right+8+q-U)}be(j)}}const f=Xn(t.size),h=Fn.indexOf(f),g=oe.querySelector('[data-a="smaller"]'),y=oe.querySelector('[data-a="bigger"]');g&&(g.disabled=h<=0),y&&(y.disabled=h>=Fn.length-1)}function Wy(e){const t=E("soundIco");t&&(t.innerHTML=e.soundOn?Yt.soundOn:Yt.soundOff),E("btnSound").setAttribute("aria-label",e.soundOn?"Sound on":"Sound off"),$6(e.soundOn)}function Eo(){const e=S.get();J.innerHTML="",St.clear(),Ly(e),My(e),Bt(e),fn(e),Wy(e);const t=e.characters.find(o=>o.room===e.currentRoom),n=v&&we(),s=n&&n.where==="house"?n.x:t?.x;oc(),ft(ri[e.currentRoom]??ai(s!==void 0?C2(e,s,s-Y/2):ci)),ri[e.currentRoom]!==void 0&&Wr()&&P==="house"&&!document.body.classList.contains("phone")&&oh(),kt(),En(),document.body.classList.contains("phone")&&P==="house"&&requestAnimationFrame(()=>py())}const b0=200,gA=2,gl=[];let hf=0,Ha=!1,nd=0;const Un=new Map,mA=60;function yA(e,t){for(Un.delete(e),Un.set(e,t);Un.size>mA;)Un.delete(Un.keys().next().value)}function wA(e){const t=Un.get(e);return t&&(Un.delete(e),Un.set(e,t)),t}function uf(e){const t=document.getElementById("shelf");if(!t)return!1;const n=t.getBoundingClientRect();if(n.width<2||n.height<2)return!1;const s=e.getBoundingClientRect();return s.right>n.left-b0&&s.left<n.right+b0&&s.bottom>n.top-8&&s.top<n.bottom+8}const bA=3,ml=new Map;function gf(e,t){const n=(ml.get(t)||0)+1;if(ml.set(t,n),delete e.dataset.shelfq,n>=bA){delete e.dataset.artq;return}setTimeout(Ip,300*n)}function Qo(){hf--,!Ha&&Vy()}function v0(e,t){const n=document.createElement("div");n.innerHTML=Ft(t);const s=n.querySelector("img.artimg");if(!s){delete e.dataset.artq,Qo();return}const o=ml.get(t.kind)||0;if(o>0){const l=s.getAttribute("src")||"";s.setAttribute("src",l+(l.indexOf("?")>=0?"&":"?")+"retry="+o)}let i=!1;const r=l=>{if(!i){if(i=!0,l){const c=Array.prototype.slice.call(n.childNodes);if(yA(t.kind,c),ml.delete(t.kind),e.isConnected&&e.dataset.artq==="1"){delete e.dataset.artq,e.innerHTML="";for(let d=0;d<c.length;d++)e.appendChild(c[d])}else{const d=document.querySelector(`#shelf button.thing[data-artq="1"][data-kind="${CSS.escape(t.kind)}"]`);if(d){delete d.dataset.artq,d.innerHTML="";for(let f=0;f<c.length;f++)d.appendChild(c[f])}}}else e.isConnected&&e.dataset.artq==="1"&&gf(e,t.kind);Qo()}},a=()=>{typeof s.decode=="function"?s.decode().then(()=>r(!0),()=>r(!0)):r(!0)};s.onload=a,s.onerror=()=>r(!1),s.complete&&s.naturalWidth>0&&a()}function Vy(){if(!Ha){for(Ha=!0;hf<gA&&gl.length;){const e=gl.shift();if(!e||!e.isConnected||e.dataset.artq!=="1")continue;if(!uf(e)){delete e.dataset.shelfq;continue}const t=e.dataset.kind||"",n=ce[t];if(!n){delete e.dataset.artq;continue}if(hf++,es(t)){v0(e,n);continue}Ws(()=>p(()=>Promise.resolve().then(()=>Zl),void 0)).then(s=>s.loadArtKinds([t])).then(()=>{if(!e.isConnected||e.dataset.artq!=="1"){Qo();return}if(!es(t)){gf(e,t),Qo();return}if(!uf(e)){delete e.dataset.shelfq,Qo();return}v0(e,n)},()=>{e.isConnected&&e.dataset.artq==="1"&&gf(e,t),Qo()})}Ha=!1}}function vA(){const e=document.getElementById("shelf");if(!e||!Jn())return;const t=e.querySelectorAll('button.thing[data-artq="1"]');for(let n=0;n<t.length;n++){const s=t[n];s.dataset.shelfq!=="1"&&uf(s)&&(s.dataset.shelfq="1",gl.push(s))}Vy()}function Ip(){nd||(nd=requestAnimationFrame(()=>{nd=0,vA()}))}function kA(){const e=document.getElementById("shelf");!e||e.dataset.artscroll==="1"||(e.dataset.artscroll="1",e.addEventListener("scroll",Ip,{passive:!0}))}function Uy(){const e=document.getElementById("shelf");if(!e||!Jn())return;const t=e.querySelectorAll("button.thing[data-kind]");for(let n=0;n<t.length;n++){const s=t[n],o=s.dataset.kind||"";s.querySelector("img.artimg")||!(sh(o)||es(o))||(s.dataset.artq="1")}Ip()}function Qy(){if(Vt==="__people"){Zt();return}Uy(),qy()}const Ny=()=>ce["egg:chloe-starlamp"]?Ft(ce["egg:chloe-starlamp"]):"🎁";function qy(){document.querySelectorAll("#cats .cat[data-cat]").forEach(e=>{if(e.querySelector("img.artimg"))return;const t=e.dataset.cat,n=Os.find(i=>i.id===t);if(t==="secrets"){e.innerHTML=Ny();return}const s=n&&n.kind!=="people"?ce[n.icon]:void 0;if(!s||!Jn()||!es(s.kind))return;const o=n.kind==="pack"?e.querySelector(".packicon"):e;o&&(o.innerHTML=Ft(s))})}function _A(e){const t=ig();if(!v)return;const n=we();if(!n||n.where!=="house"||!n.seat)return;let s="";if(e.type==="item/flip"||e.type==="item/delete")s=e.id;else if(e.type==="item/move"&&e.stand)s=e.id;else if(e.type==="char/hold")s=e.itemId;else return;if(!s||n.seat.id!==s||e.room!==n.room)return;const o=t&&t.id===s?t:null,i=o?Dt(o.kind)*(o.scale||1):Dt("bed"),r=As(o?o.x:n.x,i,n.x);xn.delete("p:"+v.pid);const{seat:a,...l}=n;nt({...l,x:r.x,y:r.y})}S.subscribe((e,t)=>{switch(_A(t),t.type){case"room/switch":{const n=Z.classList.contains("room-yard");CT(t.room),v&&Re!==ne&&IA(t.room),Eo(),Zt(),(t.room==="backyard"||n||Pe.isPlay()&&Math.min(window.innerWidth,window.innerHeight)<500)&&Ns(),R2(t.room);break}case"item/add":Bt(e),WT(),nR();break;case"game/reset":Eo();break;case"room/wallpaper":case"room/floor":case"room/pattern":case"room/wallTile":case"room/floorTile":My(e);break;case"char/update":case"char/move":t.type==="char/move"&&Nt&&!Ui&&t.id===Nt.id&&(Nt=null),fn(e),lc(),_l(),P==="ranch"?Ss():P==="park"&&So();break;case"char/add":case"char/delete":case"char/hold":case"char/release":Bt(e),fn(e),kt(),Vt==="__people"&&Zt();break;case"item/move":case"item/flip":case"item/delete":case"item/size":Bt(e),fn(e),kt();break;case"baby/meet":case"baby/name":case"baby/care":case"baby/hold":case"baby/place":case"baby/ease":fn(e),kt();break;case"settings/sound":Wy(e);break;default:Bt(e)}});function Xe(e){if(!e)return;const t=e.querySelector(":scope > .inner")??e;t.classList.remove("bounce"),t.offsetWidth,t.classList.add("bounce")}function Bp(e,t,n=7){const s=E("fx"),o=["#ffd166","#ff8fab","#8ecae6","#80ed99","#c9a0dc"];for(let i=0;i<n;i++){const r=document.createElement("div");r.className="spark";const a=Math.PI*2*i/n+Math.random()*.5,l=40+Math.random()*30;r.style.left=e+"px",r.style.top=t+"px",r.style.background=o[i%o.length],r.style.setProperty("--dx",Math.cos(a)*l+"px"),r.style.setProperty("--dy",Math.sin(a)*l+"px"),s.appendChild(r),setTimeout(()=>r.remove(),650)}}const mi=e=>{const t=e?.getBoundingClientRect();t&&Bp(t.left+t.width/2,t.top+t.height/2)};function Op(e,t){Bp(e,t,10),B.pop()}function yl(e){St.forEach((t,n)=>{t.classList.toggle("hold-target",!!e&&e.c.id===n),t.dataset.hand=e&&e.c.id===n?e.hand:""})}function Fy(e,t){S.dispatch({type:"char/hold",id:e.c.id,hand:e.hand,room:e.c.room,itemId:t}),je=null,Bt(S.get());const n=St.get(e.c.id);Xe(n),mi(n?.querySelector(`.held[data-hand="${e.hand}"]`)),B.sparkle()}const Mn=new Map;let tn=!1,wl=0;const Dp=()=>[...Mn.values()].reduce((e,t)=>e+t,0)/Mn.size;Z.addEventListener("pointerdown",e=>{e.pointerType==="touch"&&(Mn.set(e.pointerId,e.clientX),Mn.size>=2&&(tn=!0,wl=Dp(),oc(),oe.classList.add("hidden")))},!0);window.addEventListener("pointermove",e=>{if(Mn.has(e.pointerId)&&(Mn.set(e.pointerId,e.clientX),tn&&Mn.size>=2)){ss();const t=Dp();ft(ie-(t-wl)/pt()),wl=t}},!0);const jy=e=>{Mn.delete(e.pointerId),Mn.size<2&&tn&&(Mn.size===0?tn=!1:wl=Dp())};window.addEventListener("pointerup",jy,!0);window.addEventListener("pointercancel",jy,!0);const zo=80;function $A(e,t){const n=Z.getBoundingClientRect();return t<n.top-40||t>n.bottom+10?0:e<n.left+zo?-Math.min(1,(n.left+zo-e)/zo)*16:e>n.right-zo?Math.min(1,(e-(n.right-zo))/zo)*16:0}function An(e,t){let n=e,s=0;const o=()=>{const a=tn?0:$A(n.clientX,n.clientY);if(a){const l=ie;ft(ie+a),ie!==l&&t.onMove(n)}s=requestAnimationFrame(o)};t.edgeScroll!==!1&&(s=requestAnimationFrame(o));const i=a=>{a.pointerId===e.pointerId&&(a.preventDefault(),n=a,tn||t.onMove(a))},r=a=>{a.pointerId===e.pointerId&&(cancelAnimationFrame(s),window.removeEventListener("pointermove",i),window.removeEventListener("pointerup",r),window.removeEventListener("pointercancel",r),t.onUp(a))};window.addEventListener("pointermove",i,{passive:!1}),window.addEventListener("pointerup",r),window.addEventListener("pointercancel",r)}function xA(e){return new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:e.pointerType,button:e.button,buttons:e.buttons,isPrimary:e.isPrimary})}function MA(e,t){const n=t.target,s=n&&n.closest?n.closest("img.artimg"):null,o=S.get(),i=!!o.rooms[o.currentRoom]?.items.find(r=>r.id===e.dataset.id)?.art;if(s&&!i&&!cp(s,t.clientX,t.clientY)){const r=XL(t.clientX,t.clientY),a=r?.closest(".item"),l=r?.closest(".char");a&&a!==e?(t.stopPropagation(),mf(a,t)):l&&(t.stopPropagation(),l.dispatchEvent(xA(t)));return}mf(e,t)}function LA(e,t){if(t.preventDefault(),t.stopPropagation(),tn)return;const n=e.dataset.id,s=t.clientX,o=t.clientY;An(t,{edgeScroll:!1,onMove(){},onUp(i){Math.hypot(i.clientX-s,i.clientY-o)>6||wP(e,n)}})}function mf(e,t,n=!1){if(t.preventDefault(),t.stopPropagation(),tn)return;if(Pe.isPlay()){LA(e,t);return}if(!gt()){ns(e);return}const s=S.get(),o=s.currentRoom,i=e.dataset.id,r=s.rooms[o].items.find(h=>h.id===i);if(!r)return;const a=ce[r.kind],l=Fe(t.clientX,t.clientY),c={x:r.x-l.x,y:Qs(a,r.y)-l.y};let d=n,f=null;je=i,S.dispatch({type:"item/front",room:o,id:i}),e.classList.add("lifted"),B.pick(),An(t,{onMove(h){const g=Fe(h.clientX,h.clientY);Math.hypot(g.x-l.x,g.y-l.y)>6&&(d=!0),d&&(oe.classList.add("hidden"),Ba.classList.add("show")),Ba.classList.toggle("hot",g0(h.clientX,h.clientY));const y=a.w*Ne(r)/2;S.dispatch({type:"item/move",room:o,id:i,x:Math.max(y*.6,Math.min(ge-y*.6,g.x+c.x)),y:rf(a,g.y+c.y),...d?{stand:!0}:{}}),d&&oe.classList.add("hidden"),f=d&&a.holdable?_y(g):null,yl(f)},onUp(h){if(e.classList.remove("lifted"),Ba.classList.remove("show","hot"),yl(null),d&&g0(h.clientX,h.clientY)){je=null,S.dispatch({type:"item/delete",room:o,id:i}),Op(h.clientX,h.clientY);return}if(d&&f){Fy(f,i);return}d?(Cy(o,i),B.drop(),Xe(e)):(B.click(),u2(i),F9(e)),Bt(S.get())}})}function EA(e,t,n){const s=e.dataset.cid,o=t.dataset.hand,i=S.get().characters.find(a=>a.id===s),r=i?.held[o];!i||!r||!Tt(r.kind)||(t.classList.add("lifted"),An(n,{edgeScroll:!1,onMove(a){const l=document.elementFromPoint(a.clientX,a.clientY)?.closest(".char[data-cid], .avatar"),c=l&&(l.dataset.cid&&l.dataset.cid!==s?l.dataset.cid:l.dataset.pid);J.querySelectorAll(".char, .avatar").forEach(d=>d.classList.toggle("hold-target",!!(c&&(d.getAttribute("data-cid")===c||d.getAttribute("data-pid")===c))))},onUp(a){t.classList.remove("lifted"),J.querySelectorAll(".char, .avatar").forEach(y=>y.classList.remove("hold-target"));const l=document.elementFromPoint(a.clientX,a.clientY)?.closest(".char[data-cid], .avatar"),c=l?.dataset.cid||l?.dataset.pid||"";if(!c||c===s)return;const d=[];if(v){d.push(v.pid);for(const y of v.presence.keys())d.push(y)}const f=Cd({state:S.get(),fromId:s,toId:c,playerIds:d});if(!f.ok){Xe(e);return}for(const y of Id(f))S.dispatch(y);const h=Bd(S.get(),f);h&&S.dispatch(h);const g=St.get(f.toId);Xe(g),mi(g),B.sparkle()}}))}function SA(e,t,n){if(n.preventDefault(),n.stopPropagation(),tn||Pe.isPlay())return;const s=e.dataset.cid,o=t.dataset.hand,i=S.get().characters.find(d=>d.id===s),r=i?.held[o];if(!i||!r)return;const a=t.getBoundingClientRect(),l=Fe(a.left+a.width/2,a.bottom);S.dispatch({type:"char/release",id:s,hand:o,x:l.x,y:l.y});const c=J.querySelector(`.item[data-id="${r.id}"]`);c&&mf(c,n,!0)}function TA(e){e.addEventListener("pointerdown",t=>{const n=t.target.closest(".held"),s=n?.querySelector("img.artimg"),o=!!s&&!cp(s,t.clientX,t.clientY);if(n&&!o){if(Pe.isPlay())return t.preventDefault(),t.stopPropagation(),EA(e,n,t);if(!gt()){t.stopPropagation(),ns(e);return}return SA(e,n,t)}if(t.preventDefault(),t.stopPropagation(),tn||Pe.isPlay()&&!Ep())return;if(!gt()){ns(e);return}je=null,Bt(S.get());const i=e.dataset.cid;He=i;const r=S.get(),a=r.characters.find(g=>g.id===i);if(!a)return;const l=Fe(t.clientX,t.clientY),c=vt(r.currentRoom,st(a),a),d={x:c.x-l.x,y:c.y-l.y};let f=c.x,h=!1;e.classList.add("lifted"),B.pick(),fn(S.get()),$r=!0,An(t,{onMove(g){const y=Fe(g.clientX,g.clientY),b=y.x+d.x;if(Math.hypot(y.x-l.x,y.y-l.y)>6&&(h=!0),!h)return;const $=S.get().characters.find(u=>u.id===i);if(!$)return;if(Math.abs(b-f)>3){const u=b<f;u!==$.flip&&S.dispatch({type:"char/update",id:i,patch:{flip:u}}),f=b}const m=Math.max(xo+40,y.y+d.y);ir(i,r.currentRoom,b,m,null),Pe.isPlay()&&(_r=fl(g.clientX,g.clientY)?.id??null),document.querySelectorAll(".tab").forEach(u=>u.classList.remove("drop")),document.elementFromPoint(g.clientX,g.clientY)?.closest(".tab:not(.on)")?.classList.add("drop")},onUp(g){$r=!1,_r=null,e.classList.remove("lifted"),document.querySelectorAll(".tab").forEach(w=>w.classList.remove("drop"));const y=document.elementFromPoint(g.clientX,g.clientY)?.closest("[data-room]"),b=S.get().characters.find(w=>w.id===i);if(!h||!b){B.click();return}if(y&&y.dataset.room!==r.currentRoom){const w=y.getBoundingClientRect();Bp(w.left+w.width/2,w.top+w.height/2,9),B.swish(),ir(i,y.dataset.room,b.x,b.y,null);return}const $=Fe(g.clientX,g.clientY),m=$.x+d.x,u=Math.max(xo+40,$.y+d.y);if(Pe.isPlay()){const w=wy(g.clientX,g.clientY)??fl(g.clientX,g.clientY);Ap(i,m,u,w)}else ir(i,r.currentRoom,m,u,null);B.drop(),Xe(e),requestAnimationFrame(()=>ts(!0))}})})}function AA(e,t){e.addEventListener("pointerdown",n=>{if(n.preventDefault(),Pe.isPlay()){n.stopPropagation();return}if(!gt()){ns(e);return}const s=document.createElement("div");s.className="ghost",s.innerHTML=Ft(t),document.body.appendChild(s);const o=Math.max(1,60/(Math.max(t.w,et(t))*pt())),i=t.w*pt()*o,r=et(t)*pt()*o;s.style.width=i+"px",s.style.height=r+"px";let a=null;const l=f=>{s.style.left=f.clientX-i/2+"px",s.style.top=f.clientY-r*.8+"px",a=t.holdable&&lf(f.clientX,f.clientY)?_y(Fe(f.clientX,f.clientY)):null,yl(a)};l(n),B.pick(),e.classList.add("pressed");const c=n.clientX,d=n.clientY;An(n,{onMove:l,onUp(f){s.remove(),e.classList.remove("pressed"),yl(null);const h=S.get().currentRoom,g=Math.hypot(f.clientX-c,f.clientY-d)<8;let y,b;if(g)y=ie+380+Math.random()*240,b=t.wall?Math.min(Hr,200+et(t)/2):rf(t,500+Math.random()*40);else if(lf(f.clientX,f.clientY)){const u=Fe(f.clientX,f.clientY);y=u.x,b=rf(t,u.y+et(t)*.2)}else return;const $={id:cl(t.kind.replace(/[^a-z0-9-]/gi,"")),kind:t.kind,x:y,y:b,flip:!1,z:0,scale:1};if(h!=="backyard"&&S.get().rooms[h].items.length===0){const u=LE(w=>cl(w),h);for(let w=0;w<u.length;w++)S.dispatch({type:"item/add",room:h,item:u[w]})}if(S.dispatch({type:"item/add",room:h,item:$}),!g&&a){Fy(a,$.id);return}je=$.id,Bt(S.get());const m=J.querySelector(`.item[data-id="${$.id}"]`);Xe(m),mi(m),B.sparkle()}})})}function PA(e,t){e.addEventListener("pointerdown",n=>{if(n.preventDefault(),Pe.isPlay())return;if(!gt()){ns(e);return}const s=S.get().characters.find(h=>h.id===t);if(!s)return;const o=gi(s),i=en*o*pt(),r=zt*o*pt(),a=document.createElement("div");a.className="ghost",a.innerHTML=At(s),a.style.width=i+"px",a.style.height=r+"px",document.body.appendChild(a);const l=h=>{a.style.left=h.clientX-i/2+"px",a.style.top=h.clientY-r*.85+"px"},c=n.clientX,d=n.clientY;let f=!1;a.style.visibility="hidden",An(n,{onMove(h){Math.hypot(h.clientX-c,h.clientY-d)>8&&(f=!0,a.style.visibility=""),l(h)},onUp(h){if(a.remove(),!f){B.click(),He=t,li("dress");return}if(!lf(h.clientX,h.clientY))return;const g=Fe(h.clientX,h.clientY),y=S.get().currentRoom;S.dispatch({type:"char/move",id:t,room:y,x:g.x,y:Math.max(xo+40,g.y+zt*o*.15)}),He=t,fn(S.get());const b=St.get(t);Xe(b),mi(b),B.sparkle()}})})}function Zy(){if(!gt())return ns(null),null;const e=S.get();if(e.characters.length>=di)return null;const t=cl("c"),n=Dl();S.dispatch({type:"char/add",char:Ps({id:t,...Ol(n),look2:n,room:e.currentRoom,x:ie+300+Math.random()*400,y:520+Math.random()*40})}),He=t,fn(S.get());const s=St.get(t);return Xe(s),mi(s),B.sparkle(),t}function RA(){return $p==="all"?"all":S.get().currentRoom}function Zt(){const e=S.get().currentRoom,t=RA(),n=vp.find(l=>l.id===e)?.name??"This room",s=t==="all";E("roomFilter").innerHTML=`<button class="rf ${s?"on":""}" data-rf="${s?"room":"all"}">${s?"Just "+n:"All rooms"}</button>`;const o=Yc("secrets").length>0,i=Os.filter(l=>l.id!=="secrets"&&(l.kind==="people"||l.kind==="pack"&&e!=="backyard"||Yc(l.id).length));!(Vt==="secrets"&&o)&&!i.some(l=>l.id===Vt)&&(Vt=i[1]?.id??"__people"),E("cats").innerHTML=i.map(l=>`<button class="cat ${l.kind} ${l.id===Vt?"on":""}" data-cat="${l.id}" aria-label="${l.name}" title="${l.name}">${l.kind==="people"?ST:l.kind==="pack"?`<span class="packicon">${Ft(ce[l.icon])}</span><span class="packname">${l.name}</span>`:Ft(ce[l.icon])}</button>`).join("")+(o?`<button class="cat secretTab ${Vt==="secrets"?"on":""}" data-cat="secrets" aria-label="Secrets" title="Secrets">${Ny()}</button>`:"");const r=E("shelf");if(gl.length=0,r.innerHTML="",!gt()){r.innerHTML='<div class="empty locked">🔒 This house is look-only right now</div>';return}if(Vt==="__people"){const l=S.get(),c=$s();if(c){const d=document.createElement("button");d.className="thing person me",d.setAttribute("aria-label","Me"),d.innerHTML=`<div class="face">${At(c)}</div><span class="meStar">★</span>`,d.addEventListener("click",()=>{B.click(),He=bt,li("dress")}),r.appendChild(d)}for(const d of l.characters){const f=document.createElement("button");f.className="thing person",f.setAttribute("aria-label","Character"),f.innerHTML=`<div class="face">${At(d)}</div><span class="where" style="background:${oy(d.room)}"></span>`,r.appendChild(f),PA(f,d.id)}if(l.characters.length<di){const d=document.createElement("button");d.className="thing add",d.setAttribute("aria-label","New character"),d.innerHTML=iy,d.addEventListener("click",()=>{Zy()&&(Zt(),li("dress"))}),r.appendChild(d)}return}const a=Yc(Vt);a.length||(r.innerHTML='<div class="empty">Nothing here yet!</div>');for(const l of a){const c=document.createElement("button");c.className="thing",c.setAttribute("aria-label",l.name),c.dataset.kind=l.kind;const d=Jn()&&es(l.kind)?wA(l.kind):void 0;if(d)for(let f=0;f<d.length;f++)c.appendChild(d[f]);else c.innerHTML=ZM(l,sh(l.kind));r.appendChild(c),AA(c,l)}r.scrollLeft=0,zp(),kA(),Uy()}function zp(){const e=document.querySelector(".drawerTop"),t=document.getElementById("drawerBar");!e||!t||(t.classList.toggle("more",e.scrollWidth-e.clientWidth-e.scrollLeft>6),t.classList.toggle("back",e.scrollLeft>6))}document.querySelector(".drawerTop").addEventListener("scroll",zp,{passive:!0});window.addEventListener("resize",zp);nA();function CA(){const e=document.querySelector(".drawerTop");if(!e||e.dataset.packPan)return;e.dataset.packPan="1";let t=0,n=0,s=!1,o=-1;e.addEventListener("pointerdown",r=>{r.pointerType==="mouse"&&r.button!==0||(o=r.pointerId,t=r.clientX,n=e.scrollLeft,s=!1)}),e.addEventListener("pointermove",r=>{r.pointerId===o&&(Math.abs(r.clientX-t)>8||Math.abs(e.scrollLeft-n)>2)&&(s=!0)});const i=r=>{r.pointerId===o&&(o=-1,s||(e.scrollLeft=n))};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("click",r=>{s&&(r.preventDefault(),r.stopPropagation()),s=!1},!0)}CA();function k0(e,t,n){return`<div class="sw">${e.map(s=>`<button class="dot ${s===t?"on":""}" style="background:${s}" data-act="${n}" data-v="${s}"></button>`).join("")}</div>`}let Mr=null,No=!1;function Gy(e){if(e===bt){const n=$s();if(!n||n.look2)return;Dn(bt,fr(dr(n)));return}const t=S.get().characters.find(n=>n.id===e);!t||t.look2||Dn(e,{...fr(dr(t)),size:t.size})}function bn(){const e=S.get(),t=E("card");if(Mr==="paint"){t.classList.remove("avCard");const n=e.rooms[e.currentRoom],s=Od.filter(r=>r.kind==="wallpaper"),o=Od.filter(r=>r.kind==="floor"),i=(r,a,l,c)=>`<button class="dot pat tile ${r.id===a?"on":""}" data-act="${l}" data-v="${r.id}" title="${r.name} (${Zg(r.pack)})" style="background-color:${c};background-image:${df(r.url)};background-size:48px auto"></button>`;t.innerHTML=`<button class="close" data-act="close">✕</button><h2>Paint the room</h2>
      <h3>Walls</h3>${k0(LT,n.wallpaper,"wall")}
      <h3>Wallpaper</h3><div class="sw">${$y.map((r,a)=>`<button class="dot pat ${!n.wallTile&&a===n.pattern?"on":""}" data-act="pat" data-v="${a}" style="background-color:${n.wallpaper};background-image:${r};background-size:${a===1?"16px 16px":a===3?"20px 20px":"auto"}"></button>`).join("")}${s.map(r=>i(r,n.wallTile,"wtile",n.wallpaper)).join("")}</div>
      <h3>Floor</h3>${k0(ET,n.floor,"floor")}
      ${o.length?`<h3>Floor style</h3><div class="sw"><button class="dot pat ${n.floorTile?"":"on"}" data-act="ftile" data-v="" style="background-color:${n.floor};background-image:${xy}"></button>${o.map(r=>i(r,n.floorTile,"ftile",n.floor)).join("")}</div>`:""}`}else if(Mr==="dress"){t.classList.add("avCard");let n=e,s=$s(),o=s?Ps({id:bt,...s}):null,i=He===bt&&o?o:n.characters.find(a=>a.id===He)??o??n.characters[0];i&&!i.look2&&Gy(i.id),n=S.get(),s=$s(),o=s?Ps({id:bt,...s}):null,i=He===bt&&o?o:n.characters.find(a=>a.id===He)??o??n.characters[0];const r=`<div class="picker">${o?`<button class="pk me ${i?.id===bt?"on":""}" data-act="pickc" data-v="${bt}"><div class="face">${At(o)}</div><span class="meStar">★</span></button>`:""}${n.characters.map(a=>`<button class="pk ${a.id===i?.id?"on":""}" data-act="pickc" data-v="${a.id}"><div class="face">${At(a)}</div><span class="where" style="background:${oy(a.room)}"></span></button>`).join("")}${n.characters.length<di?`<button class="pk add" data-act="newc">${iy}</button>`:""}</div>`;if(!i){t.innerHTML=`<button class="close" data-act="close">✕</button><h2>Make your look!</h2>${r}<div class="dress"><p class="hint">Tap + to make someone new!</p></div>`;return}He=i.id,t.innerHTML=G7(i,r,No,Yt.trash)}}function li(e){Mr=e,No=!1,bn(),E("sheet").classList.remove("hidden"),B.swish()}E("sheet").addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(e.target===E("sheet")||t?.dataset.act==="close"){E("sheet").classList.add("hidden"),Mr=null,B.click(),Vt==="__people"&&Zt();return}if(!t)return;const n=S.get(),s=n.currentRoom,o=t.dataset.v,i=He??"",r=t.dataset.act;if(r!=="delc"&&(No=!1),r&&r.indexOf("av-")===0){const a=i===bt?$s():S.get().characters.find(d=>d.id===i);if(r==="av-costume"){a&&!a.look2&&Gy(i);const d=i===bt?$s():S.get().characters.find(f=>f.id===i);Dn(i,{costume:To(o)??null,...d?.look2?{look2:d.look2}:{},size:d?.size??"kid"}),B.sparkle(),bn(),Xe(document.querySelector(".avStage"));return}if(r==="av-surprise"){Dn(i,{...fr(Dl()),size:a?.size??"kid"}),B.sparkle(),bn(),Xe(document.querySelector(".avStage"));return}const l=a?.look2??dr(a??{}),c=Y7(l,r,o??"");if(!c){B.click(),bn();return}Dn(i,{...fr(c),size:a?.size??"kid"}),B.sparkle(),bn(),Xe(document.querySelector(".avStage"));return}switch(r){case"wall":S.dispatch({type:"room/wallpaper",room:s,color:o});break;case"floor":S.dispatch({type:"room/floor",room:s,color:o});break;case"pat":S.dispatch({type:"room/pattern",room:s,pattern:+o});break;case"wtile":S.dispatch({type:"room/wallTile",room:s,tile:o});break;case"ftile":S.dispatch({type:"room/floorTile",room:s,tile:o||null});break;case"skin":case"hair":case"shirt":case"pants":Dn(i,{[r]:o});break;case"hs":Dn(i,{hairStyle:+o});break;case"acc":Dn(i,{acc:+o});break;case"size":{const a=i===bt?$s():S.get().characters.find(l=>l.id===i);Dn(i,{size:o,...a?.look2?{look2:a.look2}:{}}),fn(S.get());break}case"pickc":He=o,fn(S.get()),B.click(),bn();return;case"newc":if(!Zy())return;break;case"delc":if(i===bt||!gt())return;if(!No){No=!0,B.click(),bn();return}No=!1;{const l=St.get(i)?.getBoundingClientRect();S.dispatch({type:"char/delete",id:i}),l?Op(l.left+l.width/2,l.top+l.height/2):B.pop()}He=S.get().characters[0]?.id??null,bn();return}B.sparkle(),bn(),Xe(document.querySelector(".preview"))});E("tabs").addEventListener("click",e=>{const t=e.target.closest("[data-room]");if(!t)return;const n=t.dataset.room;n!==S.get().currentRoom&&(je=null,B.swish(),Z.classList.remove("swap"),Z.offsetWidth,Z.classList.add("swap"),S.dispatch({type:"room/switch",room:n}))});E("cats").addEventListener("click",e=>{const t=e.target.closest("[data-cat]");t&&(Vt=t.dataset.cat,B.click(),Zt())});E("roomFilter").addEventListener("click",e=>{const t=e.target.closest("[data-cat]");if(t){Vt=t.dataset.cat,B.click(),Zt();return}const n=e.target.closest("[data-rf]");n&&($p=n.dataset.rf==="all"?"all":"",B.click(),Zt())});oe.addEventListener("pointerdown",e=>e.stopPropagation());oe.addEventListener("click",e=>{const t=e.target.closest("[data-a]");if(!t||!je)return;if(!gt()){ns(null);return}const n=S.get().currentRoom,s=je,o=J.querySelector(`.item[data-id="${s}"]`);switch(t.dataset.a){case"smaller":case"bigger":{const i=S.get().rooms[n].items.find(l=>l.id===s);if(!i)break;const r=Fn.indexOf(Xn(i.size)),a=t.dataset.a==="smaller"?r-1:r+1;if(a<0||a>=Fn.length)break;S.dispatch({type:"item/size",room:n,id:s,size:Fn[a]}),B.click(),Xe(o);break}case"flip":S.dispatch({type:"item/flip",room:n,id:s}),B.swish(),Xe(o);break;case"front":S.dispatch({type:"item/front",room:n,id:s}),B.click(),Xe(o);break;case"back":S.dispatch({type:"item/back",room:n,id:s}),B.click(),Xe(o);break;case"delete":{const i=o?.getBoundingClientRect();je=null,S.dispatch({type:"item/delete",room:n,id:s}),i&&Op(i.left+i.width/2,i.top+i.height/2);break}}});Z.addEventListener("pointerdown",e=>{if(e.target.closest(".nudge"))return;oc();const t=e.clientX,n=ie;let s=!1,o=0,i=e.clientX,r=performance.now();An(e,{edgeScroll:!1,onMove(a){if(Math.abs(a.clientX-t)>6&&(s=!0),!s)return;const l=performance.now();o=(a.clientX-i)/Math.max(1,l-r),i=a.clientX,r=l,ss(),ft(n-(a.clientX-t)/pt())},onUp(){if(!s){je&&(je=null,Bt(S.get()));return}if(tn)return;let a=-o*16/pt();const l=()=>{Math.abs(a)<.3||(ft(ie+a),a*=.92,Go=requestAnimationFrame(l))};Go=requestAnimationFrame(l)}})});Z.addEventListener("wheel",e=>{e.preventDefault(),oc(),ss(),ft(ie+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)/pt())},{passive:!1});E("nudgeL").addEventListener("pointerdown",e=>{e.stopPropagation(),B.swish(),ss(),Vr((kr??ie)-Y*.6)});E("nudgeR").addEventListener("pointerdown",e=>{e.stopPropagation(),B.swish(),ss(),Vr((kr??ie)+Y*.6)});const _0=E("minimap");_0.addEventListener("pointerdown",e=>{e.stopPropagation(),e.preventDefault();const t=n=>{ss();const s=_0.getBoundingClientRect();Vr((n.clientX-s.left)/s.width*ge-Y/2)};t(e),B.click(),An(e,{edgeScroll:!1,onMove:t,onUp(){}})});E("btnPaint").addEventListener("click",()=>{if(!gt())return ns(null);li("paint")});E("btnDress").addEventListener("click",()=>li("dress"));E("btnSound").addEventListener("click",()=>{S.dispatch({type:"settings/sound",on:!S.get().soundOn}),B.click()});document.addEventListener("gesturestart",e=>e.preventDefault());document.addEventListener("contextmenu",e=>e.preventDefault());const Hp=new Set;document.addEventListener("pointerdown",e=>{Hp.add(e.pointerId)},!0);for(const e of["pointerup","pointercancel"])document.addEventListener(e,t=>{Hp.delete(t.pointerId)},!0);q2({base:"/cozy-preview/",safeNow:()=>Hp.size===0});window.__store=S;window.__shelfCache=()=>Un.size;aE({get:()=>S.get(),dispatch:e=>S.dispatch(e),subscribe:e=>S.subscribe(e),canDrift:()=>P==="house"&&Ep(),speaks:()=>!v||Re===ne||v.speaksNeeds,layer:J,menuAfter:E("btnSound"),afterPaint:()=>{qr(),Nr()}});window.__items=Object.fromEntries(Tn.filter(e=>e.img).map(e=>[e.kind,{w:e.w,h:et(e),cat:e.cat,holdable:e.holdable,svg:e.img.includes(".svg")}]));window.__cam={get:()=>ie,set:ft};window.__yieldNudges=qr;window.__myPres=()=>we();window.__playDropPolish=Fl;window.__standingBlocked=cf;window.__standShift=Tp;window.__takenSeats=Mo;window.__applyPlayDrop=(e,t,n,s)=>{const o=S.get(),i=s?o.rooms[o.currentRoom].items.find(r=>r.id===s)??null:null;Ap(e,t,n,i)};window.__applyAvatarPlayDrop=(e,t,n)=>{const s=S.get(),o=n?s.rooms[s.currentRoom].items.find(i=>i.id===n)??null:null;Pp(e,t,o),kt()};window.__phoneShowKids=()=>ht();window.__avatar={richAvatars:sl,randomLook2:Dl,look2FromLegacy:dr,legacyFromLook2:Ol,sanitizeLook2:Sr,handsFor:Jl};window.__frameHouseKid=()=>ts(!0);window.__layoutNameTags=()=>b1();window.__lie={bedArt:Wl,lieBedKinds:Y0,lieOffset:qa,lieSpot:ob,box(e){const t=ce[e];return t?{w:t.w,h:et(t)}:null}};window.__paint=()=>{kt()};const ye=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function gt(){return!v||Re===ne||v.canEdit(me)}function ns(e){B.pop();const t=E("houseTag");t.classList.add("show"),t.classList.remove("wiggle"),t.offsetWidth,t.classList.add("wiggle"),window.clearTimeout(bl),bl=window.setTimeout(()=>{P==="house"&&v&&!document.body.classList.contains("own-house")||t.classList.remove("show")},2e3),e&&(e.classList.remove("nope"),e.offsetWidth,e.classList.add("nope")),X("🔒 Look-only house: ask the owner to unlock it!",1800)}const we=()=>v?.myPresence()??null,$s=()=>v?v.players.get(v.pid)?.look??null:null;function Dn(e,t){if(e===bt){const n=$s();if(!n||!v)return;v.setLook(Pr({...n,...t})),kt(),P==="street"&&ar(),P==="park"&&So(),P==="ranch"&&Ss();return}S.dispatch({type:"char/update",id:e,patch:t})}function nt(e){v?.setPresence(e)}function Wp(e,t,n){const s=[];return v?.presence.forEach((o,i)=>{i!==v.pid&&o.where==="house"&&o.houseId===e&&o.room===t&&s.push(o)}),G2(n,s,{minX:80,maxX:ge-80,minY:xo+60,maxY:Ce-20})}function IA(e){const t=we();if(t&&t.where==="house"){const n=t.houseId?Wp(t.houseId,e,t):t;nt({...t,room:e,x:n.x,y:n.y})}}function Yy(e){Re=e,ny(e),je=null,setTimeout(()=>z2.update());for(const t of Object.keys(ri))delete ri[t];He=e===ne?e.get().characters[0]?.id??null:bt,Eo(),Zt()}function Vp(e,t,n,s){return`<div class="inner">${At(e,n,s)}</div><div class="nametag">${ye(t)}</div>`}let sd=!1;function BA(){if(sd||!v||P!=="house")return;const e=v,t=we();if(!t||t.where!=="house"||t.houseId!==me)return;const n=jt(e.pid,t);if(!n)return;let s=!1;if(e.presence.forEach((l,c)=>{if(c===e.pid||l.where!=="house"||l.houseId!==me||l.room!==t.room)return;const d=jt(c,l);d&&d.item===n.item&&d.n===n.n&&(s=!0)}),!s)return;const o=t.room&&S.get().rooms[t.room]?t.room:S.get().currentRoom,i=S.get().rooms[o]?.items??[],r=i.find(l=>ni(l.kind)&&Math.hypot(l.x-t.x,l.y-t.y)<420)??i.find(l=>ni(l.kind))??i.find(l=>l.id===n.item)??null,a=[...Mo(void 0,e.pid),{item:n.item,n:n.n}];sd=!0;try{const l=Fl({releaseX:t.x,releaseY:t.y,hit:r,items:i,occupied:a,held:[],seatPiece:h=>Ur(h)});let c=l.seat&&!(l.seat.item===n.item&&l.seat.n===n.n)?{id:l.seat.item,pose:l.seat.pose,n:l.seat.n}:null,d=l.x,f=l.y;if(!c){const h=i.find(y=>y.id===n.item),g=As(h?.x??t.x,Dt(h?.kind??"chair")*(h?.scale||1),t.x);d=g.x,f=g.y}xr(t,d,f,t.flip,c),kt()}finally{sd=!1}}function kt(){const e=new Set;if(v&&Re!==ne&&P==="house"){const n=S.get().currentRoom,s=[...v.presence.entries()],o=we();o&&s.push([v.pid,o]);for(const[i,r]of s){const a=v.players.get(i);if(!a||r.where!=="house"||r.houseId!==me||r.room!==n)continue;e.add(i);let l=hs.get(i);(!l||!l.isConnected)&&(l=document.createElement("div"),l.className="char avatar "+(i===v.pid?"mine":"other"),l.dataset.pid=i,J.appendChild(l),hs.set(i,l),i===v.pid?OA(l):l.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation()}));const c=a.look,d=jt(i,r),f=d?.pose??null,h=rr(S.get())===i,g=JSON.stringify(c)+a.nickname+(f||"")+(h?"h":"");if(l.dataset.look!==g){const m=l.querySelector(".bubble");l.innerHTML=Vp(c,a.nickname,f,h),m&&l.appendChild(m),l.dataset.look=g}l.classList.toggle("holding",h);const y=Is[c.size]??1,b=vt(n,d,r),$=d&&S.get().rooms[n].items.find(m=>m.id===d.item);if(l.classList.toggle("flipped",r.flip),l.classList.toggle("pose-sit",f==="sit"),l.classList.toggle("pose-lie",f==="lie"),l.classList.toggle("pose-lie-r",f==="lie"&&!!$?.flip),qs(l,b.x,b.y,en*y,zt*y),f&&(ul(l,b,en*y,zt*y),Ey(l)),l.style.zIndex=String($?1e3+$.z+1+d.n:5e3+Math.round(r.y)),Or(l,c,i===v.pid),h){const m=r1(c,f);m?zy("avatar",i,l,m,b.y):Dy("avatar",i)}}}const t=rr(S.get());v&&P==="house"&&t&&e.has(t)||Oy("avatar");for(const[n,s]of hs)(!e.has(n)||!s.isConnected)&&(e.has(n)||s.remove(),hs.delete(n));lc(),Po(),cc(),Ms(),BA(),qr(),Nr(),Qr()}function OA(e){e.addEventListener("pointerdown",t=>{if(t.preventDefault(),t.stopPropagation(),tn||!v)return;const n=we();if(!n||n.where!=="house")return;const s=Fe(t.clientX,t.clientY),o=vt(S.get().currentRoom,jt(v.pid,n),n),i={x:o.x-s.x,y:o.y-s.y};let r=o.x,a=!1;e.classList.add("lifted"),B.pick(),$r=!0,An(t,{onMove(l){const c=Fe(l.clientX,l.clientY),d=we();if(!d||d.where!=="house"||(Math.hypot(c.x-s.x,c.y-s.y)>6&&(a=!0),!a))return;const f=Math.max(40,Math.min(ge-40,c.x+i.x)),h=Math.max(xo+40,Math.min(Ce,c.y+i.y)),g=Math.abs(f-r)>3?f<r:d.flip;Math.abs(f-r)>3&&(r=f),xr(d,f,h,g,null),kt(),hl(S.get()),Pe.isPlay()&&(_r=fl(l.clientX,l.clientY)?.id??null)},onUp(l){$r=!1,_r=null,e.classList.remove("lifted");const c=we();if(!a||!c||c.where!=="house"){B.click();return}const d=Fe(l.clientX,l.clientY),f=Math.max(40,Math.min(ge-40,d.x+i.x)),h=Math.max(xo+40,Math.min(Ce,d.y+i.y));if(Pe.isPlay()){const g=wy(l.clientX,l.clientY)??fl(l.clientX,l.clientY);Pp(f,h,g)}else xr(c,f,h,c.flip,null);kt(),hl(S.get()),B.drop(),Xe(e),requestAnimationFrame(()=>ts(!0))}})})}function DA(e){return e.kind==="text"?e.v:(e.kind==="phrase"?Zi:bg)[e.v]??""}function Nr(){const e=document.body.classList.contains("phone")?".bubble":".bubble, .nametag, .need-bubble.show",t=document.querySelectorAll(e),n=Z.getBoundingClientRect();if(!n.width)return;const s=pt()||1,o=4;t.forEach(i=>{i.style.marginLeft="0px",i.style.marginTop="0px";const r=i.getBoundingClientRect();if(!r.width||!r.height)return;let a=0,l=0;r.width>=n.width-o*2||r.left<n.left+o?a=n.left+o-r.left:r.right>n.right-o&&(a=n.right-o-r.right),r.top<n.top+o?l=n.top+o-r.top:r.bottom>n.bottom-o&&(l=n.bottom-o-r.bottom),a&&(i.style.marginLeft=a/s+"px"),l&&(i.style.marginTop=l/s+"px")})}const yi=Nr,zA=230,HA=88;function wa(){if(document.body.classList.contains("phone")){E("nudgeL")?.classList.remove("yield"),E("nudgeR")?.classList.remove("yield");return}const e=pt()||1,t=E("layer")||J;for(const n of["nudgeL","nudgeR"]){const s=E(n);if(!s||s.classList.contains("off")||s.offsetParent===null){s?.classList.remove("yield");continue}const o=s.getBoundingClientRect(),i=s.classList.contains("yield")?(zA-HA)*e:0,r=o.top+i,a=o.bottom+i;let l=!1;for(const c of t.querySelectorAll(".char .inner, .need-bubble.show")){const d=c.getBoundingClientRect();if(!(d.width<2||d.height<2)&&d.left<o.right-2&&d.right>o.left+2&&d.top<a-2&&d.bottom>r+2){l=!0;break}}s.classList.toggle("yield",l)}}function qr(){wa(),requestAnimationFrame(()=>{wa(),requestAnimationFrame(wa)}),window.setTimeout(wa,50)}function WA(e,t){const n=P==="street"?document.querySelector(`#mapFaces .mapFace[data-pid="${e}"]`):P==="park"?document.querySelector(`#pavatars .savatar[data-pid="${e}"]`):P==="ranch"?document.querySelector(`#ravatars .savatar[data-pid="${e}"]`):P==="gameroom"?document.querySelector(`#gavatars .savatar[data-pid="${e}"]`):hs.get(e),s=n?[n]:[];for(const o of s){o.querySelector(".bubble")?.remove();const i=document.createElement("div");i.className="bubble"+(t.kind==="emote"?" emote":""),i.textContent=DA(t),o.appendChild(i),yi(),setTimeout(()=>i.classList.add("out"),4600),setTimeout(()=>i.remove(),5e3)}e!==v?.pid&&B.click()}function dc(){const e=we();if(!v||!e)return 0;let t=0;return v.presence.forEach(n=>{y4(e,n)&&t++}),t}function Po(){const e=dc();E("btnChat").classList.toggle("glow",e>0),fc();const t=document.getElementById("chatNear");t&&(t.textContent=e?`${e} friend${e>1?"s":""} nearby can hear you`:"Walk closer to a friend to talk!",E("chatTray").classList.toggle("nobody",!e))}function Ky(){const e=E("chatTray");if(!v)return;const t=document.body.classList.contains("phone"),n=`<div class="phrases">${Zi.map((r,a)=>`<button data-phrase="${a}">${ye(r)}</button>`).join("")}</div>`,s=v.settings.freeChat?`<form class="typed" id="chatForm"><input id="chatInput" maxlength="${Gf}" autocomplete="off" autocorrect="on" enterkeyhint="send" placeholder="Type a message…"/><button type="submit">Send</button></form><div class="chatWarn" id="chatWarn"></div>`:'<div class="presetsOnly">Picking from the bubbles above 💬</div>',o=t?'<button type="button" class="chatMore" data-chat="more">more</button>':"";e.innerHTML=`<div class="chatHead"><span id="chatNear"></span><button class="close" data-chat="close">✕</button></div>
    <div class="emotes">${bg.map((r,a)=>`<button data-emote="${a}">${r}</button>`).join("")}</div>
    ${o}
    <div class="chatExtra${t?" hidden":""}">${n}${s}</div>`,Po(),document.getElementById("chatForm")?.addEventListener("submit",r=>{r.preventDefault();const a=E("chatInput"),l=o4(a.value);if(!l.ok){E("chatWarn").textContent=Vl[l.reason]??"",B.pop();return}if(!dc()){X("Walk closer to a friend to talk!");return}v.say({kind:"text",v:l.text}),a.value="",E("chatWarn").textContent="",a.blur()})}E("chatTray").addEventListener("click",e=>{const t=e.target;if(!v)return;if(t.closest('[data-chat="close"]')){E("chatTray").classList.add("hidden");return}const n=t.closest('[data-chat="more"]');if(n){const i=E("chatTray").querySelector(".chatExtra");i?.classList.toggle("hidden"),n.textContent=i&&!i.classList.contains("hidden")?"less":"more";return}const s=t.closest("[data-emote]"),o=t.closest("[data-phrase]");if(!(!s&&!o)){if(!dc()){X("Walk closer to a friend to talk!");return}v.say(s?{kind:"emote",v:+s.dataset.emote}:{kind:"phrase",v:+o.dataset.phrase}),B.click()}});E("btnChat").addEventListener("click",()=>{E("chatTray").classList.toggle("hidden")||(Ky(),B.swish())});function En(){const e=document.body.classList,n=!!v&&Re!==ne&&P==="house"?v.houses.get(me):void 0,s=!!n&&n.meta.ownerId===v.pid;if(e.toggle("mode-hood",!!v),e.toggle("view-street",P!=="house"),e.toggle("view-park",P==="park"),e.toggle("view-ranch",P==="ranch"),e.toggle("view-map",P==="street"),e.toggle("view-gameroom",P==="gameroom"),e.toggle("in-barn",P==="ranch"&&Ze),e.toggle("mode-play",P==="house"&&Pe.isPlay()),Py(),nh(),o2(),e.toggle("own-house",s),e.toggle("locked",!!n&&!gt()),e.toggle("has-hood",!!Ql()),fc(),n){const o=v.players.get(n.meta.ownerId)?.nickname??"";E("houseTag").innerHTML=`${n.meta.locked?"🔒 ":""}<b>${ye(n.meta.name)}</b>${s?" · yours":o?" · "+ye(o):""}`;const i=E("lockIco");i&&(i.innerHTML=n.meta.locked?Ut.lockOn:Ut.lockOff);const r=n.meta.locked?"Unlock my house":"Lock my house";E("btnLock").setAttribute("aria-label",n.meta.locked?"Unlock my house":"Lock my house");const a=E("lockLabel");a&&(a.textContent=r)}Po(),VA(),document.body.classList.contains("phone")&&ly()}let od="",bl=0;function VA(){const e=E("houseTag"),t=!!v&&P==="house"&&!document.body.classList.contains("own-house");if(P!=="house"||!v){od="",e.classList.remove("show");return}if(t){e.classList.add("show");return}const n=me||"solo";od!==n&&(od=n,e.classList.add("show"),window.clearTimeout(bl),bl=window.setTimeout(()=>e.classList.remove("show"),2e3))}E("btnLock").addEventListener("click",()=>{const e=v?.houses.get(me);!e||e.meta.ownerId!==v.pid||(v.lock(e.meta.id,!e.meta.locked),B.click(),X(e.meta.locked?"Unlocked: friends can decorate!":"Locked: friends can look but not change things"))});const Pt=new Map;let $0="",yf=0,Ke={w:Zn,h:Gn,portrait:!1};function UA(){return document.body.classList.contains("phone-portrait")?!0:document.body.classList.contains("phone")?!1:window.innerHeight>=window.innerWidth*1.25}function Xy(){const e=E("street"),t=Ke.portrait&&!document.body.classList.contains("phone")?24:0,n=Math.max(1,e.clientWidth-t),s=Math.max(1,e.clientHeight-t);return Math.min(n/Ke.w,s/Ke.h)}function QA(e){const t=E("street"),n=E("mapWorld"),s=Ke.w*e,o=Ke.h*e;n.style.marginLeft=Math.max(0,Math.floor((t.clientWidth-s)/2))+"px",n.style.marginTop=Math.max(0,Math.floor((t.clientHeight-o)/2))+"px",t.scrollLeft=0,t.scrollTop=0,Jy()}function Jy(){const e=E("street"),t=E("mapWorld"),n=4,s=e.clientWidth-n,o=e.clientHeight-n,i=t.offsetLeft,r=t.offsetTop;t.querySelectorAll(".mapSign").forEach(a=>{a.style.transform="translateX(-50%)";const l=a.offsetWidth,c=a.offsetHeight,d=i+a.offsetLeft-l/2,f=r+a.offsetTop;let h=0,g=0;d<n&&(h=n-d),d+l+h>s&&(h-=d+l+h-s),f<n&&(g=n-f),f+c+g>o&&(g-=f+c+g-o),NA(a,h,g,i,r,n,s,o)})}function NA(e,t,n,s,o,i,r,a){const l=[...e.parentElement.querySelectorAll(".mapMail")],c=()=>{const f=e.offsetWidth,h=e.offsetHeight,g=s+e.offsetLeft-f/2+t,y=o+e.offsetTop+n;return{left:g,top:y,right:g+f,bottom:y+h,width:f,height:h}};for(let f=0;f<6;f++){const h=c(),g=l.find(k=>{const L=s+k.offsetLeft,x=o+k.offsetTop,_=L+k.offsetWidth,C=x+k.offsetHeight;return h.right>L+2&&h.left<_-2&&h.bottom>x+2&&h.top<C-2});if(!g)break;const y=s+g.offsetLeft,b=o+g.offsetTop,$=b+g.offsetHeight,m=c(),u=$+4-m.top,w=m.bottom-(b-4);m.top+u+m.height<=a?n+=u:m.top-w>=i?n-=w:t-=Math.min(m.right,y+g.offsetWidth)-Math.max(m.left,y)+6}const d=c();d.left<i&&(t+=i-d.left),d.right>r&&(t-=d.right-r),d.top<i&&(n+=i-d.top),d.bottom>a&&(n-=d.bottom-a),e.style.transform=Math.abs(t)>.5||Math.abs(n)>.5?`translate(calc(-50% + ${t.toFixed(1)}px), ${n.toFixed(1)}px)`:"translateX(-50%)"}document.fonts?.ready.then(()=>{P==="street"&&Jy()});function qA(){return v?[...v.houses.values()].map(e=>e.meta).sort((e,t)=>e.slot-t.slot):[]}function FA(e){const s=Math.round(97.5),o=Math.max(1,Math.ceil(e/(e===1?1:2))),i=158,r=318,l=r+(o-1)*i+s/2+108,c=Math.max(1020,l+78),d=Math.max(l,Math.min(c-88,Math.round(c*.74))),f=e===1?[280]:[150,410],h=e===1?1:2,g=Array.from({length:e},(y,b)=>({x:f[b%h],y:r+Math.floor(b/h)*i}));return{w:560,h:c,hw:104,hh:s,houses:g,square:{x:280,y:d},park:{x:96,y:122},club:{x:280,y:116},ranch:{x:458,y:120}}}function x0(e,t,n,s){return!e||e.mine||!u1()?"":`<button class="mapKnock" data-knock="${e.id}" aria-label="Knock at ${ye(e.name)} for a treat" style="left:${s(t)};top:${s(n)}"><span>🎃</span></button>`}const M0=new Map;function e2(){const e=E("street");let t=document.getElementById("candyBucket");if(!u1()){t?.remove();return}t||(t=document.createElement("div"),t.id="candyBucket",t.className="candyBucket",t.setAttribute("aria-live","polite"),e.appendChild(t));const n=h1(localStorage);t.innerHTML=`<span class="pail">🎃</span><b>${n}</b>`,t.setAttribute("aria-label",`${k1(n,"treat")} in your bucket`)}function jA(e){const{treat:t}=b9(localStorage);e2(),Xe(e),B.pop();const n=document.createElement("span");n.className="treatPop",n.textContent=t,e.appendChild(n),setTimeout(()=>n.remove(),900);const s=document.getElementById("candyBucket");s&&Xe(s),v&&v.knock(e.dataset.knock)}function fo(e=!1){if(P!=="street")return;const t=E("mapWorld"),n=qA(),s=v?n.map(h=>({id:h.id,name:h.name,style:h.style,locked:h.locked,mine:h.ownerId===v.pid,lit:!!v.players.get(h.ownerId)?.online})):yf?Array.from({length:yf},(h,g)=>({id:"fake"+g,name:["Reagan","Quinn","Chloe","Sloane","Cada","Emma","Olivia","Charlotte","Amelia","Sophia","Isabella","Mia"][g%12]+"'s House",style:g,locked:g===3,mine:g===0,lit:g%3!==1})):[null],o=UA()?FA(Math.max(1,s.length)):null;Ke=o?{w:o.w,h:o.h,portrait:!0}:{w:Zn,h:Gn,portrait:!1},document.body.classList.toggle("map-tall",!!o&&!document.body.classList.contains("phone"));const i=Xy(),r=(Ke.portrait?"P":"L")+Ke.w+"x"+Ke.h+":"+i.toFixed(3)+JSON.stringify(n)+(v?n.map(h=>(v.players.get(h.ownerId)?.online?1:0)+(id(h.id)?"u":"")).join("")+v.pid:"solo");if(!e&&r===$0&&t.querySelector("#mapFaces")){ar();return}$0=r,t.style.width=Ke.w*i+"px",t.style.height=Ke.h*i+"px",t.style.setProperty("--sc",String(i)),t.innerHTML=`<div class="mapClip">${o?K2(o.w,o.h):Y2()}</div>`;const a=t.querySelector(".mapClip");_o(a,o?"map-portrait":"map");const l=h=>h*i+"px";Pt.clear();const c=s.length;let d="",f="";if(o){const{hw:h,hh:g}=o,y=34,b=40;s.forEach((w,k)=>{const L=o.houses[k]??o.houses[0],x=w?`house:${w.id}`:"home",_=w?w.name:"My House";Pt.set(w?"house:"+w.id:"home",{x:L.x,y:L.y-g/2-8});const C=!!(w&&id(w.id)),N=L.x<o.w/2,V=N?Math.max(4,L.x-h/2-y-8):Math.min(o.w-y-4,L.x+h/2+8),F=Math.max(4,Math.min(o.h-b-4,L.y-g*.42));d+=`<button class="mapSpot mapHouse ${w?.mine||!w?"mine":""}" data-go="${x}" aria-label="${ye(_)}" style="left:${l(L.x-h/2)};top:${l(L.y-g/2)};width:${l(h)};height:${l(g)}">${Xa(w?w.style:0,{lit:w?w.lit:!0})}${w?.locked?'<span class="lockBadge">🔒</span>':""}${w?.mine||!w?'<span class="homeBadge">★</span>':""}</button>
        <button class="mapMail ${C?"up":""}" data-mail="${w?w.id:"home"}" aria-label="${ye(_)} mailbox" style="left:${l(V)};top:${l(F)};width:${l(y)};height:${l(b)}">${Wh(C)}</button>${x0(w,N?L.x+h/2-30:L.x-h/2-10,L.y+g*.12,l)}`,f+=`<div class="mapSign ${w?.mine||!w?"mine":""}" style="left:${l(L.x)};top:${l(L.y+g/2+2)}">${ye(_)}</div>`});const $=(w,k,L,x,_,C,N,V,F)=>{d+=`<button class="mapSpot ${w}" data-go="${k}" aria-label="${L}" style="left:${l(_-N/2)};top:${l(C-V/2)};width:${l(N)};height:${l(V)}">${x}</button>`,f+=`<div class="mapSign place" style="left:${l(_)};top:${l(C+F)}">${L==="The Park"?"Park":L==="Rainbow Ranch"?"Rainbow Ranch":"Clubhouse"}</div>`};$("mapPark","park","The Park",dh,o.park.x,o.park.y,148,126,68),$("mapRanch","ranch","Rainbow Ranch",fh,o.ranch.x,o.ranch.y,156,128,72),$("mapClub","gameroom","The Clubhouse",ph,o.club.x,o.club.y,146,120,68),Pt.set("park",{x:o.park.x,y:o.park.y-78}),Pt.set("ranch",{x:o.ranch.x,y:o.ranch.y-80}),Pt.set("barn",{x:o.ranch.x,y:o.ranch.y+8}),Pt.set("gameroom",{x:o.club.x,y:o.club.y-74}),Pt.set("square",o.square);const m=[{x:o.park.x,y:o.park.y,r:90},{x:o.ranch.x,y:o.ranch.y,r:96},{x:o.club.x,y:o.club.y,r:88},{x:o.square.x,y:o.square.y,r:70},...o.houses.map(w=>({x:w.x,y:w.y,r:78}))],u=o.w/2;a.insertAdjacentHTML("beforeend",ch(m,(w,k)=>Math.abs(w-u)<34,o.w,o.h)+ew(o.w,o.h,m)+d+'<div class="mapFaces" id="mapFaces"></div>')}else{const h=t.querySelector("#mapRoad"),g=h.getTotalLength(),y=Array.from({length:160},(k,L)=>h.getPointAtLength(g*L/159)),b=(k,L)=>y.some(x=>Math.hypot(x.x-k,x.y-L)<50),$=wf(),m=c>8?80:94,u=m*300/320,w=t2(h,c,$);s.forEach((k,L)=>{const x=w[L],_=k?`house:${k.id}`:"home",C=k?k.name:"My House";Pt.set(k?"house:"+k.id:"home",{x:x.x,y:x.y-u/2-4});const N=!!(k&&id(k.id)),V=34,F=40,re=14/i,be=Math.max(4,Math.min(Zn-V-4,x.x+m/2+re)),ve=Math.max(4,Math.min(Gn-F-4,x.y-u*.22));d+=`<button class="mapSpot mapHouse ${k?.mine||!k?"mine":""}" data-go="${_}" aria-label="${ye(C)}" style="left:${l(x.x-m/2)};top:${l(x.y-u/2)};width:${l(m)};height:${l(u)}">${Xa(k?k.style:0,{lit:k?k.lit:!0})}${k?.locked?'<span class="lockBadge">🔒</span>':""}${k?.mine||!k?'<span class="homeBadge">★</span>':""}</button>
        <button class="mapMail ${N?"up":""}" data-mail="${k?k.id:"home"}" aria-label="${ye(C)} mailbox" style="left:${l(be)};top:${l(ve)};width:${l(V)};height:${l(F)}">${Wh(N)}</button>${x0(k,Math.max(4,x.x-m/2-40/i),x.y-u*.05,l)}`,f+=`<div class="mapSign ${k?.mine||!k?"mine":""}" style="left:${l(x.x)};top:${l(x.y+u/2-2)}">${ye(C)}</div>`}),d+=`<button class="mapSpot mapPark" data-go="park" aria-label="The Park" style="left:${l(ls.x-100)};top:${l(ls.y-85)};width:${l(200)};height:${l(170)}">${dh}</button>`,f+=`<div class="mapSign place" style="left:${l(ls.x)};top:${l(ls.y+70)}">Park</div>`,d+=`<button class="mapSpot mapRanch" data-go="ranch" aria-label="Rainbow Ranch" style="left:${l(wn.x-110)};top:${l(wn.y-90)};width:${l(220)};height:${l(180)}">${fh}</button>`,f+=`<div class="mapSign place" style="left:${l(wn.x)};top:${l(wn.y+78)}">Rainbow Ranch</div>`,d+=`<button class="mapSpot mapClub" data-go="gameroom" aria-label="The Clubhouse" style="left:${l(cs.x-95)};top:${l(cs.y-78)};width:${l(190)};height:${l(156)}">${ph}</button>`,f+=`<div class="mapSign place" style="left:${l(cs.x)};top:${l(cs.y+82)}">Clubhouse</div>`,Pt.set("park",{x:ls.x,y:ls.y-60}),Pt.set("ranch",{x:wn.x-30,y:wn.y-60}),Pt.set("barn",{x:wn.x+10,y:wn.y+10}),Pt.set("gameroom",{x:cs.x,y:cs.y-52}),a.insertAdjacentHTML("beforeend",ch($,b)+d+'<div class="mapFaces" id="mapFaces"></div>')}t.insertAdjacentHTML("beforeend",f),e2(),ar(),QA(i),ar()}const wf=()=>[{x:ls.x,y:ls.y,r:115},{x:wn.x,y:wn.y,r:125},{x:vn.x,y:vn.y,r:100},{x:cs.x,y:cs.y,r:90}];function t2(e,t,n){const s=e.getTotalLength(),o=[];for(let i=0;i<t;i++){const r=t===1?.2:.05+.75*i/(t-1),a=e.getPointAtLength(s*r),l=e.getPointAtLength(Math.min(s,s*r+3));let c=-(l.y-a.y),d=l.x-a.x;const f=Math.hypot(c,d)||1;c/=f,d/=f;const h=[1,-1].map(b=>({x:a.x+c*72*b,y:a.y+d*72*b})).map(b=>({...b,score:Math.min(...n.map($=>Math.hypot($.x-b.x,$.y-b.y)-$.r),b.x-50,Zn-50-b.x,b.y-60,Gn-40-b.y)})),g=i%2?h:[h[1],h[0]],y=g[0].score>0||g[0].score>=g[1].score?g[0]:g[1];y.x=Math.max(60,Math.min(Zn-60,y.x)),y.y=Math.max(62,Math.min(Gn-72,y.y)),n.push({x:y.x,y:y.y,r:70}),o.push({x:y.x,y:y.y})}return o}window.__mapFake=e=>{yf=e,fo(!0)};window.__mapLayout=e=>{const t=document.querySelector("#mapRoad");if(!t)return null;const n=t2(t,e,wf());let s=1e9,o=1e9,i=!0;return n.forEach((r,a)=>{n.forEach((l,c)=>{c>a&&(s=Math.min(s,Math.hypot(r.x-l.x,r.y-l.y)))}),wf().forEach(l=>{o=Math.min(o,Math.hypot(r.x-l.x,r.y-l.y)-l.r)}),(r.x<55||r.x>Zn-55||r.y<60||r.y>Gn-70)&&(i=!1)}),{n:e,minHouse:s,minSpot:o,inside:i}};function n2(e){return e.where==="house"&&e.houseId?{kind:"house",houseId:e.houseId,room:e.room}:e.where==="park"||e.where==="ranch"||e.where==="barn"||e.where==="gameroom"?{kind:e.where}:{kind:"square"}}const ZA=e=>e.kind==="house"?"house:"+e.houseId:e.kind;function ar(){const e=document.getElementById("mapFaces");if(!e||P!=="street")return;const t=Xy(),n=new Set,s=[];if(v){const i=[...v.presence.entries()],r=we();r&&i.push([v.pid,r]);for(const[a,l]of i){const c=v.players.get(a);c&&s.push({key:a,look:c.look,name:c.nickname,mine:a===v.pid,place:n2(l)})}}else{const i=ne.get().characters[0];i&&s.push({key:"solo",look:Pr(i),name:"You",mine:!0,place:{kind:"square"}})}const o=new Map;for(const i of s){const r=ZA(i.place);o.has(r)||o.set(r,[]),o.get(r).push(i)}for(const[i,r]of o)r.sort((a,l)=>a.mine?-1:l.mine?1:a.name.localeCompare(l.name)),r.forEach((a,l)=>{let c,d;const f=Pt.get("square")??{x:vn.x,y:vn.y};if(i==="square")if(Ke.portrait){const m=Math.floor(l/3),u=l%3,w=Math.min(3,r.length-m*3);c=f.x+(u-(w-1)/2)*176,d=f.y+m*112}else if(r.length===1)c=vn.x,d=vn.y;else{const b=-Math.PI/2+l*(Math.PI*2/r.length);c=vn.x+Math.cos(b)*78,d=vn.y+Math.sin(b)*78}else{const b=Pt.get(i)??f,$=Ke.portrait?2:3,m=Ke.portrait?150:64,u=Math.floor(l/$),w=l%$,k=Math.min($,r.length-u*$);c=b.x+(w-(k-1)/2)*m,d=b.y-u*(Ke.portrait?108:64)}Ke.portrait&&(c=Math.max(100,Math.min(Ke.w-100,c)),d=Math.max(48,Math.min(Ke.h-84,d))),{fx:c,fy:d}=YA(c,d,t),n.add(a.key);let h=e.querySelector(`.mapFace[data-pid="${a.key}"]`);h||(h=document.createElement("button"),h.className="mapFace "+(a.mine?"mine":"other"),h.dataset.pid=a.key,h.setAttribute("aria-label",a.mine?"You":a.name),e.appendChild(h));const g=JSON.stringify(a.look)+a.name;if(h.dataset.look!==g){const b=h.querySelector(".bubble");h.innerHTML=`<span class="face">${Mf(At(a.look))}</span><span class="fname">${ye(a.mine?"You":a.name)}</span>`,b&&h.appendChild(b),h.dataset.look=g}h.dataset.place=i;const y=Ke.portrait?62:46;h.style.left=(c-y/2)*t+"px",h.style.top=(d-y/2)*t+"px",h.style.width=h.style.height=y*t+"px"});e.querySelectorAll(".mapFace").forEach(i=>{n.has(i.dataset.pid)||i.remove()}),Po()}const GA=54;function YA(e,t,n){const s=document.querySelector("#mapWorld .mapFaces");if(!s)return{fx:e,fy:t};const o=s.getBoundingClientRect(),i=[...document.querySelectorAll("#mapWorld .mapMail, #mapWorld .mapKnock")].map(g=>g.getBoundingClientRect()).filter(g=>g.width>0).map(g=>({x:(g.left+g.width/2-o.left)/n,y:(g.top+g.height/2-o.top)/n})),r=GA/n,a=(g,y)=>!i.some(b=>Math.abs(b.x-g)<r&&Math.abs(b.y-y)<r);if(a(e,t))return{fx:e,fy:t};const l=r+.5,c=[e,...i.flatMap(g=>[g.x-l,g.x+l])],d=[t,...i.flatMap(g=>[g.y-l,g.y+l])];let f=null,h=1e9;for(const g of c)for(const y of d){if(g<24/n||g>Ke.w-24/n||y<24/n||y>Ke.h-24/n||!a(g,y))continue;const b=Math.hypot(g-e,y-t);b<h&&(h=b,f={fx:g,fy:y})}return f&&(e=f.fx,t=f.fy),{fx:e,fy:t}}function Up(){E("mapWorld").classList.remove("zoomIn")}function s2(e,t){Up(),B.swish(),KA(e)}function Fr(e){Ln()||(e.classList.remove("sceneIn"),e.offsetWidth,e.classList.add("sceneIn"),setTimeout(()=>e.classList.remove("sceneIn"),260))}function KA(e){e.kind==="house"?r2(e.houseId,e.room):e.kind==="home"?i2():e.kind==="park"?aP():e.kind==="ranch"?Er(!1):e.kind==="barn"?Er(!0):e.kind==="gameroom"&&cP()}function XA(e){const t=v?.presence.get(e);if(!v||!t)return;const n=n2(t),s=v.players.get(e)?.nickname??"your friend";if(n.kind==="square"){X(`${s} is on the map too! 👋`),B.pop();return}document.querySelector(`#mapFaces .mapFace[data-pid="${e}"]`),s2(n),setTimeout(()=>{const o=we();if(!o||!v)return;const i=t.x+(t.x>300?-110:110);if(n.kind==="house"&&o.where==="house")nt({...o,x:i,y:t.y}),kt(),Vr(i-Y/2);else if((n.kind==="park"||n.kind==="ranch"||n.kind==="barn")&&o.where===n.kind){pn({...o,x:i,y:Math.max(uo,Math.min(Kn,t.y)),flip:i>t.x});const r=n.kind==="park"?Fs():gn(),a=E(n.kind==="park"?"parkScroll":"ranchScroll");requestAnimationFrame(()=>{a.scrollLeft=t.x*r-a.clientWidth/2,ht()})}else if(n.kind==="gameroom"&&o.where==="gameroom"){const r=hi();r||pn({where:"gameroom",x:i,y:Math.max(uo,Math.min(Kn,t.y)),flip:i>t.x});const a=Us(),l=E("grScroll"),c=r?.x??t.x;requestAnimationFrame(()=>{l.scrollLeft=c*a-l.clientWidth/2,ht()})}X(`You found ${s}! 💕`)},420)}function id(e){if(!v)return!1;const t=v.houses.get(e);return!!t&&t.meta.ownerId===v.pid&&If(t.confirmed.mailbox)>0}let ba=0;function o2(){cy();const e=document.getElementById("mailCue"),t=v?.myHouseId()??"",n=v&&t?If(v.houses.get(t)?.confirmed.mailbox):0;if(!v||P!=="street"||n<=0){n<=0&&(ba=0),e?.classList.remove("show");return}ba!==n&&(ba=n,e?.classList.add("show"),window.setTimeout(()=>{ba===n&&e?.classList.remove("show")},8e3))}function fc(){const e=v?.myHouseId()??"",t=v&&e?If(v.houses.get(e)?.confirmed.mailbox):0,n=E("menuBadge");n.textContent=t>9?"9+":String(t),n.classList.toggle("on",t>0);const s=document.getElementById("mailNew");s&&(s.textContent=t>0?t===1?"1 new":t+" new":"",s.classList.toggle("on",t>0));const o=v?v.presence.size:0,i=E("mapBadge");i.textContent=o>9?"9+":String(o),i.classList.toggle("on",o>0),E("btnMap").setAttribute("aria-label",o>0?`Map, ${k1(o,"friend")} online`:"Map");const r=dc(),a=E("chatBadge");a.textContent=r>9?"9+":String(r),a.classList.toggle("on",r>0)}function vl(e){e&&document.querySelectorAll(".toast").forEach(t=>t.remove()),E("menuPop").classList.toggle("hidden",!e),E("btnMenu").setAttribute("aria-expanded",e?"true":"false"),E("btnPhoto").classList.toggle("ok",P==="house"),e&&fc(),JA()}E("btnPhoto").addEventListener("click",()=>{vl(!1),requestAnimationFrame(()=>requestAnimationFrame(()=>{h9(Z,()=>B.click())}))});function JA(){const e=E("houseTag");if(e.style.top="",!e.classList.contains("show")||E("menuPop").classList.contains("hidden"))return;const t=document.querySelector(".menuCard");if(!t)return;const n=E("stageWrap").getBoundingClientRect(),s=t.getBoundingClientRect(),o=e.getBoundingClientRect();if(!(o.top<s.bottom-2&&o.bottom>s.top+2&&o.left<s.right-2&&o.right>s.left+2))return;const r=s.bottom-n.top+8;r+o.height<n.height-8?e.style.top=r+"px":e.style.top=Math.max(8,n.height-o.height-10)+"px"}E("btnMenu").addEventListener("click",()=>{vl(E("menuPop").classList.contains("hidden")),B.click()});E("menuPop").addEventListener("click",e=>{const t=e.target;if(t.id==="menuPop"||t.closest("#menuClose")){vl(!1);return}t.closest(".menuRow")&&vl(!1)});E("btnStudio").addEventListener("click",()=>Ay());E("btnMail").addEventListener("click",()=>{const e=v?.myHouseId();e?Qp(e):X("Join a street to send letters!")});E("secrets").addEventListener("click",()=>{if(P!=="house"){X("Surprises are hiding in your house!");return}Pe.isPlay()&&E("modeDecorate").click(),Vt="secrets",Zt(),X("Surprises are in your drawer!")});function Qp(e){if(!v||e==="home"||!v.houses.has(e)){X("Join a street to send letters!");return}const t=v.houses.get(e);Oa.open(e,t.meta.name,t.meta.ownerId===v.pid,t.confirmed.mailbox?.letters??[]),B.click()}E("mapWorld").addEventListener("click",e=>{const t=e.target;if(P!=="street")return;const n=t.closest(".mapKnock");if(n){jA(n);return}const s=t.closest(".mapMail");if(s){Qp(s.dataset.mail||"home");return}const o=t.closest(".mapFace");if(o){o.classList.contains("mine")?(Xe(o),B.pop(),X("That's you! Tap a place to go there")):XA(o.dataset.pid);return}const i=t.closest("[data-go]");if(!i)return;const r=i.dataset.go;s2(r.startsWith("house:")?{kind:"house",houseId:r.slice(6)}:{kind:r})});function Ro(){Up(),L1(),E("street").classList.add("hidden"),E("park").classList.add("hidden"),E("ranch").classList.add("hidden"),E("gameroom").classList.add("hidden"),Ca()?.close(),E("chatTray").classList.add("hidden"),E("sheet").classList.add("hidden")}function Ko(){Up(),qe=null,Ot=[],Ze=!1,v?nt({where:"street",x:600,y:540,flip:!1}):qt=null,Ro(),P="street",E("street").classList.remove("hidden"),E("streetTitle").textContent=v?"Our Neighborhood":"My Map",En(),fo(!0);const e=E("mapWorld");e.style.transformOrigin="50% 50%",e.classList.remove("zoomIn","mapIn"),Ln()||(e.offsetWidth,e.classList.add("mapIn")),B.swish()}function i2(){if(v){const e=v.myHouseId();e&&v.houses.has(e)&&r2(e);return}Ro(),P="house",qt=null,Pe.sync(!0),En(),Eo(),Fr(E("stageWrap")),B.sparkle(),Ds()}function r2(e,t="living"){if(!v||!v.houses.has(e))return;me=e,P="house",Ze=!1,Pe.sync(e===v.myHouseId());let n=dl.get(e);n||(n=E4(v,e,{get:()=>ne.get().soundOn,set:s=>ne.dispatch({type:"settings/sound",on:s})}),dl.set(e,n)),n.dispatch({type:"room/switch",room:t});{const s=Wp(e,t,{x:900+Math.random()*300,y:540});nt({where:"house",houseId:e,room:t,x:s.x,y:s.y,flip:!1})}Ro(),Yy(n),Fr(E("stageWrap")),B.sparkle(),Ds()}function Np(){v?.close(),v=null,dl=new Map,P="house",me="",qt=null,qe=null,Ot=[],Ze=!1,E("elsewhere").classList.add("hidden"),Ro(),Pe.sync(!0),Yy(ne),En()}E("btnMap").addEventListener("click",()=>{if(P==="street"){B.pop();return}Ko()});E("btnHome").addEventListener("click",()=>{if(P==="house"&&(!v||me===v.myHouseId())){B.pop();return}i2()});E("phoneOk").addEventListener("click",()=>{E("phoneNote").classList.add("hidden"),B.click()});E("elsewhereGo").addEventListener("click",()=>{B.click(),v?.connect()});E("btnSolo").addEventListener("click",()=>{Np(),X("Playing in your own house 🏠")});window.addEventListener("resize",()=>{P==="street"&&fo(!0),P==="park"&&jp(),P==="ranch"&&eh(),P==="gameroom"&&bp(),ht()});function qp(e){v=e,dl=new Map,e.on("players",()=>{v===e&&(P==="street"?fo():P==="park"?So():P==="ranch"?(Ss(),nh()):P==="gameroom"?or():(kt(),En()),Mr==="dress"&&bn())}),e.on("houses",()=>{v===e&&(P==="street"?fo():P==="house"&&!e.houses.has(me)&&(X("That house is gone now"),Ko()))}),e.on("houseMeta",n=>{v!==e||n!==me||P!=="house"||(je=null,En(),Bt(S.get()),Zt(),gt()||E("sheet").classList.add("hidden"))}),e.on("pres",()=>{v===e&&(P==="street"?ar():P==="park"?So():P==="ranch"?Ss():P==="gameroom"?or():kt())}),e.on("art",(n,s)=>{if(!(v!==e||!s||typeof s!="object")){for(const[o,i]of Object.entries(s)){q1(o,i);const r=za.get(o);r&&(za.delete(o),P==="house"&&r.houseId===me&&Iy(r.room,o,r.frame,r.x))}P==="house"&&n===me&&Bt(S.get())}}),e.on("artFail",(n,s,o)=>{v===e&&(za.delete(s),o==="full"?X("Your walls are full of art! Take one down to hang a new one."):o==="streetfull"?X("The street is full of art! Take one down to hang a new one."):o==="slow"?X("So much art! Wait a moment, then hang it again."):o==="locked"&&X("This house is closed right now. Paint at home!"))}),e.on("ranch",()=>{v===e&&P==="ranch"&&yc(!0)}),e.on("ranchFail",n=>{v===e&&vf(n)}),e.on("noride",()=>{if(v!==e)return;const n=we();if(n?.ride!==void 0){const{ride:s,...o}=n;nt(o),Ss()}X("Someone is riding that horse!")}),e.on("fx",(n,s)=>{v===e&&PP(n,s)}),e.on("bubble",(n,s)=>{v===e&&WA(n,s)}),e.on("knocked",(n,s)=>{if(v!==e)return;const o=Date.now();(M0.get(s)??0)>o-2e4||(M0.set(s,o),X(v9(s)))}),e.on("sayFail",n=>X(n==="presetsOnly"?"Typing is off. Pick a bubble!":Vl[n]||"Couldn't send that. Try again!")),e.on("mailbox",()=>{v===e&&(P==="street"&&fo(!0),o2(),Oa.refresh(),fc())}),e.on("mailFail",n=>{v===e&&Oa.fail(n)}),e.on("settings",()=>{v===e&&(E("chatTray").classList.contains("hidden")||Ky(),Oa.refresh())}),e.on("removed",()=>{X("A grown-up took this iPad off the street");const n=e.cfg;Nn({url:n.url,code:n.code,id:n.id,parentKey:n.parentKey}),Np()}),e.on("status",n=>{v===e&&(document.body.classList.toggle("reconnecting",n!=="online"&&!e.replaced),(n==="online"||n==="connecting")&&E("elsewhere").classList.add("hidden"))}),e.on("replaced",()=>{v===e&&E("elsewhere").classList.remove("hidden")}),e.on("table",()=>{if(v===e){if(P==="gameroom"){const n=hi(),s=we();n&&s?.where==="gameroom"&&Math.hypot(s.x-n.x,s.y-n.y)>40&&nt({where:"gameroom",x:n.x,y:Math.max(uo,Math.min(Kn,n.y)),flip:s.flip}),or()}Ca()?.refresh()}}),e.on("tblFail",(n,s)=>{v===e&&Ca()?.fail(n,s)}),e.on("welcome",()=>{if(v===e)if(P==="street")fo(!0);else if(P==="park"||P==="ranch"){const n=we();n&&nt(n),P==="park"?jp():eh(),ht()}else if(P==="gameroom"){const n=we();n&&nt(n),bp(),ht(),Ca()?.refresh()}else e.houses.has(me)?Eo():Ko()}),e.on("reset",(n,s,o)=>{if(v!==e)return;const i=yE(s,o);i&&X(i)});const t=bE(5e3);e.on("act",(n,s,o,i)=>{if(v!==e||P!=="house"||n!==me||!o||o===e.pid||s.type!=="item/move"&&s.type!=="item/delete"||s.room!==S.get().currentRoom||!t(o+":"+s.id))return;const r=wE(e.players.get(o)?.nickname??"",s,ce[i]?.name??"");r&&X(r,2e3)}),Ko()}async function eP(){En();const e=Ql(),t=ei();if(!e||!t?.token||t.url!==e)return;const n=new Nl(t),s=await n.connect();s==="ok"?qp(n):(n.close(),s!=="closed"&&X("Couldn't reach the street. Playing at home!"))}function nn(e,t,n=""){const s=document.createElement("div");s.className="sheet hoodSheet "+n,s.innerHTML=`<div class="card">${e}</div>`,document.body.appendChild(s),B.swish();const o=()=>s.remove();return s.addEventListener("click",i=>{const r=i.target;if(r===s||r.closest('[data-m="close"]'))return o();t(r,o,s)}),{root:s,close:o}}const sn='<button class="close" data-m="close">✕</button>';E("btnHood").addEventListener("click",()=>tP());function tP(){const e=Ql();if(!e){nn(`${sn}<h2>Neighborhood</h2><p class="hint">The street isn't open yet. Ask a grown-up to set it up!</p>`,()=>{});return}const t=ei()?.url===e?ei():null;nn(`${sn}<h2>Neighborhood</h2><div class="bigBtns">
      ${t?.token?`<button class="big go" data-m="go">${Ut.street}<span>Go to my street</span></button>`:`<button class="big go" data-m="join">${Ut.street}<span>Join a friend's street</span></button>`}
      <button class="big grown" data-m="create">${Ut.shield}<span>${t?.parentKey?"Grown-ups":"Grown-ups: start a street"}</span></button></div>`,async(n,s)=>{const o=n.closest("[data-m]")?.dataset.m;if(o==="go"){s();const i=new Nl(t),r=await i.connect();r==="ok"?qp(i):(i.close(),X(r.startsWith("badtoken")?"Let's join again. Tap your name!":"Couldn't reach the street. Try again!"))}o==="join"&&(s(),lr(e)),o==="create"&&(s(),await Og()&&(t?.parentKey?pc():nP(e)))})}async function nP(e){let t;try{t=await v4(e)}catch{X("Couldn't create a street right now");return}Nn({url:e,code:t.code,id:t.id,parentKey:t.parentKey}),nn(`${sn}<h2>Your street is ready!</h2><p class="hint">Kids join with this code (you can pick your own on the grown-up screen):</p><div class="code" id="newCode">${t.code}</div>
    <p class="hint small">Grown-up key (keep it private; it opens the grown-up screen on another device):<br><b class="key" id="parentKey">${t.parentKey}</b></p>
    <div class="bigBtns"><button class="big grown" data-m="setup">${Ut.shield}<span>Add kids' names &amp; code</span></button>
    <button class="big go" data-m="joinhere">${Ut.street}<span>Join on this iPad</span></button></div>`,(n,s)=>{n.closest('[data-m="joinhere"]')&&(s(),Fp(e,t.code)),n.closest('[data-m="setup"]')&&(s(),pc())})}function lr(e,t=""){const n=nn(`${sn}<h2>Join a street</h2><p class="hint">Type the code a grown-up gave you</p>
    <form id="codeForm" class="codeForm"><input id="codeInput" maxlength="${Zf}" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="CODE"/><button type="submit" class="go">Next</button></form>
    <p class="err">${ye(t)}</p>`,()=>{}),s=n.root.querySelector("#codeInput");setTimeout(()=>s.focus(),50),s.addEventListener("input",()=>{s.value=ja(s.value)}),n.root.querySelector("#codeForm").addEventListener("submit",o=>{o.preventDefault();const i=ja(s.value);if(!$v(i)){n.close(),lr(e,"Hmm, that code doesn't look right. Check it and try again!");return}n.close(),Fp(e,i)})}async function Fp(e,t,n=""){let s;try{s=await k4(e,t)}catch{lr(e,"Couldn't reach the street. Try again!");return}if("slow"in s){lr(e,"Too many tries. Ask a grown-up and try again in a few minutes.");return}if(!s.exists){lr(e,"Hmm, we couldn't find that street. Check the code with a grown-up.");return}window.__lastLookupId=s.id,sP(e,t,s.id,s.roster,n)}function sP(e,t,n,s,o=""){if(s.length){nn(`${sn}<h2>Who are you?</h2>${o?`<p class="err">${ye(o)}</p>`:s.every(i=>i.claimed)?`<p class="err" id="allSignedIn">${vE}</p>`:'<p class="hint">Tap your name</p>'}<div class="nicks roster">${s.map((i,r)=>`<button data-nick="${r}" ${i.claimed?"disabled":""}>${ye(i.name)}${i.claimed?"<small>signed in</small>":""}</button>`).join("")}</div>
      <p class="hint small">Not on the list? Ask a grown-up to add your name.</p>`,(i,r)=>{const a=i.closest("[data-nick]");if(!a||a.disabled)return;r();const l=s[+a.dataset.nick];l.hasHouse?a2(e,t,n,l.name,void 0):L0(e,t,n,l.name)},"wide");return}nn(`${sn}<h2>Pick your street name</h2>${o?`<p class="err">${ye(o)}</p>`:""}<div class="nicks">${Ph.map((i,r)=>`<button data-nick="${r}">${ye(i)}</button>`).join("")}</div>`,(i,r)=>{const a=i.closest("[data-nick]");a&&(r(),L0(e,t,n,Ph[+a.dataset.nick]))},"wide")}function L0(e,t,n,s){nn(`${sn}<h2>Hi, ${ye(s)}!</h2><p class="hint">What should your house on the street be?</p>
    <div class="bigBtns"><button class="big go" data-m="bring">${Xa(2)}<span>Bring my house</span></button>
    <button class="big" data-m="fresh">${Xa(5)}<span>Start a new one</span></button></div>`,(o,i)=>{const r=o.closest("[data-m]")?.dataset.m;r&&(i(),a2(e,t,n,s,r==="bring"))})}function oP(e,t){const n=e.myHouseId();if(!n)return;let s=0;for(const o of Ty(t)){const i=jS(o);i&&s++<ji&&e.saveArt(n,o,i)}s>ji&&X(`Your first ${ji} paintings came along. The rest stay safe on this iPad!`)}async function a2(e,t,n,s,o){const i=ne.get(),r=i.characters[0],a=Pr(r??{});let l;if(o&&(l=i,r)){const{reduce:y}=await Ws(()=>p(()=>Promise.resolve().then(()=>Yb),void 0));l=y(i,{type:"char/delete",id:r.id})}const c=ei(),d={url:e,code:t,id:n,parentKey:c?.id===n||c?.code===t?c.parentKey:void 0},f=i.dog?{name:i.dog.name,breed:i.dog.breed}:null,h=new Nl(d),g=await h.connect({nickname:s,look:a,house:l,dog:f});if(g==="ok"){Nn(h.cfg),qp(h),X(`Welcome to the street, ${s}!`),l&&oP(h,l),K7()&&(X7(),He=bt,li("dress"));return}h.close(),g.startsWith("nickname")?Fp(e,t,g.endsWith("notOnList")?"That name is not on the list anymore.":"That name is already signed in on another iPad. Ask a grown-up!"):X(g==="full"?"That street is full right now. Try again later!":"Couldn't join right now. Try again in a minute!")}E("btnParent").addEventListener("click",async()=>{await Og()&&pc()});const iP={codeTaken:"That code is already used by another street. Try adding a number!",badCode:"Codes are 4–16 letters or numbers.",badName:"Use a first name only (letters).",rosterFull:`Up to ${xv} names.`,nameInUse:"Remove that player first.",codeFixed:"This street's code can't be changed."};async function pc(){const e=ei();if(!e)return;if(!e.parentKey){const l=nn(`${sn}<h2>Grown-up key</h2><p class="hint">Enter the key you got when the street was made</p><form id="keyForm" class="codeForm"><input id="keyInput" autocomplete="off" spellcheck="false"/><button class="go">OK</button></form>`,()=>{});l.root.querySelector("#keyForm").addEventListener("submit",c=>{c.preventDefault(),e.parentKey=l.root.querySelector("#keyInput").value.trim(),Nn(e),v&&(v.cfg.parentKey=e.parentKey),l.close(),pc()});return}let t=v;t||(t=new Nl({...e,token:void 0}),await t.connect());const n=t,s=l=>r.root.querySelector(l).value;let o=[];const i=l=>{const c=l.trim().replace(/\s+/g," "),d=o.find(f=>f.toLowerCase()===c.toLowerCase());if(d){X(kE(d));return}n.parent({op:"rosterAdd",name:l})},r=nn(`${sn}<h2>Grown-up screen</h2><div id="parentBody"><p class="hint">Loading…</p></div>`,async l=>{const c=l.closest("[data-p]");if(!c)return;const d=c.dataset.p;if(d==="free"&&n.parent({op:"freeChat",on:c.dataset.on!=="1"}),d==="freeMail"&&n.parent({op:"freeMail",on:c.dataset.on!=="1"}),d==="rename"&&n.parent({op:"rename",houseId:c.dataset.hid,name:s(`input[data-hid="${c.dataset.hid}"]`)}),d==="add"&&i(c.dataset.name??s("#rosterInput")),d==="unname"&&n.parent({op:"rosterRemove",name:c.dataset.name}),d==="unclaim"){if(c.dataset.sure!=="1"){c.dataset.sure="1",c.textContent="Tap again";return}n.parent({op:"unclaim",name:c.dataset.name})}if(d==="setcode"&&n.parent({op:"setCode",code:s("#codeEdit")}),d==="remove"){if(c.dataset.sure!=="1"){c.dataset.sure="1",c.textContent="Tap again to remove";return}n.parent({op:"remove",pid:c.dataset.pid})}if(d==="mailClear"||d==="mailClearAll"){if(c.dataset.sure!=="1"){c.dataset.sure="1",c.textContent=d==="mailClearAll"?"Tap again to clear every mailbox":c.dataset.id?"Tap again":"Tap again to clear this mailbox";return}d==="mailClearAll"?n.parent({op:"mailClearAll"}):n.parent({op:"mailClear",houseId:c.dataset.hid,...c.dataset.id?{id:c.dataset.id}:{}})}if(d==="leave"){if(c.dataset.sure!=="1"){c.dataset.sure="1",c.textContent="Tap again: forget this street here";return}Nn(null),r.close(),Np(),X("This iPad left the street")}},"wide parent");r.root.addEventListener("submit",l=>{l.preventDefault();const c=l.target.id;c==="rosterForm"&&i(s("#rosterInput")),c==="codeForm2"&&n.parent({op:"setCode",code:s("#codeEdit")})});const a=l=>{const c=new Date(l);return Number.isFinite(c.getTime())?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][c.getMonth()]+" "+c.getDate()+", "+c.getFullYear():""};n.on("parentInfo",l=>{const c=r.root.querySelector("#parentBody");if(!c)return;const d=ei();d&&d.code!==l.code&&(d.code=l.code,Nn(d)),n.cfg.code=l.code;const f=l.roster??[];o=f.map(w=>w.name);const h=new Set(f.map(w=>w.name.toLowerCase())),g=Mv.filter(w=>!h.has(w.toLowerCase())),y=f[0]?.name??"Reagan",b=Array.isArray(l.mail)?l.mail:[],$=b.some(w=>w.letters&&w.letters.length),m=xg(l.settings),u=b.map(w=>`<div class="pMailHouse"><div class="pMailName">${ye(w.name||"House")}</div>${(w.letters||[]).slice().reverse().map(k=>`<div class="pLetter"><b>${ye(k.from)}</b><span class="pWhen">${ye(a(k.at))}</span><p>${ye(k.text)}</p><button type="button" class="danger" data-p="mailClear" data-hid="${ye(w.houseId)}" data-id="${ye(k.id)}">Clear</button></div>`).join("")||'<p class="hint">No letters.</p>'}${(w.letters||[]).length?`<button type="button" class="danger" data-p="mailClear" data-hid="${ye(w.houseId)}">Clear this mailbox</button>`:""}</div>`).join("");c.innerHTML=`${l.note?`<p class="err" id="pNote">${ye(iP[l.note]??l.note)}</p>`:""}
      <div class="pRow"><div><div class="label">Invite code</div><div class="code small" id="pCode">${ye(l.code)}</div></div>
        <div><div class="label">Free typing</div><button class="toggle ${l.settings.freeChat?"on":""}" data-p="free" data-on="${l.settings.freeChat?1:0}" id="pFree">${l.settings.freeChat?"On":"Off (presets only)"}</button><p class="hint small">Chat bubbles. Off means preset phrases only.</p></div>
        <div><div class="label">Let kids type their own letters</div><button class="toggle ${m?"on":""}" data-p="freeMail" data-on="${m?1:0}" id="pFreeMail">${m?"On":"Off (presets only)"}</button><p class="hint small">Letters only. Off means preset phrases only.</p></div></div>
      <div class="label">Letters</div><div id="parentMail">${u||'<p class="hint">No letters right now.</p>'}${$?'<button type="button" class="danger" data-p="mailClearAll" id="mailClearAll">Clear every mailbox</button>':""}</div>
      <form class="pAdd" id="codeForm2"><input id="codeEdit" maxlength="${Zf}" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="e.g. ${ye(ja(y))}7"/><button data-p="setcode" type="button">Use this code</button></form>
      <p class="hint small">Tip: a word plus a number (like ${ye(ja(y))}7) is easy to remember and harder to guess. Not case-sensitive.</p>
      <div class="label">Kids' names (sign-in list)</div>
      <div class="roster">${f.map(w=>`<span class="rName ${w.claimed?"claimed":""}"><b>${ye(w.name)}</b>${w.claimed?`<i>signed in</i><button data-p="unclaim" data-name="${ye(w.name)}">Reset</button>`:w.hasHouse?"<i>not signed in</i>":`<button class="x" data-p="unname" data-name="${ye(w.name)}" aria-label="Remove name">×</button>`}</span>`).join("")||'<p class="hint">No names yet: kids pick a fun nickname instead.</p>'}</div>
      <form class="pAdd" id="rosterForm"><input id="rosterInput" maxlength="20" autocomplete="off" placeholder="First name"/><button data-p="add" type="button">Add</button></form>
      ${g.length?`<div class="sugg">${g.map(w=>`<button data-p="add" data-name="${w}">+ ${w}</button>`).join("")}</div>`:""}
      <div class="label">Houses</div>${l.houses.map(w=>`<div class="pHouse"><input data-hid="${w.id}" value="${ye(w.name)}" maxlength="24"/><button data-p="rename" data-hid="${w.id}">Rename</button></div>`).join("")||'<p class="hint">No houses yet.</p>'}
      <div class="label">Players</div>${l.players.map(w=>`<div class="pPlayer"><span class="dot ${w.online?"on":""}"></span>${ye(w.nickname)}<button class="danger" data-p="remove" data-pid="${w.pid}">Remove</button></div>`).join("")||'<p class="hint">Nobody has joined yet.</p>'}
      <p class="hint small">Letters stay on the server for up to 30 days. They are filtered, and only a first name is stored. You can clear them here, or turn off “Let kids type their own letters” so new letters use preset phrases. Chat bubbles are only relayed to kids standing nearby and are not saved. No emails or last names. "Reset" signs a name out of its iPad so it can sign in again on another one (her house stays).</p>
      <button class="danger wideBtn" data-p="leave">Forget this street on this device</button>`}),n.on("error",l=>{l==="badkey"&&(X("That grown-up key didn't work"),e.parentKey=void 0,Nn(e),r.close())}),n.parent({op:"info"})}let qt=null;function Fs(){return E("park").clientHeight/np}const rP=()=>{const e=ne.get();return e.characters.find(t=>t.id===e.dog?.owner)??e.characters[0]},Sn=()=>v?we():qt;function pn(e){v?nt(e):qt=e,P==="ranch"?Ss():P==="gameroom"?or():So()}function xs(e="park"){if(v){const n=[],s=[...v.presence.entries()],o=we();o&&s.push([v.pid,o]);for(const[i,r]of s){const a=v.players.get(i);a&&r.where===e&&n.push({key:i,look:a.look,name:a.nickname,p:r,mine:i===v.pid,dog:a.dog??null})}return n}const t=rP();return qt&&qt.where===e?[{key:"solo",look:Pr(t??{}),name:"",p:qt,mine:!0,dog:ne.get().dog??null}]:[]}function jp(){const e=Fs(),t=E("parkWorld"),n=s=>s*e+"px";t.style.width=Yf*e+"px",t.style.height=np*e+"px",t.style.setProperty("--sc",String(e)),t.innerHTML=D6()+Ld.map((s,o)=>s.kind==="swing"?`<div class="swing" data-swing="${o}" style="left:${n(s.x-30)};top:${n(an)};width:${n(60)};height:${n(240)}">${z6}</div>`:"").join("")+Ld.map((s,o)=>`<button class="pspot k-${s.kind}" data-spot="${o}" aria-label="${s.kind}" style="left:${n(s.x-50)};top:${n(s.y-(s.kind==="swing"?70:55))};width:${n(100)};height:${n(s.kind==="swing"?90:65)}"></button>`).join("")+`<button class="pspot slide" data-act="slide" aria-label="Slide" style="left:${n(_e.ladder-45)};top:${n(_e.top.y-30)};width:${n(130)};height:${n(560-_e.top.y+30)}"></button><button class="pspot pond" data-act="splash" aria-label="Pond" style="left:${n(1235)};top:${n(462)};width:${n(370)};height:${n(105)}"></button><button class="pspot gate" data-act="exit" aria-label="Back to the street" style="left:${n(25)};top:${n(240)};width:${n(180)};height:${n(260)}"></button><div class="ripples" id="ripples"></div><button class="ball" id="ball" aria-label="Ball">${H6}</button><div class="savatars" id="pavatars"></div>`,_o(t,"park"),kl(),So(),ht()}const E0=2400;function So(){const e=document.getElementById("pavatars");if(!e||P!=="park")return;const t=Fs(),n=new Set,s=new Set;for(const o of xs()){n.add(o.key);let i=e.querySelector(`.savatar[data-pid="${o.key}"]`);i||(i=document.createElement("div"),i.className="savatar "+(o.mine?"mine":"other"),i.dataset.pid=o.key,e.appendChild(i),o.mine&&l2(i));const r=JSON.stringify(o.look)+o.name;if(i.dataset.look!==r){const f=i.querySelector(".bubble");i.innerHTML=o.name?Vp(o.look,o.name):`<div class="inner">${At(o.look)}</div>`,f&&i.appendChild(f),i.dataset.look=r}const a=(Is[o.look.size]??1)*t*.95,l=en*a,c=zt*a;ec(i,o.p.x*t-l/2+"px",o.p.y*t-c+"px"),i.style.width=l+"px",i.style.height=c+"px",i.style.zIndex=String(100+Math.round(o.p.y)),i.classList.toggle("flipped",o.p.flip),Or(i,o.look,o.mine);const d=o.p.pose??"";i.dataset.pose!==d&&(i.classList.remove("pose-sit","pose-swing","pose-slide"),i.offsetWidth,d==="slide"&&(i.style.setProperty("--sx",(_e.top.x-_e.bottom.x)*t+"px"),i.style.setProperty("--sy",(_e.top.y-_e.bottom.y)*t+"px")),d&&i.classList.add("pose-"+d),i.dataset.pose=d),d==="swing"?(i.style.transformOrigin=`50% ${(an-o.p.y)*t+c}px`,i.style.animationDelay=-(Date.now()%E0)/1e3+"s",s.add(o.p.spot??-1)):(i.style.transformOrigin="",i.style.animationDelay="")}e.querySelectorAll(".savatar").forEach(o=>{n.has(o.dataset.pid)||o.remove()}),document.querySelectorAll("#parkWorld .swing").forEach(o=>{const i=s.has(+o.dataset.swing);i&&!o.classList.contains("swinging")&&(o.style.animationDelay=-(Date.now()%E0)/1e3+"s"),o.classList.toggle("swinging",i)}),Po()}function l2(e){e.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation();const n=Sn();if(!n||n.where!=="park"&&n.where!=="ranch"&&n.where!=="barn")return;const s=n.where!=="park",o=n.where;Ot=[];const i=E(s?"ranchScroll":"parkScroll"),r=s?gn():Fs(),a=o==="barn"?Af:s?Tr:Yf,l=w=>{const k=E(s?"ranchWorld":"parkWorld").getBoundingClientRect();return{x:(w.clientX-k.left)/r,y:(w.clientY-k.top)/r}},c=l(t),d={x:n.x-c.x,y:n.y-c.y};let f=t,h=0,g=n.x,y=!1;const b=w=>{const k=l(w),L=Sn();if(!L)return;const x=Math.max(60,Math.min(a-60,k.x+d.x)),_=Math.max(470,Math.min(590,k.y+d.y));if(!y&&Math.hypot(x-L.x,_-L.y)<6)return;y=!0;const C=Math.abs(x-g)>3?x<g:L.flip;Math.abs(x-g)>3&&(g=x),pn(o==="barn"?{where:"barn",x,y:_,flip:C}:s?{where:"ranch",x,y:_,flip:C,...L.ride!==void 0?{ride:L.ride}:{}}:{where:"park",x,y:_,flip:C})},$=()=>{const w=i.getBoundingClientRect(),k=f.clientX<w.left+70?-10:f.clientX>w.right-70?10:0;k&&y&&(i.scrollLeft+=k,b(f)),h=requestAnimationFrame($)};h=requestAnimationFrame($),e.classList.add("lifted"),B.pick();const m=w=>{w.pointerId===t.pointerId&&(f=w,b(w))},u=w=>{w.pointerId===t.pointerId&&(cancelAnimationFrame(h),window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",u),e.classList.remove("lifted"),B.drop())};window.addEventListener("pointermove",m),window.addEventListener("pointerup",u)})}E("parkWorld").addEventListener("pointerdown",e=>{e.target.closest(".pspot, .ball, .pet")&&e.stopPropagation()});E("parkWorld").addEventListener("click",e=>{const t=e.target,n=Sn();if(!n)return;if(t.closest("#ball")){qe||B.boing(),dP();return}const s=t.closest("[data-spot]");if(s){const i=+s.dataset.spot,r=Ld[i];if(n.spot===i&&n.pose){pn({where:"park",x:r.x,y:Math.min(590,r.y+40),flip:n.flip}),B.drop();return}if(xs().some(a=>!a.mine&&a.p.spot===i&&a.p.pose)){X("Someone is already there!"),B.pop();return}pn({where:"park",x:r.x,y:r.y,flip:n.flip,pose:r.kind==="swing"?"swing":"sit",spot:i}),r.kind==="swing"?B.boing():B.drop();return}const o=t.closest("[data-act]")?.dataset.act;if(o==="slide"&&(pn({where:"park",x:_e.bottom.x,y:_e.bottom.y,flip:!1,pose:"slide"}),B.swish(),setTimeout(()=>{const i=Sn();i?.pose==="slide"&&pn({where:"park",x:i.x,y:i.y,flip:i.flip})},1500)),o==="splash"){const i=E("parkWorld").getBoundingClientRect(),r=(e.clientX-i.left)/Fs();c2(r),v?.fx({k:"splash",x:r})}o==="exit"&&d2()});function c2(e){const t=document.getElementById("ripples");if(!t||P!=="park")return;const n=Fs();for(let s=0;s<2;s++){const o=document.createElement("div");o.className="ripple";const i=(120+s*70)*n;Object.assign(o.style,{left:e*n-i/2+"px",top:512*n-i*.18+"px",width:i+"px",height:i*.36+"px",animationDelay:s*.15+"s"}),t.appendChild(o),setTimeout(()=>o.remove(),1400)}for(let s=0;s<6;s++){const o=document.createElement("div");o.className="drop",Object.assign(o.style,{left:e*n+"px",top:505*n+"px"}),o.style.setProperty("--dx",(s-2.5)*14+"px"),t.appendChild(o),setTimeout(()=>o.remove(),900)}B.splash()}function aP(){Ro(),Ot=[],Ze=!1,P="park",E("park").classList.remove("hidden"),Fr(E("park"));const e={where:"park",x:290,y:548,flip:!1};v?nt(e):qt=e,E("streetTitle").textContent="The Park",En(),jp(),requestAnimationFrame(()=>{const t=E("parkScroll");t.scrollLeft=0,ht()}),B.sparkle()}function d2(){Ko()}function lP(){return bc()&&!document.body.classList.contains("phone")}function S0(){return bc()?520:280}function cP(){Ro(),Ot=[],Ze=!1,P="gameroom",E("gameroom").classList.remove("hidden");const e=hi(),t=e?{where:"gameroom",x:e.x,y:Math.max(uo,Math.min(Kn,e.y)),flip:!1}:{where:"gameroom",x:S0(),y:560,flip:!1};v?nt(t):qt=t,E("streetTitle").textContent="The Clubhouse",En(),bp(),requestAnimationFrame(()=>{const n=Us(),s=E("grScroll"),o=e?.x??(lP()?J1/2:S0());s.scrollLeft=Math.max(0,o*n-s.clientWidth/2),ht(),O2()}),Fr(E("gameroom")),B.sparkle()}E("btnLeavePark").addEventListener("click",()=>{P==="ranch"&&Ze?Er(!1):d2()});let gs={x:2620,y:565},qe=null;function kl(e=!1){const t=document.getElementById("ball");if(!t)return;const n=Fs(),s=34*n;e||t.classList.remove("flying"),t.style.left=gs.x*n-s/2+"px",t.style.top=gs.y*n-s+"px",t.style.width=t.style.height=s+"px"}function dP(){if(qe)return;const e=wt.x0+40+Math.random()*(wt.x1-wt.x0-80),t=wt.y0+25+Math.random()*(wt.y1-wt.y0-35);f2(v?v.pid:"solo",e,t),v?.fx({k:"ball",x:e,y:t})}function f2(e,t,n){if(P!=="park")return;const s=document.getElementById("ball");gs={x:t,y:n},qe={thrower:e,phase:"fly",dog:null,until:performance.now()+12e3},s&&(s.classList.remove("flying"),s.offsetWidth,s.classList.add("flying"),kl(!0)),B.boing(),setTimeout(()=>{qe?.phase==="fly"&&(qe.phase="chase",document.getElementById("ball")?.classList.remove("flying"),ms.size||(qe=null))},650)}function fP(e){if(!v)return qt;const t=e===v.pid?we():v.presence.get(e);return t&&t.where==="park"?t:null}const ms=new Map,rd=e=>(t,n,s,o,i)=>{t.style.left=(n-o/2)*e+"px",t.style.top=(s-i)*e+"px",t.style.width=o*e+"px",t.style.height=i*e+"px"};function pP(){const e=[];if(P==="house"){const t=S.get(),n={box:J,place:qs,z:s=>String(4e3+Math.round(s)),scale:1};if(v&&Re!==ne){const s=[...v.presence.entries()],o=we();o&&s.push([v.pid,o]);for(const[i,r]of s){const a=v.players.get(i)?.dog;if(a&&r.where==="house"&&r.houseId===me&&r.room===t.currentRoom){const l=vt(t.currentRoom,jt(i,r),r);e.push({key:i,dog:a,x:l.x,y:l.y,flip:r.flip,...n})}}}else if(t.dog){const s=t.characters.find(o=>o.id===t.dog.owner)??t.characters[0];if(s&&s.room===t.currentRoom){const o=vt(s.room,st(s),s);e.push({key:"solo",dog:t.dog,x:o.x,y:o.y,flip:s.flip,...n})}}}else if(P==="park"){const t=document.getElementById("pavatars");if(!t)return e;const n=Fs();for(const s of xs())s.dog&&e.push({key:s.key,dog:s.dog,x:s.p.x,y:s.p.y,flip:s.p.flip,box:t,place:rd(n),z:o=>String(Math.round(o)-200),scale:.95})}else if(P==="ranch"){const t=document.getElementById("ravatars");if(!t)return e;const n=gn();for(const s of xs(Ze?"barn":"ranch"))s.dog&&e.push({key:s.key,dog:s.dog,x:s.p.x,y:s.p.y,flip:s.p.flip,box:t,place:rd(n),z:o=>String(100+Math.round(o)),scale:.95,riding:s.p.ride!==void 0})}else if(P==="gameroom"){const t=document.getElementById("gavatars");if(!t)return e;const n=Us();for(const s of xs("gameroom"))s.dog&&e.push({key:s.key,dog:s.dog,x:s.p.x,y:s.p.y,flip:s.p.flip,box:t,place:rd(n),z:o=>String(Math.round(o)-200),scale:.95})}return e}let T0=performance.now();function hP(e,t){const n=new Set;for(const s of pP()){if(mP(s.key))continue;n.add(s.key);let o=ms.get(s.key);const i=s.flip?1:-1,r=!s.riding&&P==="house"&&S.get().currentRoom==="backyard",a=s.riding?200:78;let l=r?ou.x:s.x+i*a;s.riding?l=Math.max(50,Math.min(Tr-50,l)):P==="house"&&!r&&(l=w2(l,46));const c=r?ou.y:Math.min(595,s.y+(s.riding?28:6));if(!o||o.box!==s.box||!o.el.isConnected){o?.el.remove();const _=document.createElement("div");_.className="pet pet-dog",_.dataset.dog=s.key,s.box.appendChild(_),uP(_,s.key),o={el:_,box:s.box,x:l,y:c,flip:s.flip,pose:"",look:"",idle:1,trickUntil:0,sitTrick:!1},ms.set(s.key,o)}let d=l,f=c,h=s.riding?980:320;if(qe&&e>qe.until&&(qe=null,kl()),qe&&P==="park"){if(qe.phase==="chase")d=gs.x,f=gs.y,h=950,Math.hypot(o.x-d,o.y-f)<28&&(qe.phase="carry",qe.dog=s.key,B.woof());else if(qe.phase==="carry"&&qe.dog===s.key){const _=fP(qe.thrower)??{x:(wt.x0+wt.x1)/2,y:540};d=_.x+60,f=Math.min(590,_.y+6),h=750,gs={x:o.x+(o.flip?-40:40),y:o.y-30*s.scale},Math.hypot(o.x-d,o.y-f)<26&&(gs={x:_.x+70,y:Math.min(590,_.y+12)},qe=null,Wa(o,"♥"),B.sparkle()),kl()}}const g=e<o.trickUntil,y=d-o.x,b=f-o.y,$=Math.hypot(y,b);let m=!1;if($>(qe?4:10)&&!g){const _=Ln()?$:Math.min($,h*t);o.x+=y/$*_,o.y+=b/$*_,m=!0,Math.abs(y)>1.5&&(o.flip=y<0),o.idle=0}else o.idle+=t,!g&&o.idle>.3&&Math.abs(s.x-o.x)>4&&(o.flip=s.x<o.x);const u=o.el.classList.contains("soc-foot"),w=u?"sleep":g&&o.sitTrick?"sit":m?"stand":o.idle>.9?"sit":"stand",k=w+s.dog.breed+(u?"f":"");if(o.pose+o.look!==w+k){for(const _ of[...o.el.children])_.matches(".bubble, .kennelBtn")||_.remove();o.el.insertAdjacentHTML("afterbegin",`<div class="inner">${mr(s.dog.breed,w,gr(s.dog.breed,w))}</div>`),o.pose=w,o.look=k}o.el.dataset.name=s.dog.name;const L=u&&P==="house"?S.get():null,x=L?L.rooms[L.currentRoom]?.items.find(_=>_.kind==="bed"):void 0;o.el.classList.toggle("walking",m),o.el.classList.toggle("flipped",u?!!x?.flip:o.flip),s.place(o.el,o.x,o.y,92*s.scale,71*s.scale),o.el.style.zIndex=s.z(o.y+1),m2(o.el,s.key,!1)}for(const[s,o]of ms)n.has(s)||(o.el.remove(),ms.delete(s))}function Wa(e,t){e.el.querySelector(".bubble")?.remove();const n=document.createElement("div");n.className="bubble petBubble",n.textContent=t,e.el.appendChild(n),yi(),setTimeout(()=>n.classList.add("out"),1300),setTimeout(()=>n.remove(),1700)}const A0=new Map;function p2(e,t){const n=ms.get(e);if(!n)return;const s=n.el.dataset.name??"";n.trickUntil=performance.now()+1400,n.sitTrick=t===0,n.el.classList.remove("spin","hop"),n.el.offsetWidth,t===0&&(Wa(n,`${s} sits! 🐾`),B.pop()),t===1&&(n.el.classList.add("spin"),Wa(n,"Wheee! ✨"),B.spin()),t===2&&(n.el.classList.add("hop"),Wa(n,"Woof! Woof!"),B.woof())}function uP(e,t){e.addEventListener("pointerdown",n=>{n.stopPropagation(),n.preventDefault()}),e.addEventListener("click",n=>{n.stopPropagation();const s=(A0.get(t)??0)%3;A0.set(t,s+1),p2(t,s),v&&v.fx({k:"trick",owner:t,v:s})})}function hc(e){const t=e?.dogKennel?.item;if(!t||!e)return null;for(const n of Object.values(e.rooms)){const s=n.items.find(o=>o.id===t&&o.kind==="kennel");if(s)return s}return null}function gP(e){if(e==="solo")return ne.get();if(!v)return null;const t=v.players.get(e)?.houseId;return t?v.view(t):null}function mP(e){return!!hc(gP(e))}function Zp(){if(v){const e=v.myHouseId();return e?v.view(e):null}return ne.get()}function h2(){if(P!=="house")return null;const e=S.get(),t=hc(e);if(!t||!e.rooms[e.currentRoom]?.items.some(n=>n.id===t.id))return null;if(v&&Re!==ne){const n=v.houses.get(me)?.meta.ownerId,s=n?v.players.get(n)?.dog??null:null;return!n||!s?null:{key:n,dog:s,item:t}}return e.dog?{key:"solo",dog:e.dog,item:t}:null}function yP(){const e=Zp();if(!e)return null;const t=$l()?S.get().currentRoom:null;let n=null,s=null;for(const[o,i]of Object.entries(e.rooms))for(const r of i.items)r.kind==="kennel"&&((!n||r.z>=n.z)&&(n=r),o===t&&(!s||r.z>=s.z)&&(s=r));return s??n}function va(e){if(!Kp()){X("Adopt a dog first!");return}Ni({type:"dog/kennel",item:e}),e?(B.pop(),X("Rest well, puppy!")):(B.woof(),X("Come on, puppy!"))}function Gp(e){if(!Kp()){X("Adopt a dog first!");return}const t=hc(Zp());if(e===void 0){if(t){va(null);return}const n=yP();if(!n){X("Put a dog kennel down first!");return}va(n.id);return}t?.id===e?va(null):va(e)}function u2(e){const t=S.get(),n=t.rooms[t.currentRoom]?.items.find(s=>s.id===e);if(n){if(n.kind==="kennel"){$l()&&Gp(n.id);return}n.kind==="cat-tower"&&TP()}}function wP(e,t){const n=S.get(),s=n.rooms[n.currentRoom]?.items.find(i=>i.id===t);if(!s)return;if(s.art){B.click(),eT(ll(s.frame??0,j1(s.art),!1));return}const o=W4(s.kind);if(e.classList.remove("wiggle"),e.offsetWidth,e.classList.add("wiggle"),B.click(),o==="kennel"||o==="tower"){u2(t);return}if(U0(s.kind)){e9();const i=!s.on;S.dispatch({type:"item/power",room:n.currentRoom,id:t,on:i}),i&&ys(s.kind)==="tv"&&_P(s),Ms();return}if(!V9(s.kind,t,n.soundOn,Ms)){if(o==="open"){e.classList.toggle("opened"),Ms();return}if(o==="lamp"){e.classList.toggle("lamp-on");return}if(o==="sit"&&g2(s),o==="swing"&&$P(s),o!=="sit"&&(ni(s.kind)||Tt(s.kind)||Yn(s.kind))){const i=S.get().currentRoom;if(v&&P==="house"){const r=we();r&&r.where==="house"&&Pp(s.x,s.y,s)}else{const r=S.get(),a=r.characters.find(l=>l.id===He&&l.room===i)??r.characters.find(l=>l.room===i);a&&Ap(a.id,s.x,s.y,s)}ts(!1)}}}const P0={dance:ze*2,sway:ze*4,watch:ze*5,warm:ze*3,hug:ze*2,bounce:ze,bathe:ze*3,nibble:ze,...D9},bP={dance:"<span>♪</span><span>♫</span>",sway:"<span>♪</span>",hug:"<span>♥</span>",bathe:'<span class="bub"></span><span class="bub"></span><span class="bub"></span>',nibble:"<span>✦</span>",...z9},ka={stereo:"<span>♪</span><span>♫</span><span>♪</span>",musicbox:"<span>♪</span><span>♩</span>",tv:'<span class="glow"></span>',fire:'<span class="glow"></span><span class="ember"></span><span class="ember"></span>',tub:'<span class="bub"></span><span class="bub"></span><span class="bub"></span><span class="bub"></span>',fridge:'<span class="food">🍓</span><span class="food">🧁</span>',...H9},ad=new Map;let ld=0;setInterval(()=>{document.hidden||Ms()},1e3);function Ms(){ld||(ld=requestAnimationFrame(()=>{ld=0,vP()}))}function ro(e,t,n){let s=e.querySelector(":scope > .ambFx");if(!t){s?.remove();return}s||(s=document.createElement("i"),s.className="ambFx",s.setAttribute("aria-hidden","true"),e.appendChild(s)),s.dataset.k!==n&&(s.innerHTML=t,s.dataset.k=n,s.className="ambFx fx-"+n)}function R0(e,t,n){const s=t?t.kind+"|"+t.item:"",o=e.dataset.amb||"";if(o!==s){if(o&&e.classList.remove("amb-"+o.split("|")[0],"amb-l","amb-r"),o.startsWith("bathe|")&&!t&&(e.classList.add("amb-sparkle"),setTimeout(()=>e.classList.remove("amb-sparkle"),1200)),!t){delete e.dataset.amb,ro(e,null,"");return}e.dataset.amb=s,e.style.setProperty("--amb-delay",po(t.phase,P0[t.kind],n)+"ms"),e.style.setProperty("--amb-period",P0[t.kind]+"ms"),e.classList.add("amb-"+t.kind,t.face<0?"amb-l":"amb-r"),ro(e,bP[t.kind]??null,t.kind)}}function vP(){const e=S.get(),t=e.rooms[e.currentRoom];if(P!=="house"||!t){xu(null);return}const n=Date.now(),s=new Set;for(const m of t.items){if(ys(m.kind)!=="musicbox")continue;if(!m.on){ad.delete(m.id);continue}const u=ad.get(m.id)??(ad.set(m.id,n),setTimeout(Ms,uh+60),n);n-u>=uh&&s.add(m.id)}const o=t.items.map(m=>{const u=ce[m.kind];return{id:m.id,kind:m.kind,x:m.x,y:m.y,on:!!m.on,w:u?ac(u,Ne(m)).w:200}}),i=[],r=new Map;for(const m of e.characters){const u=St.get(m.id);if(m.room!==e.currentRoom||!u||u.classList.contains("lifted"))continue;const w=st(m)?.pose;i.push({id:m.id,x:m.x,y:m.y,seated:w==="sit",lying:w==="lie"}),r.set(m.id,u)}if(v&&Re!==ne){const m=[...v.presence.entries()],u=we();u&&m.push([v.pid,u]);for(const[w,k]of m){const L=hs.get(w);if(!L||!L.isConnected||k.where!=="house"||k.houseId!==me||k.room!==e.currentRoom||L.classList.contains("lifted"))continue;const x=jt(w,k)?.pose;i.push({id:"p:"+w,x:k.x,y:k.y,seated:x==="sit",lying:x==="lie"}),r.set("p:"+w,L)}}const a=Date.now();for(const[m,u]of Yo.entries()){const w=e.characters.find(k=>k.id===m);(!w||st(w)||St.get(m)?.classList.contains("lifted")||a-u.at>3e3&&(w.room!==u.room||Math.abs(w.x-u.x)>1||Math.abs(w.y-u.y)>1))&&Yo.delete(m)}const l=s6(o,i.filter(m=>!m.id.startsWith("p:")&&!Yo.has(m.id)));J.querySelectorAll(".item").forEach(m=>{Ts(m.dataset.kind||"")&&m.dataset.id&&m.classList.toggle("opened",l.has(m.dataset.id))});const c=U9(n),d=r6(e,i,fw(o,i,{fridgesOpen:l,musicBoxDone:s,keysPlaying:c})),f=o9(o,d);if(f)for(const m of f.dancers){const u=d.get(m);u&&d.set(m,{...u,phase:0,face:u.face})}for(const m of[...St.values(),...hs.values()])[...r.values()].includes(m)||R0(m,void 0,n);r.forEach((m,u)=>R0(m,d.get(u),n));const h=new Set([...d.values()].filter(m=>m.kind==="bathe").map(m=>m.item));let g=null;for(const m of t.items){const u=J.querySelector(`.item[data-id="${m.id}"]`);if(!u)continue;const w=ys(m.kind),k=!!m.on&&!!w&&!s.has(m.id);if(u.classList.toggle("amb-on",k),k)u.dataset.amb=w,u.style.getPropertyValue("--amb-delay")||u.style.setProperty("--amb-delay",po(0,ze,n)+"ms"),w==="stereo"?g="stereo":w==="musicbox"&&!g&&(g="musicbox"),ro(u,ka[w],w);else if(Yn(m.kind)&&h.has(m.id))ro(u,ka.tub,"tub");else if(Ts(m.kind)&&l.has(m.id))ro(u,ka.fridge,"fridge");else{const L=Q9(m.kind,m.id,d,c,l,h.size>0);u.classList.toggle("soc-ducky",L==="ducky"),L?ro(u,ka[L]||null,L):(delete u.dataset.amb,ro(u,null,""))}}kP(f,n),xu(g);const y=new Map;for(const m of i)y.set(m.id,{el:r.get(m.id),d:m});const b=e.baby&&e.baby.room===e.currentRoom&&!e.baby.holder?{x:e.baby.x,y:e.baby.y}:null,$=(e.rooms[e.currentRoom]?.items??[]).filter(m=>g1(m.kind)).map(m=>{const u=ce[m.kind],w=Ne(m);return{kind:m.kind,x:m.x,y:m.y,flip:!!m.flip,scale:w,h:u?et(u)*w:200}});N9({layer:J,roomW:It,seed:me||"local",now:n,reduced:Ln(),dolls:y,baby:b,beds:$},d)}let cd="";function kP(e,t){const n=E("partyFx"),s=!!e&&P==="house";document.body.classList.toggle("party-on",s),n.classList.toggle("on",s),s?(n.style.setProperty("--px",e.x/ge*100+"%"),cd!==e.stereo&&(n.style.setProperty("--amb-delay",po(0,ze,t)+"ms"),cd=e.stereo)):cd="";const o=new Set(s?e.toys:[]);J.querySelectorAll(".item").forEach(c=>{const d=o.has(c.dataset.id||"");d!==c.classList.contains("party-bounce")&&(c.classList.toggle("party-bounce",d),d&&c.style.setProperty("--amb-delay",po(0,ze,t)+"ms"))});const i=s?J.querySelector(`.item[data-id="${e.stereo}"]`):null,r=_p.getBoundingClientRect(),a=r.width?ge/r.width:1,l=i?.getBoundingClientRect();J.querySelectorAll(".pet").forEach(c=>{let d=!1;if(l){const f=c.getBoundingClientRect();d=Math.hypot((f.left+f.width/2-l.left-l.width/2)*a,(f.bottom-l.bottom)*a*1.5)<=s9&&!c.classList.contains("leap")&&!c.classList.contains("curl")}d!==c.classList.contains("party-hop")&&(c.classList.toggle("party-hop",d),d&&c.style.setProperty("--amb-delay",po(.5,ze*2,t)+"ms"))})}function _P(e){const t=S.get();if(v&&P==="house"){const s=we();if(!s||s.where!=="house"||s.seat)return}else{const s=t.characters.find(o=>o.id===He&&o.room===t.currentRoom)??t.characters.find(o=>o.room===t.currentRoom);if(!s||s.seat)return}const n=t.rooms[t.currentRoom].items.filter(s=>Ul(s.kind)?.pose==="sit"&&Math.abs(s.x-e.x)<520).sort((s,o)=>Math.abs(s.x-e.x)-Math.abs(o.x-e.x))[0];n&&g2(n)}let Nt=null,Ui=!1;function _l(){J.querySelectorAll(".item.swinging").forEach(e=>{(!Nt||e.dataset.id!==Nt.item)&&e.classList.remove("swinging")}),Nt&&J.querySelector(`.item[data-id="${Nt.item}"]`)?.classList.add("swinging")}function $P(e){const t=S.get(),n=t.characters.find(i=>i.id===He&&i.room===t.currentRoom)??t.characters.find(i=>i.room===t.currentRoom);if(!n)return;if(Nt?.id===n.id&&Nt.item===e.id){Nt=null,Ui=!0,S.dispatch({type:"char/move",id:n.id,room:t.currentRoom,x:e.x+70,y:Math.max(e.y,520)}),Ui=!1,_l();return}const s=ce[e.kind],o=e.y-(s?et(s)*Ne(e)*.26:40);Nt={id:n.id,item:e.id},Ui=!0,S.dispatch({type:"char/move",id:n.id,room:t.currentRoom,x:e.x,y:o}),Ui=!1,_l()}function g2(e){const t=Ur(e);if(!t)return;if(v&&P==="house"){const i=we();if(!i||i.where!=="house")return;if(!v.speaksSit){const a="p:"+v.pid,l=xn.get(a)?.item===e.id,c=Math.max(xo+40,t.footY-8);l?xn.delete(a):xn.set(a,{item:e.id,pose:t&&Ul(e.kind).pose,n:0});const{seat:d,...f}=i;nt({...f,x:e.x,y:c,flip:!1}),kt();return}const r=Fo({mode:"play",via:"tap",releaseX:e.x,releaseY:t.footY,piece:t,occupied:Mo(void 0,v.pid),alreadyOn:i.seat?.id===e.id?e.id:null});if(r.toast){X(r.toast),B.pop();return}if(!r.moved)return;xr(i,r.x,r.y,!1,r.seat?{id:r.seat.item,pose:r.seat.pose,n:r.seat.n}:null),kt(),ts(!1);return}const n=S.get(),s=n.characters.find(i=>i.id===He&&i.room===n.currentRoom)??n.characters.find(i=>i.room===n.currentRoom);if(!s)return;const o=Fo({mode:"play",via:"tap",releaseX:e.x,releaseY:t.footY,piece:t,occupied:Mo(s.id),alreadyOn:s.seat?.item===e.id?e.id:null});if(o.toast){X(o.toast),B.pop();return}o.moved&&(ir(s.id,n.currentRoom,o.x,o.y,o.seat),ts(!1))}function m2(e,t,n){const s=v?t===v.pid:t==="solo";let o=e.querySelector(".kennelBtn");if(!s){o?.remove();return}o||(o=document.createElement("button"),o.type="button",o.className="kennelBtn",o.addEventListener("pointerdown",i=>{i.stopPropagation(),i.preventDefault()}),o.addEventListener("click",i=>{i.stopPropagation(),i.preventDefault(),Gp()}),e.appendChild(o)),o.textContent=n?"Out":"Kennel",xP(o)}function xP(e){if(P!=="house"){e.style.left=e.style.right=e.style.top=e.style.bottom=e.style.transform="";return}const t=e.parentElement;if(!t)return;const n=Z.getBoundingClientRect().width/Z.offsetWidth||1,s=Z.getBoundingClientRect(),o=4,i={l:s.left+o,t:s.top+o,r:s.right-o,b:s.bottom-o},r=J.querySelector(".char")?.getBoundingClientRect(),a=J.querySelector('.item[data-kind="sofa"]')?.getBoundingClientRect(),l=[...J.querySelectorAll(".pet-cat, .item")].map(W=>W.getBoundingClientRect()).filter(W=>W.width>2&&W.height>2),c=(W,Q)=>!!Q&&W.left<Q.right-1&&W.right>Q.left+1&&W.top<Q.bottom-1&&W.bottom>Q.top+1,d=(W,Q)=>c(W,Q)?Math.max(0,Math.min(W.right,Q.right)-Math.max(W.left,Q.left))*Math.max(0,Math.min(W.bottom,Q.bottom)-Math.max(W.top,Q.top)):0,f=W=>{let Q=0;W.left<i.l&&(Q+=(i.l-W.left)*8),W.right>i.r&&(Q+=(W.right-i.r)*8),W.top<i.t&&(Q+=(i.t-W.top)*8),W.bottom>i.b&&(Q+=(W.bottom-i.b)*8),Q+=d(W,r)*4,Q+=d(W,a)*4;for(const ot of l)Q+=d(W,ot)*4;return Q},h=t.getBoundingClientRect(),g=!r||h.left+h.width/2<=r.left+r.width/2,y=W=>({left:W?"0px":"auto",right:W?"auto":"0px",top:"46%",bottom:"auto",transform:W?"translate(-108%, -50%)":"translate(108%, -50%)"}),b=[y(g),y(!g),{left:"50%",right:"auto",top:"0px",bottom:"auto",transform:"translate(-50%, -115%)"}];let $=b[0],m=1/0;for(const W of b){Object.assign(e.style,W);const Q=f(e.getBoundingClientRect());Q<m&&(m=Q,$=W)}Object.assign(e.style,$);let u=e.getBoundingClientRect(),w=0,k=0;u.left<i.l&&(w+=i.l-u.left),u.right>i.r&&(w-=u.right-i.r),u.top<i.t&&(k+=i.t-u.top),u.bottom>i.b&&(k-=u.bottom-i.b);const L=W=>{if(!W)return;const Q=()=>new DOMRect(u.left+w,u.top+k,u.width,u.height);if(!c(Q(),W))return;const ot=Math.min(Q().bottom,W.bottom)-Math.max(Q().top,W.top),mt=W.bottom+4-Q().top,Ye=W.top-4-Q().bottom,We=mn=>Q().top+mn>=i.t&&Q().bottom+mn<=i.b;if(ot<u.height*.5&&We(mt)){k+=mt;return}if(ot<u.height*.5&&We(Ye)){k+=Ye;return}const Ie=W.left-i.l,$t=i.r-W.right,xt=W===a?r:a,js=(mn,vc)=>{if(!xt)return!1;const Zs=vc?mn-u.width:mn,wi=new DOMRect(Zs,Q().top,u.width,u.height);return c(wi,xt)};$t>=u.width+4&&!js(W.right+4,!1)?w+=W.right+4-Q().left:Ie>=u.width+4&&!js(W.left-4,!0)?w+=W.left-4-Q().right:We(mt)?k+=mt:We(Ye)&&(k+=Ye)};L(r),L(a);const x=t.querySelector(".inner")?.getBoundingClientRect(),_=x&&x.width>2?x:h,C=J.querySelector(".pet-cat")?.getBoundingClientRect(),N=J.querySelector('.item[data-kind="sandbox"]')?.getBoundingClientRect(),V=J.querySelector('.item[data-kind="yard-bench"]')?.getBoundingClientRect(),F=[...J.querySelectorAll('.item[data-kind="yard-swing"], .item[data-kind="picnic-blanket"], .item[data-kind="lemonade-cart"], .item[data-kind="tulip-bed"]')].map(W=>W.getBoundingClientRect()),re=Z.querySelector(".yardDoor"),be=re?[re,re.querySelector(".yardHintLabel"),re.querySelector(".doorArt")].map(W=>W?.getBoundingClientRect()):[],ve=document.getElementById("secrets"),j=ve&&ve.offsetParent?ve.getBoundingClientRect():void 0,O=j&&j.width>2&&j.left<i.r&&j.right>i.l&&j.top<i.b&&j.bottom>i.t?j:void 0,R=O?new DOMRect(O.left-8,O.top-8,O.width+16,O.height+16):void 0,G=[r,a,C,N,V,R,...F,...be].filter(W=>!!W&&W.width>2&&W.height>2),z=new DOMRect(u.left+w,u.top+k,u.width,u.height),U=_.left+_.width/2,q=_.top+_.height/2,se=W=>Math.hypot(W.left+W.width/2-U,W.top+W.height/2-q),Se=W=>{const Q=Math.min(W.right,_.right)-Math.max(W.left,_.left),ot=Math.min(W.bottom,_.bottom)-Math.max(W.top,_.top);return Q>1&&ot>1},xe=W=>W.left>=i.l-.5&&W.right<=i.r+.5&&W.top>=i.t-.5&&W.bottom<=i.b+.5&&G.every(Q=>!c(W,Q))&&!Se(W);let Ge=z;if(!xe(z)||se(z)>150){const W=[],Q=(Ye,We)=>{let Ie=Ye,$t=We;Ie<i.l&&(Ie=i.l),$t<i.t&&($t=i.t),Ie+u.width>i.r&&(Ie=Math.max(i.l,i.r-u.width)),$t+u.height>i.b&&($t=Math.max(i.t,i.b-u.height)),W.push(new DOMRect(Ie,$t,u.width,u.height))};Q(_.left+(_.width-u.width)/2,_.top-u.height-8),Q(_.right-u.width,_.top-u.height-6),Q(_.left,_.top-u.height-6),r&&Q(r.right+6,_.top-u.height-8),V&&Q(V.left-u.width-6,V.top-u.height-6),r&&V&&Q(r.right+6,V.top-u.height-6),r&&(Q(r.left-12,r.top-u.height-8),Q(i.l,r.top-u.height-10),Q(r.left+(r.width-u.width)/2,r.top-u.height-8)),Q(i.r-u.width,_.top-u.height-6),Q(_.right+8,_.top+(_.height-u.height)/2),Q(_.left-u.width-8,_.top+(_.height-u.height)/2),Q(z.left,z.top);for(const Ye of[u.width*.65,u.width*1.05,88,120,155])for(let We=0;We<8;We++){const Ie=We*Math.PI/4;Q(U+Math.cos(Ie)*Ye-u.width/2,q+Math.sin(Ie)*Ye-u.height/2)}const ot=Ye=>{let We=1/0,Ie=null;for(const $t of W){if(!xe($t)||se($t)>Ye)continue;const xt=se($t);xt<We&&(We=xt,Ie=$t)}return Ie},mt=ot(170)??ot(360);if(mt)Ge=mt;else if(!xe(z)){let Ye=null,We=1/0;for(const Ie of W){if(Ie.left<i.l-.5||Ie.right>i.r+.5||Ie.top<i.t-.5||Ie.bottom>i.b+.5)continue;const xt=(Se(Ie)?1e4:0)+G.reduce((js,mn)=>js+d(Ie,mn),0)+se(Ie);xt<We&&(We=xt,Ye=Ie)}Ye&&(Ge=Ye)}}w+=Ge.left-z.left,k+=Ge.top-z.top,(w||k)&&(e.style.transform=`${e.style.transform} translate(${(w/n).toFixed(1)}px, ${(k/n).toFixed(1)}px)`)}function MP(e,t){e.querySelector(".bubble")?.remove();const n=document.createElement("div");n.className="bubble petBubble",n.textContent=t,e.appendChild(n),yi(),setTimeout(()=>n.classList.add("out"),1300),setTimeout(()=>n.remove(),1700)}const Qi=new Map;function LP(){const e=new Set,t=h2();if(t){e.add(t.key);const n=P4(t.dog.name,Date.now()),s=ce[t.item.kind],i=(s?Qs(s,t.item.y):Math.min(t.item.y,Ce-sy))-(n==="peek"?24:2);let r=Qi.get(t.key);if(!r||!r.el.isConnected){r?.el.remove();const l=document.createElement("div");l.className="pet pet-dog kenneled",l.dataset.dog="kennel:"+t.key,J.appendChild(l),l.addEventListener("pointerdown",c=>{c.target.closest(".kennelBtn")||(c.stopPropagation(),c.preventDefault())}),l.addEventListener("click",c=>{c.target.closest(".kennelBtn")||(c.stopPropagation(),MP(l,`${l.dataset.name??"Puppy"} is resting`))}),r={el:l,pose:"",look:"",x:t.item.x,y:i},Qi.set(t.key,r)}const a=n==="rest"?"sleep":"sit";if(r.pose!==a||r.look!==n+t.dog.breed){for(const l of[...r.el.children])l.matches(".bubble, .kennelBtn")||l.remove();r.el.insertAdjacentHTML("afterbegin",`<div class="inner">${mr(t.dog.breed,a,gr(t.dog.breed,a))}</div>${n==="rest"?'<div class="zzz"><b>Zzz</b><i>z</i><i>z</i><i>z</i></div>':""}`),r.pose=a,r.look=n+t.dog.breed}r.el.dataset.name=t.dog.name,r.el.classList.toggle("rest",n==="rest"),r.el.classList.toggle("peek",n==="peek"),r.x=t.item.x,r.y=i,qs(r.el,t.item.x,i,100,77),r.el.style.zIndex=String(1e3+t.item.z+1),m2(r.el,t.key,!0)}for(const[n,s]of Qi)e.has(n)||(s.el.remove(),Qi.delete(n))}let fe=null,_a="",dd=0,Yp=0,Va={x:0,perch:0,leap:!1};const EP=562;function y2(e){return(e.rooms[e.currentRoom]?.items.filter(n=>n.kind==="cat-tower")??[]).reduce((n,s)=>!n||s.z>=n.z?s:n,null)}function C0(e){return e==="cat-bed"||e==="pet-bed"||e==="dog-bed"||e==="pack:cat-bed"||/(?:^|:)cat-bed$|(?:^|:)pet-bed$/.test(e)}function SP(e){const t=e.rooms[e.currentRoom]?.items??[],n=t.filter(r=>C0(r.kind)),s=t.filter(r=>r.kind==="bed"),o=(n.length?n:s).reduce((r,a)=>!r||a.z>=r.z?a:r,null);if(!o)return null;const i=ce[o.kind];return{x:o.x,y:o.y,h:i?et(i)*Ne(o):80,pet:C0(o.kind)}}function TP(){const e=S.get();!e.cat||e.cat.room!==e.currentRoom||!y2(e)||(Yp=performance.now()+900,B.boing(),v?.fx({k:"leap"}))}function AP(){const e=S.get(),t=P==="house"?e.cat:null;if(!t||t.room!==e.currentRoom){fe&&(fe.remove(),fe=null,_a="",dd=0);return}(!fe||!fe.isConnected)&&(fe=document.createElement("div"),fe.className="pet pet-cat",J.appendChild(fe),_a="",fe.addEventListener("pointerdown",C=>{C.stopPropagation(),C.preventDefault()}),fe.addEventListener("click",C=>{C.stopPropagation(),b2(),v&&v.fx({k:"purr"})}));const n=y2(e),s=n?null:SP(e),o=n?ce[n.kind]:void 0,i=n&&o?et(o)*Ne(n):0,r=R4(t,Date.now(),n?{x:n.x}:null,s?{x:s.x}:null,Ln()),a=!!n&&performance.now()<Yp,l=a?2:r.perch,c=a&&n?n.x:r.x,d=a?"play":r.mood,f=fe.classList.contains("soc-foot"),h=f||d==="nap"?"nap":d==="walk"?"stand":"sit",g=h+t.coat+(l?"p":"")+(f?"f":"");if(g!==_a){const C=[...fe.querySelectorAll(".bubble, .heart")];fe.innerHTML=`<div class="inner">${si(t.coat,h,ti(t.coat,h))}</div>${h==="nap"?'<div class="zzz"><i>z</i><i>z</i><i>z</i></div>':""}`;for(const N of C)fe.appendChild(N);_a=g}if(l>0&&dd===0){fe.classList.add("hop");const C=fe;setTimeout(()=>C.classList.remove("hop"),420)}dd=l,fe.dataset.name=t.name,fe.dataset.mood=d,fe.dataset.perch=String(l),fe.dataset.leap=a?"1":"0",fe.dataset.curl=r.curl?"1":"0";const y=f?e.rooms[e.currentRoom]?.items.find(C=>C.kind==="bed"):void 0;fe.classList.toggle("walking",d==="walk"),fe.classList.toggle("groom",d==="groom"),fe.classList.toggle("play",d==="play"&&!a),fe.classList.toggle("leap",a),fe.classList.toggle("flipped",f?!!y?.flip:r.flip),fe.classList.toggle("curl",r.curl===1||f),J.querySelectorAll(".item.toy-live").forEach(C=>C.classList.remove("toy-live")),n&&d==="play"&&l&&!a&&J.querySelector(`.item[data-id="${n.id}"]`)?.classList.add("toy-live");const b=window.__pinCat,$=!!(b&&Number.isFinite(b.x)),m=$&&Number.isFinite(b.y)?b.y:EP,u=!$&&l&&n?A4(n.y,i,l):!$&&r.curl&&s?s.y-s.h*(s.pet?.38:.2):m,w=e.currentRoom==="backyard"&&!l,k=!$&&l?92:w?115:128,L=!$&&l?110:w?135:150,x=$?b.x:e.currentRoom==="backyard"?vs.x:w2(c,L/2),_=!$&&e.currentRoom==="backyard"&&!l?vs.y:u;qs(fe,x,_,L,k),fe.style.zIndex=String(4e3+Math.round(_)),Va={x,perch:l,leap:a}}function w2(e,t){const n=S.get().currentRoom,s=n==="backyard"?nm:n==="living"?tm:null;if(!s)return e;const o=s.x-s.w/2-t-16,i=s.x+s.w/2+t+16;return e<=o||e>=i?e:e<s.x?o:i}function b2(){if(!fe)return;B.purr(),setTimeout(()=>B.meow(),250),fe.querySelector(".bubble")?.remove();const e=document.createElement("div");e.className="bubble petBubble",e.textContent=`${fe.dataset.name} purrs ♥`,fe.appendChild(e),yi(),setTimeout(()=>e.classList.add("out"),1500),setTimeout(()=>e.remove(),1900),fe.classList.remove("happy"),fe.offsetWidth,fe.classList.add("happy");for(let t=0;t<5;t++){const n=document.createElement("div");n.className="heart",n.textContent="♥",n.style.left=20+Math.random()*60+"%",n.style.animationDelay=t*.12+"s",n.style.color=["#ff6b9a","#ff8fab","#e879c6"][t%3],fe.appendChild(n),setTimeout(()=>n.remove(),1800)}}function PP(e,t){if(t.k==="zoo"||t.k==="apple"||t.k==="honk"||t.k==="hen"){GP(t);return}t.k==="trick"?p2(t.owner,t.v):t.k==="purr"?P==="house"&&b2():t.k==="leap"?P==="house"&&(Yp=performance.now()+900):t.k==="ball"?f2(e,t.x,t.y):t.k==="splash"&&c2(t.x)}function v2(e){const t=Math.min(.05,Math.max(0,(e-T0)/1e3));T0=e;try{hP(e,t),LP(),AP(),KP(e,t),$T(t),b1()}catch{}requestAnimationFrame(v2)}function RP(){return v?v.view(v.myHouseId())?.cat??null:ne.get().cat??null}function Kp(){return v?v.players.get(v.pid)?.dog??null:ne.get().dog??null}function Ni(e){if(v){const t=v.myHouseId();t&&v.dispatch(t,e)}else ne.dispatch(e)}const $l=()=>P==="house"&&(!v||Re===ne||me===v.myHouseId());function CP(e="cat"){const t=RP(),n=Kp(),s=ne.get().characters,o={tab:e,coat:t?.coat??0,catName:t?.name??"",breed:n?.breed??0,dogName:n?.name??"",owner:n?.owner??s[0]?.id,err:"",bye:!1},i=nn("",(l,c)=>{const d=g=>l.closest(`[${g}]`)?.getAttribute(g);if(d("data-pt")){o.tab=d("data-pt"),o.err="",o.bye=!1,a();return}if(d("data-coat")!=null){o.coat=+d("data-coat"),B.click(),a();return}if(d("data-breed")!=null){o.breed=+d("data-breed"),B.click(),a();return}if(d("data-cname")){o.catName=d("data-cname"),B.click(),a();return}if(d("data-dname")){o.dogName=d("data-dname"),B.click(),a();return}if(d("data-owner")){o.owner=d("data-owner"),B.click(),a();return}const f=d("data-pa");if(!f)return;const h=(i.root.querySelector("#petName")?.value??"").trim();if(f==="adoptCat"||f==="adoptDog"){const g=h||(f==="adoptCat"?o.catName:o.dogName),y=$g(g);if(!y){o.err=g?"Hmm, try a different name!":"Pick a name first!",B.pop(),a();return}if(f==="adoptCat"){const b=$l(),$={name:y,coat:o.coat,room:b?S.get().currentRoom:t?.room??"living",x:b?Math.max(200,Math.min(ge-200,ie+Y/2)):t?.x??1200};Ni({type:"cat/set",cat:$}),B.meow(),c(),X(t?`${y} looks great! 🐱`:b?`${y} moved in! 🐱`:`${y} is waiting at your house! 🐱`)}else{const b=v?{name:y,breed:o.breed}:{name:y,breed:o.breed,owner:o.owner};v?(v.setDog(b),P==="park"&&So()):ne.dispatch({type:"dog/set",dog:b}),B.woof(),c(),X(n?`${y} looks great! 🐶`:`${y} is your new best friend! 🐶`)}return}if(f==="callCat"){Ni({type:"cat/move",room:S.get().currentRoom,x:Math.max(200,Math.min(ge-200,ie+Y/2))}),B.meow(),c();return}if(f==="kennelDog"){Gp(),c();return}if(f==="bye"){if(!o.bye){o.bye=!0,a();return}o.tab==="cat"?Ni({type:"cat/set",cat:null}):(Ni({type:"dog/kennel",item:null}),v?v.setDog(null):ne.dispatch({type:"dog/set",dog:null}));const g=o.tab==="cat"?t?.name:n?.name;c(),X(`${g||"They"} went to live with a kind friend 💛`);return}},"wide pets"),r=i.root.querySelector(".card");function a(){const l=o.tab==="cat",c=l?t:n,d=l?h4:u4,f=l?o.catName:o.dogName,h=i.root.querySelector("#petName")?.value??"";r.innerHTML=`${sn}<h2>Pets</h2>
      <div class="petTabs"><button data-pt="cat" class="${l?"on":""}">🐱 Cat</button><button data-pt="dog" class="${l?"":"on"}">🐶 Dog</button></div>
      <p class="hint small">${l?v?"Your cat lives in your house. Friends can see her when they visit!":"Your cat lives in your house. She naps, purrs, and plays!":v?"Your dog follows you everywhere: the street, friends' houses, and the park!":"Your dog follows you around the house and to the park!"}</p>
      <div class="petRow"><div class="petPreview">${l?si(o.coat,"sit",ti(o.coat,"sit")):mr(o.breed,"stand",gr(o.breed,"stand"))}</div>
        <div class="swatches">${(l?Sd:Td).map((g,y)=>`<button ${l?"data-coat":"data-breed"}="${y}" class="${y===(l?o.coat:o.breed)?"on":""}"><div>${l?si(y,"sit",ti(y,"sit")):mr(y,"stand",gr(y,"stand"))}</div><span>${g.name}</span></button>`).join("")}</div></div>
      <div class="label">Name</div>
      <div class="nameChips">${d.map(g=>`<button ${l?"data-cname":"data-dname"}="${g}" class="${g===f?"on":""}">${g}</button>`).join("")}</div>
      <input id="petName" class="petName" maxlength="14" autocomplete="off" placeholder="…or type a name" value="${ye(h)}"/>
      ${o.err?`<p class="err" id="petErr">${ye(o.err)}</p>`:""}
      ${!l&&!v&&s.length>1?`<div class="label">Who does your dog follow?</div><div class="walkers">${s.map(g=>`<button data-owner="${g.id}" class="${g.id===o.owner?"on":""}">${At(g)}</button>`).join("")}</div>`:""}
      <div class="petBtns"><button class="go" data-pa="${l?"adoptCat":"adoptDog"}" id="adoptBtn">${c?"Save":"Adopt! 💛"}</button>
        ${l&&t&&$l()?'<button data-pa="callCat" id="callCat">Here, kitty!</button>':""}
        ${!l&&n?`<button data-pa="kennelDog" id="kennelDog">${hc(Zp())?"Come, puppy!":"Kennel"}</button>`:""}
        ${c?`<button class="danger" data-pa="bye">${o.bye?"Tap again to say goodbye":"Find a new home"}</button>`:""}</div>`}a()}E("btnPets").addEventListener("click",()=>CP(P==="house"?"cat":"dog"));requestAnimationFrame(v2);window.__pets=()=>{const e=h2(),t=e?Qi.get(e.key):void 0;return{dogs:[...ms.keys()],dogPos:Object.fromEntries([...ms].map(([n,s])=>[n,{x:Math.round(s.x),y:Math.round(s.y)}])),cat:fe?{mood:fe.dataset.mood,name:fe.dataset.name,perch:Va.perch,x:Math.round(Va.x),leap:Va.leap,curl:fe.dataset.curl==="1"}:null,kennel:e&&t?{x:Math.round(t.x),y:Math.round(t.y),pose:t.pose,name:e.dog.name,item:e.item.id}:null,dogKennel:S.get().dogKennel??null,fetch:qe?.phase??null,ball:gs,view:P}};function gn(){return E("ranch").clientHeight/Dr}let Ot=[];const Lr=e=>String(100+Math.round(e)),k2=220,IP=k2*130/160,_2=156,BP=_2*130/160,OP=.6,DP=3.5,zP=3,I0=[46.3,46.3,48.7,49.7,53],HP=[0,0,0,0,0],WP=4,VP=16,bf=10,Ls=new Map,Ua=new Map;function xl(e,t,n=bf){const s=(e-Et.x)/(Et.rx+n),o=(t-Et.y)/(Et.ry+n);return s*s+o*o<1}function fd(e,t,n,s){for(let o=0;o<=18;o++){const i=o/18;if(xl(e+(n-e)*i,t+(s-t)*i))return!0}return!1}function Ml(e,t){return{x:Math.max(70,Math.min(Jp()-70,e)),y:Math.max(uo,Math.min(Kn,t))}}function UP(e,t){const n=Ml(t.x,t.y);if(xl(n.x,n.y,6))return null;if(!fd(e.x,e.y,n.x,n.y))return[n];const s=Et.x-Et.rx-bf-28,o=Et.x+Et.rx+bf+28;let i=null,r=1/0;for(const a of[uo+1,Kn-2]){const l=[];let c=e.x,d=e.y;const f=($,m)=>{const u=Ml($,m);l.push(u),c=u.x,d=u.y};fd(c,d,c,a)&&f(c<Et.x?s:o,d),Math.abs(d-a)>3&&f(c,a),Math.abs(c-n.x)>3&&f(n.x,a),l.push(n);let h=!0,g=e.x,y=e.y,b=0;for(const $ of l){if(fd(g,y,$.x,$.y)||xl($.x,$.y,4)){h=!1;break}b+=Math.hypot($.x-g,$.y-y),g=$.x,y=$.y}h&&b<r&&(i=l,r=b)}return i}function $2(e,t){const n=Sn();if(!n)return;const s={x:Math.max(60,Math.min(Jp()-60,e)),y:Math.max(uo,Math.min(Kn,t))};if(n.ride!==void 0&&n.where==="ranch"){const o=UP(n,s);if(!o){X("The horse won't splash through the pond!"),B.pop();return}Ot=o}else Ot=[s]}function QP(e){if(e.look2)return J7(e.look2);const t=e.pants,n="#5a3d5c",s=(o,i,r,a)=>`<path class="${o}" d="${i}" fill="none" stroke="${n}" stroke-width="${r}" stroke-linecap="round"/><path class="${o} cloth" d="${i}" fill="none" stroke="${t}" stroke-width="${a}" stroke-linecap="round"/>`;return`<svg class="rideleg" viewBox="0 0 160 130">${s("thigh","M66 56 L102 66",13,8)}${s("shin","M102 68 L106 104",12,7.2)}<circle class="knee" cx="102" cy="67" r="6.2" fill="${t}" stroke="${n}" stroke-width="3.5"/><ellipse class="shoe" cx="116" cy="106" rx="11" ry="5.2" fill="${n}"/></svg>`}function Es(){return document.body.classList.contains("phone")&&document.body.classList.contains("phone-portrait")&&!Ze}function uc(){if(!Es())return q0.map((t,n)=>n);const e=[0,2,4];for(const t of xs("ranch")){const n=t.p.ride;n!==void 0&&e.indexOf(n)<0&&e.push(n)}return e}function zs(e){if(!Es())return q0[e];const t=uc(),n=t.indexOf(e),s=t.length,o=n<0?0:n,i=Xp().w/2,r=2400+i+18,a=3080-i-18;return s<=1?Math.round((r+a)/2):Math.round(r+(a-r)*o/(s-1))}function Xp(){return Es()?{w:131,h:106}:{w:150,h:122}}function Ll(e,t,n){const s=gn(),{w:o,h:i}=Xp();e.style.left=(t-o/2)*s+"px",e.style.top=(n-i)*s+"px",e.style.width=o*s+"px",e.style.height=i*s+"px",e.style.zIndex=Lr(n)}function NP(){if(P!=="ranch"||Ze||!document.body.classList.contains("phone"))return;const e=new Set(uc());document.querySelectorAll("#ranchWorld .horse").forEach(t=>{const n=+t.dataset.horse;t.classList.toggle("stallOff",Es()&&!e.has(n)),!(!e.has(n)||Ls.has(n)||t.classList.contains("away"))&&Ll(t,zs(n),go)})}function qP(e,t,n){if(Ls.has(e)||Math.hypot(t-zs(e),n-go)<26)return;Ls.set(e,{x:t,y:n});const s=document.querySelector(`#ranchWorld .horse[data-horse="${e}"]`);s&&(s.classList.add("trotting"),s.classList.remove("away"),s.classList.toggle("flipped",zs(e)<t),Ll(s,t,n))}function FP(e,t,n){const s=n?-1:1;for(const o of[s*118,-s*118,s*160,-s*78])for(const i of[0,30,-26,48]){const r=Ml(e+o,t+i);if(!(Math.hypot(r.x-e,r.y-t)<50)&&!xl(r.x,r.y,8))return r}return Ml(e,t)}let B0=0,x2=0;const gc=()=>v?v.now():Date.now(),mc=()=>Cf(v?v.ranch.plots:ne.get().garden),jr=()=>Rf(v?v.players.get(v.pid)?.basket:ne.get().basket),Jp=()=>Ze?Af:Tr,M2=()=>Ze?"barn":"ranch",L2=()=>{const e=new Map;for(const t of xs("ranch"))t.p.ride!==void 0&&e.set(t.p.ride,t);return e};function vf(e){const t={taken:"A friend just planted there!",wet:"Already watered 💧",notReady:"Still growing! 🌱",full:"Your basket is full!",slow:"The hen is laying… try again!",none:"Your basket has none left",nohouse:"Go home to put it in your room"};t[e]&&(X(t[e]),B.pop())}function Xo(e){if(v){const o=yd(mc(),jr(),e,gc(),e.op==="egg"?B0:0);return typeof o=="string"?(vf(o),!1):(e.op==="egg"&&(B0=Date.now()),v.ranchOp(e),!0)}const t=ne.get(),n=Date.now(),s=yd(Cf(t.garden),Rf(t.basket),e,n,t.lastEgg??0);return typeof s=="string"?(vf(s),!1):(ne.dispatch({type:"ranch/op",op:e,now:n}),yc(!0),nh(),!0)}function Er(e=!1){const t=P==="ranch"&&Ze&&!e;Ro(),E("ranch").classList.remove("hidden"),qe=null,Ot=[],P="ranch",Ze=e;const n=e?{where:"barn",x:170,y:560,flip:!1}:{where:"ranch",x:t?ud:130,y:t?520:565,flip:!1};v?nt(n):qt=n,E("streetTitle").textContent=e?"The Barn":"Rainbow Ranch",En(),eh(),requestAnimationFrame(()=>{const s=E("ranchScroll"),o=gn();s.scrollLeft=t?Math.max(0,ud*o-s.clientWidth/2):0,_f()}),setTimeout(_f,650),Fr(E("ranch")),e?B.swish():B.sparkle()}E("btnHopOff").addEventListener("click",()=>E2());function eh(){const e=gn(),t=E("ranchWorld"),n=o=>o*e+"px",s=(o,i,r,a)=>`left:${n(o-r/2)};top:${n(i-a)};width:${n(r)};height:${n(a)};z-index:${Lr(i)}`;if(t.style.width=Jp()*e+"px",t.style.height=Dr*e+"px",t.style.setProperty("--sc",String(e)),Ze){t.innerHTML=nS()+`<div class="sceneArtHost" id="ranchArt"></div><button class="rprop barnExit" data-r="exit" aria-label="Go outside" style="${s(127,444,206,244)}"><span class="exitHint"><span>Outside ☀️</span></span></button>`+ao.map((o,i)=>`<button class="animal" data-animal="${i}" aria-label="${S1[i].name}" style="${s(Pf[i],Hw+30,128,107)}">${Wd(i,Xd(i))}</button>`).join("")+[300,1244].map(o=>["carrot","apple","hay"].map((i,r)=>`<button class="bucket" data-feed="${i}" aria-label="${i} bucket" style="${s(o+r*56,592,54,62)}">${GE(i)}</button>`).join("")).join("")+'<div class="rfx" id="rfx"></div><div class="savatars" id="ravatars"></div>',_o(E("ranchArt"),"barn",t),Ss(),ht();return}t.innerHTML=UE()+'<div class="sceneArtHost" id="ranchArt"></div>'+QE().replace("<svg ",`<svg style="z-index:${Lr(NE)}" `)+`<button class="rprop barnDoor" data-r="barn" aria-label="Go into the barn" style="${s(ud,472,150,150)}"><span class="doorHint"><span>Petting zoo inside! 🐐</span></span></button><button class="rprop windmill" data-r="mill" aria-label="Windmill" style="${s(1540,478,150,240)}">${JE}</button><button class="rprop henHouse" data-r="egg" aria-label="Hen house" style="${s(715,482,180,170)}">${Ki("hen-house",qE)}</button><button class="rprop tractor" data-r="honk" aria-label="Tractor" style="${s(900,580,170,130)}">${Ki("tractor",FE)}</button><button class="rprop appleTree" data-r="apple" aria-label="Apple tree" style="${s(2085,482,240,300)}">${Ki("apple-tree",jE)}</button>`+Ww.map((o,i)=>{const r=Xp();return`<button class="horse${Es()&&uc().indexOf(i)<0?" stallOff":""}" data-horse="${i}" aria-label="${al[i].name} horse" style="${s(zs(i),go,r.w,r.h)}">${lp(i,!1,mp(i))}</button>`}).join("")+Array.from({length:gd},(o,i)=>`<button class="plot" data-plot="${i}" aria-label="Garden plot" style="${s(Uw(i),594,66,86)}"></button>`).join("")+'<div class="rfx" id="rfx"></div><div class="savatars" id="ravatars"></div>',_o(E("ranchArt"),"ranch",t),yc(!0),Ss(),ht()}const $a=[];function yc(e=!1){if(P!=="ranch"||Ze)return;const t=mc(),n=gc();document.querySelectorAll("#ranchWorld .plot").forEach(s=>{const o=+s.dataset.plot,i=t[o]??null,r=Hl(i,n),a=JSON.stringify(i)+r;!e&&$a[o]===a||($a[o]!==void 0&&$a[o]!==a&&r>0&&(s.classList.remove("grow"),s.offsetWidth,s.classList.add("grow")),$a[o]=a,s.innerHTML=P1(i,r,o),s.dataset.stage=i?String(r):"empty")})}function Ss(){const e=document.getElementById("ravatars");if(!e||P!=="ranch")return;const t=gn(),n=new Set,s=new Set;let o=!1;for(const i of xs(M2())){n.add(i.key);let r=e.querySelector(`.savatar[data-pid="${i.key}"]`);r||(r=document.createElement("div"),r.className="savatar "+(i.mine?"mine":"other"),r.dataset.pid=i.key,e.appendChild(r),i.mine&&l2(r));const a=JSON.stringify(i.look)+i.name;if(r.dataset.look!==a){const g=r.querySelector(".bubble");r.innerHTML=i.name?Vp(i.look,i.name):`<div class="inner">${At(i.look)}</div>`,g&&r.appendChild(g),r.dataset.look=a,r.dataset.ride=""}const l=i.p.ride,c=(Is[i.look.size]??1)*t*.95*(l!==void 0?OP:1),d=en*c,f=zt*c;if(r.dataset.ride!==String(l??"")&&(r.querySelector(".mount")?.remove(),l!==void 0&&r.insertAdjacentHTML("afterbegin",`<div class="mount" data-mount="${l}">${lp(l,!0,mp(l,!0))}${QP(i.look)}</div>`),r.dataset.ride=String(l??"")),r.classList.toggle("riding",l!==void 0),l!==void 0){s.add(l),i.mine&&(o=!0),Ua.set(l,{x:i.p.x,y:i.p.y});const g=Es()?_2:k2,y=Es()?BP:IP,b=g*t,$=y*t,m=r.querySelector(".mount"),u=!!m.querySelector("img.horsesprite");m.classList.toggle("painted",u),m.style.width=b+"px",m.style.height=$+"px";const w=l??0,k=u?HP[w]??0:0,L=(i.p.flip?-k:k)/160*b;m.style.left=(d-b)/2+L+"px",m.style.top=f-$+"px";const x=Number(r.querySelector(".shirt")?.getAttribute("data-hem")??126),_=u?I0[w]??I0[0]:Number(m.querySelector(".saddle")?.getAttribute("data-top")??43);m.dataset.saddleTop=String(_);const C=(x+DP/2)/160*f,N=f-$+(_-zP/2)/130*$;r.style.setProperty("--lift",C-N+"px");const V=m.querySelector(".rideleg");V&&(V.style.left="0",V.style.top="0",V.style.width="100%",V.style.height="100%",u?(V.style.transformOrigin="48% 38%",V.style.transform=`translate(${WP/160*100}%, ${VP/130*100}%) rotate(22deg)`):(V.style.transformOrigin="",V.style.transform=""))}else r.style.removeProperty("--lift");const h=parseFloat(r.dataset.lx??"NaN");Number.isFinite(h)&&Math.abs(h-i.p.x)>2&&(r.classList.add("moving"),clearTimeout(+(r.dataset.mt??0)),r.dataset.mt=String(window.setTimeout(()=>r.classList.remove("moving"),260))),r.dataset.lx=String(i.p.x),ec(r,i.p.x*t-d/2+"px",i.p.y*t-f+"px"),r.style.width=d+"px",r.style.height=f+"px",r.style.zIndex=Lr(i.p.y),r.classList.toggle("flipped",i.p.flip),Or(r,i.look,i.mine)}if(e.querySelectorAll(".savatar").forEach(i=>{n.has(i.dataset.pid)||i.remove()}),document.body.classList.contains("phone")){const i=new Set(uc());document.querySelectorAll("#ranchWorld .horse").forEach(r=>{r.classList.toggle("stallOff",Es()&&!i.has(+r.dataset.horse))})}document.querySelectorAll("#ranchWorld .horse").forEach(i=>{const r=+i.dataset.horse;s.has(r)?(i.classList.add("away"),Ls.delete(r)):i.classList.remove("away")});for(const[i,r]of[...Ua])s.has(i)||(qP(i,r.x,r.y),Ua.delete(i));document.body.classList.toggle("riding",o),Po()}function jP(e){const t=Sn();if(!t||t.where!=="ranch")return;const n=L2().get(e);if(n&&!n.mine){X("Someone is riding!"),B.pop();return}if(t.ride!==void 0){if(n?.mine||t.ride===e){E2();return}$2(zs(e),Math.min(Kn,go+8));return}Ot=[],Ls.delete(e),pn({where:"ranch",x:zs(e),y:Math.min(Kn,go+8),flip:!1,ride:e}),B.neigh(),X(`You're riding ${al[e].name}! Tap the ground to gallop 🐴`)}function E2(){const e=Sn();if(!e||e.ride===void 0)return;const t=e.ride,{ride:n,...s}=e;Ot=[];const o=FP(s.x,s.y,s.flip);Ua.set(t,{x:s.x,y:s.y}),pn({...s,x:o.x,y:o.y}),B.drop()}function th(e,t){const n=e<ao.length?document.querySelector(`#ranchWorld .animal[data-animal="${e}"]`):document.querySelector(`#ranchWorld .horse[data-horse="${e-ao.length}"]:not(.away)`)??document.querySelector(`#ravatars .mount[data-mount="${e-ao.length}"]`);if(!n||P!=="ranch")return;const s=e>=ao.length,o=s?{say:"Neigh! ♥",snd:"neigh"}:S1[e];n.classList.remove("hop","munch"),n.offsetWidth,n.classList.add(t?"munch":"hop"),setTimeout(()=>n.classList.remove("hop","munch"),1400),n.querySelector(".abubble")?.remove();const i=document.createElement("div");i.className="bubble petBubble abubble",i.textContent=t?`Yum! Munch munch ${t===1?"🥕":t===2?"🍎":"🌾"}`:o.say,n.appendChild(i),yi(),setTimeout(()=>i.classList.add("out"),1400),setTimeout(()=>i.remove(),1800);for(let r=0;r<(t?6:4);r++){const a=document.createElement("div");a.className="heart",a.textContent="♥",a.style.left=15+Math.random()*70+"%",a.style.animationDelay=r*.12+"s",a.style.color=["#ff6b9a","#ff8fab","#e879c6","#b197fc"][r%4],n.appendChild(a),setTimeout(()=>a.remove(),1900)}B[o.snd]?.(),t&&setTimeout(()=>B.munch(),250)}function S2(){const e=document.querySelector("#ranchWorld .henHouse");e&&(e.classList.remove("lay"),e.offsetWidth,e.classList.add("lay"),B.cluck())}function ZP(){const e=document.querySelector("#ranchWorld .henHouse"),t=E("basketChip");if(!e)return;const n=e.getBoundingClientRect(),s=t.getBoundingClientRect(),o=document.createElement("div");o.className="flyEgg",o.innerHTML=br,document.body.appendChild(o),Object.assign(o.style,{left:n.left+n.width/2-18+"px",top:n.top+n.height*.6+"px"}),requestAnimationFrame(()=>{o.style.left=s.left+s.width/2-18+"px",o.style.top=s.top+"px",o.style.transform="scale(.6) rotate(200deg)"}),setTimeout(()=>{o.remove(),t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")},650)}function T2(e){const t=document.getElementById("rfx");if(!t||P!=="ranch")return;const n=gn(),[s,o]=Wu[e]??Wu[0],i=1965+s,r=182+o,a=i+(e%2?26:-22),l=575+e*4,c=document.createElement("button");c.className="fallenApple",c.dataset.feed="apple",c.setAttribute("aria-label","Apple"),c.innerHTML=T1;const d=32*n;Object.assign(c.style,{width:d+"px",height:d+"px",left:i*n-d/2+"px",top:r*n-d/2+"px",zIndex:Lr(l)}),t.appendChild(c),requestAnimationFrame(()=>{c.style.left=a*n-d/2+"px",c.style.top=l*n-d+"px",c.classList.add("fallen")});const f=document.querySelector("#ranchWorld .appleTree");f?.classList.remove("shake"),f?.offsetWidth,f?.classList.add("shake"),B.boing(),setTimeout(()=>c.remove(),12e3)}function A2(){const e=document.querySelector("#ranchWorld .tractor");e?.classList.remove("bounce"),e?.offsetWidth,e?.classList.add("bounce"),B.honk()}function GP(e){e.k==="zoo"?th(e.a,e.f):e.k==="apple"?T2(e.v):e.k==="honk"?A2():e.k==="hen"&&S2()}function O0(e,t){const n=document.elementFromPoint(e,t);if(!n)return null;const s=n.closest("[data-animal]");if(s)return+s.dataset.animal;const o=n.closest(".horse:not(.away)");if(o)return ao.length+ +o.dataset.horse;const i=n.closest(".savatar.riding");return i?.dataset.ride?ao.length+ +i.dataset.ride:null}function kf(e,t,n){e.preventDefault(),e.stopPropagation();const s=document.createElement("div");s.className="feedGhost",s.innerHTML=A1[t],document.body.appendChild(s);const o=y=>{s.style.left=y.clientX-30+"px",s.style.top=y.clientY-50+"px"};o(e),B.pick();let i=0;const r=e.clientX,a=e.clientY;n instanceof HTMLElement&&(n.style.visibility="hidden");let l=e.clientX,c=0;const d=E("ranchScroll"),f=()=>{const y=d.getBoundingClientRect(),b=l<y.left+60?-12:l>y.right-60?12:0;b&&i>12&&P==="ranch"&&(d.scrollLeft+=b),c=requestAnimationFrame(f)};c=requestAnimationFrame(f);const h=y=>{if(y.pointerId!==e.pointerId)return;l=y.clientX,i=Math.max(i,Math.hypot(y.clientX-r,y.clientY-a)),o(y),document.querySelectorAll(".feedHover").forEach($=>$.classList.remove("feedHover")),O0(y.clientX,y.clientY)!==null&&document.elementFromPoint(y.clientX,y.clientY)?.closest(".animal, .horse, .savatar")?.classList.add("feedHover")},g=y=>{if(y.pointerId!==e.pointerId)return;cancelAnimationFrame(c),window.removeEventListener("pointermove",h),window.removeEventListener("pointerup",g),s.remove(),x2=Date.now(),document.querySelectorAll(".feedHover").forEach(m=>m.classList.remove("feedHover"));const b=O0(y.clientX,y.clientY);if(b===null){n instanceof HTMLElement&&(n.style.visibility=""),i<12?X("Drag the food onto an animal! 🥕"):B.drop();return}if(n==="basket"&&!Xo({op:"use",kind:"carrot"}))return;n instanceof HTMLElement&&n.remove();const $=Vw.indexOf(t);th(b,$),v?.fx({k:"zoo",a:b,f:$})};window.addEventListener("pointermove",h),window.addEventListener("pointerup",g)}E("ranchWorld").addEventListener("pointerdown",e=>{const t=e.target,n=t.closest(".bucket");if(n)return kf(e,n.dataset.feed,"bucket");const s=t.closest(".fallenApple");if(s)return kf(e,"apple",s);t.closest(".rprop, .animal, .horse, .plot, .pet")&&e.stopPropagation()});E("ranchWorld").addEventListener("click",e=>{const t=e.target;if(!Sn()||P!=="ranch"||Date.now()-x2<400)return;const s=t.closest("[data-animal]");if(s){const f=+s.dataset.animal;th(f,0),v?.fx({k:"zoo",a:f,f:0});return}const o=t.closest("[data-horse]");if(o){jP(+o.dataset.horse);return}const i=t.closest("[data-r]")?.dataset.r;if(i==="egg"){S2(),Xo({op:"egg"})&&(ZP(),B.pickup());return}if(i==="honk"){A2(),v?.fx({k:"honk"});return}if(i==="apple"){const f=Math.floor(Math.random()*4);T2(f),v?.fx({k:"apple",v:f});return}if(i==="barn"){Er(!0);return}if(i==="exit"){Er(!1);return}if(i==="mill"){const f=t.closest(".windmill");f?.classList.remove("whirl"),f?.offsetWidth,f?.classList.add("whirl"),B.swish();return}const r=t.closest("[data-plot]");if(r){YP(+r.dataset.plot,r);return}if(t.closest(".bucket, .fallenApple, .savatar, .pet"))return;const a=E("ranchWorld").getBoundingClientRect(),l=gn(),c=(e.clientX-a.left)/l,d=(e.clientY-a.top)/l;d<400||$2(c,d)});function YP(e,t){const n=mc()[e]??null,s=Hl(n,gc());if(document.querySelector(".seedPick")?.remove(),!n){const o=document.createElement("div");o.className="seedPick",o.innerHTML=`<button data-seed="carrot">${sc}<span>Carrot</span></button><button data-seed="flower">${yp()}<span>Flower</span></button>`,t.parentElement.appendChild(o),o.style.left=t.offsetLeft+t.offsetWidth/2+"px",o.style.top=t.offsetTop-8+"px",o.addEventListener("pointerdown",i=>i.stopPropagation()),o.addEventListener("click",i=>{i.stopPropagation();const r=i.target.closest("[data-seed]")?.dataset.seed;o.remove(),r&&Xo({op:"plant",i:e,seed:r})&&(B.plant(),X("Planted! Now tap it to water 💧"))}),setTimeout(()=>o.remove(),6e3);return}if(!n.wet){Xo({op:"water",i:e})&&(B.water(),t.classList.remove("watering"),t.offsetWidth,t.classList.add("watering"));return}if(s<3){X("Still growing! 🌱"),B.pop();return}Xo({op:"pick",i:e})&&(B.pickup(),X(n.seed==="carrot"?"A carrot for your basket! 🥕":"Pretty flowers for your basket! 🌸"))}let D0=0;function KP(e,t){if(P!=="ranch")return;const n=Date.now();if(document.querySelectorAll("#ranchWorld .animal").forEach(s=>{const o=+s.dataset.animal,i=gn(),r=n/5200+o*1.7,a=(Ze?Pf:zw)[o]+Math.sin(r)*32;s.style.left=(a-s.offsetWidth/i/2)*i+"px",s.classList.toggle("flipped",Math.cos(r)<0),s.classList.toggle("walking",Math.abs(Math.cos(r))>.35)}),e-D0>1e3&&(D0=e,yc()),Ot.length){const s=Sn();if(!s||s.where!==M2())Ot=[];else{const o=Ot[0],i=s.ride!==void 0?720:300,r=o.x-s.x,a=o.y-s.y,l=Math.hypot(r,a);if(l<6)Ot.shift();else{const c=Math.min(l,i*t),d={...s,x:s.x+r/l*c,y:s.y+a/l*c,flip:Math.abs(r)>2?r<0:s.flip};pn(d);const f=gn(),h=E("ranchScroll"),g=d.x*f-h.scrollLeft;g>-40&&g<h.clientWidth+40&&(g<h.clientWidth*.2||g>h.clientWidth*.8)&&(h.scrollLeft=d.x*f-h.clientWidth/2)}}}for(const[s,o]of Ls){const i=document.querySelector(`#ranchWorld .horse[data-horse="${s}"]`);if(!i||i.classList.contains("away")){Ls.delete(s);continue}const r=zs(s)-o.x,a=go-o.y,l=Math.hypot(r,a);if(l<8){Ls.delete(s),i.classList.remove("trotting","flipped"),Ll(i,zs(s),go);continue}const c=Math.min(l,460*t);o.x+=r/l*c,o.y+=a/l*c,i.classList.add("trotting"),i.classList.toggle("flipped",r<0),Ll(i,o.x,o.y)}}function nh(){const e=document.getElementById("basketChip");if(!e)return;const t=P==="house"&&(!v||Re===ne||me===v.myHouseId()),n=jr(),o=n.egg+n.carrot+n.flower>0&&(P==="ranch"||t);e.classList.toggle("hidden",!o),e.classList.toggle("inHouse",P==="house"),o&&(e.innerHTML=`<span class="bIcon">${Ki("basket",YE)}</span><span class="bcount" data-kind="egg">${br}<b>${n.egg}</b></span><span class="bcount" data-kind="carrot">${sc}<b>${n.carrot}</b></span><span class="bcount" data-kind="flower">${yp()}<b>${n.flower}</b></span>`)}E("basketChip").addEventListener("pointerdown",e=>{e.target.closest('.bcount[data-kind="carrot"]')&&P==="ranch"&&jr().carrot>0&&kf(e,"carrot","basket")});E("basketChip").addEventListener("click",()=>XP());function XP(){const e=P==="house"&&(!v||Re===ne||me===v.myHouseId()),t={egg:["Eggs",br],carrot:["Carrots",sc],flower:["Flowers",yp()]},n=nn("",(o,i)=>{const r=o.closest("[data-take]")?.dataset.take;if(!r)return;if(!e){X("Take it home to put it in your room! 🏠");return}const a="r"+Math.random().toString(36).slice(2,10),l=Math.max(120,Math.min(ge-120,ie+Y/2+(Math.random()-.5)*300));Xo({op:"take",kind:r,id:a,room:S.get().currentRoom,x:l})&&(B.drop(),i(),X("It's in your room! Drag it to a hand to carry it ✋"))},"basketSheet"),s=jr();n.root.querySelector(".card").innerHTML=`${sn}<h2>My Basket</h2><p class="hint small">${e?"Tap one to put it in your room.":"Collect eggs, carrots and flowers at Rainbow Ranch, then take them home!"}</p>
    <div class="basketRows">${F0.map(o=>`<button class="bRow" data-take="${o}" ${s[o]?"":"disabled"}>${t[o][1]}<b>${s[o]}</b><span>${t[o][0]}</span></button>`).join("")}</div>`}window.__ranch=()=>({view:P,inBarn:Ze,plots:mc().map(e=>e?{seed:e.seed,stage:Hl(e,gc()),wet:!!e.wet}:null),basket:jr(),me:Sn(),ridden:[...L2().keys()]});function JP(){const e=()=>{const s=document.getElementById("phoneNote");if(s&&!s.classList.contains("hidden")&&getComputedStyle(s).display!=="none"){const o=()=>{Ia||!s.classList.contains("hidden")&&getComputedStyle(s).display!=="none"||(s.classList.add("hidden"),Ia=!0,window.removeEventListener("resize",o),Pe.hint())};E("phoneOk").addEventListener("click",()=>setTimeout(o,0),{once:!0}),window.addEventListener("resize",o);return}Ia=!0,Pe.hint()};if(Vi.kind==="none"){e();return}xS();const t=nn(MS(Vi.kind,Vi.entries),(s,o)=>{s.closest("#wnGo")&&(B.sparkle(),o())},"whatsNew "+Vi.kind);t.root.querySelector(".card").insertAdjacentHTML("afterbegin",sn);const n=new MutationObserver(()=>{t.root.isConnected||(n.disconnect(),e())});n.observe(document.body,{childList:!0})}setTimeout(JP,500);window.__whatsnew=Vi;window.__hood=()=>v;window.__hood_url=()=>Ql();window.__ui=()=>({view:P,currentHouseId:me,mode:v?"hood":"solo",play:Pe.mode()});bT({hood:()=>v,view:()=>P,solo:()=>qt,myPres:we,setPres:pn,toast:X,refreshNear:Po,sfx:B,goMap:Ko,soloLook:()=>{const e=ne.get();return{look:Pr(e.characters[0]??{}),dog:e.dog??null}}});function P2(e){const t=new Set;for(const n of Object.values(e.rooms))for(const s of n.items)t.add(s.kind);for(const n of e.characters)n.held.left&&t.add(n.held.left.kind),n.held.right&&t.add(n.held.right.kind);return e.baby&&t.add("baby"),[...t]}let xa=null,sh=()=>!1;function R2(e){return xa||(xa=Ws(()=>p(()=>Promise.resolve().then(()=>Zl),void 0)).then(t=>(sh=t.hasArt,t.boot(location.search,P2(S.get())))).then(t=>{for(let n=0;n<t.length;n++)if(ce[t[n]]){Eo();break}Qy()}),xa)}function eR(e){const t=new Set(e),n=S.get();let s=!1;for(const o of n.rooms[n.currentRoom].items){const i=ce[o.kind];if(!t.has(o.kind)||!i||o.art)continue;const r=J.querySelector(`.item[data-id="${o.id}"] .inner`);!r||r.querySelector("img.artimg")||(r.innerHTML=Ft(i,!0),s=!0)}fn(n),lc(),s&&Qy()}let z0=null;function tR(){if(z0)return;const e=Os.filter(t=>t.kind!=="people"&&t.icon&&ce[t.icon]).map(t=>t.icon);z0=Ws(()=>p(()=>Promise.resolve().then(()=>Zl),void 0)).then(t=>t.loadArtKinds(e)).then(()=>qy(),()=>{})}for(const e of["cats","shelf"])document.getElementById(e)?.addEventListener("pointerdown",tR,{once:!0,passive:!0});function nR(){return Ws(()=>p(()=>Promise.resolve().then(()=>Zl),void 0)).then(e=>e.boot(location.search,P2(S.get()))).then(e=>{eR(e.filter(t=>!!ce[t]))})}g6();XM();NS();Z9();EE(e=>e==="backyard"?DM():null);E("scenery").addEventListener("click",e=>{const t=e.target.closest("[data-yard-go]");t&&Cp(t.dataset.yardGo==="backyard"?"backyard":"living")});const sR=OS(E("skyMount"));window.__sky=sR;cc=C6({layer:J,stageWrap:E("stageWrap"),get:()=>S.get(),dispatch:e=>S.dispatch(e),clock:()=>v&&Re!==ne?v.now():Date.now(),canSend:()=>!v||Re===ne||!!v.speaksBaby,owner:()=>Ep(),inHouse:()=>P==="house",play:()=>Pe.isPlay(),editable:()=>gt(),toRoom:Fe,box:e=>{const t=ce[e.kind];return t?{id:e.id,kind:e.kind,x:e.x,footY:Qs(t,e.y),flip:!!e.flip,scale:Ne(e),w:t.w,h:et(t),z:e.z}:null},holderId:()=>v&&Re!==ne&&v.pid?v.pid:He||S.get().characters[0]?.id||"c1",holderSpot:e=>{const t=S.get(),n=v&&Re!==ne&&v.pid?v.pid:He||t.characters[0]?.id||"",s=e||n,o=(r,a,l,c,d,f)=>{const h=c?.pose==="sit"||c?.pose==="lie"?c.pose:null,g=h==="lie"?t.rooms[t.currentRoom]?.items.find(b=>b.id===c?.item):void 0,y=d&&/^#[0-9a-fA-F]{6}$/.test(d)?d:"#f1c27d";return{x:r.x,y:r.y,flip:a,scale:l>0?l:1,pose:h,lieFlip:!!(h==="lie"&&g?.flip),skin:y,chibi:!!f}},i=t.characters.find(r=>r.id===s&&r.room===t.currentRoom);if(i){const r=st(i);return o(vt(t.currentRoom,r,i),i.flip,Is[i.size]??1,r,i.look2&&i.look2.skin||i.skin,!!i.look2)}if(v&&P==="house"){const r=s===v.pid?we():v.presence.get(s);if(r&&r.where==="house"&&r.houseId===me&&r.room===t.currentRoom){const a=jt(s,r),l=v.players.get(s)?.look,c=l?.size??"kid";return o(vt(t.currentRoom,a,r),r.flip,Is[c]??1,a,l?.look2&&l.look2.skin||l?.skin||"#f1c27d",!!l?.look2)}}return null},holderHere:e=>{if(!e)return!1;if(S.get().characters.some(s=>s.id===e))return!0;if(!v||Re===ne)return!1;const n=e===v.pid?we():v.presence.get(e);return!!(n&&n.where==="house"&&n.houseId===me)},occupied:()=>Mo(void 0,v?.pid,!0),locked:()=>ns(null),seatAt:(e,t,n)=>vt(e,t,n)}).render;ay=()=>cc();Eo();Zt();Ns();oR();Ns();wc();my();Pa();ui.matches?Ds():Ns();requestAnimationFrame(()=>{Ns(),wc(),ic()});function oR(){if(!kp)return;const e=Dd(),t=S.get().characters[0];if(!t)return;const n=e==="door";if(S.dispatch({type:"char/update",id:t.id,patch:{...tM(),flip:n?Hd.flip:zd.flip}}),S.dispatch({type:"cat/set",cat:{name:"Clover",coat:3,room:n?"living":"backyard",x:n?el:vs.x}}),S.dispatch({type:"dog/set",dog:{name:"Sunny",breed:3,owner:t.id}}),!S.get().rooms.backyard.items.some(s=>s.kind==="yard-swing"))for(const s of nM)S.dispatch({type:"item/add",room:"backyard",item:{id:"yp-"+s.kind,kind:s.kind,x:s.x,y:s.y,flip:!1,z:1,scale:s.scale??1}});if(e!=="sheet"){const s=n?Hd:zd;S.dispatch({type:"char/move",id:t.id,room:n?"living":"backyard",x:s.x,y:s.y}),S.dispatch({type:"room/switch",room:n?"living":"backyard"})}window.__pinCat=n?{x:el}:{x:vs.x,y:vs.y},e==="play"?E("modePlay").click():(e==="decorate"||e==="door")&&E("modeDecorate").click(),e==="sheet"&&document.body.insertAdjacentHTML("beforeend",VM()),e==="compare"&&document.body.insertAdjacentHTML("beforeend",QM()),document.body.dataset.yard="ready"}function iR(e){const t=S.get(),n=e==="backyard"?zd:Hd;Nt=null;const s=t.characters.find(o=>o.id===He&&o.room===t.currentRoom)??t.characters.find(o=>o.room===t.currentRoom);if(s&&(S.dispatch({type:"char/update",id:s.id,patch:{flip:n.flip}}),S.dispatch({type:"char/move",id:s.id,room:e,x:n.x,y:n.y})),kp&&t.cat&&(S.dispatch({type:"cat/move",room:e,x:e==="backyard"?vs.x:el}),window.__pinCat=e==="backyard"?{x:vs.x,y:vs.y}:{x:el}),S.dispatch({type:"room/switch",room:e}),v&&Re!==ne){const o=we();if(o&&o.where==="house"){const i=o.houseId?Wp(o.houseId,e,n):n;nt({...o,room:e,x:i.x,y:i.y,flip:n.flip})}}requestAnimationFrame(()=>wc())}function oh(){const e=S.get(),t=v&&we(),n=t&&t.where==="house"?t.x:e.characters.find(o=>o.room===e.currentRoom)?.x;if(n===void 0)return;const s=C2(e,n,ie);Math.abs(s-ie)>.5&&ft(s)}function C2(e,t,n){if(Y>=1e3||document.body.classList.contains("phone")||e.currentRoom==="backyard")return n;n=ai(n);const s=90;let o=null;for(const i of e.rooms[e.currentRoom]?.items??[]){const r=ce[i.kind];if(!r||r.wall)continue;const a=r.w*Ne(i),l=i.x-a/2,c=i.x+a/2;if(a<160||a>Y-2*s||!(l<n&&c>n||l<n+Y&&c>n+Y))continue;const f=ai(l<n?l-16:c+16-Y);t-s<f||t+s>f+Y||l<f-1||c>f+Y+1||(!o||a>o.w)&&(o={cam:f,w:a})}return e.currentRoom==="living"?rR(e,t,o?o.cam:n,s):o?o.cam:n}function rR(e,t,n,s){let r=(e.rooms.living?.items??[]).flatMap(a=>{const l=ce[a.kind];if(!l||l.wall)return[];const c=l.w*Ne(a);return c>=60?[{l:a.x-c/2,r:a.x+c/2,w:c}]:[]}).filter(a=>a.r>n&&a.l<n+Y);if(!r.some(a=>a.l<n+8||a.r>n+Y-8))return n;for(r.sort((a,l)=>l.w-a.w);r.length;){const a=Math.max(Math.max(...r.map(c=>c.r))+8-Y,t+s-Y),l=Math.min(Math.min(...r.map(c=>c.l))-8,t-s);if(a<=l){const c=ai(Math.min(l,Math.max(a,n)));if(c>=a-1&&c<=l+1)return c}r=r.slice(0,-1)}return n}function wc(){if(S.get().currentRoom==="backyard"){Wr()?ts(!1):qn();return}if(!kp||Dd()==="sheet"||Dd()==="compare")return;const e=S.get().characters.find(t=>t.room===S.get().currentRoom);e&&ft(e.x-Y/2),qn()}function qn(){if(Lo)return;const e=Z.getBoundingClientRect();if(e.width<20)return;const t=pt()||parseFloat(Z.style.getPropertyValue("--yard-sc"))||1;Z.style.setProperty("--yard-sc",String(t));const n=[...Z.querySelectorAll(".yardDoor")];for(const b of n){b.style.minWidth="",b.style.transform="";const $=b.querySelector(".yardHintLabel");if(!$)continue;$.style.transform="",$.style.translate="",$.style.visibility="";const m=$.querySelector("span");m&&(m.style.transform="");const u=Math.max(13,16/t);$.style.fontSize=u+"px",$.style.lineHeight="1";const w=38/t;$.style.height=w+"px";const k=3/t,L=Math.max(0,(w-k*2-u)/2);$.style.padding=`${L.toFixed(2)}px ${(14/t).toFixed(2)}px`}const s=n[0];if(!s)return;const o=s.querySelector(".doorArt"),i=s.querySelector(".yardHintLabel");s.style.transform="",i&&(i.style.translate="",i.style.visibility="");const r=o&&o.getBoundingClientRect().width>2?o.getBoundingClientRect():s.getBoundingClientRect(),a=Math.min(r.right,e.right)-Math.max(r.left,e.left),l=Math.min(r.bottom,e.bottom)-Math.max(r.top,e.top),c=a>Math.max(16,r.width*.3)&&l>20,f=Z.classList.contains("sceneArtOn")&&Pe.isPlay();if(!c&&f){i&&(i.style.visibility="hidden"),td(s);return}i&&(i.style.visibility="");const h=6,g=()=>{const b=Z.getBoundingClientRect(),$=s.getBoundingClientRect(),m=o?.getBoundingClientRect(),u=i?.getBoundingClientRect(),w=[$,m,u].filter(C=>!!C&&C.width>2&&C.height>2),k=Math.min(...w.map(C=>C.top)),L=Math.max(...w.map(C=>C.bottom));let x=b.left+h,_=b.right-h;for(const C of["nudgeL","nudgeR"]){const N=E(C);if(!N||N.classList.contains("off")||N.offsetParent===null)continue;const V=N.getBoundingClientRect();if(V.width<2||V.height<2)continue;const F=be=>be.top<V.bottom-1&&be.bottom>V.top+1,re=[$,m].some(be=>be&&be.width>2&&F(be));!re&&(k>=V.bottom-1||L<=V.top+1)||(C==="nudgeL"&&re?x=Math.max(x,V.right+8):C==="nudgeR"&&re&&(_=Math.min(_,V.left-8)))}return{leftLimit:x,rightLimit:_,doorR:$,artR:m,hintR:u}};if(!f){let b=0,$=0;for(;b++<4;){const{leftLimit:m,rightLimit:u,doorR:w,artR:k}=g();let L=0;const x=Math.min(w.left,k&&k.width>2?k.left:w.left),_=Math.max(w.right,k&&k.width>2?k.right:w.right);if(x<m&&(L+=m-x),_+L>u&&(L-=_+L-u),Math.abs(L)<.5)break;$+=L,s.style.transform=`translate(${($/t).toFixed(1)}px, 0)`}}if(!i){td(s);return}const y=i.querySelector("span");if(y){const b=document.createRange();b.selectNodeContents(y);const $=b.getBoundingClientRect(),m=i.getBoundingClientRect(),u=(m.top+m.bottom-($.top+$.bottom))/2,w=y;$.height>2&&Math.abs(u)>=.1?w.style.transform=`translateY(${(u/t).toFixed(2)}px)`:w.style.transform=""}if(!f){const b=i.getBoundingClientRect(),$=Z.getBoundingClientRect();let m=0;if(S.get().currentRoom==="backyard"&&o){const u=o.getBoundingClientRect();u.width>2&&(m+=(u.left+u.right)/2-(b.left+b.right)/2)}b.left+m<$.left+h?m+=$.left+h-(b.left+m):b.right+m>$.right-h&&(m-=b.right+m-($.right-h)),Math.abs(m)>.5?i.style.translate=`calc(-50% + ${(m/t).toFixed(1)}px) 0`:i.style.translate=""}td(s)}R2(S.get().currentRoom);const I2=()=>{const e=Kl().size,t=Ja.length,n=E("secrets"),s=n.querySelector(".secCount");s&&(s.textContent=`${e}/${t}`),n.setAttribute("aria-label",`Surprises, ${e} of ${t}`),fy()};function bc(){return window.innerHeight>window.innerWidth+40}function B2(e,t){for(const F of e)F.style.transform="";if(!bc()||!e.length)return;const n=t&&t.clientWidth>20?t.getBoundingClientRect():{left:0,top:0,right:window.innerWidth,bottom:window.innerHeight,width:window.innerWidth};if(n.width<20)return;const s=8,o=Math.max(n.left,0)+s,i=Math.min(n.right,window.innerWidth)-s,r=Math.max(n.top,0)+s,a=Math.min(n.bottom,window.innerHeight)-s,l=Math.max(40,i-o),c=Math.max(40,a-r),f=e.map(F=>F.getBoundingClientRect()).filter(F=>F.width>2&&F.height>2);if(!f.length)return;const h=Math.min(...f.map(F=>F.left)),g=Math.max(...f.map(F=>F.right)),y=Math.min(...f.map(F=>F.top)),b=Math.max(...f.map(F=>F.bottom)),$=Math.max(1,g-h),m=Math.max(1,b-y),u=Math.min(1,l/$,c/m);if(u>.995&&h>=o-1&&g<=i+1&&y>=r-1&&b<=a+1)return;const k=e[0].getScreenCTM(),L=k&&Math.hypot(k.a,k.b)||1,x=(h+g)/2,_=(y+b)/2,C=m*u,N=(o+i)/2,V=y>=r&&b<=a?_:Math.min(Math.max(_,r+C/2),a-C/2);for(const F of e){const re=F.getBoundingClientRect(),be=(re.left+re.right)/2,ve=(re.top+re.bottom)/2,j=N+(be-x)*u,O=V+(ve-_)*u;F.style.transformBox="fill-box",F.style.transformOrigin="center",F.style.transform=`translate(${((j-be)/L).toFixed(2)}px, ${((O-ve)/L).toFixed(2)}px) scale(${u.toFixed(3)})`}}function O2(){if(P!=="gameroom")return;const e=document.getElementById("grScroll");B2([...document.querySelectorAll(".neonSignArt")],e)}function _f(){P!=="ranch"||Ze||(document.querySelectorAll(".ranchSignArt").forEach(e=>{e.style.transform=""}),ht(),D2(),ih())}function ih(){if(P!=="ranch"||Ze)return;const e=document.getElementById("ranchScroll");if(!e)return;const t=e.getBoundingClientRect();document.querySelectorAll(".ranchSignArt").forEach(n=>{const s=n.getBoundingClientRect(),o=Math.min(t.right,innerWidth),i=Math.max(0,t.left-s.left)+Math.max(0,s.right-o);n.style.visibility=s.width>20&&i<8?"visible":"hidden"})}E("ranchScroll").addEventListener("scroll",()=>{P==="ranch"&&!Ze&&ih()},{passive:!0});function D2(){const e=document.querySelector(".doorHint"),t=document.getElementById("ranchScroll");if(!e||!t)return;e.style.transform="translateX(-50%)";const n=t.getBoundingClientRect(),s=8,o=Math.max(n.left,0)+s,i=Math.min(n.right,innerWidth)-s,r=Math.max(n.top,0)+s,a=Math.min(n.bottom,innerHeight)-s,l=e.getBoundingClientRect();let c=0;l.right>i&&(c-=l.right-i),l.left+c<o&&(c+=o-(l.left+c));let d=0;const f=t.querySelector(".savatar");if(f){const h=f.getBoundingClientRect(),y=f.querySelector(".nametag")?.getBoundingClientRect(),b=!!(y&&y.width>4&&y.height>4),$=b?Math.min(h.top,y.top):h.top,m=b?Math.min(h.left,y.left):h.left,u=b?Math.max(h.right,y.right):h.right,w=l.left+c;l.right+c>m-6&&w<u+6&&l.bottom+d>$-6&&l.top<h.top+h.height*.72&&(d+=$-48-(l.bottom+d))}if(l.top+d<r&&(d+=r-(l.top+d)),document.body.classList.contains("phone-portrait")){const h=document.querySelector(".ranchSign .ranchSignArt");if(h){const g=h.getBoundingClientRect(),y=l.left+c,b=l.right+c,$=l.top+d,m=l.bottom+d;if(g.width>20&&g.height>g.width*.7&&b>g.left+4&&y<g.right-4&&m>g.top+4&&$<g.bottom-4){let w=g.top-16-m;$+w<r&&(w+=r-($+w));const L=f?.querySelector(".nametag")?.getBoundingClientRect(),x=m+w;!(L&&L.width>4&&L.height>4&&x>L.top-12&&b>L.left-6&&y<L.right+6)&&x<=a&&(d+=w)}}}(c||d)&&(e.style.transform=`translate(calc(-50% + ${c.toFixed(1)}px), ${d.toFixed(1)}px)`)}const z2=X6({world:_p,roomW:ge,roomH:Ce,currentRoom:()=>S.get().currentRoom,sparkle:()=>B.sparkle(),tap:()=>B.click(),onFound:(e,t)=>{if(I2(),t){const n=E("secrets");n.classList.remove("pulse"),n.offsetWidth,n.classList.add("pulse"),setTimeout(()=>X("🎁 A secret surprise appeared in your drawer!"),1400),Zt()}}});S.subscribe((e,t)=>{(t.type==="room/switch"||t.type==="game/reset")&&z2.update()});I2();window.__eggs=()=>({found:[...Kl()]});eP();new URLSearchParams(location.search).has("shareqa")&&(window.__share={planShare:Cd,shareActions:Id,recoverShare:Bd,locateSnack:La,tryPass(e,t){const n=[];if(v){n.push(v.pid);for(const a of v.presence.keys())n.push(a)}const s=S.get().characters.find(a=>a.id===e),o=s?.held.left?.id||s?.held.right?.id||"",i=Cd({state:S.get(),fromId:e,toId:t,playerIds:n});if(!i.ok)return{...i,loc:La(S.get(),o)};for(const a of Id(i))S.dispatch(a);const r=Bd(S.get(),i);return r&&S.dispatch(r),{ok:!0,loc:La(S.get(),i.itemId),plan:i}}});const $f={restored:"The saved house had a hiccup, so we opened the last good copy.",unreadable:"We couldn't open the saved house, so we started a new one. The old one is kept safely on this iPad.",full:"This iPad is out of room, so new changes can't be saved yet. Your house is safe for now. To free space, delete old photos or apps in Settings › General › iPad Storage."},pd=ne.trouble(),H0=[pd?$f[pd]:"",ne.fullAtStart&&pd!=="full"?$f.full:""].filter(Boolean).join(" ");H0&&Bg(H0);ne.onTrouble(e=>Bg($f[e]));
