(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const h of i.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&o(h)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const u={name:"Halden Tower",description:"Fictional 50-story residential tower in Manhattan",apartments:600,packageRoomCapacity:120},g={kestrel:{id:"kestrel",name:"Kestrel Parcel",color:"#d97706"},heron:{id:"heron",name:"Heron Express",color:"#2563eb"},osprey:{id:"osprey",name:"Osprey Logistics",color:"#0f766e"}},a=["09:00","09:15","09:30","09:45","10:00","10:15","10:30","10:45","11:00","11:15","11:30","11:45"],f=3,A=[{id:"b1",carrier:"kestrel",slot:0,type:"delivery"},{id:"b2",carrier:"heron",slot:1,type:"delivery"},{id:"b3",carrier:"osprey",slot:2,type:"pickup"},{id:"b4",carrier:"kestrel",slot:3,type:"delivery"},{id:"b5",carrier:"kestrel",slot:4,type:"delivery"},{id:"b6",carrier:"heron",slot:6,type:"pickup"},{id:"b7",carrier:"osprey",slot:7,type:"delivery"},{id:"b8",carrier:"heron",slot:9,type:"delivery"}],H=[{location:"roof",drone:!0,text:"A Kestrel Parcel drone lands at the shared rooftop station in its 09:00 slot."},{location:"roof",drone:!0,verified:!0,text:"Staff scan the label and weigh the package. Declared 2.4 kg, measured 2.4 kg, so the delivery is verified."},{location:"elevator-top",text:"Staff load the package into the freight elevator."},{location:"elevator-bottom",text:"The freight elevator takes it down to the package room on the lobby level."},{location:"room",roomChange:1,text:"The package is logged into the package room on shelf B-14."},{location:"room",text:"The tenant in apartment 37F gets a pickup notice."},{location:"tenant",roomChange:-1,billable:!0,text:"The tenant collects the package. Delivery complete."}],I=[{location:"tenant",text:"The tenant in apartment 22C brings a return to the package room."},{location:"room",roomChange:1,verified:!0,text:"Staff scan and weigh it. Declared 1.1 kg, measured 1.1 kg, so the return is verified."},{location:"room",text:"Staff stage it for the next Heron Express pickup at 10:30."},{location:"elevator-bottom",roomChange:-1,text:"Staff load the return into the freight elevator."},{location:"elevator-top",text:"The freight elevator takes it up to the roof."},{location:"roof",text:"The return waits in the rooftop staging locker."},{location:"roof",drone:!0,billable:!0,text:"A Heron Express drone collects it at 10:30. Return complete."}];function E(){return{bookings:A.map(e=>({...e,status:"confirmed",note:""})),closedSlots:[],roomCount:86,roomFull:!1,windClosure:!1,log:[],flow:null,billable:0,nextId:100,scenariosRun:[]}}function P(e,t){return e.bookings.some(n=>n.slot===t&&n.status!=="held")}function T(e,t){for(let n=Math.max(t,f);n<a.length;n+=1)if(!P(e,n)&&!e.closedSlots.includes(n))return n;return null}function d(e,t,n,o){e.log.unshift({kind:t,text:n,why:o})}function p(e){return g[e].name}function y(e){return e.type==="pickup"?"return pickup":e.medical?"urgent medical delivery":"delivery"}function M(e){const n=e.bookings.find(i=>i.slot===4&&i.status!=="held"),o={id:`b${e.nextId++}`,carrier:"heron",slot:4,type:"delivery",status:"confirmed",note:""};if(!n)return e.bookings.push(o),d(e,"info",`Heron Express asked for ${a[4]} and got it.`,"The slot was free."),e;const s=T(e,5);return s===null?(o.status="held",o.note="Waiting for a free slot",e.bookings.push(o),d(e,"held",`Heron Express ${a[4]} request is held.`,`${p(n.carrier)} already has that slot and no later slot is free today.`),e.scenariosRun.push("clash"),e):(o.slot=s,o.status="rescheduled",o.note=`Asked for ${a[4]}`,e.bookings.push(o),d(e,"rescheduled",`Heron Express asked for ${a[4]}, which ${p(n.carrier)} already holds. Heron is offered ${a[s]} instead.`,"The station takes one drone per slot, and the first confirmed booking keeps it. The next free slot goes to the second request."),e.scenariosRun.push("clash"),e)}function C(e,t,n){const o=T(e,n);return o===null?(t.status="held",t.slot=-1,t.note="No slot left today",null):(t.slot=o,t.status="rescheduled",o)}function D(e){const t=B(e);if(t===null)return d(e,"held","The urgent medical delivery from Osprey Logistics is held.","The station is closed for every remaining slot today."),e;const n={id:`b${e.nextId++}`,carrier:"osprey",slot:t,type:"delivery",medical:!0,status:"priority",note:""},o=e.bookings.find(s=>s.slot===t&&s.status!=="held");if(o){const s=a[t];o.slot=-1;const i=C(e,o,t+1);o.note=`Moved from ${s} for medical priority`,d(e,i===null?"held":"rescheduled",i===null?`${p(o.carrier)} ${y(o)} at ${s} is held.`:`${p(o.carrier)} ${y(o)} moves from ${s} to ${a[i]}.`,"Its slot was the earliest one available for the medical delivery.")}return e.bookings.push(n),d(e,"prioritized",`Osprey Logistics urgent medical delivery takes the ${a[t]} slot.`,"Medical deliveries get the earliest open slot under the building rules. Staff hand it straight to the tenant, so it never waits in the package room."),e.scenariosRun.push("medical"),e}function B(e){for(let t=f;t<a.length;t+=1){if(e.closedSlots.includes(t))continue;const n=e.bookings.find(o=>o.slot===t&&o.status!=="held");if(!n||!n.medical)return t}return null}function q(e){if(e.windClosure)return e;e.windClosure=!0;const t=[4,5,6];e.closedSlots.push(...t),d(e,"held","Wind closes the rooftop station from 10:00 to 10:45.","Forecast gusts of 38 mph are above the 30 mph limit set for this station (fictional figures).");const n=e.bookings.filter(o=>t.includes(o.slot)&&o.status!=="held").sort((o,s)=>+!!s.medical-+!!o.medical||o.slot-s.slot);return n.forEach(o=>{o.slot=-1}),n.forEach(o=>{const s=C(e,o,t[t.length-1]+1),i=o.type==="pickup"?"Staged returns wait safely in the rooftop locker until the carrier can fly.":o.medical?"Medical stays first in line once the station reopens.":"No drone lands while the station is closed. Flights resume in booking order.";o.medical&&(o.status="priority"),s!==null?o.note="Moved for wind closure":o.note="Held for wind closure, no slot left today",d(e,s===null?"held":"rescheduled",s===null?`${p(o.carrier)} ${y(o)} is held until a slot opens.`:`${p(o.carrier)} ${y(o)} moves to ${a[s]}.`,i)}),e.scenariosRun.push("wind"),e}function W(e){return e.roomFull||(e.roomFull=!0,e.roomCount=u.packageRoomCapacity,d(e,"held",`The package room is full (${u.packageRoomCapacity} of ${u.packageRoomCapacity} shelves).`,"Everlink stops accepting new inbound landings until tenants collect packages."),e.bookings.filter(t=>t.slot>=f&&t.type==="delivery"&&t.status!=="held").forEach(t=>{if(t.medical){d(e,"prioritized",`Osprey Logistics urgent medical delivery at ${a[t.slot]} still lands.`,"Staff hand it straight to the tenant, so it needs no shelf.");return}t.status="held",t.note="Package room full",d(e,"held",`${p(t.carrier)} delivery at ${a[t.slot]} is held.`,"There is no shelf for it. The carrier keeps the package until space frees up.")}),e.bookings.filter(t=>t.slot>=f&&t.type==="pickup"&&t.status!=="held").forEach(t=>{d(e,"info",`${p(t.carrier)} return pickup at ${a[t.slot]} goes ahead.`,"Pickups take packages out of the building and free up space.")}),d(e,"info","Tenants with packages waiting get a reminder to collect them.","Freeing shelves lets held deliveries land again."),e.scenariosRun.push("roomFull")),e}function j(e,t){return t==="delivery"&&e.roomFull?{ok:!1,reason:"The package room is full, so inbound deliveries are held. Reset the demo to run a delivery."}:t==="return"&&e.windClosure?{ok:!1,reason:"The rooftop station is closed for wind, so a return would wait in the rooftop locker. Reset the demo to run a full return."}:(e.flow={kind:t,step:0,done:!1},L(e),{ok:!0})}function x(e){return e==="delivery"?H:I}function L(e){const t=x(e.flow.kind),n=t[e.flow.step];n.roomChange&&(e.roomCount=Math.max(0,Math.min(u.packageRoomCapacity,e.roomCount+n.roomChange))),n.billable&&(e.billable+=1),e.flow.step===t.length-1&&(e.flow.done=!0)}function U(e){return!e.flow||e.flow.done||(e.flow.step+=1,L(e)),e}function _(e){return e.flow?x(e.flow.kind)[e.flow.step]:null}function K(e){return x(e).length}function w({fee:e,share:t,transactions:n}){const o=Number(e)||0,s=(Number(t)||0)/100,i=Number(n)||0;return{perTransaction:o*s,total:o*s*i}}let l=E(),$="";const z={roof:[100,46],"elevator-top":[161,78],"elevator-bottom":[161,468],room:[86,474],tenant:[130,482]},R=[{id:"clash",label:"Slot clash",run:M,hint:"Two carriers want 10:00"},{id:"medical",label:"Urgent medical delivery",run:D,hint:"A medical package needs the next slot"},{id:"wind",label:"Wind closure",run:q,hint:"High wind closes the roof 10:00 to 10:45"},{id:"roomFull",label:"Package room full",run:W,hint:"No shelves left for new deliveries"}],V={held:"Held",rescheduled:"Rescheduled",prioritized:"Prioritized",info:"Note"},Y={confirmed:"Confirmed",held:"Held",rescheduled:"Rescheduled",priority:"Priority"};function G(){let e="";for(let t=70;t<440;t+=7.5)e+=`<line x1="44" x2="146" y1="${t}" y2="${t}" class="floor" />`;return e}document.querySelector("#app").innerHTML=`
  <header class="top">
    <div class="brand"><span class="logo" aria-hidden="true"></span>Everlink</div>
    <div class="tag">Building owner demo · v1</div>
  </header>
  <main>
    <section class="intro">
      <h1>${u.name}: one rooftop station, three carriers</h1>
      <p>${u.description}, ${u.apartments} apartments. See how drone deliveries and returns would move through your building, and how Everlink keeps a shared rooftop schedule running.</p>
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
      <ul class="legend">${Object.values(g).map(e=>`<li><span class="dot" style="background:${e.color}"></span>${e.name}</li>`).join("")}</ul>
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
`;const r=e=>document.querySelector(e),k=e=>e.toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:2,maximumFractionDigits:2});function J(){const e=a.map((n,o)=>{const s=l.bookings.filter(c=>c.slot===o),i=l.closedSlots.includes(o),h=o<f,v=s.map(c=>{const S=g[c.carrier],F=c.type==="pickup"?"Return pickup":c.medical?"Urgent medical delivery":"Delivery";return`<div class="bk ${c.status}" style="--c:${S.color}"><span class="dot"></span><span class="who">${S.name}</span><span class="what">${F}</span><span class="st">${Y[c.status]}</span>${c.note?`<span class="note">${c.note}</span>`:""}</div>`}).join(""),b=i?'<div class="closed">Closed: wind</div>':s.length?"":'<div class="free">Open</div>';return`<li class="${h?"past":""} ${i?"is-closed":""}"><time>${n}</time><div class="slot">${i&&s.length?'<div class="closed">Closed: wind</div>':""}${v}${b}</div></li>`}),t=l.bookings.filter(n=>n.status==="held"&&n.slot<0);t.length&&e.push(`<li class="held-row"><time>Waiting</time><div class="slot">${t.map(n=>{const o=g[n.carrier],s=n.type==="pickup"?"Return pickup":"Delivery";return`<div class="bk held" style="--c:${o.color}"><span class="dot"></span><span class="who">${o.name}</span><span class="what">${s}</span><span class="st">Held</span><span class="note">${n.note}</span></div>`}).join("")}</div></li>`),r("#schedule").innerHTML=e.join("")}function Q(){r("#log").innerHTML=l.log.length?l.log.map(e=>`<li class="${e.kind}"><span class="kind">${V[e.kind]}</span><p>${e.text}</p><p class="why"><strong>Why:</strong> ${e.why}</p></li>`).join(""):'<li class="empty">Nothing has happened yet. Try a scenario.</li>'}function X(){const e=_(l),t=r("#pkg"),n=r("#drone");if(!e)t.classList.add("hidden"),n.classList.add("hidden"),r("#step-count").textContent=$||"Pick a delivery or a return to start.",r("#step-text").textContent="",r("#verified").classList.add("hidden"),r("#next-step").disabled=!0;else{const[o,s]=z[e.location];t.classList.remove("hidden"),t.style.transform=`translate(${o}px, ${s}px)`,n.classList.toggle("hidden",!e.drone);const i=e.location==="elevator-bottom"||e.location==="room"||e.location==="tenant"?460:70;r("#car").setAttribute("y",i);const h=K(l.flow.kind),v=l.flow.kind==="delivery"?"Delivery":"Return";r("#step-count").textContent=`${v} · step ${l.flow.step+1} of ${h}`,r("#step-text").textContent=e.text;const b=(l.flow.kind==="delivery",l.flow.step>=1);r("#verified").classList.toggle("hidden",!b),r("#next-step").disabled=l.flow.done,r("#next-step").textContent=l.flow.done?"Done":"Next step"}r("#room-count").textContent=`${l.roomCount} of ${u.packageRoomCapacity} shelves${l.roomFull?" (full)":""}`,r("#billable").textContent=String(l.billable)}function Z(){document.querySelectorAll("[data-scenario]").forEach(e=>{const t=l.scenariosRun.includes(e.dataset.scenario);e.disabled=t,e.classList.toggle("ran",t)})}function N(){const e=r("#fee").value,t=r("#share").value,n=w({fee:e,share:t,transactions:1});r("#e-per").textContent=k(n.perTransaction),r("#e-session").textContent=`${k(w({fee:e,share:t,transactions:l.billable}).total)} from ${l.billable} transaction${l.billable===1?"":"s"}`,r("#e-month").textContent=k(w({fee:e,share:t,transactions:Number(r("#daily").value)*30}).total)}function m(){J(),Q(),X(),Z(),N()}function O(e){const t=j(l,e);$=t.ok?"":t.reason,t.ok||(l.flow=null),m()}r("#start-delivery").addEventListener("click",()=>O("delivery"));r("#start-return").addEventListener("click",()=>O("return"));r("#next-step").addEventListener("click",()=>{U(l),m()});document.querySelectorAll("[data-scenario]").forEach(e=>{e.addEventListener("click",()=>{R.find(t=>t.id===e.dataset.scenario).run(l),m(),r("#log").scrollIntoView({behavior:"smooth",block:"nearest"})})});r("#reset").addEventListener("click",()=>{l=E(),$="",m()});r("#earn-toggle").addEventListener("click",e=>{const t=e.currentTarget.getAttribute("aria-expanded")==="true";e.currentTarget.setAttribute("aria-expanded",String(!t)),e.currentTarget.textContent=t?"Show illustrative earnings":"Hide illustrative earnings",r("#earn-body").classList.toggle("hidden",t)});["#fee","#share","#daily"].forEach(e=>r(e).addEventListener("input",N));m();
