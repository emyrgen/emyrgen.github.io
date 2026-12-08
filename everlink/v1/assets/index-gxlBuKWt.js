(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const h={name:"Halden Tower",description:"Fictional 50-story residential tower in Manhattan",apartments:600,packageRoomCapacity:120},v={kestrel:{id:"kestrel",name:"Kestrel Parcel",color:"#d97706"},heron:{id:"heron",name:"Heron Express",color:"#2563eb"},osprey:{id:"osprey",name:"Osprey Logistics",color:"#0f766e"}},d=["09:00","09:15","09:30","09:45","10:00","10:15","10:30","10:45","11:00","11:15","11:30","11:45"],g=3,F=[{id:"b1",carrier:"kestrel",slot:0,type:"delivery"},{id:"b2",carrier:"heron",slot:1,type:"delivery"},{id:"b3",carrier:"osprey",slot:2,type:"pickup"},{id:"b4",carrier:"kestrel",slot:3,type:"delivery"},{id:"b5",carrier:"kestrel",slot:4,type:"delivery"},{id:"b6",carrier:"heron",slot:6,type:"pickup"},{id:"b7",carrier:"osprey",slot:7,type:"delivery"},{id:"b8",carrier:"heron",slot:9,type:"delivery"}],I=[{location:"roof",drone:!0,text:"A Kestrel Parcel drone lands at the shared rooftop station in its 09:00 slot."},{location:"roof",drone:!0,verified:!0,text:"Staff scan the label and weigh the package. Declared 2.4 kg, measured 2.4 kg, so the delivery is verified."},{location:"elevator-top",text:"Staff load the package into the freight elevator."},{location:"elevator-bottom",text:"The freight elevator takes it down to the package room on the lobby level."},{location:"room",roomChange:1,text:"The package is logged into the package room on shelf B-14."},{location:"room",text:"The tenant in apartment 37F gets a pickup notice."},{location:"tenant",roomChange:-1,billable:!0,text:"The tenant collects the package. Delivery complete."}],P=[{location:"tenant",text:"The tenant in apartment 22C brings a return to the package room."},{location:"room",roomChange:1,verified:!0,text:"Staff scan and weigh it. Declared 1.1 kg, measured 1.1 kg, so the return is verified."},{location:"room",text:"Staff stage it for the next Heron Express pickup at 10:30."},{location:"elevator-bottom",roomChange:-1,text:"Staff load the return into the freight elevator."},{location:"elevator-top",text:"The freight elevator takes it up to the roof."},{location:"roof",text:"The return waits in the rooftop staging locker."},{location:"roof",drone:!0,billable:!0,text:"A Heron Express drone collects it at 10:30. Return complete."}];function E(){return{bookings:F.map(e=>({...e,status:"confirmed",note:""})),closedSlots:[],roomCount:86,roomFull:!1,windClosure:!1,log:[],flow:null,billable:0,nextId:100,scenariosRun:[]}}function H(e,t){return e.bookings.some(n=>n.slot===t&&n.status!=="held")}function T(e,t){for(let n=Math.max(t,g);n<d.length;n+=1)if(!H(e,n)&&!e.closedSlots.includes(n))return n;return null}function a(e,t,n,o){e.log.unshift({kind:t,text:n,why:o})}function f(e){return v[e].name}function b(e){return e.type==="pickup"?"return pickup":e.medical?"urgent medical delivery":"delivery"}function M(e){const n=d[4],o=e.closedSlots.includes(4),s=e.bookings.find(m=>m.slot===4&&m.status!=="held"),r={id:`b${e.nextId++}`,carrier:"heron",slot:4,type:"delivery",status:"confirmed",note:""};if(e.bookings.push(r),e.scenariosRun.push("clash"),!o&&!s)return a(e,"info",`Heron Express asked for ${n} and got it.`,"The slot was open and free."),e;const c=o?`${n} is closed for wind, so no drone can land then.`:`${f(s.carrier)} already holds ${n}. The station takes one drone per slot, and the first confirmed booking keeps it.`,p=T(e,5);return p===null?(r.slot=-1,r.status="held",r.note=o?`Asked for ${n}, closed for wind`:`Asked for ${n}`,a(e,"held",`Heron Express's request for ${n} is held.`,`${c} No later open slot is free today.`),e):(r.slot=p,r.status="rescheduled",r.note=o?`Asked for ${n}, closed for wind`:`Asked for ${n}`,a(e,"rescheduled",`Heron Express asked for ${n} and is offered ${d[p]} instead.`,`${c} ${d[p]} is the next open, unoccupied slot.`),e)}function C(e,t,n){const o=T(e,n);return o===null?(t.status="held",t.slot=-1,t.note="No slot left today",null):(t.slot=o,t.status="rescheduled",o)}function D(e){const t=B(e);if(t===null)return a(e,"held","The urgent medical delivery from Osprey Logistics is held.","The station is closed for every remaining slot today."),e;const n={id:`b${e.nextId++}`,carrier:"osprey",slot:t,type:"delivery",medical:!0,status:"priority",note:""},o=e.bookings.find(s=>s.slot===t&&s.status!=="held");if(o){const s=d[t];o.slot=-1;const r=C(e,o,t+1);o.note=`Moved from ${s} for medical priority`,a(e,r===null?"held":"rescheduled",r===null?`${f(o.carrier)} ${b(o)} at ${s} is held.`:`${f(o.carrier)} ${b(o)} moves from ${s} to ${d[r]}.`,"Its slot was the earliest one available for the medical delivery.")}return e.bookings.push(n),a(e,"prioritized",`Osprey Logistics urgent medical delivery takes the ${d[t]} slot.`,"Medical deliveries get the earliest open slot under the building rules. Staff hand it straight to the tenant, so it never waits in the package room."),e.scenariosRun.push("medical"),e}function B(e){for(let t=g;t<d.length;t+=1){if(e.closedSlots.includes(t))continue;const n=e.bookings.find(o=>o.slot===t&&o.status!=="held");if(!n||!n.medical)return t}return null}function j(e){if(e.windClosure)return e;e.windClosure=!0;const t=[4,5,6];e.closedSlots.push(...t),a(e,"held","Wind closes the rooftop station from 10:00 to 10:45.","Forecast gusts of 38 mph are above the 30 mph limit set for this station (fictional figures).");const n=e.bookings.filter(o=>t.includes(o.slot)&&o.status!=="held").sort((o,s)=>+!!s.medical-+!!o.medical||o.slot-s.slot);return n.forEach(o=>{o.slot=-1}),n.forEach(o=>{const s=C(e,o,t[t.length-1]+1),r=o.type==="pickup"?"Staged returns wait safely in the rooftop locker until the carrier can fly.":o.medical?"Medical stays first in line once the station reopens.":"No drone lands while the station is closed. Flights resume in booking order.";o.medical&&(o.status="priority"),s!==null?o.note="Moved for wind closure":o.note="Held for wind closure, no slot left today",a(e,s===null?"held":"rescheduled",s===null?`${f(o.carrier)} ${b(o)} is held until a slot opens.`:`${f(o.carrier)} ${b(o)} moves to ${d[s]}.`,r)}),e.scenariosRun.push("wind"),e}function q(e){return e.roomFull||(e.roomFull=!0,e.roomCount=h.packageRoomCapacity,a(e,"held",`The package room is full (${h.packageRoomCapacity} of ${h.packageRoomCapacity} shelves).`,"Everlink stops accepting new inbound landings until tenants collect packages."),e.bookings.filter(t=>t.slot>=g&&t.type==="delivery"&&t.status!=="held").forEach(t=>{if(t.medical){a(e,"prioritized",`Osprey Logistics urgent medical delivery at ${d[t.slot]} still lands.`,"Staff hand it straight to the tenant, so it needs no shelf.");return}t.status="held",t.note="Package room full",a(e,"held",`${f(t.carrier)} delivery at ${d[t.slot]} is held.`,"There is no shelf for it. The carrier keeps the package until space frees up.")}),e.bookings.filter(t=>t.slot>=g&&t.type==="pickup"&&t.status!=="held").forEach(t=>{a(e,"info",`${f(t.carrier)} return pickup at ${d[t.slot]} goes ahead.`,"Pickups take packages out of the building and free up space.")}),a(e,"info","Tenants with packages waiting get a reminder to collect them.","Freeing shelves lets held deliveries land again."),e.scenariosRun.push("roomFull")),e}function U(e,t){return t==="delivery"&&e.roomFull?{ok:!1,reason:"The package room is full, so inbound deliveries are held. Reset the demo to run a delivery."}:t==="return"&&e.windClosure?{ok:!1,reason:"The rooftop station is closed for wind, so a return would wait in the rooftop locker. Reset the demo to run a full return."}:(e.flow={kind:t,step:0,done:!1},L(e),{ok:!0})}function x(e){return e==="delivery"?I:P}function L(e){const t=x(e.flow.kind),n=t[e.flow.step];n.roomChange&&(e.roomCount=Math.max(0,Math.min(h.packageRoomCapacity,e.roomCount+n.roomChange))),n.billable&&(e.billable+=1),e.flow.step===t.length-1&&(e.flow.done=!0)}function W(e){return!e.flow||e.flow.done||(e.flow.step+=1,L(e)),e}function _(e){return e.flow?x(e.flow.kind)[e.flow.step]:null}function K(e){return x(e).length}function k({fee:e,share:t,transactions:n}){const o=Number(e)||0,s=(Number(t)||0)/100,r=Number(n)||0;return{perTransaction:o*s,total:o*s*r}}let l=E(),$="";const z={roof:[100,46],"elevator-top":[161,78],"elevator-bottom":[161,468],room:[86,474],tenant:[130,482]},R=[{id:"clash",label:"Slot clash",run:M,hint:"Two carriers want 10:00"},{id:"medical",label:"Urgent medical delivery",run:D,hint:"A medical package needs the next slot"},{id:"wind",label:"Wind closure",run:j,hint:"High wind closes the roof 10:00 to 10:45"},{id:"roomFull",label:"Package room full",run:q,hint:"No shelves left for new deliveries"}],V={held:"Held",rescheduled:"Rescheduled",prioritized:"Prioritized",info:"Note"},Y={confirmed:"Confirmed",held:"Held",rescheduled:"Rescheduled",priority:"Priority"};function G(){let e="";for(let t=70;t<440;t+=7.5)e+=`<line x1="44" x2="146" y1="${t}" y2="${t}" class="floor" />`;return e}document.querySelector("#app").innerHTML=`
  <header class="top">
    <div class="brand"><span class="logo" aria-hidden="true"></span>Everlink</div>
    <div class="tag">Building owner demo · v1</div>
  </header>
  <main>
    <section class="intro">
      <h1>${h.name}: one rooftop station, three carriers</h1>
      <p>${h.description}, ${h.apartments} apartments. See how drone deliveries and returns would move through your building, and how Everlink keeps a shared rooftop schedule running.</p>
      <p class="fine">Every building, carrier, tenant and figure in this demo is fictional.</p>
    </section>

    <section class="card flow" aria-labelledby="flow-h">
      <h2 id="flow-h">How a package moves through the building</h2>
      <div class="flow-grid">
        <svg class="tower" viewBox="0 0 200 510" role="img" aria-label="Cutaway of the tower showing the rooftop station, freight elevator and package room">
          <rect x="40" y="60" width="140" height="440" class="body" />
          ${G()}
          <rect x="150" y="60" width="22" height="440" class="shaft" />
          <rect id="car" x="152" y="70" width="18" height="18" rx="2" class="car" />
          <rect x="60" y="52" width="80" height="8" rx="2" class="pad" />
          <text x="100" y="74" class="lbl">Rooftop station</text>
          <rect x="46" y="444" width="98" height="52" class="room" />
          <text x="95" y="458" class="lbl">Package room</text>
          <text x="161" y="56" class="lbl small">Freight</text>
          <text x="161" y="508" class="lbl small">Lobby</text>
          <g id="drone" class="drone hidden">
            <rect x="86" y="18" width="28" height="8" rx="3" />
            <line x1="80" y1="16" x2="92" y2="16" /><line x1="108" y1="16" x2="120" y2="16" />
          </g>
          <g id="pkg" class="pkg hidden"><rect x="-7" y="-7" width="14" height="14" rx="2" /><line x1="-7" y1="0" x2="7" y2="0" /></g>
        </svg>
        <div class="flow-side">
          <div class="flow-buttons">
            <button id="start-delivery" class="primary">Run a delivery</button>
            <button id="start-return" class="primary alt">Run a return</button>
          </div>
          <div class="step-box" aria-live="polite">
            <div id="step-count" class="step-count">Pick a delivery or a return to start.</div>
            <p id="step-text" data-testid="step-text"></p>
            <div id="verified" class="verified hidden">✓ Scanned and weighed</div>
          </div>
          <button id="next-step" disabled>Next step</button>
          <dl class="stats">
            <div><dt>Package room</dt><dd id="room-count"></dd></div>
            <div><dt>Verified transactions this session</dt><dd id="billable" data-testid="billable"></dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section class="card" aria-labelledby="sched-h">
      <h2 id="sched-h">Shared rooftop station schedule</h2>
      <p class="sub">Today, 15-minute landing slots. The demo clock reads 09:40, so earlier slots have already flown.</p>
      <ul class="legend">${Object.values(v).map(e=>`<li><span class="dot" style="background:${e.color}"></span>${e.name}</li>`).join("")}</ul>
      <ol id="schedule" class="schedule"></ol>
    </section>

    <section class="card" aria-labelledby="sc-h">
      <h2 id="sc-h">Try a scenario</h2>
      <p class="sub">Each one changes the schedule above and explains what Everlink did. Scenarios stack until you reset.</p>
      <div class="scenarios">
        ${R.map(e=>`<button class="scenario" data-scenario="${e.id}"><strong>${e.label}</strong><span>${e.hint}</span></button>`).join("")}
      </div>
      <button id="reset" class="reset">Reset demo</button>
    </section>

    <section class="card" aria-labelledby="log-h">
      <h2 id="log-h">What Everlink did, and why</h2>
      <ul id="log" class="log" aria-live="polite"></ul>
    </section>

    <section class="card" aria-labelledby="earn-h">
      <div class="earn-head">
        <h2 id="earn-h">Illustrative earnings</h2>
        <button id="earn-toggle" aria-expanded="false" aria-controls="earn-body">Show illustrative earnings</button>
      </div>
      <div id="earn-body" class="hidden">
        <p class="sub">A billable transaction here means one verified delivery or return through the rooftop station. The fee and share below are assumptions for discussion, not offers.</p>
        <div class="inputs">
          <label>Fee per billable transaction <span class="badge">Assumption</span>
            <span class="field">$<input id="fee" type="number" min="0" step="0.05" value="1.25" inputmode="decimal" /></span></label>
          <label>Owner share <span class="badge">Assumption</span>
            <span class="field"><input id="share" type="number" min="0" max="100" step="1" value="20" inputmode="numeric" />%</span></label>
          <label>Example transactions per day <span class="badge">Assumption</span>
            <span class="field"><input id="daily" type="number" min="0" step="10" value="150" inputmode="numeric" /></span></label>
        </div>
        <dl class="results">
          <div><dt>Owner share per transaction <span class="badge est">Estimate</span></dt><dd id="e-per"></dd></div>
          <div><dt>This demo session <span class="badge est">Estimate</span></dt><dd id="e-session"></dd></div>
          <div><dt>Example 30-day month <span class="badge est">Estimate</span></dt><dd id="e-month"></dd></div>
        </dl>
      </div>
    </section>
  </main>
  <footer>Everlink demo v1 · fictional data · not an offer</footer>
`;const i=e=>document.querySelector(e),w=e=>e.toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:2,maximumFractionDigits:2});function J(){const e=d.map((n,o)=>{const s=l.bookings.filter(u=>u.slot===o),r=l.closedSlots.includes(o),c=o<g,p=s.map(u=>{const S=v[u.carrier],O=u.type==="pickup"?"Return pickup":u.medical?"Urgent medical delivery":"Delivery";return`<div class="bk ${u.status}" style="--c:${S.color}"><span class="dot"></span><span class="who">${S.name}</span><span class="what">${O}</span><span class="st">${Y[u.status]}</span>${u.note?`<span class="note">${u.note}</span>`:""}</div>`}).join(""),m=r?'<div class="closed">Closed: wind</div>':s.length?"":'<div class="free">Open</div>';return`<li class="${c?"past":""} ${r?"is-closed":""}"><time>${n}</time><div class="slot">${r&&s.length?'<div class="closed">Closed: wind</div>':""}${p}${m}</div></li>`}),t=l.bookings.filter(n=>n.status==="held"&&n.slot<0);t.length&&e.push(`<li class="held-row"><time>Waiting</time><div class="slot">${t.map(n=>{const o=v[n.carrier],s=n.type==="pickup"?"Return pickup":"Delivery";return`<div class="bk held" style="--c:${o.color}"><span class="dot"></span><span class="who">${o.name}</span><span class="what">${s}</span><span class="st">Held</span><span class="note">${n.note}</span></div>`}).join("")}</div></li>`),i("#schedule").innerHTML=e.join("")}function Q(){i("#log").innerHTML=l.log.length?l.log.map(e=>`<li class="${e.kind}"><span class="kind">${V[e.kind]}</span><p>${e.text}</p><p class="why"><strong>Why:</strong> ${e.why}</p></li>`).join(""):'<li class="empty">Nothing has happened yet. Try a scenario.</li>'}function X(){const e=_(l),t=i("#pkg"),n=i("#drone");if(!e)t.classList.add("hidden"),n.classList.add("hidden"),i("#step-count").textContent=$||"Pick a delivery or a return to start.",i("#step-text").textContent="",i("#verified").classList.add("hidden"),i("#next-step").disabled=!0;else{const[o,s]=z[e.location];t.classList.remove("hidden"),t.style.transform=`translate(${o}px, ${s}px)`,n.classList.toggle("hidden",!e.drone);const r=e.location==="elevator-bottom"||e.location==="room"||e.location==="tenant"?460:70;i("#car").setAttribute("y",r);const c=K(l.flow.kind),p=l.flow.kind==="delivery"?"Delivery":"Return";i("#step-count").textContent=`${p} · step ${l.flow.step+1} of ${c}`,i("#step-text").textContent=e.text;const m=(l.flow.kind==="delivery",l.flow.step>=1);i("#verified").classList.toggle("hidden",!m),i("#next-step").disabled=l.flow.done,i("#next-step").textContent=l.flow.done?"Done":"Next step"}i("#room-count").textContent=`${l.roomCount} of ${h.packageRoomCapacity} shelves${l.roomFull?" (full)":""}`,i("#billable").textContent=String(l.billable)}function Z(){document.querySelectorAll("[data-scenario]").forEach(e=>{const t=l.scenariosRun.includes(e.dataset.scenario);e.disabled=t,e.classList.toggle("ran",t)})}function N(){const e=i("#fee").value,t=i("#share").value,n=k({fee:e,share:t,transactions:1});i("#e-per").textContent=w(n.perTransaction),i("#e-session").textContent=`${w(k({fee:e,share:t,transactions:l.billable}).total)} from ${l.billable} transaction${l.billable===1?"":"s"}`,i("#e-month").textContent=w(k({fee:e,share:t,transactions:Number(i("#daily").value)*30}).total)}function y(){J(),Q(),X(),Z(),N()}function A(e){const t=U(l,e);$=t.ok?"":t.reason,t.ok||(l.flow=null),y()}i("#start-delivery").addEventListener("click",()=>A("delivery"));i("#start-return").addEventListener("click",()=>A("return"));i("#next-step").addEventListener("click",()=>{W(l),y()});document.querySelectorAll("[data-scenario]").forEach(e=>{e.addEventListener("click",()=>{R.find(t=>t.id===e.dataset.scenario).run(l),y(),i("#log").scrollIntoView({behavior:"smooth",block:"nearest"})})});i("#reset").addEventListener("click",()=>{l=E(),$="",y()});i("#earn-toggle").addEventListener("click",e=>{const t=e.currentTarget.getAttribute("aria-expanded")==="true";e.currentTarget.setAttribute("aria-expanded",String(!t)),e.currentTarget.textContent=t?"Show illustrative earnings":"Hide illustrative earnings",i("#earn-body").classList.toggle("hidden",t)});["#fee","#share","#daily"].forEach(e=>i(e).addEventListener("input",N));y();
