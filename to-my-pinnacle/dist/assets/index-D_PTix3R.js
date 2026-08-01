(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();const m={flask:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="11" y="14" width="20" height="23" rx="3"/>
    <path d="M31 19h4a4 4 0 0 1 0 8h-4"/>
    <path d="M16 8c0 2 2 2 2 4s-2 2-2 4M24 8c0 2 2 2 2 4s-2 2-2 4"/>
  </svg>`,shoes:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M7 33c0-4 2.5-6.5 5.5-8.5 4-2.7 6-6.7 8.7-9l2.8 2.9c-1 2-.8 4 1.2 5l13 5.7c2 .9 2.8 2.2 2.8 4.1v2.8H7z"/>
    <path d="M7 33h34"/>
    <path d="M16 21c1.3 1.6 3 2.6 5 3"/>
  </svg>`,umbrella:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6 22C7 13 14.5 6 24 6s17 7 18 16H6z"/>
    <path d="M24 6v-2"/>
    <path d="M24 22v16.5a3.5 3.5 0 0 1-6 2.5"/>
  </svg>`,necklace:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 9c3.5 11 11 18 16 18s12.5-7 16-18"/>
    <path d="M24 27l-5 9 5 5 5-5z"/>
  </svg>`,outing:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="24" cy="24" r="17"/>
    <path d="M31 17l-4.5 11.5L15 33l4.5-11.5z"/>
    <circle cx="24" cy="24" r="1.6" fill="currentColor" stroke="none"/>
  </svg>`,custom:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="8" y="20" width="32" height="20" rx="2"/>
    <path d="M8 27h32"/>
    <path d="M24 20v20"/>
    <path d="M24 20c-3.5-7-14-6.5-14-1.3 0 3.3 5 3.6 14 1.3zM24 20c3.5-7 14-6.5 14-1.3 0 3.3-5 3.6-14 1.3z"/>
  </svg>`},a={herName:"my Pinnacle",welcome:{eyebrow:"Girlfriend's Day",title:"For the girl who is the whole point of the climb.",sub:"I made you something. There's a mountain to climb, a letter to read, and a gift hidden in it somewhere. Only one rule: whichever one you pick is the one you get.",cta:"Choose Your Gift"},giftIntro:{eyebrow:"Six sealed gifts",title:"Pick one. No peeking, no take-backs.",sub:"Whatever's under the card you choose is what's coming your way. Choose with your heart, not your head."},heroSub:"Now that it's decided — we're doing the rest of this the only way that felt right: climbing. Scroll up through camp after camp. There's a summit waiting at the top, and it has your name on it.",campI:{marker:"CAMP I — 1,400m",title:"Where it started",body:"I still remember the exact, ordinary moment I realized you weren't ordinary at all. Somewhere between then and now, you stopped being a person I was getting to know and became the person I plan my life around."},campII:{marker:"CAMP II — 3,200m",title:"A few reasons, flipped",cards:[{front:"01",back:"The way you laugh before the joke is even finished."},{front:"02",back:"How you remember the small things I mention once."},{front:"03",back:"You make hard days feel survivable, just by texting back."},{front:"04",back:"You're the calmest, most stubbornly kind person I know."}]},campIII:{marker:"CAMP III — 5,600m — STORM RIDGE",title:"A letter, for the exposed part of the climb",letter:["There's a stretch on every mountain where the weather turns and you find out what you're actually made of. I've had a few of those this year, and you were there for every single one.","Not fixing things. Not disappearing either. Just — there. Steady. Somehow making the wind feel smaller.","I don't say it enough, so I'm saying it here, at altitude, where it counts: thank you for being the reason the hard parts feel climbable."],signoff:"— still climbing, still choosing you"},summit:{buttonLabel:"Plant the flag",revealTitle:"You are my Pinnacle.",revealBody:"Not the destination — the whole reason the climb is worth doing. Happy Girlfriend's Day. Here's to every peak still ahead of us, and to doing them together, one ridiculous, wonderful step at a time.",date:new Date().toLocaleDateString(void 0,{year:"numeric",month:"long",day:"numeric"})}},$=[{id:"flask",label:"A Travel Mug, Just For You",icon:m.flask},{id:"shoes",label:"A New Pair of Shoes",icon:m.shoes},{id:"umbrella",label:"An Umbrella",icon:m.umbrella},{id:"necklace",label:"A Necklace",icon:m.necklace},{id:"outing",label:"A Day Out, Just Us",icon:m.outing},{id:"custom",label:"Something Only You Would Pick",icon:m.custom}],S=document.getElementById("app");S.innerHTML=`
  <section class="screen active" id="screenWelcome">
    <div class="night-bg" id="starsWelcome"></div>
    <div class="screen-content">
      <div class="eyebrow">${a.welcome.eyebrow}</div>
      <h1 class="screen-title">${a.welcome.title}</h1>
      <p class="screen-sub">${a.welcome.sub}</p>
      <button class="primary-btn" id="toGiftBtn">${a.welcome.cta} &rarr;</button>
    </div>
  </section>

  <section class="screen" id="screenGift">
    <div class="night-bg" id="starsGift"></div>
    <div class="screen-content wide">
      <div class="eyebrow">${a.giftIntro.eyebrow}</div>
      <h1 class="screen-title small">${a.giftIntro.title}</h1>
      <p class="screen-sub">${a.giftIntro.sub}</p>

      <div class="gift-grid" id="giftGrid">
        ${$.map((t,e)=>`
          <button class="gift-card" data-i="${e}" aria-label="Sealed gift ${e+1}">
            <span class="gift-card-inner">
              <span class="gift-face gift-front">
                <span class="wax-seal">?</span>
              </span>
              <span class="gift-face gift-back">
                <span class="gift-icon">${t.icon}</span>
                <span class="gift-label">${t.label}</span>
              </span>
            </span>
          </button>`).join("")}
      </div>

      <div class="gift-result" id="giftResult">
        <p id="giftResultText"></p>
        <button class="primary-btn" id="toClimbBtn">Continue the Climb &rarr;</button>
      </div>
    </div>
  </section>

  <div id="climbRoot">
    <div class="sky" id="sky"></div>
    <canvas class="stars" id="stars"></canvas>

    <div class="mountain-wrap" id="mountainWrap">
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none">
        <defs>
          <clipPath id="climbClip">
            <rect id="climbRect" x="0" y="400" width="1000" height="0" />
          </clipPath>
        </defs>
        <polygon points="0,400 0,260 180,90 340,220 520,40 680,190 840,120 1000,260 1000,400"
          fill="rgba(247,245,239,0.08)" />
        <polygon class="mountain-fill" clip-path="url(#climbClip)"
          points="0,400 0,260 180,90 340,220 520,40 680,190 840,120 1000,260 1000,400" />
      </svg>
    </div>

    <div class="altimeter">
      <div class="altimeter-rail">
        <div class="altimeter-dot" id="altDot"></div>
        <div class="altimeter-label" id="altLabel">BASE CAMP</div>
      </div>
    </div>

    <main>
      <section class="hero">
        <div class="eyebrow">Girlfriend's Day &middot; an ascent</div>
        <h1>To <span class="name">${a.herName}</span>,<br />the climb starts here</h1>
        <p class="sub">${a.heroSub}</p>
        <div class="scroll-cue"><span class="arrow">&#8595;</span> scroll to begin the climb</div>
      </section>

      <section class="camp">
        <div class="camp-marker">${a.campI.marker}</div>
        <h2 class="camp-title">${a.campI.title}</h2>
        <p class="camp-body">${a.campI.body}</p>
      </section>

      <section class="camp">
        <div class="camp-marker">${a.campII.marker}</div>
        <h2 class="camp-title">${a.campII.title}</h2>
        <p class="camp-body" style="margin-bottom:0;">Tap each card.</p>
        <div class="cards" id="cards">
          ${a.campII.cards.map((t,e)=>`
            <div class="card" data-i="${e}">
              <div class="card-inner">
                <div class="card-face card-front">${t.front}</div>
                <div class="card-face card-back">${t.back}</div>
              </div>
            </div>`).join("")}
        </div>
      </section>

      <section class="camp">
        <div class="camp-marker">${a.campIII.marker}</div>
        <h2 class="camp-title">${a.campIII.title}</h2>
        <div class="letter">
          ${a.campIII.letter.map(t=>`<p>${t}</p>`).join("")}
          <p class="signoff">${a.campIII.signoff}</p>
        </div>
      </section>

      <section class="summit">
        <div class="camp-marker">SUMMIT — 8,848m</div>
        <h2 class="camp-title">You made it.</h2>
        <p class="camp-body">One flag, one view, one very overdue message.</p>
        <button class="flag-btn" id="flagBtn">${a.summit.buttonLabel}</button>
        <div class="summit-reveal" id="summitReveal">
          <h2>${a.summit.revealTitle}</h2>
          <p>${a.summit.revealBody}</p>
          <p class="summit-gift-line" id="summitGiftLine"></p>
          <div class="summit-date">${a.summit.date}</div>
        </div>
      </section>
    </main>
  </div>
`;function x(t){for(let n=0;n<46;n++){const s=document.createElement("span");s.className="twinkle",s.style.left=`${Math.random()*100}%`,s.style.top=`${Math.random()*100}%`,s.style.setProperty("--d",`${2+Math.random()*3}s`),s.style.setProperty("--delay",`${Math.random()*3}s`),s.style.width=s.style.height=`${1+Math.random()*2}px`,t.appendChild(s)}}x(document.getElementById("starsWelcome"));x(document.getElementById("starsGift"));const T=document.getElementById("screenWelcome"),g=document.getElementById("screenGift"),P=document.getElementById("climbRoot");document.documentElement.classList.add("lock-scroll");function R(t,e){t.classList.remove("active"),setTimeout(()=>{t.style.display="none",e.style.display="flex",requestAnimationFrame(()=>e.classList.add("active"))},500)}document.getElementById("toGiftBtn").addEventListener("click",()=>{R(T,g)});document.getElementById("toClimbBtn").addEventListener("click",()=>{g.classList.remove("active"),setTimeout(()=>{g.style.display="none",document.documentElement.classList.remove("lock-scroll"),P.style.display="block",window.scrollTo(0,0),h()},500)});let p=null;const G=document.getElementById("giftGrid"),N=document.getElementById("giftResult"),H=document.getElementById("giftResultText"),O=document.getElementById("summitGiftLine");G.addEventListener("click",t=>{if(p)return;const e=t.target.closest(".gift-card");if(!e)return;const n=Number(e.dataset.i);p=$[n],e.classList.add("flipped","chosen"),document.querySelectorAll(".gift-card").forEach(s=>{s!==e&&s.classList.add("locked")}),F(e),H.innerHTML=`You picked <strong>${p.label}</strong>. Locked in — that one's yours. 🎁`,O.textContent=`(And somewhere between base camp and here, ${p.label.toLowerCase()} is already on its way to you.)`,setTimeout(()=>N.classList.add("shown"),400)});function F(t){const e=t.getBoundingClientRect(),n=e.left+e.width/2,s=e.top+e.height/2;for(let o=0;o<14;o++){const i=document.createElement("div");i.className="sparkle",i.style.left=`${n}px`,i.style.top=`${s}px`,document.body.appendChild(i);const r=Math.PI*2*o/14,b=60+Math.random()*50,L=Math.cos(r)*b,C=Math.sin(r)*b,A=i.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${L}px, ${C}px) scale(0)`,opacity:0}],{duration:700+Math.random()*300,easing:"ease-out"});A.onfinish=()=>i.remove()}}const W=document.getElementById("sky"),w=document.getElementById("climbRect"),D=document.getElementById("altDot"),k=document.getElementById("altLabel"),u=[{pos:0,color:[22,27,51]},{pos:.35,color:[66,58,107]},{pos:.7,color:[232,93,76]},{pos:1,color:[242,184,75]}];function z(t,e,n){return t+(e-t)*n}function j(t){for(let e=0;e<u.length-1;e++){const n=u[e],s=u[e+1];if(t>=n.pos&&t<=s.pos){const o=(t-n.pos)/(s.pos-n.pos||1);return n.color.map((i,r)=>Math.round(z(i,s.color[r],o)))}}return u[u.length-1].color}const I=[{t:0,label:"BASE CAMP"},{t:.2,label:"CAMP I — 1,400m"},{t:.45,label:"CAMP II — 3,200m"},{t:.7,label:"STORM RIDGE — 5,600m"},{t:.95,label:"SUMMIT — 8,848m"}];function Y(t){let e=I[0].label;for(const n of I)t>=n.t&&(e=n.label);return e}let y=!1;function h(){const t=document.documentElement,e=t.scrollHeight-t.clientHeight,n=e>0?Math.min(1,Math.max(0,t.scrollTop/e)):0,[s,o,i]=j(n);W.style.background=`linear-gradient(180deg, rgb(${s},${o},${i}), rgb(${Math.round(s*.7)},${Math.round(o*.7)},${Math.round(i*.7)}))`,w.setAttribute("y",String(400-n*400)),w.setAttribute("height",String(n*400));const r=window.innerHeight*.6;D.style.bottom=`${n*r}px`,k.style.bottom=`${n*r}px`,k.textContent=Y(n),y=!1}window.addEventListener("scroll",()=>{y||(requestAnimationFrame(h),y=!0)});window.addEventListener("resize",h);h();const d=document.getElementById("stars"),l=d.getContext("2d");let E=[],c=null;const q=/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)&&(!navigator.hardwareConcurrency||navigator.hardwareConcurrency<=4),U=q?14e3:9e3;function B(){const t=Math.min(window.devicePixelRatio||1,2);d.width=window.innerWidth*t,d.height=window.innerHeight*t,d.style.width=window.innerWidth+"px",d.style.height=window.innerHeight+"px",l.setTransform(1,0,0,1,0,0),l.scale(t,t);const e=Math.floor(window.innerWidth*window.innerHeight/U);E=Array.from({length:e},()=>({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight*.7,r:Math.random()*1.4+.2,phase:Math.random()*Math.PI*2}))}B();let M;window.addEventListener("resize",()=>{clearTimeout(M),M=setTimeout(B,150)});function v(t){l.save(),l.setTransform(1,0,0,1,0,0),l.clearRect(0,0,d.width,d.height),l.restore();for(const e of E){const n=.5+.5*Math.sin(t/900+e.phase);l.globalAlpha=.15+n*.5,l.fillStyle="#F7F5EF",l.beginPath(),l.arc(e.x,e.y,e.r,0,Math.PI*2),l.fill()}l.globalAlpha=1,c=requestAnimationFrame(v)}c=requestAnimationFrame(v);document.addEventListener("visibilitychange",()=>{document.hidden&&c?(cancelAnimationFrame(c),c=null):!document.hidden&&!c&&(c=requestAnimationFrame(v))});document.getElementById("cards").addEventListener("click",t=>{const e=t.target.closest(".card");e&&e.classList.toggle("flipped")});const f=document.getElementById("flagBtn"),J=document.getElementById("summitReveal");function K(){for(let e=0;e<24;e++)setTimeout(()=>{const n=document.createElement("div");n.className="heart",n.textContent="♥";const s=Math.random()*window.innerWidth;n.style.left=`${s}px`,n.style.top=`${window.innerHeight+20}px`,n.style.fontSize=`${12+Math.random()*16}px`,n.style.opacity=String(.6+Math.random()*.4),document.body.appendChild(n);const o=(Math.random()-.5)*160,i=2600+Math.random()*1800,r=n.animate([{transform:"translate(0, 0) rotate(0deg)",opacity:n.style.opacity},{transform:`translate(${o}px, -${window.innerHeight+120}px) rotate(${(Math.random()-.5)*60}deg)`,opacity:0}],{duration:i,easing:"ease-out"});r.onfinish=()=>n.remove()},e*90)}f.addEventListener("click",()=>{J.classList.add("shown"),K(),f.disabled=!0,f.style.opacity="0.5",f.style.cursor="default"});"screen"in window&&"orientation"in window.screen&&window.screen.orientation.addEventListener("change",()=>{setTimeout(h,200)});
