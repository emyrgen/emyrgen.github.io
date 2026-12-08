(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const ur={name:"Halden Tower",description:"Fictional 50-story residential tower in Manhattan",apartments:600,packageRoomCapacity:120},ml={kestrel:{id:"kestrel",name:"Kestrel Parcel",color:"#d97706"},heron:{id:"heron",name:"Heron Express",color:"#2563eb"},osprey:{id:"osprey",name:"Osprey Logistics",color:"#0f766e"}},Yn=["09:00","09:15","09:30","09:45","10:00","10:15","10:30","10:45","11:00","11:15","11:30","11:45"],bs=3,Su=[{id:"b1",carrier:"kestrel",slot:0,type:"delivery"},{id:"b2",carrier:"heron",slot:1,type:"delivery"},{id:"b3",carrier:"osprey",slot:2,type:"pickup"},{id:"b4",carrier:"kestrel",slot:3,type:"delivery"},{id:"b5",carrier:"kestrel",slot:4,type:"delivery"},{id:"b6",carrier:"heron",slot:6,type:"pickup"},{id:"b7",carrier:"osprey",slot:7,type:"delivery"},{id:"b8",carrier:"heron",slot:9,type:"delivery"}],Mu=[{id:"drone-landing",scene:"roof",location:"roof",title:"Rooftop arrival",text:"A Kestrel Parcel drone is approaching the shared rooftop station for its 09:00 slot.",doneText:"The Kestrel Parcel drone has landed on the pad in its 09:00 slot, parcel still attached.",effects:{touchdown:{custody:"carrier-drone"}}},{id:"drone-release",scene:"roof",location:"roof",title:"Parcel released",text:"The drone is releasing the parcel onto the pad, then lifting clear before staff approach.",doneText:"The parcel rests on the pad and the drone has left. Rooftop staff collect it with the cart.",effects:{released:{custody:"pad"},complete:{custody:"staff-cart"}}},{id:"scan-weigh",scene:"scan",location:"roof",title:"Scan and weigh",text:"Staff are scanning the label and weighing the parcel against its declared 2.40 kg.",doneText:"Label KP-0937 read. Declared 2.40 kg, measured 2.40 kg, so the delivery is verified. The parcel goes back on the cart.",effects:{weighed:{verified:!0},complete:{custody:"staff-cart"}}},{id:"elevator-down",scene:"elevator",location:"elevator-top",title:"Going down",text:"The cart is in the freight elevator. The doors are closing and the car is heading down to the lobby.",doneText:"The freight elevator has stopped at the lobby with its doors still closed.",effects:{"doors-closed":{custody:"elevator"}}},{id:"elevator-lobby",scene:"elevator",location:"elevator-bottom",title:"Lobby arrival",text:"The doors are opening at the lobby, next to the package room.",doneText:"The doors are open at the lobby and staff wheel the cart to the package room.",effects:{complete:{custody:"staff-cart"}}},{id:"room-log",scene:"room",location:"room",title:"Package room",text:"Staff are logging the parcel and storing it on a package room shelf.",doneText:"Logged on shelf B-14, and the tenant in 37F has a pickup notice.",effects:{stored:{roomChange:1,custody:"shelf"}}},{id:"handoff",scene:"room",location:"tenant",title:"Handoff",text:"Later, the tenant from 37F comes to collect. Staff are handing the parcel across the counter.",doneText:"The tenant in 37F has the parcel. Delivery complete.",effects:{handed:{roomChange:-1,custody:"tenant",billable:!0}}}],yu=[{id:"tenant-drop",scene:"room",location:"tenant",title:"Drop-off",text:"The tenant in 22C is placing a return on the package room counter.",doneText:"Staff have received the return from 22C at the counter.",effects:{received:{roomChange:1,custody:"counter"}}},{id:"room-scan",scene:"room",location:"room",title:"Scan and weigh",text:"Staff are scanning label HX-2214 and weighing the return against its declared 1.10 kg.",doneText:"Declared 1.10 kg, measured 1.10 kg, so the return is verified.",effects:{weighed:{verified:!0}}},{id:"room-stage",scene:"room",location:"room",title:"Staged",text:"Staff are moving the return onto the Everlink cart.",doneText:"The return is on the Everlink cart, staged for the Heron Express pickup at 10:30.",effects:{staged:{custody:"staff-cart"}}},{id:"elevator-up",scene:"elevator",location:"elevator-bottom",title:"Going up",text:"The cart is in the freight elevator. The doors are closing and the car is heading up to the roof.",doneText:"The freight elevator has stopped at the roof with its doors still closed.",effects:{"doors-closed":{roomChange:-1,custody:"elevator"}}},{id:"elevator-roof",scene:"elevator",location:"elevator-top",title:"Roof arrival",text:"The doors are opening on the roof.",doneText:"The doors are open on the roof and staff wheel the cart out to the station.",effects:{complete:{custody:"staff-cart"}}},{id:"roof-stage",scene:"roof",location:"roof",title:"Staged on the roof",text:"Staff are setting the return down on the rooftop station pad and clearing the landing zone.",doneText:"The return is staged on the pad and the landing zone is clear for Heron Express.",effects:{"set-down":{custody:"pad"}}},{id:"drone-pickup",scene:"roof",location:"roof",title:"Carrier pickup",text:"A Heron Express drone is landing to pick up the return.",doneText:"The Heron Express drone picked up the return and departed. Return complete.",effects:{attached:{custody:"carrier-drone"},departed:{custody:"departed",billable:!0}}}],bu={delivery:"carrier-drone",return:"tenant"};function ud(){return{bookings:Su.map(n=>({...n,status:"confirmed",note:""})),closedSlots:[],roomCount:86,roomFull:!1,windClosure:!1,log:[],flow:null,billable:0,nextId:100,scenariosRun:[],deliveryActive:!1}}function Eu(n,e){return n.bookings.some(t=>t.slot===e&&t.status!=="held")}function hd(n,e){for(let t=Math.max(e,bs);t<Yn.length;t+=1)if(!Eu(n,t)&&!n.closedSlots.includes(t))return t;return null}function Xn(n,e,t,i){n.log.unshift({kind:e,text:t,why:i})}function pr(n){return ml[n].name}function xa(n){return n.type==="pickup"?"return pickup":n.medical?"urgent medical delivery":"delivery"}function Tu(n){const t=Yn[4],i=n.closedSlots.includes(4),r=n.bookings.find(c=>c.slot===4&&c.status!=="held"),s={id:`b${n.nextId++}`,carrier:"heron",slot:4,type:"delivery",status:"confirmed",note:""};if(n.bookings.push(s),n.scenariosRun.push("clash"),!i&&!r)return Xn(n,"info",`Heron Express asked for ${t} and got it.`,"The slot was open and free."),n;const a=i?`${t} is closed for wind, so no drone can land then.`:`${pr(r.carrier)} already holds ${t}. The station takes one drone per slot, and the first confirmed booking keeps it.`,o=hd(n,5);return o===null?(s.slot=-1,s.status="held",s.note=i?`Asked for ${t}, closed for wind`:`Asked for ${t}`,Xn(n,"held",`Heron Express's request for ${t} is held.`,`${a} No later open slot is free today.`),n):(s.slot=o,s.status="rescheduled",s.note=i?`Asked for ${t}, closed for wind`:`Asked for ${t}`,Xn(n,"rescheduled",`Heron Express asked for ${t} and is offered ${Yn[o]} instead.`,`${a} ${Yn[o]} is the next open, unoccupied slot.`),n)}function fd(n,e,t){const i=hd(n,t);return i===null?(e.status="held",e.slot=-1,e.note="No slot left today",null):(e.slot=i,e.status="rescheduled",i)}function wu(n){const e=Au(n);if(e===null)return Xn(n,"held","The urgent medical delivery from Osprey Logistics is held.","The station is closed for every remaining slot today."),n;const t={id:`b${n.nextId++}`,carrier:"osprey",slot:e,type:"delivery",medical:!0,status:"priority",note:""},i=n.bookings.find(r=>r.slot===e&&r.status!=="held");if(i){const r=Yn[e];i.slot=-1;const s=fd(n,i,e+1);i.note=`Moved from ${r} for medical priority`,Xn(n,s===null?"held":"rescheduled",s===null?`${pr(i.carrier)} ${xa(i)} at ${r} is held.`:`${pr(i.carrier)} ${xa(i)} moves from ${r} to ${Yn[s]}.`,"Its slot was the earliest one available for the medical delivery.")}return n.bookings.push(t),Xn(n,"prioritized",`Osprey Logistics urgent medical delivery takes the ${Yn[e]} slot.`,"Medical deliveries get the earliest open slot under the building rules. Staff hand it straight to the tenant, so it never waits in the package room."),n.scenariosRun.push("medical"),n}function Au(n){for(let e=bs;e<Yn.length;e+=1){if(n.closedSlots.includes(e))continue;const t=n.bookings.find(i=>i.slot===e&&i.status!=="held");if(!t||!t.medical)return e}return null}function Ru(n){if(n.windClosure)return n;n.windClosure=!0;const e=[4,5,6];n.closedSlots.push(...e),Xn(n,"held","Wind closes the rooftop station from 10:00 to 10:45.","Forecast gusts of 38 mph are above the 30 mph limit set for this station (fictional figures).");const t=n.bookings.filter(i=>e.includes(i.slot)&&i.status!=="held").sort((i,r)=>+!!r.medical-+!!i.medical||i.slot-r.slot);return t.forEach(i=>{i.slot=-1}),t.forEach(i=>{const r=fd(n,i,e[e.length-1]+1),s=i.type==="pickup"?"Staged returns wait safely in the rooftop locker until the carrier can fly.":i.medical?"Medical stays first in line once the station reopens.":"No drone lands while the station is closed. Flights resume in booking order.";i.medical&&(i.status="priority"),r!==null?i.note="Moved for wind closure":i.note="Held for wind closure, no slot left today",Xn(n,r===null?"held":"rescheduled",r===null?`${pr(i.carrier)} ${xa(i)} is held until a slot opens.`:`${pr(i.carrier)} ${xa(i)} moves to ${Yn[r]}.`,s)}),n.scenariosRun.push("wind"),n}function Cu(n){return n.roomFull||(n.roomFull=!0,n.roomCount=ur.packageRoomCapacity,Xn(n,"held",`The package room is full (${ur.packageRoomCapacity} of ${ur.packageRoomCapacity} shelves).`,"Everlink stops accepting new inbound landings until tenants collect packages."),n.bookings.filter(e=>e.slot>=bs&&e.type==="delivery"&&e.status!=="held").forEach(e=>{if(e.medical){Xn(n,"prioritized",`Osprey Logistics urgent medical delivery at ${Yn[e.slot]} still lands.`,"Staff hand it straight to the tenant, so it needs no shelf.");return}e.status="held",e.note="Package room full",Xn(n,"held",`${pr(e.carrier)} delivery at ${Yn[e.slot]} is held.`,"There is no shelf for it. The carrier keeps the package until space frees up.")}),n.bookings.filter(e=>e.slot>=bs&&e.type==="pickup"&&e.status!=="held").forEach(e=>{Xn(n,"info",`${pr(e.carrier)} return pickup at ${Yn[e.slot]} goes ahead.`,"Pickups take packages out of the building and free up space.")}),Xn(n,"info","Tenants with packages waiting get a reminder to collect them.","Freeing shelves lets held deliveries land again."),n.scenariosRun.push("roomFull")),n}function Qr(n){return!!(n.flow&&!n.flow.done)||!!n.deliveryActive}const pd="A journey is in progress. Finish it or reset the demo first.";function Pu(n,e){return Qr(n)?{ok:!1,reason:pd}:n.windClosure?{ok:!1,reason:"The rooftop station is closed for wind, so a return would wait in the rooftop locker. Reset the demo to run a full return."}:(n.flow={kind:e,step:0,phase:"running",done:!1,verified:!1,custody:bu[e],applied:[],entry:null},_l(n),{ok:!0})}function Lu(n,e){return Qr(n)?{ok:!1,reason:pd}:(e(n),{ok:!0})}function gl(n){return n==="delivery"?Mu:yu}function Iu(n){const{roomCount:e,billable:t}=n;return{roomCount:e,billable:t,verified:n.flow.verified,custody:n.flow.custody}}function _l(n){n.flow.phase="running",n.flow.applied=[],n.flow.entry=Iu(n)}function Du(n,e){const t=n.flow;if(!t||t.phase!=="running"||t.applied.includes(e))return!1;t.applied.push(e);const i=Es(n).effects?.[e];return i&&(i.roomChange&&(n.roomCount=Math.max(0,n.roomCount+i.roomChange)),i.billable&&(n.billable+=1),i.verified&&(t.verified=!0),i.custody&&(t.custody=i.custody)),e==="complete"&&(t.phase="completed",t.step===gl(t.kind).length-1&&(t.done=!0)),!0}function Nu(n){const e=n.flow;return!e||e.done||e.phase!=="completed"?!1:(e.step+=1,_l(n),!0)}function Uu(n){const e=n.flow;if(!e)return!1;const t=e.entry;return n.roomCount=t.roomCount,n.billable=t.billable,e.verified=t.verified,e.custody=t.custody,e.done=!1,_l(n),!0}function Es(n){return n.flow?gl(n.flow.kind)[n.flow.step]:null}function md(n){return gl(n).length}function Na({fee:n,share:e,transactions:t}){const i=Number(n)||0,r=(Number(e)||0)/100,s=Number(t)||0;return{perTransaction:i*r,total:i*r*s}}const Fu=""+new URL("roof-P6eLPVbY.webp",import.meta.url).href,Ou=""+new URL("scan-Sk3c-FuA.webp",import.meta.url).href,Bu=""+new URL("elevator-C17c7bwU.webp",import.meta.url).href,Zl=""+new URL("elevator-doors-C6LmDUeH.webp",import.meta.url).href,ku=""+new URL("elevator-cart-BDKMwUrv.webp",import.meta.url).href,zu=""+new URL("package-room-7qGLK3FZ.webp",import.meta.url).href,Hu=""+new URL("drone-26t0d6Ud.webp",import.meta.url).href,Jl=""+new URL("parcel-roof-DrYDsk4o.webp",import.meta.url).href,Ql=""+new URL("parcel-room-Dan4GVDQ.webp",import.meta.url).href,jl=""+new URL("elevator-view-roof-uC7UpPmP.webp",import.meta.url).href,Gu=""+new URL("elevator-view-lobby-CAxzuh8R.webp",import.meta.url).href,gd=400,Vu={"drone-landing":{phases:[["approach",2500],["brake",2e3],["hover",1500],["descent",2500],["touchdown",500],["settle",400]],milestones:{touchdown:"touchdown"},toasts:[["approach","start","Approaching · Kestrel Parcel · 09:00 slot"],["hover","start","Holding over the pad · aligning"],["touchdown","end","Landed · Kestrel Parcel · 09:00 slot"]]},"drone-release":{phases:[["stabilize",600],["unlatch",1e3],["separate",1e3],["ascend",2e3],["depart",2200],["clear",500]],milestones:{released:"unlatch",separated:"separate"},toasts:[["unlatch","start","Releasing payload"],["separate","end","Parcel on the pad · separation confirmed"],["clear","start","Pad clear · staff collecting the parcel"]]},"scan-weigh":{phases:[["bridge",1200],["scan",1800],["weigh",1600],["compare",700]],milestones:{scanned:"scan",weighed:"weigh"},toasts:[["scan","start","Scanning label"],["scan","end","Label read · KP-0937"],["weigh","end","Stable at 2.40 kg"],["compare","end","Verified · matches declared 2.40 kg","ok"]]},"elevator-down":{phases:[["loaded",1200],["close",1400],["gap",200],["travel",7e3],["stop",600]],milestones:{"doors-closed":"close",arrived:"travel"},toasts:[["loaded","start","Cart inside · clear of the doors"],["travel","start","Doors closed · going down"],["travel","end","Stopped at the lobby · doors closed"]]},"elevator-lobby":{phases:[["chime",500],["open",1500],["exit",1500]],milestones:{"doors-open":"open"},toasts:[["open","end","Doors open · lobby, next to the package room"]]},"room-log":{phases:[["receive",1200],["assign",1e3],["store",900],["notify",1e3]],milestones:{stored:"store"},toasts:[["receive","start","Received from the cart · logging KP-0937"],["assign","start","Shelf B-14 assigned"],["store","end","Stored on shelf B-14"],["notify","end","Pickup notice sent to 37F"]]},handoff:{phases:[["later",1400],["retrieve",800],["pass",1400],["confirm",800]],milestones:{handed:"pass"},toasts:[["retrieve","start","Tenant 37F at the counter · parcel retrieved from B-14"],["confirm","end","Delivery confirmed · tenant 37F","ok"]]},"tenant-drop":{phases:[["place",900],["slide",1e3],["receive",900]],milestones:{received:"receive"},toasts:[["receive","end","Return received from 22C"]]},"room-scan":{phases:[["scan",1800],["weigh",1500],["compare",700]],milestones:{scanned:"scan",weighed:"weigh"},toasts:[["scan","start","Scanning label"],["scan","end","Label read · HX-2214"],["weigh","end","Stable at 1.10 kg"],["compare","end","Verified · matches declared 1.10 kg","ok"]]},"room-stage":{phases:[["pass",1e3],["cut",700],["staged",1300]],milestones:{staged:"staged"},toasts:[["staged","end","On the Everlink cart · Heron Express 10:30"]]},"elevator-up":{phases:[["loaded",1200],["close",1400],["gap",200],["travel",7e3],["stop",600]],milestones:{"doors-closed":"close",arrived:"travel"},toasts:[["loaded","start","Cart inside · clear of the doors"],["travel","start","Doors closed · going up"],["travel","end","Stopped at the roof · doors closed"]]},"elevator-roof":{phases:[["chime",500],["open",1500],["exit",1500]],milestones:{"doors-open":"open"},toasts:[["open","end","Doors open · roof level"]]},"roof-stage":{phases:[["bring",1e3],["set",700],["clear",1e3],["check",1200]],milestones:{"set-down":"set"},toasts:[["bring","start","Staff wheel the cart to the pad"],["set","end","Return set down on the pad"],["check","end","Staged · landing zone clear · Heron Express 10:30"]]},"drone-pickup":{phases:[["approach",2200],["brake",1800],["hover",1200],["descent",2100],["touchdown",500],["stabilize",600],["engage",900],["verify",800],["ascend",2e3],["depart",2200]],milestones:{touchdown:"touchdown",attached:"engage","attach-verified":"verify",departed:"depart"},toasts:[["approach","start","Approaching · Heron Express · 10:30 slot"],["touchdown","end","Landed over the return"],["verify","end","Payload attached and verified"],["depart","end","Return complete · collected by Heron Express","ok"]]}};function Wu(n,{cut:e=!1}={}){const t=Vu[n];if(!t)throw new Error(`Unknown step ${n}`);const i=e?gd:0;let r=i;const s={},a=[];for(const[u,d]of t.phases)s[u]={start:r,end:r+d,ms:d},a.push(u),r+=d;const o=r,c=Object.entries(t.milestones).map(([u,d])=>({name:u,at:s[d].end})).sort((u,d)=>u.at-d.at);c.push({name:"complete",at:o});const l=t.toasts.map(([u,d,h,p=""])=>({at:d==="start"?s[u].start:s[u].end,text:h,kind:p})).sort((u,d)=>u.at-d.at);return{stepId:n,cut:e,lead:i,duration:o,action:o-i,phases:s,order:a,milestones:c,toasts:l}}function Xu(n,e,t){const i=n.phases[e];return!i||t<=i.start?0:t>=i.end?1:(t-i.start)/i.ms}function qu(n,e){if(e<n.lead)return"cut";for(const t of n.order)if(e<n.phases[t].end)return t;return n.order[n.order.length-1]}const Vn={w:1672,h:941},$i={x:982,y:537},ec=330,Vr=.95,$u=n=>Vr*(n-ec)/($i.y-ec),Ln={ax:178,ay:119,parcel:{x:148,y:75,w:69,h:42},latches:[[151,82],[213,82]]},_d=230,Mr={x:$i.x+(Ln.parcel.x-Ln.ax)*Vr,y:$i.y+(Ln.parcel.y-Ln.ay)*Vr,s:Vr},nr={x:892,y:645,w:83,h:14},Sn={x:846,y:64,w:500,h:638,seam:244,openL:-236,openR:250},Yu=[[848,106],[1345,68],[1345,700],[848,680]],ks={x:1402,y:143,w:49,h:69},tc={x:830,y:584},Ua={x:796,y:377,s:.62},ps={x:Vn.w/2,y:Vn.h/2,z:1},Fa={x:740,y:340,z:1.8},Tn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),ms=(n,e,t)=>n+(e-n)*t,ui=n=>n*n*(3-2*n),Ku=n=>n*n,xd=(n,e,t,i)=>{const r=1-i;return{x:r*r*n.x+2*r*i*e.x+i*i*t.x,yg:r*r*n.yg+2*r*i*e.yg+i*i*t.yg,h:r*r*n.h+2*r*i*e.h+i*i*t.h}};function Zu(n,e,t){const i=1/(n+e/2);if(t<=n)return i*t;const r=Math.min(t-n,e);return i*n+i*(r-r*r/(2*e))}function Ju(n,e=1/7){const t=1/(1-e);if(n<e)return t*n*n/(2*e);if(n>1-e){const i=1-n;return 1-t*i*i/(2*e)}return t*(n-e/2)}const Zt=(n,e,t)=>Xu(n,t,e),bn=(n,e,t)=>e>=n.phases[t].start&&e<n.phases[t].end,Gn=(n,e,t)=>e>=n.phases[t].end,Oa=(n,e,t)=>bn(n,e,t)?Math.sin(Math.PI*Zt(n,e,t)):0,Ba=(n,e,t)=>e>=n.phases[t].start+n.phases[t].ms/2,hr={x:$i.x,yg:$i.y,h:0},ka={x:$i.x,yg:$i.y,h:_d};function vd(n,e,t,i){const r=n.phases.approach,s=n.phases.brake;if(e<s.end)return xd(t,i,ka,Zu(r.ms,s.ms,Tn(e-r.start,0,r.ms+s.ms)));const a=n.phases.descent,o=n.phases.touchdown;if(e<a.start)return ka;const c=Tn((e-a.start)/(a.ms+o.ms));return{...ka,h:_d*(1-ui(c))}}function Sd(n,e,t,i,r){const s=n.phases.ascend;return n.phases.depart,e<s.start?{...hr,h:t}:e<s.end?{...hr,h:ms(t,280,ui(Zt(n,e,"ascend")))}:xd({...hr,h:280},r,i,Ku(Zt(n,e,"depart")))}const zs=(n,e)=>n.phases.ascend?e<n.phases.separate.start?hr:e<n.phases.separate.end?{...hr,h:12*ui(Zt(n,e,"separate"))}:Sd(n,e,12,{x:-340,yg:430,h:1e3},{x:520,yg:500,h:460}):vd(n,e,{x:1790,yg:430,h:1150},{x:1260,yg:525,h:420}),nc=(n,e)=>e<n.phases.stabilize.start?vd(n,e,{x:-340,yg:440,h:1100},{x:640,yg:528,h:420}):e<n.phases.verify.start?hr:e<n.phases.verify.end?{...hr,h:10*ui(Zt(n,e,"verify"))}:Sd(n,e,10,{x:1820,yg:430,h:1050},{x:1440,yg:500,h:500}),vs=n=>{const e=$u(n.yg);return{x:n.x,y:n.yg-n.h*e,k:e}};function za(n,e,t){const i=vs(n(e,Math.max(0,t-40))),r=vs(n(e,t)),s=vs(n(e,t+40)),a=(s.x-i.x)/80,o=(s.x-2*r.x+i.x)/1600;return Tn(a*10+o*6e3,-5,5)}const Qu=(n,e)=>{if(e<=0)return n==="down"?"R":"L";if(e>=1)return n==="down"?"L":"R";const t=n==="down"?50*(1-e):50*e;return t<1?n==="down"?"1":"L":String(n==="down"?Math.max(1,Math.ceil(t/5)*5):Math.max(1,Math.floor(t/5)*5)||1)};function ic(n,e){return(t,i)=>{const r=1-ui(Zt(t,i,"close")),s=Ju(Zt(t,i,"travel")),a=bn(t,i,"travel");return{scene:"elevator",elev:{behind:e,doors:r,travel:s,moving:a,dir:n,floor:Qu(n,s),arrow:a?n==="down"?"▼":"▲":"",speed:a?1-Math.abs(2*Zt(t,i,"travel")-1)**6:0},gauge:n==="down"?100*s:100*(1-s),note:a?"Time-compressed · 50 floors shown in about 7 seconds":null}}}function rc(n){return(e,t)=>({scene:"elevator",elev:{behind:n,doors:ui(Zt(e,t,"open")),travel:1,moving:!1,dir:n==="room"?"down":"up",floor:n==="roof"?"R":"L",arrow:"",chime:bn(e,t,"chime")?Math.sin(Math.PI*Zt(e,t,"chime")):0},gauge:n==="roof"?0:100,note:bn(e,t,"exit")||Gn(e,t,"exit")?n==="roof"?"Next: staff wheel the cart out to the rooftop station":"Next: staff wheel the cart out to the package room":null})}function sc(n,e){if(e<=0)return 0;if(e>=.75)return n;const t=e/.75;return n*(1-Math.exp(-5*t)*Math.cos(2.5*Math.PI*t))}const ju={"drone-landing"(n,e){const t=zs(n,e),i=Gn(n,e,"touchdown"),r=i?.35:Tn((e-n.phases.brake.start)/1500)*.85;return{scene:"roof",roof:{drone:t,tilt:i?0:za(zs,n,e),attached:!0,latch:"locked",glow:r},gauge:0}},"drone-release"(n,e){const t=zs(n,e),i=e>=n.phases.unlatch.start+n.phases.unlatch.ms*.6;return{scene:"roof",roof:{drone:e>=n.phases.clear.start?null:t,tilt:za(zs,n,e),attached:!i,padParcel:i,latch:e>=n.phases.unlatch.start?"open":"locked",glow:.35*(1-Zt(n,e,"ascend"))},gauge:0,note:bn(n,e,"unlatch")?"Illustrative payload latch · not a specific Everlink mechanism":null}},"scan-weigh"(n,e){const t=bn(n,e,"scan"),i=Zt(n,e,"scan"),r=Zt(n,e,"weigh");return{scene:"scan",scan:{glow:t?Math.sin(Math.PI*i):0,beam:t?i<.5?i*2:2-i*2:null,readout:e>=n.phases.weigh.start?{value:sc(2.4,r),stable:r>=.75}:null,labelOk:Gn(n,e,"scan"),weightOk:Gn(n,e,"compare")},gauge:0,note:bn(n,e,"bridge")?"Transfer · staff carried the parcel from the pad to the scale on the cart":null}},"elevator-down":ic("down","roof"),"elevator-lobby":rc("room"),"elevator-up":ic("up","room"),"elevator-roof":rc("roof"),"room-log"(n,e){return{scene:"room",room:{cam:Fa,slot:Tn((e-n.phases.assign.start)/400),shelfParcel:Ba(n,e,"store")},dip:Oa(n,e,"store"),gauge:100,chip:e>=n.phases.notify.start?{text:"✉ Pickup notice → 37F",at:"shelf"}:null,note:bn(n,e,"receive")?"Transfer · staff took the parcel off the cart":bn(n,e,"store")?"Time-compressed · parcel placed on shelf B-14":null}},handoff(n,e){const t=e>=n.phases.later.start+n.phases.later.ms*.7,i=Zt(n,e,"later"),r=bn(n,e,"later")&&i>.4?Math.sin(Math.PI*Tn((i-.4)/.6)):0,s=ui(Zt(n,e,"pass"));return{scene:"room",room:t?{cam:ps,counter:{dx:ms(-36,0,s),dy:0,hands:s>=1?"both":"staff"}}:{cam:Fa,slot:1-Tn(i/.4),shelfParcel:!0},dip:r,gauge:100,timecard:bn(n,e,"later")?"Later that day · the tenant from 37F comes to collect":null,chip:Gn(n,e,"pass")?{text:"✓ Received by 37F",at:"counter"}:null}},"tenant-drop"(n,e){const t=ui(Zt(n,e,"place")),i=ui(Zt(n,e,"slide"));return{scene:"room",room:{cam:ps,counter:{dx:ms(34,0,i),dy:ms(-12,0,t),hands:i>=1?"both":"tenant"}},gauge:100,chip:Gn(n,e,"receive")?{text:"Return from 22C · received",at:"counter"}:null}},"room-scan"(n,e){const t=Zt(n,e,"scan"),i=Zt(n,e,"weigh");return{scene:"room",room:{cam:ps,counter:{dx:0,dy:0,hands:"both"},beam:bn(n,e,"scan")?t<.5?t*2:2-t*2:null,readout:e>=n.phases.weigh.start?{value:sc(1.1,i),stable:i>=.75}:null},gauge:100,chip:Gn(n,e,"compare")?{text:"✓ HX-2214 · 1.10 kg matches declared",at:"counter"}:Gn(n,e,"scan")?{text:"✓ Label read · HX-2214",at:"counter"}:null}},"room-stage"(n,e){const t=Ba(n,e,"cut");return{scene:"room",room:t?{cam:Fa}:{cam:ps,counter:{dx:ms(0,-40,ui(Zt(n,e,"pass"))),dy:0,hands:"staff"}},dip:Oa(n,e,"cut"),gauge:100,note:t?"Cut · staff loaded the return onto the Everlink cart":null,chip:Gn(n,e,"staged")?{text:"Everlink cart · Heron Express 10:30",at:"shelf"}:null}},"roof-stage"(n,e){return{scene:"roof",roof:{padParcel:Ba(n,e,"set"),glow:bn(n,e,"check")?.6:0,zone:Zt(n,e,"check")},dip:Oa(n,e,"set"),gauge:0,note:bn(n,e,"bring")?"Transfer · staff wheel the cart from the elevator to the pad":bn(n,e,"clear")?"Staff step back and clear the landing zone":null,chip:Gn(n,e,"check")?{text:"✓ Landing zone clear",at:"pad"}:null}},"drone-pickup"(n,e){const t=nc(n,e),i=Gn(n,e,"engage"),r=e>=n.phases.touchdown.end&&e<n.phases.verify.end,s=Gn(n,e,"depart")?0:e>=n.phases.ascend.start?.35*(1-Zt(n,e,"ascend")):Tn((e-n.phases.brake.start)/1500)*.85;return{scene:"roof",roof:{drone:Gn(n,e,"depart")?null:t,tilt:r?0:za(nc,n,e),attached:i,padParcel:!i,latch:i?"locked":"open",glow:s},gauge:0,note:bn(n,e,"engage")?"Illustrative payload latch · not a specific Everlink mechanism":null}}},eh=()=>!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function Bt(n,e,t=""){const i=document.createElement(n);return e&&(i.className=e),t&&(i.innerHTML=t),i}function Pi(n,e,t=""){const i=Bt("img",e);return i.src=n,i.alt=t,i.decoding="async",i.draggable=!1,i}const Qe=n=>`${Math.round(n*100)/100}px`,Mt=(n,e)=>{const t=String(Math.round(e*1e3)/1e3);n.style.opacity!==t&&(n.style.opacity=t)},Li=(n,e)=>{n.textContent!==e&&(n.textContent=e)};function th(n,{gaugeDot:e=null,onScene:t=()=>{}}={}){n.innerHTML="";const i=Bt("div","world");n.append(i);const r={},s=(J,P,$e)=>{const Ae=Bt("div",`scene scene-${J}`);Ae.dataset.scene=J,Ae.setAttribute("role","img"),Ae.setAttribute("aria-label",$e);const je=Bt("div","cam");return P&&je.append(Pi(P,"bg")),Ae.append(je),i.append(Ae),r[J]={node:Ae,cam:je},je},a=s("roof",Fu,"Rooftop station on Halden Tower"),o=Bt("div","fx pad-glow"),c=Bt("div","fx zone-ring"),l=Bt("div","fx drone-shadow"),u=Bt("div","fx contact-shadow"),d=Pi(Jl,"sprite parcel","Parcel on the pad");d.dataset.layer="pad-parcel";const h=Bt("div","rig");h.dataset.layer="drone";const p=Pi(Jl,"rig-parcel","Parcel held by the drone");p.dataset.layer="drone-parcel",Object.assign(p.style,{left:Qe(Ln.parcel.x),top:Qe(Ln.parcel.y)});const v=Pi(Hu,"drone","Delivery drone"),b=Ln.latches.map(([J,P])=>{const $e=Bt("span","latch");return Object.assign($e.style,{left:Qe(J-3),top:Qe(P-3)}),$e});h.append(p,v,...b),a.append(o,c,l,u,d,h),d.style.transform=`translate(${Qe(Mr.x)}, ${Qe(Mr.y)}) scale(${Mr.s})`,Object.assign(u.style,{left:Qe(Mr.x-4),top:Qe(Mr.y+Ln.parcel.h*Vr-7),width:Qe(Ln.parcel.w*Vr+10),height:"12px"});const g=s("scan",Ou,"Staff scanning and weighing a parcel at the rooftop station"),f=Bt("div","fx label-glow"),_=Bt("div","fx scan-beam"),E=Bt("div","fx readout",'<span class="digits">0.00</span><span class="unit">kg</span><span class="stable">STABLE</span>'),y=Bt("div","fx chip chip-label","✓ Label read · KP-0937"),w=Bt("div","fx chip chip-weight","✓ 2.40 kg matches declared 2.40 kg");g.append(f,_,E,y,w),Object.assign(f.style,{left:Qe(nr.x-4),top:Qe(nr.y-5),width:Qe(nr.w+8),height:Qe(nr.h+10)}),Object.assign(_.style,{left:Qe(nr.x),top:Qe(nr.y-5)}),Object.assign(E.style,{left:"962px",top:"804px"}),Object.assign(y.style,{left:"1010px",top:"590px"}),Object.assign(w.style,{left:"1010px",top:"648px"});const T=s("elevator",Bu,"Inside the freight elevator with the parcel on a cart"),m=Bt("div","opening");m.style.clipPath=`polygon(${Yu.map(([J,P])=>`${J}px ${P}px`).join(",")})`;const M=Pi(jl,"behind",""),D=Bt("div","door door-l");D.dataset.layer="door-left";const C=Bt("div","door door-r");C.dataset.layer="door-right",[D,C].forEach(J=>{J.style.backgroundImage=`url("${Zl}")`}),m.append(M,D,C);const U=Pi(ku,"cart-front"),F=Bt("div","fx travel-light"),G=Bt("div","fx floor-display",'<span class="arrow"></span><span class="floor">R</span>');T.append(m,U,F,G),Object.assign(M.style,{left:Qe(Sn.x),top:Qe(Sn.y),width:Qe(Sn.w),height:"640px"}),Object.assign(G.style,{left:Qe(ks.x),top:Qe(ks.y),width:Qe(ks.w),height:Qe(ks.h)}),Object.assign(D.style,{left:Qe(Sn.x),top:Qe(Sn.y),width:Qe(Sn.seam),height:Qe(Sn.h),backgroundPosition:"0 0"}),Object.assign(C.style,{left:Qe(Sn.x+Sn.seam),top:Qe(Sn.y),width:Qe(Sn.w-Sn.seam),height:Qe(Sn.h),backgroundPosition:`-${Sn.seam}px 0`}),Object.assign(U.style,{left:"846px",top:"624px"});const I=s("room",zu,"Package room counter with staff and a tenant"),H=Pi(Ql,"sprite parcel","Parcel on the counter");H.dataset.layer="counter-parcel";const $=Pi(Ql,"sprite parcel shelf","Parcel on shelf B-14");$.dataset.layer="shelf-parcel",$.style.transform=`translate(${Qe(Ua.x)}, ${Qe(Ua.y)}) scale(${Ua.s})`;const V=Bt("div","fx shelf-slot","<span>B-14</span>"),ae=Bt("div","fx counter-beam"),X=Bt("div","fx readout counter",'<span class="digits">0.00</span><span class="unit">kg</span><span class="stable">STABLE</span>'),j=Bt("div","fx chip chip-room");I.append($,V,H,ae,X,j),Object.assign(V.style,{left:"786px",top:"364px",width:"128px",height:"70px"}),Object.assign(ae.style,{left:"846px",top:"588px"}),Object.assign(X.style,{left:"1030px",top:"676px"});const ne=Bt("div","curtain"),we=Bt("div","timecard"),qe=Bt("div","note"),Y=Bt("div","toast");Y.setAttribute("role","status"),Y.setAttribute("aria-live","polite"),n.append(ne,we,qe,Y);const le=[...n.querySelectorAll("img")],Xe=Promise.all(le.map(J=>J.decode().catch(()=>new Promise(P=>{J.complete&&J.naturalWidth?P():(J.addEventListener("load",P,{once:!0}),J.addEventListener("error",P,{once:!0}))})))).then(()=>fetch(Zl).then(J=>J.blob()).catch(()=>null)).then(()=>{n.dataset.ready="true"});let me=null,Ve=null;function Ot(J){me!==J&&(Object.entries(r).forEach(([P,$e])=>$e.node.classList.toggle("active",P===J)),me=J,n.dataset.scene=J,t(J))}function xe(J={}){const P=J.drone;if(P){const Ae=vs(P);h.style.transform=`translate(${Qe(Ae.x)}, ${Qe(Ae.y)}) rotate(${(J.tilt||0).toFixed(2)}deg) scale(${Ae.k.toFixed(4)}) translate(-${Ln.ax}px, -${Ln.ay}px)`,Mt(h,1);const je=P.x-.22*P.h*Ae.k,se=P.yg+2*Ae.k,dt=250*Ae.k*(1+P.h/900),Te=dt*.17,ze=Tn((1250-je)/90)*Tn((je-260)/120)*Tn((se-470)/30);l.style.transform=`translate(${Qe(je-dt/2)}, ${Qe(se-Te/2)})`,Object.assign(l.style,{width:Qe(dt),height:Qe(Te),filter:`blur(${Qe((2+P.h*.035)*Ae.k)})`}),Mt(l,.55*Tn(1-P.h/700)*ze)}else Mt(h,0),Mt(l,0);Mt(p,P&&J.attached?1:0),b.forEach(Ae=>{Ae.dataset.state=J.latch||"locked"}),Mt(d,J.padParcel?1:0),Mt(u,J.padParcel?.75:0),Mt(o,J.glow||0);const $e=J.zone||0;Mt(c,$e>0&&$e<1?Math.sin(Math.PI*$e):0),c.style.transform=`scale(${(.7+.35*$e).toFixed(3)})`}function mt(J={}){Mt(f,J.glow||0),J.beam==null?Mt(_,0):(Mt(_,1),_.style.transform=`translateX(${Qe(J.beam*(nr.w-5))})`),J.readout?(Mt(E,1),Li(E.querySelector(".digits"),J.readout.value.toFixed(2)),E.classList.toggle("is-stable",J.readout.stable)):Mt(E,0),Mt(y,J.labelOk?1:0),Mt(w,J.weightOk?1:0)}function ct(J){const P=J.behind==="roof"?jl:Gu;M.dataset.view!==J.behind&&(M.src=P,M.dataset.view=J.behind),D.style.transform=`translateX(${Qe(Sn.openL*J.doors)})`,C.style.transform=`translateX(${Qe(Sn.openR*J.doors)})`,M.style.filter=`brightness(${(.45+.55*J.doors).toFixed(3)})`,Li(G.querySelector(".floor"),J.floor),Li(G.querySelector(".arrow"),J.arrow),G.style.boxShadow=J.chime?`0 0 ${Math.round(24*J.chime)}px ${Math.round(6*J.chime)}px rgba(56,189,248,.8)`:"none";const $e=J.travel*12%1*2-.5,Ae=J.dir==="down"?$e:-$e;F.style.transform=`translateY(${(Ae*100).toFixed(2)}%)`,Mt(F,.5*(J.speed||0))}function Ze(J={}){const P=J.cam||ps,$e=P.z,Ae=Tn(P.x,Vn.w/(2*$e),Vn.w-Vn.w/(2*$e)),je=Tn(P.y,Vn.h/(2*$e),Vn.h-Vn.h/(2*$e));r.room.cam.style.transform=$e===1?"none":`translate(${Qe(Vn.w/2-Ae*$e)}, ${Qe(Vn.h/2-je*$e)}) scale(${$e})`;const se=J.counter;se?(H.style.transform=`translate(${Qe(tc.x+se.dx)}, ${Qe(tc.y+se.dy)})`,H.dataset.hands=se.hands,Mt(H,1)):Mt(H,0),Mt($,J.shelfParcel?1:0),Mt(V,J.slot||0),J.beam==null?Mt(ae,0):(Mt(ae,1),ae.style.transform=`translateX(${Qe(J.beam*140)})`),J.readout?(Mt(X,1),Li(X.querySelector(".digits"),J.readout.value.toFixed(2)),X.classList.toggle("is-stable",J.readout.stable)):Mt(X,0)}const At={counter:["860px","522px"]};function ut(J,P){if(J&&P==="room"&&At[J.at]){Li(j,J.text);const[$e,Ae]=At[J.at]||At.counter;Object.assign(j.style,{left:$e,top:Ae}),Mt(j,1)}else Mt(j,0)}function zt(J,P,$e,Ae,je,se){Mt(ne,P),J.timecard?(Li(we,J.timecard),Mt(we,1)):Mt(we,0);const dt=J.note||(J.scene==="roof"&&J.chip?J.chip.text:null);if(dt?(Li(qe,dt),Mt(qe,1)):Mt(qe,0),$e){Li(Y,$e),Y.className=`toast ${Ae}`;const Te=se?1:Tn(je/250);Mt(Y,Te),Y.style.transform=`translate(-50%, ${Qe((1-Te)*10)})`}else Mt(Y,0),Y.className="toast"}function Tt(J){Ot(J.scene),J.scene==="roof"&&xe(J.roof),J.scene==="scan"&&mt(J.scan),J.scene==="elevator"&&ct(J.elev),J.scene==="room"&&Ze(J.room),ut(J.chip,J.scene),e&&J.gauge!=null&&(e.style.top=`${J.gauge.toFixed(2)}%`)}function _n(J,P,$e){if(!$e||P>=J.duration)return P;const Ae=qu(J,P);return Ae==="cut"?J.lead:J.phases[Ae].start}function $t(J,P){const $e=eh();n.dataset.step=J.stepId,n.dataset.reduced=String($e);let Ae=0;if(J.cut){const ze=gd/2;if(P<ze){Mt(ne,P/ze),Ve={...Ve,stepId:J.stepId,t:P,frozen:!0};return}Ae=Tn(1-(P-ze)/ze)}const je=_n(J,Math.max(P,J.lead),$e),se=ju[J.stepId](J,je);Tt(se);const dt=J.toasts.filter(ze=>ze.at<=P).at(-1),Te=dt?P>=J.duration?1e6:P-dt.at:0;zt(se,Math.max(Ae,se.dip||0),dt?.text,dt?.kind||"",Te,$e),Ve={stepId:J.stepId,t:P,te:je,pose:se,curtain:Math.max(Ae,se.dip||0),toast:dt?.text||null,frozen:!1}}function Rn(){xe({}),mt({}),ct({behind:"roof",doors:0,travel:0,floor:"R",arrow:"",speed:0}),Ze({}),ut(null,null),Ot("roof"),zt({scene:"roof"},0,null,"",0,!0),e&&(e.style.top="0%"),delete n.dataset.step,Ve=null}function cn(){const J=Te=>Number(Te.style.opacity||0)>0,$e=me==="roof"?[J(h)&&J(p)?"drone":null,J(d)?"pad":null].filter(Boolean):me==="room"?[J(H)?"counter":null,J($)?"shelf":null].filter(Boolean):{scan:1,elevator:1}[me]?["baked"]:[],Ae=Ve?.pose,je=Ae?.roof?.drone,se=je?vs(je):null,dt=se&&Ae.roof.attached?{x:se.x+(Ln.parcel.x-Ln.ax)*se.k,y:se.y+(Ln.parcel.y-Ln.ay)*se.k,s:se.k}:null;return{scene:me,step:Ve?.stepId??null,t:Ve?.t??0,frozen:!!Ve?.frozen,curtain:Ve?.curtain??0,parcels:$e,gear:se,attachedBox:dt,padParcel:Mr,pad:$i,tilt:Ae?.roof?.tilt??0,doors:Ae?.elev?{open:Ae.elev.doors,left:D.style.transform,right:C.style.transform}:null,floor:G.querySelector(".floor").textContent,travel:Ae?.elev?.travel??null,gauge:e?parseFloat(e.style.top):null,readout:Ae?.scan?.readout?.value??Ae?.room?.readout?.value??null,toast:Number(Y.style.opacity||0)>0?Y.textContent:null,note:Number(qe.style.opacity||0)>0?qe.textContent:null,timecard:Number(we.style.opacity||0)>0?we.textContent:null,cam:Ae?.room?.cam??null}}return{render:$t,idle:Rn,inspect:cn,ready:Xe,get scene(){return me}}}function nh({stage:n,onMilestone:e=()=>{},onStatus:t=()=>{}}){let i=null,r=0,s=0,a=0,o="idle",c=0,l=0,u=!1,d=!1;n.ready.then(()=>{d=!0,o==="loading"&&f(s)});const h=_=>{o=_,t(_)},p=()=>{c&&cancelAnimationFrame(c),c=0},v=()=>{!u&&!c&&o==="running"&&(l=performance.now(),c=requestAnimationFrame(b))};function b(_){if(c=0,u||o!=="running")return;const E=Math.min(64,Math.max(0,_-l));l=_,g(E),v()}function g(_){if(o!=="running")return;const E=s;for(r=Math.min(i.duration,r+_),n.render(i,r);a<i.milestones.length&&i.milestones[a].at<=r;){const y=i.milestones[a];if(a+=1,e(y.name,i.stepId),E!==s)return}r>=i.duration&&(p(),h("completed"))}function f(_){_===s&&(h("running"),n.render(i,0),v())}return{play(_,{cut:E=!1}={}){s+=1,p(),i=Wu(_,{cut:E}),r=0,a=0,d?f(s):h("loading")},skip(){o!=="running"&&o!=="loading"||(o==="loading"&&(o="running"),g(i.duration-r))},cancel(){s+=1,p(),i=null,r=0,h("idle")},setManual(_){u=_,_?p():v()},advance(_,E=16){let y=_;for(;y>0&&o==="running";){const w=Math.min(E,y);g(w),y-=w}},get status(){return o},get time(){return r},get timeline(){return i}}}const Yi={approach:{ms:2600,stage:"dock",label:"Approach",text:"A Kestrel Parcel aircraft approaches the shared rooftop station with FlyPod FP-0937 attached below it."},brake:{ms:1400,stage:"dock",label:"Braking above the pad",text:"The aircraft slows over the pad while it lines up with the station transfer rail."},hover:{ms:900,stage:"dock",label:"Hover",text:"Holding over the pad while the aircraft stabilizes."},descent:{ms:1800,stage:"dock",label:"Vertical descent",text:"The aircraft descends straight down with the FlyPod still on its mount."},touchdown:{ms:800,stage:"dock",label:"Touchdown",text:"Landed. The FlyPod is still held by the aircraft mount.",milestones:[["touchdown",1]]},"cradle-align":{ms:1300,stage:"dock",label:"Cradle aligning",text:"The station tray runs out under the FlyPod and rises into contact with its docking rails."},"station-latch":{ms:1e3,stage:"dock",label:"Cradle latched",text:"The station clamps close over the FlyPod docking rails. The green cue appears only once they are closed.",milestones:[["latch-check",.44],["station-latched",.85]]},"aircraft-release":{ms:900,stage:"dock",label:"Aircraft mount released",text:"Only now, with the station holding the FlyPod, the aircraft mount opens. The pod does not move.",milestones:[["drone-released",1]]},ascent:{ms:1200,stage:"dock",label:"Aircraft lifting clear",text:"The empty aircraft lifts straight up. The FlyPod stays on the station cradle."},departure:{ms:1500,stage:"dock",label:"Transfer area clear",text:"The aircraft leaves. The intake waits until the transfer area is clear.",milestones:[["area-clear",1]]},intake:{ms:1800,stage:"verify",label:"Drawing the FlyPod into the intake",text:"The tray draws the FlyPod into the enclosed rooftop intake.",milestones:[["in-intake",1]]},scan:{ms:1300,stage:"verify",label:"Reading the FlyPod ID",text:"The scanner reads the anonymous optical ID on the stationary pod.",milestones:[["id-check",.8],["id-read",1]]},verify:{ms:1900,stage:"verify",label:"Fit, weight and lid confirmed",text:"The ID matches the active delivery. Gross weight and fit are within the simulated envelope, the lid is closed, and a compatible lobby locker is reserved.",milestones:[["fit-check",.35],["checks-passed",.6],["locker-check",.75],["locker-reserved",.92],["shaft-check",1]]},"carrier-arrive":{ms:2200,stage:"verify",label:"Shaft carrier arriving",text:"The shaft is free again. The carrier climbs to the roof stop while the FlyPod waits in the secure intake.",milestones:[["carrier-ready",1]]},"load-carrier":{ms:1500,stage:"shaft",label:"Loading the shaft carrier",text:"The roof transfer door opens and the tray slides the FlyPod onto the stationary shaft carrier.",milestones:[["on-carrier",1]]},"shaft-lock":{ms:1100,stage:"shaft",label:"Carrier secured",text:"The carrier clamps close and the transfer door shuts before anything moves.",milestones:[["carrier-secured",1]]},"shaft-travel":{ms:5600,stage:"shaft",label:"Roof to lobby",text:"Building cutaway, time-compressed: the powered carrier descends the enclosed shaft. The floor indicator follows the carrier."},"shaft-align":{ms:900,stage:"shaft",label:"Stopped and aligned at the lobby",text:"The carrier slows, stops and aligns at the lobby before the lobby-side door opens.",milestones:[["lobby-aligned",1]]},"shaft-unload":{ms:1300,stage:"locker",label:"Unloading at the lobby",text:"The lobby-side door opens and the FlyPod runs onto the enclosed service tray behind the lockers.",milestones:[["on-lobby-tray",1]]},"rear-transfer":{ms:2200,stage:"locker",label:"Carrying to locker B3",text:"Service side, behind the lockers: the tray carries the FlyPod to the reserved compartment, B3."},"rear-insert":{ms:1600,stage:"locker",label:"Loading locker B3",text:"The B3 service hatch opens and the FlyPod is pushed into the compartment. The recipient door stays locked.",milestones:[["service-open",.2],["in-locker",1]]},"rear-close":{ms:1200,stage:"locker",label:"Securing the service hatch",text:"The service hatch closes. The locker checks the pod ID and presence, then confirms it is secure.",milestones:[["service-closed",.8],["locker-secured",1]]},notify:{ms:1600,stage:"pickup",label:"Ready for pickup",text:"Locker B3 is secure, so the delivery is ready for pickup and the recipient gets one notification."},authorize:{ms:900,stage:"pickup",label:"Pass accepted · Locker B3",text:"The scanner accepts the one-time pass and unlocks B3 only. Every other door stays locked.",milestones:[["front-unlocked",.6]]},"locker-open":{ms:1200,stage:"pickup",label:"Locker B3 opening",text:"Only the B3 recipient door swings open on its right hinge.",milestones:[["door-open",1]]},"open-pod":{ms:1e3,stage:"pickup",label:"FlyPod opening",text:"The FlyPod lid opens toward the recipient. The shell stays clamped in the locker cradle.",milestones:[["lid-open",1]]},collect:{ms:1400,stage:"pickup",label:"Recipient takes the item",text:"The recipient lifts the item out. This is the first time anyone in the building handles it.",milestones:[["item-removed",.6]]},empty:{ms:900,stage:"pickup",label:"Empty FlyPod stays docked",text:"The empty FlyPod shell stays in the cradle."},"close-pod":{ms:800,stage:"pickup",label:"FlyPod lid closed",text:"The lid closes. The shell has not moved.",milestones:[["lid-closed",1]]},"locker-close":{ms:1e3,stage:"pickup",label:"Closing locker B3",text:"The recipient closes the B3 door and it locks.",milestones:[["door-closed",1]]},confirm:{ms:1200,stage:"pickup",label:"Collected",text:"Item removed and door closed, so the delivery is collected and the pickup pass is retired.",milestones:[["empty-check",1]]},retrieve:{ms:1900,stage:"recovery",label:"Recovering the empty FlyPod",text:"Service side: with the recipient door locked, the hatch opens and the tray draws the empty shell back.",milestones:[["rear-open",.2],["pod-withdrawn",1]]},"recovery-close":{ms:800,stage:"recovery",label:"Service hatch closing",text:"The B3 service hatch closes behind the empty shell.",milestones:[["rear-closed",1]]},stow:{ms:1500,stage:"recovery",label:"To the inspection bay",text:"The tray carries the empty shell to the secure inspection bay."},inspection:{ms:1200,stage:"recovery",label:"Awaiting inspection",text:"The empty FlyPod is held on the secure tray, awaiting inspection before it can be reused.",milestones:[["awaiting-inspection",.3]]},reject:{ms:1300,stage:"pickup",label:"Pickup pass rejected · B3 locked",text:"The scanner rejects the pass. Every door stays locked."}},bo=[{id:"dock",label:"Rooftop docking"},{id:"verify",label:"Intake and checks"},{id:"shaft",label:"Shaft"},{id:"locker",label:"Locker loading"},{id:"pickup",label:"Pickup"},{id:"recovery",label:"Recovery"}];function ih(n,{fault:e="none"}={}){switch(n){case"inbound":{const t=["approach","brake","hover","descent","touchdown","cradle-align","station-latch","aircraft-release","ascent","departure","intake","scan","verify"];return e==="shaft-busy"&&t.push("carrier-arrive"),t.push("load-carrier","shaft-lock","shaft-travel","shaft-align","shaft-unload","rear-transfer","rear-insert","rear-close","notify"),t}case"unlock":return["authorize","locker-open","open-pod"];case"collect":return["collect","empty","close-pod","locker-close","confirm","retrieve","recovery-close","stow","inspection"];case"leave":return["close-pod","locker-close"];case"reject":return["reject"];default:throw new Error(`Unknown segment ${n}`)}}function rh(n,e={}){const t=ih(n,e);let i=0;const r=t.map(a=>{const o=Yi[a];if(!o)throw new Error(`Unknown beat ${a}`);const c={id:a,start:i,end:i+o.ms,ms:o.ms};return i+=o.ms,c}),s=[];return r.forEach(a=>(Yi[a.id].milestones||[]).forEach(([o,c])=>s.push({name:o,beat:a.id,at:a.start+a.ms*c}))),s.sort((a,o)=>a.at-o.at),{name:n,beats:r,duration:i,milestones:s}}function ac(n,e,{preferEnd:t=!1}={}){for(let r=0;r<n.beats.length;r+=1){const s=n.beats[r];if(e<s.end||t&&e===s.end)return{index:r,id:s.id,p:Math.min(1,Math.max(0,(e-s.start)/s.ms))}}const i=n.beats.length-1;return{index:i,id:n.beats[i].id,p:1}}const Wr="FP-0937",sh="DLV-20418",Xr="472183",Md="815204",ah=["A","B","C"],oh=[1,2,3,4],xl=ah.flatMap(n=>oh.map(e=>`${n}${e}`)),lh=["A1","A3","B1","B4","C2"],ch=["B3","B2","C3","C1","A2","A4","C4"],jr={none:{label:"Normal run (no faults)"},latch:{label:"Rooftop latch not confirmed",check:"latch-check",hold:"Hold · rooftop latch unconfirmed",reason:"The station could not confirm its cradle clamps, so the aircraft mount stays engaged and the FlyPod never enters the intake."},"id-unreadable":{label:"FlyPod ID unreadable",check:"id-check",hold:"Hold · FlyPod ID unreadable",reason:"The scanner could not read the optical ID. The FlyPod stays secured at the rooftop intake and is not released into the shaft."},"id-mismatch":{label:"FlyPod ID does not match",check:"id-check",hold:"Hold · FlyPod ID does not match",reason:"The scanner read FP-0412, which is not linked to the active delivery. The FlyPod stays secured at the rooftop intake."},fit:{label:"Fit or weight check fails",check:"fit-check",hold:"Hold · fit or weight check failed",reason:"Gross weight or fit is outside the simulated transport envelope. The FlyPod stays secured at the rooftop intake and the shaft carrier is not loaded."},"no-locker":{label:"No compatible locker free",check:"locker-check",hold:"Hold · no compatible locker available",reason:"Every compatible lobby compartment is occupied. The verified FlyPod stays secured at the rooftop intake until one can be reserved.",resolve:"A compatible locker frees up"},"shaft-busy":{label:"Shaft carrier busy",check:"shaft-check",hold:"Waiting · shaft carrier busy",reason:"The shaft carrier is in use. The FlyPod stays at the secure roof intake and waits for the carrier.",resolve:"The carrier becomes available"},"empty-uncertain":{label:"Empty check inconclusive",check:"empty-check",hold:"Recovery held · empty check inconclusive",reason:"The locker could not confirm that the FlyPod is empty. The shell stays secured in B3 with the service hatch closed, pending a separate check."}},dh={inbound:"In transit inside the building",held:"Held",ready:"Ready for pickup",collected:"Collected"},uh={aircraft:"On the aircraft mount","roof-cradle":"Rooftop station cradle","roof-intake":"Secure rooftop intake","shaft-carrier":"Shaft carrier","lobby-tray":"Service tray behind the lockers",locker:"Locker B3 cradle","service-tray":"Service tray (recovery)","inspection-bay":"Secure inspection bay"};function hh(n="none"){if(!jr[n])throw new Error(`Unknown fault ${n}`);const e={};return xl.forEach(t=>{const i=n==="no-locker"?t!=="A2"&&t!=="A4":lh.includes(t);e[t]={status:i?"occupied":"free",front:"locked",rear:"closed"}}),{id:sh,podId:Wr,carrier:"Kestrel Parcel",fault:n,status:"inbound",hold:null,resolved:[],location:"aircraft",itemInside:!0,lid:"closed",podState:"in-service",idRead:null,verified:!1,locker:null,lockers:e,pass:{status:"none",code:Xr,locker:null},notifications:[],collections:0,counted:!1,finished:!1,notice:"",events:[]}}function an(n,e){n.events.push(e)}function fh(n,e,t){const i=n.lockers[e];return i?t==="front"?i.rear==="closed":i.front==="locked":!1}function Ha(n,e,t){return fh(n,e,t)?(t==="front"?n.lockers[e].front="open":n.lockers[e].rear="open",!0):!1}function Ga(n,e,t){t==="front"?n.lockers[e].front="locked":n.lockers[e].rear="closed"}function rs(n,e){const t=jr[e];return n.status="held",n.hold={id:e,label:t.hold,reason:t.reason,resolvable:!!t.resolve,resolve:t.resolve||""},e==="id-mismatch"&&(n.idRead="FP-0412"),an(n,t.hold),{changed:!0,stop:!0}}function ph(n,e){const t={changed:!0,stop:!1,notified:!1,collected:!1},i=jr[n.fault];if(n.hold)return{...t,changed:!1,stop:!0};if(e.endsWith("-check"))return i.check===e&&!n.resolved.includes(n.fault)?rs(n,n.fault):(e==="empty-check"&&(n.notice=""),{...t,changed:!1});switch(e){case"touchdown":an(n,"Aircraft landed at the shared rooftop station");break;case"station-latched":n.location="roof-cradle",an(n,"Station cradle latched");break;case"drone-released":an(n,"Aircraft mount released after station confirmed custody");break;case"area-clear":an(n,"Transfer area clear");break;case"in-intake":n.location="roof-intake";break;case"id-read":n.idRead=n.podId,an(n,`Optical ID ${n.podId} matched to ${n.id}`);break;case"checks-passed":n.verified=!0,an(n,"Fit, gross weight and lid checks passed");break;case"locker-reserved":{const r=ch.find(s=>n.lockers[s].status==="free");if(!r)return rs(n,"no-locker");n.locker=r,n.lockers[r].status="reserved",an(n,`Locker ${r} reserved`);break}case"carrier-ready":an(n,"Shaft carrier available");break;case"on-carrier":n.location="shaft-carrier";break;case"carrier-secured":an(n,"Carrier secured, transfer door closed");break;case"lobby-aligned":an(n,"Carrier aligned at the lobby");break;case"on-lobby-tray":n.location="lobby-tray";break;case"service-open":if(!Ha(n,n.locker,"rear"))return rs(n,"none");break;case"in-locker":n.location="locker",n.lockers[n.locker].status="loaded";break;case"service-closed":Ga(n,n.locker,"rear");break;case"locker-secured":{const r=n.lockers[n.locker];if(n.location!=="locker"||r.rear!=="closed"||r.front!=="locked")return{...t,changed:!1};n.status="ready",n.pass={status:"active",code:Xr,locker:n.locker},an(n,`Locker ${n.locker} secure · ready for pickup`),n.notifications.length===0&&(n.notifications.push({title:"Your package is ready for pickup",place:"Halden Tower · Lobby mailroom"}),t.notified=!0);break}case"front-unlocked":if(!Ha(n,n.locker,"front"))return rs(n,"none");break;case"door-open":break;case"lid-open":n.lid="open";break;case"item-removed":n.itemInside=!1,an(n,"Item removed by the recipient");break;case"lid-closed":n.lid="closed";break;case"door-closed":{Ga(n,n.locker,"front"),!n.itemInside&&n.lid==="closed"?n.status!=="collected"&&(n.status="collected",n.pass.status="retired",n.collections+=1,n.notice="",an(n,"Collected · pickup pass retired"),n.counted||(n.counted=!0,t.collected=!0)):(n.status="ready",n.pass.status="active",n.notice="The door closed with the item still inside, so the delivery stays ready for pickup and the same pass still works.",an(n,"Door closed with the item inside · still ready for pickup"));break}case"rear-open":if(!Ha(n,n.locker,"rear"))return rs(n,"none");break;case"pod-withdrawn":n.location="service-tray",n.lockers[n.locker].status="free";break;case"rear-closed":Ga(n,n.locker,"rear");break;case"awaiting-inspection":n.location="inspection-bay",n.podState="awaiting-inspection",n.finished=!0,an(n,`${n.podId} awaiting inspection`);break;default:return{...t,changed:!1}}return t}jr.none.hold="Hold · door interlock";jr.none.reason="A recipient door and a service hatch can never be open together, so the system stopped.";function mh(n){if(!n.hold||!n.hold.resolvable)return!1;const e=n.hold.id;return e==="no-locker"&&(n.lockers.B3.status="free"),n.resolved.push(e),n.hold=null,n.status="inbound",an(n,e==="no-locker"?"A compatible locker is free again":"Shaft carrier on its way"),!0}function gh(n,e){const t=String(e??"").replace(/\D/g,"");return n.status==="collected"||n.pass.status==="retired"?{ok:!1,reason:"This pass has already been used. Every door stays locked."}:n.status!=="ready"||n.pass.status!=="active"?{ok:!1,reason:"No pickup is ready for this pass yet. Every door stays locked."}:t===Md?{ok:!1,reason:"This pass belongs to a different delivery. Every door stays locked."}:t!==n.pass.code?{ok:!1,reason:"Code not recognized. Every door stays locked."}:(n.pass.status="in-use",an(n,`Pass accepted · opening ${n.pass.locker}`),{ok:!0,locker:n.pass.locker})}function _h(n){return n.podState!=="awaiting-inspection"?!1:(n.podState="available",an(n,`${n.podId} inspected · available for reuse`),!0)}function xh(n){return xl.filter(e=>n.lockers[e].front==="open")}const Ye=175,Wt=4.5,Eo=(Ye-Wt)/49,To={L:.62,H:.34,D:.42},Me=[-1,Ye,2],gs=Ye+.42,bi=.06,Ct=gs+bi,da=.07,vl=Ct+da-Ye,yd=-6.25,hn=-7.1,ke={x:-9,z:2,w:1.2},fr=Ct,Dn=1.02,bd=62,Xi=-7.95,Ue={x0:-7.6,w:.95,h:.62,rows:{A:1.59,B:.97,C:.35},front:3.2,back:2.5},Ke={x:Ue.x0+Ue.w*2.5,floor:Ue.rows.B+.05,z:2.85},Nn=2,zi=-2.85,Un=Dn,es=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Xt=(n,e,t)=>n+(e-n)*t,yt=n=>{const e=es(n);return e*e*(3-2*e)},Kn=n=>{const e=es(n);return e*e*e*(e*(e*6-15)+10)},wt=(n,e,t)=>es((n-e)/(t-e)),Hr=(n,e,t)=>[Xt(n[0],e[0],t),Xt(n[1],e[1],t),Xt(n[2],e[2],t)],Ns=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],ua=Ns(Me,[22,15,-46]),oc=Ns(Me,[3.2,6.2,-6.5]),ss=Ns(Me,[0,4.6,0]),lc=Ns(Me,[0,3.6,0]),vh=Ns(Me,[-30,18,-42]);function Ed(){return{drone:{pos:[...ua],yaw:-.9,mount:1,visible:!0,rotor:1},pod:{pos:[Me[0],ua[1]+vl,ua[2]],on:"aircraft",lid:0,item:!0,itemOut:0},tray:{x:yd,lift:0,clamp:0,light:"idle"},scan:{sweep:-1,light:"idle"},gate:{roof:0,lobby:0},carrier:{y:fr,clamp:0,light:"idle"},rear:{x:Xi,fork:0,clamp:0,light:"idle"},b3:{front:0,rear:0,clamp:0,light:"idle"},scanner:"idle",bay:"idle",cutaway:0,chips:[],fade:0,cam:null}}function ir(n){n.pod.pos=[n.drone.pos[0],n.drone.pos[1]+vl,n.drone.pos[2]],n.pod.on="aircraft"}function yr(n){n.pod.pos=[n.tray.x,Ct+n.tray.lift,Me[2]],n.pod.on="roof-tray"}function Va(n){n.pod.pos=[ke.x,n.carrier.y,ke.z],n.pod.on="carrier"}function br(n){n.pod.pos=[n.rear.x,Un,Xt(Nn,Ke.z,n.rear.fork)],n.pod.on=n.rear.fork>.98?"locker":"rear-tray"}const sn=(n,e,t,i="")=>n.chips.push({text:e,at:t,kind:i}),Sh={approach(n,e){const t=yt(e*.92+.08*e*e);n.drone.pos=Hr(ua,oc,t),n.drone.yaw=Xt(-.9,-.25,t),ir(n)},brake(n,e){const t=1-(1-e)*(1-e);n.drone.pos=Hr(oc,ss,t),n.drone.yaw=Xt(-.25,0,yt(e)),ir(n)},hover(n,e){const t=Math.sin(e*Math.PI*2)*.05*(1-e);n.drone.pos=[ss[0]+t,ss[1]+t*.4,ss[2]],n.drone.yaw=0,ir(n)},descent(n,e){n.drone.pos=[Me[0],Xt(ss[1],Me[1],yt(e)),Me[2]],ir(n)},touchdown(n,e){n.drone.pos=[Me[0],Me[1]-.015*Math.sin(wt(e,0,.5)*Math.PI),Me[2]],n.drone.rotor=Xt(1,.55,e),ir(n)},"cradle-align"(n,e){n.drone.pos=[...Me],n.tray.x=Xt(yd,Me[0],yt(wt(e,0,.72))),n.tray.lift=da*yt(wt(e,.75,1)),ir(n),e>.75&&sn(n,"Cradle in contact",[Me[0],Ct+.05,Me[2]+.35])},"station-latch"(n,e,t){const i=t.hold==="latch";n.tray.clamp=i?.55*yt(wt(e,0,.8)):yt(wt(e,0,.8)),n.tray.light=e>=.85&&!i?"ok":"busy",ir(n),e>=.85&&!i&&sn(n,"Station custody confirmed",[Me[0],Ct+.45,Me[2]+.3],"ok")},"aircraft-release"(n,e){n.drone.mount=1-yt(e),n.pod.pos=[Me[0],Ct+da,Me[2]],n.pod.on="roof-tray",e>.6&&sn(n,"Aircraft mount released",[Me[0],Ct+.95,Me[2]],"ok")},ascent(n,e){n.drone.pos=Hr(Me,lc,yt(e)),n.drone.rotor=Xt(.55,1,wt(e,0,.3)),yr(n)},departure(n,e){const t=e*e;n.drone.pos=Hr(lc,vh,t),n.drone.yaw=Xt(0,.7,yt(e)),n.drone.visible=e<1,yr(n),e>.7&&sn(n,"Transfer area clear",[Me[0],Ct+.5,Me[2]],"ok")},intake(n,e){n.drone.visible=!1,n.tray.lift=da*(1-yt(wt(e,0,.15))),n.tray.x=Xt(Me[0],hn,Kn(wt(e,.15,1))),n.tray.light="ok",yr(n)},scan(n,e,t){n.scan.sweep=e;const i=t.hold==="id-unreadable"||t.hold==="id-mismatch";n.scan.light=e<.8?"busy":i?"hold":"ok",yr(n);const r=[hn,Ct+.62,Me[2]+.2];e<.8?sn(n,"Reading optical ID…",r):t.hold==="id-unreadable"?sn(n,"ID unreadable",r,"hold"):t.hold==="id-mismatch"?sn(n,"Read FP-0412 · no match",r,"hold"):sn(n,"FP-0937 · matched to delivery",r,"ok")},verify(n,e,t){n.scan.sweep=-1,yr(n);const i=[hn,Ct+.62,Me[2]+.2],r=[["ID matched",0]],s=t.hold;s==="fit"&&e>=.35?r.push(["Fit or weight out of envelope",.35,"hold"]):(r.push(["Gross weight and fit OK",.25],["Lid closed",.45]),s==="no-locker"&&e>=.75?r.push(["No compatible locker free",.75,"hold"]):r.push(["Locker B3 reserved",.9]),s==="shaft-busy"&&e>=1&&r.push(["Waiting for the shaft carrier",1,"hold"]));const a=r.filter(([,c])=>e>=c),o=a.some(c=>c[2]==="hold");n.scan.light=o?"hold":"ok",sn(n,a.map(([c,,l])=>`${l==="hold"?"✕":"✓"} ${c}`).join(`
`),i,o?"hold":"ok")},"carrier-arrive"(n,e){n.carrier.y=Xt(bd,fr,Kn(e)),n.carrier.light=e<1?"busy":"idle",yr(n),sn(n,"Carrier arriving",[ke.x,n.carrier.y+.6,ke.z],"")},"load-carrier"(n,e){n.gate.roof=yt(wt(e,0,.2)),n.tray.clamp=1-yt(wt(e,.1,.2));const t=Xt(hn,ke.x,Kn(wt(e,.22,.95)));n.pod.pos=[t,Ct,Me[2]],n.pod.on=t>hn-.5?"roof-tray":t<ke.x+.5?"carrier":"roof-transfer"},"shaft-lock"(n,e){n.carrier.clamp=yt(wt(e,0,.4)),n.carrier.light=e>=.45?"ok":"busy",n.gate.roof=1-yt(wt(e,.5,1)),Va(n),e>=.45&&sn(n,"Carrier secured · door closing",[ke.x,fr+.7,ke.z],"ok")},"shaft-travel"(n,e){n.cutaway=yt(wt(e,0,.18)),n.carrier.y=Xt(fr,Dn+.04,Kn(e)),Va(n),sn(n,`FlyPod FP-0937 · ${wo(n.carrier.y)}`,[ke.x,n.carrier.y+.9,ke.z],"tag")},"shaft-align"(n,e){n.cutaway=1,n.carrier.y=Dn+.04*(1-yt(e)),Va(n),e>.6&&sn(n,"Aligned at lobby",[ke.x,Dn+.7,ke.z],"ok")},"shaft-unload"(n,e){n.gate.lobby=yt(wt(e,0,.3)),n.carrier.clamp=1-yt(wt(e,.3,.4)),n.carrier.light="idle";const t=Xt(ke.x,Xi,Kn(wt(e,.4,.9)));n.pod.pos=[t,Dn,ke.z],n.pod.on=t<ke.x+.45?"carrier":t>Xi-.45?"rear-tray":"lobby-transfer",n.rear.clamp=yt(wt(e,.9,1)),n.rear.light=e>=.95?"ok":"busy"},"rear-transfer"(n,e){n.gate.lobby=1-yt(wt(e,0,.3)),n.rear.x=Xt(Xi,Ke.x,Kn(wt(e,.1,1))),br(n)},"rear-insert"(n,e){n.b3.rear=yt(wt(e,0,.25)),n.rear.clamp=1-yt(wt(e,.2,.3)),n.rear.fork=Kn(wt(e,.3,.85)),n.b3.clamp=yt(wt(e,.85,1)),n.b3.light=e>.85?"busy":"idle",br(n)},"rear-close"(n,e){n.pod.pos=[Ke.x,Ke.floor,Ke.z],n.pod.on="locker",n.rear.fork=1-yt(wt(e,0,.4)),n.b3.rear=1-yt(wt(e,.4,.8)),n.b3.light=e>=.85?"ok":"busy",n.rear.light="idle",e>=.85&&sn(n,"B3 secure · FP-0937 present",[Ke.x,Ke.floor+.55,Ue.back-.1],"ok")},notify(n){n.cutaway=0,n.b3.light="ok"},authorize(n,e){n.scanner=e<.15?"idle":"ok"},"locker-open"(n,e){n.scanner="ok",n.b3.front=Kn(wt(e,.15,1))},"open-pod"(n,e){n.scanner="idle",n.b3.front=1,n.pod.lid=yt(e)},collect(n,e){n.pod.itemOut=Kn(e),e>=1&&(n.pod.item=!1)},empty(n){n.pod.item=!1,n.pod.itemOut=1,sn(n,"Shell stays in the cradle",[Ke.x,Ke.floor+.5,Ue.front+.05])},"close-pod"(n,e){n.pod.lid=1-yt(e)},"locker-close"(n,e){n.pod.lid=0,n.b3.front=1-Kn(wt(e,0,.85))},confirm(n,e,t){n.b3.front=0,t.hold==="empty-uncertain"&&e>=1?(n.b3.light="hold",sn(n,"Empty check inconclusive · held in B3",[Ke.x,Ke.floor+.75,Ue.front+.05],"hold")):sn(n,"Collected ✓",[Ke.x,Ke.floor+.75,Ue.front+.05],"ok")},retrieve(n,e){n.b3.rear=yt(wt(e,0,.2)),n.b3.clamp=1-yt(wt(e,.2,.3)),n.b3.light="busy";const t=yt(wt(e,.2,.4)),i=Kn(wt(e,.42,1));n.rear.fork=e<.42?t:1-i,e<.42?(n.pod.pos=[Ke.x,Ke.floor,Ke.z],n.pod.on="locker"):br(n)},"recovery-close"(n,e){n.rear.fork=0,n.rear.clamp=yt(e),n.b3.rear=1-yt(e),n.b3.light="idle",br(n)},stow(n,e){n.rear.x=Xt(Ke.x,zi,Kn(e)),br(n)},inspection(n,e){n.bay=e>=.3?"hold":"busy",br(n),e>=.3&&sn(n,"FP-0937 · awaiting inspection",[zi,Un+.6,Nn],"amber")},reject(n,e){n.scanner=e<.85?"bad":"idle",sn(n,"Pass rejected · all doors locked",[-3.55,1.75,Ue.front+.3],"hold")}};function wo(n){return n>=Ye-1?"Roof":n<Wt-.5?"Lobby":`Floor ${Math.min(50,Math.floor((n-Wt)/Eo)+2)}`}function cc(n){return es((fr-n)/(fr-Dn))}const gt=(n,e,t,i,r=45)=>({target:n,az:e,el:t,dist:i,fov:r}),Mh=n=>[n.pod.pos[0],n.pod.pos[1]+To.H/2,n.pod.pos[2]],Td=gt([Me[0]-3.2,Ye+1.2,Me[2]],.55,.2,17,45),yh={approach:()=>gt([Me[0]+1.5,Ye+2.6,Me[2]-3],.42,.16,15.5,48),brake:()=>gt([Me[0],Ye+2.2,Me[2]],.45,.14,11,46),hover:()=>gt([Me[0],Ye+2,Me[2]],.45,.14,10,46),descent:n=>gt([Me[0],Math.max(Ye+1,n.drone.pos[1]-.2),Me[2]],.5,.14,8.5,44),touchdown:()=>gt([Me[0],Ye+.8,Me[2]],.5,.16,7,44),"cradle-align":()=>gt([Me[0]-.4,Ct+.25,Me[2]],.62,.12,3.3,40),"station-latch":()=>gt([Me[0],Ct+.2,Me[2]],.55,.1,2.5,38),"aircraft-release":()=>gt([Me[0],Ct+.35,Me[2]],.5,.12,2.6,38),ascent:()=>gt([Me[0],Ye+1.4,Me[2]],.45,.14,6.5,44),departure:()=>gt([Me[0]-1.2,Ye+1.6,Me[2]],.4,.15,8,46),intake:n=>gt(Eh(Mh(n),[hn+.6,Ct+.2,Me[2]],.3),2.55,.18,4.4,42),scan:()=>gt([hn,Ct+.25,Me[2]],2.98,.14,2.6,40),verify:()=>gt([hn-.2,Ct+.3,Me[2]],2.95,.14,2.8,40),"carrier-arrive":()=>gt([ke.x+.8,Ct+.1,ke.z],2.7,.18,4.2,42),"load-carrier":()=>gt([ke.x+.9,Ct+.2,ke.z],2.75,.2,3.6,42),"shaft-lock":()=>gt([ke.x,fr+.25,ke.z],2.75,.22,3.2,42),"shaft-travel":(n,e)=>{const t=Math.pow(Math.sin(Math.PI*es(e)),.7);return gt([ke.x+1.5*t,n.carrier.y+.3+1.5*t,ke.z],Xt(2.75,2.5,t),Xt(.22,.12,t),Xt(3.2,17,t),42)},"shaft-align":()=>gt([ke.x+.4,Dn+.3,ke.z],2.75,.22,3.2,42),"shaft-unload":()=>gt([ke.x+.6,Dn+.25,ke.z],2.8,.2,3.4,42),"rear-transfer":n=>gt([n.pod.pos[0],Un+.3,Nn+.3],2.9,.22,3.6,42),"rear-insert":()=>gt([Ke.x,Ke.floor+.2,Ue.back],2.95,.2,2.9,42),"rear-close":()=>gt([Ke.x,Ke.floor+.25,Ue.back],2.95,.18,3,42),notify:()=>gt([Ke.x+.6,1.35,Ue.front],.38,.06,5.4,46),authorize:()=>gt([Ke.x+.9,1.3,Ue.front],.3,.05,3.6,44),"locker-open":()=>gt([Ke.x,1.28,Ue.front],.32,.06,2.9,42),"open-pod":()=>gt([Ke.x,Ke.floor+.2,Ke.z+.1],.12,.12,1.55,40),collect:()=>gt([Ke.x,Ke.floor+.2,Ke.z+.1],.12,.12,1.55,40),empty:()=>gt([Ke.x,Ke.floor+.18,Ke.z+.1],.1,.12,1.5,40),"close-pod":()=>gt([Ke.x,Ke.floor+.2,Ke.z+.1],.12,.12,1.6,40),"locker-close":()=>gt([Ke.x,1.28,Ue.front],.32,.06,2.9,42),confirm:()=>gt([Ke.x+.4,1.3,Ue.front],.34,.06,3.6,44),retrieve:()=>gt([Ke.x,Ke.floor+.25,Ue.back-.2],2.95,.18,3.1,42),"recovery-close":()=>gt([Ke.x,Ke.floor+.25,Ue.back-.2],2.95,.18,3.1,42),stow:n=>gt([n.pod.pos[0],Un+.3,Nn+.2],2.85,.22,3.6,42),inspection:()=>gt([zi,Un+.3,Nn],2.75,.24,3,42),reject:()=>gt([Ke.x+1.1,1.35,Ue.front],.3,.05,3.8,44)},dc={notify:!0,retrieve:!0},bh={"cradle-align":.5,"load-carrier":.6,intake:.55,"shaft-travel":0};function Eh(n,e,t){return Hr(n,e,t)}function Th(n,e,t){let i=e-n;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return n+i*t}function wh(n,e,t){return{target:Hr(n.target,e.target,t),az:Th(n.az,e.az,t),el:Xt(n.el,e.el,t),dist:Math.exp(Xt(Math.log(n.dist),Math.log(e.dist),t)),fov:Xt(n.fov,e.fov,t)}}function wd(n){const e=Math.cos(n.el);return{pos:[n.target[0]+Math.sin(n.az)*e*n.dist,n.target[1]+Math.sin(n.el)*n.dist,n.target[2]+Math.cos(n.az)*e*n.dist],target:n.target,fov:n.fov}}function Ah(n,e,t,i={}){const r=Ed();let s=Td;const a=e?[...n,e]:n;for(let o=0;o<a.length;o+=1){const c=a[o],l=o===a.length-1&&e,u=l?es(t):1;r.chips=[],Sh[c](r,u,l?i:{...i,hold:null});const d=yh[c](r,u);if(i.reduced||dc[c])s=d;else if(c==="shaft-travel")s=d;else{const h=bh[c]??.45;s=wh(s,d,yt(wt(u,0,h)))}l&&dc[c]&&!i.reduced&&(r.fade=1-yt(wt(u,0,.22)))}return r.cam=wd(s),r.gauge=cc(r.carrier.y),r.floor=wo(r.carrier.y),i.shaftBusy&&!a.includes("carrier-arrive")&&!a.includes("load-carrier")&&(r.carrier.y=bd,r.carrier.light="busy",r.gauge=cc(r.carrier.y),r.floor=wo(r.carrier.y)),r.drone.visible||(r.drone.rotor=0),r}function Rh(n){const[e,t,i]=n.pod.pos,r=[];return n.pod.on==="aircraft"&&r.push({by:"aircraft mount",top:n.drone.pos[1]+vl,x:n.drone.pos[0],z:n.drone.pos[2],hx:.3,hz:.3,ok:n.drone.mount>.5}),r.push({by:"roof tray",top:Ct+n.tray.lift,x:n.tray.x,z:Me[2],hx:.36,hz:.26,ok:!0}),r.push({by:"roof transfer bed",top:Ct,x:(hn+ke.x)/2,z:Me[2],hx:Math.abs(hn-ke.x)/2+.3,hz:.26,ok:!0}),r.push({by:"shaft carrier",top:n.carrier.y,x:ke.x,z:ke.z,hx:.45,hz:.35,ok:!0}),r.push({by:"lobby transfer bed",top:Dn,x:(ke.x+Xi)/2,z:ke.z,hx:Math.abs(ke.x-Xi)/2+.3,hz:.26,ok:Math.abs(n.carrier.y-Dn)<.01}),r.push({by:"service tray",top:Un,x:n.rear.x,z:Xt(Nn,Ke.z,n.rear.fork),hx:.36,hz:.26,ok:!0}),r.push({by:"locker cradle",top:Ke.floor,x:Ke.x,z:Ke.z,hx:.42,hz:.33,ok:!0}),r.filter(a=>a.ok&&Math.abs(e-a.x)<=a.hx&&Math.abs(i-a.z)<=a.hz).map(a=>({by:a.by,gap:Math.abs(t-a.top)})).sort((a,o)=>a.gap-o.gap)[0]||{by:"none",gap:1/0}}function Ch({onFrame:n=()=>{},onMilestone:e=()=>{},onStatus:t=()=>{}}){let i=null,r=0,s=0,a=0,o="idle",c=[],l=null,u=0,d=0,h=!1,p=null;const v=w=>{o=w,t(w)},b=()=>{u&&cancelAnimationFrame(u),u=0},g=w=>{if(u=0,h||o!=="running")return;const T=Math.min(64,Math.max(0,w-d));d=w,E(T),f()};function f(){!h&&!u&&o==="running"&&typeof requestAnimationFrame=="function"&&(d=performance.now(),u=requestAnimationFrame(g))}function _(w=!1){const T=l?l.seg:i,m=l?l.t:r,M=l?[]:c;if(!T){n({history:M,current:null,p:0,replaying:!1});return}const D=w||!l&&o==="held"||l&&l.resume.status==="held"&&l.t>=l.seg.duration,C=ac(T,m,{preferEnd:D}),U=T.beats.slice(0,C.index).map(F=>F.id);n({history:[...M,...U],current:C.id,p:C.p,segment:T.name,replaying:!!l})}function E(w,T=!0){if(o!=="running")return;if(l){l.t=Math.min(l.seg.duration,l.t+w),(T||l.t>=l.seg.duration)&&_(),l.t>=l.seg.duration&&y();return}const m=a,M=Math.min(i.duration,r+w);for(;s<i.milestones.length&&i.milestones[s].at<=M;){const D=i.milestones[s];r=D.at,s+=1;const C=e(D.name,D);if(m!==a)return;if(C==="stop"){_(!0),v("held"),b();return}}if(r=M,(T||r>=i.duration)&&_(),r>=i.duration){c=[...c,...i.beats.map(C=>C.id)];const D=i.name;i={...i,finished:!0},b(),v("waiting"),m===a&&t("segment-end",D)}}function y(){const w=l.resume;l=null,i=w.seg,r=w.t,s=w.fired,c=w.history,_(),v(w.status==="running"||w.status==="paused"?"running":w.status),f()}return{play(w,T={},{fresh:m=!1}={}){a+=1,b(),l=null,m?c=[]:i&&!i.finished&&(c=[...c,...i.beats.filter(M=>M.end<=r).map(M=>M.id)]),i=rh(w,T),r=0,s=0,v("running"),_(),f()},resume(){o==="held"&&(v("running"),f())},pause(){return o!=="running"?!1:(p="running",b(),v("paused"),!0)},unpause(){return o!=="paused"?!1:(p=null,v("running"),f(),!0)},replay(){if(!i||l)return!1;a+=1,b();const w={seg:i,t:r,fired:s,status:o==="paused"?p||"running":o,history:[...c]},T=i.beats.filter(U=>U.start<r||r===0&&U===i.beats[0]).map(U=>U.id),m=i.finished?[...c]:[...c,...T];if(!m.length)return!1;const M=Ph(m),D=i.finished?null:ac(i,r,{preferEnd:o==="held"});let C=M.duration;return D&&D.id===m[m.length-1]&&D.p<1&&(C=M.duration-M.beats[M.beats.length-1].ms*(1-D.p)),l={seg:{...M,duration:C},t:0,resume:w},v("running"),_(),f(),!0},cancel(){a+=1,b(),i=null,l=null,c=[],r=0,s=0,v("idle"),_()},redraw:_,setManual(w){h=w,w?b():f()},advance(w,T=16){let m=w;for(;m>0&&o==="running";){const M=Math.min(T,m);m-=M,E(M,m<=0)}o!=="running"&&_()},skip(){o==="running"&&E((l?l.seg.duration-l.t:i.duration-r)+1)},get status(){return o},get time(){return l?l.t:r},get segment(){return i?.name??null},get replaying(){return!!l},get history(){return[...c]}}}function Ph(n){const e=[];let t=0;for(const i of n){const r=Lh[i];e.push({id:i,start:t,end:t+r,ms:r}),t+=r}return{name:"replay",beats:e,duration:t,milestones:[]}}const Lh=Object.fromEntries(Object.entries(Yi).map(([n,e])=>[n,e.ms]));const Sl="187",Ih=0,uc=1,Dh=2,Ss=1,Nh=2,_s=3,mr=0,wn=1,On=2,qr=0,Ms=1,hc=2,fc=3,pc=4,Uh=5,kr=100,Fh=101,Oh=102,Bh=103,kh=104,zh=200,Hh=201,Gh=202,Vh=203,Ad=204,Rd=205,Wh=206,Xh=207,qh=208,$h=209,Yh=210,Kh=211,Zh=212,Jh=213,Qh=214,Ao=0,Ro=1,Co=2,Ts=3,Po=4,Lo=5,Io=6,Do=7,Ml=0,jh=1,ef=2,Ti=0,Cd=1,Pd=2,Ld=3,yl=4,Id=5,Dd=6,Nd=7,Ud=300,Yr=301,ws=302,Wa=303,Xa=304,As=1e3,Ei=1001,No=1002,gn=1003,tf=1004,Hs=1005,Bn=1006,qa=1007,Gi=1008,qn=1009,Fd=1010,Od=1011,Rs=1012,bl=1013,pi=1014,ai=1015,mi=1016,El=1017,Tl=1018,Kr=1020,Bd=35902,kd=35899,zd=1021,Hd=1022,hi=1023,Ki=1026,Vi=1027,wl=1028,Al=1029,gr=1030,Rl=1031,Cl=1033,ha=33776,fa=33777,pa=33778,ma=33779,Uo=35840,Fo=35841,Oo=35842,Bo=35843,ko=36196,zo=37492,Ho=37496,Go=37488,Vo=37489,va=37490,Wo=37491,Xo=37808,qo=37809,$o=37810,Yo=37811,Ko=37812,Zo=37813,Jo=37814,Qo=37815,jo=37816,el=37817,tl=37818,nl=37819,il=37820,rl=37821,sl=36492,al=36494,ol=36495,ll=36283,cl=36284,Sa=36285,dl=36286,nf=3200,Ma=0,rf=1,Hi="",In="srgb",ya="srgb-linear",ba="linear",Ut="srgb",$a=7680,sf=519,af=512,of=513,lf=514,Gd=515,cf=516,df=517,Vd=518,Wd=519,uf=35044,mc="300 es",oi=2e3,Cs=2001;function hf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ff(){const n=Ea("canvas");return n.style.display="block",n}const gc={};function _c(...n){const e="THREE."+n.shift();console.log(e,...n)}function Xd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Xd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Nt(...n){n=Xd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ga(...n){const e=n.join(" ");e in gc||(gc[e]=!0,et(...n))}function pf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const mf={[Ao]:Ao,[Co]:Io,[Po]:Po,[Ts]:Lo,[Ro]:Ro,[Io]:Co,[Do]:Do,[Lo]:Ts};class _r{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ya=Math.PI/180,Ta=180/Math.PI;function Us(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function gf(n,e){return(n%e+e)%e}function Ka(n,e,t){return(1-t)*n+t*e}function _f(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(n,e){if(e.constructor===Float32Array)return n;const t=Pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vf(n,e){if(e.constructor===Float32Array)return n;const t=Pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Wl=class Wl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wl.prototype.isVector2=!0;let lt=Wl;class xr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],p=s[a+1],v=s[a+2],b=s[a+3];if(d!==b||c!==h||l!==p||u!==v){let g=c*h+l*p+u*v+d*b;g<0&&(h=-h,p=-p,v=-v,b=-b,g=-g);let f=1-o;if(g<.9995){const _=Math.acos(g),E=Math.sin(_);f=Math.sin(f*_)/E,o=Math.sin(o*_)/E,c=c*f+h*o,l=l*f+p*o,u=u*f+v*o,d=d*f+b*o}else{c=c*f+h*o,l=l*f+p*o,u=u*f+v*o,d=d*f+b*o;const _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[a],h=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+u*d+c*p-l*h,e[t+1]=c*v+u*h+l*d-o*p,e[t+2]=l*v+u*p+o*h-c*d,e[t+3]=u*v-o*d-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),d=o(s/2),h=c(i/2),p=c(r/2),v=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d-h*p*v;break;case"YXZ":this._x=h*u*d+l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d+h*p*v;break;case"ZXY":this._x=h*u*d-l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d-h*p*v;break;case"ZYX":this._x=h*u*d-l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d+h*p*v;break;case"YZX":this._x=h*u*d+l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d-h*p*v;break;case"XZY":this._x=h*u*d-l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d+h*p*v;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Xl=class Xl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xl.prototype.isVector3=!0;let O=Xl;const Za=new O,xc=new xr,ql=class ql{constructor(e,t,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],p=i[5],v=i[8],b=r[0],g=r[3],f=r[6],_=r[1],E=r[4],y=r[7],w=r[2],T=r[5],m=r[8];return s[0]=a*b+o*_+c*w,s[3]=a*g+o*E+c*T,s[6]=a*f+o*y+c*m,s[1]=l*b+u*_+d*w,s[4]=l*g+u*E+d*T,s[7]=l*f+u*y+d*m,s[2]=h*b+p*_+v*w,s[5]=h*g+p*E+v*T,s[8]=h*f+p*y+v*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*s,p=l*s-a*c,v=t*d+i*h+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/v;return e[0]=d*b,e[1]=(r*l-u*i)*b,e[2]=(o*i-r*a)*b,e[3]=h*b,e[4]=(u*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=p*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*s)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ql.prototype.isMatrix3=!0;let tt=ql;const Ja=new tt,vc=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sf(){const n={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ut&&(r.r=wi(r.r),r.g=wi(r.g),r.b=wi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(r.r=$r(r.r),r.g=$r(r.g),r.b=$r(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hi?ba:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ya]:{primaries:e,whitePoint:i,transfer:ba,toXYZ:vc,fromXYZ:Sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:i,transfer:Ut,toXYZ:vc,fromXYZ:Sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}const bt=Sf();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Er;class Mf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Er===void 0&&(Er=Ea("canvas")),Er.width=e.width,Er.height=e.height;const r=Er.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Er}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ea("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=wi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wi(t[i]/255)*255):t[i]=wi(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yf=0;class Ll{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Qa(r[a].image)):s.push(Qa(r[a]))}else s=Qa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let bf=0;const ja=new O;class An extends _r{constructor(e=An.DEFAULT_IMAGE,t=An.DEFAULT_MAPPING,i=Ei,r=Ei,s=Bn,a=Gi,o=hi,c=qn,l=An.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Us(),this.name="",this.source=new Ll(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Ud;An.DEFAULT_ANISOTROPY=1;const $l=class $l{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],v=c[9],b=c[2],g=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-b)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+b)<.1&&Math.abs(v+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,y=(p+1)/2,w=(f+1)/2,T=(u+h)/4,m=(d+b)/4,M=(v+g)/4;return E>y&&E>w?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=T/i,s=m/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=m/s,r=M/s),this.set(i,r,s,t),this}let _=Math.sqrt((g-v)*(g-v)+(d-b)*(d-b)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-v)/_,this.y=(d-b)/_,this.z=(h-u)/_,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$l.prototype.isVector4=!0;let Kt=$l;class Ef extends _r{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new An({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ll(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends Ef{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class qd extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tf extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ca=class Ca{constructor(e,t,i,r,s,a,o,c,l,u,d,h,p,v,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,d,h,p,v,b,g)}set(e,t,i,r,s,a,o,c,l,u,d,h,p,v,b,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=v,f[11]=b,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Tr.setFromMatrixColumn(e,0).length(),s=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,p=a*d,v=o*u,b=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+v*l,t[5]=h-b*l,t[9]=-o*c,t[2]=b-h*l,t[6]=v+p*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,p=c*d,v=l*u,b=l*d;t[0]=h+b*o,t[4]=v*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-v,t[6]=b+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,p=c*d,v=l*u,b=l*d;t[0]=h-b*o,t[4]=-a*d,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,p=a*d,v=o*u,b=o*d;t[0]=c*u,t[4]=v*l-p,t[8]=h*l+b,t[1]=c*d,t[5]=b*l+h,t[9]=p*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,p=a*l,v=o*c,b=o*l;t[0]=c*u,t[4]=b-h*d,t[8]=v*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*d+v,t[10]=h-b*d}else if(e.order==="XZY"){const h=a*c,p=a*l,v=o*c,b=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+b,t[5]=a*u,t[9]=p*d-v,t[2]=v*d-p,t[6]=o*u,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wf,e,Af)}lookAt(e,t,i){const r=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Ii.crossVectors(i,zn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Ii.crossVectors(i,zn)),Ii.normalize(),Gs.crossVectors(zn,Ii),r[0]=Ii.x,r[4]=Gs.x,r[8]=zn.x,r[1]=Ii.y,r[5]=Gs.y,r[9]=zn.y,r[2]=Ii.z,r[6]=Gs.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],p=i[13],v=i[2],b=i[6],g=i[10],f=i[14],_=i[3],E=i[7],y=i[11],w=i[15],T=r[0],m=r[4],M=r[8],D=r[12],C=r[1],U=r[5],F=r[9],G=r[13],I=r[2],H=r[6],$=r[10],V=r[14],ae=r[3],X=r[7],j=r[11],ne=r[15];return s[0]=a*T+o*C+c*I+l*ae,s[4]=a*m+o*U+c*H+l*X,s[8]=a*M+o*F+c*$+l*j,s[12]=a*D+o*G+c*V+l*ne,s[1]=u*T+d*C+h*I+p*ae,s[5]=u*m+d*U+h*H+p*X,s[9]=u*M+d*F+h*$+p*j,s[13]=u*D+d*G+h*V+p*ne,s[2]=v*T+b*C+g*I+f*ae,s[6]=v*m+b*U+g*H+f*X,s[10]=v*M+b*F+g*$+f*j,s[14]=v*D+b*G+g*V+f*ne,s[3]=_*T+E*C+y*I+w*ae,s[7]=_*m+E*U+y*H+w*X,s[11]=_*M+E*F+y*$+w*j,s[15]=_*D+E*G+y*V+w*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],v=e[3],b=e[7],g=e[11],f=e[15],_=c*p-l*h,E=o*p-l*d,y=o*h-c*d,w=a*p-l*u,T=a*h-c*u,m=a*d-o*u;return t*(b*_-g*E+f*y)-i*(v*_-g*w+f*T)+r*(v*E-b*w+f*m)-s*(v*y-b*T+g*m)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(s*u-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],v=e[12],b=e[13],g=e[14],f=e[15],_=t*o-i*a,E=t*c-r*a,y=t*l-s*a,w=i*c-r*o,T=i*l-s*o,m=r*l-s*c,M=u*b-d*v,D=u*g-h*v,C=u*f-p*v,U=d*g-h*b,F=d*f-p*b,G=h*f-p*g,I=_*G-E*F+y*U+w*C-T*D+m*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/I;return e[0]=(o*G-c*F+l*U)*H,e[1]=(r*F-i*G-s*U)*H,e[2]=(b*m-g*T+f*w)*H,e[3]=(h*T-d*m-p*w)*H,e[4]=(c*C-a*G-l*D)*H,e[5]=(t*G-r*C+s*D)*H,e[6]=(g*y-v*m-f*E)*H,e[7]=(u*m-h*y+p*E)*H,e[8]=(a*F-o*C+l*M)*H,e[9]=(i*C-t*F-s*M)*H,e[10]=(v*T-b*y+f*_)*H,e[11]=(d*y-u*T-p*_)*H,e[12]=(o*D-a*U-c*M)*H,e[13]=(t*U-i*D+r*M)*H,e[14]=(b*E-v*w-g*_)*H,e[15]=(u*w-d*E+h*_)*H,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,d=o+o,h=s*l,p=s*u,v=s*d,b=a*u,g=a*d,f=o*d,_=c*l,E=c*u,y=c*d,w=i.x,T=i.y,m=i.z;return r[0]=(1-(b+f))*w,r[1]=(p+y)*w,r[2]=(v-E)*w,r[3]=0,r[4]=(p-y)*T,r[5]=(1-(h+f))*T,r[6]=(g+_)*T,r[7]=0,r[8]=(v+E)*m,r[9]=(g-_)*m,r[10]=(1-(h+b))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Tr.set(r[0],r[1],r[2]).length();const o=Tr.set(r[4],r[5],r[6]).length(),c=Tr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ei.copy(this);const l=1/a,u=1/o,d=1/c;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,a,o=oi,c=!1){const l=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let v,b;if(c)v=s/(a-s),b=a*s/(a-s);else if(o===oi)v=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===Cs)v=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=oi,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let v,b;if(c)v=1/(a-s),b=a/(a-s);else if(o===oi)v=-2/(a-s),b=-(a+s)/(a-s);else if(o===Cs)v=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ca.prototype.isMatrix4=!0;let Ft=Ca;const Tr=new O,ei=new Ft,wf=new O(0,0,0),Af=new O(1,1,1),Ii=new O,Gs=new O,zn=new O,Mc=new Ft,yc=new xr;class Ri{constructor(e=0,t=0,i=0,r=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yc.setFromEuler(this),this.setFromQuaternion(yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class $d{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rf=0;const bc=new O,wr=new xr,_i=new Ft,Vs=new O,as=new O,Cf=new O,Pf=new xr,Ec=new O(1,0,0),Tc=new O(0,1,0),wc=new O(0,0,1),Ac={type:"added"},Lf={type:"removed"},Ar={type:"childadded",child:null},eo={type:"childremoved",child:null};class rn extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new O,t=new Ri,i=new xr,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ft},normalMatrix:{value:new tt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $d,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return bc.copy(e).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vs.copy(e):Vs.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(as,Vs,this.up):_i.lookAt(Vs,as,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(_i),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ac),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lf),eo.child=e,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ac),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,Cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}rn.DEFAULT_UP=new O(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jt extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const If={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const g=t.getJointPose(b,i),f=this._getHandJoint(l,b);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,v=.005;l.inputState.pinching&&h>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(If)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function no(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ft{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=bt.workingColorSpace){if(e=gf(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=no(a,s,e+1/3),this.g=no(a,s,e),this.b=no(a,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=In){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){const i=Yd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return bt.workingToColorSpace(yn.copy(this),e),Math.round(Et(yn.r*255,0,255))*65536+Math.round(Et(yn.g*255,0,255))*256+Math.round(Et(yn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(yn.copy(this),t);const i=yn.r,r=yn.g,s=yn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=In){bt.workingToColorSpace(yn.copy(this),e);const t=yn.r,i=yn.g,r=yn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Ws);const i=Ka(Di.h,Ws.h,t),r=Ka(Di.s,Ws.s,t),s=Ka(Di.l,Ws.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new ft;ft.NAMES=Yd;class Il{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ft(e),this.near=t,this.far=i}clone(){return new Il(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kd extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ti=new O,xi=new O,io=new O,vi=new O,Rr=new O,Cr=new O,Rc=new O,ro=new O,so=new O,ao=new O,oo=new Kt,lo=new Kt,co=new Kt;class ri{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ti.subVectors(e,t),r.cross(ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ti.subVectors(r,t),xi.subVectors(i,t),io.subVectors(e,t);const a=ti.dot(ti),o=ti.dot(xi),c=ti.dot(io),l=xi.dot(xi),u=xi.dot(io),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(l*c-o*u)*h,v=(a*u-o*c)*h;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,vi.x),c.addScaledVector(a,vi.y),c.addScaledVector(o,vi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return oo.setScalar(0),lo.setScalar(0),co.setScalar(0),oo.fromBufferAttribute(e,t),lo.fromBufferAttribute(e,i),co.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oo,s.x),a.addScaledVector(lo,s.y),a.addScaledVector(co,s.z),a}static isFrontFacing(e,t,i,r){return ti.subVectors(i,t),xi.subVectors(e,t),ti.cross(xi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),ti.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ri.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Rr.subVectors(r,i),Cr.subVectors(s,i),ro.subVectors(e,i);const c=Rr.dot(ro),l=Cr.dot(ro);if(c<=0&&l<=0)return t.copy(i);so.subVectors(e,r);const u=Rr.dot(so),d=Cr.dot(so);if(u>=0&&d<=u)return t.copy(r);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Rr,a);ao.subVectors(e,s);const p=Rr.dot(ao),v=Cr.dot(ao);if(v>=0&&p<=v)return t.copy(s);const b=p*l-c*v;if(b<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(i).addScaledVector(Cr,o);const g=u*v-p*d;if(g<=0&&d-u>=0&&p-v>=0)return Rc.subVectors(s,r),o=(d-u)/(d-u+(p-v)),t.copy(r).addScaledVector(Rc,o);const f=1/(g+b+h);return a=b*f,o=h*f,t.copy(i).addScaledVector(Rr,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class vr{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(s,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xs.copy(i.boundingBox)),Xs.applyMatrix4(e.matrixWorld),this.union(Xs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),qs.subVectors(this.max,os),Pr.subVectors(e.a,os),Lr.subVectors(e.b,os),Ir.subVectors(e.c,os),Ni.subVectors(Lr,Pr),Ui.subVectors(Ir,Lr),rr.subVectors(Pr,Ir);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-rr.z,rr.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,rr.z,0,-rr.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-rr.y,rr.x,0];return!uo(t,Pr,Lr,Ir,qs)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,Pr,Lr,Ir,qs))?!1:($s.crossVectors(Ni,Ui),t=[$s.x,$s.y,$s.z],uo(t,Pr,Lr,Ir,qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Si=[new O,new O,new O,new O,new O,new O,new O,new O],ni=new O,Xs=new vr,Pr=new O,Lr=new O,Ir=new O,Ni=new O,Ui=new O,rr=new O,os=new O,qs=new O,$s=new O,sr=new O;function uo(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){sr.fromArray(n,s);const o=r.x*Math.abs(sr.x)+r.y*Math.abs(sr.y)+r.z*Math.abs(sr.z),c=e.dot(sr),l=t.dot(sr),u=i.dot(sr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const tn=new O,Ys=new lt;let Df=0;class qi extends _r{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uf,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?Pl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vf(e,this.array)}}class Zd extends qi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Jd extends qi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class qt extends qi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Nf=new vr,ls=new O,ho=new O;class Fs{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Nf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ls.subVectors(e,this.center);const t=ls.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ls,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ls.copy(e.center).add(ho)),this.expandByPoint(ls.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Uf=0;const Zn=new Ft,fo=new rn,Dr=new O,Hn=new vr,cs=new vr,un=new O;class Qn extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?Jd:Zd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,i){return Zn.makeTranslation(e,t,i),this.applyMatrix4(Zn),this}scale(e,t,i){return Zn.makeScale(e,t,i),this.applyMatrix4(Zn),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Hn.min,cs.min),Hn.expandByPoint(un),un.addVectors(Hn.max,cs.max),Hn.expandByPoint(un)):(Hn.expandByPoint(cs.min),Hn.expandByPoint(cs.max))}Hn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)un.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(un));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)un.fromBufferAttribute(o,l),c&&(Dr.fromBufferAttribute(e,l),un.add(Dr)),r=Math.max(r,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new qi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new O,c[D]=new O;const u=new O,d=new O,h=new O,p=new lt,v=new lt,b=new lt,g=new O,f=new O;function _(D,C,U){l[D]=l[C]=l[U]=1,u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),p.fromBufferAttribute(s,D),v.fromBufferAttribute(s,C),b.fromBufferAttribute(s,U),d.sub(u),h.sub(u),v.sub(p),b.sub(p);const F=1/(v.x*b.y-b.x*v.y);isFinite(F)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(h,-v.y).multiplyScalar(F),f.copy(h).multiplyScalar(v.x).addScaledVector(d,-b.x).multiplyScalar(F),o[D].add(g),o[C].add(g),o[U].add(g),c[D].add(f),c[C].add(f),c[U].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,C=E.length;D<C;++D){const U=E[D],F=U.start,G=U.count;for(let I=F,H=F+G;I<H;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new O,w=new O,T=new O,m=new O;function M(D){T.fromBufferAttribute(r,D),m.copy(T);const C=o[D];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),w.crossVectors(m,C);const F=w.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,F)}for(let D=0,C=i.count;D<C;++D)l[D]&&M(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new O,s=new O,a=new O,o=new O,c=new O,l=new O,u=new O,d=new O;if(e)for(let h=0,p=e.count;h<p;h+=3){const v=e.getX(h+0),b=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let p=0,v=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*u;for(let f=0;f<u;f++)h[v++]=l[p++]}return new qi(h,u,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qn,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],p=e(h,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],d=s[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const po=new O,Ff=new O,Of=new tt;class ki{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=po.subVectors(i,t).cross(Ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(po),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Of.getNormalMatrix(e),r=this.coplanarPoint(po).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Bf=0;class ts extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ms,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ad,this.blendDst=Rd,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ki().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Mi=new O,mo=new O,Ks=new O,Zs=new O;class kf{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){mo.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Zs.copy(this.origin).sub(mo);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ks),o=Zs.dot(this.direction),c=-Zs.dot(Ks),l=Zs.lengthSq(),u=Math.abs(1-a*a);let d,h,p,v;if(u>0)if(d=a*c-o,h=a*o-c,v=s*u,d>=0)if(h>=-v)if(h<=v){const b=1/u;d*=b,h*=b,p=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h<=-v?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l):h<=v?(d=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(mo).addScaledVector(Ks,h),p}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);const i=Mi.dot(this.direction),r=Mi.dot(Mi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,p=e.z-a.z,v=t.x-a.x,b=t.y-a.y,g=t.z-a.z,f=i.x-a.x,_=i.y-a.y,E=i.z-a.z,y=Math.abs(c),w=Math.abs(l),T=Math.abs(u);let m,M,D,C,U,F,G,I,H,$,V,ae;if(y>=w&&y>=T?(D=c,F=d,H=v,ae=f,c>=0?(m=l,M=u,C=h,U=p,G=b,I=g,$=_,V=E):(m=u,M=l,C=p,U=h,G=g,I=b,$=E,V=_)):w>=T?(D=l,F=h,H=b,ae=_,l>=0?(m=u,M=c,C=p,U=d,G=g,I=v,$=E,V=f):(m=c,M=u,C=d,U=p,G=v,I=g,$=f,V=E)):(D=u,F=p,H=g,ae=E,u>=0?(m=c,M=l,C=d,U=h,G=v,I=b,$=f,V=_):(m=l,M=c,C=h,U=d,G=b,I=v,$=_,V=f)),D===0)return null;const X=m/D,j=M/D,ne=1/D,we=C-X*F,qe=U-j*F,Y=G-X*H,le=I-j*H,Pe=$-X*ae,Xe=V-j*ae,me=Pe*le-Xe*Y,Ve=we*Xe-qe*Pe,Ot=Y*qe-le*we;if(r){if(me<0||Ve<0||Ot<0)return null}else if((me<0||Ve<0||Ot<0)&&(me>0||Ve>0||Ot>0))return null;const xe=me+Ve+Ot;if(xe===0)return null;const mt=ne*(me*F+Ve*H+Ot*ae);return(xe>0?mt<0:mt>0)?null:this.at(mt/xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ys extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Cc=new Ft,ar=new kf,Js=new Fs,Pc=new O,Qs=new O,js=new O,ea=new O,go=new O,ta=new O,Lc=new O,na=new O;class ht extends rn{constructor(e=new Qn,t=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ta.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],d=s[c];u!==0&&(go.fromBufferAttribute(d,e),a?ta.addScaledVector(go,u):ta.addScaledVector(go.sub(t),u))}t.add(ta)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Js.copy(i.boundingSphere),Js.applyMatrix4(s),ar.copy(e.ray).recast(e.near),!(Js.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Js,Pc)===null||ar.origin.distanceToSquared(Pc)>(e.far-e.near)**2))&&(Cc.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Cc),!(i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,b=h.length;v<b;v++){const g=h[v],f=a[g.materialIndex],_=Math.max(g.start,p.start),E=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=_,w=E;y<w;y+=3){const T=o.getX(y),m=o.getX(y+1),M=o.getX(y+2);r=ia(this,f,e,i,l,u,d,T,m,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let g=v,f=b;g<f;g+=3){const _=o.getX(g),E=o.getX(g+1),y=o.getX(g+2);r=ia(this,a,e,i,l,u,d,_,E,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,b=h.length;v<b;v++){const g=h[v],f=a[g.materialIndex],_=Math.max(g.start,p.start),E=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=_,w=E;y<w;y+=3){const T=y,m=y+1,M=y+2;r=ia(this,f,e,i,l,u,d,T,m,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let g=v,f=b;g<f;g+=3){const _=g,E=g+1,y=g+2;r=ia(this,a,e,i,l,u,d,_,E,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function zf(n,e,t,i,r,s,a,o){let c;if(e.side===wn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===mr,o),c===null)return null;na.copy(o),na.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(na);return l<t.near||l>t.far?null:{distance:l,point:na.clone(),object:n}}function ia(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Qs),n.getVertexPosition(c,js),n.getVertexPosition(l,ea);const u=zf(n,e,t,i,Qs,js,ea,Lc);if(u){const d=new O;ri.getBarycoord(Lc,Qs,js,ea,d),r&&(u.uv=ri.getInterpolatedAttribute(r,o,c,l,d,new lt)),s&&(u.uv1=ri.getInterpolatedAttribute(s,o,c,l,d,new lt)),a&&(u.normal=ri.getInterpolatedAttribute(a,o,c,l,d,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new O,materialIndex:0};ri.getNormal(Qs,js,ea,h.normal),u.face=h,u.barycoord=d}return u}class Qd extends An{constructor(e=null,t=1,i=1,r,s,a,o,c,l=gn,u=gn,d,h){super(null,a,o,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ic extends qi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Nr=new Ft,Dc=new Ft,ra=[],Nc=new vr,Hf=new Ft,ds=new ht,us=new Fs;class zr extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Hf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nr),Nc.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Nc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nr),us.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(i),e.ray.intersectsSphere(us)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Nr),Dc.multiplyMatrices(i,Nr),ds.matrixWorld=Dc,ds.raycast(e,ra);for(let a=0,o=ra.length;a<o;a++){const c=ra[a];c.instanceId=s,c.object=this,t.push(c)}ra.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qd(new Float32Array(r*this.count),r,this.count,wl,ai));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const or=new Fs,Gf=new lt(.5,.5),sa=new O;class Ps{constructor(e=new ki,t=new ki,i=new ki,r=new ki,s=new ki,a=new ki){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],p=s[7],v=s[8],b=s[9],g=s[10],f=s[11],_=s[12],E=s[13],y=s[14],w=s[15];if(r[0].setComponents(l-a,p-u,f-v,w-_).normalize(),r[1].setComponents(l+a,p+u,f+v,w+_).normalize(),r[2].setComponents(l+o,p+d,f+b,w+E).normalize(),r[3].setComponents(l-o,p-d,f-b,w-E).normalize(),i)r[4].setComponents(c,h,g,y).normalize(),r[5].setComponents(l-c,p-h,f-g,w-y).normalize();else if(r[4].setComponents(l-c,p-h,f-g,w-y).normalize(),t===oi)r[5].setComponents(l+c,p+h,f+g,w+y).normalize();else if(t===Cs)r[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);const t=Gf.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Uc=new Ft;class Dl{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Uc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ps),i[r].setFromProjectionMatrix(Uc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ps),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Dl().copy(this)}}class jd extends An{constructor(e=[],t=Yr,i,r,s,a,o,c,l,u){super(e,t,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class eu extends An{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zr extends An{constructor(e,t,i=pi,r,s,a,o=gn,c=gn,l,u=Ki,d=1){if(u!==Ki&&u!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ll(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tu extends Zr{constructor(e,t=pi,i=Yr,r,s,a=gn,o=gn,c,l=Ki){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nu extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $n extends Qn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,p=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(d,2));function v(b,g,f,_,E,y,w,T,m,M,D){const C=y/m,U=w/M,F=y/2,G=w/2,I=T/2,H=m+1,$=M+1;let V=0,ae=0;const X=new O;for(let j=0;j<$;j++){const ne=j*U-G;for(let we=0;we<H;we++){const qe=we*C-F;X[b]=qe*_,X[g]=ne*E,X[f]=I,l.push(X.x,X.y,X.z),X[b]=0,X[g]=0,X[f]=T>0?1:-1,u.push(X.x,X.y,X.z),d.push(we/m),d.push(1-j/M),V+=1}}for(let j=0;j<M;j++)for(let ne=0;ne<m;ne++){const we=h+ne+H*j,qe=h+ne+H*(j+1),Y=h+(ne+1)+H*(j+1),le=h+(ne+1)+H*j;c.push(we,qe,le),c.push(qe,Y,le),ae+=6}o.addGroup(p,ae,D),p+=ae,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wa extends Qn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],c=[],l=new O,u=new lt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=i+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Nl extends Qn{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],p=[];let v=0;const b=[],g=i/2;let f=0;_(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(p,2));function _(){const y=new O,w=new O;let T=0;const m=(t-e)/i;for(let M=0;M<=s;M++){const D=[],C=M/s,U=C*(t-e)+e;for(let F=0;F<=r;F++){const G=F/r,I=G*c+o,H=Math.sin(I),$=Math.cos(I);w.x=U*H,w.y=-C*i+g,w.z=U*$,d.push(w.x,w.y,w.z),y.set(H,m,$).normalize(),h.push(y.x,y.y,y.z),p.push(G,1-C),D.push(v++)}b.push(D)}for(let M=0;M<r;M++)for(let D=0;D<s;D++){const C=b[D][M],U=b[D+1][M],F=b[D+1][M+1],G=b[D][M+1];(e>0||D!==0)&&(u.push(C,U,G),T+=3),(t>0||D!==s-1)&&(u.push(U,F,G),T+=3)}l.addGroup(f,T,0),f+=T}function E(y){const w=v,T=new lt,m=new O;let M=0;const D=y===!0?e:t,C=y===!0?1:-1;for(let F=1;F<=r;F++)d.push(0,g*C,0),h.push(0,C,0),p.push(.5,.5),v++;const U=v;for(let F=0;F<=r;F++){const I=F/r*c+o,H=Math.cos(I),$=Math.sin(I);m.x=D*$,m.y=g*C,m.z=D*H,d.push(m.x,m.y,m.z),h.push(0,C,0),T.x=H*.5+.5,T.y=$*.5*C+.5,p.push(T.x,T.y),v++}for(let F=0;F<r;F++){const G=w+F,I=U+F;y===!0?u.push(I,I+1,G):u.push(I+1,I,G),M+=3}l.addGroup(f,M,y===!0?1:2),f+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ul extends Qn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),l(i),u(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const E=new O,y=new O,w=new O;for(let T=0;T<t.length;T+=3)p(t[T+0],E),p(t[T+1],y),p(t[T+2],w),c(E,y,w,_)}function c(_,E,y,w){const T=w+1,m=[];for(let M=0;M<=T;M++){m[M]=[];const D=_.clone().lerp(y,M/T),C=E.clone().lerp(y,M/T),U=T-M;for(let F=0;F<=U;F++)F===0&&M===T?m[M][F]=D:m[M][F]=D.clone().lerp(C,F/U)}for(let M=0;M<T;M++)for(let D=0;D<2*(T-M)-1;D++){const C=Math.floor(D/2);D%2===0?(h(m[M][C+1]),h(m[M+1][C]),h(m[M][C])):(h(m[M][C+1]),h(m[M+1][C+1]),h(m[M+1][C]))}}function l(_){const E=new O;for(let y=0;y<s.length;y+=3)E.x=s[y+0],E.y=s[y+1],E.z=s[y+2],E.normalize().multiplyScalar(_),s[y+0]=E.x,s[y+1]=E.y,s[y+2]=E.z}function u(){const _=new O;for(let E=0;E<s.length;E+=3){_.x=s[E+0],_.y=s[E+1],_.z=s[E+2];const y=g(_)/2/Math.PI+.5,w=f(_)/Math.PI+.5;a.push(y,1-w)}v(),d()}function d(){for(let _=0;_<a.length;_+=6){const E=a[_+0],y=a[_+2],w=a[_+4],T=Math.max(E,y,w),m=Math.min(E,y,w);T>.9&&m<.1&&(E<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function h(_){s.push(_.x,_.y,_.z)}function p(_,E){const y=_*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function v(){const _=new O,E=new O,y=new O,w=new O,T=new lt,m=new lt,M=new lt;for(let D=0,C=0;D<s.length;D+=9,C+=6){_.set(s[D+0],s[D+1],s[D+2]),E.set(s[D+3],s[D+4],s[D+5]),y.set(s[D+6],s[D+7],s[D+8]),T.set(a[C+0],a[C+1]),m.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),w.copy(_).add(E).add(y).divideScalar(3);const U=g(w);b(T,C+0,_,U),b(m,C+2,E,U),b(M,C+4,y,U)}}function b(_,E,y,w){w<0&&_.x===1&&(a[E]=_.x-1),y.x===0&&y.z===0&&(a[E]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.vertices,e.indices,e.radius,e.detail)}}class Aa extends Ul{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Aa(e.radius,e.detail)}}class En extends Qn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,d=e/o,h=t/c,p=[],v=[],b=[],g=[];for(let f=0;f<u;f++){const _=f*h-a;for(let E=0;E<l;E++){const y=E*d-s;v.push(y,-_,0),b.push(0,0,1),g.push(E/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){const E=_+l*f,y=_+l*(f+1),w=_+1+l*(f+1),T=_+1+l*f;p.push(E,y,T),p.push(y,w,T)}this.setIndex(p),this.setAttribute("position",new qt(v,3)),this.setAttribute("normal",new qt(b,3)),this.setAttribute("uv",new qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pa extends Qn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new O,h=new O,p=[],v=[],b=[],g=[];for(let f=0;f<=i;f++){const _=[],E=f/i,y=a+E*o,w=e*Math.cos(y),T=Math.sqrt(e*e-w*w);let m=0;f===0&&a===0?m=.5/t:f===i&&c===Math.PI&&(m=-.5/t);for(let M=0;M<=t;M++){const D=M/t,C=r+D*s;d.x=-T*Math.cos(C),d.y=w,d.z=T*Math.sin(C),v.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),g.push(D+m,1-E),_.push(l++)}u.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){const E=u[f][_+1],y=u[f][_],w=u[f+1][_],T=u[f+1][_+1];(f!==0||a>0)&&p.push(E,y,T),(f!==i-1||c<Math.PI)&&p.push(y,w,T)}this.setIndex(p),this.setAttribute("position",new qt(v,3)),this.setAttribute("normal",new qt(b,3)),this.setAttribute("uv",new qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fl extends Qn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const c=[],l=[],u=[],d=[],h=new O,p=new O,v=new O;for(let b=0;b<=i;b++){const g=a+b/i*o;for(let f=0;f<=r;f++){const _=f/r*s;p.x=(e+t*Math.cos(g))*Math.cos(_),p.y=(e+t*Math.cos(g))*Math.sin(_),p.z=t*Math.sin(g),l.push(p.x,p.y,p.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),v.subVectors(p,h).normalize(),u.push(v.x,v.y,v.z),d.push(f/r),d.push(b/i)}}for(let b=1;b<=i;b++)for(let g=1;g<=r;g++){const f=(r+1)*b+g-1,_=(r+1)*(b-1)+g-1,E=(r+1)*(b-1)+g,y=(r+1)*b+g;c.push(f,_,y),c.push(_,E,y)}this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Jr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Fc(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Fc(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Pn(n){const e={};for(let t=0;t<n.length;t++){const i=Jr(n[t]);for(const r in i)e[r]=i[r]}return e}function Fc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function iu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const Wf={clone:Jr,merge:Pn};var Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=Vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ft().setHex(r.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class $f extends Zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class St extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yf extends ts{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kf extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zf extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class La extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Jf extends La{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const _o=new Ft,Oc=new O,Bc=new O;class Ol{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oc),Bc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(_o,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Cs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(_o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const aa=new O,oa=new xr,li=new O;class ru extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(aa,oa,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(aa,oa,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new O,kc=new lt,zc=new lt;class Wn extends ru{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,kc,zc),t.subVectors(zc,kc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ya*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Qf extends Ol{constructor(){super(new Wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Ta*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class jf extends La{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Qf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class ep extends Ol{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}}class dr extends La{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class su extends ru{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class tp extends Ol{constructor(){super(new su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class np extends La{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new tp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ur=-90,Fr=1;class ul extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Wn(Ur,Fr,e,t);r.layers=this.layers,this.add(r);const s=new Wn(Ur,Fr,e,t);s.layers=this.layers,this.add(s);const a=new Wn(Ur,Fr,e,t);a.layers=this.layers,this.add(a);const o=new Wn(Ur,Fr,e,t);o.layers=this.layers,this.add(o);const c=new Wn(Ur,Fr,e,t);c.layers=this.layers,this.add(c);const l=new Wn(Ur,Fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class ip extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Hc(n,e,t,i){const r=rp(i);switch(t){case zd:return n*e;case wl:return n*e/r.components*r.byteLength;case Al:return n*e/r.components*r.byteLength;case gr:return n*e*2/r.components*r.byteLength;case Rl:return n*e*2/r.components*r.byteLength;case Hd:return n*e*3/r.components*r.byteLength;case hi:return n*e*4/r.components*r.byteLength;case Cl:return n*e*4/r.components*r.byteLength;case ha:case fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fo:case Bo:return Math.max(n,16)*Math.max(e,8)/4;case Uo:case Oo:return Math.max(n,8)*Math.max(e,8)/2;case ko:case zo:case Go:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ho:case va:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sl:case al:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ll:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sa:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rp(n){switch(n){case qn:case Fd:return{byteLength:1,components:1};case Rs:case Od:case mi:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case pi:case bl:case ai:return{byteLength:4,components:1};case Bd:case kd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sl}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sl);function au(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function sp(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,v)=>p.start-v.start);let h=0;for(let p=1;p<d.length;p++){const v=d[h],b=d[p];b.start<=v.start+v.count+1?v.count=Math.max(v.count,b.start+b.count-v.start):(++h,d[h]=b)}d.length=h+1;for(let p=0,v=d.length;p<v;p++){const b=d[p];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Sp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Jp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,im=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,am=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,e0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,r0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,h0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,f0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,p0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,v0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,S0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,E0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,w0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,A0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,P0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,N0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,B0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:ap,alphahash_pars_fragment:op,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:dp,alphatest_pars_fragment:up,aomap_fragment:hp,aomap_pars_fragment:fp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:_p,bsdfs:xp,iridescence_fragment:vp,bumpmap_pars_fragment:Sp,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Ep,color_fragment:Tp,color_pars_fragment:wp,color_pars_vertex:Ap,color_vertex:Rp,common:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Ip,emissivemap_fragment:Dp,emissivemap_pars_fragment:Np,colorspace_fragment:Up,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:kp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Jp,envmap_vertex:Hp,fog_vertex:Gp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:$p,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:Kp,lights_pars_begin:Zp,lights_toon_fragment:Qp,lights_toon_pars_fragment:jp,lights_phong_fragment:em,lights_phong_pars_fragment:tm,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:rm,lights_fragment_maps:sm,lights_fragment_end:am,lightprobes_pars_fragment:om,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:um,map_fragment:hm,map_pars_fragment:fm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:_m,morphinstance_vertex:xm,morphcolor_vertex:vm,morphnormal_vertex:Sm,morphtarget_pars_vertex:Mm,morphtarget_vertex:ym,normal_fragment_begin:bm,normal_fragment_maps:Em,normal_pars_fragment:Tm,normal_pars_vertex:wm,normal_vertex:Am,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Im,opaque_fragment:Dm,packing:Nm,premultiplied_alpha_fragment:Um,project_vertex:Fm,dithering_fragment:Om,dithering_pars_fragment:Bm,roughnessmap_fragment:km,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Vm,shadowmask_pars_fragment:Wm,skinbase_vertex:Xm,skinning_pars_vertex:qm,skinning_vertex:$m,skinnormal_vertex:Ym,specularmap_fragment:Km,specularmap_pars_fragment:Zm,tonemapping_fragment:Jm,tonemapping_pars_fragment:Qm,transmission_fragment:jm,transmission_pars_fragment:e0,uv_pars_fragment:t0,uv_pars_vertex:n0,uv_vertex:i0,worldpos_vertex:r0,background_vert:s0,background_frag:a0,backgroundCube_vert:o0,backgroundCube_frag:l0,cube_vert:c0,cube_frag:d0,depth_vert:u0,depth_frag:h0,distance_vert:f0,distance_frag:p0,equirect_vert:m0,equirect_frag:g0,linedashed_vert:_0,linedashed_frag:x0,meshbasic_vert:v0,meshbasic_frag:S0,meshlambert_vert:M0,meshlambert_frag:y0,meshmatcap_vert:b0,meshmatcap_frag:E0,meshnormal_vert:T0,meshnormal_frag:w0,meshphong_vert:A0,meshphong_frag:R0,meshphysical_vert:C0,meshphysical_frag:P0,meshtoon_vert:L0,meshtoon_frag:I0,points_vert:D0,points_frag:N0,shadow_vert:U0,shadow_frag:F0,sprite_vert:O0,sprite_frag:B0},ye={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},di={basic:{uniforms:Pn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Pn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Pn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Pn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Pn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ft(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Pn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Pn([ye.points,ye.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Pn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Pn([ye.common,ye.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Pn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Pn([ye.sprite,ye.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Pn([ye.common,ye.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Pn([ye.lights,ye.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};di.physical={uniforms:Pn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const la={r:0,b:0,g:0},k0=new Ft,ou=new tt;ou.set(-1,0,0,0,1,0,0,0,1);function z0(n,e,t,i,r,s){const a=new ft(0);let o=r===!0?0:1,c,l,u=null,d=0,h=null;function p(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){const y=_.backgroundBlurriness>0;E=e.get(E,y)}return E}function v(_){let E=!1;const y=p(_);y===null?g(a,o):y&&y.isColor&&(g(y,1),E=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(_,E){const y=p(E);y&&y.isCubeTexture?(l===void 0&&(l=new ht(new $n(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:Jr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ou),l.material.toneMapped=bt.getTransfer(y.colorSpace)!==Ut,(u!==y||d!==y.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ht(new En(2,2),new Zi({name:"BackgroundMaterial",uniforms:Jr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=bt.getTransfer(y.colorSpace)!==Ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,E){_.getRGB(la,iu(n)),t.buffers.color.setClear(la.r,la.g,la.b,E,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,E=1){a.set(_),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:v,addToRenderList:b,dispose:f}}function H0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(U,F,G,I,H){let $=!1;const V=d(U,I,G,F);s!==V&&(s=V,l(s.object)),$=p(U,I,G,H),$&&v(U,I,G,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(U,F,G,I),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,F,G,I){const H=I.wireframe===!0;let $=i[F.id];$===void 0&&($={},i[F.id]=$);const V=U.isInstancedMesh===!0?U.id:0;let ae=$[V];ae===void 0&&(ae={},$[V]=ae);let X=ae[G.id];X===void 0&&(X={},ae[G.id]=X);let j=X[H];return j===void 0&&(j=h(c()),X[H]=j),j}function h(U){const F=[],G=[],I=[];for(let H=0;H<t;H++)F[H]=0,G[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:I,object:U,attributes:{},index:null}}function p(U,F,G,I){const H=s.attributes,$=F.attributes;let V=0;const ae=G.getAttributes();for(const X in ae)if(ae[X].location>=0){const ne=H[X];let we=$[X];if(we===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(we=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(we=U.instanceColor)),ne===void 0||ne.attribute!==we||we&&ne.data!==we.data)return!0;V++}return s.attributesNum!==V||s.index!==I}function v(U,F,G,I){const H={},$=F.attributes;let V=0;const ae=G.getAttributes();for(const X in ae)if(ae[X].location>=0){let ne=$[X];ne===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor));const we={};we.attribute=ne,ne&&ne.data&&(we.data=ne.data),H[X]=we,V++}s.attributes=H,s.attributesNum=V,s.index=I}function b(){const U=s.newAttributes;for(let F=0,G=U.length;F<G;F++)U[F]=0}function g(U){f(U,0)}function f(U,F){const G=s.newAttributes,I=s.enabledAttributes,H=s.attributeDivisors;G[U]=1,I[U]===0&&(n.enableVertexAttribArray(U),I[U]=1),H[U]!==F&&(n.vertexAttribDivisor(U,F),H[U]=F)}function _(){const U=s.newAttributes,F=s.enabledAttributes;for(let G=0,I=F.length;G<I;G++)F[G]!==U[G]&&(n.disableVertexAttribArray(G),F[G]=0)}function E(U,F,G,I,H,$,V){V===!0?n.vertexAttribIPointer(U,F,G,H,$):n.vertexAttribPointer(U,F,G,I,H,$)}function y(U,F,G,I){b();const H=I.attributes,$=G.getAttributes(),V=F.defaultAttributeValues;for(const ae in $){const X=$[ae];if(X.location>=0){let j=H[ae];if(j===void 0&&(ae==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),ae==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){const ne=j.normalized,we=j.itemSize,qe=e.get(j);if(qe===void 0)continue;const Y=qe.buffer,le=qe.type,Pe=qe.bytesPerElement,Xe=le===n.INT||le===n.UNSIGNED_INT||j.gpuType===bl;if(j.isInterleavedBufferAttribute){const me=j.data,Ve=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Ot=j.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let xe=0;xe<X.locationSize;xe++)f(X.location+xe,me.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let xe=0;xe<X.locationSize;xe++)g(X.location+xe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let xe=0;xe<X.locationSize;xe++)E(X.location+xe,we/X.locationSize,le,ne,Ve*Pe,(Ot+we/X.locationSize*xe)*Pe,Xe)}else{if(j.isInstancedBufferAttribute){for(let me=0;me<X.locationSize;me++)f(X.location+me,j.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<X.locationSize;me++)g(X.location+me);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let me=0;me<X.locationSize;me++)E(X.location+me,we/X.locationSize,le,ne,we*Pe,we/X.locationSize*me*Pe,Xe)}}else if(V!==void 0){const ne=V[ae];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(X.location,ne);break;case 3:n.vertexAttrib3fv(X.location,ne);break;case 4:n.vertexAttrib4fv(X.location,ne);break;default:n.vertexAttrib1fv(X.location,ne)}}}}_()}function w(){D();for(const U in i){const F=i[U];for(const G in F){const I=F[G];for(const H in I){const $=I[H];for(const V in $)u($[V].object),delete $[V];delete I[H]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;const F=i[U.id];for(const G in F){const I=F[G];for(const H in I){const $=I[H];for(const V in $)u($[V].object),delete $[V];delete I[H]}}delete i[U.id]}function m(U){for(const F in i){const G=i[F];for(const I in G){const H=G[I];if(H[U.id]===void 0)continue;const $=H[U.id];for(const V in $)u($[V].object),delete $[V];delete H[U.id]}}}function M(U){for(const F in i){const G=i[F],I=U.isInstancedMesh===!0?U.id:0,H=G[I];if(H!==void 0){for(const $ in H){const V=H[$];for(const ae in V)u(V[ae].object),delete V[ae];delete H[$]}delete G[I],Object.keys(G).length===0&&delete i[F]}}}function D(){C(),a=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:g,disableUnusedAttributes:_}}function G0(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function V0(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(m){return!(m!==hi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const M=m===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==qn&&m!==ai&&!M&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(et("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:T}}function W0(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ki,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const v=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,f=n.get(d);if(!r||v===null||v.length===0||s&&!g)s?u(null):l();else{const _=s?0:i,E=_*4;let y=f.clippingState||null;c.value=y,y=u(v,h,E,p);for(let w=0;w!==E;++w)y[w]=t[w];f.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,v){const b=d!==null?d.length:0;let g=null;if(b!==0){if(g=c.value,v!==!0||g===null){const f=p+b*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let E=0,y=p;E!==b;++E,y+=4)a.copy(d[E]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}class Bl extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new jd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new $n(5,5,5),s=new Zi({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:qr});s.uniforms.tEquirect.value=t;const a=new ht(r,s),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Bn),new ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Gc=256,X0=3,q0=20,lu=256,cu=16,$0=3,Y0=new O,K0=new ft;class Ls{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ul(1,10,null),this._boxMesh=new ht(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Y0}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,h=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(K0));const g=new ul(i,r,u);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=p,c.autoClearStencil=v,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gc,_f(e))}_fromTexture(e,t){e.mapping===Yr||e.mapping===ws?this._setSize(e.image.length===0?Gc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Vc(e,!1,!1),i=Math.log2(e)-X0;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yr||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Z0(),this._integrationMaterial=J0());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/cu);for(let a=0;a<=i;a++){const o=Ls.lodToRoughness(a,i);if(a>i-$0)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(lu*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Q0());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Vc(n,e,t){return new Bl(n,{minFilter:Gi,generateMipmaps:e,type:mi,colorSpace:ya,depthBuffer:t})}function Os(n,e,t){return new Zi({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:wn,blending:qr,depthTest:!1,depthWrite:!1})}function Z0(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function J0(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Q0(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Wc(){return Os("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Xc(){return Os("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j0(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?a(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===Wa||p===Xa)if(e.has(h)){const v=e.get(h).texture;return o(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const b=new Bl(v.height);return b.fromEquirectangularTexture(n,h),e.set(h,b),h.addEventListener("dispose",l),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,v=p===Wa||p===Xa,b=p===Yr||p===ws;if(v||b){let g=t.get(h);const f=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Ls(n)),g=v?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const _=h.image;return v&&_&&_.height>0||b&&_&&c(_)?(i===null&&(i=new Ls(n)),g=v?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,p){return p===Wa?h.mapping=Yr:p===Xa&&(h.mapping=ws),h}function c(h){let p=0;const v=6;for(let b=0;b<v;b++)h[b]!==void 0&&p++;return p===v}function l(h){const p=h.target;p.removeEventListener("dispose",l);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function eg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ga("WebGLRenderer: "+i+" extension not supported."),r}}}function tg(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(const g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);const b=s.get(v);b&&(e.remove(b),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,b){return r[b.id]!==void 0||(b.addEventListener("dispose",o),r[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(v){const b=v.attributes;for(const g in b)e.update(b[g],n.ARRAY_BUFFER)}function d(v){const b=v.index,g=v.attributes.position;let f=0;if(g===void 0)return;const _=b!==null?b.array.length:g.array.length/3-1,E=g.count>=65535?Jd:Zd,y=new E(Math.ceil(_/3)*6,1),w=y.array;if(b!==null){const m=b.array;f=b.version;for(let M=0,D=0;M<_;M+=3){const C=m[M+0],U=m[M+1],F=m[M+2];w[D++]=C,w[D++]=U,w[D++]=U,w[D++]=F,w[D++]=F,w[D++]=C}}else{f=g.version;for(let m=0,M=0;m<_;m+=3){const D=m+0,C=m+1,U=m+2;w[M++]=D,w[M++]=C,w[M++]=C,w[M++]=U,w[M++]=U,w[M++]=D}}y.version=f;const T=s.get(v);T&&e.remove(T),s.set(v,y)}function h(v){const b=s.get(v);if(b){const g=v.index;g!==null&&b.version<g.version&&d(v)}else d(v);return s.get(v)}function p(){for(const v in r){const b=r[v].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function ng(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,h){n.drawElements(i,h,s,d*a),t.update(h,i,1)}function l(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,d*a,p),t.update(h,i,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,p);let b=0;for(let g=0;g<p;g++)b+=h[g];t.update(b,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function ig(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function rg(n,e,t){const i=new WeakMap,r=new Kt;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let D=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let E=0;p===!0&&(E=1),v===!0&&(E=2),b===!0&&(E=3);let y=o.attributes.position.count*E,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*w*4*d),m=new qd(T,y,w,d);m.type=ai,m.needsUpdate=!0;const M=E*4;for(let C=0;C<d;C++){const U=g[C],F=f[C],G=_[C],I=y*w*4*C;for(let H=0;H<U.count;H++){const $=H*M;p===!0&&(r.fromBufferAttribute(U,H),T[I+$+0]=r.x,T[I+$+1]=r.y,T[I+$+2]=r.z,T[I+$+3]=0),v===!0&&(r.fromBufferAttribute(F,H),T[I+$+4]=r.x,T[I+$+5]=r.y,T[I+$+6]=r.z,T[I+$+7]=0),b===!0&&(r.fromBufferAttribute(G,H),T[I+$+8]=r.x,T[I+$+9]=r.y,T[I+$+10]=r.z,T[I+$+11]=G.itemSize===4?r.w:1)}}h={count:d,texture:m,size:new lt(y,w)},i.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function sg(n,e,t,i,r){let s=new WeakMap;function a(l){const u=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function o(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const ag={[Cd]:"LINEAR_TONE_MAPPING",[Pd]:"REINHARD_TONE_MAPPING",[Ld]:"CINEON_TONE_MAPPING",[yl]:"ACES_FILMIC_TONE_MAPPING",[Dd]:"AGX_TONE_MAPPING",[Nd]:"NEUTRAL_TONE_MAPPING",[Id]:"CUSTOM_TONE_MAPPING"};function og(n,e,t,i,r,s){const a=new fi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new Qn;u.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new qt([0,2,0,0,2,0],2));const d=new $f({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ht(u,d),p=new su(-1,1,1,-1,0,1);let v=null,b=null,g=!1,f,_=null,E=[],y=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),c!==null&&c.setSize(w,T);for(let m=0;m<E.length;m++){const M=E[m];M.setSize&&M.setSize(w,T)}},this.setEffects=function(w){E=w,y=E.length>0&&E[0].isRenderPass===!0;const T=a.width,m=a.height;E.length>0&&o===null&&(o=new fi(T,m,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new fi(T,m,{type:mi,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&E.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Zr(T,m),s===!0&&(l.format=Vi,l.type=Kr)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<E.length;D++){const C=E[D];C.setSize&&C.setSize(T,m),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(w,T){if(g||w.toneMapping===Ti&&E.length===0)return!1;if(_=T,T!==null){const m=T.width,M=T.height;(a.width!==m||a.height!==M)&&this.setSize(m,M)}return y===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=Ti,!0},this.hasRenderPass=function(){return y},this.end=function(w,T){w.toneMapping=f,g=!0;let m=a,M=o;for(let D=0;D<E.length;D++){const C=E[D];C.enabled!==!1&&(C.render(w,M,m,T),C.needsSwap!==!1&&(m=M,M=M===o?c:o))}if(v!==w.outputColorSpace||b!==w.toneMapping){v=w.outputColorSpace,b=w.toneMapping,d.defines={},bt.getTransfer(v)===Ut&&(d.defines.SRGB_TRANSFER="");const D=ag[b];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=m.texture,w.setRenderTarget(_),w.render(h,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const du=new An,uu=new Zr(1,1),hu=new tu(1),fu=new qd,pu=new Tf,mu=new jd,qc=[],$c=[],Yc=new Float32Array(16),Kc=new Float32Array(9),Zc=new Float32Array(4);function ns(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=qc[r];if(s===void 0&&(s=new Float32Array(r),qc[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ia(n,e){let t=$c[e];t===void 0&&(t=new Int32Array(e),$c[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function hg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;Zc.set(i),n.uniformMatrix2fv(this.addr,!1,Zc),ln(t,i)}}function fg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;Kc.set(i),n.uniformMatrix3fv(this.addr,!1,Kc),ln(t,i)}}function pg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;Yc.set(i),n.uniformMatrix4fv(this.addr,!1,Yc),ln(t,i)}}function mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function _g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function vg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function Mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function Da(n){return n.version===0&&(n.compareFunction=Wd,n.needsUpdate=!0),n}function bg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Da(uu):s=du,t.setTexture2D(e||s,r)}function Eg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||pu,r)}function Tg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Da(hu):s=mu,t.setTextureCube(e||s,r)}function wg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||fu,r)}function Ag(n){switch(n){case 5126:return lg;case 35664:return cg;case 35665:return dg;case 35666:return ug;case 35674:return hg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return xg;case 5125:return vg;case 36294:return Sg;case 36295:return Mg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return wg}}function Rg(n,e){n.uniform1fv(this.addr,e)}function Cg(n,e){const t=ns(e,this.size,2);n.uniform2fv(this.addr,t)}function Pg(n,e){const t=ns(e,this.size,3);n.uniform3fv(this.addr,t)}function Lg(n,e){const t=ns(e,this.size,4);n.uniform4fv(this.addr,t)}function Ig(n,e){const t=ns(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Dg(n,e){const t=ns(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ng(n,e){const t=ns(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ug(n,e){n.uniform1iv(this.addr,e)}function Fg(n,e){n.uniform2iv(this.addr,e)}function Og(n,e){n.uniform3iv(this.addr,e)}function Bg(n,e){n.uniform4iv(this.addr,e)}function kg(n,e){n.uniform1uiv(this.addr,e)}function zg(n,e){n.uniform2uiv(this.addr,e)}function Hg(n,e){n.uniform3uiv(this.addr,e)}function Gg(n,e){n.uniform4uiv(this.addr,e)}function Vg(n,e,t){const i=this.cache,r=e.length,s=Ia(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Da(uu):a=du;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Wg(n,e,t){const i=this.cache,r=e.length,s=Ia(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||pu,s[a])}function Xg(n,e,t){const i=this.cache,r=e.length,s=Ia(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Da(hu):a=mu;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function qg(n,e,t){const i=this.cache,r=e.length,s=Ia(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||fu,s[a])}function $g(n){switch(n){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Lg;case 35674:return Ig;case 35675:return Dg;case 35676:return Ng;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return kg;case 36294:return zg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class Yg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}}class Kg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}}class Zg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const xo=/(\w+)(\])?(\[|\.)?/g;function Jc(n,e){n.seq.push(e),n.map[e.id]=e}function Jg(n,e,t){const i=n.name,r=i.length;for(xo.lastIndex=0;;){const s=xo.exec(i),a=xo.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Jc(t,l===void 0?new Yg(o,n,e):new Kg(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Zg(o),Jc(t,d)),t=d}}}class _a{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Jg(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Qc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Qg=37297;let jg=0;function e_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const jc=new tt;function t_(n){bt._getMatrix(jc,bt.workingColorSpace,n);const e=`mat3( ${jc.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case ba:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ed(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+e_(n.getShaderSource(e),o)}else return s}function n_(n,e){const t=t_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const i_={[Cd]:"Linear",[Pd]:"Reinhard",[Ld]:"Cineon",[yl]:"ACESFilmic",[Dd]:"AgX",[Nd]:"Neutral",[Id]:"Custom"};function r_(n,e){const t=i_[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ca=new O;function s_(){bt.getLuminanceCoefficients(ca);const n=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function o_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function l_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xs(n){return n!==""}function td(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(n){return n.replace(c_,d_)}function d_(n,e){const t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hl(t)}const u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(n){return n.replace(u_,h_)}function h_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const f_={[Ss]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function p_(n){return f_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const m_={[ws]:"ENVMAP_MODE_REFRACTION"};function g_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const __={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function x_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":__[n.combine]||"ENVMAP_BLENDING_NONE"}function v_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=p_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=g_(t),d=x_(t),h=a_(t),p=o_(s),v=r.createProgram();let b,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xs).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xs).join(`
`),g.length>0&&(g+=`
`)):(b=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),g=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ti?r_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,n_("linearToOutputTexel",t.outputColorSpace),s_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),a=hl(a),a=td(a,t),a=nd(a,t),o=hl(o),o=td(o,t),o=nd(o,t),a=id(a),o=id(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=f+b+a,E=f+g+o,y=Qc(r,r.VERTEX_SHADER,_),w=Qc(r,r.FRAGMENT_SHADER,E);r.attachShader(v,y),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(C){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(y)||"",G=r.getShaderInfoLog(w)||"",I=U.trim(),H=F.trim(),$=G.trim();let V=!0,ae=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,y,w);else{const X=ed(r,y,"vertex"),j=ed(r,w,"fragment");Nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+X+`
`+j)}else I!==""?et("WebGLProgram: Program Info Log:",I):(H===""||$==="")&&(ae=!1);ae&&(C.diagnostics={runnable:V,programLog:I,vertexShader:{log:H,prefix:b},fragmentShader:{log:$,prefix:g}})}r.deleteShader(y),r.deleteShader(w),m=new _a(r,v),M=l_(r,v)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(v,Qg)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=w,this}let S_=0;class M_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new y_(e),t.set(e,i)),i}}class y_{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}}function b_(n){return n===gr||n===va||n===Sa}function E_(n,e,t,i,r,s){const a=new $d,o=new M_,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return c.add(m),m===0?"uv":`uv${m}`}function v(m,M,D,C,U,F){const G=C.fog,I=U.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,V=e.get(m.envMap||H,$),ae=h[m.type];let X=i.precision;m.precision!==null&&(X=i.getMaxPrecision(m.precision),X!==m.precision&&et("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));const j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ne=j!==void 0?j.length:0;let we=0;I.morphAttributes.position!==void 0&&(we=1),I.morphAttributes.normal!==void 0&&(we=2),I.morphAttributes.color!==void 0&&(we=3);let qe,Y,le,Pe;if(ae){const ve=di[ae];qe=ve.vertexShader,Y=ve.fragmentShader}else{qe=m.vertexShader,Y=m.fragmentShader;const ve=o.getVertexShaderStage(m),Lt=o.getFragmentShaderStage(m);o.update(m,ve,Lt),le=ve.id,Pe=Lt.id}const Xe=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ve=U.isInstancedMesh===!0,Ot=U.isBatchedMesh===!0,xe=!!m.map,mt=!!m.matcap,ct=!!V,Ze=ct&&V.isPMREMTexture===!0,At=!!m.aoMap,ut=!!m.lightMap,zt=!!m.bumpMap&&m.wireframe===!1,Tt=!!m.normalMap,_n=!!m.displacementMap,$t=!!m.emissiveMap,Rn=!!m.metalnessMap,cn=!!m.roughnessMap,J=m.anisotropy>0,P=m.clearcoat>0,$e=m.diffuseRoughness>0,Ae=m.dispersion>0,je=m.retroreflectivity>0,se=m.iridescence>0,dt=m.sheen>0,Te=m.transmission>0,ze=J&&!!m.anisotropyMap,A=P&&!!m.clearcoatMap,x=P&&!!m.clearcoatNormalMap,B=P&&!!m.clearcoatRoughnessMap,oe=$e&&!!m.diffuseRoughnessMap,ee=se&&!!m.iridescenceMap,ue=se&&!!m.iridescenceThicknessMap,ie=dt&&!!m.sheenColorMap,Z=dt&&!!m.sheenRoughnessMap,q=!!m.specularMap,he=!!m.specularColorMap,L=!!m.specularIntensityMap,Q=Te&&!!m.transmissionMap,K=Te&&!!m.thicknessMap,fe=!!m.gradientMap,de=!!m.alphaMap,ge=m.alphaTest>0,Le=!!m.alphaHash,it=!!m.extensions;let ce=Ti;m.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ce=n.toneMapping);const We=Ze?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Je={shaderID:ae,shaderType:m.type,shaderName:m.name,vertexShader:qe,fragmentShader:Y,defines:m.defines,customVertexShaderID:le,customFragmentShaderID:Pe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Ot,batchingColor:Ot&&U._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&U.instanceColor!==null,instancingMorph:Ve&&U.morphTexture!==null,outputColorSpace:Xe===null?n.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:xe,matcap:mt,envMap:ct,envMapMode:ct&&V.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?We.length-1:null,envMapSize:Ze?We[0].width:null,aoMap:At,lightMap:ut,bumpMap:zt,normalMap:Tt,displacementMap:_n,emissiveMap:$t,normalMapObjectSpace:Tt&&m.normalMapType===rf,normalMapTangentSpace:Tt&&m.normalMapType===Ma,packedNormalMap:Tt&&m.normalMapType===Ma&&b_(m.normalMap.format),metalnessMap:Rn,roughnessMap:cn,anisotropy:J,anisotropyMap:ze,clearcoat:P,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:$e,diffuseRoughnessMap:oe,dispersion:Ae,retroreflection:je,iridescence:se,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:dt,sheenColorMap:ie,sheenRoughnessMap:Z,specularMap:q,specularColorMap:he,specularIntensityMap:L,transmission:Te,transmissionMap:Q,thicknessMap:K,gradientMap:fe,opaque:m.transparent===!1&&m.blending===Ms&&m.alphaToCoverage===!1,alphaMap:de,alphaTest:ge,alphaHash:Le,combine:m.combine,mapUv:xe&&p(m.map.channel),aoMapUv:At&&p(m.aoMap.channel),lightMapUv:ut&&p(m.lightMap.channel),bumpMapUv:zt&&p(m.bumpMap.channel),normalMapUv:Tt&&p(m.normalMap.channel),displacementMapUv:_n&&p(m.displacementMap.channel),emissiveMapUv:$t&&p(m.emissiveMap.channel),metalnessMapUv:Rn&&p(m.metalnessMap.channel),roughnessMapUv:cn&&p(m.roughnessMap.channel),anisotropyMapUv:ze&&p(m.anisotropyMap.channel),clearcoatMapUv:A&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(m.sheenRoughnessMap.channel),specularMapUv:q&&p(m.specularMap.channel),specularColorMapUv:he&&p(m.specularColorMap.channel),specularIntensityMapUv:L&&p(m.specularIntensityMap.channel),transmissionMapUv:Q&&p(m.transmissionMap.channel),thicknessMapUv:K&&p(m.thicknessMap.channel),alphaMapUv:de&&p(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Tt||J),vertexNormals:!!I.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(xe||de),fog:!!G,useFog:m.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||I.attributes.normal===void 0&&Tt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:we,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(ve=>ve.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:xe&&m.map.isVideoTexture===!0&&bt.getTransfer(m.map.colorSpace)===Ut,decodeVideoTextureEmissive:$t&&m.emissiveMap.isVideoTexture===!0&&bt.getTransfer(m.emissiveMap.colorSpace)===Ut,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===On,flipSided:m.side===wn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:it&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&m.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function b(m){const M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(const D in m.defines)M.push(D),M.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(g(M,m),f(M,m),M.push(n.outputColorSpace)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbes),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function f(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){const M=h[m.type];let D;if(M){const C=di[M];D=Wf.clone(C.uniforms)}else D=m.uniforms;return D}function E(m,M){let D=u.get(M);return D!==void 0?++D.usedTimes:(D=new v_(n,M,m,r),l.push(D),u.set(M,D)),D}function y(m){if(--m.usedTimes===0){const M=l.indexOf(m);l[M]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:_,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:T}}function T_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function w_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function sd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ad(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,v,b,g,f){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:p,material:v,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:g,group:f},n[e]=_):(_.id=h.id,_.object=h,_.geometry=p,_.material=v,_.materialVariant=a(h),_.groupOrder=b,_.renderOrder=h.renderOrder,_.z=g,_.group=f),e++,_}function c(h,p,v,b,g,f,_){_.reversedDepth===!0&&(g=-g);const E=o(h,p,v,b,g,f);v.transmission>0?i.push(E):v.transparent===!0?r.push(E):t.push(E)}function l(h,p,v,b,g,f){const _=o(h,p,v,b,g,f);v.transmission>0?i.unshift(_):v.transparent===!0?r.unshift(_):t.unshift(_)}function u(h,p){t.length>1&&t.sort(h||w_),i.length>1&&i.sort(p||sd),r.length>1&&r.sort(p||sd)}function d(){for(let h=e,p=n.length;h<p;h++){const v=n[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function A_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new ad,n.set(i,[a])):r>=s.length?(a=new ad,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function R_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ft};break;case"SpotLight":t={position:new O,direction:new O,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function C_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let P_=0;function L_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function I_(n){const e=new R_,t=C_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);const r=new O,s=new Ft,a=new Ft;function o(l){let u=0,d=0,h=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,v=0,b=0,g=0,f=0,_=0,E=0,y=0,w=0,T=0,m=0,M=0,D=0,C=0;l.sort(L_);for(let F=0,G=l.length;F<G;F++){const I=l[F],H=I.color,$=I.intensity,V=I.distance;let ae=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===gr?ae=I.shadow.map.texture:ae=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=H.r*$,d+=H.g*$,h+=H.b*$;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],$);C++}else if(I.isSunLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,ne=t.get(I);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[v]=ne,i.sunShadowMap[v]=ae;const we=j.getViewportCount();for(let qe=0;qe<we;qe++)i.sunShadowMatrix[b+qe]=j.getMatrix(qe),i.sunShadowCascade[b+qe]=j._cascadeData[qe];b+=we,v++}i.sun[p]=X,p++}else if(I.isDirectionalLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,ne=t.get(I);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=ae,i.directionalShadowMatrix[g]=I.shadow.matrix,w++}i.directional[g]=X,g++}else if(I.isSpotLight){const X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(H).multiplyScalar($),X.distance=V,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[_]=X;const j=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,j.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[_]=j.matrix,I.castShadow){const ne=t.get(I);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,i.spotShadow[_]=ne,i.spotShadowMap[_]=ae,m++}_++}else if(I.isRectAreaLight){const X=e.get(I);X.color.copy(H).multiplyScalar($),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=X,E++}else if(I.isPointLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const j=I.shadow,ne=t.get(I);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,ne.shadowCameraNear=j.camera.near,ne.shadowCameraFar=j.camera.far,i.pointShadow[f]=ne,i.pointShadowMap[f]=ae,i.pointShadowMatrix[f]=I.shadow.matrix,T++}i.point[f]=X,f++}else if(I.isHemisphereLight){const X=e.get(I);X.skyColor.copy(I.color).multiplyScalar($),X.groundColor.copy(I.groundColor).multiplyScalar($),i.hemi[y]=X,y++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const U=i.hash;(U.sunLength!==p||U.directionalLength!==g||U.pointLength!==f||U.spotLength!==_||U.rectAreaLength!==E||U.hemiLength!==y||U.numSunShadows!==v||U.numDirectionalShadows!==w||U.numPointShadows!==T||U.numSpotShadows!==m||U.numSpotMaps!==M||U.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=g,i.spot.length=_,i.rectArea.length=E,i.point.length=f,i.hemi.length=y,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,U.sunLength=p,U.directionalLength=g,U.pointLength=f,U.spotLength=_,U.rectAreaLength=E,U.hemiLength=y,U.numSunShadows=v,U.numDirectionalShadows=w,U.numPointShadows=T,U.numSpotShadows=m,U.numSpotMaps=M,U.numLightProbes=C,i.version=P_++)}function c(l,u){let d=0,h=0,p=0,v=0,b=0,g=0;const f=u.matrixWorldInverse;for(let _=0,E=l.length;_<E;_++){const y=l[_];if(y.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),d++}else if(y.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),h++}else if(y.isSpotLight){const w=i.spot[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),v++}else if(y.isRectAreaLight){const w=i.rectArea[b];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),a.identity(),s.copy(y.matrixWorld),s.premultiply(f),a.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:i}}function od(n){const e=new I_(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function D_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new od(n),e.set(r,[o])):s>=a.length?(o=new od(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],O_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ld=new Ft,hs=new O,vo=new O;function B_(n,e,t){let i=new Ps;const r=new lt,s=new lt,a=new Kt,o=new Kf,c=new Zf,l={},u=t.maxTextureSize,d={[mr]:wn,[wn]:mr,[On]:On},h=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:N_,fragmentShader:U_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const v=new Qn;v.setAttribute("position",new qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ht(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let f=this.type;this.render=function(T,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Nh&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);const D=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),F=n.state;F.setBlending(qr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const G=f!==this.type;G&&m.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=T.length;I<H;I++){const $=T[I],V=$.shadow;if(V===void 0){et("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const ae=V.getFrameExtents();r.multiply(ae),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ae.x),r.x=s.x*ae.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ae.y),r.y=s.y*ae.y,V.mapSize.y=s.y));const X=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||G===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===_s){if($.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new fi(r.x,r.y,{format:gr,type:mi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new Zr(r.x,r.y,ai),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=Ki,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=gn,V.map.depthTexture.magFilter=gn}else $.isPointLight?(V.map=new Bl(r.x),V.map.depthTexture=new tu(r.x,pi)):(V.map=new fi(r.x,r.y),V.map.depthTexture=new Zr(r.x,r.y,pi)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=Ki,this.type===Ss?(V.map.depthTexture.compareFunction=X?Vd:Gd,V.map.depthTexture.minFilter=Bn,V.map.depthTexture.magFilter=Bn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=gn,V.map.depthTexture.magFilter=gn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);const j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,M);const ne=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let we=0;we<j;we++){const qe=V.getCamera(we);if($.isPointLight){const Y=V.camera,le=V.matrix,Pe=$.distance||Y.far;Pe!==Y.far&&(Y.far=Pe,Y.updateProjectionMatrix()),hs.setFromMatrixPosition($.matrixWorld),Y.position.copy(hs),vo.copy(Y.position),vo.add(F_[we]),Y.up.copy(O_[we]),Y.lookAt(vo),Y.updateMatrixWorld(),le.makeTranslation(-hs.x,-hs.y,-hs.z),ld.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ld,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,we),n.clear();else{we===0&&(n.setRenderTarget(V.map),n.clear());const Y=V.getViewport(we);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),F.viewport(a)}i=V.getFrustum(we),y(m,M,qe,$,ne,this.type)}V.isPointLightShadow!==!0&&this.type===_s&&_(V,M),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(D,C,U)};function _(T,m){const M=e.update(b);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new fi(r.x,r.y,{format:gr,type:mi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(m,null,M,h,b,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(m,null,M,p,b,null)}function E(T,m,M,D){let C=null;const U=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)C=U;else if(C=M.isPointLight===!0?c:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const F=C.uuid,G=m.uuid;let I=l[F];I===void 0&&(I={},l[F]=I);let H=I[G];H===void 0&&(H=C.clone(),I[G]=H,m.addEventListener("dispose",w)),C=H}if(C.visible=m.visible,C.wireframe=m.wireframe,D===_s?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:d[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=n.properties.get(C);F.light=M}return C}function y(T,m,M,D,C,U){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===_s)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const I=e.update(T),H=T.material;if(Array.isArray(H)){const $=I.groups;for(let V=0,ae=$.length;V<ae;V++){const X=$[V],j=H[X.materialIndex];if(j&&j.visible){const ne=E(T,j,D,U);T.onBeforeShadow(n,T,m,M,I,ne,X),n.renderBufferDirect(M,null,I,ne,T,X),T.onAfterShadow(n,T,m,M,I,ne,X)}}}else if(H.visible){const $=E(T,H,D,U);T.onBeforeShadow(n,T,m,M,I,$,null),n.renderBufferDirect(M,null,I,$,T,null),T.onAfterShadow(n,T,m,M,I,$,null)}}const G=T.children;for(let I=0,H=G.length;I<H;I++)y(G[I],m,M,D,C,U)}function w(T){T.target.removeEventListener("dispose",w);for(const M in l){const D=l[M],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function k_(n,e){function t(){let L=!1;const Q=new Kt;let K=null;const fe=new Kt(0,0,0,0);return{setMask:function(de){K!==de&&!L&&(n.colorMask(de,de,de,de),K=de)},setLocked:function(de){L=de},setClear:function(de,ge,Le,it,ce){ce===!0&&(de*=it,ge*=it,Le*=it),Q.set(de,ge,Le,it),fe.equals(Q)===!1&&(n.clearColor(de,ge,Le,it),fe.copy(Q))},reset:function(){L=!1,K=null,fe.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,K=null,fe=null,de=null;return{setReversed:function(ge){if(Q!==ge){const Le=e.get("EXT_clip_control");ge?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Q=ge;const it=de;de=null,this.setClear(it)}},getReversed:function(){return Q},setTest:function(ge){ge?me(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(ge){K!==ge&&!L&&(n.depthMask(ge),K=ge)},setFunc:function(ge){if(Q&&(ge=mf[ge]),fe!==ge){switch(ge){case Ao:n.depthFunc(n.NEVER);break;case Ro:n.depthFunc(n.ALWAYS);break;case Co:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case Po:n.depthFunc(n.EQUAL);break;case Lo:n.depthFunc(n.GEQUAL);break;case Io:n.depthFunc(n.GREATER);break;case Do:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=ge}},setLocked:function(ge){L=ge},setClear:function(ge){de!==ge&&(de=ge,Q&&(ge=1-ge),n.clearDepth(ge))},reset:function(){L=!1,K=null,fe=null,de=null,Q=!1}}}function r(){let L=!1,Q=null,K=null,fe=null,de=null,ge=null,Le=null,it=null,ce=null;return{setTest:function(We){L||(We?me(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(We){Q!==We&&!L&&(n.stencilMask(We),Q=We)},setFunc:function(We,Je,ve){(K!==We||fe!==Je||de!==ve)&&(n.stencilFunc(We,Je,ve),K=We,fe=Je,de=ve)},setOp:function(We,Je,ve){(ge!==We||Le!==Je||it!==ve)&&(n.stencilOp(We,Je,ve),ge=We,Le=Je,it=ve)},setLocked:function(We){L=We},setClear:function(We){ce!==We&&(n.clearStencil(We),ce=We)},reset:function(){L=!1,Q=null,K=null,fe=null,de=null,ge=null,Le=null,it=null,ce=null}}}const s=new t,a=new i,o=new r;let c={};const l=new WeakMap;let u={},d={},h={},p=new WeakMap,v=[],b=null,g=!1,f=null,_=null,E=null,y=null,w=null,T=null,m=null,M=new ft(0,0,0),D=0,C=!1,U=null,F=null,G=null,I=null,H=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ae=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=ae>=1):X.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=ae>=2);let j=null,ne={};const we=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),Y=new Kt().fromArray(we),le=new Kt().fromArray(qe);function Pe(L,Q,K,fe){const de=new Uint8Array(4),ge=n.createTexture();n.bindTexture(L,ge),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<K;Le++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(Q+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return ge}const Xe={};Xe[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Xe[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xe[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(n.DEPTH_TEST),a.setFunc(Ts),zt(!1),Tt(uc),me(n.CULL_FACE),At(qr);function me(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Ve(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Ot(L,Q){return h[L]!==Q?(n.bindFramebuffer(L,Q),h[L]=Q,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Q),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function xe(L,Q){let K=v,fe=!1;if(L){K=p.get(Q),K===void 0&&(K=[],p.set(Q,K));const de=L.textures;if(K.length!==de.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Le=de.length;ge<Le;ge++)K[ge]=n.COLOR_ATTACHMENT0+ge;K.length=de.length,fe=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,fe=!0);fe&&n.drawBuffers(K)}function mt(L){return b!==L?(n.useProgram(L),b=L,!0):!1}const ct={[kr]:n.FUNC_ADD,[Fh]:n.FUNC_SUBTRACT,[Oh]:n.FUNC_REVERSE_SUBTRACT};ct[Bh]=n.MIN,ct[kh]=n.MAX;const Ze={[zh]:n.ZERO,[Hh]:n.ONE,[Gh]:n.SRC_COLOR,[Ad]:n.SRC_ALPHA,[Yh]:n.SRC_ALPHA_SATURATE,[qh]:n.DST_COLOR,[Wh]:n.DST_ALPHA,[Vh]:n.ONE_MINUS_SRC_COLOR,[Rd]:n.ONE_MINUS_SRC_ALPHA,[$h]:n.ONE_MINUS_DST_COLOR,[Xh]:n.ONE_MINUS_DST_ALPHA,[Kh]:n.CONSTANT_COLOR,[Zh]:n.ONE_MINUS_CONSTANT_COLOR,[Jh]:n.CONSTANT_ALPHA,[Qh]:n.ONE_MINUS_CONSTANT_ALPHA};function At(L,Q,K,fe,de,ge,Le,it,ce,We){if(L===qr){g===!0&&(Ve(n.BLEND),g=!1);return}if(g===!1&&(me(n.BLEND),g=!0),L!==Uh){if(L!==f||We!==C){if((_!==kr||w!==kr)&&(n.blendEquation(n.FUNC_ADD),_=kr,w=kr),We)switch(L){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFunc(n.ONE,n.ONE);break;case fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Nt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fc:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",L);break}E=null,y=null,T=null,m=null,M.set(0,0,0),D=0,f=L,C=We}return}de=de||Q,ge=ge||K,Le=Le||fe,(Q!==_||de!==w)&&(n.blendEquationSeparate(ct[Q],ct[de]),_=Q,w=de),(K!==E||fe!==y||ge!==T||Le!==m)&&(n.blendFuncSeparate(Ze[K],Ze[fe],Ze[ge],Ze[Le]),E=K,y=fe,T=ge,m=Le),(it.equals(M)===!1||ce!==D)&&(n.blendColor(it.r,it.g,it.b,ce),M.copy(it),D=ce),f=L,C=!1}function ut(L,Q){L.side===On?Ve(n.CULL_FACE):me(n.CULL_FACE);let K=L.side===wn;Q&&(K=!K),zt(K),L.blending===Ms&&L.transparent===!1?At(qr):At(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const fe=L.stencilWrite;o.setTest(fe),fe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),$t(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(L){U!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),U=L)}function Tt(L){L!==Ih?(me(n.CULL_FACE),L!==F&&(L===uc?n.cullFace(n.BACK):L===Dh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),F=L}function _n(L){L!==G&&(V&&n.lineWidth(L),G=L)}function $t(L,Q,K){L?(me(n.POLYGON_OFFSET_FILL),(I!==Q||H!==K)&&(I=Q,H=K,a.getReversed()&&(Q=-Q,K=-K),n.polygonOffset(Q,K))):Ve(n.POLYGON_OFFSET_FILL)}function Rn(L){L?me(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function cn(L){L===void 0&&(L=n.TEXTURE0+$-1),j!==L&&(n.activeTexture(L),j=L)}function J(L,Q,K){K===void 0&&(j===null?K=n.TEXTURE0+$-1:K=j);let fe=ne[K];fe===void 0&&(fe={type:void 0,texture:void 0},ne[K]=fe),(fe.type!==L||fe.texture!==Q)&&(j!==K&&(n.activeTexture(K),j=K),n.bindTexture(L,Q||Xe[L]),fe.type=L,fe.texture=Q)}function P(){const L=ne[j];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $e(){try{n.compressedTexImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function Ae(){try{n.compressedTexImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function je(){try{n.texSubImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function se(){try{n.texSubImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function ze(){try{n.texStorage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function A(){try{n.texStorage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function x(){try{n.texImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function B(){try{n.texImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function oe(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function ee(L,Q){d[L]!==Q&&(n.pixelStorei(L,Q),d[L]=Q)}function ue(L){Y.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function ie(L){le.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),le.copy(L))}function Z(L,Q){let K=l.get(Q);K===void 0&&(K=new WeakMap,l.set(Q,K));let fe=K.get(L);fe===void 0&&(fe=n.getUniformBlockIndex(Q,L.name),n.uniformBlockBinding(Q,fe,fe),K.set(L,fe))}function q(L,Q,K){const de=l.get(Q).get(L);c[de]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,K),c[de]=K)}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,ne={},h={},c={},p=new WeakMap,v=[],b=null,g=!1,f=null,_=null,E=null,y=null,w=null,T=null,m=null,M=new ft(0,0,0),D=0,C=!1,U=null,F=null,G=null,I=null,H=null,Y.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:me,disable:Ve,bindFramebuffer:Ot,drawBuffers:xe,useProgram:mt,setBlending:At,setMaterial:ut,setFlipSided:zt,setCullFace:Tt,setLineWidth:_n,setPolygonOffset:$t,setScissorTest:Rn,activeTexture:cn,bindTexture:J,unbindTexture:P,compressedTexImage2D:$e,compressedTexImage3D:Ae,texImage2D:x,texImage3D:B,pixelStorei:ee,getParameter:oe,updateUBOMapping:Z,uniformBlockBinding:q,texStorage2D:ze,texStorage3D:A,texSubImage2D:je,texSubImage3D:se,compressedTexSubImage2D:dt,compressedTexSubImage3D:Te,scissor:ue,viewport:ie,reset:he}}function z_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,u=new WeakMap,d=new Set;let h;const p=new WeakMap,v=new Set,b=new FinalizationRegistry(A=>v.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,x){return g?new OffscreenCanvas(A,x):Ea("canvas")}function _(A,x,B){let oe=1;const ee=ze(A);if((ee.width>B||ee.height>B)&&(oe=B/Math.max(ee.width,ee.height)),oe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ue=Math.floor(oe*ee.width),ie=Math.floor(oe*ee.height);h===void 0&&(h=f(ue,ie));const Z=x?f(ue,ie):h;return Z.width=ue,Z.height=ie,Z.getContext("2d").drawImage(A,0,0,ue,ie),et("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+ie+")."),Z}else return"data"in A&&et("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function E(A){return A.generateMipmaps}function y(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,x,B,oe,ee,ue=!1){if(A!==null){if(n[A]!==void 0)return n[A];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ie;oe&&(ie=e.get("EXT_texture_norm16"),ie||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8),B===n.UNSIGNED_SHORT&&ie&&(Z=ie.R16_EXT),B===n.SHORT&&ie&&(Z=ie.R16_SNORM_EXT)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),x===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8),B===n.UNSIGNED_SHORT&&ie&&(Z=ie.RG16_EXT),B===n.SHORT&&ie&&(Z=ie.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),x===n.RGB&&(B===n.UNSIGNED_SHORT&&ie&&(Z=ie.RGB16_EXT),B===n.SHORT&&ie&&(Z=ie.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),x===n.RGBA){const q=ue?ba:bt.getTransfer(ee);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=q===Ut?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&ie&&(Z=ie.RGBA16_EXT),B===n.SHORT&&ie&&(Z=ie.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function m(A,x){let B;return A?x===null||x===pi||x===Kr?B=n.DEPTH24_STENCIL8:x===ai?B=n.DEPTH32F_STENCIL8:x===Rs&&(B=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pi||x===Kr?B=n.DEPTH_COMPONENT24:x===ai?B=n.DEPTH_COMPONENT32F:x===Rs&&(B=n.DEPTH_COMPONENT16),B}function M(A,x){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==gn&&A.minFilter!==Bn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function D(A){const x=new WeakRef(A);i.get(A).__ref=x,v.add(x),b.register(A,x,x)}function C(A){const x=i.get(A).__ref;x!==void 0&&(v.delete(x),b.unregister(x))}function U(A){G(A.target)}function F(A){I(A.target)}function G(A){A.removeEventListener("dispose",U),C(A),$(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function I(A){A.removeEventListener("dispose",F),C(A),ae(A)}function H(){for(const A of v){const x=A.deref();x!==void 0&&(x.isRenderTarget===!0?I(x):G(x))}v.clear(),d.clear()}function $(A){const x=i.get(A);if(x.__webglInit===void 0)return;const B=A.source,oe=p.get(B);if(oe){const ee=oe[x.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&V(A),Object.keys(oe).length===0&&p.delete(B)}i.remove(A)}function V(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const B=A.source,oe=p.get(B);delete oe[x.__cacheKey],a.memory.textures--}function ae(A){const x=i.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();const B=A.depthTexture;if(B&&B.renderTarget===A&&G(B),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(x.__webglFramebuffer[ee]))for(let ue=0;ue<x.__webglFramebuffer[ee].length;ue++)n.deleteFramebuffer(x.__webglFramebuffer[ee][ue]);else n.deleteFramebuffer(x.__webglFramebuffer[ee]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[ee])}else{if(Array.isArray(x.__webglFramebuffer))for(let ee=0;ee<x.__webglFramebuffer.length;ee++)n.deleteFramebuffer(x.__webglFramebuffer[ee]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ee=0;ee<x.__webglColorRenderbuffer.length;ee++)x.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[ee]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const oe=A.textures;for(let ee=0,ue=oe.length;ee<ue;ee++){const ie=i.get(oe[ee]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),a.memory.textures--),i.remove(oe[ee])}i.remove(A)}let X=0;function j(){X=0}function ne(){return X}function we(A){X=A}function qe(){const A=X;return A>=r.maxTextures&&et("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,A}function Y(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function le(A,x){const B=i.get(A);if(A.isVideoTexture&&dt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){const oe=A.image;if(oe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(B,A,x);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function Pe(A,x){const B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){ut(B,A,x);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function Xe(A,x){const B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){ut(B,A,x);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function me(A,x){const B=i.get(A);if(A.version>0&&B.__version!==A.version){zt(B,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}const Ve={[As]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[No]:n.MIRRORED_REPEAT},Ot={[gn]:n.NEAREST,[tf]:n.NEAREST_MIPMAP_NEAREST,[Hs]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[qa]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},xe={[af]:n.NEVER,[Wd]:n.ALWAYS,[of]:n.LESS,[Gd]:n.LEQUAL,[lf]:n.EQUAL,[Vd]:n.GEQUAL,[cf]:n.GREATER,[df]:n.NOTEQUAL};function mt(A,x){if(x.type===ai&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Bn||x.magFilter===qa||x.magFilter===Hs||x.magFilter===Gi||x.minFilter===Bn||x.minFilter===qa||x.minFilter===Hs||x.minFilter===Gi)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ve[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ve[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ve[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Ot[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Ot[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,xe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===gn||x.minFilter!==Hs&&x.minFilter!==Gi||x.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ct(A,x){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",U),D(x));const oe=x.source;let ee=p.get(oe);ee===void 0&&(ee={},p.set(oe,ee));const ue=Y(x);if(ue!==A.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[ue].usedTimes++;const ie=ee[A.__cacheKey];ie!==void 0&&(ee[A.__cacheKey].usedTimes--,ie.usedTimes===0&&V(x)),A.__cacheKey=ue,A.__webglTexture=ee[ue].texture}return B}function Ze(A,x,B){return Math.floor(Math.floor(A/B)/x)}function At(A,x,B,oe){const ue=A.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,B,oe,x.data);else{ue.sort((L,Q)=>L.start-Q.start);let ie=0;for(let L=1;L<ue.length;L++){const Q=ue[ie],K=ue[L],fe=Q.start+Q.count,de=Ze(K.start,x.width,4),ge=Ze(Q.start,x.width,4);K.start<=fe+1&&de===ge&&Ze(K.start+K.count-1,x.width,4)===de?Q.count=Math.max(Q.count,K.start+K.count-Q.start):(++ie,ue[ie]=K)}ue.length=ie+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),q=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let L=0,Q=ue.length;L<Q;L++){const K=ue[L],fe=Math.floor(K.start/4),de=Math.ceil(K.count/4),ge=fe%x.width,Le=Math.floor(fe/x.width),it=de,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,ge,Le,it,ce,B,oe,x.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function ut(A,x,B){let oe=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(oe=n.TEXTURE_3D);const ee=ct(A,x),ue=x.source;t.bindTexture(oe,A.__webglTexture,n.TEXTURE0+B);const ie=i.get(ue);if(ue.version!==ie.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const ce=bt.getPrimaries(bt.workingColorSpace),We=x.colorSpace===Hi?null:bt.getPrimaries(x.colorSpace),Je=x.colorSpace===Hi||ce===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let q=_(x.image,!1,r.maxTextureSize);q=Te(x,q);const he=s.convert(x.format,x.colorSpace),L=s.convert(x.type);let Q=T(x.internalFormat,he,L,x.normalized,x.colorSpace,x.isVideoTexture);mt(oe,x);let K;const fe=x.mipmaps,de=x.isVideoTexture!==!0,ge=ie.__version===void 0||ee===!0,Le=ue.dataReady,it=M(x,q);if(x.isDepthTexture)Q=m(x.format===Vi,x.type),ge&&(de?t.texStorage2D(n.TEXTURE_2D,1,Q,q.width,q.height):t.texImage2D(n.TEXTURE_2D,0,Q,q.width,q.height,0,he,L,null));else if(x.isDataTexture)if(fe.length>0){de&&ge&&t.texStorage2D(n.TEXTURE_2D,it,Q,fe[0].width,fe[0].height);for(let ce=0,We=fe.length;ce<We;ce++)K=fe[ce],de?Le&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,he,L,K.data):t.texImage2D(n.TEXTURE_2D,ce,Q,K.width,K.height,0,he,L,K.data);x.generateMipmaps=!1}else de?(ge&&t.texStorage2D(n.TEXTURE_2D,it,Q,q.width,q.height),Le&&At(x,q,he,L)):t.texImage2D(n.TEXTURE_2D,0,Q,q.width,q.height,0,he,L,q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){de&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,Q,fe[0].width,fe[0].height,q.depth);for(let ce=0,We=fe.length;ce<We;ce++)if(K=fe[ce],x.format!==hi)if(he!==null)if(de){if(Le)if(x.layerUpdates.size>0){const Je=Hc(K.width,K.height,x.format,x.type);for(const ve of x.layerUpdates){const Lt=K.data.subarray(ve*Je/K.data.BYTES_PER_ELEMENT,(ve+1)*Je/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,ve,K.width,K.height,1,he,Lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,q.depth,he,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Q,K.width,K.height,q.depth,0,K.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,q.depth,he,L,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Q,K.width,K.height,q.depth,0,he,L,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{de&&ge&&t.texStorage2D(n.TEXTURE_2D,it,Q,fe[0].width,fe[0].height);for(let ce=0,We=fe.length;ce<We;ce++)K=fe[ce],x.format!==hi?he!==null?de?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Q,K.width,K.height,0,K.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Le&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,he,L,K.data):t.texImage2D(n.TEXTURE_2D,ce,Q,K.width,K.height,0,he,L,K.data)}else if(x.isDataArrayTexture)if(de){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,Q,q.width,q.height,q.depth),Le)if(x.layerUpdates.size>0){const ce=Hc(q.width,q.height,x.format,x.type);for(const We of x.layerUpdates){const Je=q.data.subarray(We*ce/q.data.BYTES_PER_ELEMENT,(We+1)*ce/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,q.width,q.height,1,he,L,Je)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,he,L,q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,q.width,q.height,q.depth,0,he,L,q.data);else if(x.isData3DTexture)de?(ge&&t.texStorage3D(n.TEXTURE_3D,it,Q,q.width,q.height,q.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,he,L,q.data)):t.texImage3D(n.TEXTURE_3D,0,Q,q.width,q.height,q.depth,0,he,L,q.data);else if(x.isFramebufferTexture){if(ge)if(de)t.texStorage2D(n.TEXTURE_2D,it,Q,q.width,q.height);else{let ce=q.width,We=q.height;for(let Je=0;Je<it;Je++)t.texImage2D(n.TEXTURE_2D,Je,Q,ce,We,0,he,L,null),ce>>=1,We>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){const ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),q.parentNode!==ce){ce.appendChild(q),d.add(x),ce.onpaint=We=>{const Je=We.changedElements;for(const ve of d)Je.includes(ve.image)&&(ve.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,q);else{const Je=n.RGBA,ve=n.RGBA,Lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Je,ve,Lt,q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(de&&ge){const ce=ze(fe[0]);t.texStorage2D(n.TEXTURE_2D,it,Q,ce.width,ce.height)}for(let ce=0,We=fe.length;ce<We;ce++)K=fe[ce],de?Le&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,he,L,K):t.texImage2D(n.TEXTURE_2D,ce,Q,he,L,K);x.generateMipmaps=!1}else if(de){if(ge){const ce=ze(q);t.texStorage2D(n.TEXTURE_2D,it,Q,ce.width,ce.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,L,q)}else t.texImage2D(n.TEXTURE_2D,0,Q,he,L,q);E(x)&&x.mipmapsAutoUpdate===!0&&y(oe),ie.__version=ue.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function zt(A,x,B){if(x.image.length!==6)return;const oe=ct(A,x),ee=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);const ue=i.get(ee);if(ee.version!==ue.__version||oe===!0){t.activeTexture(n.TEXTURE0+B);const ie=bt.getPrimaries(bt.workingColorSpace),Z=x.colorSpace===Hi?null:bt.getPrimaries(x.colorSpace),q=x.colorSpace===Hi||ie===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const he=x.isCompressedTexture||x.image[0].isCompressedTexture,L=x.image[0]&&x.image[0].isDataTexture,Q=[];for(let ve=0;ve<6;ve++)!he&&!L?Q[ve]=_(x.image[ve],!0,r.maxCubemapSize):Q[ve]=L?x.image[ve].image:x.image[ve],Q[ve]=Te(x,Q[ve]);const K=Q[0],fe=s.convert(x.format,x.colorSpace),de=s.convert(x.type);let ge=T(x.internalFormat,fe,de,x.normalized,x.colorSpace);const Le=x.isVideoTexture!==!0,it=ue.__version===void 0||oe===!0,ce=ee.dataReady;let We=M(x,K);mt(n.TEXTURE_CUBE_MAP,x);let Je;if(x.isDepthTexture){if(ge=m(x.format===Vi,x.type),it)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,K.width,K.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,K.width,K.height,0,fe,de,null)}else if(he){Le&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ge,K.width,K.height);for(let ve=0;ve<6;ve++){Je=Q[ve].mipmaps;for(let Lt=0;Lt<Je.length;Lt++){const Qt=Je[Lt];x.format!==hi?fe!==null?Le?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Lt,0,0,Qt.width,Qt.height,fe,Qt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Lt,ge,Qt.width,Qt.height,0,Qt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Lt,0,0,Qt.width,Qt.height,fe,de,Qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Lt,ge,Qt.width,Qt.height,0,fe,de,Qt.data)}}}else{if(Je=x.mipmaps,Le&&it){Je.length>0&&We++;const ve=ze(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(L){Le?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Q[ve].width,Q[ve].height,fe,de,Q[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,Q[ve].width,Q[ve].height,0,fe,de,Q[ve].data);for(let Lt=0;Lt<Je.length;Lt++){const R=Je[Lt].image[ve].image;Le?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Lt+1,0,0,R.width,R.height,fe,de,R.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Lt+1,ge,R.width,R.height,0,fe,de,R.data)}}else{Le?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,fe,de,Q[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,fe,de,Q[ve]);for(let Lt=0;Lt<Je.length;Lt++){const Qt=Je[Lt];Le?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Lt+1,0,0,fe,de,Qt.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Lt+1,ge,fe,de,Qt.image[ve])}}}E(x)&&x.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ue.__version=ee.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Tt(A,x,B,oe,ee,ue){const ie=s.convert(B.format,B.colorSpace),Z=s.convert(B.type),q=T(B.internalFormat,ie,Z,B.normalized,B.colorSpace),he=i.get(x),L=i.get(B);if(L.__renderTarget=x,!he.__hasExternalTextures){const Q=Math.max(1,x.width>>ue),K=Math.max(1,x.height>>ue);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,q,Q,K,x.depth,0,ie,Z,null):t.texImage2D(ee,ue,q,Q,K,0,ie,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),se(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ee,L.__webglTexture,0,je(x)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ee,L.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _n(A,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const oe=x.depthTexture,ee=oe&&oe.isDepthTexture?oe.type:null,ue=m(x.stencilBuffer,ee),ie=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;se(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(x),ue,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(x),ue,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ue,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,A)}else{const oe=x.textures;for(let ee=0;ee<oe.length;ee++){const ue=oe[ee],ie=s.convert(ue.format,ue.colorSpace),Z=s.convert(ue.type),q=T(ue.internalFormat,ie,Z,ue.normalized,ue.colorSpace);se(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(x),q,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(x),q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,q,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(A,x,B){const oe=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(x.depthTexture);ee.__renderTarget=x;const ue=oe?x.depthTexture.image[0]:x.depthTexture.image;(!ee.__webglTexture||ue.width!==x.width||ue.height!==x.height)&&(ue.width=x.width,ue.height=x.height,x.depthTexture.needsUpdate=!0),oe?me(x.depthTexture,0):le(x.depthTexture,0);const ie=ee.__webglTexture,Z=je(x),q=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,he=x.depthTexture.format===Vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ki)se(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,q,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,he,q,ie,0);else if(x.depthTexture.format===Vi)se(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,q,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,he,q,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rn(A){const x=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const oe=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),oe){const ee=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,oe.removeEventListener("dispose",ee)};oe.addEventListener("dispose",ee),x.__depthDisposeCallback=ee}x.__boundDepthTexture=oe}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let oe=0;oe<6;oe++)$t(x.__webglFramebuffer[oe],A,oe);else A.texture.mipmaps.length>0?$t(x.__webglFramebuffer[0],A,0):$t(x.__webglFramebuffer,A,0);else if(B){x.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[oe]),x.__webglDepthbuffer[oe]===void 0)x.__webglDepthbuffer[oe]=n.createRenderbuffer(),_n(x.__webglDepthbuffer[oe],A,!1);else{const ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ue)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),_n(x.__webglDepthbuffer,A,!1);else{const ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(A,x,B){const oe=i.get(A);x!==void 0&&Tt(oe.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Rn(A)}function J(A){const x=A.texture,B=i.get(A),oe=i.get(x);A.addEventListener("dispose",F),D(A);const ee=A.textures,ue=A.isWebGLCubeRenderTarget===!0,ie=ee.length>1;if(ie||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=x.version,a.memory.textures++),ue){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let q=0;q<x.mipmaps.length;q++)B.__webglFramebuffer[Z][q]=n.createFramebuffer()}else B.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)B.__webglFramebuffer[Z]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(ie)for(let Z=0,q=ee.length;Z<q;Z++){const he=i.get(ee[Z]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&se(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){const q=ee[Z];B.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);const he=s.convert(q.format,q.colorSpace),L=s.convert(q.type),Q=T(q.internalFormat,he,L,q.normalized,q.colorSpace,A.isXRRenderTarget===!0),K=je(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,Q,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),_n(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),mt(n.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)Tt(B.__webglFramebuffer[Z][q],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,q);else Tt(B.__webglFramebuffer[Z],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(x)?y(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let Z=0,q=ee.length;Z<q;Z++){const he=ee[Z],L=i.get(he);let Q=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,L.__webglTexture),mt(Q,he),Tt(B.__webglFramebuffer,A,he,n.COLOR_ATTACHMENT0+Z,Q,0),E(he)&&y(Q)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,oe.__webglTexture),mt(Z,x),x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)Tt(B.__webglFramebuffer[q],A,x,n.COLOR_ATTACHMENT0,Z,q);else Tt(B.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,Z,0);E(x)?y(Z):x.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Rn(A)}function P(A){const x=A.textures;for(let B=0,oe=x.length;B<oe;B++){const ee=x[B];if(E(ee)&&ee.mipmapsAutoUpdate===!0){const ue=w(A),ie=i.get(ee).__webglTexture;t.bindTexture(ue,ie),y(ue),t.unbindTexture()}}}const $e=[];function Ae(A){if(A.samples>0){if(se(A)===!1){const x=A.textures,B=A.width,oe=A.height;let ee=n.COLOR_BUFFER_BIT;const ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=i.get(A),Z=x.length>1;if(Z)for(let he=0;he<x.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let he=0;he<x.length;he++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);const L=i.get(x[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,B,oe,0,0,B,oe,ee,n.NEAREST),c===!0&&($e.length=0,$e.push(n.COLOR_ATTACHMENT0+he),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&$e.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let he=0;he<x.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);const L=i.get(x[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function je(A){return Math.min(r.maxSamples,A.samples)}function se(A){const x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function dt(A){const x=a.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function Te(A,x){const B=A.colorSpace,oe=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==ya&&B!==Hi&&(bt.getTransfer(B)===Ut?(oe!==hi||ee!==qn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",B)),x}function ze(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=qe,this.resetTextureUnits=j,this.getTextureUnits=ne,this.setTextureUnits=we,this.setTexture2D=le,this.setTexture2DArray=Pe,this.setTexture3D=Xe,this.setTextureCube=me,this.rebindTextures=cn,this.setupRenderTarget=J,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Rn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=se,this.dispose=H}function H_(n,e){function t(i,r=Hi){let s;const a=bt.getTransfer(r);if(i===qn)return n.UNSIGNED_BYTE;if(i===El)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fd)return n.BYTE;if(i===Od)return n.SHORT;if(i===Rs)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===mi)return n.HALF_FLOAT;if(i===zd)return n.ALPHA;if(i===Hd)return n.RGB;if(i===hi)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===Vi)return n.DEPTH_STENCIL;if(i===wl)return n.RED;if(i===Al)return n.RED_INTEGER;if(i===gr)return n.RG;if(i===Rl)return n.RG_INTEGER;if(i===Cl)return n.RGBA_INTEGER;if(i===ha||i===fa||i===pa||i===ma)if(a===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uo||i===Fo||i===Oo||i===Bo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ko||i===zo||i===Ho||i===Go||i===Vo||i===va||i===Wo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ko||i===zo)return a===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ho)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Go)return s.COMPRESSED_R11_EAC;if(i===Vo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===va)return s.COMPRESSED_RG11_EAC;if(i===Wo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xo||i===qo||i===$o||i===Yo||i===Ko||i===Zo||i===Jo||i===Qo||i===jo||i===el||i===tl||i===nl||i===il||i===rl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xo)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qo)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$o)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yo)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ko)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zo)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jo)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qo)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jo)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===al||i===ol)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===sl)return a===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===cl||i===Sa||i===dl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ll)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class W_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new nu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Zi({vertexShader:G_,fragmentShader:V_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X_ extends _r{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,v=null;const b=typeof XRWebGLBinding<"u",g=new W_,f={},_=t.getContextAttributes();let E=null,y=null;const w=[],T=[],m=new lt;let M=null,D=null;const C=new Wn;C.viewport=new Kt;const U=new Wn;U.viewport=new Kt;const F=[C,U],G=new ip;let I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=w[Y];return le===void 0&&(le=new to,w[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=w[Y];return le===void 0&&(le=new to,w[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=w[Y];return le===void 0&&(le=new to,w[Y]=le),le.getHandSpace()};function $(Y){const le=T.indexOf(Y.inputSource);if(le===-1)return;const Pe=w[le];Pe!==void 0&&(Pe.update(Y.inputSource,Y.frame,l||a),Pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",ae);for(let Y=0;Y<w.length;Y++){const le=T[Y];le!==null&&(T[Y]=null,w[Y].disconnect(le))}I=null,H=null,g.reset();for(const Y in f)delete f[Y];if(e.setRenderTarget(E),p=null,h=null,d=null,r=null,y=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),D!==null){const Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",V),r.addEventListener("inputsourceschange",ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Xe=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=_.stencil?Vi:Ki,Xe=_.stencil?Kr:pi);const Ve={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Ve),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new fi(h.textureWidth,h.textureHeight,{format:hi,type:qn,depthTexture:new Zr(h.textureWidth,h.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Pe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new fi(p.framebufferWidth,p.framebufferHeight,{format:hi,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),qe.setContext(r),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(Y){for(let le=0;le<Y.removed.length;le++){const Pe=Y.removed[le],Xe=T.indexOf(Pe);Xe>=0&&(T[Xe]=null,w[Xe].disconnect(Pe))}for(let le=0;le<Y.added.length;le++){const Pe=Y.added[le];let Xe=T.indexOf(Pe);if(Xe===-1){for(let Ve=0;Ve<w.length;Ve++)if(Ve>=T.length){T.push(Pe),Xe=Ve;break}else if(T[Ve]===null){T[Ve]=Pe,Xe=Ve;break}if(Xe===-1)break}const me=w[Xe];me&&me.connect(Pe)}}function X(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let le=Y.near,Pe=Y.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(Pe=g.depthFar)),G.near=U.near=C.near=le,G.far=U.far=C.far=Pe,(I!==G.near||H!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,H=G.far),G.layers.mask=Y.layers.mask|6,C.layers.mask=G.layers.mask&-5,U.layers.mask=G.layers.mask&-3;const Xe=Y.parent,me=G.cameras;X(G,Xe);for(let Ve=0;Ve<me.length;Ve++)X(me[Ve],Xe);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,G,Xe)};function j(Y,le,Pe){Pe===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(Pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ta*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(Y){return f[Y]};let ne=null;function we(Y,le){if(u=le.getViewerPose(l||a),v=le,u!==null){const Pe=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Xe=!1;Pe.length!==G.cameras.length&&(G.cameras.length=0,Xe=!0);for(let xe=0;xe<Pe.length;xe++){const mt=Pe[xe];let ct=null;if(p!==null)ct=p.getViewport(mt);else{const At=d.getViewSubImage(h,mt);ct=At.viewport,xe===0&&(e.setRenderTargetTextures(y,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(y))}let Ze=F[xe];Ze===void 0&&(Ze=new Wn,Ze.layers.enable(xe),Ze.viewport=new Kt,F[xe]=Ze),Ze.matrix.fromArray(mt.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(mt.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ct.x,ct.y,ct.width,ct.height),xe===0&&(G.matrix.copy(Ze.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Xe===!0&&G.cameras.push(Ze)}const me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){d=i.getBinding();const xe=d.getDepthInformation(Pe[0]);xe&&xe.isValid&&xe.texture&&g.init(xe,r.renderState)}if(me&&me.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let xe=0;xe<Pe.length;xe++){const mt=Pe[xe].camera;if(mt){let ct=f[mt];ct||(ct=new nu,f[mt]=ct);const Ze=d.getCameraImage(mt);ct.sourceTexture=Ze}}}}for(let Pe=0;Pe<w.length;Pe++){const Xe=T[Pe],me=w[Pe];Xe!==null&&me!==void 0&&me.update(Xe,le,l||a)}ne&&ne(Y,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),v=null}const qe=new au;qe.setAnimationLoop(we),this.setAnimationLoop=function(Y){ne=Y},this.dispose=function(){}}}const q_=new Ft,gu=new tt;gu.set(-1,0,0,0,1,0,0,0,1);function $_(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,iu(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,_,E,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(s(g,f),v(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),b(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,_,E):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===wn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===wn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const _=e.get(f),E=_.envMap,y=_.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gu),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,_,E){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=E*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,_){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function b(g,f){const _=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Y_(n,e,t,i){let r={},s={};function a(_,E){const y=E.program;i.uniformBlockBinding(_,y,r[_.id])}function o(_,E){let y=r[_.id];y===void 0&&(v(_),y=c(_),r[_.id]=y,_.addEventListener("dispose",g));const w=E.program;i.updateUBOMapping(_,w);const T=e.render.frame;s[_.id]!==T&&(l(_),s[_.id]=T)}function c(_){const E=n.createBuffer(),y=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function l(_){const E=r[_.id],y=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let T=0,m=y.length;T<m;T++){const M=y[T];if(Array.isArray(M))for(let D=0,C=M.length;D<C;D++)u(M[D],T,D,w);else u(M,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,E,y,w){if(h(_,E,y,w)===!0){const T=_.__offset,m=_.value;if(Array.isArray(m)){let M=0;for(let D=0;D<m.length;D++){const C=m[D],U=b(C,!0);d(C,_.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,_.__data)}}function d(_,E,y){typeof _=="number"||typeof _=="boolean"?E[y]=_:_.isMatrix3?(E[y]=_.elements[0],E[y+1]=_.elements[1],E[y+2]=_.elements[2],E[y+3]=0,E[y+4]=_.elements[3],E[y+5]=_.elements[4],E[y+6]=_.elements[5],E[y+7]=0,E[y+8]=_.elements[6],E[y+9]=_.elements[7],E[y+10]=_.elements[8],E[y+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-y),y):_.toArray(E,y)}function h(_,E,y,w){const T=_.value,m=E+"_"+y;if(Array.isArray(T)){w[m]===void 0&&(w[m]=[]);const M=w[m];let D=!1;for(let C=0;C<T.length;C++)p(T[C],M,C)===!0&&(D=!0);return D}return p(T,w,m)}function p(_,E,y){if(E[y]===void 0)return typeof _=="number"||typeof _=="boolean"?E[y]=_:ArrayBuffer.isView(_)?E[y]=_.slice():E[y]=_.clone(),!0;{const w=E[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return E[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function v(_){const E=_.uniforms;let y=0;const w=16;for(let m=0,M=E.length;m<M;m++){const D=Array.isArray(E[m])?E[m]:[E[m]];for(let C=0,U=D.length;C<U;C++){const F=D[C],G=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(E[m])||Array.isArray(F.value);let H=y;for(let V=0,ae=G.length;V<ae;V++){const X=G[V],j=b(X,I),ne=y%w,we=ne%j.boundary,qe=ne+we;y+=we,qe!==0&&w-qe<j.storage&&(y+=w-qe),V===0&&(H=y),y+=j.storage}const $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((y-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}const T=y%w;return T>0&&(y+=w-T),_.__size=y,_.__cache={},this}function b(_,E){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):et("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){const E=_.target;E.removeEventListener("dispose",g),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function f(){for(const _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:f}}const K_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ci=null;function Z_(){return ci===null&&(ci=new Qd(K_,16,16,gr,mi),ci.name="DFG_LUT",ci.minFilter=Bn,ci.magFilter=Bn,ci.wrapS=Ei,ci.wrapT=Ei,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}class J_{constructor(e={}){const{canvas:t=ff(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=qn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;const b=p,g=new Set([Cl,Rl,Al]),f=new Set([qn,pi,Rs,Kr,El,Tl]),_=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const m=[],M=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,F=null,G=null,I=null,H=null;this._outputColorSpace=In;let $=0,V=0,ae=null,X=-1,j=null;const ne=new Kt,we=new Kt;let qe=null;const Y=new ft(0);let le=0,Pe=t.width,Xe=t.height,me=1,Ve=null,Ot=null;const xe=new Kt(0,0,Pe,Xe),mt=new Kt(0,0,Pe,Xe);let ct=!1;const Ze=new Ps,At=new Dl;let ut=!1,zt=!1;const Tt=new Ft,_n=new O,$t=new Kt,Rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let cn=!1;function J(){return ae===null?me:1}let P=i;function $e(S,N){return t.getContext(S,N)}let Ae,je,se,dt,Te,ze,A,x,B,oe,ee,ue,ie,Z,q,he,L,Q,K,fe,de,ge,Le;try{const S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sl}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",ve,!1),P===null){const N="webgl2";if(P=$e(N,S),P===null)throw $e(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(S){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Nt("WebGLRenderer: "+S.message),S}function it(){Ae=new eg(P),Ae.init(),de=new H_(P,Ae),je=new V0(P,Ae,e,de),se=new k_(P,Ae),je.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),G=P.createFramebuffer(),I=P.createFramebuffer(),H=P.createFramebuffer(),dt=new ig(P),Te=new T_,ze=new z_(P,Ae,se,Te,je,de,dt),A=new j0(C),x=new sp(P),ge=new H0(P,x),B=new tg(P,x,dt,ge),oe=new sg(P,B,x,ge,dt),Q=new rg(P,je,ze),q=new W0(Te),ee=new E_(C,A,Ae,je,ge,q),ue=new $_(C,Te),ie=new A_,Z=new D_(Ae),L=new z0(C,A,se,oe,v,c),he=new B_(C,oe,je),Le=new Y_(P,dt,je,se),K=new G0(P,Ae,dt),fe=new ng(P,Ae,dt),dt.programs=ee.programs,C.capabilities=je,C.extensions=Ae,C.properties=Te,C.renderLists=ie,C.shadowMap=he,C.state=se,C.info=dt}b!==qn&&(D=new og(b,t.width,t.height,o,r,s));const ce=new X_(C,P);this.xr=ce,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const S=Ae.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ae.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(S){S!==void 0&&(me=S,this.setSize(Pe,Xe,!1))},this.getSize=function(S){return S.set(Pe,Xe)},this.setSize=function(S,N,W=!0){if(ce.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=S,Xe=N,t.width=Math.floor(S*me),t.height=Math.floor(N*me),W===!0&&(t.style.width=S+"px",t.style.height=N+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Pe*me,Xe*me).floor()},this.setDrawingBufferSize=function(S,N,W){Pe=S,Xe=N,me=W,t.width=Math.floor(S*W),t.height=Math.floor(N*W),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(b===qn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ne)},this.getViewport=function(S){return S.copy(xe)},this.setViewport=function(S,N,W,k){S.isVector4?xe.set(S.x,S.y,S.z,S.w):xe.set(S,N,W,k),se.viewport(ne.copy(xe).multiplyScalar(J()).round())},this.getScissor=function(S){return S.copy(mt)},this.setScissor=function(S,N,W,k){S.isVector4?mt.set(S.x,S.y,S.z,S.w):mt.set(S,N,W,k),se.scissor(we.copy(mt).multiplyScalar(J()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(S){se.setScissorTest(ct=S)},this.setOpaqueSort=function(S){Ve=S},this.setTransparentSort=function(S){Ot=S},this.getClearColor=function(S){return S.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let k=0;if(S){let z=!1;if(ae!==null){const Se=ae.texture.format;z=g.has(Se)}if(z){const Se=ae.texture.type,Ne=f.has(Se),_e=L.getClearColor(),Ee=L.getClearAlpha(),Ge=_e.r,nt=_e.g,xt=_e.b;Ne?(_[0]=Ge,_[1]=nt,_[2]=xt,_[3]=Ee,P.clearBufferuiv(P.COLOR,0,_)):(E[0]=Ge,E[1]=nt,E[2]=xt,E[3]=Ee,P.clearBufferiv(P.COLOR,0,E))}else k|=P.COLOR_BUFFER_BIT}N&&(k|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&P.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),L.dispose(),ie.dispose(),Z.dispose(),ze.dispose(),Te.dispose(),A.dispose(),oe.dispose(),B.dispose(),ge.dispose(),Le.dispose(),ee.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Re),ce.removeEventListener("sessionend",Ce),Fe.stop()};function We(S){S.preventDefault(),_c("WebGLRenderer: Context Lost."),U=!0}function Je(){_c("WebGLRenderer: Context Restored."),U=!1;const S=dt.autoReset,N=he.enabled,W=he.autoUpdate,k=he.needsUpdate,z=he.type;it(),dt.autoReset=S,he.enabled=N,he.autoUpdate=W,he.needsUpdate=k,he.type=z}function ve(S){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Lt(S){const N=S.target;N.removeEventListener("dispose",Lt),Qt(N)}function Qt(S){R(S),Te.remove(S)}function R(S){const N=Te.get(S).programs;N!==void 0&&(N.forEach(function(W){ee.releaseProgram(W)}),S.isShaderMaterial&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,k,z,Se){N===null&&(N=Rn);const Ne=z.isMesh&&z.matrixWorld.determinantAffine()<0,_e=ji(S,N,W,k,z);se.setMaterial(k,Ne);let Ee=W.index,Ge=1;if(k.wireframe===!0){if(Ee=B.getWireframeAttribute(W),Ee===void 0)return;Ge=2}const nt=W.drawRange,xt=W.attributes.position;let Oe=nt.start*Ge,vt=(nt.start+nt.count)*Ge;Se!==null&&(Oe=Math.max(Oe,Se.start*Ge),vt=Math.min(vt,(Se.start+Se.count)*Ge)),Ee!==null?(Oe=Math.max(Oe,0),vt=Math.min(vt,Ee.count)):xt!=null&&(Oe=Math.max(Oe,0),vt=Math.min(vt,xt.count));const en=vt-Oe;if(en<0||en===1/0)return;ge.setup(z,k,_e,W,Ee);let Vt,kt=K;if(Ee!==null&&(Vt=x.get(Ee),kt=fe,kt.setIndex(Vt)),z.isMesh)k.wireframe===!0?(se.setLineWidth(k.wireframeLinewidth*J()),kt.setMode(P.LINES)):kt.setMode(P.TRIANGLES);else if(z.isLine){let xn=k.linewidth;xn===void 0&&(xn=1),se.setLineWidth(xn*J()),z.isLineSegments?kt.setMode(P.LINES):z.isLineLoop?kt.setMode(P.LINE_LOOP):kt.setMode(P.LINE_STRIP)}else z.isPoints?kt.setMode(P.POINTS):z.isSprite&&kt.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))kt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const xn=z._multiDrawStarts,Be=z._multiDrawCounts,Cn=z._multiDrawCount,Dt=Ee?x.get(Ee).bytesPerElement:1,er=Te.get(k).currentProgram.getUniforms();for(let vn=0;vn<Cn;vn++)er.setValue(P,"_gl_DrawID",vn),kt.render(xn[vn]/Dt,Be[vn])}else if(z.isInstancedMesh)kt.renderInstances(Oe,en,z.count);else if(W.isInstancedBufferGeometry){const xn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Be=Math.min(W.instanceCount,xn);kt.renderInstances(Oe,en,Be)}else kt.render(Oe,en)};function te(S,N,W,k){F!==null&&S.isNodeMaterial&&F.setObject(k,S),ut===!0&&q.setState(S,W,!1),S.transparent===!0&&S.side===On&&S.forceSinglePass===!1?(S.side=wn,S.needsUpdate=!0,st(S,N,k),S.side=mr,S.needsUpdate=!0,st(S,N,k),S.side=On):st(S,N,k)}this.compile=function(S,N,W=null){W===null&&(W=S),F!==null&&F.renderStart(S,N,W),T=Z.get(W),T.init(N),M.push(T),W.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),S!==W&&S.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),zt=this.localClippingEnabled,ut=q.init(this.clippingPlanes,zt),ut===!0&&q.setGlobalState(this.clippingPlanes,N),F!==null&&he.render(T.state.shadowsArray,W,N);const k=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const Se=z.material;if(Se)if(Array.isArray(Se))for(let Ne=0;Ne<Se.length;Ne++){const _e=Se[Ne];te(_e,W,N,z),k.add(_e)}else te(Se,W,N,z),k.add(Se)}),T=M.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(S,N,W=null){const k=this.compile(S,N,W);return new Promise(z=>{function Se(){if(k.forEach(function(Ne){const Ee=Te.get(Ne).currentProgram;(Ee===void 0||Ee.isReady())&&k.delete(Ne)}),k.size===0){z(S);return}setTimeout(Se,10)}Ae.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let be=null;function De(S){be&&be(S)}function Re(){Fe.stop()}function Ce(){Fe.start()}const Fe=new au;Fe.setAnimationLoop(De),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(S){be=S,ce.setAnimationLoop(S),S===null?Fe.stop():Fe.start()},ce.addEventListener("sessionstart",Re),ce.addEventListener("sessionend",Ce),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(S,N);const W=ce.enabled===!0&&ce.isPresenting===!0,k=D!==null&&(ae===null||W)&&D.begin(C,ae);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(N),N=ce.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,ae),T=Z.get(S,M.length),T.init(N),T.state.textureUnits=ze.getTextureUnits(),M.push(T),Tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?At.setFromArrayCamera(N):Ze.setFromProjectionMatrix(Tt,oi,N.reversedDepth),zt=this.localClippingEnabled,ut=q.init(this.clippingPlanes,zt),w=ie.get(S,m.length),w.init(),m.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Ne=C.xr.getDepthSensingMesh();Ne!==null&&rt(Ne,N,-1/0,C.sortObjects)}rt(S,N,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&w.sort(Ve,Ot),cn=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,cn&&L.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),ut===!0&&q.beginShadows();const z=T.state.shadowsArray;if(he.render(z,S,N),ut===!0&&q.endShadows(),(k&&D.hasRenderPass())===!1){const Ne=w.opaque,_e=w.transmissive;if(T.setupLights(),N.isArrayCamera){const Ee=N.cameras;if(_e.length>0)for(let Ge=0,nt=Ee.length;Ge<nt;Ge++){const xt=Ee[Ge];It(Ne,_e,S,xt)}cn&&L.render(S);for(let Ge=0,nt=Ee.length;Ge<nt;Ge++){const xt=Ee[Ge];He(w,S,xt,xt.viewport)}}else _e.length>0&&It(Ne,_e,S,N),cn&&L.render(S),He(w,S,N)}ae!==null&&V===0&&(ze.updateMultisampleRenderTarget(ae),ze.updateRenderTargetMipmap(ae)),k&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),ge.resetDefaultState(),X=-1,j=null,M.pop(),M.length>0?(T=M[M.length-1],ze.setTextureUnits(T.state.textureUnits),ut===!0&&q.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,F!==null&&F.renderEnd()};function rt(S,N,W,k){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){const Ne=N.isArrayCamera?At:Ze;if(!S.frustumCulled||S.intersectsFrustum(Ne)){k&&$t.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Tt);const _e=oe.update(S),Ee=S.material;Ee.visible&&w.push(S,_e,Ee,W,$t.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){const Ne=N.isArrayCamera?At:Ze;if(!S.frustumCulled||S.intersectsFrustum(Ne)){const _e=oe.update(S),Ee=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$t.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),$t.copy(_e.boundingSphere.center)),$t.applyMatrix4(S.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ee)){const Ge=_e.groups;for(let nt=0,xt=Ge.length;nt<xt;nt++){const Oe=Ge[nt],vt=Ee[Oe.materialIndex];vt&&vt.visible&&w.push(S,_e,vt,W,$t.z,Oe,N)}}else Ee.visible&&w.push(S,_e,Ee,W,$t.z,null,N)}}}const Se=S.children;for(let Ne=0,_e=Se.length;Ne<_e;Ne++)rt(Se[Ne],N,W,k)}function He(S,N,W,k){const{opaque:z,transmissive:Se,transparent:Ne}=S;T.setupLightsView(W),ut===!0&&q.setGlobalState(C.clippingPlanes,W),k&&se.viewport(ne.copy(k)),z.length>0&&at(z,N,W),Se.length>0&&at(Se,N,W),Ne.length>0&&at(Ne,N,W),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function It(S,N,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){const Oe=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new fi(1,1,{generateMipmaps:!0,type:Oe?mi:qn,minFilter:Gi,samples:Math.max(4,je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}const Se=T.state.transmissionRenderTarget[k.id],Ne=k.viewport||ne;Se.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);const _e=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(Y),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),cn&&L.render(W);const nt=C.toneMapping;C.toneMapping=Ti;const xt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),ut===!0&&q.setGlobalState(C.clippingPlanes,k),at(S,W,k),ze.updateMultisampleRenderTarget(Se),ze.updateRenderTargetMipmap(Se),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let vt=0,en=N.length;vt<en;vt++){const Vt=N[vt],{object:kt,geometry:xn,material:Be,group:Cn}=Vt;if(Be.side===On&&kt.layers.test(k.layers)){const Dt=Be.side;Be.side=wn,Be.needsUpdate=!0,Ht(kt,W,k,xn,Be,Cn),Be.side=Dt,Be.needsUpdate=!0,Oe=!0}}Oe===!0&&(ze.updateMultisampleRenderTarget(Se),ze.updateRenderTargetMipmap(Se))}C.setRenderTarget(_e,Ee,Ge),C.setClearColor(Y,le),xt!==void 0&&(k.viewport=xt),C.toneMapping=nt}function at(S,N,W){const k=N.isScene===!0?N.overrideMaterial:null;for(let z=0,Se=S.length;z<Se;z++){const Ne=S[z],{object:_e,geometry:Ee,group:Ge}=Ne;let nt=Ne.material;nt.allowOverride===!0&&k!==null&&(nt=k),_e.layers.test(W.layers)&&Ht(_e,N,W,Ee,nt,Ge)}}function Ht(S,N,W,k,z,Se){F!==null&&z.isNodeMaterial&&F.setObject(S,z),S.onBeforeRender(C,N,W,k,z,Se),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(C,N,W,k,S,Se),z.transparent===!0&&z.side===On&&z.forceSinglePass===!1?(z.side=wn,z.needsUpdate=!0,C.renderBufferDirect(W,N,k,z,S,Se),z.side=mr,z.needsUpdate=!0,C.renderBufferDirect(W,N,k,z,S,Se),z.side=On):C.renderBufferDirect(W,N,k,z,S,Se),S.onAfterRender(C,N,W,k,z,Se)}function jt(S){let N=0;for(const W of S)W.texture!==null&&N++;return N}function st(S,N,W){N.isScene!==!0&&(N=Rn);const k=Te.get(S),z=T.state.lights,Se=T.state.shadowsArray,Ne=z.state.version,_e=ee.getParameters(S,z.state,Se,N,W,T.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(_e);let Ge=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;const nt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=A.get(S.envMap||k.environment,nt),k.envMapRotation=k.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ge===void 0&&(S.addEventListener("dispose",Lt),Ge=new Map,k.programs=Ge,k.programVariants=new Map);let xt=Ge.get(Ee);if(xt!==void 0){if(k.currentProgram===xt&&k.lightsStateVersion===Ne)return kn(S,_e),xt}else _e.uniforms=ee.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,W,_e),S.onBeforeCompile(_e,C),xt=ee.acquireProgram(_e,Ee),Ge.set(Ee,xt),k.uniforms=_e.uniforms;const Oe=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Oe.clippingPlanes=q.uniform),kn(S,_e),k.needsLights=vu(S),k.lightsStateVersion=Ne,k.needsLights&&(Oe.ambientLightColor.value=z.state.ambient,Oe.lightProbe.value=z.state.probe,Oe.sunLights.value=z.state.sun,Oe.sunLightShadows.value=z.state.sunShadow,Oe.directionalLights.value=z.state.directional,Oe.directionalLightShadows.value=z.state.directionalShadow,Oe.spotLights.value=z.state.spot,Oe.spotLightShadows.value=z.state.spotShadow,Oe.rectAreaLights.value=z.state.rectArea,Oe.ltc_1.value=z.state.rectAreaLTC1,Oe.ltc_2.value=z.state.rectAreaLTC2,Oe.pointLights.value=z.state.point,Oe.pointLightShadows.value=z.state.pointShadow,Oe.hemisphereLights.value=z.state.hemi,Oe.sunShadowMatrix.value=z.state.sunShadowMatrix,Oe.sunShadowCascade.value=z.state.sunShadowCascade,Oe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Oe.spotLightMatrix.value=z.state.spotLightMatrix,Oe.spotLightMap.value=z.state.spotLightMap,Oe.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=jt(T.state.lightProbeGridArray),k.currentProgram=xt,k.uniformsList=null,xt}function _t(S,N,W,k,z){const Se=Te.get(S),Ne=Se.currentProgram.id+","+k+","+z;let _e=Se.programVariants.get(Ne);return _e===void 0?(_e=st(S,N,W),Se.programVariants.set(Ne,_e)):(Se.currentProgram=_e,Se.uniformsList=null,Se.outputColorSpace=k,Se.toneMapping=z),_e}function Gt(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=_a.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function kn(S,N){const W=Te.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function ji(S,N,W,k,z){N.isScene!==!0&&(N=Rn),ze.resetTextureUnits();const Se=N.fog,Ne=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,_e=ae===null?C.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:bt.workingColorSpace,Ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ge=A.get(k.envMap||Ne,Ee),nt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,xt=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Oe=!!W.morphAttributes.position,vt=!!W.morphAttributes.normal,en=!!W.morphAttributes.color;let Vt=Ti;k.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Vt=C.toneMapping);const kt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xn=kt!==void 0?kt.length:0,Be=Te.get(k),Cn=T.state.lights;if(ut===!0&&(zt===!0||S!==j)){const Yt=S===j&&k.id===X;q.setState(k,S,Yt)}let Dt=!1,er=!1;k.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Cn.state.version||z.isBatchedMesh&&Be.batching===!1||!z.isBatchedMesh&&Be.batching===!0||z.isBatchedMesh&&Be.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Be.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Be.instancing===!1||!z.isInstancedMesh&&Be.instancing===!0||z.isSkinnedMesh&&Be.skinning===!1||!z.isSkinnedMesh&&Be.skinning===!0||z.isInstancedMesh&&Be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Be.instancingMorph===!1&&z.morphTexture!==null||Be.envMap!==Ge||k.fog===!0&&Be.fog!==Se||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==q.numPlanes||Be.numIntersection!==q.numIntersection)||Be.vertexAlphas!==nt||Be.vertexTangents!==xt||Be.morphTargets!==Oe||Be.morphNormals!==vt||Be.morphColors!==en||Be.morphTargetsCount!==xn||Be.numLightProbeGrids!==jt(T.state.lightProbeGridArray)?Dt=!0:(Be.outputColorSpace!==_e||Be.toneMapping!==Vt)&&(er=!0):(Dt=!0,Be.__version=k.version);let vn=Be.currentProgram;(Dt===!0||er===!0)&&(vn=er===!0?_t(k,N,z,_e,Vt):st(k,N,z),F&&k.isNodeMaterial&&F.onUpdateProgram(k,vn,Be));let Bs=!1,Ci=!1,tr=!1;const Rt=vn.getUniforms(),mn=Be.uniforms;if(se.useProgram(vn.program)&&(Bs=!0,Ci=!0,tr=!0),k.id!==X&&(X=k.id,Ci=!0),Bs||j!==S){se.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Rt.setValue(P,"projectionMatrix",S.projectionMatrix),Rt.setValue(P,"viewMatrix",S.matrixWorldInverse);const dn=Rt.map.cameraPosition;dn!==void 0&&dn.setValue(P,_n.setFromMatrixPosition(S.matrixWorld)),je.logarithmicDepthBuffer&&Rt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Rt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,Ci=!0,tr=!0)}if(Be.needsLights&&(Cn.state.sunShadowMap.length>0&&Rt.setValue(P,"sunShadowMap",Cn.state.sunShadowMap,ze),Cn.state.directionalShadowMap.length>0&&Rt.setValue(P,"directionalShadowMap",Cn.state.directionalShadowMap,ze),Cn.state.spotShadowMap.length>0&&Rt.setValue(P,"spotShadowMap",Cn.state.spotShadowMap,ze),Cn.state.pointShadowMap.length>0&&Rt.setValue(P,"pointShadowMap",Cn.state.pointShadowMap,ze)),z.isSkinnedMesh){Rt.setOptional(P,z,"bindMatrix"),Rt.setOptional(P,z,"bindMatrixInverse");const Yt=z.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Rt.setValue(P,"boneTexture",Yt.boneTexture,ze))}z.isBatchedMesh&&(Rt.setOptional(P,z,"batchingTexture"),Rt.setValue(P,"batchingTexture",z._matricesTexture,ze),Rt.setOptional(P,z,"batchingIdTexture"),Rt.setValue(P,"batchingIdTexture",z._indirectTexture,ze),Rt.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&Rt.setValue(P,"batchingColorTexture",z._colorsTexture,ze));const jn=W.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&Q.update(z,W,vn),(Ci||Be.receiveShadow!==z.receiveShadow)&&(Be.receiveShadow=z.receiveShadow,Rt.setValue(P,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(mn.envMapIntensity.value=N.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=Z_()),Ci){if(Rt.setValue(P,"toneMappingExposure",C.toneMappingExposure),Be.needsLights&&Sr(mn,tr),Se&&k.fog===!0&&ue.refreshFogUniforms(mn,Se),ue.refreshMaterialUniforms(mn,k,me,Xe,T.state.transmissionRenderTarget[S.id]),Be.needsLights&&Be.numLightProbeGrids>0){const Yt=y;let dn=0;for(const gi of T.state.lightProbeGridArray)gi.texture!==null&&(Yt.textures[dn]=gi.texture,Yt.min[dn]=gi.boundingBox.min,Yt.max[dn]=gi.boundingBox.max,Yt.resolution[dn]=gi.resolution,dn++);for(const gi in Yt)Yt[gi].length=dn;mn.probesSH.value=Yt.textures,mn.probesMin.value=Yt.min,mn.probesMax.value=Yt.max,mn.probesResolution.value=Yt.resolution}_a.upload(P,Gt(Be),mn,ze)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(_a.upload(P,Gt(Be),mn,ze),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Rt.setValue(P,"center",z.center),Rt.setValue(P,"modelViewMatrix",z.modelViewMatrix),Rt.setValue(P,"normalMatrix",z.normalMatrix),Rt.setValue(P,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){const Yt=k.uniformsGroups;for(let dn=0,gi=Yt.length;dn<gi;dn++){const Kl=Yt[dn];Le.update(Kl,vn),Le.bind(Kl,vn)}}return vn}function Sr(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function vu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(S,N,W){const k=Te.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Te.get(S.texture).__webglTexture=N,Te.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){const W=Te.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){ae=S,$=N,V=W;let k=null,z=!1,Se=!1;if(S){const _e=Te.get(S);if(_e.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(P.FRAMEBUFFER,_e.__webglFramebuffer),ne.copy(S.viewport),we.copy(S.scissor),qe=S.scissorTest,se.viewport(ne),se.scissor(we),se.setScissorTest(qe),X=-1;return}else if(_e.__webglFramebuffer===void 0)ze.setupRenderTarget(S);else if(_e.__hasExternalTextures)ze.rebindTextures(S,Te.get(S.texture).__webglTexture,Te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const nt=S.depthTexture;if(_e.__boundDepthTexture!==nt){if(nt!==null&&Te.has(nt)&&(S.width!==nt.image.width||S.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(S)}}const Ee=S.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Se=!0);const Ge=Te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ge[N])?k=Ge[N][W]:k=Ge[N],z=!0):S.samples>0&&ze.useMultisampledRTT(S)===!1?k=Te.get(S).__webglMultisampledFramebuffer:Array.isArray(Ge)?k=Ge[W]:k=Ge,ne.copy(S.viewport),we.copy(S.scissor),qe=S.scissorTest}else ne.copy(xe).multiplyScalar(me).floor(),we.copy(mt).multiplyScalar(me).floor(),qe=ct;if(W!==0&&(k=G),se.bindFramebuffer(P.FRAMEBUFFER,k)&&se.drawBuffers(S,k),se.viewport(ne),se.scissor(we),se.setScissorTest(qe),z){const _e=Te.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,W)}else if(Se){const _e=N;for(let Ee=0;Ee<S.textures.length;Ee++){const Ge=Te.get(S.textures[Ee]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ee,Ge.__webglTexture,W,_e)}}else if(S!==null&&W!==0){const _e=Te.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_e.__webglTexture,W)}X=-1};function Yl(S){const N=Te.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=je.textureFormatReadable(S.format),N.__typeReadable=je.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,k,z,Se,Ne,_e=0){if(!(S&&S.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){se.bindFramebuffer(P.FRAMEBUFFER,Ee);try{const Ge=S.textures[_e],nt=Ge.format,xt=Ge.type;S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e);const Oe=Yl(Ge);if(Oe.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-k&&W>=0&&W<=S.height-z&&P.readPixels(N,W,k,z,de.convert(nt),de.convert(xt),Se)}finally{const Ge=ae!==null?Te.get(ae).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,k,z,Se,Ne,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(N>=0&&N<=S.width-k&&W>=0&&W<=S.height-z){se.bindFramebuffer(P.FRAMEBUFFER,Ee);const Ge=S.textures[_e],nt=Ge.format,xt=Ge.type;S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e);const Oe=Yl(Ge);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const vt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,vt),P.bufferData(P.PIXEL_PACK_BUFFER,Se.byteLength,P.STREAM_READ),P.readPixels(N,W,k,z,de.convert(nt),de.convert(xt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const en=ae!==null?Te.get(ae).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,en);const Vt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await pf(P,Vt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,vt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Se),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(vt),P.deleteSync(Vt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){const k=Math.pow(2,-W),z=Math.floor(S.image.width*k),Se=Math.floor(S.image.height*k),Ne=N!==null?N.x:0,_e=N!==null?N.y:0;ze.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,Ne,_e,z,Se),se.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,k=null,z=0,Se=0){let Ne,_e,Ee,Ge,nt,xt,Oe,vt,en;const Vt=S.isCompressedTexture?S.mipmaps[Se]:S.image;if(W!==null)Ne=W.max.x-W.min.x,_e=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,Ge=W.min.x,nt=W.min.y,xt=W.isBox3?W.min.z:0;else{const Rt=Math.pow(2,-z);Ne=Math.floor(Vt.width*Rt),_e=Math.floor(Vt.height*Rt),S.isDataArrayTexture?Ee=Vt.depth:S.isData3DTexture?Ee=Math.floor(Vt.depth*Rt):Ee=1,Ge=0,nt=0,xt=0}k!==null?(Oe=k.x,vt=k.y,en=k.z):(Oe=0,vt=0,en=0);const kt=de.convert(N.format),xn=de.convert(N.type);let Be;N.isData3DTexture?(ze.setTexture3D(N,0),Be=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ze.setTexture2DArray(N,0),Be=P.TEXTURE_2D_ARRAY):(ze.setTexture2D(N,0),Be=P.TEXTURE_2D),se.activeTexture(P.TEXTURE0),se.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),se.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),se.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const Cn=se.getParameter(P.UNPACK_ROW_LENGTH),Dt=se.getParameter(P.UNPACK_IMAGE_HEIGHT),er=se.getParameter(P.UNPACK_SKIP_PIXELS),vn=se.getParameter(P.UNPACK_SKIP_ROWS),Bs=se.getParameter(P.UNPACK_SKIP_IMAGES);se.pixelStorei(P.UNPACK_ROW_LENGTH,Vt.width),se.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Vt.height),se.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),se.pixelStorei(P.UNPACK_SKIP_ROWS,nt),se.pixelStorei(P.UNPACK_SKIP_IMAGES,xt);const Ci=S.isDataArrayTexture||S.isData3DTexture,tr=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){const Rt=Te.get(S),mn=Te.get(N),jn=Te.get(Rt.__renderTarget),Yt=Te.get(mn.__renderTarget);se.bindFramebuffer(P.READ_FRAMEBUFFER,jn.__webglFramebuffer),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let dn=0;dn<Ee;dn++)Ci&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Te.get(S).__webglTexture,z,xt+dn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,Se,en+dn)),P.blitFramebuffer(Ge,nt,Ge+Ne,nt+_e,Oe,vt,Oe+Ne,vt+_e,P.DEPTH_BUFFER_BIT,P.NEAREST);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Te.has(S)){const Rt=Te.get(S),mn=Te.get(N);se.bindFramebuffer(P.READ_FRAMEBUFFER,I),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let jn=0;jn<Ee;jn++)Ci?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.__webglTexture,z,xt+jn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rt.__webglTexture,z),tr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mn.__webglTexture,Se,en+jn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mn.__webglTexture,Se),z!==0?P.blitFramebuffer(Ge,nt,Ge+Ne,nt+_e,Oe,vt,Oe+Ne,vt+_e,P.COLOR_BUFFER_BIT,P.NEAREST):tr?P.copyTexSubImage3D(Be,Se,Oe,vt,en+jn,Ge,nt,Ne,_e):P.copyTexSubImage2D(Be,Se,Oe,vt,Ge,nt,Ne,_e);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else tr?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Be,Se,Oe,vt,en,Ne,_e,Ee,kt,xn,Vt.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Be,Se,Oe,vt,en,Ne,_e,Ee,kt,Vt.data):P.texSubImage3D(Be,Se,Oe,vt,en,Ne,_e,Ee,kt,xn,Vt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Se,Oe,vt,Ne,_e,kt,xn,Vt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Se,Oe,vt,Vt.width,Vt.height,kt,Vt.data):P.texSubImage2D(P.TEXTURE_2D,Se,Oe,vt,Ne,_e,kt,xn,Vt);se.pixelStorei(P.UNPACK_ROW_LENGTH,Cn),se.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Dt),se.pixelStorei(P.UNPACK_SKIP_PIXELS,er),se.pixelStorei(P.UNPACK_SKIP_ROWS,vn),se.pixelStorei(P.UNPACK_SKIP_IMAGES,Bs),Se===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&P.generateMipmap(Be),se.unbindTexture()},this.initRenderTarget=function(S){Te.get(S).__webglFramebuffer===void 0&&ze.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ze.setTextureCube(S,0):S.isData3DTexture?ze.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ze.setTexture2DArray(S,0):ze.setTexture2D(S,0),se.unbindTexture()},this.resetState=function(){$=0,V=0,ae=null,se.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}const fs=new O;function Jn(n,e,t,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;fs.copy(e),fs[i]=0,fs.normalize();const l=.5*a/(a+o),u=1-fs.angleTo(n)/c;return Math.sign(fs[t])===1?u*l:o/(a+o)+l+l*(1-u)}class kl extends $n{constructor(e=1,t=1,i=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new O,l=new O,u=new O(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,v=d.length/6,b=new O,g=.5/a;for(let f=0,_=0;f<d.length;f+=3,_+=2)switch(c.fromArray(d,f),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[f+0]=u.x*Math.sign(c.x)+l.x*s,d[f+1]=u.y*Math.sign(c.y)+l.y*s,d[f+2]=u.z*Math.sign(c.z)+l.z*s,h[f+0]=l.x,h[f+1]=l.y,h[f+2]=l.z,Math.floor(f/v)){case 0:b.set(1,0,0),p[_+0]=Jn(b,l,"z","y",s,i),p[_+1]=1-Jn(b,l,"y","z",s,t);break;case 1:b.set(-1,0,0),p[_+0]=1-Jn(b,l,"z","y",s,i),p[_+1]=1-Jn(b,l,"y","z",s,t);break;case 2:b.set(0,1,0),p[_+0]=1-Jn(b,l,"x","z",s,e),p[_+1]=Jn(b,l,"z","x",s,i);break;case 3:b.set(0,-1,0),p[_+0]=1-Jn(b,l,"x","z",s,e),p[_+1]=1-Jn(b,l,"z","x",s,i);break;case 4:b.set(0,0,1),p[_+0]=1-Jn(b,l,"x","y",s,e),p[_+1]=1-Jn(b,l,"y","x",s,t);break;case 5:b.set(0,0,-1),p[_+0]=Jn(b,l,"x","y",s,e),p[_+1]=1-Jn(b,l,"y","x",s,t);break}}static fromJSON(e){return new kl(e.width,e.height,e.depth,e.segments,e.radius)}}class Q_ extends Kd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new $n;e.deleteAttribute("uv");const t=new St({side:wn}),i=new St,r=new dr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new ht(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new zr(e,i,6),o=new rn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new ht(e,Or(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new ht(e,Or(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const u=new ht(e,Or(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const d=new ht(e,Or(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const h=new ht(e,Or(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const p=new ht(e,Or(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Or(n){return new Yf({color:0,emissive:16777215,emissiveIntensity:n})}const Oi=2.7;function fl(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Wi(n,e,t,{repeat:i=null,srgb:r=!0}={}){const s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);const a=new eu(s);return r&&(a.colorSpace=In),a.anisotropy=4,i&&(a.wrapS=a.wrapT=As,a.repeat.set(i[0],i[1])),a}function re(n,e,t,i,r=0,s=0,a=0,o=null,{cast:c=!0,receive:l=!0}={}){const u=new ht(new $n(n,e,t),i);return u.position.set(r,s,a),u.castShadow=c,u.receiveShadow=l,o&&o.add(u),u}function yi(n,e,t,i,r,s=0,a=0,o=0,c=null){const l=new ht(new kl(n,e,t,3,i),r);return l.position.set(s,a,o),l.castShadow=!0,l.receiveShadow=!0,c&&c.add(l),l}function Bi(n,e,t,i=0,r=0,s=0,a=null,o=20){const c=new ht(new Nl(n,n,e,o),t);return c.position.set(i,r,s),c.castShadow=!0,c.receiveShadow=!0,a&&a.add(c),c}function lr(n,e,t,{fg:i="#e8f2f1",bg:r="rgba(0,0,0,0)",font:s=600,px:a=64,align:o="center"}={},c=null){const u=Math.max(32,Math.round(1024*t/e)),d=Wi(1024,u,p=>{p.fillStyle=r,p.fillRect(0,0,1024,u);let v=Math.min(a*2,u*.8);p.font=`${s} ${v}px Inter, "Segoe UI", system-ui, sans-serif`;const b=p.measureText(n).width;b>1024*.94&&(v*=1024*.94/b,p.font=`${s} ${v}px Inter, "Segoe UI", system-ui, sans-serif`),p.fillStyle=i,p.textAlign=o,p.textBaseline="middle",p.fillText(n,o==="center"?1024/2:16,u/2)}),h=new ht(new En(e,t),new ys({map:d,transparent:!0,depthWrite:!1}));return c&&c.add(h),h}function j_(){return Wi(256,128,(n,e,t)=>{n.fillStyle="#f4f7f6",n.fillRect(0,0,e,t),n.fillStyle="#0d1114";const i=12,r=14,s=22;[[1,1,1,1,1,1,1],[1,0,0,1,0,0,1],[1,0,1,0,1,0,1],[1,1,0,1,1,0,1],[1,0,1,1,0,1,1],[1,0,0,0,1,0,1],[1,1,1,1,1,1,1]].forEach((o,c)=>o.forEach((l,u)=>{l&&n.fillRect(r+u*i,s+c*i,i,i)})),n.font='700 34px "DejaVu Sans Mono", Menlo, monospace',n.textBaseline="middle",n.fillText(Wr,110,t/2)})}function ex(n,e=.18){const t=fl(n);return Wi(256,512,(i,r,s)=>{i.fillStyle="#1b2731",i.fillRect(0,0,r,s);const a=4,o=8;for(let c=0;c<a;c+=1)for(let l=0;l<o;l+=1){const u=c*r/a,d=l*s/o,h=t()<e,p=i.createLinearGradient(u,d,u+r/a,d+s/o);h?(p.addColorStop(0,"#f2c98a"),p.addColorStop(1,"#b98a52")):(p.addColorStop(0,"#3a5366"),p.addColorStop(1,"#22313d")),i.fillStyle=p,i.fillRect(u+3,d+5,r/a-6,s/o-12)}i.fillStyle="#9aa4ab";for(let c=0;c<=o;c+=1)i.fillRect(0,c*s/o-3,r,5)},{repeat:[1,1]})}function tx(n){const e=n.image;return Wi(e.width,e.height,(t,i,r)=>{t.drawImage(e,0,0);const s=t.getImageData(0,0,i,r);for(let a=0;a<s.data.length;a+=4)s.data[a]>150&&s.data[a]>s.data[a+2]+40||(s.data[a]=0,s.data[a+1]=0,s.data[a+2]=0);t.putImageData(s,0,0)})}const So={idle:2042419,busy:16096779,ok:2278750,hold:15680580,bad:15680580};function Br(n=.025){const e=new St({color:1118481,emissive:So.idle,emissiveIntensity:2.2}),t=new ht(new Pa(n,16,12),e);return t.userData.set=i=>{e.emissive.setHex(So[i]??So.idle),e.emissiveIntensity=i==="idle"?.6:3},t}function nx(n,{onReady:e}={}){const t=document.createElement("canvas");t.className="gl",n.appendChild(t);let i;try{i=new J_({canvas:t,antialias:!0,logarithmicDepthBuffer:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch{return n.classList.add("no-webgl"),n.insertAdjacentHTML("beforeend",'<p class="gl-error">This 3D demo needs WebGL, which this browser has turned off.</p>'),null}i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.outputColorSpace=In,i.toneMapping=yl,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=Ss;const r=new Kd,s=new Wn(45,16/9,.03,9e3),a=new Ls(i);r.environment=a.fromScene(new Q_,.04).texture,r.environmentIntensity=.45,r.fog=new Il(14205861,320,2600);const o=new ht(new Pa(5e3,32,16),new Zi({side:wn,depthWrite:!1,fog:!1,uniforms:{},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP; void main(){ float h = clamp(vP.y, -0.2, 1.0);
      vec3 hor = vec3(0.98, 0.80, 0.62); vec3 mid = vec3(0.70, 0.78, 0.90); vec3 top = vec3(0.32, 0.47, 0.72);
      vec3 c = mix(hor, mid, smoothstep(0.0, 0.18, h)); c = mix(c, top, smoothstep(0.18, 0.75, h));
      float sun = pow(max(dot(normalize(vP), normalize(vec3(-0.55, 0.12, 0.83))), 0.0), 220.0);
      c += vec3(1.0, 0.85, 0.6) * sun * 1.5; gl_FragColor = vec4(c, 1.0); }`}));o.renderOrder=-1,r.add(o);const c=new Jf(13294847,7034947,.95);r.add(c);const l=new np(16768180,3),u=new O(-.55,.5,.67).normalize();l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.camera.left=-9,l.shadow.camera.right=9,l.shadow.camera.top=9,l.shadow.camera.bottom=-9,l.shadow.camera.near=1,l.shadow.camera.far=160,l.shadow.bias=-4e-4,l.shadow.normalBias=.02,r.add(l,l.target);const d={graphite:new St({color:2896440,metalness:.45,roughness:.42}),dark:new St({color:1645858,metalness:.6,roughness:.4}),steel:new St({color:10134443,metalness:.9,roughness:.28}),brushed:new St({color:7173500,metalness:.85,roughness:.38}),teal:new St({color:998713,emissive:3003583,emissiveIntensity:1.6,roughness:.4}),tealDim:new St({color:1788743,emissive:1357990,emissiveIntensity:.6,roughness:.5}),kestrel:new St({color:14251782,metalness:.2,roughness:.45}),foam:new St({color:4870744,roughness:.95}),liner:new St({color:1455667,roughness:.7}),cardboard:new St({color:13016173,roughness:.85}),tape:new St({color:10845263,roughness:.6}),bronze:new St({color:10779468,metalness:.85,roughness:.3}),door:new St({color:3880495,metalness:.35,roughness:.5}),cell:new St({color:2367773,metalness:.3,roughness:.6}),cellIn:new St({color:9075302,metalness:.2,roughness:.6}),wood:new St({color:5980976,metalness:.1,roughness:.55}),wall:new St({color:12169895,roughness:.85}),service:new St({color:6975347,roughness:.7}),hatch:new St({color:4870487,metalness:.6,roughness:.4}),concrete:new St({color:12433067,roughness:.9}),glass:new St({color:11125455,metalness:0,roughness:.25,transparent:!0,opacity:.14,depthWrite:!1,side:On,envMapIntensity:.35}),smoke:new St({color:2767424,metalness:.1,roughness:.15,transparent:!0,opacity:.2,depthWrite:!1,side:On,envMapIntensity:.5}),beam:new ys({color:6220500,transparent:!0,opacity:.55,depthWrite:!1,side:On}),plant:new St({color:5073717,roughness:.9}),lampWarm:new St({color:16777215,emissive:16767392,emissiveIntensity:2.2}),lampCool:new St({color:16777215,emissive:15266303,emissiveIntensity:2})},h=Wi(512,512,(R,te,be)=>{R.fillStyle="#7b756d",R.fillRect(0,0,te,be);const De=fl(7);for(let Re=0;Re<8;Re+=1)for(let Ce=0;Ce<8;Ce+=1){const Fe=108+Math.floor(De()*18);R.fillStyle=`rgb(${Fe+8},${Fe+2},${Fe-6})`,R.fillRect(Re*64+2,Ce*64+2,60,60)}},{repeat:[12,12]});d.deck=new St({map:h,roughness:.82});const p=Wi(512,512,(R,te,be)=>{R.fillStyle="#cfc6b8",R.fillRect(0,0,te,be),R.strokeStyle="rgba(80,70,60,0.25)",R.lineWidth=2;for(let De=0;De<=4;De+=1)R.beginPath(),R.moveTo(De*128,0),R.lineTo(De*128,be),R.stroke(),R.beginPath(),R.moveTo(0,De*128),R.lineTo(te,De*128),R.stroke()},{repeat:[10,10]});d.stone=new St({map:p,roughness:.22,metalness:.05});const v=[],b=R=>{const te=R.clone();return te.transparent=!0,te.userData.base=R.opacity??1,v.push(te),te},g=new Jt;r.add(g);const f=new ht(new En(12e3,12e3),new St({color:4867908,roughness:1}));f.rotation.x=-Math.PI/2,f.position.y=-.25,f.receiveShadow=!0,g.add(f);{const R=new St({color:16777215,metalness:.55,roughness:.32});R.onBeforeCompile=He=>{He.vertexShader=He.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vNW;`).replace("#include <project_vertex>",`#include <project_vertex>
  vec4 wp4 = modelMatrix * instanceMatrix * vec4(transformed, 1.0); vWP = wp4.xyz; vNW = normalize(mat3(modelMatrix * instanceMatrix) * objectNormal);`),He.fragmentShader=He.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vNW;
float hsh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`).replace("#include <map_fragment>",`#include <map_fragment>
  vec3 nW = normalize(vNW);
  float roofF = step(0.5, nW.y);
  float u = abs(nW.x) > 0.5 ? vWP.z : vWP.x;
  vec2 cell = vec2(floor(u / 3.0), floor(vWP.y / 3.6));
  vec2 f = vec2(fract(u / 3.0), fract(vWP.y / 3.6));
  float win = step(0.1, f.x) * step(f.x, 0.9) * step(0.18, f.y) * step(f.y, 0.86) * (1.0 - roofF);
  float lit = step(0.8, hsh(cell + floor(vWP.xz / 40.0))) * win;
  vec3 frameC = vec3(0.7, 0.68, 0.65);
  vec3 glassC = mix(vec3(0.16, 0.22, 0.28), vec3(0.42, 0.5, 0.58), smoothstep(0.0, 260.0, vWP.y) * 0.6 + hsh(cell) * 0.25);
  diffuseColor.rgb = mix(mix(frameC, glassC, win), vec3(0.32, 0.31, 0.3), roofF);
  vec3 litC = lit * vec3(1.0, 0.78, 0.48) * 0.55;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += litC;`)};const te=fl(42),be=420,De=new zr(new $n(1,1,1),R,be),Re=new Ft,Ce=new xr,Fe=new ft;let rt=0;for(;rt<be;){const He=te()*Math.PI*2,It=60+Math.pow(te(),.8)*1600,at=Math.cos(He)*It,Ht=Math.sin(He)*It,jt=20+te()*30,st=20+te()*30,_t=It<260;let Gt=_t?25+te()*120:50+te()*190;if(te()<(_t?.05:.1)&&(Gt*=1.7),Ce.setFromAxisAngle(new O(0,1,0),Math.round(te()*4)*(Math.PI/2)),Re.compose(new O(at,Gt/2-.25,Ht),Ce,new O(jt,Gt,st)),De.setMatrixAt(rt,Re),Fe.setHSL(.07+te()*.06,.1+te()*.08,.45+te()*.35),De.setColorAt(rt,Fe),rt+=1,rt<be&&te()<.35){const kn=Gt*(.12+te()*.2);Re.compose(new O(at,Gt+kn/2-.25,Ht),Ce,new O(jt*.6,kn,st*.6)),De.setMatrixAt(rt,Re),De.setColorAt(rt,Fe),rt+=1}}g.add(De)}const _=new Jt;r.add(_);{const R=d.concrete,te=new zr(new $n(24,.3,12-Oi),R,49),be=new zr(new $n(24,.3,Oi+12),b(R),49),De=new Ft;for(let st=0;st<49;st+=1){const _t=Wt+st*Eo-.15;De.makeTranslation(0,_t,(12+Oi)/2),te.setMatrixAt(st,De),De.makeTranslation(0,_t,(Oi-12)/2),be.setMatrixAt(st,De)}_.add(te,be);const Re=new zr(new $n(.6,Ye-Wt-.6,.6),d.concrete,6);[[-6,8],[0,8],[6,8],[-6,5],[6,5],[0,5]].forEach(([st,_t],Gt)=>{De.makeTranslation(st,(Ye+Wt)/2-.3,_t),Re.setMatrixAt(Gt,De)}),_.add(Re);const Ce=ex(5,.16);Ce.repeat.set(6,22);const Fe=tx(Ce);Fe.wrapS=Fe.wrapT=As,Fe.repeat.set(6,22);const rt=new St({map:Ce,emissiveMap:Fe,emissive:16777215,emissiveIntensity:.5,metalness:.75,roughness:.16}),He=Ye-Wt,It=(Ye+Wt)/2,at=(st,_t,Gt,kn,ji)=>{const Sr=new ht(new En(st,He),_t);return Sr.position.set(Gt,It,kn),Sr.rotation.y=ji,_.add(Sr),Sr};at(24,rt,0,12,0),at(24,rt,12,0,Math.PI/2),at(24,rt,-12,0,-Math.PI/2);const Ht=at(24,b(rt),0,-12,Math.PI);Ht.material.side=On,[[-12,-12],[12,-12],[-12,12],[12,12]].forEach(([st,_t])=>re(.5,He+1.2,.5,_t<0?b(d.brushed):d.brushed,st,It+.6,_t,_,{cast:!1}));const jt=(st,_t,Gt,kn)=>{const ji=new ht(new En(st,Wt),d.glass);ji.position.set(_t,Wt/2,Gt),ji.rotation.y=kn,_.add(ji)};jt(24,0,12,0),jt(24,12,0,Math.PI/2),jt(24,-12,0,-Math.PI/2),re(24,Wt,.3,b(d.wall),0,Wt/2,-12,_,{cast:!1});for(let st=-12;st<=12;st+=3)re(.12,Wt,.12,d.dark,st,Wt/2,12,_,{cast:!1});re(24.4,.6,24.4,d.dark,0,Wt-.1,0,null)}const E=new Jt;r.add(E),re(24,.2,24,d.stone,0,-.1,0,E,{cast:!1}),re(24,.05,9,d.wall,0,Wt-.32,7.5,E,{cast:!1});for(let R=0;R<4;R+=1)re(3.2,.03,.5,d.lampWarm,-7+R*4.6,Wt-.355,6,E,{cast:!1});[[-6,3.6,6.5],[-1.5,3.6,8.5],[4,3.6,7]].forEach(([R,te,be])=>{const De=new dr(16767400,16,16,1.4);De.position.set(R,te,be),E.add(De)});{const R=new jf(16769725,40,10,.75,.6,1.3);R.position.set(-5.4,4,6),R.target.position.set(-5.6,1.2,3.2),E.add(R,R.target)}const y=Ue.x0,w=Ue.x0+Ue.w*4,T=Ue.front-Ue.back,m=(Ue.front+Ue.back)/2;re(y+12,Wt,T,d.wood,(-12+y)/2,Wt/2,m,E),re(12-w,Wt,T,d.wood,(w+12)/2,Wt/2,m,E),re(w-y,Wt-2.35,T,d.wood,(y+w)/2,(Wt+2.35)/2,m,E);for(let R=-11;R<=11;R+=1.6)(R<y-.2||R>w+.6)&&re(.03,Wt-.4,.02,d.bronze,R,Wt/2,Ue.front+.011,E,{cast:!1});lr("PARCEL LOCKERS  ·  EVERLINK",2.6,.22,{fg:"#f5e6cf",px:52,font:600},E).position.set((y+w)/2,2.75,Ue.front+.012),lr("Lobby mailroom",1.4,.13,{fg:"#c9b79c",px:56,font:500},E).position.set((y+w)/2,2.55,Ue.front+.012),re(w-y+.3,.03,.06,d.lampWarm,(y+w)/2,2.38,Ue.front+.03,E,{cast:!1}),re(w-y+.1,Ue.rows.C,T+.02,d.dark,(y+w)/2,Ue.rows.C/2,m,E),re(w-y+.1,.14,T+.02,d.dark,(y+w)/2,Ue.rows.A+Ue.h+.07,m,E);const C={},U={};["A","B","C"].forEach(R=>{[1,2,3,4].forEach(te=>{const be=`${R}${te}`,De=y+Ue.w*(te-.5),Re=Ue.rows[R]+Ue.h/2;if(be!=="B3")re(Ue.w-.02,Ue.h-.02,T-.02,d.cell,De,Re,m,E);else{const at=new Jt;at.position.set(De,Re,m),E.add(at);const Ht=.02,jt=Ue.w-.02,st=Ue.h-.02;re(jt,Ht,T,d.cellIn,0,-st/2+Ht/2,0,at),re(jt,Ht,T,d.cellIn,0,st/2-Ht/2,0,at),re(Ht,st,T,d.cellIn,-jt/2+Ht/2,0,0,at),re(Ht,st,T,d.cellIn,jt/2-Ht/2,0,0,at),re(jt-.1,.012,.03,d.lampWarm,0,st/2-Ht-.008,T/2-.06,at,{cast:!1});const _t=new dr(16766624,1.2,1.4,1.5);_t.position.set(0,st/2-.08,.1),at.add(_t);const Gt=Ke.floor-Re;[-.13,.13].forEach(kn=>re(.62,Gt+st/2-Ht,.08,d.brushed,0,(-st/2+Ht+Gt)/2,Ke.z-m+kn,at)),U.clamps=[-1,1].map(kn=>re(.05,.035,.36,d.steel,kn*.28,Gt+.03,Ke.z-m,at)),U.light=Br(.018),U.light.position.set(jt/2-.05,Gt+.05,T/2-.05),at.add(U.light),U.group=at}const Ce=new Jt;Ce.position.set(De+Ue.w/2-.03,Re,Ue.front+.016),E.add(Ce);const Fe=re(Ue.w-.06,Ue.h-.06,.03,d.door,-.8899999999999999/2,0,0,Ce);re(.012,.16,.02,d.bronze,-.8899999999999999+.06,0,.022,Ce),[-.2,.2].forEach(at=>re(.02,.06,.02,d.bronze,.005,at,0,Ce)),lr(be,.11,.06,{fg:"#e9d6b6",px:200,font:700},Ce).position.set(-.12,Ue.h/2-.09,.017),C[be]={pivot:Ce,door:Fe};const He=re(Ue.w-.08,Ue.h-.08,.02,d.hatch,De,Re,Ue.back-.012,E);be==="B3"&&(U.hatch=He);const It=lr(be,.1,.055,{fg:"#20262b",px:200,font:700},E);It.position.set(De-.3,Re+Ue.h/2-.1,Ue.back-.024),It.rotation.y=Math.PI})});for(let R=0;R<=4;R+=1)re(.025,Ue.h*3,.03,d.bronze,y+R*Ue.w,Ue.rows.C+Ue.h*1.5,Ue.front+.012,E,{cast:!1});for(let R=0;R<=3;R+=1)re(w-y,.025,.03,d.bronze,(y+w)/2,Ue.rows.C+R*Ue.h,Ue.front+.012,E,{cast:!1});const F=new Jt;F.position.set(w+.3,0,Ue.front+.07),E.add(F),re(.36,1.9,.14,d.dark,0,.95,0,F);const G=document.createElement("canvas");G.width=256,G.height=192;const I=new eu(G);I.colorSpace=In;const H=new ht(new En(.28,.21),new ys({map:I}));H.position.set(0,1.45,.072),F.add(H);const $=new ht(new En(.16,.1),new St({color:724754,emissive:1357990,emissiveIntensity:1}));$.position.set(0,1.18,.072),F.add($);let V="";const ae=R=>{if(R===V)return;V=R;const te=G.getContext("2d");te.fillStyle=R==="ok"?"#06281d":R==="bad"?"#2a0b0b":"#0b1418",te.fillRect(0,0,256,192),te.fillStyle=R==="ok"?"#4ade80":R==="bad"?"#f87171":"#5eead4",te.font="700 26px Inter, system-ui, sans-serif",te.textAlign="center",te.fillText("EVERLINK",128,46),te.font="600 24px Inter, system-ui, sans-serif",te.fillText(R==="ok"?"Pass accepted":R==="bad"?"Pass rejected":"Scan pickup pass",128,104),te.font="500 20px Inter, system-ui, sans-serif",te.fillStyle="#cbd5e1",te.fillText(R==="ok"?"Opening locker B3":R==="bad"?"All doors locked":"or enter the code",128,146),I.needsUpdate=!0};ae("idle");const X=(R,te)=>{Bi(.32,.6,d.dark,R,.3,te,E);const be=new ht(new Aa(.5,1),d.plant);be.position.set(R,1,te),be.castShadow=!0,E.add(be)};X(-10.6,4.1),X(-1.8,4.1),X(10.5,10.8),re(2.2,.42,.55,d.wood,-5.5,.21,7.8,E),re(2.4,.06,.6,d.dark,-5.5,.45,7.8,E),[2.2,4.6,7].forEach(R=>{re(1.4,2.6,.04,d.brushed,R,1.3,Ue.front+.02,E),re(.02,2.6,.05,d.dark,R,1.3,Ue.front+.03,E)}),re(8.4,.05,2.3,d.service,-6.1,3,1.45,E,{cast:!1}),re(.1,3,2.3,d.service,-10.3,1.5,1.45,E),re(.1,3,2.3,d.service,-1.95,1.5,1.45,E),re(6,.04,.12,d.lampCool,-6,2.96,1.4,E,{cast:!1});{const R=new dr(15134719,7,8,1.5);R.position.set(-5.5,2.7,1),E.add(R)}{const R=new dr(15134719,1.2,5,1.5);R.position.set(-8,2.4,.6),E.add(R)}const j=Xi-.5,ne=zi+.55;re(ne-j,.1,.24,d.brushed,(j+ne)/2,Un-bi-.05,Nn,E),re(ne-j,.015,.02,d.tealDim,(j+ne)/2,Un-bi-.03,Nn-.125,E,{cast:!1});for(let R=j+.3;R<ne;R+=1.4)re(.08,Un-bi-.1,.08,d.brushed,R,(Un-bi-.1)/2,Nn,E);re(.9,.04,.7,d.dark,zi,Un-bi-.12,Nn,E);const we=Br(.035);we.position.set(zi+.42,Un+.45,Nn-.3),E.add(we),re(.03,.45,.03,d.brushed,zi+.42,Un+.2,Nn-.3,E);const qe=lr("INSPECTION BAY",.7,.09,{fg:"#fbbf24",px:58,font:700,bg:"rgba(20,20,20,0.85)"},E);qe.position.set(zi,2.05,Ue.back-.03),qe.rotation.y=Math.PI;function Y(R){const te=new Jt;re(.72,bi,.52,d.graphite,0,-bi/2,0,te),[-1,1].forEach(Ce=>re(.66,.035,.025,d.brushed,0,.0175,Ce*.25,te));const be=[-1,1].map(Ce=>{const Fe=re(.4,.03,.04,d.steel,0,.03,Ce*.25,te);return Fe.userData.sz=Ce,Fe});re(.72,.012,.012,d.teal,0,-bi+.01,.262,te,{cast:!1});const De=Br(.02);De.position.set(.37,-.02,.26),te.add(De);let Re=null;return R&&(Re=re(.5,.012,.4,d.steel,0,-.006,0,te)),{g:te,clamps:be,light:De,fork:Re}}const le=new Jt;r.add(le),re(24,.5,12-Oi,d.deck,0,Ye-.25,(12+Oi)/2,le,{cast:!1}),re(24,.5,12+Oi,b(d.deck),0,Ye-.25,(Oi-12)/2,le,{cast:!1});const Pe=(R,te,be,De,Re)=>{const Ce=new ht(new En(R,1.1),Re?b(d.glass):d.glass);Ce.position.set(te,Ye+.55,be),Ce.rotation.y=De,le.add(Ce);const Fe=re(R,.05,.08,Re?b(d.steel):d.steel,te,Ye+1.12,be,le);Fe.rotation.y=De};Pe(24,0,11.9,0,!1),Pe(24,11.9,0,Math.PI/2,!1),Pe(24,-11.9,0,Math.PI/2,!1),Pe(24,0,-11.9,0,!0);const Xe=Wi(1024,1024,(R,te)=>{const be=te/2;R.clearRect(0,0,te,te),R.fillStyle="rgba(38,42,46,0.92)",R.beginPath(),R.arc(be,be,be-4,0,Math.PI*2),R.fill(),R.strokeStyle="#e8e4dc",R.lineWidth=16,R.beginPath(),R.arc(be,be,be-40,0,Math.PI*2),R.stroke(),R.strokeStyle="#2dd4bf",R.lineWidth=8,R.setLineDash([40,28]),R.beginPath(),R.arc(be,be,be-90,0,Math.PI*2),R.stroke(),R.setLineDash([]),R.fillStyle="#e8e4dc",R.font="700 70px Inter, system-ui, sans-serif",R.textAlign="center",R.fillText("EVERLINK · SHARED STATION",be,te-150)}),me=new ht(new wa(2.4,64),new St({map:Xe,transparent:!0,roughness:.7}));me.rotation.x=-Math.PI/2,me.position.set(Me[0],Ye+.006,Me[2]),me.receiveShadow=!0,le.add(me),[[4,10.6],[7,10.6],[10,10.6],[10.6,7],[10.6,4]].forEach(([R,te])=>{re(2.2,.55,.8,d.graphite,R,Ye+.275,te,le);const be=new ht(new Aa(.55,1),d.plant);be.scale.set(1.8,.7,.6),be.position.set(R,Ye+.85,te),be.castShadow=!0,le.add(be)}),[[-3.5,5.5],[1.5,5.5],[3.5,-.5],[-3.6,-1.6]].forEach(([R,te])=>{Bi(.07,.9,d.dark,R,Ye+.45,te,le,12),re(.12,.08,.12,d.lampWarm,R,Ye+.92,te,le,{cast:!1})}),re(7,2.6,5,b(d.concrete),6.5,Ye+1.3,-7.5,le);for(let R=0;R<6;R+=1)re(.06,2,.05,b(d.brushed),3.4+R*1.2,Ye+1.3,-4.98,le,{cast:!1});[[-7,-8],[-4.5,-8]].forEach(([R,te])=>{Bi(.9,1.3,b(d.brushed),R,Ye+.65,te,le,24)}),re(1.2,.04,1.2,d.dark,Me[0]+2.6,Ye+.02,Me[2]+2.6,le);const Ve=-8.1,Ot=Me[0]+.45;re(Ot-Ve,.12,.24,d.brushed,(Ve+Ot)/2,gs-.06,Me[2],le),re(Ot-Ve,.015,.02,d.teal,(Ve+Ot)/2,gs-.04,Me[2]+.125,le,{cast:!1}),[-4.9,-3.3,-1.75,-.6].forEach(R=>{re(.1,gs-.12-Ye,.1,d.brushed,R,(gs-.12+Ye)/2,Me[2],le),re(.3,.02,.3,d.dark,R,Ye+.01,Me[2],le)});const xe=new Jt;le.add(xe);const mt=-10.2,ct=-5.6,Ze=1,At=3,ut=1.8,zt=(mt+ct)/2,Tt=ct-mt;re(Tt+.1,.1,At-Ze+.1,d.graphite,zt,Ye+ut-.05,2,xe),re(Tt,.35,.06,d.graphite,zt,Ye+.175,At,xe),re(Tt,.35,.06,d.graphite,zt,Ye+ut-.275,At,xe),re(Tt,.35,.06,d.graphite,zt,Ye+.175,Ze,xe),re(Tt,.35,.06,d.graphite,zt,Ye+ut-.275,Ze,xe);const _n=new ht(new En(Tt,ut-.8),d.smoke);_n.position.set(zt,Ye+.35+(ut-.8)/2,At),xe.add(_n);const $t=_n.clone();$t.position.z=Ze,xe.add($t);for(let R=mt;R<=ct+.01;R+=Tt/4)re(.06,ut,.08,d.graphite,R,Ye+ut/2,At,xe),re(.06,ut,.08,d.graphite,R,Ye+ut/2,Ze,xe);re(.08,ut,At-Ze,d.graphite,mt,Ye+ut/2,2,xe),re(.08,.35,At-Ze,d.graphite,ct,Ye+.175,2,xe),re(.08,ut-1,At-Ze,d.graphite,ct,Ye+1+(ut-1)/2,2,xe),re(.08,.65,.55,d.graphite,ct,Ye+.675,Ze+.275,xe),re(.08,.65,.55,d.graphite,ct,Ye+.675,At-.275,xe),re(.02,.02,.9,d.teal,ct+.05,Ye+1.02,2,xe,{cast:!1}),re(Tt*.6,.02,.02,d.teal,zt+.4,Ye+ut-.12,At+.045,xe,{cast:!1}),lr("EVERLINK  ROOFTOP STATION",1.6,.12,{fg:"#cfe9e5",px:50,font:700},xe).position.set(zt-.6,Ye+ut-.27,At+.035);{const R=new dr(14090232,2.2,3.5,1.5);R.position.set(-7.6,Ye+1.4,2),xe.add(R)}const cn=ke.x+.46,J=hn-.36;re(J-cn,.04,.5,d.dark,(cn+J)/2,Ct-.03,Me[2],xe);for(let R=cn+.06;R<J;R+=.12){const te=Bi(.018,.48,d.steel,R,Ct-.018,Me[2],xe,10);te.rotation.x=Math.PI/2}re(.08,.6,.06,d.graphite,hn,Ct+.3,Me[2]-.33,xe),re(.08,.6,.06,d.graphite,hn,Ct+.3,Me[2]+.33,xe),re(.8,.06,.72,d.graphite,hn,Ct+.62,Me[2],xe),re(.6,.012,.05,d.tealDim,hn,Ct+.585,Me[2],xe,{cast:!1});const P=new ht(new En(.012,.56),d.beam);P.position.set(hn,Ct+.3,Me[2]);const $e=new ht(new En(.62,.56),d.beam.clone());$e.material.opacity=.18,$e.rotation.y=Math.PI/2,$e.position.set(hn,Ct+.3,Me[2]);const Ae=new Jt;Ae.add(P,$e),xe.add(Ae);const je=Br(.025);je.position.set(hn+.42,Ct+.62,Me[2]+.37),xe.add(je);const se=re(.04,.55,.62,d.brushed,ke.x+.62,Ct+.28,Me[2],xe),dt=Y(!1);le.add(dt.g);const Te=new Jt;r.add(Te);const ze=Ye+1.7;{const R=ke.w,te=(Ce,Fe,rt,He)=>{const It=new ht(new En(Ce,ze),d.glass);It.position.set(Fe,ze/2,rt),It.rotation.y=He,Te.add(It)};te(R,ke.x,ke.z-R/2,0),te(R,ke.x,ke.z+R/2,0),te(R,ke.x-R/2,ke.z,Math.PI/2),te(R,ke.x+R/2,ke.z,Math.PI/2),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([Ce,Fe])=>re(.05,ze,.05,d.brushed,ke.x+Ce*R/2,ze/2,ke.z+Fe*R/2,Te,{cast:!1})),[-1,1].forEach(Ce=>re(.03,ze,.04,d.steel,ke.x,ze/2,ke.z+Ce*(R/2-.08),Te,{cast:!1}));const be=new zr(new $n(R+.06,.05,.05),d.tealDim,98),De=new Ft;let Re=0;for(let Ce=0;Ce<49;Ce+=1){const Fe=Wt+Ce*Eo+.05;De.makeTranslation(ke.x,Fe,ke.z-R/2-.01),be.setMatrixAt(Re++,De),De.makeTranslation(ke.x,Fe,ke.z+R/2+.01),be.setMatrixAt(Re++,De)}Te.add(be)}const A=re(.04,.55,.62,d.brushed,ke.x+.62,Dn+.28,ke.z,Te);{const R=ke.x+.46,te=Xi-.36;re(te-R,.04,.5,d.dark,(R+te)/2,Dn-.03,ke.z,Te)}re(1.4,Dn-.07,1.4,d.dark,ke.x,(Dn-.07)/2-.15,ke.z,Te);const x=new Jt;Te.add(x),re(.92,.06,.78,d.graphite,0,-.03,0,x),[-1,1].forEach(R=>{re(.05,.72,.05,d.brushed,-.42,.36,R*.36,x),re(.05,.72,.05,d.brushed,.42,.36,R*.36,x)}),re(.92,.05,.78,d.graphite,0,.74,0,x),re(.92,.012,.012,d.teal,0,-.05,.395,x,{cast:!1});const B=[-1,1].map(R=>{const te=re(.4,.03,.04,d.steel,0,.03,R*.25,x);return te.userData.sz=R,te}),oe=Br(.022);oe.position.set(.44,.7,.39),x.add(oe);{const R=new dr(6220500,2.5,3,1.6);R.position.set(0,.6,0),x.add(R)}const ee=Bi(.012,1,d.steel,0,0,0,Te,6),ue=Y(!0);E.add(ue.g);const ie=new Jt;r.add(ie);const Z={};{const{L:R,H:te,D:be}=To,De=.03,Re=.03,Ce=te-Re,Fe=d.graphite;yi(R,De,be,.012,Fe,0,Re+De/2,0,ie),yi(R,De,be,.012,Fe,0,te-De/2,0,ie),yi(R,Ce,De,.012,Fe,0,Re+Ce/2,-be/2+De/2,ie),[-1,1].forEach(_t=>yi(.06,Ce,be,.02,Fe,_t*(R/2-.03),Re+Ce/2,0,ie)),yi(R,.045,De,.01,Fe,0,te-.0225,be/2-De/2,ie),yi(R,.045,De,.01,Fe,0,Re+.0225,be/2-De/2,ie),re(R+.004,.012,.006,d.teal,0,te-.06,be/2+.001,ie,{cast:!1}),re(R+.004,.012,.006,d.teal,0,te-.06,-be/2-.001,ie,{cast:!1}),[-1,1].forEach(_t=>re(.006,.012,be,d.teal,_t*(R/2+.001),te-.06,0,ie,{cast:!1})),re(R-.14,.035,be-.08,d.foam,0,Re+De+.0175,.005,ie),re(R-.14,Ce-.08,.02,d.liner,0,Re+Ce/2,-be/2+De+.012,ie),[-1,1].forEach(_t=>re(.04,Ce-.1,be-.1,d.foam,_t*(R/2-.08),Re+Ce/2,0,ie)),[-.13,.13].forEach(_t=>{re(R*.82,Re,.06,d.dark,0,Re/2,_t,ie),[-1,1].forEach(Gt=>re(.02,Re*.6,.062,d.teal,Gt*R*.41,Re/2,_t,ie,{cast:!1}))}),re(.17,.016,.13,d.brushed,0,te+.008,0,ie);const rt=new Jt;rt.position.set(0,te-.045,be/2),ie.add(rt),yi(R-.06,te-Re-.09+.01,.022,.008,d.graphite,0,-.23000000000000004/2,.005,rt);const He=new St({map:j_(),roughness:.5}),It=()=>new ht(new En(.16,.08),He),at=It();at.position.set(R/2-.15,-.23000000000000004/2,.018),rt.add(at);const Ht=It();Ht.position.set(.12,Re+Ce/2,-be/2-.002),Ht.rotation.y=Math.PI,ie.add(Ht),[-1,1].forEach(_t=>{const Gt=It();Gt.scale.set(.8,.8,1),Gt.position.set(_t*(R/2+.002),Re+Ce/2,0),Gt.rotation.y=_t*Math.PI/2,ie.add(Gt)});const jt=It();jt.position.set(-.17,te+.001,0),jt.rotation.x=-Math.PI/2,ie.add(jt),Z.lid=rt;const st=new Jt;re(.34,.17,.24,d.cardboard,0,.085,0,st),re(.06,.172,.242,d.tape,0,.085,0,st,{cast:!1}),st.position.set(0,Re+De+.035,.01),ie.add(st),Z.item=st,st.traverse(_t=>{_t.material&&(_t.material=_t.material.clone(),_t.material.transparent=!0)})}const q=new Jt;r.add(q);const he={rotors:[],jaws:[]};{const R=d.dark;[-1,1].forEach(Re=>{const Ce=Bi(.022,1.15,R,0,.022,Re*.55,q,10);Ce.rotation.z=Math.PI/2,[-.36,.36].forEach(Fe=>{const rt=Bi(.018,.98,R,Fe,.5,Re*.5,q,8);rt.rotation.x=Re*.1})}),yi(.98,.25,.64,.08,d.graphite,0,1.075,0,q),yi(.62,.1,.44,.04,d.graphite,0,1.24,0,q),[-1,1].forEach(Re=>{re(.7,.04,.006,d.kestrel,0,1.08,Re*.323,q,{cast:!1});const Ce=lr("KESTREL PARCEL",.42,.05,{fg:"#f5f1ea",px:64,font:700},q);Ce.position.set(0,1.135,Re*.324),Ce.rotation.y=Re>0?0:Math.PI});const te=Wi(256,256,(Re,Ce)=>{const Fe=Ce/2,rt=Re.createRadialGradient(Fe,Fe,8,Fe,Fe,Fe);rt.addColorStop(0,"rgba(20,24,28,0.55)"),rt.addColorStop(.85,"rgba(30,34,38,0.28)"),rt.addColorStop(1,"rgba(30,34,38,0)"),Re.fillStyle=rt,Re.beginPath(),Re.arc(Fe,Fe,Fe,0,Math.PI*2),Re.fill(),Re.fillStyle="rgba(10,12,14,0.55)",Re.fillRect(Fe-6,8,12,Ce-16)});[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([Re,Ce])=>{const Fe=Re*.92,rt=Ce*.92,He=re(1.3,.06,.08,d.graphite,Fe/2,1.12,rt/2,q);He.rotation.y=-Math.atan2(rt,Fe),Bi(.075,.12,R,Fe,1.18,rt,q);const It=new ht(new Fl(.075,.01,8,24),d.teal);It.rotation.x=Math.PI/2,It.position.set(Fe,1.12,rt),q.add(It);const at=new ht(new wa(.58,40),new ys({map:te,transparent:!0,depthWrite:!1,side:On}));at.rotation.x=-Math.PI/2,at.position.set(Fe,1.255,rt),q.add(at),he.rotors.push(at)});const be=.55+To.H;re(.26,.04,.2,d.brushed,0,be+.06,0,q),[-1,1].forEach(Re=>{const Ce=new Jt;Ce.position.set(Re*.1,be+.05,0),q.add(Ce),re(.025,.05,.16,d.steel,0,-.025,0,Ce),Ce.userData.sx=Re,he.jaws.push(Ce)});const De=Br(.02);De.userData.set("ok"),De.position.set(.5,1.07,0),q.add(De)}q.traverse(R=>{R.isMesh&&(R.castShadow=!0)});const L=document.createElement("div");L.className="gl-overlay",n.appendChild(L);const Q=document.createElement("div");Q.className="gl-fade",n.appendChild(Q);const K=[];let fe=0,de=0;function ge(){const R=n.clientWidth||640,te=n.clientHeight||360;R===fe&&te===de||(fe=R,de=te,i.setSize(R,te,!1),s.aspect=R/te,s.updateProjectionMatrix())}let Le=null,it=0,ce=0,We=!0;const Je=new O;function ve(R,te=it){Le=R,it=te,ge(),q.visible=R.drone.visible,q.position.set(...R.drone.pos),q.rotation.y=R.drone.yaw,he.rotors.forEach((He,It)=>{He.rotation.z=te*.09*(It%2?1:-1)*(.3+R.drone.rotor),He.material.opacity=.35+.6*R.drone.rotor}),he.jaws.forEach(He=>{He.rotation.z=He.userData.sx*(1-R.drone.mount)*.9}),ie.position.set(...R.pod.pos),Z.lid.rotation.x=-1.95*R.pod.lid,Z.item.visible=R.pod.item;const be=R.pod.itemOut;Z.item.position.set(0,.095+.12*Math.sin(Math.min(1,be*1.4)*Math.PI/2),.01+be*1.25);const De=1-Math.max(0,(be-.55)/.45);Z.item.traverse(He=>{He.material&&(He.material.opacity=De)}),dt.g.position.set(R.tray.x,Ct+R.tray.lift,Me[2]),dt.clamps.forEach(He=>{He.position.z=He.userData.sz*(.25-.045*R.tray.clamp),He.position.y=.03+.012*R.tray.clamp}),dt.light.userData.set(R.tray.light),Ae.visible=R.scan.sweep>=0&&R.scan.sweep<=1,Ae.position.x=-.36+.72*Math.max(0,R.scan.sweep),je.userData.set(R.scan.light),se.position.y=Ct+.28+.6*R.gate.roof,A.position.y=Dn+.28+.6*R.gate.lobby,x.position.set(ke.x,R.carrier.y,ke.z),B.forEach(He=>{He.position.z=He.userData.sz*(.25-.045*R.carrier.clamp),He.position.y=.03+.012*R.carrier.clamp}),oe.userData.set(R.carrier.light);const Re=ze,Ce=R.carrier.y+.76;ee.scale.y=Math.max(.01,Re-Ce),ee.position.set(ke.x,(Re+Ce)/2,ke.z),ue.g.position.set(R.rear.x,Un,Nn),ue.fork.position.z=(Ke.z-Nn)*R.rear.fork,ue.clamps.forEach(He=>{He.position.z=He.userData.sz*(.25-.045*R.rear.clamp),He.position.y=.03+.012*R.rear.clamp}),ue.light.userData.set(R.rear.light),C.B3.pivot.rotation.y=1.85*R.b3.front,U.hatch.position.y=Ue.rows.B+Ue.h/2+.6*R.b3.rear,U.clamps.forEach((He,It)=>{He.position.x=(It?1:-1)*(.28-.035*R.b3.clamp)}),U.light.userData.set(R.b3.light),ae(R.scanner),$.material.emissive.setHex(R.scanner==="ok"?2278750:R.scanner==="bad"?15680580:1357990),$.material.emissiveIntensity=R.scanner==="idle"?.8:3.2,we.userData.set(R.bay==="hold"?"busy":R.bay);const Fe=1-.9*R.cutaway;v.forEach(He=>{He.opacity=He.userData.base*Fe,He.depthWrite=Fe>.95,He.visible=Fe>.02}),s.position.set(...R.cam.pos),s.fov=R.cam.fov,s.updateProjectionMatrix(),s.lookAt(...R.cam.target);const rt=new O(...R.cam.target);for(l.target.position.copy(rt),l.position.copy(rt).addScaledVector(u,70),l.shadow.camera.updateProjectionMatrix(),We&&(i.render(r,s),ce+=1);K.length<R.chips.length;){const He=document.createElement("div");He.className="chip3d",L.appendChild(He),K.push(He)}K.forEach((He,It)=>{const at=R.chips[It];if(!at){He.hidden=!0;return}Je.set(...at.at).project(s);const Ht=Je.z<1&&Math.abs(Je.x)<1.2&&Math.abs(Je.y)<1.2;He.hidden=!Ht,Ht&&(He.className=`chip3d ${at.kind||""}`,He.textContent!==at.text&&(He.textContent=at.text),He.style.transform=`translate(${(Je.x+1)/2*fe}px, ${(1-Je.y)/2*de}px) translate(-50%, -100%)`)}),Q.style.opacity=String(R.fade||0)}function Lt(){const R=Ed();R.drone.visible=!1,R.pod.pos=[R.tray.x,-50,Me[2]],R.cam=wd(Td),ve(R,0)}new ResizeObserver(()=>{Le&&ve(Le)}).observe(n);const Qt=Promise.resolve().then(()=>{e?.()});return{render:ve,idle:Lt,ready:Qt,resize:()=>{fe=0,Le&&ve(Le)},setDraw(R){We=R,R&&Le&&ve(Le)},inspect(){const R=Object.fromEntries(xl.map(te=>[te,C[te].pivot.rotation.y]));return{frames:ce,pod:ie.position.toArray(),camera:s.position.toArray(),doorAngles:R,canvas:[t.width,t.height]}},get canvas(){return t}}}function ix(n,e){if(!n)return;const t=n.getContext("2d"),i=25,r=Math.floor(n.width/(i+2)),s=Math.floor((n.width-r*i)/2);t.fillStyle="#ffffff",t.fillRect(0,0,n.width,n.height);let a=0;for(const l of String(e))a=a*31+l.charCodeAt(0)>>>0;const o=()=>(a=a*1664525+1013904223>>>0,a/4294967296),c=(l,u)=>l<7&&u<7||l>=i-7&&u<7||l<7&&u>=i-7;t.fillStyle="#0b1114";for(let l=0;l<i;l+=1)for(let u=0;u<i;u+=1)c(u,l)||o()<.48&&t.fillRect(s+u*r,s+l*r,r,r);[[0,0],[i-7,0],[0,i-7]].forEach(([l,u])=>{t.fillStyle="#0b1114",t.fillRect(s+l*r,s+u*r,7*r,7*r),t.fillStyle="#ffffff",t.fillRect(s+(l+1)*r,s+(u+1)*r,5*r,5*r),t.fillStyle="#0b1114",t.fillRect(s+(l+2)*r,s+(u+2)*r,3*r,3*r)}),e==="retired"&&(t.fillStyle="rgba(255,255,255,0.75)",t.fillRect(0,0,n.width,n.height),t.strokeStyle="#ef4444",t.lineWidth=6,t.beginPath(),t.moveTo(10,10),t.lineTo(n.width-10,n.height-10),t.stroke())}let pt=ud(),si="",fn="idle",Ie=null,Mo="none",nn="hidden",Ji="",ii="",Gr=null,Qi="";const rx=window.matchMedia?.("(prefers-reduced-motion: reduce)");let Ra=!!rx?.matches;const _u=[{id:"clash",label:"Slot clash",run:Tu,hint:"Two carriers want 10:00"},{id:"medical",label:"Urgent medical delivery",run:wu,hint:"A medical parcel needs the next slot"},{id:"wind",label:"Wind closure",run:Ru,hint:"High wind closes the roof 10:00 to 10:45"},{id:"roomFull",label:"Package room full",run:Cu,hint:"No shelves left for new deliveries"}],sx={held:"Held",rescheduled:"Rescheduled",prioritized:"Prioritized",info:"Note"},ax={confirmed:"Confirmed",held:"Held",rescheduled:"Rescheduled",priority:"Priority"},ox={roof:"Rooftop station · Roof",scan:"Rooftop station · Scan and weigh",elevator:"Freight elevator",room:"Package room · Lobby"},lx=n=>["approach","brake","hover","descent","touchdown","ascent","departure"].includes(n)?"Rooftop station · Roof":["cradle-align","station-latch","aircraft-release"].includes(n)?"Rooftop station · Transfer close-up":["intake","scan","verify"].includes(n)?"Rooftop intake · Enclosed":["carrier-arrive","load-carrier","shaft-lock"].includes(n)?"Shaft head · Roof":n==="shaft-travel"?"Building cutaway · Enclosed shaft":["shaft-align","shaft-unload","rear-transfer","rear-insert","rear-close","retrieve","recovery-close","stow","inspection"].includes(n)?"Service side · Behind the lockers":"Lobby · Parcel lockers";document.querySelector("#app").innerHTML=`
  <header class="top">
    <div class="brand"><span class="logo" aria-hidden="true"></span>EVERLINK</div>
    <div class="top-meta"><strong>${ur.name}</strong><span>${ur.description} · ${ur.apartments} apartments</span></div>
    <div class="tag">Building owner demo · v3</div>
  </header>

  <section class="experience" aria-label="Interactive walkthrough">
    <div class="stage-wrap">
      <div class="stage-box">
        <div id="stage3d" class="stage stage3d" data-testid="stage3d"></div>
        <div id="stage" class="stage hidden" style="--ar:${Vn.w}/${Vn.h}"></div>
        <div class="hud hud-top">
          <span id="hud-scene" class="hud-chip">Rooftop station · Roof</span>
          <span id="hud-replay" class="hud-chip replay hidden">Replay · no new notifications or counts</span>
          <span id="hud-journey" class="hud-chip ghost">Choose a journey</span>
        </div>
        <div class="gauge" aria-hidden="true">
          <span class="g-lbl g-roof">Roof</span>
          <div class="g-shaft"><span id="gauge-dot" class="g-dot"></span></div>
          <span class="g-lbl g-lobby">Lobby</span>
          <span id="gauge-floor" class="g-floor" data-testid="gauge-floor">Roof</span>
        </div>
        <aside id="phone" class="phone hidden" aria-label="Recipient's phone (simulated)" data-testid="phone"></aside>
      </div>
      <div class="caption" aria-live="polite">
        <div class="cap-head"><span id="step-count" class="step-count">Welcome</span><span id="verified" class="verified hidden">✓ ID, fit, weight and lid checked</span></div>
        <h2 id="step-title" class="step-title">One shared rooftop station. Fully automated to the lobby locker.</h2>
        <p id="step-text" data-testid="step-text">Run a delivery to follow FlyPod FP-0937 from the aircraft to locker B3, or run a return.</p>
        <p id="notice" class="notice hidden" role="alert" data-testid="notice"></p>
        <div id="actions3d" class="actions3d" data-testid="actions3d"></div>
        <ol id="pips" class="pips" aria-hidden="true"></ol>
      </div>
    </div>
    <div class="controls" role="toolbar" aria-label="Walkthrough controls">
      <div class="journeys">
        <button id="start-delivery" class="journey">Run a delivery</button>
        <label class="fault-pick">Simulate
          <select id="fault" aria-label="Simulate a fault">${Object.entries(jr).map(([n,e])=>`<option value="${n}">${e.label}</option>`).join("")}</select>
        </label>
        <button id="start-return" class="journey">Run a return</button>
      </div>
      <div class="actions">
        <button id="pause3d" class="d-only" disabled>Pause</button>
        <button id="replay3d" class="d-only" disabled>↺ Replay</button>
        <button id="skip3d" class="d-only" disabled>Skip to next stop</button>
        <button id="replay" class="r-only" disabled>↺ Replay</button>
        <button id="skip" class="r-only" disabled>Skip animation</button>
        <button id="next-step" class="primary r-only" disabled>Next step →</button>
        <label class="motion"><input id="reduce" type="checkbox" ${Ra?"checked":""} /> Reduce motion</label>
        <button id="reset" class="reset">Reset demo</button>
      </div>
    </div>
  </section>

  <main class="panels">
    <section class="card" aria-labelledby="sched-h">
      <h2 id="sched-h">Shared rooftop station schedule</h2>
      <p class="sub">Today, 15-minute landing slots. The demo clock reads 09:40, so earlier slots have already flown.</p>
      <ul class="legend">${Object.values(ml).map(n=>`<li><span class="dot" style="--c:${n.color}"></span>${n.name}</li>`).join("")}</ul>
      <ol id="schedule" class="schedule"></ol>
    </section>

    <div class="col">
      <section class="card" aria-labelledby="rec-h">
        <h2 id="rec-h">FlyPod delivery record</h2>
        <p class="sub">Simulated system state. It changes only when the event happens on screen. The pod carries only its anonymous ID, never the recipient's name or pass.</p>
        <dl class="stats record">
          <div><dt>Delivery</dt><dd id="r-status" data-testid="r-status">Not started</dd></div>
          <div><dt>FlyPod ${Wr} is at</dt><dd id="r-where" data-testid="r-where">-</dd></div>
          <div><dt>FlyPod condition</dt><dd id="r-pod" data-testid="r-pod">-</dd></div>
          <div><dt>Locker</dt><dd id="r-locker" data-testid="r-locker">-</dd></div>
          <div><dt>Pickup pass</dt><dd id="r-pass" data-testid="r-pass">-</dd></div>
          <div><dt>Notifications sent</dt><dd id="r-notes" data-testid="r-notes">0</dd></div>
        </dl>
      </section>

      <section class="card" aria-labelledby="sc-h">
        <h2 id="sc-h">Try a scenario</h2>
        <p class="sub">Each one changes the schedule and explains what Everlink decided. Scenarios stack until you reset.</p>
        <p id="sc-paused" class="sub paused hidden">Scenarios are paused while a journey is running. Finish it or reset the demo.</p>
        <div class="scenarios">
          ${_u.map(n=>`<button class="scenario" data-scenario="${n.id}"><strong>${n.label}</strong><span>${n.hint}</span></button>`).join("")}
        </div>
      </section>

      <section class="card" aria-labelledby="log-h">
        <h2 id="log-h">What Everlink decided, and why</h2>
        <ul id="log" class="log" aria-live="polite"></ul>
      </section>

      <section class="card" aria-labelledby="earn-h">
        <div class="earn-head">
          <h2 id="earn-h">Illustrative earnings</h2>
          <button id="earn-toggle" aria-expanded="false" aria-controls="earn-body">Show illustrative earnings</button>
        </div>
        <div id="earn-body" class="hidden">
          <p class="sub">A billable transaction here means one completed delivery (collected by the recipient) or one verified return. The fee and share are assumptions for discussion, not offers.</p>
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

      <dl class="stats card">
        <div><dt>Package room (returns)</dt><dd id="room-count"></dd></div>
        <div><dt>Billable transactions this session</dt><dd id="billable" data-testid="billable"></dd></div>
      </dl>
    </div>
  </main>
  <footer>Everlink demo v3 · Halden Tower, all carriers, recipients, codes and figures are fictional · FlyPod hardware, the recipient app and the checks are simulated concepts, not established performance · not an offer
    <span class="build" data-testid="build-id">Build 4614cd2</span></footer>
`;const pe=n=>document.querySelector(n),yo=n=>n.toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:2,maximumFractionDigits:2}),is=pe("#stage"),zl=pe("#stage3d"),Is=th(is,{gaugeDot:document.querySelector("#gauge-dot"),onScene:n=>{fn==="return"&&(pe("#hud-scene").textContent=ox[n])}}),cd=is.querySelector(".world"),Hl=()=>{const n=is.clientWidth/Vn.w||1;cd.style.transform=`scale(${n})`,cd.style.setProperty("--inv",String(1/n))};new ResizeObserver(Hl).observe(is);Hl();const Ai=nx(zl);function Gl(n){zl.classList.toggle("hidden",n!=="3d"),is.classList.toggle("hidden",n!=="2d"),n==="2d"&&Hl(),n==="3d"&&Ai?.resize()}function cx(){if(!Ie)return{reduced:Ra};const n=Ie.fault!=="none"&&!Ie.resolved.includes(Ie.fault)?Ie.fault:null;return{reduced:Ra,hold:n,shaftBusy:Ie.fault==="shaft-busy"}}const dx=(n,e,t)=>n.reduce((i,r)=>i+Yi[r].ms,0)+(e?Yi[e].ms*t:0),Pt=Ch({onFrame:({history:n,current:e,p:t,replaying:i})=>{if(fn!=="delivery"||!Ai)return;if(!e&&!n.length){Ai.idle(),Gr=null;return}const r=Ah(n,e,t,cx());Gr={s:r,current:e,p:t,history:n},Ai.render(r,dx(n,e,t)),pe("#gauge-dot").style.top=`${(r.gauge*100).toFixed(2)}%`,pe("#gauge-floor").textContent=r.floor,pe("#hud-replay").classList.toggle("hidden",!i),e!==Qi&&(Qi=e,pe("#hud-scene").textContent=lx(e),Ds())},onMilestone:n=>{if(!Ie)return;const e=ph(Ie,n);return e.notified&&(nn="notification",Ji=""),e.collected&&(pt.billable+=1),Ie.finished&&(pt.deliveryActive=!1),(e.changed||e.stop)&&pn(),e.stop?"stop":void 0},onStatus:(n,e)=>{n==="segment-end"&&(ii=e,e==="unlock"&&(nn="open"),(e==="leave"||e==="reject")&&(nn="pass"),e==="collect"&&(nn="done")),Ds()}});function ux(){return Qi?Yi[Qi].stage:"dock"}function dd(n){const e=ml[n.carrier],t=n.type==="pickup"?"Return pickup":n.medical?"Urgent medical delivery":"Delivery";return`<div class="bk ${n.status}" style="--c:${e.color}"><span class="dot"></span><span class="who">${e.name}</span><span class="what">${t}</span><span class="st">${ax[n.status]}</span>${n.note?`<span class="note">${n.note}</span>`:""}</div>`}function hx(){const n=Yn.map((t,i)=>{const r=pt.bookings.filter(c=>c.slot===i),s=pt.closedSlots.includes(i),a=r.map(dd).join(""),o=s?'<div class="closed">Closed: wind</div>':r.length?"":'<div class="free">Open</div>';return`<li class="${i<bs?"past":""} ${s?"is-closed":""}"><time>${t}</time><div class="slot">${o}${a}</div></li>`}),e=pt.bookings.filter(t=>t.status==="held"&&t.slot<0);e.length&&n.push(`<li class="held-row"><time>Waiting</time><div class="slot">${e.map(dd).join("")}</div></li>`),pe("#schedule").innerHTML=n.join("")}function fx(){pe("#log").innerHTML=pt.log.length?pt.log.map(n=>`<li class="${n.kind}"><span class="kind">${sx[n.kind]}</span><p>${n.text}</p><p class="why"><strong>Why:</strong> ${n.why}</p></li>`).join(""):'<li class="empty">Nothing has happened yet. Try a scenario.</li>'}function px(){const n=pe("#pips");if(fn==="delivery"&&Ie){const i=bo.findIndex(s=>s.id===ux()),r=Ie.finished;n.innerHTML=bo.map((s,a)=>`<li class="${r||a<i?"done":a===i?"now":""}" title="${s.label}"></li>`).join("");return}if(fn!=="return"||!pt.flow){n.innerHTML="";return}const e=pt.flow,t=md(e.kind);n.innerHTML=Array.from({length:t},(i,r)=>`<li class="${r<e.step||r===e.step&&e.phase==="completed"?"done":r===e.step?"now":""}"></li>`).join("")}const cr=(n,e,t="")=>`<button id="${n}" class="${t}">${e}</button>`;function mx(){const n=pe("#actions3d");if(fn!=="delivery"||!Ie||Pt.replaying){n.innerHTML="";return}const e=Pt.status,t=[];e==="held"&&Ie.hold?.resolvable&&t.push(cr("resolve",Ie.hold.resolve,"primary")),e==="waiting"&&(Ie.status==="ready"&&(ii==="inbound"||ii==="leave"||ii==="reject")&&(t.push(cr("present","Present pickup pass at the scanner","primary")),t.push(cr("wrong-pass","Try a pass for another delivery"))),ii==="unlock"&&(t.push(cr("take","Take the item","primary")),t.push(cr("leave","Close the door without taking it"))),ii==="collect"&&Ie.podState==="awaiting-inspection"&&t.push(cr("inspect","Record inspection: passed","primary")),Ie.status==="collected"&&ii!=="collect"&&t.push(cr("present","Present the pass again"))),n.innerHTML=t.join(""),n.querySelector("#resolve")?.addEventListener("click",Mx),n.querySelector("#present")?.addEventListener("click",()=>pl(Xr)),n.querySelector("#wrong-pass")?.addEventListener("click",()=>pl(Md)),n.querySelector("#take")?.addEventListener("click",()=>{Pt.status==="waiting"&&(nn="hidden",Pt.play("collect"),pn())}),n.querySelector("#leave")?.addEventListener("click",()=>{Pt.status==="waiting"&&Pt.play("leave"),pn()}),n.querySelector("#inspect")?.addEventListener("click",()=>{_h(Ie)&&pn()})}function gx(){const n=pe("#phone"),e=!!(fn==="delivery"&&Ie&&nn!=="hidden"&&!Pt.replaying);if(n.classList.toggle("hidden",!e),!e)return;n.dataset.view=nn;const t='<div class="ph-bar"><span>09:47</span><span>Everlink</span></div>';nn==="notification"?n.innerHTML=`${t}<div class="ph-note" data-testid="notification"><div class="ph-app">EVERLINK · now</div><strong>Your package is ready for pickup</strong><span>Halden Tower · Lobby mailroom</span><button id="ph-view" class="primary">View pickup pass</button></div>`:nn==="pass"||nn==="code"?(n.innerHTML=`${t}<div class="ph-pass" data-testid="pass"><div class="ph-app">Pickup pass · Locker ${Ie.pass.locker||"B3"}</div>
      <canvas id="qr" width="168" height="168" aria-label="One-time pickup pass (demo credential)"></canvas>
      <div class="ph-code">Code <b>${Xr.slice(0,3)} ${Xr.slice(3)}</b></div>
      <p>Hold this pass to the scanner beside the lockers. Locker ${Ie.pass.locker||"B3"} opens automatically. One-time use.</p>
      ${Ji?`<p class="ph-msg" role="alert" data-testid="pass-message">${Ji}</p>`:""}
      ${nn==="code"?'<form id="ph-form" class="ph-form"><input id="ph-input" inputmode="numeric" maxlength="7" placeholder="Enter code" aria-label="Pickup code" /><button class="primary">Enter</button></form>':'<button id="ph-code" class="link">Enter the code at the keypad instead</button>'}
      <span class="ph-demo">Demo credential · not a real pass</span></div>`,ix(n.querySelector("#qr"),Ie.pass.status==="retired"?"retired":Xr)):nn==="open"?n.innerHTML=`${t}<div class="ph-note"><div class="ph-app">EVERLINK</div><strong>Locker ${Ie.locker} is open</strong><span>Take your item from the FlyPod, then close the door.</span></div>`:nn==="done"&&(n.innerHTML=`${t}<div class="ph-note"><div class="ph-app">EVERLINK</div><strong>${Ie.status==="collected"?"Collected. Thank you.":"Pickup in progress"}</strong><span>${Ie.status==="collected"?"Your pickup pass has been retired.":""}</span></div>`),n.querySelector("#ph-view")?.addEventListener("click",()=>{nn="pass",pn()}),n.querySelector("#ph-code")?.addEventListener("click",()=>{nn="code",pn(),n.querySelector("#ph-input")?.focus()}),n.querySelector("#ph-form")?.addEventListener("submit",i=>{i.preventDefault(),pl(n.querySelector("#ph-input").value)})}function _x(){if(!Ie){["#r-status","#r-where","#r-pod","#r-locker","#r-pass"].forEach(t=>{pe(t).textContent=t==="#r-status"?"Not started":"-"}),pe("#r-notes").textContent="0";return}pe("#r-status").textContent=Ie.hold?Ie.hold.label:dh[Ie.status],pe("#r-status").dataset.status=Ie.hold?"held":Ie.status,pe("#r-where").textContent=uh[Ie.location],pe("#r-pod").textContent=Ie.podState==="available"?"Inspected · available for reuse":Ie.podState==="awaiting-inspection"?"Empty · awaiting inspection":Ie.itemInside?`Closed · item inside${Ie.verified?" · verified":""}`:`Item removed · lid ${Ie.lid}`;const n=Ie.locker?Ie.lockers[Ie.locker]:null,e=xh(Ie);pe("#r-locker").textContent=n?`${Ie.locker} · ${n.status} · recipient door ${n.front} · service hatch ${n.rear}`:Ie.fault==="no-locker"&&Ie.hold?"None free":"Not yet reserved",pe("#r-locker").dataset.open=e.join(","),pe("#r-pass").textContent={none:"Not issued",active:"Active · one-time","in-use":"Accepted · in use",retired:"Used and retired"}[Ie.pass.status],pe("#r-notes").textContent=String(Ie.notifications.length)}function Ds(){const n=pe("#notice"),e=Qr(pt);if(document.body.dataset.mode=fn,fn==="delivery"&&Ie){const t=Pt.status,i=Yi[Qi]||Yi.approach,r=bo.find(o=>o.id===i.stage)?.label,s=Pt.replaying?"replay":t==="paused"?"paused":t==="held"?"held":t==="waiting"?"your turn":"automatic";if(pe("#step-count").textContent=`Automated delivery · ${r} · ${s}`,Ie.hold&&!Pt.replaying)pe("#step-title").textContent=Ie.hold.label,pe("#step-text").textContent=`${Ie.hold.reason} No pickup notification is sent.`;else if(t==="waiting"&&!Pt.replaying){const o={inbound:["Ready for pickup","Locker B3 is secure and the recipient has one notification. Open the pickup pass on the phone and present it at the scanner."],reject:["Pickup pass rejected · B3 locked","The scanner refused the pass, so every door stayed locked. Present the recipient's own pass to continue."],leave:["Ready for pickup · item still inside","The door closed with the item inside, so nothing was collected. The same pass still opens B3."],unlock:["Locker B3 is open","The FlyPod lid is open and the item is inside. The recipient is the only person who handles it."],collect:[Ie.podState==="available"?"Available for reuse":"Awaiting inspection",Ie.podState==="available"?`${Wr} passed a separate inspection and is available for reuse.`:`Delivery collected. The empty ${Wr} is held in the secure inspection bay. It becomes available for reuse only after a separate inspection.`]}[ii]||[i.label,i.text];Ie.status==="collected"&&ii==="reject"&&(o[1]="That pass was already used, so every door stayed locked and nothing was counted again."),pe("#step-title").textContent=o[0],pe("#step-text").textContent=o[1]}else pe("#step-title").textContent=i.label,pe("#step-text").textContent=i.text;const a=Ie.hold&&!Pt.replaying?"":Ji||Ie.notice;n.textContent=a,n.classList.toggle("hidden",!a),pe("#verified").classList.toggle("hidden",!Ie.verified),pe("#hud-journey").textContent=`Kestrel Parcel · FlyPod ${Wr} · Locker B3`,pe("#hud-journey").classList.remove("ghost"),pe("#pause3d").disabled=!(t==="running"||t==="paused"),pe("#pause3d").textContent=t==="paused"?"Resume":"Pause",pe("#replay3d").disabled=Pt.replaying||t==="idle",pe("#skip3d").disabled=t!=="running"}else if(fn==="return"&&pt.flow){const t=Es(pt),i=pt.flow,r=Fn.status==="running"||Fn.status==="loading",s=md(i.kind),a=Fn.status==="loading"?"loading":i.phase==="completed"?"done":"in progress";pe("#step-count").textContent=`Return · step ${i.step+1} of ${s} · ${a}`,pe("#step-title").textContent=t.title,pe("#step-text").textContent=i.phase==="completed"?t.doneText:t.text,n.textContent=si,n.classList.toggle("hidden",!si),pe("#verified").classList.toggle("hidden",!i.verified),pe("#next-step").disabled=i.done||i.phase!=="completed",pe("#next-step").textContent=i.done?"Journey complete":"Next step →",pe("#replay").disabled=!1,pe("#skip").disabled=!r,pe("#hud-journey").textContent="Heron Express · return from 22C",pe("#hud-journey").classList.remove("ghost"),is.dataset.status=Fn.status}else pe("#step-count").textContent=si?"Not available right now":"Welcome",pe("#step-title").textContent=si?"Held by a scenario":"One shared rooftop station. Fully automated to the lobby locker.",pe("#step-text").textContent=si||"Run a delivery to follow FlyPod FP-0937 from the aircraft to locker B3, or run a return.",n.classList.add("hidden"),pe("#verified").classList.add("hidden"),pe("#hud-journey").textContent="Choose a journey",pe("#hud-journey").classList.add("ghost"),["#pause3d","#replay3d","#skip3d","#replay","#skip","#next-step"].forEach(t=>{pe(t).disabled=!0});fn!=="return"&&["#replay","#skip","#next-step"].forEach(t=>{pe(t).disabled=!0}),pe("#start-delivery").disabled=e,pe("#start-return").disabled=e,pe("#fault").disabled=e,pe("#start-delivery").classList.toggle("on",fn==="delivery"),pe("#start-return").classList.toggle("on",fn==="return"),zl.dataset.status=fn==="delivery"?Pt.status:"idle",px(),mx(),gx()}function xx(){const n=ur.packageRoomCapacity,e=pt.roomCount>n?` (${pt.roomCount-n} over capacity, held at the counter)`:pt.roomFull?" (full)":"";pe("#room-count").textContent=`${Math.min(pt.roomCount,n)} of ${n} shelves${e}`,pe("#billable").textContent=String(pt.billable)}function vx(){const n=Qr(pt);pe("#sc-paused").classList.toggle("hidden",!n),document.querySelectorAll("[data-scenario]").forEach(e=>{const t=pt.scenariosRun.includes(e.dataset.scenario);e.disabled=t||n,e.classList.toggle("ran",t)})}function xu(){const n=pe("#fee").value,e=pe("#share").value;pe("#e-per").textContent=yo(Na({fee:n,share:e,transactions:1}).perTransaction),pe("#e-session").textContent=`${yo(Na({fee:n,share:e,transactions:pt.billable}).total)} from ${pt.billable} transaction${pt.billable===1?"":"s"}`,pe("#e-month").textContent=yo(Na({fee:n,share:e,transactions:Number(pe("#daily").value)*30}).total)}function pn(){hx(),fx(),Ds(),xx(),vx(),xu(),_x()}function Sx(){if(!Qr(pt)){if(pt.roomFull){si="The package room is full, so Everlink is holding new inbound landings. Reset the demo to run a delivery.",pn();return}Fn.cancel(),si="",fn="delivery",Mo=pe("#fault").value,Ie=hh(Mo),pt.deliveryActive=!0,nn="hidden",Ji="",ii="",Qi="",Gl("3d"),Pt.play("inbound",{fault:Mo},{fresh:!0}),pn()}}function pl(n){if(!Ie||Pt.status!=="waiting")return;const e=gh(Ie,n);e.ok?(Ji="",nn="open",Pt.play("unlock")):(Ji=e.reason,nn="pass",Pt.play("reject")),pn()}function Mx(){!Ie||Pt.status!=="held"||mh(Ie)&&(Pt.resume(),pn())}const Fn=nh({stage:Is,onMilestone:n=>{Du(pt,n)&&pn()},onStatus:()=>Ds()});function Vl({cut:n}){const e=Es(pt);e&&Fn.play(e.id,{cut:n})}function yx(){if(Qr(pt))return;const n=Pu(pt,"return");si=n.ok?"":n.reason,n.ok&&(Pt.cancel(),fn="return",Ie=null,nn="hidden",Gl("2d"),Vl({cut:!0})),pn()}pe("#start-delivery").addEventListener("click",Sx);pe("#start-return").addEventListener("click",yx);pe("#pause3d").addEventListener("click",()=>{Pt.pause()||Pt.unpause(),Ds()});pe("#replay3d").addEventListener("click",()=>{Pt.replay()&&pn()});pe("#skip3d").addEventListener("click",()=>Pt.skip());pe("#reduce").addEventListener("change",n=>{Ra=n.currentTarget.checked,Pt.redraw()});pe("#next-step").addEventListener("click",()=>{const n=Es(pt);Nu(pt)&&(si="",Vl({cut:Es(pt).scene!==n.scene}),pn())});pe("#skip").addEventListener("click",()=>Fn.skip());pe("#replay").addEventListener("click",()=>{Uu(pt)&&(si="",Vl({cut:!0}),pn())});pe("#reset").addEventListener("click",()=>{Fn.cancel(),Pt.cancel(),pt=ud(),Ie=null,fn="idle",si="",nn="hidden",Ji="",ii="",Qi="",Is.idle(),Gl("3d"),Ai?.idle(),pe("#hud-scene").textContent="Rooftop station · Roof",pe("#hud-replay").classList.add("hidden"),pe("#gauge-dot").style.top="0%",pe("#gauge-floor").textContent="Roof",pn()});document.querySelectorAll("[data-scenario]").forEach(n=>{n.addEventListener("click",()=>{pt.scenariosRun.includes(n.dataset.scenario)||(Lu(pt,_u.find(e=>e.id===n.dataset.scenario).run),pn())})});pe("#earn-toggle").addEventListener("click",n=>{const e=n.currentTarget.getAttribute("aria-expanded")==="true";n.currentTarget.setAttribute("aria-expanded",String(!e)),n.currentTarget.textContent=e?"Show illustrative earnings":"Hide illustrative earnings",pe("#earn-body").classList.toggle("hidden",e)});["#fee","#share","#daily"].forEach(n=>pe(n).addEventListener("input",xu));Is.idle();Ai?.idle();pn();window.__everlink={manual:(n=!0)=>{Fn.setManual(n),Pt.setManual(n)},advance:n=>fn==="return"?Fn.advance(n):Pt.advance(n),skip:()=>fn==="return"?Fn.skip():Pt.skip(),inspect:()=>({...Is.inspect(),status:Fn.status,time:Fn.time,duration:Fn.timeline?.duration??0}),state:()=>JSON.parse(JSON.stringify(pt)),ready:Is.ready,player:()=>({status:Pt.status,segment:Pt.segment,replaying:Pt.replaying,beat:Qi,p:Gr?.p??0}),record:()=>Ie?JSON.parse(JSON.stringify(Ie)):null,pose:()=>Gr?{...JSON.parse(JSON.stringify(Gr.s)),support:Rh(Gr.s)}:null,world:()=>Ai?.inspect()??null,draw:n=>Ai?.setDraw(n),webgl:!!Ai};
