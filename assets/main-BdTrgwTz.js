var gp=Object.defineProperty;var xp=(s,t,e)=>t in s?gp(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var _=(s,t,e)=>xp(s,typeof t!="symbol"?t+"":t,e);import{W as If,C as q,w as Ba,R as as,n as Mp,j as vp,k as _p,b as xo,i as Mo,d as yp,e as bp,P as Sp,c as ns,f as qa,p as Zh,S as kf,a as Us,l as wp}from"./augments-BZjgL1o1.js";const gn={gun:{name:"Hunter's Bow",description:"Looses arrows at the nearest enemy.",color:"#e8b04a",stats:{damage:["Damage",""],cooldown:["Draw time","s"],projectiles:["Arrows",""],pierce:["Pierce",""],range:["Range",""]}},blade:{name:"Spirit Swords",description:"Enchanted swords circle you, cutting anything they touch.",color:"#9fd8ff",stats:{damage:["Damage",""],blades:["Swords",""],orbitRadius:["Orbit",""],rotationSpeed:["Spin",""]}},pulse:{name:"Earthshaker",description:"Stamp the ground: a shockwave hurts and throws back everything around you.",color:"#c98a4b",stats:{damage:["Damage",""],radius:["Radius",""],cooldown:["Interval","s"]}},arc:{name:"Storm Staff",description:"Lightning that leaps between nearby enemies.",color:"#fff08a",stats:{damage:["Damage",""],cooldown:["Interval","s"],chains:["Chains",""],chainRange:["Jump range",""]}},ricochet:{name:"Boomerang",description:"A spinning boomerang that bounces from enemy to enemy.",color:"#d9a05b",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],discs:["Boomerangs",""],bounces:["Bounces",""],range:["Range",""]}},mine:{name:"Rune Traps",description:"Leaves glowing runes where you stand. They burst when enemies step on them.",color:"#7fe3ff",stats:{damage:["Damage",""],radius:["Blast radius",""],cooldown:["Drop delay","s"],maxMines:["Max runes",""]}},rail:{name:"Sunbeam",description:"A beam of sunlight that burns through every enemy in a line.",color:"#ffe9a8",stats:{damage:["Damage",""],cooldown:["Interval","s"],beams:["Beams",""],length:["Length",""],width:["Width",""]}},drone:{name:"Wisps",description:"Little lights circle above you and shoot at nearby enemies.",color:"#b8ff8a",stats:{damage:["Damage",""],cooldown:["Fire delay","s"],drones:["Wisps",""],range:["Range",""]}},torch:{name:"Dragon's Breath",description:"A cone of fire that sweeps toward the nearest enemy.",color:"#ff7a2e",stats:{damage:["Damage",""],range:["Range",""],cone:["Cone","°"]}},singularity:{name:"Void Rift",description:"Tears open a rift that drags enemies in, grinds them down and collapses.",color:"#b478ff",stats:{damage:["Damage",""],collapseDamage:["Collapse",""],radius:["Radius",""],duration:["Duration","s"],cooldown:["Interval","s"]}},axe:{name:"War Axe",description:"Lobs a spinning axe over the front ranks. It cuts through everything it falls on.",color:"#d8dee8",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],axes:["Axes",""]}},knives:{name:"Knife Fan",description:"Throws knives out in every direction at once.",color:"#a9c3d6",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],knives:["Knives",""],pierce:["Pierce",""]}},fireball:{name:"Fireball",description:"A ball of fire that explodes on the first enemy it hits.",color:"#ff5a26",stats:{damage:["Damage",""],cooldown:["Interval","s"],balls:["Fireballs",""],radius:["Blast radius",""]}},ice:{name:"Frost Shards",description:"A close-range blast of ice that chills enemies, slowing them down.",color:"#8fe9ff",stats:{damage:["Damage",""],cooldown:["Interval","s"],shards:["Shards",""],pierce:["Pierce",""]}},meteor:{name:"Meteor",description:"Calls a burning rock down on the thickest part of the horde.",color:"#ff8a3a",stats:{damage:["Damage",""],cooldown:["Interval","s"],meteors:["Meteors",""],radius:["Blast radius",""]}},flask:{name:"Plague Flask",description:"Throws a flask that leaves a bubbling pool of poison.",color:"#8be04a",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],flasks:["Flasks",""],radius:["Pool size",""],duration:["Duration","s"]}},tornado:{name:"Whirlwind",description:"A twister that hunts through the crowd and drags enemies along.",color:"#cfe6df",stats:{damage:["Damage",""],cooldown:["Interval","s"],tornadoes:["Whirlwinds",""],radius:["Size",""],duration:["Duration","s"]}},scythe:{name:"Soul Scythe",description:"Spins a great scythe all the way around you.",color:"#7dffc4",stats:{damage:["Damage",""],cooldown:["Interval","s"],sweeps:["Sweeps",""],range:["Reach",""]}},spikes:{name:"Stone Spikes",description:"A line of rock spikes bursts out of the ground toward the nearest enemy.",color:"#c7a57a",stats:{damage:["Damage",""],cooldown:["Interval","s"],lines:["Lines",""],spikes:["Spikes",""]}},embers:{name:"Ember Boots",description:"The ground burns where you run.",color:"#ffb03a",stats:{damage:["Damage",""],radius:["Fire size",""],duration:["Burn time","s"]}},sword:{name:"Broadsword",description:"Wide sweeps, left then right, that cut down everything in front of you.",color:"#ffd98a",stats:{damage:["Damage",""],cooldown:["Interval","s"],sweeps:["Sweeps",""],range:["Reach",""],arc:["Arc","°"]}},katana:{name:"Katana",description:"Lightning-quick cuts that often crit. Every third cut sends out a flying slash.",color:"#ff8fb0",stats:{damage:["Damage",""],cooldown:["Interval","s"],range:["Reach",""],crit:["Crit chance","%"],waves:["Flying slashes",""]}},revolver:{name:"Revolver",description:"Fires every round in the cylinder in a hurry, then reloads.",color:"#ffc46b",stats:{damage:["Damage",""],cooldown:["Reload","s"],shots:["Rounds",""],pierce:["Pierce",""]}}};function vo(s){return gn[s]}const Df=q.thirdPerson.weaponStats,Ro=q.thirdPerson.weaponCards,Jc=s=>Df[s].up,Qc=s=>({...Df[s].base});function jc(s,t,e){const n=s.whole?t+(s.add??1)*(e>=2.5?2:1):s.mult?t*(1-(1-s.mult)*Math.min(e,2)):t+(s.add??0)*e,i=10**(s.digits??0);return Math.min(s.max??1/0,Math.max(s.min??-1/0,Math.round(n*i)/i))}function Nf(s,t,e,n){const i=Object.entries(Jc(s)).filter(([r,o])=>jc(o,t[r],n)!==t[r]).map(([r,o])=>({stat:r,weight:o.weight??1})),a=[];for(;a.length<e&&i.length>0;){const r=Ba(i);i.splice(i.indexOf(r),1),a.push({stat:r.stat,size:n})}return a}const Uf=(s,t)=>Nf(s.id,s.stats,Ro[t].stats,Ro[t].size),Ep=(s,t)=>Nf(s,Qc(s),Ro[t].fresh,Ro[t].size);function Ff(s,t){const e=s.stats;for(const n of t)e[n.stat]=jc(Jc(s.id)[n.stat],e[n.stat],n.size)}function Tp(s,t,e){return e.map(n=>{const[i,a]=gn[s].stats[n.stat];return`${i} ${t[n.stat]}${a} → ${jc(Jc(s)[n.stat],t[n.stat],n.size)}${a}`})}function Ap(s,t){s.level>=If||(Ff(s,Uf(s,t)),s.level++)}const Cp=new Set,Rp={multishot:"Every full +1 gives each weapon one more: arrow, sword, sweep, bolt, wisp, flame... Not Earthshaker or Ember Boots.",emitter:"Every weapon hits a bigger area. Big shots also punch through more enemies."},ec=s=>s.toUpperCase();function Pp(s){const t=[],e=q.upgrades.ownedWeight;for(const i of s.weapons)i.level<If&&t.push({kind:"weapon",id:i.id,level:i.level,bonus:0,weight:e});if(s.weapons.length<q.upgrades.maxWeapons)for(const i of q.thirdPerson.weapons)s.weapon(i)||t.push({kind:"weapon",id:i,level:0,bonus:0,weight:1});const n=s.player.augments;for(const i of q.augments.list){const a=n.get(i.id),r=(a==null?void 0:a.level)??0;a&&r<_p(i)?t.push({kind:"augment",id:i.id,level:r,bonus:a.bonus,weight:e}):r===0&&n.size<q.augments.maxSlots&&t.push({kind:"augment",id:i.id,level:0,bonus:0,weight:1})}return t}function Lp(s,t,e){const n=t.level+1,i=t.level===0?t.kind==="weapon"?"NEW WEAPON":"NEW":`LV ${t.level} → ${n}`;if(t.kind==="weapon"){const l=t.id,c=vo(l),h=s.weapon(l),u=h?Uf(h,e):Ep(l,e),f=Tp(l,h?h.stats:Qc(l),u);return{title:c.name,tag:i,desc:t.level===0?c.description:"",lines:f,color:q.rarity.colors[e],rarity:ec(e),icon:l,apply:d=>{const p=d.weapon(l)??d.addWeapon(l);t.level>0&&(p.level=n),Ff(p,u)}}}const a=xo.get(t.id),r=a.rarityScales===!1?null:e,o=a.perLevel*(r?q.rarity.augmentMult[r]:1);return{title:a.name,tag:t.level===0?"NEW AUGMENT":i,desc:Rp[a.id]??a.desc??"",lines:t.level===0?[Mo(a,o)]:[`${Mo(a,t.bonus)} →`,Mo(a,t.bonus+o)],color:r?q.rarity.colors[r]:a.color,rarity:r?ec(r):void 0,augment:a.id,apply:l=>l.player.addAugmentLevel(a,o)}}function Of(s,t,e){const n=Pp(s),i=[];for(;i.length<q.upgrades.choices&&n.length>0;){const a=Ba(n);n.splice(n.indexOf(a),1),i.push(Lp(s,a,vp(t,e)))}return i}function Ip(s){return Of(s,s.player.stats.luck,"common")}function kp(s,t){return Of(s,s.player.stats.luck+q.crates.bonusLuck,t)}function Dp(s){return s.shrines.roll().map(t=>{const e=s.shrines.taken.get(t.id)??0;return{title:t.name,tag:e>0?`SHRINE · OWNED x${e}`:"SHRINE",desc:t.text(t.amount),lines:e>0?[`Total: ${t.text(t.amount*(e+1))}`]:[],color:t.color,apply:n=>n.shrines.grant(t,n)}})}const Np=["common","uncommon","rare","epic","legendary"];function zf(s,t){const e=as[t].maxStacks;return Mp.filter(n=>n.rarity===t&&!Cp.has(n.id)&&s.player.stacks(n.id)<e)}function Up(s){var n;const t=s.player.stats.luck*q.items.luckScale,e=Np.filter(i=>s.player.level>=as[i].minLevel&&zf(s,i).length>0).map(i=>({r:i,weight:Math.max(0,as[i].weight+as[i].luckBonus*t)}));return e.length===0?null:((n=Ba(e))==null?void 0:n.r)??e[e.length-1].r}function Fp(s){const t=Up(s);if(!t)return null;const e=zf(s,t),n=e[Math.floor(Math.random()*e.length)],i=s.player.stacks(n.id),a=as[n.rarity];return{title:n.name,tag:i>0?`ITEM ${i+1}/${a.maxStacks}`:`ITEM · MAX ${a.maxStacks}`,desc:n.desc,lines:[],color:a.color,rarity:ec(n.rarity),apply:r=>r.addItem(n)}}const th='stroke="#140d06" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',le=(s,t,e)=>`<path d="${s}" fill="none" stroke="#140d06" stroke-width="${e+3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${s}" fill="none" stroke="${t}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`,yt=(s,t)=>`<path d="${s}" fill="${t}" ${th}/>`,Kt=(s,t)=>`<path d="${s}" fill="${t}"/>`,ti=(s,t,e,n)=>`<circle cx="${s}" cy="${t}" r="${e}" fill="${n}" ${th}/>`,Ks=(s,t,e,n)=>Kt(`M${s} ${t-e}L${s+e*.28} ${t-e*.28}L${s+e} ${t}L${s+e*.28} ${t+e*.28}L${s} ${t+e}L${s-e*.28} ${t+e*.28}L${s-e} ${t}L${s-e*.28} ${t-e*.28}Z`,n),Bi=(s,t)=>`<g transform="rotate(${s} 24 24)">${t}</g>`,Kh=(s,t)=>yt("M24 5L28 11V29H20V11Z",s)+Kt("M24 7.5L26.6 11.5V28H24Z",t)+yt("M15.5 29H32.5V33H15.5Z","#e2b64a")+yt("M22 33H26V40H22Z","#7a4a24")+ti(24,41.5,2.4,"#e2b64a"),Op={gun:Bi(45,le("M12 21C15 9 33 9 36 21","#a8672e",4)+le("M12 21L24 34L36 21","#f4efe2",1)+le("M24 35V10","#e9d9b0",2)+yt("M24 3L28.5 11H19.5Z","#dfe6ee")+yt("M24 33L28 37V42L24 38L20 42V37Z","#d9483b")),blade:Bi(38,Kh("#9fd8ff","#e6f6ff"))+Bi(-38,Kh("#c4e8ff","#ffffff")),pulse:Bi(24,yt("M22 17H26V38H22Z","#8a5a2e")+yt("M12 6H36V18H12Z","#9aa3ae")+Kt("M13.5 7.5H34.5V11H13.5Z","#cfd6de")+yt("M12 10.5H16V18H12Z","#c9a35a")+yt("M32 6H36V18H32Z","#c9a35a"))+le("M5 40L12 36L17 41L24 36.5L31 41.5L36 37L43 40","#ffb765",2.6),arc:le("M10 42L24 20","#8a94a8",3.4)+yt("M26 6L32 13L27 21L20 15Z","#7ae4ff")+Kt("M26 8.5L29.4 12.8L25 15Z","#e2fbff")+yt("M36 14L28 27H34L29 41L43 23H36.5L41 14Z","#ffe14d"),ricochet:yt("M9 14C20 9 31 14 36 24C39 30 39 35 37 39L30 38C32 32 29 25 22 21.5C18 19.5 13 20 10 21Z","#c98644")+Kt("M11 15.6C20 12 29 16 33.6 24L31 26C27 19.4 19 16.6 11.4 18.8Z","#efc78c")+le("M8 30C10 36 15 40 21 41","#ffe2b0",1.8)+le("M30 7C35 8 39 11 41 15","#ffe2b0",1.8),mine:'<circle cx="24" cy="24" r="16.5" fill="#0d3040" stroke="#140d06" stroke-width="5"/><circle cx="24" cy="24" r="16.5" fill="none" stroke="#7fe3ff" stroke-width="2.6"/>'+le("M24 12V36M24 12L33 20M24 24L15 17M24 30L32 27","#c9f5ff",2.6),rail:yt("M20 21L44 35L36 45L15 27Z","#ffd76a")+Kt("M20 23.5L41 36.5L38 40.5L18 26Z","#fff7d6")+[0,45,90,135,180,225,270,315].map(s=>`<g transform="rotate(${s} 16 16)">${le("M16 5V2.8","#ffe9a8",2.2)}</g>`).join("")+ti(16,16,8,"#ffc93a")+Kt("M12 13C13 11 15 10 17 10.4C14.8 11.4 13.2 13 12.8 15.4Z","#fff7d6"),drone:[[15,28,6.4],[31,32,5.2],[28,14,6]].map(([s,t,e])=>yt(`M${s-e} ${t}C${s-e} ${t-e*1.5} ${s-e*.2} ${t-e*1.4} ${s+e*.3} ${t-e*2}C${s+e*.5} ${t-e*1.2} ${s+e} ${t-e} ${s+e} ${t}A${e} ${e} 0 0 1 ${s-e} ${t}Z`,"#a8f078")+`<circle cx="${s}" cy="${t+.4}" r="${e*.52}" fill="#f4ffe6"/>`).join(""),torch:yt("M22 27C31 21 38 23 45 18C43 25 45 28 44 33C40 32 36 37 30 35C27 34 24 32 21 32Z","#ff7a2e")+Kt("M25 28.5C31 25 36 27 41 24C40 28 40 29 40 30C36 30 33 33 25 31Z","#ffe27a")+yt("M4 34C5 22 9 15 18 13L15 6L23 12C28 14 30 18 30 22L22 24L27 27L20 30C18 36 12 40 6 41Z","#3f9a4a")+Kt("M8 33C9 25 12 19 19 17C14 21 12 27 12 34Z","#7fd07a")+ti(20,18.6,2,"#ffe14d"),singularity:`<circle cx="24" cy="24" r="17" fill="#2a1246" ${th}/>`+le("M24 9C34 9 40 17 38 25C36 33 27 37 20 33","#b478ff",3)+le("M24 39C14 39 8 31 10 23C12 15 21 11 28 15","#7a9bff",3)+'<circle cx="24" cy="24" r="6.4" fill="#07020f" stroke="#e6ccff" stroke-width="1.8"/>'+Ks(37,9,3.6,"#e6ccff")+Ks(10,39,3,"#b9c8ff"),axe:Bi(35,yt("M22 7H26V44H22Z","#8a5a2e")+yt("M22 10C15 5 8 8 6 12C8 17 8 20 6 25C9 29 16 30 22 25Z","#c3ccd8")+yt("M26 10C33 5 40 8 42 12C40 17 40 20 42 25C39 29 32 30 26 25Z","#c3ccd8")+Kt("M8 12.4C10 17 10 20 8 24.6C9 26.2 11 27 12.4 27.2C10.6 21 10.6 15 12.6 8.8C10.6 9.4 9 10.6 8 12.4Z","#ffffff")+Kt("M40 12.4C38 17 38 20 40 24.6C39 26.2 37 27 35.6 27.2C37.4 21 37.4 15 35.4 8.8C37.4 9.4 39 10.6 40 12.4Z","#ffffff")+yt("M20.5 14H27.5V21H20.5Z","#c9a35a")),knives:[-36,36,0].map(s=>`<g transform="rotate(${s} 24 46)">${yt("M24 4L28 12V25H20V12Z","#cfdce8")+Kt("M24 6.6L26.4 12.2V24H24Z","#ffffff")+yt("M18.5 25H29.5V28H18.5Z","#c9a35a")+yt("M22 28H26V37H22Z","#4a2f1a")}</g>`).join(""),fireball:yt("M43 5C36 8 34 5 28 9C30 5 27 4 25 5C20 9 9 15 8 27C7 36 13 42 22 41C33 40 36 31 38 24C39 25 41 24 41 22C39 18 42 12 43 5Z","#ff5a26")+Kt("M34 14C27 14 15 18 13 28C12 34 16 38 22 37.5C30 37 32 30 32 24C33 21 32 18 34 14Z","#ffa53a")+'<circle cx="21" cy="29" r="6.4" fill="#fff0a8"/>',ice:yt("M24 3L30 14L27 41H21L18 14Z","#8fe9ff")+Kt("M24 6L24 40H26L28.6 14.4Z","#e4fbff")+yt("M9 14L17 20L21 41H15L7 24Z","#5cc4ea")+Kt("M10 17L15.6 21L18.6 39.6L16.6 39.4Z","#c5f3ff")+yt("M39 14L31 20L27 41H33L41 24Z","#5cc4ea")+Kt("M38 17L32.4 21.4L29.4 39.6L31 39.4Z","#c5f3ff")+Ks(38,7,4,"#ffffff"),meteor:yt("M45 3L27 13L33 3L18 17C12 23 12 30 17 34C22 38 30 37 34 31L45 16L36 20Z","#ff8a3a")+Kt("M39 8L27 17L29 11.6L20 20L30 31L39 18.6L31 22.4Z","#ffe27a")+yt("M8 27L14 20L23 20L29 27L28 36L20 42L11 39Z","#6b5146")+Kt("M11 27.6L15 22.4L20 22.6L16 29Z","#a3806c")+ti(21,33,2.8,"#ff6a1e")+ti(14.4,33.4,1.8,"#ff6a1e"),flask:yt("M19 7H29V18L39 34C41 39 38 43 33 43H15C10 43 7 39 9 34L19 18Z","#cdeedd")+Kt("M14.4 29H33.6L37 35C38 38.6 36 41 33 41H15C12 41 10 38.6 11 35Z","#7ad63a")+Kt("M14.4 29C18 26.6 21 31 24.6 29C28 27 31 30.6 33.6 29L34.6 31H13.4Z","#c4ff8a")+'<circle cx="19" cy="36" r="2.4" fill="#dcffb0"/><circle cx="28" cy="35" r="3.2" fill="#dcffb0"/><circle cx="24" cy="23" r="1.8" fill="#8be04a"/>'+yt("M17 3H31V9H17Z","#8a5a2b"),tornado:yt("M6 8C16 4 34 4 42 8C44 11 40 14 36 15C37 19 34 21 31 22C32 26 29 28 27 29C28 33 27 38 22 44C24 37 21 34 19 31C15 30 15 26 17 24C12 23 11 19 13 16C8 15 4 11 6 8Z","#a9c7bf")+le("M10 9.6C18 13 32 12.6 38 9.6","#f2fffb",2)+le("M15 18C20 20.4 28 20 33 17.4","#f2fffb",2)+le("M18.6 26C21.6 27.6 25.6 27.4 29 25.4","#f2fffb",2),scythe:le("M14 44L31 11","#7a5636",3.6)+yt("M33 12C24 3 11 5 4 17C13 12 22 13 28 21Z","#7dffc4")+Kt("M30 11.6C23 5.6 14 6.6 8 13C16 9.4 23 10.6 28 15.6Z","#e6fff4")+yt("M27 8L36 12L32 20L24 16Z","#4a3524")+le("M20 27L27 31","#7a5636",2.4),spikes:yt("M24 4L32 40H16Z","#c7a57a")+Kt("M24 8L30 39H24Z","#8f7350")+yt("M10 17L18 41H4Z","#b08f66")+Kt("M10 20.6L15.6 39.6H10Z","#7d6446")+yt("M38 14L45 41H29Z","#b08f66")+Kt("M38 18L42.6 39.6H37Z","#7d6446")+le("M3 42H45","#6b5136",2.6),embers:yt("M8 45C1 37 10 33 8 25C14 29 13 33 17 32C16 27 20 24 19 19C27 25 24 31 29 33C32 31 31 28 34 26C35 32 44 36 40 45Z","#ff7a26")+Kt("M13 44C10 39 15 38 14.6 34C18 37 19 36 21 33C25 37 30 38 35 35C37 39 38 41 36.6 44Z","#ffd96a")+yt("M17 4H30V20C35 22 41 23 41 30V33H17Z","#7a4a24")+yt("M15.5 4H31.5V10H15.5Z","#c9a35a")+yt("M17 31H41V35H17Z","#3a2414")+Kt("M19.6 12H23V28H19.6Z","#a86c3a"),sword:le("M7 31C6 17 17 6 32 7","#ffe9b8",3.4)+le("M13 35C12 24 20 14 30 13.6","#ffc95a",2)+Bi(45,yt("M24 2L30 9V30H18V9Z","#cfdce8")+Kt("M24 5L28 9.8V29H24Z","#ffffff")+yt("M13 30H35V34.5H13Z","#e2b64a")+yt("M21.6 34.5H26.4V42H21.6Z","#7a4a24")+ti(24,44,2.8,"#e2b64a")),katana:'<circle cx="24" cy="22" r="15" fill="#c9283e" stroke="#140d06" stroke-width="2"/>'+yt("M42 4C35 16 27 25 17.6 32.4L14.4 29.2C24 22 33 13 42 4Z","#eef4fa")+Kt("M41 6C34 16 27 23.6 17.6 31L16.6 30C26 23 33 15 41 6Z","#9fb4c6")+le("M15 32L6 42","#2a2c38",4.4)+le("M12.8 34.4L14 36M10 37.4L11.4 39","#e2b64a",1.4)+Bi(0,yt("M11.6 27.6L19.8 35.4L17.6 37.4L9.6 29.8Z","#e2b64a")),revolver:yt("M14 14H43V20.6H14Z","#aeb9c8")+Kt("M15.4 15.4H42V17.2H15.4Z","#e8eef6")+yt("M40 11H43V14H40Z","#aeb9c8")+yt("M7 13L14 12V24C14 26 13 28 12 30L9 41C7.6 43.6 2.6 42 3.4 39L7.4 26Z","#9a5f30")+Kt("M8.8 16L11 15.6V24L6.6 39L5.6 38.6L9 26Z","#c98a50")+yt("M14 12.6H27V25H14Z","#8592a4")+Kt("M15.4 14.4H25.6V16.4H15.4ZM15.4 18H25.6V20H15.4ZM15.4 21.6H25.6V23.4H15.4Z","#c4cedb")+le("M14.6 26C15 31.4 22 31.4 23 26","#8592a4",2)+le("M17 25.4L18 28.6","#5d6878",1.8)+Ks(42,31,7,"#ffc46b")+Ks(33,38,4,"#ffe9b8")},zp="M24 41C9 31 6 22 9 15C12 8.6 20 8.6 24 15C28 8.6 36 8.6 39 15C42 22 39 31 24 41Z",Bp={power:[-60,-30,0,30,60].map(s=>Bi(s,le("M24 7V3.6","#ffb0bf",2.4))).join("")+yt("M12 20C12 16 16 15 18 17C18 13 23 12.6 24.6 15.4C26 13 31 13.4 31.4 17C34 15.4 37.4 17.4 37.4 21V29C37.4 34 34 36 34 36V43H17V36C13 33 12 30 12 27Z","#ff3860")+le("M18.4 18V24M24.8 17V24M31.2 18V24M13 27H24C27.6 27 27.6 31.6 24 31.6H21","#7d1028",1),overclock:yt("M20 3H28V8H20Z","#c9a35a")+le("M37 10L40 13","#c9a35a",3)+ti(24,26,16,"#ffae00")+'<circle cx="24" cy="26" r="11.4" fill="#fff6dc"/>'+le("M24 26V18.4","#5a3a00",1.6)+le("M24 26L30 29.4","#d9483b",1.6)+le("M2.6 20H6M1.6 27H5M3.4 34H7","#ffd98a",1.8),plating:yt(zp,"#39d67c")+Kt("M14 15C16.6 12.6 20 13.4 21.4 16C17 16 14 19 13.6 23C11.6 20 12 17 14 15Z","#c4ffdc")+le("M24 20V32M18 26H30","#ffffff",3),servos:yt("M20 10H32V24C36 26 43 27 43 33V38H20Z","#4a90b8")+yt("M20 37H43V41.6H20Z","#20364a")+yt("M18.6 8H33.6V13.6H18.6Z","#7af0ff")+yt("M21 17C14 11 8 11 3 12C5 15 7 16 9 17C6 17.6 5 18 4.6 18.4C7 21.6 9 22 12 22.4C10 23.4 9.6 24 9.6 24.6C14 28 19 27 22 24Z","#f2fdff"),magnet:Bi(35,yt("M9 9H18V25C18 33 30 33 30 25V9H39V25C39 45 9 45 9 25Z","#e0354a")+yt("M9 9H18V16H9Z","#eef2f6")+yt("M30 9H39V16H30Z","#eef2f6"))+Ks(40,8,4.4,"#7fe0ff")+Ks(9,12,3.4,"#7fe0ff"),fortune:le("M25 27C26 34 29 39 34 43","#3f8a34",3)+[0,90,180,270].map(s=>`<g transform="rotate(${s+45} 24 22)">${yt("M24 21C15 15 15 6 20 5.4C22.4 5 23.4 6.4 24 8C24.6 6.4 25.6 5 28 5.4C33 6 33 15 24 21Z","#5cc24a")+le("M24 18V11","#bdf0a0",.6)}</g>`).join("")+ti(24,22,2,"#ffd23f"),kevlar:yt("M24 4L40 9V23C40 33 33 40 24 44C15 40 8 33 8 23V9Z","#8d99ad")+Kt("M24 8L36.6 12V23C36.6 31 31 37 24 40.4Z","#c4cedd")+Kt("M24 8L11.4 12V23C11.4 31 17 37 24 40.4Z","#a9b5c8")+yt("M24 14L27 21L34 21.6L28.6 26L30.4 33L24 29L17.6 33L19.4 26L14 21.6L21 21Z","#e2b64a"),regen:yt("M18.6 12H29.4V18.6H36V29.4H29.4V36H18.6V29.4H12V18.6H18.6Z","#5dffa0")+Kt("M20.4 13.8H24V34H20.4V27.6H13.8V20.4H20.4Z","#d4ffe4")+le("M40 18C37 8 26 3 16 7","#b8ffd6",2.4)+le("M8 30C11 40 22 45 32 41","#b8ffd6",2.4)+Kt("M43.6 15L41 23.4L35.4 17.4Z","#b8ffd6")+Kt("M4.4 33L7 24.6L12.6 30.6Z","#b8ffd6"),targeting:ti(24,25,18,"#f4efe2")+ti(24,25,12.6,"#ff6a00")+ti(24,25,7,"#f4efe2")+ti(24,25,2.6,"#d9281e")+le("M25 24L38 11","#6b4320",2.4)+yt("M36 13L37 6L42 2.6L42 7.6L46 8L42 12.4Z","#7fe0ff"),emitter:yt("M24 15L33 24L24 33L15 24Z","#a070ff")+Kt("M24 17.6L30 24H24Z","#e4d6ff")+[0,90,180,270].map(s=>Bi(s+45,yt("M24 1.6L30.4 9H26.4V13.6H21.6V9H17.6Z","#d9c6ff"))).join(""),siphon:yt("M18 8L30 20L18 43L6 20Z","#c45aff")+Kt("M18 11L18 39L8.6 20.4Z","#eabfff")+Kt("M18 11L27 20.4H18Z","#dc94ff")+yt("M36 7L45 18H39.6V34H32.4V18H27Z","#ffe27a"),phase:[[-9,.28],[-4.5,.5],[2,1]].map(([s,t])=>`<g transform="translate(${s} 0)" opacity="${t}">${ti(27,10.6,5.6,"#9ec9ff")+yt("M22 18C27 16 33 17 35 21L38 30L34 31.6L32 27V34L36 43H30.6L26.6 36L22 43H16.6L21 33V26L17 30L14 26.6Z","#9ec9ff")}</g>`).join(""),leech:yt("M5 12C14 5 34 5 43 12C41 18 38 20 36 20L33 32L28 20.6H20L15 32L12 20C10 20 7 18 5 12Z","#ff4fa3")+Kt("M12.6 17.4H20L15.4 28Z","#ffffff")+Kt("M28 17.4H35.4L32.6 28Z","#ffffff")+yt("M24 27C28 33 30 36 30 39A6 6 0 0 1 18 39C18 36 20 33 24 27Z","#d9203e")+'<circle cx="22" cy="39" r="1.6" fill="#ffb3c2"/>',multishot:[-28,28,0].map(s=>`<g transform="rotate(${s} 24 44)">${le("M24 40V14","#c9945a",2.2)+yt("M24 3L30 14.6H18Z","#e8f9ff")+yt("M24 32L28 36V42L24 39L20 42V36Z","#5ac8ff")}</g>`).join(""),beacon:yt("M10 17C3 14 3 7 6 3C8 8 12 10 16 10Z","#e8dcc0")+yt("M38 17C45 14 45 7 42 3C40 8 36 10 32 10Z","#e8dcc0")+yt("M24 7C35 7 40 15 38 24C37.4 27 35 29 34 31V38H14V31C13 29 10.6 27 10 24C8 15 13 7 24 7Z","#f0e6d0")+yt("M13.6 19L22 22C22 27 15 28 13.6 24Z","#ff1f3a")+yt("M34.4 19L26 22C26 27 33 28 34.4 24Z","#ff1f3a")+Kt("M24 25.4L26.4 30H21.6Z","#3a2616")+le("M19 33V38M24 33V38M29 33V38","#3a2616",.4)};function Bf(s,t){const e=document.createElement("span");return e.className="wicon",e.style.setProperty("--ic",s),e.innerHTML=`<svg viewBox="-3 -3 54 54" aria-hidden="true"><rect x="-1.5" y="-1.5" width="51" height="51" rx="10" fill="#241a10" stroke="${s}" stroke-width="2.4"/><circle cx="24" cy="24" r="21" fill="${s}" opacity="0.16"/><circle cx="24" cy="24" r="14" fill="${s}" opacity="0.18"/>${t}</svg>`,e}const Ya=s=>Bf(gn[s].color,Op[s]),il=s=>Bf(s.color,Bp[s.id]??"");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const eh="187",Hp=0,Jh=1,Gp=2,ar=1,Vp=2,ir=3,As=0,Cn=1,Se=2,Qs=0,Ca=1,Ke=2,Qh=3,jh=4,Wp=5,wa=100,Xp=101,$p=102,qp=103,Yp=104,Zp=200,Kp=201,Jp=202,Qp=203,Hf=204,Gf=205,jp=206,t0=207,e0=208,n0=209,i0=210,s0=211,a0=212,r0=213,o0=214,nc=0,ic=1,sc=2,fr=3,ac=4,rc=5,oc=6,lc=7,nh=0,l0=1,c0=2,rs=0,ih=1,sh=2,ah=3,rh=4,oh=5,lh=6,ch=7,Vf=300,Da=301,dr=302,sl=303,al=304,Po=1e3,is=1001,cc=1002,xn=1003,h0=1004,Tr=1005,Fn=1006,rl=1007,ss=1008,ei=1009,Wf=1010,Xf=1011,pr=1012,hh=1013,$i=1014,Si=1015,On=1016,uh=1017,fh=1018,Na=1020,$f=35902,qf=35899,Yf=1021,Zf=1022,Xi=1023,Cs=1026,ws=1027,dh=1028,ph=1029,js=1030,mh=1031,gh=1033,_o=33776,yo=33777,bo=33778,So=33779,hc=35840,uc=35841,fc=35842,dc=35843,pc=36196,mc=37492,gc=37496,xc=37488,Mc=37489,Lo=37490,vc=37491,_c=37808,yc=37809,bc=37810,Sc=37811,wc=37812,Ec=37813,Tc=37814,Ac=37815,Cc=37816,Rc=37817,Pc=37818,Lc=37819,Ic=37820,kc=37821,Dc=36492,Nc=36494,Uc=36495,Fc=36283,Oc=36284,Io=36285,zc=36286,u0=3200,ko=0,f0=1,Ss="",Wn="srgb",Do="srgb-linear",No="linear",be="srgb",ol=7680,d0=519,p0=512,m0=513,g0=514,Kf=515,x0=516,M0=517,Jf=518,Qf=519,v0=35044,Ai=35048,tu="300 es",wi=2e3,mr=2001;function _0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Uo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function y0(){const s=Uo("canvas");return s.style.display="block",s}const eu={};function nu(...s){const t="THREE."+s.shift();console.log(t,...s)}function jf(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Wt(...s){s=jf(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function _e(...s){s=jf(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function wo(...s){const t=s.join(" ");t in eu||(eu[t]=!0,Wt(...s))}function b0(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const S0={[nc]:nc,[sc]:oc,[ac]:ac,[fr]:rc,[ic]:ic,[oc]:sc,[lc]:lc,[rc]:fr};class na{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let iu=1234567;const rr=Math.PI/180,gr=180/Math.PI;function Ha(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function re(s,t,e){return Math.max(t,Math.min(e,s))}function xh(s,t){return(s%t+t)%t}function w0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function E0(s,t,e){return s!==t?(e-s)/(t-s):0}function or(s,t,e){return(1-e)*s+e*t}function T0(s,t,e,n){return or(s,t,1-Math.exp(-e*n))}function A0(s,t=1){return t-Math.abs(xh(s,t*2)-t)}function C0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function R0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function P0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function L0(s,t){return s+Math.random()*(t-s)}function I0(s){return s*(.5-Math.random())}function k0(s){s!==void 0&&(iu=s);let t=iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function D0(s){return s*rr}function N0(s){return s*gr}function U0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function F0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function td(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function O0(s,t,e,n,i){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),h=r((t+n)/2),u=a((t-n)/2),f=r((t-n)/2),d=a((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(s,t){if(t.constructor===Float32Array)return s;const e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function nd(s,t){if(t.constructor===Float32Array)return s;const e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const z0={DEG2RAD:rr,RAD2DEG:gr,generateUUID:Ha,clamp:re,euclideanModulo:xh,mapLinear:w0,inverseLerp:E0,lerp:or,damp:T0,pingpong:A0,smoothstep:C0,smootherstep:R0,randInt:P0,randFloat:L0,randFloatSpread:I0,seededRandom:k0,degToRad:D0,radToDeg:N0,isPowerOfTwo:U0,ceilPowerOfTwo:F0,floorPowerOfTwo:td,setQuaternionFromProperEuler:O0,normalize:nd,denormalize:ed},Dh=class Dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dh.prototype.isVector2=!0;let Ot=Dh;class cs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=a[r+0],d=a[r+1],p=a[r+2],x=a[r+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),y=Math.sin(M);g=Math.sin(g*M)/y,o=Math.sin(o*M)/y,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],f=a[r+1],d=a[r+2],p=a[r+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),f=l(n/2),d=l(i/2),p=l(a/2);switch(r){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(a+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Nh=class Nh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nh.prototype.isVector3=!0;let H=Nh;const ll=new H,su=new cs,Uh=class Uh{constructor(t,e,n,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],M=i[1],y=i[4],b=i[7],A=i[2],T=i[5],v=i[8];return a[0]=r*x+o*M+l*A,a[3]=r*m+o*y+l*T,a[6]=r*g+o*b+l*v,a[1]=c*x+h*M+u*A,a[4]=c*m+h*y+u*T,a[7]=c*g+h*b+u*v,a[2]=f*x+d*M+p*A,a[5]=f*m+d*y+p*T,a[8]=f*g+d*b+p*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,f=o*l-h*a,d=c*a-r*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*r)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*a-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return wo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(t,e)),this}rotate(t){return wo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return wo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uh.prototype.isMatrix3=!0;let qt=Uh;const cl=new qt,au=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B0(){const s={enabled:!0,workingColorSpace:Do,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===be&&(i.r=os(i.r),i.g=os(i.g),i.b=os(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===be&&(i.r=Ra(i.r),i.g=Ra(i.g),i.b=Ra(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ss?No:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Do]:{primaries:t,whitePoint:n,transfer:No,toXYZ:au,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:au,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),s}const ue=B0();function os(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ra(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ra;class H0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ra===void 0&&(ra=Uo("canvas")),ra.width=t.width,ra.height=t.height;const i=ra.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ra}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Uo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=os(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(os(e[n]/255)*255):e[n]=os(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let G0=0;class vh{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Ha(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(hl(i[r].image)):a.push(hl(i[r]))}else a=hl(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function hl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?H0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}let V0=0;const ul=new H;class Rn extends na{constructor(t=Rn.DEFAULT_IMAGE,e=Rn.DEFAULT_MAPPING,n=is,i=is,a=Fn,r=ss,o=Xi,l=ei,c=Rn.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ha(),this.name="",this.source=new vh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Po:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Po:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Vf;Rn.DEFAULT_ANISOTROPY=1;const Fh=class Fh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,b=(d+1)/2,A=(g+1)/2,T=(h+f)/4,v=(u+x)/4,S=(p+m)/4;return y>b&&y>A?y<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(y),i=T/n,a=v/n):b>A?b<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),n=T/i,a=S/i):A<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(A),n=v/a,i=S/a),this.set(n,i,a,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fh.prototype.isVector4=!0;let ze=Fh;class W0 extends na{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];const i=n.count;for(let a=0;a<i;a++)this.textures[a]=new Rn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new vh(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends W0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _h extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class X0 extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Wo=class Wo{constructor(t,e,n,i,a,r,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,u,f,d,p,x,m)}set(t,e,n,i,a,r,o,l,c,h,u,f,d,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/oa.setFromMatrixColumn(t,0).length(),a=1/oa.setFromMatrixColumn(t,1).length(),r=1/oa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-r*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*h,e[9]=x-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=r*l,d=r*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($0,t,q0)}lookAt(t,e,n){const i=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ms.crossVectors(n,Zn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ms.crossVectors(n,Zn)),ms.normalize(),Ar.crossVectors(Zn,ms),i[0]=ms.x,i[4]=Ar.x,i[8]=Zn.x,i[1]=ms.y,i[5]=Ar.y,i[9]=Zn.y,i[2]=ms.z,i[6]=Ar.z,i[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],y=n[7],b=n[11],A=n[15],T=i[0],v=i[4],S=i[8],D=i[12],L=i[1],w=i[5],R=i[9],k=i[13],P=i[2],I=i[6],U=i[10],B=i[14],W=i[3],G=i[7],K=i[11],tt=i[15];return a[0]=r*T+o*L+l*P+c*W,a[4]=r*v+o*w+l*I+c*G,a[8]=r*S+o*R+l*U+c*K,a[12]=r*D+o*k+l*B+c*tt,a[1]=h*T+u*L+f*P+d*W,a[5]=h*v+u*w+f*I+d*G,a[9]=h*S+u*R+f*U+d*K,a[13]=h*D+u*k+f*B+d*tt,a[2]=p*T+x*L+m*P+g*W,a[6]=p*v+x*w+m*I+g*G,a[10]=p*S+x*R+m*U+g*K,a[14]=p*D+x*k+m*B+g*tt,a[3]=M*T+y*L+b*P+A*W,a[7]=M*v+y*w+b*I+A*G,a[11]=M*S+y*R+b*U+A*K,a[15]=M*D+y*k+b*B+A*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=l*d-c*f,y=o*d-c*u,b=o*f-l*u,A=r*d-c*h,T=r*f-l*h,v=r*u-o*h;return e*(x*M-m*y+g*b)-n*(p*M-m*A+g*T)+i*(p*y-x*A+g*v)-a*(p*b-x*T+m*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-n*(a*h-o*l)+i*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*o-n*r,y=e*l-i*r,b=e*c-a*r,A=n*l-i*o,T=n*c-a*o,v=i*c-a*l,S=h*x-u*p,D=h*m-f*p,L=h*g-d*p,w=u*m-f*x,R=u*g-d*x,k=f*g-d*m,P=M*k-y*R+b*w+A*L-T*D+v*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return t[0]=(o*k-l*R+c*w)*I,t[1]=(i*R-n*k-a*w)*I,t[2]=(x*v-m*T+g*A)*I,t[3]=(f*T-u*v-d*A)*I,t[4]=(l*L-r*k-c*D)*I,t[5]=(e*k-i*L+a*D)*I,t[6]=(m*b-p*v-g*y)*I,t[7]=(h*v-f*b+d*y)*I,t[8]=(r*R-o*L+c*S)*I,t[9]=(n*L-e*R-a*S)*I,t[10]=(p*T-x*b+g*M)*I,t[11]=(u*b-h*T-d*M)*I,t[12]=(o*D-r*w-l*S)*I,t[13]=(e*w-n*D+i*S)*I,t[14]=(x*y-p*A-m*M)*I,t[15]=(h*A-u*y+f*M)*I,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,f=a*c,d=a*h,p=a*u,x=r*h,m=r*u,g=o*u,M=l*c,y=l*h,b=l*u,A=n.x,T=n.y,v=n.z;return i[0]=(1-(x+g))*A,i[1]=(d+b)*A,i[2]=(p-y)*A,i[3]=0,i[4]=(d-b)*T,i[5]=(1-(f+g))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(p+y)*v,i[9]=(m-M)*v,i[10]=(1-(f+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=oa.set(i[0],i[1],i[2]).length();const o=oa.set(i[4],i[5],i[6]).length(),l=oa.set(i[8],i[9],i[10]).length();a<0&&(r=-r),mi.copy(this);const c=1/r,h=1/o,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,i,a,r,o=wi,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,x;if(l)p=a/(r-a),x=r*a/(r-a);else if(o===wi)p=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===mr)p=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=wi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,x;if(l)p=1/(r-a),x=r/(r-a);else if(o===wi)p=-2/(r-a),x=-(r+a)/(r-a);else if(o===mr)p=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Wo.prototype.isMatrix4=!0;let Le=Wo;const oa=new H,mi=new Le,$0=new H(0,0,0),q0=new H(1,1,1),ms=new H,Ar=new H,Zn=new H,ou=new Le,lu=new cs;class hs{constructor(t=0,e=0,n=0,i=hs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hs.DEFAULT_ORDER="XYZ";class id{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Y0=0;const cu=new H,la=new cs,Yi=new Le,Cr=new H,Za=new H,Z0=new H,K0=new cs,hu=new H(1,0,0),uu=new H(0,1,0),fu=new H(0,0,1),du={type:"added"},J0={type:"removed"},ca={type:"childadded",child:null},fl={type:"childremoved",child:null};class ke extends na{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new H,e=new hs,n=new cs,i=new H(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new qt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new id,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return la.setFromAxisAngle(t,e),this.quaternion.multiply(la),this}rotateOnWorldAxis(t,e){return la.setFromAxisAngle(t,e),this.quaternion.premultiply(la),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cr.copy(t):Cr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Za,Cr,this.up):Yi.lookAt(Cr,Za,this.up),this.quaternion.setFromRotationMatrix(Yi),i&&(Yi.extractRotation(i.matrixWorld),la.setFromRotationMatrix(Yi),this.quaternion.premultiply(la.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),ca.child=t,this.dispatchEvent(ca),ca.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J0),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),ca.child=t,this.dispatchEvent(ca),ca.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,t,Z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,K0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*i,a[13]+=n-a[1]*e-a[5]*n-a[9]*i,a[14]+=i-a[2]*e-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ke.DEFAULT_UP=new H(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ei extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q0={type:"move"};class dl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function pl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=xh(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=pl(r,a,t+1/3),this.g=pl(r,a,t),this.b=pl(r,a,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=Wn){function n(a){a!==void 0&&parseFloat(a)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){const n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=Ra(t.r),this.g=Ra(t.g),this.b=Ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return ue.workingToColorSpace(yn.copy(this),t),Math.round(re(yn.r*255,0,255))*65536+Math.round(re(yn.g*255,0,255))*256+Math.round(re(yn.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(yn.copy(this),e);const n=yn.r,i=yn.g,a=yn.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Wn){ue.workingToColorSpace(yn.copy(this),t);const e=yn.r,n=yn.g,i=yn.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(Rr);const n=or(gs.h,Rr.h,e),i=or(gs.s,Rr.s,e),a=or(gs.l,Rr.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new ut;ut.NAMES=sd;class yh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=n}clone(){return new yh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ad extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const gi=new H,Zi=new H,ml=new H,Ki=new H,ha=new H,ua=new H,pu=new H,gl=new H,xl=new H,Ml=new H,vl=new ze,_l=new ze,yl=new ze;class bi{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gi.subVectors(t,e),i.cross(gi);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){gi.subVectors(i,e),Zi.subVectors(n,e),ml.subVectors(t,e);const r=gi.dot(gi),o=gi.dot(Zi),l=gi.dot(ml),c=Zi.dot(Zi),h=Zi.dot(ml),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(r*h-o*l)*f;return a.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ki.x),l.addScaledVector(r,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return vl.setScalar(0),_l.setScalar(0),yl.setScalar(0),vl.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,n),yl.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(vl,a.x),r.addScaledVector(_l,a.y),r.addScaledVector(yl,a.z),r}static isFrontFacing(t,e,n,i){return gi.subVectors(n,e),Zi.subVectors(t,e),gi.cross(Zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),gi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return bi.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;ha.subVectors(i,n),ua.subVectors(a,n),gl.subVectors(t,n);const l=ha.dot(gl),c=ua.dot(gl);if(l<=0&&c<=0)return e.copy(n);xl.subVectors(t,i);const h=ha.dot(xl),u=ua.dot(xl);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(ha,r);Ml.subVectors(t,a);const d=ha.dot(Ml),p=ua.dot(Ml);if(p>=0&&d<=p)return e.copy(a);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ua,o);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return pu.subVectors(a,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(pu,o);const g=1/(m+x+f);return r=x*g,o=f*g,e.copy(n).addScaledVector(ha,r).addScaledVector(ua,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ia{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,xi):xi.fromBufferAttribute(a,r),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ka),Lr.subVectors(this.max,Ka),fa.subVectors(t.a,Ka),da.subVectors(t.b,Ka),pa.subVectors(t.c,Ka),xs.subVectors(da,fa),Ms.subVectors(pa,da),Fs.subVectors(fa,pa);let e=[0,-xs.z,xs.y,0,-Ms.z,Ms.y,0,-Fs.z,Fs.y,xs.z,0,-xs.x,Ms.z,0,-Ms.x,Fs.z,0,-Fs.x,-xs.y,xs.x,0,-Ms.y,Ms.x,0,-Fs.y,Fs.x,0];return!bl(e,fa,da,pa,Lr)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,fa,da,pa,Lr))?!1:(Ir.crossVectors(xs,Ms),e=[Ir.x,Ir.y,Ir.z],bl(e,fa,da,pa,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ji=[new H,new H,new H,new H,new H,new H,new H,new H],xi=new H,Pr=new ia,fa=new H,da=new H,pa=new H,xs=new H,Ms=new H,Fs=new H,Ka=new H,Lr=new H,Ir=new H,Os=new H;function bl(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Os.fromArray(s,a);const o=i.x*Math.abs(Os.x)+i.y*Math.abs(Os.y)+i.z*Math.abs(Os.z),l=t.dot(Os),c=e.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const We=new H,kr=new Ot;let j0=0;class Pn extends na{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=v0,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?Mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ed(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):nd(t,this.array)}}class rd extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class od extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const tm=new ia,Ja=new H,Sl=new H;class _r{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ja.subVectors(t,this.center);const e=Ja.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ja,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ja.copy(t.center).add(Sl)),this.expandByPoint(Ja.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let em=0;const oi=new Le,wl=new ke,ma=new H,Kn=new ia,Qa=new ia,ln=new H;class Be extends na{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_0(t)?od:rd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new qt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Kn.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Qa.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Kn.min,Qa.min),Kn.expandByPoint(ln),ln.addVectors(Kn.max,Qa.max),Kn.expandByPoint(ln)):(Kn.expandByPoint(Qa.min),Kn.expandByPoint(Qa.max))}Kn.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)ln.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(ln));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(ma.fromBufferAttribute(t,c),ln.add(ma)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new H,l[D]=new H;const h=new H,u=new H,f=new H,d=new Ot,p=new Ot,x=new Ot,m=new H,g=new H;function M(D,L,w){c[D]=c[L]=c[w]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,w),d.fromBufferAttribute(a,D),p.fromBufferAttribute(a,L),x.fromBufferAttribute(a,w),u.sub(h),f.sub(h),p.sub(d),x.sub(d);const R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(R),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),o[D].add(m),o[L].add(m),o[w].add(m),l[D].add(g),l[L].add(g),l[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,L=y.length;D<L;++D){const w=y[D],R=w.start,k=w.count;for(let P=R,I=R+k;P<I;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const b=new H,A=new H,T=new H,v=new H;function S(D){T.fromBufferAttribute(i,D),v.copy(T);const L=o[D];b.copy(L),b.sub(T.multiplyScalar(T.dot(L))).normalize(),A.crossVectors(v,L);const R=A.dot(l[D])<0?-1:1;r.setXYZW(D,b.x,b.y,b.z,R)}for(let D=0,L=n.count;D<L;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new H,a=new H,r=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Pn(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const El=new H,nm=new H,im=new qt;class bs{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=El.subVectors(n,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(El),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||im.getNormalMatrix(t),i=this.coplanarPoint(El).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let sm=0;class Ga extends na{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Ha(),this.name="",this.type="Material",this.blending=Ca,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hf,this.blendDst=Gf,this.blendEquation=wa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Qi=new H,Tl=new H,Dr=new H,Nr=new H;class am{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Tl.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),Nr.copy(this.origin).sub(Tl);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Dr),o=Nr.dot(this.direction),l=-Nr.dot(Dr),c=Nr.lengthSq(),h=Math.abs(1-r*r);let u,f,d,p;if(h>0)if(u=r*l-o,f=r*o-l,p=a*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Tl).addScaledVector(Dr,f),d}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);const n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,i,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,p=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=n.x-r.x,M=n.y-r.y,y=n.z-r.z,b=Math.abs(l),A=Math.abs(c),T=Math.abs(h);let v,S,D,L,w,R,k,P,I,U,B,W;if(b>=A&&b>=T?(D=l,R=u,I=p,W=g,l>=0?(v=c,S=h,L=f,w=d,k=x,P=m,U=M,B=y):(v=h,S=c,L=d,w=f,k=m,P=x,U=y,B=M)):A>=T?(D=c,R=f,I=x,W=M,c>=0?(v=h,S=l,L=d,w=u,k=m,P=p,U=y,B=g):(v=l,S=h,L=u,w=d,k=p,P=m,U=g,B=y)):(D=h,R=d,I=m,W=y,h>=0?(v=l,S=c,L=u,w=f,k=p,P=x,U=g,B=M):(v=c,S=l,L=f,w=u,k=x,P=p,U=M,B=g)),D===0)return null;const G=v/D,K=S/D,tt=1/D,St=L-G*R,Rt=w-K*R,Q=k-G*I,dt=P-K*I,Tt=U-G*W,Ut=B-K*W,lt=Tt*dt-Ut*Q,Gt=St*Ut-Rt*Tt,De=Q*Rt-dt*St;if(i){if(lt<0||Gt<0||De<0)return null}else if((lt<0||Gt<0||De<0)&&(lt>0||Gt>0||De>0))return null;const zt=lt+Gt+De;if(zt===0)return null;const ge=tt*(lt*R+Gt*I+De*W);return(zt>0?ge<0:ge>0)?null:this.at(ge/zt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt extends Ga{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mu=new Le,zs=new am,Ur=new _r,gu=new H,Fr=new H,Or=new H,zr=new H,Al=new H,Br=new H,xu=new H,Hr=new H;class Pe extends ke{constructor(t=new Be,e=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){Br.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(Al.fromBufferAttribute(u,t),r?Br.addScaledVector(Al,h):Br.addScaledVector(Al.sub(e),h))}e.add(Br)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(a),zs.copy(t.ray).recast(t.near),!(Ur.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ur,gu)===null||zs.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(a).invert(),zs.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=r[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,A=y;b<A;b+=3){const T=o.getX(b),v=o.getX(b+1),S=o.getX(b+2);i=Gr(this,g,t,n,c,h,u,T,v,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const M=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);i=Gr(this,r,t,n,c,h,u,M,y,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=r[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,A=y;b<A;b+=3){const T=b,v=b+1,S=b+2;i=Gr(this,g,t,n,c,h,u,T,v,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const M=m,y=m+1,b=m+2;i=Gr(this,r,t,n,c,h,u,M,y,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function rm(s,t,e,n,i,a,r,o){let l;if(t.side===Cn?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===As,o),l===null)return null;Hr.copy(o),Hr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Hr);return c<e.near||c>e.far?null:{distance:c,point:Hr.clone(),object:s}}function Gr(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,Fr),s.getVertexPosition(l,Or),s.getVertexPosition(c,zr);const h=rm(s,t,e,n,Fr,Or,zr,xu);if(h){const u=new H;bi.getBarycoord(xu,Fr,Or,zr,u),i&&(h.uv=bi.getInterpolatedAttribute(i,o,l,c,u,new Ot)),a&&(h.uv1=bi.getInterpolatedAttribute(a,o,l,c,u,new Ot)),r&&(h.normal=bi.getInterpolatedAttribute(r,o,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new H,materialIndex:0};bi.getNormal(Fr,Or,zr,f.normal),h.face=f,h.barycoord=u}return h}class ld extends Rn{constructor(t=null,e=1,n=1,i,a,r,o,l,c=xn,h=xn,u,f){super(null,r,o,l,c,h,i,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bc extends Pn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ga=new Le,Mu=new Le,Vr=[],vu=new ia,om=new Le,ja=new Pe,tr=new _r;class ni extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,om)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ia),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ga),vu.copy(t.boundingBox).applyMatrix4(ga),this.boundingBox.union(vu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _r),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ga),tr.copy(t.boundingSphere).applyMatrix4(ga),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,ga),Mu.multiplyMatrices(n,ga),ja.matrixWorld=Mu,ja.raycast(t,Vr);for(let r=0,o=Vr.length;r<o;r++){const l=Vr[r];l.instanceId=a,l.object=this,e.push(l)}Vr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ld(new Float32Array(i*this.count),i,this.count,dh,Si));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bs=new _r,lm=new Ot(.5,.5),Wr=new H;class xr{constructor(t=new bs,e=new bs,n=new bs,i=new bs,a=new bs,r=new bs){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi,n=!1){const i=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],d=a[7],p=a[8],x=a[9],m=a[10],g=a[11],M=a[12],y=a[13],b=a[14],A=a[15];if(i[0].setComponents(c-r,d-h,g-p,A-M).normalize(),i[1].setComponents(c+r,d+h,g+p,A+M).normalize(),i[2].setComponents(c+o,d+u,g+x,A+y).normalize(),i[3].setComponents(c-o,d-u,g-x,A-y).normalize(),n)i[4].setComponents(l,f,m,b).normalize(),i[5].setComponents(c-l,d-f,g-m,A-b).normalize();else if(i[4].setComponents(c-l,d-f,g-m,A-b).normalize(),e===wi)i[5].setComponents(c+l,d+f,g+m,A+b).normalize();else if(e===mr)i[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);const e=lm.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Wr.x=i.normal.x>0?t.max.x:t.min.x,Wr.y=i.normal.y>0?t.max.y:t.min.y,Wr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const _u=new Le;class bh{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const a=e[i];_u.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[i]===void 0&&(n[i]=new xr),n[i].setFromProjectionMatrix(_u,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new xr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new bh().copy(this)}}class cd extends Rn{constructor(t=[],e=Da,n,i,a,r,o,l,c,h){super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xo extends Rn{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ua extends Rn{constructor(t,e,n=$i,i,a,r,o=xn,l=xn,c,h=Cs,u=1){if(h!==Cs&&h!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class hd extends Ua{constructor(t,e=$i,n=Da,i,a,r=xn,o=xn,l,c=Cs){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ud extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ps extends Be{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,a,4),p("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function p(x,m,g,M,y,b,A,T,v,S,D){const L=b/v,w=A/S,R=b/2,k=A/2,P=T/2,I=v+1,U=S+1;let B=0,W=0;const G=new H;for(let K=0;K<U;K++){const tt=K*w-k;for(let St=0;St<I;St++){const Rt=St*L-R;G[x]=Rt*M,G[m]=tt*y,G[g]=P,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(St/v),u.push(1-K/S),B+=1}}for(let K=0;K<S;K++)for(let tt=0;tt<v;tt++){const St=f+tt+I*K,Rt=f+tt+I*(K+1),Q=f+(tt+1)+I*(K+1),dt=f+(tt+1)+I*K;l.push(St,Rt,dt),l.push(Rt,Q,dt),W+=6}o.addGroup(d,W,D),d+=W,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ta extends Be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new H,h=new Ot;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class jt extends Be{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],f=[],d=[];let p=0;const x=[],m=n/2;let g=0;M(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function M(){const b=new H,A=new H;let T=0;const v=(e-t)/n;for(let S=0;S<=a;S++){const D=[],L=S/a,w=L*(e-t)+t;for(let R=0;R<=i;R++){const k=R/i,P=k*l+o,I=Math.sin(P),U=Math.cos(P);A.x=w*I,A.y=-L*n+m,A.z=w*U,u.push(A.x,A.y,A.z),b.set(I,v,U).normalize(),f.push(b.x,b.y,b.z),d.push(k,1-L),D.push(p++)}x.push(D)}for(let S=0;S<i;S++)for(let D=0;D<a;D++){const L=x[D][S],w=x[D+1][S],R=x[D+1][S+1],k=x[D][S+1];(t>0||D!==0)&&(h.push(L,w,k),T+=3),(e>0||D!==a-1)&&(h.push(w,R,k),T+=3)}c.addGroup(g,T,0),g+=T}function y(b){const A=p,T=new Ot,v=new H;let S=0;const D=b===!0?t:e,L=b===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,m*L,0),f.push(0,L,0),d.push(.5,.5),p++;const w=p;for(let R=0;R<=i;R++){const P=R/i*l+o,I=Math.cos(P),U=Math.sin(P);v.x=D*U,v.y=m*L,v.z=D*I,u.push(v.x,v.y,v.z),f.push(0,L,0),T.x=I*.5+.5,T.y=U*.5*L+.5,d.push(T.x,T.y),p++}for(let R=0;R<i;R++){const k=A+R,P=w+R;b===!0?h.push(P,P+1,k):h.push(P+1,P,k),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Je extends jt{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Je(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Va extends Be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(a.slice(),3)),this.setAttribute("uv",new te(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new H,b=new H,A=new H;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],b),d(e[T+2],A),l(y,b,A,M)}function l(M,y,b,A){const T=A+1,v=[];for(let S=0;S<=T;S++){v[S]=[];const D=M.clone().lerp(b,S/T),L=y.clone().lerp(b,S/T),w=T-S;for(let R=0;R<=w;R++)R===0&&S===T?v[S][R]=D:v[S][R]=D.clone().lerp(L,R/w)}for(let S=0;S<T;S++)for(let D=0;D<2*(T-S)-1;D++){const L=Math.floor(D/2);D%2===0?(f(v[S][L+1]),f(v[S+1][L]),f(v[S][L])):(f(v[S][L+1]),f(v[S+1][L+1]),f(v[S+1][L]))}}function c(M){const y=new H;for(let b=0;b<a.length;b+=3)y.x=a[b+0],y.y=a[b+1],y.z=a[b+2],y.normalize().multiplyScalar(M),a[b+0]=y.x,a[b+1]=y.y,a[b+2]=y.z}function h(){const M=new H;for(let y=0;y<a.length;y+=3){M.x=a[y+0],M.y=a[y+1],M.z=a[y+2];const b=m(M)/2/Math.PI+.5,A=g(M)/Math.PI+.5;r.push(b,1-A)}p(),u()}function u(){for(let M=0;M<r.length;M+=6){const y=r[M+0],b=r[M+2],A=r[M+4],T=Math.max(y,b,A),v=Math.min(y,b,A);T>.9&&v<.1&&(y<.2&&(r[M+0]+=1),b<.2&&(r[M+2]+=1),A<.2&&(r[M+4]+=1))}}function f(M){a.push(M.x,M.y,M.z)}function d(M,y){const b=M*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function p(){const M=new H,y=new H,b=new H,A=new H,T=new Ot,v=new Ot,S=new Ot;for(let D=0,L=0;D<a.length;D+=9,L+=6){M.set(a[D+0],a[D+1],a[D+2]),y.set(a[D+3],a[D+4],a[D+5]),b.set(a[D+6],a[D+7],a[D+8]),T.set(r[L+0],r[L+1]),v.set(r[L+2],r[L+3]),S.set(r[L+4],r[L+5]),A.copy(M).add(y).add(b).divideScalar(3);const w=m(A);x(T,L+0,M,w),x(v,L+2,y,w),x(S,L+4,b,w)}}function x(M,y,b,A){A<0&&M.x===1&&(r[y]=M.x-1),b.x===0&&b.z===0&&(r[y]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.vertices,t.indices,t.radius,t.detail)}}class $o extends Va{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $o(t.radius,t.detail)}}class cm{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const h=n[i],f=n[i+1]-h,d=(r-h)/f;return(i+d)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=e||(r.isVector2?new Ot:new H);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new H,i=[],a=[],r=[],o=new H,l=new Le;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new H)}a[0]=new H,r[0]=new H;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(re(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,p))}r[d].crossVectors(i[d],a[d])}if(e===!0){let d=Math.acos(re(a[0].dot(a[t]),-1,1));d/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(d=-d);for(let p=1;p<=t;p++)a[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}function Sh(){let s=0,t=0,e=0,n=0;function i(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let f=(r-a)/c-(o-a)/(c+h)+(o-r)/h,d=(o-r)/h-(l-r)/(h+u)+(l-o)/u;f*=h,d*=h,i(r,o,f,d)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+n*o}}}const yu=new H,bu=new H,Cl=new Sh,Rl=new Sh,Pl=new Sh;class hm extends cm{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new H){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%a]:(bu.subVectors(i[0],i[1]).add(i[0]),c=bu);const u=i[o%a],f=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(yu.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=yu),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Cl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Rl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Pl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Rl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Pl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Cl.calc(l),Rl.calc(l),Pl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new H().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Tn extends Va{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tn(t.radius,t.detail)}}class us extends Va{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new us(t.radius,t.detail)}}class Ls extends Be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const M=g*f-r;for(let y=0;y<c;y++){const b=y*u-a;p.push(b,-M,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const y=M+c*g,b=M+c*(g+1),A=M+1+c*(g+1),T=M+1+c*g;d.push(y,b,T),d.push(b,A,T)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xn extends Be{constructor(t=.5,e=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new H,p=new Ot;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const g=a+m/n*r;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let g=0;g<n;g++){const M=g+m,y=M,b=M+n+1,A=M+n+2,T=M+1;o.push(y,b,T),o.push(b,A,T)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wa extends Be{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new H,f=new H,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const M=[],y=g/n,b=r+y*o,A=t*Math.cos(b),T=Math.sqrt(t*t-A*A);let v=0;g===0&&r===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const D=S/e,L=i+D*a;u.x=-T*Math.cos(L),u.y=A,u.z=T*Math.sin(L),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(D+v,1-y),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){const y=h[g][M+1],b=h[g][M],A=h[g+1][M],T=h[g+1][M+1];(g!==0||r>0)&&d.push(y,b,T),(g!==n-1||l<Math.PI)&&d.push(b,A,T)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qo extends Va{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qo(t.radius,t.detail)}}class $n extends Be{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],f=new H,d=new H,p=new H;for(let x=0;x<=n;x++){const m=r+x/n*o;for(let g=0;g<=i;g++){const M=g/i*a;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){const g=(i+1)*x+m-1,M=(i+1)*(x-1)+m-1,y=(i+1)*(x-1)+m,b=(i+1)*x+m;l.push(g,M,b),l.push(M,y,b)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Fa(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Su(i))i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Su(i[0])){const a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();t[e][n]=a}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Dn(s){const t={};for(let e=0;e<s.length;e++){const n=Fa(s[e]);for(const i in n)t[i]=n[i]}return t}function Su(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function um(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Mr={clone:Fa,merge:Dn};var fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends Ga{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fa(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(i.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class dd extends An{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pm extends Ga{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nn extends Ga{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=nh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mm extends Ga{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gm extends Ga{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class pd extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class md extends pd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ll=new Le,wu=new H,Eu=new H;class xm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=i?i.z/a.x:1,o=i?i.w/a.y:1,l=i?i.x/a.x:0,c=i?i.y/a.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xr=new H,$r=new cs,Ii=new H;class gd extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xr,$r,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,$r,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Xr,$r,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,$r,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const vs=new H,Tu=new Ot,Au=new Ot;class fi extends gd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,Au),e.subVectors(Au,Tu)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(rr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class wh extends gd{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mm extends xm{constructor(){super(new wh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xd extends pd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Mm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const xa=-90,Ma=1;class Hc extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new fi(xa,Ma,t,e);i.layers=this.layers,this.add(i);const a=new fi(xa,Ma,t,e);a.layers=this.layers,this.add(a);const r=new fi(xa,Ma,t,e);r.layers=this.layers,this.add(r);const o=new fi(xa,Ma,t,e);o.layers=this.layers,this.add(o);const l=new fi(xa,Ma,t,e);l.layers=this.layers,this.add(l);const c=new fi(xa,Ma,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class vm extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class _m{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ym.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ym(){this._document.hidden===!1&&this.reset()}function Cu(s,t,e,n){const i=bm(n);switch(e){case Yf:return s*t;case dh:return s*t/i.components*i.byteLength;case ph:return s*t/i.components*i.byteLength;case js:return s*t*2/i.components*i.byteLength;case mh:return s*t*2/i.components*i.byteLength;case Zf:return s*t*3/i.components*i.byteLength;case Xi:return s*t*4/i.components*i.byteLength;case gh:return s*t*4/i.components*i.byteLength;case _o:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uc:case dc:return Math.max(s,16)*Math.max(t,8)/4;case hc:case fc:return Math.max(s,8)*Math.max(t,8)/2;case pc:case mc:case xc:case Mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case gc:case Lo:case vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Nc:case Uc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Io:case zc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(s){switch(s){case ei:case Wf:return{byteLength:1,components:1};case pr:case Xf:case On:return{byteLength:2,components:1};case uh:case fh:return{byteLength:2,components:4};case $i:case hh:case Si:return{byteLength:4,components:1};case $f:case qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eh}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Md(){let s=null,t=!1,e=null,n=null;function i(a,r){n=s.requestAnimationFrame(i),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Sm(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,u1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,d1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform float backgroundBlurriness;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,P1=`#if DEPTH_PACKING == 3200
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
}`,L1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,z1=`#define LAMBERT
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
}`,B1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,G1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,W1=`#define NORMAL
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
}`,X1=`#define PHONG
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
}`,$1=`#define PHONG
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
}`,q1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,Z1=`#define TOON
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
}`,K1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:wm,alphahash_pars_fragment:Em,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Cm,alphatest_pars_fragment:Rm,aomap_fragment:Pm,aomap_pars_fragment:Lm,batching_pars_vertex:Im,batching_vertex:km,begin_vertex:Dm,beginnormal_vertex:Nm,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:$m,common:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:Km,emissivemap_fragment:Jm,emissivemap_pars_fragment:Qm,colorspace_fragment:jm,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:ag,fog_vertex:rg,fog_pars_vertex:og,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:Mg,lights_phong_pars_fragment:vg,lights_physical_fragment:_g,lights_physical_pars_fragment:yg,lights_fragment_begin:bg,lights_fragment_maps:Sg,lights_fragment_end:wg,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Rg,map_fragment:Pg,map_pars_fragment:Lg,map_particle_fragment:Ig,map_particle_pars_fragment:kg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Ug,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:zg,morphtarget_vertex:Bg,normal_fragment_begin:Hg,normal_fragment_maps:Gg,normal_pars_fragment:Vg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Kg,opaque_fragment:Jg,packing:Qg,premultiplied_alpha_fragment:jg,project_vertex:t1,dithering_fragment:e1,dithering_pars_fragment:n1,roughnessmap_fragment:i1,roughnessmap_pars_fragment:s1,shadowmap_pars_fragment:a1,shadowmap_pars_vertex:r1,shadowmap_vertex:o1,shadowmask_pars_fragment:l1,skinbase_vertex:c1,skinning_pars_vertex:h1,skinning_vertex:u1,skinnormal_vertex:f1,specularmap_fragment:d1,specularmap_pars_fragment:p1,tonemapping_fragment:m1,tonemapping_pars_fragment:g1,transmission_fragment:x1,transmission_pars_fragment:M1,uv_pars_fragment:v1,uv_pars_vertex:_1,uv_vertex:y1,worldpos_vertex:b1,background_vert:S1,background_frag:w1,backgroundCube_vert:E1,backgroundCube_frag:T1,cube_vert:A1,cube_frag:C1,depth_vert:R1,depth_frag:P1,distance_vert:L1,distance_frag:I1,equirect_vert:k1,equirect_frag:D1,linedashed_vert:N1,linedashed_frag:U1,meshbasic_vert:F1,meshbasic_frag:O1,meshlambert_vert:z1,meshlambert_frag:B1,meshmatcap_vert:H1,meshmatcap_frag:G1,meshnormal_vert:V1,meshnormal_frag:W1,meshphong_vert:X1,meshphong_frag:$1,meshphysical_vert:q1,meshphysical_frag:Y1,meshtoon_vert:Z1,meshtoon_frag:K1,points_vert:J1,points_frag:Q1,shadow_vert:j1,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},Et={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Vi={basic:{uniforms:Dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Dn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Dn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ut(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Dn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Dn([Et.points,Et.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Dn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Dn([Et.common,Et.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Dn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Dn([Et.sprite,Et.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Dn([Et.common,Et.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Dn([Et.lights,Et.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Vi.physical={uniforms:Dn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const qr={r:0,b:0,g:0},ix=new Le,vd=new qt;vd.set(-1,0,0,0,1,0,0,0,1);function sx(s,t,e,n,i,a){const r=new ut(0);let o=i===!0?0:1,l,c,h=null,u=0,f=null;function d(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){const b=M.backgroundBlurriness>0;y=t.get(y,b)}return y}function p(M){let y=!1;const b=d(M);b===null?m(r,o):b&&b.isColor&&(m(b,1),y=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(M,y){const b=d(y);b&&b.isCubeTexture?(c===void 0&&(c=new Pe(new Ps(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Fa(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vd),c.material.toneMapped=ue.getTransfer(b.colorSpace)!==be,(h!==b||u!==b.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Pe(new Ls(2,2),new An({name:"BackgroundMaterial",uniforms:Fa(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==be,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,y){M.getRGB(qr,fd(s)),e.buffers.color.setClear(qr.r,qr.g,qr.b,y,a)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,y=1){r.set(M),o=y,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(r,o)},render:p,addToRenderList:x,dispose:g}}function ax(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,r=!1;function o(w,R,k,P,I){let U=!1;const B=u(w,P,k,R);a!==B&&(a=B,c(a.object)),U=d(w,P,k,I),U&&p(w,P,k,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,b(w,R,k,P),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,R,k,P){const I=P.wireframe===!0;let U=n[R.id];U===void 0&&(U={},n[R.id]=U);const B=w.isInstancedMesh===!0?w.id:0;let W=U[B];W===void 0&&(W={},U[B]=W);let G=W[k.id];G===void 0&&(G={},W[k.id]=G);let K=G[I];return K===void 0&&(K=f(l()),G[I]=K),K}function f(w){const R=[],k=[],P=[];for(let I=0;I<e;I++)R[I]=0,k[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:P,object:w,attributes:{},index:null}}function d(w,R,k,P){const I=a.attributes,U=R.attributes;let B=0;const W=k.getAttributes();for(const G in W)if(W[G].location>=0){const tt=I[G];let St=U[G];if(St===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),tt===void 0||tt.attribute!==St||St&&tt.data!==St.data)return!0;B++}return a.attributesNum!==B||a.index!==P}function p(w,R,k,P){const I={},U=R.attributes;let B=0;const W=k.getAttributes();for(const G in W)if(W[G].location>=0){let tt=U[G];tt===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor));const St={};St.attribute=tt,tt&&tt.data&&(St.data=tt.data),I[G]=St,B++}a.attributes=I,a.attributesNum=B,a.index=P}function x(){const w=a.newAttributes;for(let R=0,k=w.length;R<k;R++)w[R]=0}function m(w){g(w,0)}function g(w,R){const k=a.newAttributes,P=a.enabledAttributes,I=a.attributeDivisors;k[w]=1,P[w]===0&&(s.enableVertexAttribArray(w),P[w]=1),I[w]!==R&&(s.vertexAttribDivisor(w,R),I[w]=R)}function M(){const w=a.newAttributes,R=a.enabledAttributes;for(let k=0,P=R.length;k<P;k++)R[k]!==w[k]&&(s.disableVertexAttribArray(k),R[k]=0)}function y(w,R,k,P,I,U,B){B===!0?s.vertexAttribIPointer(w,R,k,I,U):s.vertexAttribPointer(w,R,k,P,I,U)}function b(w,R,k,P){x();const I=P.attributes,U=k.getAttributes(),B=R.defaultAttributeValues;for(const W in U){const G=U[W];if(G.location>=0){let K=I[W];if(K===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),K!==void 0){const tt=K.normalized,St=K.itemSize,Rt=t.get(K);if(Rt===void 0)continue;const Q=Rt.buffer,dt=Rt.type,Tt=Rt.bytesPerElement,Ut=dt===s.INT||dt===s.UNSIGNED_INT||K.gpuType===hh;if(K.isInterleavedBufferAttribute){const lt=K.data,Gt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,De=K.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)g(G.location+zt,lt.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let zt=0;zt<G.locationSize;zt++)y(G.location+zt,St/G.locationSize,dt,tt,Gt*Tt,(De+St/G.locationSize*zt)*Tt,Ut)}else{if(K.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt,K.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let lt=0;lt<G.locationSize;lt++)m(G.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let lt=0;lt<G.locationSize;lt++)y(G.location+lt,St/G.locationSize,dt,tt,St*Tt,St/G.locationSize*lt*Tt,Ut)}}else if(B!==void 0){const tt=B[W];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(G.location,tt);break;case 3:s.vertexAttrib3fv(G.location,tt);break;case 4:s.vertexAttrib4fv(G.location,tt);break;default:s.vertexAttrib1fv(G.location,tt)}}}}M()}function A(){D();for(const w in n){const R=n[w];for(const k in R){const P=R[k];for(const I in P){const U=P[I];for(const B in U)h(U[B].object),delete U[B];delete P[I]}}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const R=n[w.id];for(const k in R){const P=R[k];for(const I in P){const U=P[I];for(const B in U)h(U[B].object),delete U[B];delete P[I]}}delete n[w.id]}function v(w){for(const R in n){const k=n[R];for(const P in k){const I=k[P];if(I[w.id]===void 0)continue;const U=I[w.id];for(const B in U)h(U[B].object),delete U[B];delete I[w.id]}}}function S(w){for(const R in n){const k=n[R],P=w.isInstancedMesh===!0?w.id:0,I=k[P];if(I!==void 0){for(const U in I){const B=I[U];for(const W in B)h(B[W].object),delete B[W];delete I[U]}delete k[P],Object.keys(k).length===0&&delete n[R]}}}function D(){L(),r=!0,a!==i&&(a=i,c(a.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function rx(s,t,e){let n;function i(l){n=l}function a(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function ox(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(v){return!(v!==Xi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ei&&v!==Si&&!S&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:b,maxSamples:A,samples:T}}function lx(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new bs,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||a&&!m)a?h(null):c();else{const M=a?0:n,y=M*4;let b=g.clippingState||null;l.value=b,b=h(p,f,y,d);for(let A=0;A!==y;++A)b[A]=e[A];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,b=d;y!==x;++y,b+=4)r.copy(u[y]).applyMatrix4(M,o),r.normal.toArray(m,b),m[b+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class Eh extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new cd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ps(5,5,5),a=new An({name:"CubemapFromEquirect",uniforms:Fa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Qs});a.uniforms.tEquirect.value=e;const r=new Pe(i,a),o=e.minFilter;return e.minFilter===ss&&(e.minFilter=Fn),new Hc(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const Ru=256,cx=3,hx=20,_d=256,yd=16,ux=3,fx=new H,dx=new ut;class Fo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hc(1,10,null),this._boxMesh=new Pe(new Ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,a={}){const{size:r=256,position:o=fx}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(dx));const m=new Hc(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ru,td(t))}_fromTexture(t,e){t.mapping===Da||t.mapping===dr?this._setSize(t.image.length===0?Ru:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Pu(t,!1,!1),n=Math.log2(t)-cx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,a=this._cubeCamera;i.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Da||t.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=px(),this._integrationMaterial=mx());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/yd);for(let r=0;r<=n;r++){const o=Fo.lodToRoughness(r,n);if(r>n-ux)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(_d*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gx());const n=this._blurMaterial,i=n.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(a,0,n)}}function Pu(s,t,e){return new Eh(s,{minFilter:ss,generateMipmaps:t,type:On,colorSpace:Do,depthBuffer:e})}function yr(s,t,e){return new An({name:s,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:Cn,blending:Qs,depthTest:!1,depthWrite:!1})}function px(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_d}u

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
	`)}function mx(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function gx(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hx}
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
	`)}function Lu(){return yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Iu(){return yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?r(f):a(f)}function a(f){if(f&&f.isTexture){const d=f.mapping;if(d===sl||d===al)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Eh(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===sl||d===al,x=d===Da||d===dr;if(p||x){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Fo(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const M=f.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Fo(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===sl?f.mapping=Da:d===al&&(f.mapping=dr),f}function l(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Mx(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&wo("WebGLRenderer: "+n+" extension not supported."),i}}}function vx(s,t,e,n){const i={},a=new WeakMap,r=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],r.unregister(p);const x=a.get(p);x&&(t.remove(x),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const M=x!==null?x.array.length:m.array.length/3-1,y=m.count>=65535?od:rd,b=new y(Math.ceil(M/3)*6,1),A=b.array;if(x!==null){const v=x.array;g=x.version;for(let S=0,D=0;S<M;S+=3){const L=v[S+0],w=v[S+1],R=v[S+2];A[D++]=L,A[D++]=w,A[D++]=w,A[D++]=R,A[D++]=R,A[D++]=L}}else{g=m.version;for(let v=0,S=0;v<M;v+=3){const D=v+0,L=v+1,w=v+2;A[S++]=D,A[S++]=L,A[S++]=L,A[S++]=w,A[S++]=w,A[S++]=D}}b.version=g;const T=a.get(p);T&&t.remove(T),a.set(p,b)}function f(p){const x=a.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return a.get(p)}function d(){for(const p in i){const x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function _x(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,f){s.drawElements(n,f,a,u*r),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,a,u*r,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yx(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:_e("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function bx(s,t,e){const n=new WeakMap,i=new ze;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let D=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const T=new Float32Array(b*A*4*u),v=new _h(T,b,A,u);v.type=Si,v.needsUpdate=!0;const S=y*4;for(let L=0;L<u;L++){const w=m[L],R=g[L],k=M[L],P=b*A*4*L;for(let I=0;I<w.count;I++){const U=I*S;d===!0&&(i.fromBufferAttribute(w,I),T[P+U+0]=i.x,T[P+U+1]=i.y,T[P+U+2]=i.z,T[P+U+3]=0),p===!0&&(i.fromBufferAttribute(R,I),T[P+U+4]=i.x,T[P+U+5]=i.y,T[P+U+6]=i.z,T[P+U+7]=0),x===!0&&(i.fromBufferAttribute(k,I),T[P+U+8]=i.x,T[P+U+9]=i.y,T[P+U+10]=i.z,T[P+U+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:v,size:new Ot(b,A)},n.set(o,f),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function Sx(s,t,e,n,i){let a=new WeakMap;function r(c){const h=i.render.frame,u=c.geometry,f=t.get(c,u);if(a.get(f)!==h&&(t.update(f),a.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return f}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const wx={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[rh]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[ch]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function Ex(s,t,e,n,i,a){const r=new zn(t,e,{type:s,depthBuffer:i,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Be;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));const u=new dd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pe(h,u),d=new wh(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,M=null,y=[],b=!1;this.setSize=function(A,T){r.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let v=0;v<y.length;v++){const S=y[v];S.setSize&&S.setSize(A,T)}},this.setEffects=function(A){y=A,b=y.length>0&&y[0].isRenderPass===!0;const T=r.width,v=r.height;y.length>0&&o===null&&(o=new zn(T,v,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new zn(T,v,{type:On,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&y.some(D=>D.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ua(T,v),a===!0&&(c.format=ws,c.type=Na)),r.dispose(),r.depthTexture=S?c:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let D=0;D<y.length;D++){const L=y[D];L.setSize&&L.setSize(T,v),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(A,T){if(m||A.toneMapping===rs&&y.length===0)return!1;if(M=T,T!==null){const v=T.width,S=T.height;(r.width!==v||r.height!==S)&&this.setSize(v,S)}return b===!1&&A.setRenderTarget(r),g=A.toneMapping,A.toneMapping=rs,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=g,m=!0;let v=r,S=o;for(let D=0;D<y.length;D++){const L=y[D];L.enabled!==!1&&(L.render(A,S,v,T),L.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,u.defines={},ue.getTransfer(p)===be&&(u.defines.SRGB_TRANSFER="");const D=wx[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(M),A.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const bd=new Rn,Sd=new Ua(1,1),wd=new hd(1),Ed=new _h,Td=new X0,Ad=new cd,ku=[],Du=[],Nu=new Float32Array(16),Uu=new Float32Array(9),Fu=new Float32Array(4);function Xa(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=ku[i];if(a===void 0&&(a=new Float32Array(i),ku[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function nn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function sn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Yo(s,t){let e=Du[t];e===void 0&&(e=new Int32Array(t),Du[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Tx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ax(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2fv(this.addr,t),sn(e,t)}}function Cx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;s.uniform3fv(this.addr,t),sn(e,t)}}function Rx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4fv(this.addr,t),sn(e,t)}}function Px(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Fu.set(n),s.uniformMatrix2fv(this.addr,!1,Fu),sn(e,n)}}function Lx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Uu.set(n),s.uniformMatrix3fv(this.addr,!1,Uu),sn(e,n)}}function Ix(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Nu.set(n),s.uniformMatrix4fv(this.addr,!1,Nu),sn(e,n)}}function kx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Dx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2iv(this.addr,t),sn(e,t)}}function Nx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3iv(this.addr,t),sn(e,t)}}function Ux(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4iv(this.addr,t),sn(e,t)}}function Fx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ox(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2uiv(this.addr,t),sn(e,t)}}function zx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3uiv(this.addr,t),sn(e,t)}}function Bx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4uiv(this.addr,t),sn(e,t)}}function Zo(s){return s.version===0&&(s.compareFunction=Qf,s.needsUpdate=!0),s}function Hx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?a=Zo(Sd):a=bd,e.setTexture2D(t||a,i)}function Gx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Td,i)}function Vx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Zo(wd):a=Ad,e.setTextureCube(t||a,i)}function Wx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ed,i)}function Xx(s){switch(s){case 5126:return Tx;case 35664:return Ax;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Lx;case 35676:return Ix;case 5124:case 35670:return kx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return zx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Wx}}function $x(s,t){s.uniform1fv(this.addr,t)}function qx(s,t){const e=Xa(t,this.size,2);s.uniform2fv(this.addr,e)}function Yx(s,t){const e=Xa(t,this.size,3);s.uniform3fv(this.addr,e)}function Zx(s,t){const e=Xa(t,this.size,4);s.uniform4fv(this.addr,e)}function Kx(s,t){const e=Xa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Jx(s,t){const e=Xa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Qx(s,t){const e=Xa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function jx(s,t){s.uniform1iv(this.addr,t)}function tM(s,t){s.uniform2iv(this.addr,t)}function eM(s,t){s.uniform3iv(this.addr,t)}function nM(s,t){s.uniform4iv(this.addr,t)}function iM(s,t){s.uniform1uiv(this.addr,t)}function sM(s,t){s.uniform2uiv(this.addr,t)}function aM(s,t){s.uniform3uiv(this.addr,t)}function rM(s,t){s.uniform4uiv(this.addr,t)}function oM(s,t,e){const n=this.cache,i=t.length,a=Yo(e,i);nn(n,a)||(s.uniform1iv(this.addr,a),sn(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Zo(Sd):r=bd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||r,a[o])}function lM(s,t,e){const n=this.cache,i=t.length,a=Yo(e,i);nn(n,a)||(s.uniform1iv(this.addr,a),sn(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Td,a[r])}function cM(s,t,e){const n=this.cache,i=t.length,a=Yo(e,i);nn(n,a)||(s.uniform1iv(this.addr,a),sn(n,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Zo(wd):r=Ad;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||r,a[o])}function hM(s,t,e){const n=this.cache,i=t.length,a=Yo(e,i);nn(n,a)||(s.uniform1iv(this.addr,a),sn(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Ed,a[r])}function uM(s){switch(s){case 5126:return $x;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return Kx;case 35675:return Jx;case 35676:return Qx;case 5124:case 35670:return jx;case 35667:case 35671:return tM;case 35668:case 35672:return eM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return aM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}class fM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xx(e.type)}}class dM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uM(e.type)}}class pM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const Il=/(\w+)(\])?(\[|\.)?/g;function Ou(s,t){s.seq.push(t),s.map[t.id]=t}function mM(s,t,e){const n=s.name,i=n.length;for(Il.lastIndex=0;;){const a=Il.exec(n),r=Il.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Ou(e,c===void 0?new fM(o,s,t):new dM(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new pM(o),Ou(e,u)),e=u}}}class Eo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);mM(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function zu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const gM=37297;let xM=0;function MM(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Bu=new qt;function vM(s){ue._getMatrix(Bu,ue.workingColorSpace,s);const t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case No:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+MM(s.getShaderSource(t),o)}else return a}function _M(s,t){const e=vM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const yM={[ih]:"Linear",[sh]:"Reinhard",[ah]:"Cineon",[rh]:"ACESFilmic",[lh]:"AgX",[ch]:"Neutral",[oh]:"Custom"};function bM(s,t){const e=yM[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new H;function SM(){ue.getLuminanceCoefficients(Yr);const s=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function EM(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function TM(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function sr(s){return s!==""}function Gu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const AM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(s){return s.replace(AM,CM)}function CM(s,t){const e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gc(e)}const RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(s){return s.replace(RM,PM)}function PM(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Xu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const LM={[ar]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function IM(s){return LM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const kM={[dr]:"ENVMAP_MODE_REFRACTION"};function DM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":kM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const NM={[nh]:"ENVMAP_BLENDING_MULTIPLY",[l0]:"ENVMAP_BLENDING_MIX",[c0]:"ENVMAP_BLENDING_ADD"};function UM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":NM[s.combine]||"ENVMAP_BLENDING_NONE"}function FM(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=IM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=DM(e),u=UM(e),f=wM(e),d=EM(a),p=i.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(sr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(sr).join(`
`),m.length>0&&(m+=`
`)):(x=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),m=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?$t.tonemapping_pars_fragment:"",e.toneMapping!==rs?bM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,_M("linearToOutputTexel",e.outputColorSpace),SM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),r=Gc(r),r=Gu(r,e),r=Vu(r,e),o=Gc(o),o=Gu(o,e),o=Vu(o,e),r=Wu(r),o=Wu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+x+r,y=g+m+o,b=zu(i,i.VERTEX_SHADER,M),A=zu(i,i.FRAGMENT_SHADER,y);i.attachShader(p,b),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(L){if(s.debug.checkShaderErrors){const w=i.getProgramInfoLog(p)||"",R=i.getShaderInfoLog(b)||"",k=i.getShaderInfoLog(A)||"",P=w.trim(),I=R.trim(),U=k.trim();let B=!0,W=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,A);else{const G=Hu(i,b,"vertex"),K=Hu(i,A,"fragment");_e("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+G+`
`+K)}else P!==""?Wt("WebGLProgram: Program Info Log:",P):(I===""||U==="")&&(W=!1);W&&(L.diagnostics={runnable:B,programLog:P,vertexShader:{log:I,prefix:x},fragmentShader:{log:U,prefix:m}})}i.deleteShader(b),i.deleteShader(A),v=new Eo(i,p),S=TM(i,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,gM)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}let OM=0;class zM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new BM(t),e.set(t,n)),n}}class BM{constructor(t){this.id=OM++,this.code=t,this.usedTimes=0}}function HM(s){return s===js||s===Lo||s===Io}function GM(s,t,e,n,i,a){const r=new id,o=new zM,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,D,L,w,R){const k=L.fog,P=w.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||I,U),W=f[v.type];let G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Wt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));const K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,tt=K!==void 0?K.length:0;let St=0;P.morphAttributes.position!==void 0&&(St=1),P.morphAttributes.normal!==void 0&&(St=2),P.morphAttributes.color!==void 0&&(St=3);let Rt,Q,dt,Tt;if(W){const wt=Vi[W];Rt=wt.vertexShader,Q=wt.fragmentShader}else{Rt=v.vertexShader,Q=v.fragmentShader;const wt=o.getVertexShaderStage(v),Ee=o.getFragmentShaderStage(v);o.update(v,wt,Ee),dt=wt.id,Tt=Ee.id}const Ut=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),Gt=w.isInstancedMesh===!0,De=w.isBatchedMesh===!0,zt=!!v.map,ge=!!v.matcap,xe=!!B,ne=xe&&B.isPMREMTexture===!0,fn=!!v.aoMap,Qe=!!v.lightMap,Hn=!!v.bumpMap&&v.wireframe===!1,Fe=!!v.normalMap,Li=!!v.displacementMap,an=!!v.emissiveMap,ii=!!v.metalnessMap,si=!!v.roughnessMap,ai=v.anisotropy>0,V=v.clearcoat>0,ri=v.diffuseRoughness>0,Ne=v.dispersion>0,Ue=v.retroreflectivity>0,bt=v.iridescence>0,je=v.sheen>0,Ht=v.transmission>0,Xt=ai&&!!v.anisotropyMap,N=V&&!!v.clearcoatMap,E=V&&!!v.clearcoatNormalMap,$=V&&!!v.clearcoatRoughnessMap,ot=ri&&!!v.diffuseRoughnessMap,st=bt&&!!v.iridescenceMap,pt=bt&&!!v.iridescenceThicknessMap,vt=je&&!!v.sheenColorMap,et=je&&!!v.sheenRoughnessMap,nt=!!v.specularMap,gt=!!v.specularColorMap,F=!!v.specularIntensityMap,it=Ht&&!!v.transmissionMap,j=Ht&&!!v.thicknessMap,xt=!!v.gradientMap,ft=!!v.alphaMap,mt=v.alphaTest>0,Nt=!!v.alphaHash,ie=!!v.extensions;let ht=rs;v.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ht=s.toneMapping);const Ft=ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ee={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:Rt,fragmentShader:Q,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:Tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:De,batchingColor:De&&w._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&w.instanceColor!==null,instancingMorph:Gt&&w.morphTexture!==null,outputColorSpace:Ut===null?s.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:ge,envMap:xe,envMapMode:xe&&B.mapping,envMapPMREM:ne,envMapMaxLod:ne?Ft.length-1:null,envMapSize:ne?Ft[0].width:null,aoMap:fn,lightMap:Qe,bumpMap:Hn,normalMap:Fe,displacementMap:Li,emissiveMap:an,normalMapObjectSpace:Fe&&v.normalMapType===f0,normalMapTangentSpace:Fe&&v.normalMapType===ko,packedNormalMap:Fe&&v.normalMapType===ko&&HM(v.normalMap.format),metalnessMap:ii,roughnessMap:si,anisotropy:ai,anisotropyMap:Xt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:ri,diffuseRoughnessMap:ot,dispersion:Ne,retroreflection:Ue,iridescence:bt,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:je,sheenColorMap:vt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:gt,specularIntensityMap:F,transmission:Ht,transmissionMap:it,thicknessMap:j,gradientMap:xt,opaque:v.transparent===!1&&v.blending===Ca&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:mt,alphaHash:Nt,combine:v.combine,mapUv:zt&&d(v.map.channel),aoMapUv:fn&&d(v.aoMap.channel),lightMapUv:Qe&&d(v.lightMap.channel),bumpMapUv:Hn&&d(v.bumpMap.channel),normalMapUv:Fe&&d(v.normalMap.channel),displacementMapUv:Li&&d(v.displacementMap.channel),emissiveMapUv:an&&d(v.emissiveMap.channel),metalnessMapUv:ii&&d(v.metalnessMap.channel),roughnessMapUv:si&&d(v.roughnessMap.channel),anisotropyMapUv:Xt&&d(v.anisotropyMap.channel),clearcoatMapUv:N&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(v.sheenRoughnessMap.channel),specularMapUv:nt&&d(v.specularMap.channel),specularColorMapUv:gt&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:it&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:ft&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Fe||ai),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!P.attributes.uv&&(zt||ft),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(wt=>wt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:an&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Se,flipSided:v.side===Cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function x(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)S.push(D),S.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function M(v){const S=f[v.type];let D;if(S){const L=Vi[S];D=Mr.clone(L.uniforms)}else D=v.uniforms;return D}function y(v,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new FM(s,S,v,i),c.push(D),h.set(S,D)),D}function b(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:y,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:T}}function VM(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function WM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function $u(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qu(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let M=s[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:p,materialVariant:r(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=p,M.materialVariant=r(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=m,M.group=g),t++,M}function l(f,d,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);const y=o(f,d,p,x,m,g);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):e.push(y)}function c(f,d,p,x,m,g){const M=o(f,d,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||WM),n.length>1&&n.sort(d||$u),i.length>1&&i.sort(d||$u)}function u(){for(let f=t,d=s.length;f<d;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:l,unshift:c,finish:u,sort:h}}function XM(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new qu,s.set(n,[r])):i>=a.length?(r=new qu,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function $M(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new ut};break;case"SpotLight":e={position:new H,direction:new H,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function qM(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let YM=0;function ZM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function KM(s){const t=new $M,e=qM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const i=new H,a=new Le,r=new Le;function o(c){let h=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,M=0,y=0,b=0,A=0,T=0,v=0,S=0,D=0,L=0;c.sort(ZM);for(let R=0,k=c.length;R<k;R++){const P=c[R],I=P.color,U=P.intensity,B=P.distance;let W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===js?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=I.r*U,u+=I.g*U,f+=I.b*U;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],U);L++}else if(P.isSunLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=W;const St=K.getViewportCount();for(let Rt=0;Rt<St;Rt++)n.sunShadowMatrix[x+Rt]=K.getMatrix(Rt),n.sunShadowCascade[x+Rt]=K._cascadeData[Rt];x+=St,p++}n.sun[d]=G,d++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=P.shadow.matrix,A++}n.directional[m]=G,m++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(I).multiplyScalar(U),G.distance=B,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[M]=G;const K=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,K.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[M]=K.matrix,P.castShadow){const tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.spotShadow[M]=tt,n.spotShadowMap[M]=W,v++}M++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(I).multiplyScalar(U),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=G,y++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const K=P.shadow,tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=G,g++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(U),G.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[b]=G,b++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==g||w.spotLength!==M||w.rectAreaLength!==y||w.hemiLength!==b||w.numSunShadows!==p||w.numDirectionalShadows!==A||w.numPointShadows!==T||w.numSpotShadows!==v||w.numSpotMaps!==S||w.numLightProbes!==L)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=y,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=L,w.sunLength=d,w.directionalLength=m,w.pointLength=g,w.spotLength=M,w.rectAreaLength=y,w.hemiLength=b,w.numSunShadows=p,w.numDirectionalShadows=A,w.numPointShadows=T,w.numSpotShadows=v,w.numSpotMaps=S,w.numLightProbes=L,n.version=YM++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){const b=c[M];if(b.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),u++}else if(b.isDirectionalLight){const A=n.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),f++}else if(b.isSpotLight){const A=n.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),r.identity(),a.copy(b.matrixWorld),a.premultiply(g),r.extractRotation(a),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),x++}else if(b.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Yu(s){const t=new KM(s),e=[],n=[],i=[];function a(u){h.camera=u,e.length=0,n.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function JM(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Yu(s),t.set(i,[o])):a>=r.length?(o=new Yu(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const QM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jM=`uniform sampler2D shadow_pass;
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
}`,t2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],e2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Zu=new Le,er=new H,kl=new H;function n2(s,t,e){let n=new xr;const i=new Ot,a=new Ot,r=new ze,o=new mm,l=new gm,c={},h=e.maxTextureSize,u={[As]:Cn,[Cn]:As,[Se]:Se},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:QM,fragmentShader:jM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Be;p.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Pe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let g=this.type;this.render=function(T,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Vp&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);const D=s.getRenderTarget(),L=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Qs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const k=g!==this.type;k&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(I=>I.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,I=T.length;P<I;P++){const U=T[P],B=U.shadow;if(B===void 0){Wt("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const W=B.getFrameExtents();i.multiply(W),a.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/W.x),i.x=a.x*W.x,B.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/W.y),i.y=a.y*W.y,B.mapSize.y=a.y));const G=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||k===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ir){if(U.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new zn(i.x,i.y,{format:js,type:On,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new Ua(i.x,i.y,Si),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=Cs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xn,B.map.depthTexture.magFilter=xn}else U.isPointLight?(B.map=new Eh(i.x),B.map.depthTexture=new hd(i.x,$i)):(B.map=new zn(i.x,i.y),B.map.depthTexture=new Ua(i.x,i.y,$i)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=Cs,this.type===ar?(B.map.depthTexture.compareFunction=G?Jf:Kf,B.map.depthTexture.minFilter=Fn,B.map.depthTexture.magFilter=Fn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xn,B.map.depthTexture.magFilter=xn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);const K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,S);const tt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let St=0;St<K;St++){const Rt=B.getCamera(St);if(U.isPointLight){const Q=B.camera,dt=B.matrix,Tt=U.distance||Q.far;Tt!==Q.far&&(Q.far=Tt,Q.updateProjectionMatrix()),er.setFromMatrixPosition(U.matrixWorld),Q.position.copy(er),kl.copy(Q.position),kl.add(t2[St]),Q.up.copy(e2[St]),Q.lookAt(kl),Q.updateMatrixWorld(),dt.makeTranslation(-er.x,-er.y,-er.z),Zu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Zu,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,St),s.clear();else{St===0&&(s.setRenderTarget(B.map),s.clear());const Q=B.getViewport(St);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),R.viewport(r)}n=B.getFrustum(St),b(v,S,Rt,U,tt,this.type)}B.isPointLightShadow!==!0&&this.type===ir&&M(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(D,L,w)};function M(T,v){const S=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new zn(i.x,i.y,{format:js,type:On}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(v,null,S,d,x,null)}function y(T,v,S,D){let L=null;const w=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)L=w;else if(L=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const R=L.uuid,k=v.uuid;let P=c[R];P===void 0&&(P={},c[R]=P);let I=P[k];I===void 0&&(I=L.clone(),P[k]=I,v.addEventListener("dispose",A)),L=I}if(L.visible=v.visible,L.wireframe=v.wireframe,D===ir?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:u[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const R=s.properties.get(L);R.light=S}return L}function b(T,v,S,D,L,w){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===ir)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const P=t.update(T),I=T.material;if(Array.isArray(I)){const U=P.groups;for(let B=0,W=U.length;B<W;B++){const G=U[B],K=I[G.materialIndex];if(K&&K.visible){const tt=y(T,K,D,w);T.onBeforeShadow(s,T,v,S,P,tt,G),s.renderBufferDirect(S,null,P,tt,T,G),T.onAfterShadow(s,T,v,S,P,tt,G)}}}else if(I.visible){const U=y(T,I,D,w);T.onBeforeShadow(s,T,v,S,P,U,null),s.renderBufferDirect(S,null,P,U,T,null),T.onAfterShadow(s,T,v,S,P,U,null)}}const k=T.children;for(let P=0,I=k.length;P<I;P++)b(k[P],v,S,D,L,w)}function A(T){T.target.removeEventListener("dispose",A);for(const S in c){const D=c[S],L=T.target.uuid;L in D&&(D[L].dispose(),delete D[L])}}}function i2(s,t){function e(){let F=!1;const it=new ze;let j=null;const xt=new ze(0,0,0,0);return{setMask:function(ft){j!==ft&&!F&&(s.colorMask(ft,ft,ft,ft),j=ft)},setLocked:function(ft){F=ft},setClear:function(ft,mt,Nt,ie,ht){ht===!0&&(ft*=ie,mt*=ie,Nt*=ie),it.set(ft,mt,Nt,ie),xt.equals(it)===!1&&(s.clearColor(ft,mt,Nt,ie),xt.copy(it))},reset:function(){F=!1,j=null,xt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,j=null,xt=null,ft=null;return{setReversed:function(mt){if(it!==mt){const Nt=t.get("EXT_clip_control");mt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),it=mt;const ie=ft;ft=null,this.setClear(ie)}},getReversed:function(){return it},setTest:function(mt){mt?lt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(mt){j!==mt&&!F&&(s.depthMask(mt),j=mt)},setFunc:function(mt){if(it&&(mt=S0[mt]),xt!==mt){switch(mt){case nc:s.depthFunc(s.NEVER);break;case ic:s.depthFunc(s.ALWAYS);break;case sc:s.depthFunc(s.LESS);break;case fr:s.depthFunc(s.LEQUAL);break;case ac:s.depthFunc(s.EQUAL);break;case rc:s.depthFunc(s.GEQUAL);break;case oc:s.depthFunc(s.GREATER);break;case lc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xt=mt}},setLocked:function(mt){F=mt},setClear:function(mt){ft!==mt&&(ft=mt,it&&(mt=1-mt),s.clearDepth(mt))},reset:function(){F=!1,j=null,xt=null,ft=null,it=!1}}}function i(){let F=!1,it=null,j=null,xt=null,ft=null,mt=null,Nt=null,ie=null,ht=null;return{setTest:function(Ft){F||(Ft?lt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Ft){it!==Ft&&!F&&(s.stencilMask(Ft),it=Ft)},setFunc:function(Ft,ee,wt){(j!==Ft||xt!==ee||ft!==wt)&&(s.stencilFunc(Ft,ee,wt),j=Ft,xt=ee,ft=wt)},setOp:function(Ft,ee,wt){(mt!==Ft||Nt!==ee||ie!==wt)&&(s.stencilOp(Ft,ee,wt),mt=Ft,Nt=ee,ie=wt)},setLocked:function(Ft){F=Ft},setClear:function(Ft){ht!==Ft&&(s.clearStencil(Ft),ht=Ft)},reset:function(){F=!1,it=null,j=null,xt=null,ft=null,mt=null,Nt=null,ie=null,ht=null}}}const a=new e,r=new n,o=new i;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,y=null,b=null,A=null,T=null,v=null,S=new ut(0,0,0),D=0,L=!1,w=null,R=null,k=null,P=null,I=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=W>=2);let K=null,tt={};const St=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),Q=new ze().fromArray(St),dt=new ze().fromArray(Rt);function Tt(F,it,j,xt){const ft=new Uint8Array(4),mt=s.createTexture();s.bindTexture(F,mt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<j;Nt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,xt,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(it+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return mt}const Ut={};Ut[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ut[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ut[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),r.setFunc(fr),Hn(!1),Fe(Jh),lt(s.CULL_FACE),fn(Qs);function lt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Gt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function De(F,it){return f[F]!==it?(s.bindFramebuffer(F,it),f[F]=it,F===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=it),F===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=it),!0):!1}function zt(F,it){let j=p,xt=!1;if(F){j=d.get(it),j===void 0&&(j=[],d.set(it,j));const ft=F.textures;if(j.length!==ft.length||j[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Nt=ft.length;mt<Nt;mt++)j[mt]=s.COLOR_ATTACHMENT0+mt;j.length=ft.length,xt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,xt=!0);xt&&s.drawBuffers(j)}function ge(F){return x!==F?(s.useProgram(F),x=F,!0):!1}const xe={[wa]:s.FUNC_ADD,[Xp]:s.FUNC_SUBTRACT,[$p]:s.FUNC_REVERSE_SUBTRACT};xe[qp]=s.MIN,xe[Yp]=s.MAX;const ne={[Zp]:s.ZERO,[Kp]:s.ONE,[Jp]:s.SRC_COLOR,[Hf]:s.SRC_ALPHA,[i0]:s.SRC_ALPHA_SATURATE,[e0]:s.DST_COLOR,[jp]:s.DST_ALPHA,[Qp]:s.ONE_MINUS_SRC_COLOR,[Gf]:s.ONE_MINUS_SRC_ALPHA,[n0]:s.ONE_MINUS_DST_COLOR,[t0]:s.ONE_MINUS_DST_ALPHA,[s0]:s.CONSTANT_COLOR,[a0]:s.ONE_MINUS_CONSTANT_COLOR,[r0]:s.CONSTANT_ALPHA,[o0]:s.ONE_MINUS_CONSTANT_ALPHA};function fn(F,it,j,xt,ft,mt,Nt,ie,ht,Ft){if(F===Qs){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(lt(s.BLEND),m=!0),F!==Wp){if(F!==g||Ft!==L){if((M!==wa||A!==wa)&&(s.blendEquation(s.FUNC_ADD),M=wa,A=wa),Ft)switch(F){case Ca:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ke:s.blendFunc(s.ONE,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:_e("WebGLState: Invalid blending: ",F);break}else switch(F){case Ca:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ke:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Qh:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",F);break}y=null,b=null,T=null,v=null,S.set(0,0,0),D=0,g=F,L=Ft}return}ft=ft||it,mt=mt||j,Nt=Nt||xt,(it!==M||ft!==A)&&(s.blendEquationSeparate(xe[it],xe[ft]),M=it,A=ft),(j!==y||xt!==b||mt!==T||Nt!==v)&&(s.blendFuncSeparate(ne[j],ne[xt],ne[mt],ne[Nt]),y=j,b=xt,T=mt,v=Nt),(ie.equals(S)===!1||ht!==D)&&(s.blendColor(ie.r,ie.g,ie.b,ht),S.copy(ie),D=ht),g=F,L=!1}function Qe(F,it){F.side===Se?Gt(s.CULL_FACE):lt(s.CULL_FACE);let j=F.side===Cn;it&&(j=!j),Hn(j),F.blending===Ca&&F.transparent===!1?fn(Qs):fn(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),a.setMask(F.colorWrite);const xt=F.stencilWrite;o.setTest(xt),xt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),an(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Hn(F){w!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),w=F)}function Fe(F){F!==Hp?(lt(s.CULL_FACE),F!==R&&(F===Jh?s.cullFace(s.BACK):F===Gp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),R=F}function Li(F){F!==k&&(B&&s.lineWidth(F),k=F)}function an(F,it,j){F?(lt(s.POLYGON_OFFSET_FILL),(P!==it||I!==j)&&(P=it,I=j,r.getReversed()&&(it=-it,j=-j),s.polygonOffset(it,j))):Gt(s.POLYGON_OFFSET_FILL)}function ii(F){F?lt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function si(F){F===void 0&&(F=s.TEXTURE0+U-1),K!==F&&(s.activeTexture(F),K=F)}function ai(F,it,j){j===void 0&&(K===null?j=s.TEXTURE0+U-1:j=K);let xt=tt[j];xt===void 0&&(xt={type:void 0,texture:void 0},tt[j]=xt),(xt.type!==F||xt.texture!==it)&&(K!==j&&(s.activeTexture(j),K=j),s.bindTexture(F,it||Ut[F]),xt.type=F,xt.texture=it)}function V(){const F=tt[K];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ri(){try{s.compressedTexImage2D(...arguments)}catch(F){_e("WebGLState:",F)}}function Ne(){try{s.compressedTexImage3D(...arguments)}catch(F){_e("WebGLState:",F)}}function Ue(){try{s.texSubImage2D(...arguments)}catch(F){_e("WebGLState:",F)}}function bt(){try{s.texSubImage3D(...arguments)}catch(F){_e("WebGLState:",F)}}function je(){try{s.compressedTexSubImage2D(...arguments)}catch(F){_e("WebGLState:",F)}}function Ht(){try{s.compressedTexSubImage3D(...arguments)}catch(F){_e("WebGLState:",F)}}function Xt(){try{s.texStorage2D(...arguments)}catch(F){_e("WebGLState:",F)}}function N(){try{s.texStorage3D(...arguments)}catch(F){_e("WebGLState:",F)}}function E(){try{s.texImage2D(...arguments)}catch(F){_e("WebGLState:",F)}}function $(){try{s.texImage3D(...arguments)}catch(F){_e("WebGLState:",F)}}function ot(F){return u[F]!==void 0?u[F]:s.getParameter(F)}function st(F,it){u[F]!==it&&(s.pixelStorei(F,it),u[F]=it)}function pt(F){Q.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function vt(F){dt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),dt.copy(F))}function et(F,it){let j=c.get(it);j===void 0&&(j=new WeakMap,c.set(it,j));let xt=j.get(F);xt===void 0&&(xt=s.getUniformBlockIndex(it,F.name),s.uniformBlockBinding(it,xt,xt),j.set(F,xt))}function nt(F,it,j){const ft=c.get(it).get(F);l[ft]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,j),l[ft]=j)}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,tt={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,y=null,b=null,A=null,T=null,v=null,S=new ut(0,0,0),D=0,L=!1,w=null,R=null,k=null,P=null,I=null,Q.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:Gt,bindFramebuffer:De,drawBuffers:zt,useProgram:ge,setBlending:fn,setMaterial:Qe,setFlipSided:Hn,setCullFace:Fe,setLineWidth:Li,setPolygonOffset:an,setScissorTest:ii,activeTexture:si,bindTexture:ai,unbindTexture:V,compressedTexImage2D:ri,compressedTexImage3D:Ne,texImage2D:E,texImage3D:$,pixelStorei:st,getParameter:ot,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:Xt,texStorage3D:N,texSubImage2D:Ue,texSubImage3D:bt,compressedTexSubImage2D:je,compressedTexSubImage3D:Ht,scissor:pt,viewport:vt,reset:gt}}function s2(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,E){return m?new OffscreenCanvas(N,E):Uo("canvas")}function M(N,E,$){let ot=1;const st=Xt(N);if((st.width>$||st.height>$)&&(ot=$/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const pt=Math.floor(ot*st.width),vt=Math.floor(ot*st.height);f===void 0&&(f=g(pt,vt));const et=E?g(pt,vt):f;return et.width=pt,et.height=vt,et.getContext("2d").drawImage(N,0,0,pt,vt),Wt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+pt+"x"+vt+")."),et}else return"data"in N&&Wt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),N;return N}function y(N){return N.generateMipmaps}function b(N){s.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,E,$,ot,st,pt=!1){if(N!==null){if(s[N]!==void 0)return s[N];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let vt;ot&&(vt=t.get("EXT_texture_norm16"),vt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=E;if(E===s.RED&&($===s.FLOAT&&(et=s.R32F),$===s.HALF_FLOAT&&(et=s.R16F),$===s.UNSIGNED_BYTE&&(et=s.R8),$===s.UNSIGNED_SHORT&&vt&&(et=vt.R16_EXT),$===s.SHORT&&vt&&(et=vt.R16_SNORM_EXT)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(et=s.R8UI),$===s.UNSIGNED_SHORT&&(et=s.R16UI),$===s.UNSIGNED_INT&&(et=s.R32UI),$===s.BYTE&&(et=s.R8I),$===s.SHORT&&(et=s.R16I),$===s.INT&&(et=s.R32I)),E===s.RG&&($===s.FLOAT&&(et=s.RG32F),$===s.HALF_FLOAT&&(et=s.RG16F),$===s.UNSIGNED_BYTE&&(et=s.RG8),$===s.UNSIGNED_SHORT&&vt&&(et=vt.RG16_EXT),$===s.SHORT&&vt&&(et=vt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(et=s.RG8UI),$===s.UNSIGNED_SHORT&&(et=s.RG16UI),$===s.UNSIGNED_INT&&(et=s.RG32UI),$===s.BYTE&&(et=s.RG8I),$===s.SHORT&&(et=s.RG16I),$===s.INT&&(et=s.RG32I)),E===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(et=s.RGB8UI),$===s.UNSIGNED_SHORT&&(et=s.RGB16UI),$===s.UNSIGNED_INT&&(et=s.RGB32UI),$===s.BYTE&&(et=s.RGB8I),$===s.SHORT&&(et=s.RGB16I),$===s.INT&&(et=s.RGB32I)),E===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),$===s.UNSIGNED_INT&&(et=s.RGBA32UI),$===s.BYTE&&(et=s.RGBA8I),$===s.SHORT&&(et=s.RGBA16I),$===s.INT&&(et=s.RGBA32I)),E===s.RGB&&($===s.UNSIGNED_SHORT&&vt&&(et=vt.RGB16_EXT),$===s.SHORT&&vt&&(et=vt.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),E===s.RGBA){const nt=pt?No:ue.getTransfer(st);$===s.FLOAT&&(et=s.RGBA32F),$===s.HALF_FLOAT&&(et=s.RGBA16F),$===s.UNSIGNED_BYTE&&(et=nt===be?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&vt&&(et=vt.RGBA16_EXT),$===s.SHORT&&vt&&(et=vt.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(N,E){let $;return N?E===null||E===$i||E===Na?$=s.DEPTH24_STENCIL8:E===Si?$=s.DEPTH32F_STENCIL8:E===pr&&($=s.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$i||E===Na?$=s.DEPTH_COMPONENT24:E===Si?$=s.DEPTH_COMPONENT32F:E===pr&&($=s.DEPTH_COMPONENT16),$}function S(N,E){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==xn&&N.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function D(N){const E=new WeakRef(N);n.get(N).__ref=E,p.add(E),x.register(N,E,E)}function L(N){const E=n.get(N).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function w(N){k(N.target)}function R(N){P(N.target)}function k(N){N.removeEventListener("dispose",w),L(N),U(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function P(N){N.removeEventListener("dispose",R),L(N),W(N)}function I(){for(const N of p){const E=N.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):k(E))}p.clear(),u.clear()}function U(N){const E=n.get(N);if(E.__webglInit===void 0)return;const $=N.source,ot=d.get($);if(ot){const st=ot[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&B(N),Object.keys(ot).length===0&&d.delete($)}n.remove(N)}function B(N){const E=n.get(N);s.deleteTexture(E.__webglTexture);const $=N.source,ot=d.get($);delete ot[E.__cacheKey],r.memory.textures--}function W(N){const E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();const $=N.depthTexture;if($&&$.renderTarget===N&&k($),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let pt=0;pt<E.__webglFramebuffer[st].length;pt++)s.deleteFramebuffer(E.__webglFramebuffer[st][pt]);else s.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)s.deleteFramebuffer(E.__webglFramebuffer[st]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ot=N.textures;for(let st=0,pt=ot.length;st<pt;st++){const vt=n.get(ot[st]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),r.memory.textures--),n.remove(ot[st])}n.remove(N)}let G=0;function K(){G=0}function tt(){return G}function St(N){G=N}function Rt(){const N=G;return N>=i.maxTextures&&Wt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,N}function Q(N){const E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function dt(N,E){const $=n.get(N);if(N.isVideoTexture&&je(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){const ot=N.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe($,N,E);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function Tt(N,E){const $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){Qe($,N,E);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function Ut(N,E){const $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){Qe($,N,E);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function lt(N,E){const $=n.get(N);if(N.version>0&&$.__version!==N.version){Hn($,N,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}const Gt={[Po]:s.REPEAT,[is]:s.CLAMP_TO_EDGE,[cc]:s.MIRRORED_REPEAT},De={[xn]:s.NEAREST,[h0]:s.NEAREST_MIPMAP_NEAREST,[Tr]:s.NEAREST_MIPMAP_LINEAR,[Fn]:s.LINEAR,[rl]:s.LINEAR_MIPMAP_NEAREST,[ss]:s.LINEAR_MIPMAP_LINEAR},zt={[p0]:s.NEVER,[Qf]:s.ALWAYS,[m0]:s.LESS,[Kf]:s.LEQUAL,[g0]:s.EQUAL,[Jf]:s.GEQUAL,[x0]:s.GREATER,[M0]:s.NOTEQUAL};function ge(N,E){if(E.type===Si&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Fn||E.magFilter===rl||E.magFilter===Tr||E.magFilter===ss||E.minFilter===Fn||E.minFilter===rl||E.minFilter===Tr||E.minFilter===ss)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,Gt[E.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Gt[E.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Gt[E.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,De[E.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,De[E.minFilter]),E.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,zt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===xn||E.minFilter!==Tr&&E.minFilter!==ss||E.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function xe(N,E){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",w),D(E));const ot=E.source;let st=d.get(ot);st===void 0&&(st={},d.set(ot,st));const pt=Q(E);if(pt!==N.__cacheKey){st[pt]===void 0&&(st[pt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,$=!0),st[pt].usedTimes++;const vt=st[N.__cacheKey];vt!==void 0&&(st[N.__cacheKey].usedTimes--,vt.usedTimes===0&&B(E)),N.__cacheKey=pt,N.__webglTexture=st[pt].texture}return $}function ne(N,E,$){return Math.floor(Math.floor(N/$)/E)}function fn(N,E,$,ot){const pt=N.updateRanges;if(pt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,$,ot,E.data);else{pt.sort((F,it)=>F.start-it.start);let vt=0;for(let F=1;F<pt.length;F++){const it=pt[vt],j=pt[F],xt=it.start+it.count,ft=ne(j.start,E.width,4),mt=ne(it.start,E.width,4);j.start<=xt+1&&ft===mt&&ne(j.start+j.count-1,E.width,4)===ft?it.count=Math.max(it.count,j.start+j.count-it.start):(++vt,pt[vt]=j)}pt.length=vt+1;const et=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let F=0,it=pt.length;F<it;F++){const j=pt[F],xt=Math.floor(j.start/4),ft=Math.ceil(j.count/4),mt=xt%E.width,Nt=Math.floor(xt/E.width),ie=ft,ht=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,mt,Nt,ie,ht,$,ot,E.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function Qe(N,E,$){let ot=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=s.TEXTURE_3D);const st=xe(N,E),pt=E.source;e.bindTexture(ot,N.__webglTexture,s.TEXTURE0+$);const vt=n.get(pt);if(pt.version!==vt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ht=ue.getPrimaries(ue.workingColorSpace),Ft=E.colorSpace===Ss?null:ue.getPrimaries(E.colorSpace),ee=E.colorSpace===Ss||ht===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=M(E.image,!1,i.maxTextureSize);nt=Ht(E,nt);const gt=a.convert(E.format,E.colorSpace),F=a.convert(E.type);let it=T(E.internalFormat,gt,F,E.normalized,E.colorSpace,E.isVideoTexture);ge(ot,E);let j;const xt=E.mipmaps,ft=E.isVideoTexture!==!0,mt=vt.__version===void 0||st===!0,Nt=pt.dataReady,ie=S(E,nt);if(E.isDepthTexture)it=v(E.format===ws,E.type),mt&&(ft?e.texStorage2D(s.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,it,nt.width,nt.height,0,gt,F,null));else if(E.isDataTexture)if(xt.length>0){ft&&mt&&e.texStorage2D(s.TEXTURE_2D,ie,it,xt[0].width,xt[0].height);for(let ht=0,Ft=xt.length;ht<Ft;ht++)j=xt[ht],ft?Nt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,j.width,j.height,gt,F,j.data):e.texImage2D(s.TEXTURE_2D,ht,it,j.width,j.height,0,gt,F,j.data);E.generateMipmaps=!1}else ft?(mt&&e.texStorage2D(s.TEXTURE_2D,ie,it,nt.width,nt.height),Nt&&fn(E,nt,gt,F)):e.texImage2D(s.TEXTURE_2D,0,it,nt.width,nt.height,0,gt,F,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ft&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,it,xt[0].width,xt[0].height,nt.depth);for(let ht=0,Ft=xt.length;ht<Ft;ht++)if(j=xt[ht],E.format!==Xi)if(gt!==null)if(ft){if(Nt)if(E.layerUpdates.size>0){const ee=Cu(j.width,j.height,E.format,E.type);for(const wt of E.layerUpdates){const Ee=j.data.subarray(wt*ee/j.data.BYTES_PER_ELEMENT,(wt+1)*ee/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,wt,j.width,j.height,1,gt,Ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,nt.depth,gt,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,it,j.width,j.height,nt.depth,0,j.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,nt.depth,gt,F,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,it,j.width,j.height,nt.depth,0,gt,F,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ft&&mt&&e.texStorage2D(s.TEXTURE_2D,ie,it,xt[0].width,xt[0].height);for(let ht=0,Ft=xt.length;ht<Ft;ht++)j=xt[ht],E.format!==Xi?gt!==null?ft?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,j.width,j.height,gt,j.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,it,j.width,j.height,0,j.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Nt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,j.width,j.height,gt,F,j.data):e.texImage2D(s.TEXTURE_2D,ht,it,j.width,j.height,0,gt,F,j.data)}else if(E.isDataArrayTexture)if(ft){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,it,nt.width,nt.height,nt.depth),Nt)if(E.layerUpdates.size>0){const ht=Cu(nt.width,nt.height,E.format,E.type);for(const Ft of E.layerUpdates){const ee=nt.data.subarray(Ft*ht/nt.data.BYTES_PER_ELEMENT,(Ft+1)*ht/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ft,nt.width,nt.height,1,gt,F,ee)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,F,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,gt,F,nt.data);else if(E.isData3DTexture)ft?(mt&&e.texStorage3D(s.TEXTURE_3D,ie,it,nt.width,nt.height,nt.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,F,nt.data)):e.texImage3D(s.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,gt,F,nt.data);else if(E.isFramebufferTexture){if(mt)if(ft)e.texStorage2D(s.TEXTURE_2D,ie,it,nt.width,nt.height);else{let ht=nt.width,Ft=nt.height;for(let ee=0;ee<ie;ee++)e.texImage2D(s.TEXTURE_2D,ee,it,ht,Ft,0,gt,F,null),ht>>=1,Ft>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){const ht=s.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),nt.parentNode!==ht){ht.appendChild(nt),u.add(E),ht.onpaint=Ft=>{const ee=Ft.changedElements;for(const wt of u)ee.includes(wt.image)&&(wt.needsUpdate=!0)},ht.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,nt);else{const ee=s.RGBA,wt=s.RGBA,Ee=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ee,wt,Ee,nt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(xt.length>0){if(ft&&mt){const ht=Xt(xt[0]);e.texStorage2D(s.TEXTURE_2D,ie,it,ht.width,ht.height)}for(let ht=0,Ft=xt.length;ht<Ft;ht++)j=xt[ht],ft?Nt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,gt,F,j):e.texImage2D(s.TEXTURE_2D,ht,it,gt,F,j);E.generateMipmaps=!1}else if(ft){if(mt){const ht=Xt(nt);e.texStorage2D(s.TEXTURE_2D,ie,it,ht.width,ht.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,F,nt)}else e.texImage2D(s.TEXTURE_2D,0,it,gt,F,nt);y(E)&&E.mipmapsAutoUpdate===!0&&b(ot),vt.__version=pt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Hn(N,E,$){if(E.image.length!==6)return;const ot=xe(N,E),st=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+$);const pt=n.get(st);if(st.version!==pt.__version||ot===!0){e.activeTexture(s.TEXTURE0+$);const vt=ue.getPrimaries(ue.workingColorSpace),et=E.colorSpace===Ss?null:ue.getPrimaries(E.colorSpace),nt=E.colorSpace===Ss||vt===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const gt=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,it=[];for(let wt=0;wt<6;wt++)!gt&&!F?it[wt]=M(E.image[wt],!0,i.maxCubemapSize):it[wt]=F?E.image[wt].image:E.image[wt],it[wt]=Ht(E,it[wt]);const j=it[0],xt=a.convert(E.format,E.colorSpace),ft=a.convert(E.type);let mt=T(E.internalFormat,xt,ft,E.normalized,E.colorSpace);const Nt=E.isVideoTexture!==!0,ie=pt.__version===void 0||ot===!0,ht=st.dataReady;let Ft=S(E,j);ge(s.TEXTURE_CUBE_MAP,E);let ee;if(E.isDepthTexture){if(mt=v(E.format===ws,E.type),ie)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,j.width,j.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,j.width,j.height,0,xt,ft,null)}else if(gt){Nt&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,mt,j.width,j.height);for(let wt=0;wt<6;wt++){ee=it[wt].mipmaps;for(let Ee=0;Ee<ee.length;Ee++){const rn=ee[Ee];E.format!==Xi?xt!==null?Nt?ht&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,0,0,rn.width,rn.height,xt,rn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,mt,rn.width,rn.height,0,rn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,0,0,rn.width,rn.height,xt,ft,rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,mt,rn.width,rn.height,0,xt,ft,rn.data)}}}else{if(ee=E.mipmaps,Nt&&ie){ee.length>0&&Ft++;const wt=Xt(it[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(F){Nt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,it[wt].width,it[wt].height,xt,ft,it[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,it[wt].width,it[wt].height,0,xt,ft,it[wt].data);for(let Ee=0;Ee<ee.length;Ee++){const ds=ee[Ee].image[wt].image;Nt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,0,0,ds.width,ds.height,xt,ft,ds.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,mt,ds.width,ds.height,0,xt,ft,ds.data)}}else{Nt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,xt,ft,it[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,xt,ft,it[wt]);for(let Ee=0;Ee<ee.length;Ee++){const rn=ee[Ee];Nt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,0,0,xt,ft,rn.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,mt,xt,ft,rn.image[wt])}}}y(E)&&E.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),pt.__version=st.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Fe(N,E,$,ot,st,pt){const vt=a.convert($.format,$.colorSpace),et=a.convert($.type),nt=T($.internalFormat,vt,et,$.normalized,$.colorSpace),gt=n.get(E),F=n.get($);if(F.__renderTarget=E,!gt.__hasExternalTextures){const it=Math.max(1,E.width>>pt),j=Math.max(1,E.height>>pt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,pt,nt,it,j,E.depth,0,vt,et,null):e.texImage2D(st,pt,nt,it,j,0,vt,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),bt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,st,F.__webglTexture,0,Ue(E)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,st,F.__webglTexture,pt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Li(N,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,N),E.depthBuffer){const ot=E.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,pt=v(E.stencilBuffer,st),vt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;bt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue(E),pt,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue(E),pt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,pt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,N)}else{const ot=E.textures;for(let st=0;st<ot.length;st++){const pt=ot[st],vt=a.convert(pt.format,pt.colorSpace),et=a.convert(pt.type),nt=T(pt.internalFormat,vt,et,pt.normalized,pt.colorSpace);bt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue(E),nt,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue(E),nt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,nt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function an(N,E,$){const ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const st=n.get(E.depthTexture);st.__renderTarget=E;const pt=ot?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||pt.width!==E.width||pt.height!==E.height)&&(pt.width=E.width,pt.height=E.height,E.depthTexture.needsUpdate=!0),ot?lt(E.depthTexture,0):dt(E.depthTexture,0);const vt=st.__webglTexture,et=Ue(E),nt=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,gt=E.depthTexture.format===ws?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Cs)bt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,nt,vt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,gt,nt,vt,0);else if(E.depthTexture.format===ws)bt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,nt,vt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,gt,nt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ii(N){const E=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){const ot=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){const st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=ot}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let ot=0;ot<6;ot++)an(E.__webglFramebuffer[ot],N,ot);else N.texture.mipmaps.length>0?an(E.__webglFramebuffer[0],N,0):an(E.__webglFramebuffer,N,0);else if($){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=s.createRenderbuffer(),Li(E.__webglDepthbuffer[ot],N,!1);else{const st=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,pt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Li(E.__webglDepthbuffer,N,!1);else{const st=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,pt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function si(N,E,$){const ot=n.get(N);E!==void 0&&Fe(ot.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&ii(N)}function ai(N){const E=N.texture,$=n.get(N),ot=n.get(E);N.addEventListener("dispose",R),D(N);const st=N.textures,pt=N.isWebGLCubeRenderTarget===!0,vt=st.length>1;if(vt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=E.version,r.memory.textures++),pt){$.__webglFramebuffer=[];for(let et=0;et<6;et++)if(E.mipmaps.length>0){$.__webglFramebuffer[et]=[];for(let nt=0;nt<E.mipmaps.length;nt++)$.__webglFramebuffer[et][nt]=s.createFramebuffer()}else $.__webglFramebuffer[et]=s.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let et=0;et<E.mipmaps.length;et++)$.__webglFramebuffer[et]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(vt)for(let et=0,nt=st.length;et<nt;et++){const gt=n.get(st[et]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),r.memory.textures++)}if(N.samples>0&&bt(N)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){const nt=st[et];$.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[et]);const gt=a.convert(nt.format,nt.colorSpace),F=a.convert(nt.type),it=T(nt.internalFormat,gt,F,nt.normalized,nt.colorSpace,N.isXRRenderTarget===!0),j=Ue(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,it,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,$.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Li($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),ge(s.TEXTURE_CUBE_MAP,E);for(let et=0;et<6;et++)if(E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)Fe($.__webglFramebuffer[et][nt],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Fe($.__webglFramebuffer[et],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);y(E)?b(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let et=0,nt=st.length;et<nt;et++){const gt=st[et],F=n.get(gt);let it=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(it=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,F.__webglTexture),ge(it,gt),Fe($.__webglFramebuffer,N,gt,s.COLOR_ATTACHMENT0+et,it,0),y(gt)&&b(it)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(et=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),ge(et,E),E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)Fe($.__webglFramebuffer[nt],N,E,s.COLOR_ATTACHMENT0,et,nt);else Fe($.__webglFramebuffer,N,E,s.COLOR_ATTACHMENT0,et,0);y(E)?b(et):E.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ii(N)}function V(N){const E=N.textures;for(let $=0,ot=E.length;$<ot;$++){const st=E[$];if(y(st)&&st.mipmapsAutoUpdate===!0){const pt=A(N),vt=n.get(st).__webglTexture;e.bindTexture(pt,vt),b(pt),e.unbindTexture()}}}const ri=[];function Ne(N){if(N.samples>0){if(bt(N)===!1){const E=N.textures,$=N.width,ot=N.height;let st=s.COLOR_BUFFER_BIT;const pt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(N),et=E.length>1;if(et)for(let gt=0;gt<E.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<E.length;gt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);const F=n.get(E[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,$,ot,0,0,$,ot,st,s.NEAREST),l===!0&&(ri.length=0,ri.push(s.COLOR_ATTACHMENT0+gt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ri.push(pt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ri))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let gt=0;gt<E.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);const F=n.get(E[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,F,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const E=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ue(N){return Math.min(i.maxSamples,N.samples)}function bt(N){const E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function je(N){const E=r.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Ht(N,E){const $=N.colorSpace,ot=N.format,st=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==Do&&$!==Ss&&(ue.getTransfer($)===be?(ot!==Xi||st!==ei)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",$)),E}function Xt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=St,this.setTexture2D=dt,this.setTexture2DArray=Tt,this.setTexture3D=Ut,this.setTextureCube=lt,this.rebindTextures=si,this.setupRenderTarget=ai,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=ii,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=bt,this.dispose=I}function a2(s,t){function e(n,i=Ss){let a;const r=ue.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===uh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===$f)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wf)return s.BYTE;if(n===Xf)return s.SHORT;if(n===pr)return s.UNSIGNED_SHORT;if(n===hh)return s.INT;if(n===$i)return s.UNSIGNED_INT;if(n===Si)return s.FLOAT;if(n===On)return s.HALF_FLOAT;if(n===Yf)return s.ALPHA;if(n===Zf)return s.RGB;if(n===Xi)return s.RGBA;if(n===Cs)return s.DEPTH_COMPONENT;if(n===ws)return s.DEPTH_STENCIL;if(n===dh)return s.RED;if(n===ph)return s.RED_INTEGER;if(n===js)return s.RG;if(n===mh)return s.RG_INTEGER;if(n===gh)return s.RGBA_INTEGER;if(n===_o||n===yo||n===bo||n===So)if(r===be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===_o)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===_o)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===fc||n===dc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===hc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===xc||n===Mc||n===Lo||n===vc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===pc||n===mc)return r===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===gc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===xc)return a.COMPRESSED_R11_EAC;if(n===Mc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return a.COMPRESSED_RG11_EAC;if(n===vc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===yc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Cc||n===Rc||n===Pc||n===Lc||n===Ic||n===kc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===_c)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Nc||n===Uc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Dc)return r===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===Io||n===zc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Fc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Na?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const r2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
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

}`;class l2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ud(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new An({vertexShader:r2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c2 extends na{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new l2,g={},M=e.getContextAttributes();let y=null,b=null;const A=[],T=[],v=new Ot;let S=null,D=null;const L=new fi;L.viewport=new ze;const w=new fi;w.viewport=new ze;const R=[L,w],k=new vm;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let dt=A[Q];return dt===void 0&&(dt=new dl,A[Q]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Q){let dt=A[Q];return dt===void 0&&(dt=new dl,A[Q]=dt),dt.getGripSpace()},this.getHand=function(Q){let dt=A[Q];return dt===void 0&&(dt=new dl,A[Q]=dt),dt.getHandSpace()};function U(Q){const dt=T.indexOf(Q.inputSource);if(dt===-1)return;const Tt=A[dt];Tt!==void 0&&(Tt.update(Q.inputSource,Q.frame,c||r),Tt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",W);for(let Q=0;Q<A.length;Q++){const dt=T[Q];dt!==null&&(T[Q]=null,A[Q].disconnect(dt))}P=null,I=null,m.reset();for(const Q in g)delete g[Q];if(t.setRenderTarget(y),d=null,f=null,u=null,i=null,b=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),D!==null){const Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",B),i.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ut=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=M.stencil?ws:Cs,Ut=M.stencil?Na:$i);const Gt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(Gt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new zn(f.textureWidth,f.textureHeight,{format:Xi,type:ei,depthTexture:new Ua(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Tt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,e,Tt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new zn(d.framebufferWidth,d.framebufferHeight,{format:Xi,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Rt.setContext(i),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Q){for(let dt=0;dt<Q.removed.length;dt++){const Tt=Q.removed[dt],Ut=T.indexOf(Tt);Ut>=0&&(T[Ut]=null,A[Ut].disconnect(Tt))}for(let dt=0;dt<Q.added.length;dt++){const Tt=Q.added[dt];let Ut=T.indexOf(Tt);if(Ut===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=T.length){T.push(Tt),Ut=Gt;break}else if(T[Gt]===null){T[Gt]=Tt,Ut=Gt;break}if(Ut===-1)break}const lt=A[Ut];lt&&lt.connect(Tt)}}function G(Q,dt){dt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(dt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let dt=Q.near,Tt=Q.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),k.near=w.near=L.near=dt,k.far=w.far=L.far=Tt,(P!==k.near||I!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,I=k.far),k.layers.mask=Q.layers.mask|6,L.layers.mask=k.layers.mask&-5,w.layers.mask=k.layers.mask&-3;const Ut=Q.parent,lt=k.cameras;G(k,Ut);for(let Gt=0;Gt<lt.length;Gt++)G(lt[Gt],Ut);k.projectionMatrix.copy(L.projectionMatrix),k.projectionMatrixInverse.copy(L.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,k,Ut)};function K(Q,dt,Tt){Tt===null?Q.matrix.copy(dt.matrixWorld):(Q.matrix.copy(Tt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(dt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(dt.projectionMatrix),Q.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=gr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Q){return g[Q]};let tt=null;function St(Q,dt){if(h=dt.getViewerPose(c||r),p=dt,h!==null){const Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Ut=!1;Tt.length!==k.cameras.length&&(k.cameras.length=0,Ut=!0);for(let zt=0;zt<Tt.length;zt++){const ge=Tt[zt];let xe=null;if(d!==null)xe=d.getViewport(ge);else{const fn=u.getViewSubImage(f,ge);xe=fn.viewport,zt===0&&(t.setRenderTargetTextures(b,fn.colorTexture,fn.depthStencilTexture),t.setRenderTarget(b))}let ne=R[zt];ne===void 0&&(ne=new fi,ne.layers.enable(zt),ne.viewport=new ze,R[zt]=ne),ne.matrix.fromArray(ge.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ge.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(xe.x,xe.y,xe.width,xe.height),zt===0&&(k.matrix.copy(ne.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ut===!0&&k.cameras.push(ne)}const lt=i.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const zt=u.getDepthInformation(Tt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,i.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<Tt.length;zt++){const ge=Tt[zt].camera;if(ge){let xe=g[ge];xe||(xe=new ud,g[ge]=xe);const ne=u.getCameraImage(ge);xe.sourceTexture=ne}}}}for(let Tt=0;Tt<A.length;Tt++){const Ut=T[Tt],lt=A[Tt];Ut!==null&&lt!==void 0&&lt.update(Ut,dt,c||r)}tt&&tt(Q,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}const Rt=new Md;Rt.setAnimationLoop(St),this.setAnimationLoop=function(Q){tt=Q},this.dispose=function(){}}}const h2=new Le,Cd=new qt;Cd.set(-1,0,0,0,1,0,0,0,1);function u2(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fd(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,y,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),x(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=t.get(g),y=M.envMap,b=M.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(h2.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function f2(s,t,e,n){let i={},a={};function r(M,y){const b=y.program;n.uniformBlockBinding(M,b,i[M.id])}function o(M,y){let b=i[M.id];b===void 0&&(p(M),b=l(M),i[M.id]=b,M.addEventListener("dispose",m));const A=y.program;n.updateUBOMapping(M,A);const T=t.render.frame;a[M.id]!==T&&(c(M),a[M.id]=T)}function l(M){const y=s.createBuffer(),b=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(M){const y=i[M.id],b=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,v=b.length;T<v;T++){const S=b[T];if(Array.isArray(S))for(let D=0,L=S.length;D<L;D++)h(S[D],T,D,A);else h(S,T,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,y,b,A){if(f(M,y,b,A)===!0){const T=M.__offset,v=M.value;if(Array.isArray(v)){let S=0;for(let D=0;D<v.length;D++){const L=v[D],w=x(L,!0);u(L,M.__data,S),S+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,M.__data)}}function u(M,y,b){typeof M=="number"||typeof M=="boolean"?y[b]=M:M.isMatrix3?(y[b]=M.elements[0],y[b+1]=M.elements[1],y[b+2]=M.elements[2],y[b+3]=0,y[b+4]=M.elements[3],y[b+5]=M.elements[4],y[b+6]=M.elements[5],y[b+7]=0,y[b+8]=M.elements[6],y[b+9]=M.elements[7],y[b+10]=M.elements[8],y[b+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-b),b):M.toArray(y,b)}function f(M,y,b,A){const T=M.value,v=y+"_"+b;if(Array.isArray(T)){A[v]===void 0&&(A[v]=[]);const S=A[v];let D=!1;for(let L=0;L<T.length;L++)d(T[L],S,L)===!0&&(D=!0);return D}return d(T,A,v)}function d(M,y,b){if(y[b]===void 0)return typeof M=="number"||typeof M=="boolean"?y[b]=M:ArrayBuffer.isView(M)?y[b]=M.slice():y[b]=M.clone(),!0;{const A=y[b];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return y[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function p(M){const y=M.uniforms;let b=0;const A=16;for(let v=0,S=y.length;v<S;v++){const D=Array.isArray(y[v])?y[v]:[y[v]];for(let L=0,w=D.length;L<w;L++){const R=D[L],k=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(y[v])||Array.isArray(R.value);let I=b;for(let B=0,W=k.length;B<W;B++){const G=k[B],K=x(G,P),tt=b%A,St=tt%K.boundary,Rt=tt+St;b+=St,Rt!==0&&A-Rt<K.storage&&(b+=A-Rt),B===0&&(I=b),b+=K.storage}const U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((b-I)/Float32Array.BYTES_PER_ELEMENT),R.__offset=I}}const T=b%A;return T>0&&(b+=A-T),M.__size=b,M.__cache={},this}function x(M,y){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){const y=M.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete a[y.id]}function g(){for(const M in i)s.deleteBuffer(i[M]);i={},a={}}return{bind:r,update:o,dispose:g}}const d2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ki=null;function p2(){return ki===null&&(ki=new ld(d2,16,16,js,On),ki.name="DFG_LUT",ki.minFilter=Fn,ki.magFilter=Fn,ki.wrapS=is,ki.wrapT=is,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}class Rd{constructor(t={}){const{canvas:e=y0(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ei}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const x=d,m=new Set([gh,mh,ph]),g=new Set([ei,$i,pr,Na,uh,fh]),M=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const v=[],S=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let w=!1,R=null,k=null,P=null,I=null;this._outputColorSpace=Wn;let U=0,B=0,W=null,G=-1,K=null;const tt=new ze,St=new ze;let Rt=null;const Q=new ut(0);let dt=0,Tt=e.width,Ut=e.height,lt=1,Gt=null,De=null;const zt=new ze(0,0,Tt,Ut),ge=new ze(0,0,Tt,Ut);let xe=!1;const ne=new xr,fn=new bh;let Qe=!1,Hn=!1;const Fe=new Le,Li=new H,an=new ze,ii={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let si=!1;function ai(){return W===null?lt:1}let V=n;function ri(C,z){return e.getContext(C,z)}let Ne,Ue,bt,je,Ht,Xt,N,E,$,ot,st,pt,vt,et,nt,gt,F,it,j,xt,ft,mt,Nt;try{const C={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${eh}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",wt,!1),V===null){const z="webgl2";if(V=ri(z,C),V===null)throw ri(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(C){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),_e("WebGLRenderer: "+C.message),C}function ie(){Ne=new Mx(V),Ne.init(),ft=new a2(V,Ne),Ue=new ox(V,Ne,t,ft),bt=new i2(V,Ne),Ue.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),k=V.createFramebuffer(),P=V.createFramebuffer(),I=V.createFramebuffer(),je=new yx(V),Ht=new VM,Xt=new s2(V,Ne,bt,Ht,Ue,ft,je),N=new xx(L),E=new Sm(V),mt=new ax(V,E),$=new vx(V,E,je,mt),ot=new Sx(V,$,E,mt,je),it=new bx(V,Ue,Xt),nt=new lx(Ht),st=new GM(L,N,Ne,Ue,mt,nt),pt=new u2(L,Ht),vt=new XM,et=new JM(Ne),F=new sx(L,N,bt,ot,p,l),gt=new n2(L,ot,Ue),Nt=new f2(V,je,Ue,bt),j=new rx(V,Ne,je),xt=new _x(V,Ne,je),je.programs=st.programs,L.capabilities=Ue,L.extensions=Ne,L.properties=Ht,L.renderLists=vt,L.shadowMap=gt,L.state=bt,L.info=je}x!==ei&&(D=new Ex(x,e.width,e.height,o,i,a));const ht=new c2(L,V);this.xr=ht,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const C=Ne.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ne.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(C){C!==void 0&&(lt=C,this.setSize(Tt,Ut,!1))},this.getSize=function(C){return C.set(Tt,Ut)},this.setSize=function(C,z,J=!0){if(ht.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=C,Ut=z,e.width=Math.floor(C*lt),e.height=Math.floor(z*lt),J===!0&&(e.style.width=C+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(Tt*lt,Ut*lt).floor()},this.setDrawingBufferSize=function(C,z,J){Tt=C,Ut=z,lt=J,e.width=Math.floor(C*J),e.height=Math.floor(z*J),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(x===ei){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(tt)},this.getViewport=function(C){return C.copy(zt)},this.setViewport=function(C,z,J,X){C.isVector4?zt.set(C.x,C.y,C.z,C.w):zt.set(C,z,J,X),bt.viewport(tt.copy(zt).multiplyScalar(ai()).round())},this.getScissor=function(C){return C.copy(ge)},this.setScissor=function(C,z,J,X){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,z,J,X),bt.scissor(St.copy(ge).multiplyScalar(ai()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(C){bt.setScissorTest(xe=C)},this.setOpaqueSort=function(C){Gt=C},this.setTransparentSort=function(C){De=C},this.getClearColor=function(C){return C.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,J=!0){let X=0;if(C){let Y=!1;if(W!==null){const _t=W.texture.format;Y=m.has(_t)}if(Y){const _t=W.texture.type,Pt=g.has(_t),Mt=F.getClearColor(),At=F.getClearAlpha(),Dt=Mt.r,Yt=Mt.g,ce=Mt.b;Pt?(M[0]=Dt,M[1]=Yt,M[2]=ce,M[3]=At,V.clearBufferuiv(V.COLOR,0,M)):(y[0]=Dt,y[1]=Yt,y[2]=ce,y[3]=At,V.clearBufferiv(V.COLOR,0,y))}else X|=V.COLOR_BUFFER_BIT}z&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),F.dispose(),vt.dispose(),et.dispose(),Xt.dispose(),Ht.dispose(),N.dispose(),ot.dispose(),$.dispose(),mt.dispose(),Nt.dispose(),st.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",zh),ht.removeEventListener("sessionend",Bh),ks.stop()};function Ft(C){C.preventDefault(),nu("WebGLRenderer: Context Lost."),w=!0}function ee(){nu("WebGLRenderer: Context Restored."),w=!1;const C=je.autoReset,z=gt.enabled,J=gt.autoUpdate,X=gt.needsUpdate,Y=gt.type;ie(),je.autoReset=C,gt.enabled=z,gt.autoUpdate=J,gt.needsUpdate=X,gt.type=Y}function wt(C){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ee(C){const z=C.target;z.removeEventListener("dispose",Ee),rn(z)}function rn(C){ds(C),Ht.remove(C)}function ds(C){const z=Ht.get(C).programs;z!==void 0&&(z.forEach(function(J){st.releaseProgram(J)}),C.isShaderMaterial&&st.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,J,X,Y,_t){z===null&&(z=ii);const Pt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=dp(C,z,J,X,Y);bt.setMaterial(X,Pt);let At=J.index,Dt=1;if(X.wireframe===!0){if(At=$.getWireframeAttribute(J),At===void 0)return;Dt=2}const Yt=J.drawRange,ce=J.attributes.position;let Lt=Yt.start*Dt,he=(Yt.start+Yt.count)*Dt;_t!==null&&(Lt=Math.max(Lt,_t.start*Dt),he=Math.min(he,(_t.start+_t.count)*Dt)),At!==null?(Lt=Math.max(Lt,0),he=Math.min(he,At.count)):ce!=null&&(Lt=Math.max(Lt,0),he=Math.min(he,ce.count));const Ve=he-Lt;if(Ve<0||Ve===1/0)return;mt.setup(Y,X,Mt,J,At);let Ie,Ae=j;if(At!==null&&(Ie=E.get(At),Ae=xt,Ae.setIndex(Ie)),Y.isMesh)X.wireframe===!0?(bt.setLineWidth(X.wireframeLinewidth*ai()),Ae.setMode(V.LINES)):Ae.setMode(V.TRIANGLES);else if(Y.isLine){let Mn=X.linewidth;Mn===void 0&&(Mn=1),bt.setLineWidth(Mn*ai()),Y.isLineSegments?Ae.setMode(V.LINES):Y.isLineLoop?Ae.setMode(V.LINE_LOOP):Ae.setMode(V.LINE_STRIP)}else Y.isPoints?Ae.setMode(V.POINTS):Y.isSprite&&Ae.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Mn=Y._multiDrawStarts,It=Y._multiDrawCounts,Ln=Y._multiDrawCount,Me=At?E.get(At).bytesPerElement:1,Ds=Ht.get(X).currentProgram.getUniforms();for(let vn=0;vn<Ln;vn++)Ds.setValue(V,"_gl_DrawID",vn),Ae.render(Mn[vn]/Me,It[vn])}else if(Y.isInstancedMesh)Ae.renderInstances(Lt,Ve,Y.count);else if(J.isInstancedBufferGeometry){const Mn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,It=Math.min(J.instanceCount,Mn);Ae.renderInstances(Lt,Ve,It)}else Ae.render(Lt,Ve)};function Oh(C,z,J,X){R!==null&&C.isNodeMaterial&&R.setObject(X,C),Qe===!0&&nt.setState(C,J,!1),C.transparent===!0&&C.side===Se&&C.forceSinglePass===!1?(C.side=Cn,C.needsUpdate=!0,$a(C,z,X),C.side=As,C.needsUpdate=!0,$a(C,z,X),C.side=Se):$a(C,z,X)}this.compile=function(C,z,J=null){J===null&&(J=C),R!==null&&R.renderStart(C,z,J),T=et.get(J),T.init(z),S.push(T),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),C!==J&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),Hn=this.localClippingEnabled,Qe=nt.init(this.clippingPlanes,Hn),Qe===!0&&nt.setGlobalState(this.clippingPlanes,z),R!==null&&gt.render(T.state.shadowsArray,J,z);const X=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const _t=Y.material;if(_t)if(Array.isArray(_t))for(let Pt=0;Pt<_t.length;Pt++){const Mt=_t[Pt];Oh(Mt,J,z,Y),X.add(Mt)}else Oh(_t,J,z,Y),X.add(_t)}),T=S.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(C,z,J=null){const X=this.compile(C,z,J);return new Promise(Y=>{function _t(){if(X.forEach(function(Pt){const At=Ht.get(Pt).currentProgram;(At===void 0||At.isReady())&&X.delete(Pt)}),X.size===0){Y(C);return}setTimeout(_t,10)}Ne.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let el=null;function up(C){el&&el(C)}function zh(){ks.stop()}function Bh(){ks.start()}const ks=new Md;ks.setAnimationLoop(up),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(C){el=C,ht.setAnimationLoop(C),C===null?ks.stop():ks.start()},ht.addEventListener("sessionstart",zh),ht.addEventListener("sessionend",Bh),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;R!==null&&R.renderStart(C,z);const J=ht.enabled===!0&&ht.isPresenting===!0,X=D!==null&&(W===null||J)&&D.begin(L,W);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(z),z=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(L,C,z,W),T=et.get(C,S.length),T.init(z),T.state.textureUnits=Xt.getTextureUnits(),S.push(T),Fe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?fn.setFromArrayCamera(z):ne.setFromProjectionMatrix(Fe,wi,z.reversedDepth),Hn=this.localClippingEnabled,Qe=nt.init(this.clippingPlanes,Hn),A=vt.get(C,v.length),A.init(),v.push(A),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){const Pt=L.xr.getDepthSensingMesh();Pt!==null&&nl(Pt,z,-1/0,L.sortObjects)}nl(C,z,0,L.sortObjects),A.finish(),R!==null&&R.updateLights(T.state.lightsArray),L.sortObjects===!0&&A.sort(Gt,De),si=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,si&&F.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&nt.beginShadows();const Y=T.state.shadowsArray;if(gt.render(Y,C,z),Qe===!0&&nt.endShadows(),(X&&D.hasRenderPass())===!1){const Pt=A.opaque,Mt=A.transmissive;if(T.setupLights(),z.isArrayCamera){const At=z.cameras;if(Mt.length>0)for(let Dt=0,Yt=At.length;Dt<Yt;Dt++){const ce=At[Dt];Gh(Pt,Mt,C,ce)}si&&F.render(C);for(let Dt=0,Yt=At.length;Dt<Yt;Dt++){const ce=At[Dt];Hh(A,C,ce,ce.viewport)}}else Mt.length>0&&Gh(Pt,Mt,C,z),si&&F.render(C),Hh(A,C,z)}W!==null&&B===0&&(Xt.updateMultisampleRenderTarget(W),Xt.updateRenderTargetMipmap(W)),X&&D.end(L),C.isScene===!0&&C.onAfterRender(L,C,z),mt.resetDefaultState(),G=-1,K=null,S.pop(),S.length>0?(T=S[S.length-1],Xt.setTextureUnits(T.state.textureUnits),Qe===!0&&nt.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,R!==null&&R.renderEnd()};function nl(C,z,J,X){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){const Pt=z.isArrayCamera?fn:ne;if(!C.frustumCulled||C.intersectsFrustum(Pt)){X&&an.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Fe);const Mt=ot.update(C),At=C.material;At.visible&&A.push(C,Mt,At,J,an.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){const Pt=z.isArrayCamera?fn:ne;if(!C.frustumCulled||C.intersectsFrustum(Pt)){const Mt=ot.update(C),At=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),an.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),an.copy(Mt.boundingSphere.center)),an.applyMatrix4(C.matrixWorld).applyMatrix4(Fe)),Array.isArray(At)){const Dt=Mt.groups;for(let Yt=0,ce=Dt.length;Yt<ce;Yt++){const Lt=Dt[Yt],he=At[Lt.materialIndex];he&&he.visible&&A.push(C,Mt,he,J,an.z,Lt,z)}}else At.visible&&A.push(C,Mt,At,J,an.z,null,z)}}}const _t=C.children;for(let Pt=0,Mt=_t.length;Pt<Mt;Pt++)nl(_t[Pt],z,J,X)}function Hh(C,z,J,X){const{opaque:Y,transmissive:_t,transparent:Pt}=C;T.setupLightsView(J),Qe===!0&&nt.setGlobalState(L.clippingPlanes,J),X&&bt.viewport(tt.copy(X)),Y.length>0&&wr(Y,z,J),_t.length>0&&wr(_t,z,J),Pt.length>0&&wr(Pt,z,J),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Gh(C,z,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){const Lt=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new zn(1,1,{generateMipmaps:!0,type:Lt?On:ei,minFilter:ss,samples:Math.max(4,Ue.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}const _t=T.state.transmissionRenderTarget[X.id],Pt=X.viewport||tt;_t.setSize(Pt.z*L.transmissionResolutionScale,Pt.w*L.transmissionResolutionScale);const Mt=L.getRenderTarget(),At=L.getActiveCubeFace(),Dt=L.getActiveMipmapLevel();L.setRenderTarget(_t),L.getClearColor(Q),dt=L.getClearAlpha(),dt<1&&L.setClearColor(16777215,.5),L.clear(),si&&F.render(J);const Yt=L.toneMapping;L.toneMapping=rs;const ce=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),Qe===!0&&nt.setGlobalState(L.clippingPlanes,X),wr(C,J,X),Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let he=0,Ve=z.length;he<Ve;he++){const Ie=z[he],{object:Ae,geometry:Mn,material:It,group:Ln}=Ie;if(It.side===Se&&Ae.layers.test(X.layers)){const Me=It.side;It.side=Cn,It.needsUpdate=!0,Vh(Ae,J,X,Mn,It,Ln),It.side=Me,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t))}L.setRenderTarget(Mt,At,Dt),L.setClearColor(Q,dt),ce!==void 0&&(X.viewport=ce),L.toneMapping=Yt}function wr(C,z,J){const X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,_t=C.length;Y<_t;Y++){const Pt=C[Y],{object:Mt,geometry:At,group:Dt}=Pt;let Yt=Pt.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),Mt.layers.test(J.layers)&&Vh(Mt,z,J,At,Yt,Dt)}}function Vh(C,z,J,X,Y,_t){R!==null&&Y.isNodeMaterial&&R.setObject(C,Y),C.onBeforeRender(L,z,J,X,Y,_t),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(L,z,J,X,C,_t),Y.transparent===!0&&Y.side===Se&&Y.forceSinglePass===!1?(Y.side=Cn,Y.needsUpdate=!0,L.renderBufferDirect(J,z,X,Y,C,_t),Y.side=As,Y.needsUpdate=!0,L.renderBufferDirect(J,z,X,Y,C,_t),Y.side=Se):L.renderBufferDirect(J,z,X,Y,C,_t),C.onAfterRender(L,z,J,X,Y,_t)}function Wh(C){let z=0;for(const J of C)J.texture!==null&&z++;return z}function $a(C,z,J){z.isScene!==!0&&(z=ii);const X=Ht.get(C),Y=T.state.lights,_t=T.state.shadowsArray,Pt=Y.state.version,Mt=st.getParameters(C,Y.state,_t,z,J,T.state.lightProbeGridArray),At=st.getProgramCacheKey(Mt);let Dt=X.programs;X.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;const Yt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;X.envMap=N.get(C.envMap||X.environment,Yt),X.envMapRotation=X.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Dt===void 0&&(C.addEventListener("dispose",Ee),Dt=new Map,X.programs=Dt,X.programVariants=new Map);let ce=Dt.get(At);if(ce!==void 0){if(X.currentProgram===ce&&X.lightsStateVersion===Pt)return $h(C,Mt),ce}else Mt.uniforms=st.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,J,Mt),C.onBeforeCompile(Mt,L),ce=st.acquireProgram(Mt,At),Dt.set(At,ce),X.uniforms=Mt.uniforms;const Lt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Lt.clippingPlanes=nt.uniform),$h(C,Mt),X.needsLights=mp(C),X.lightsStateVersion=Pt,X.needsLights&&(Lt.ambientLightColor.value=Y.state.ambient,Lt.lightProbe.value=Y.state.probe,Lt.sunLights.value=Y.state.sun,Lt.sunLightShadows.value=Y.state.sunShadow,Lt.directionalLights.value=Y.state.directional,Lt.directionalLightShadows.value=Y.state.directionalShadow,Lt.spotLights.value=Y.state.spot,Lt.spotLightShadows.value=Y.state.spotShadow,Lt.rectAreaLights.value=Y.state.rectArea,Lt.ltc_1.value=Y.state.rectAreaLTC1,Lt.ltc_2.value=Y.state.rectAreaLTC2,Lt.pointLights.value=Y.state.point,Lt.pointLightShadows.value=Y.state.pointShadow,Lt.hemisphereLights.value=Y.state.hemi,Lt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Lt.sunShadowCascade.value=Y.state.sunShadowCascade,Lt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Lt.spotLightMatrix.value=Y.state.spotLightMatrix,Lt.spotLightMap.value=Y.state.spotLightMap,Lt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Wh(T.state.lightProbeGridArray),X.currentProgram=ce,X.uniformsList=null,ce}function fp(C,z,J,X,Y){const _t=Ht.get(C),Pt=_t.currentProgram.id+","+X+","+Y;let Mt=_t.programVariants.get(Pt);return Mt===void 0?(Mt=$a(C,z,J),_t.programVariants.set(Pt,Mt)):(_t.currentProgram=Mt,_t.uniformsList=null,_t.outputColorSpace=X,_t.toneMapping=Y),Mt}function Xh(C){if(C.uniformsList===null){const z=C.currentProgram.getUniforms();C.uniformsList=Eo.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function $h(C,z){const J=Ht.get(C);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function dp(C,z,J,X,Y){z.isScene!==!0&&(z=ii),Xt.resetTextureUnits();const _t=z.fog,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,Mt=W===null?L.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ue.workingColorSpace,At=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Dt=N.get(X.envMap||Pt,At),Yt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ce=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Lt=!!J.morphAttributes.position,he=!!J.morphAttributes.normal,Ve=!!J.morphAttributes.color;let Ie=rs;X.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ie=L.toneMapping);const Ae=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Mn=Ae!==void 0?Ae.length:0,It=Ht.get(X),Ln=T.state.lights;if(Qe===!0&&(Hn===!0||C!==K)){const Oe=C===K&&X.id===G;nt.setState(X,C,Oe)}let Me=!1,Ds=!1;X.version===It.__version?It.needsLights&&It.lightsStateVersion!==Ln.state.version||Y.isBatchedMesh&&It.batching===!1||!Y.isBatchedMesh&&It.batching===!0||Y.isBatchedMesh&&It.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&It.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&It.instancing===!1||!Y.isInstancedMesh&&It.instancing===!0||Y.isSkinnedMesh&&It.skinning===!1||!Y.isSkinnedMesh&&It.skinning===!0||Y.isInstancedMesh&&It.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&It.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&It.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&It.instancingMorph===!1&&Y.morphTexture!==null||It.envMap!==Dt||X.fog===!0&&It.fog!==_t||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==nt.numPlanes||It.numIntersection!==nt.numIntersection)||It.vertexAlphas!==Yt||It.vertexTangents!==ce||It.morphTargets!==Lt||It.morphNormals!==he||It.morphColors!==Ve||It.morphTargetsCount!==Mn||It.numLightProbeGrids!==Wh(T.state.lightProbeGridArray)?Me=!0:(It.outputColorSpace!==Mt||It.toneMapping!==Ie)&&(Ds=!0):(Me=!0,It.__version=X.version);let vn=It.currentProgram;(Me===!0||Ds===!0)&&(vn=Ds===!0?fp(X,z,Y,Mt,Ie):$a(X,z,Y),R&&X.isNodeMaterial&&R.onUpdateProgram(X,vn,It));let Er=!1,ps=!1,Ns=!1;const de=vn.getUniforms(),dn=It.uniforms;if(bt.useProgram(vn.program)&&(Er=!0,ps=!0,Ns=!0),X.id!==G&&(G=X.id,ps=!0),Er||K!==C){bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),de.setValue(V,"projectionMatrix",C.projectionMatrix),de.setValue(V,"viewMatrix",C.matrixWorldInverse);const on=de.map.cameraPosition;on!==void 0&&on.setValue(V,Li.setFromMatrixPosition(C.matrixWorld)),Ue.logarithmicDepthBuffer&&de.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&de.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,ps=!0,Ns=!0)}if(It.needsLights&&(Ln.state.sunShadowMap.length>0&&de.setValue(V,"sunShadowMap",Ln.state.sunShadowMap,Xt),Ln.state.directionalShadowMap.length>0&&de.setValue(V,"directionalShadowMap",Ln.state.directionalShadowMap,Xt),Ln.state.spotShadowMap.length>0&&de.setValue(V,"spotShadowMap",Ln.state.spotShadowMap,Xt),Ln.state.pointShadowMap.length>0&&de.setValue(V,"pointShadowMap",Ln.state.pointShadowMap,Xt)),Y.isSkinnedMesh){de.setOptional(V,Y,"bindMatrix"),de.setOptional(V,Y,"bindMatrixInverse");const Oe=Y.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),de.setValue(V,"boneTexture",Oe.boneTexture,Xt))}Y.isBatchedMesh&&(de.setOptional(V,Y,"batchingTexture"),de.setValue(V,"batchingTexture",Y._matricesTexture,Xt),de.setOptional(V,Y,"batchingIdTexture"),de.setValue(V,"batchingIdTexture",Y._indirectTexture,Xt),de.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&de.setValue(V,"batchingColorTexture",Y._colorsTexture,Xt));const pi=J.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&it.update(Y,J,vn),(ps||It.receiveShadow!==Y.receiveShadow)&&(It.receiveShadow=Y.receiveShadow,de.setValue(V,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(dn.envMapIntensity.value=z.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=p2()),ps){if(de.setValue(V,"toneMappingExposure",L.toneMappingExposure),It.needsLights&&pp(dn,Ns),_t&&X.fog===!0&&pt.refreshFogUniforms(dn,_t),pt.refreshMaterialUniforms(dn,X,lt,Ut,T.state.transmissionRenderTarget[C.id]),It.needsLights&&It.numLightProbeGrids>0){const Oe=b;let on=0;for(const qi of T.state.lightProbeGridArray)qi.texture!==null&&(Oe.textures[on]=qi.texture,Oe.min[on]=qi.boundingBox.min,Oe.max[on]=qi.boundingBox.max,Oe.resolution[on]=qi.resolution,on++);for(const qi in Oe)Oe[qi].length=on;dn.probesSH.value=Oe.textures,dn.probesMin.value=Oe.min,dn.probesMax.value=Oe.max,dn.probesResolution.value=Oe.resolution}Eo.upload(V,Xh(It),dn,Xt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Eo.upload(V,Xh(It),dn,Xt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&de.setValue(V,"center",Y.center),de.setValue(V,"modelViewMatrix",Y.modelViewMatrix),de.setValue(V,"normalMatrix",Y.normalMatrix),de.setValue(V,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const Oe=X.uniformsGroups;for(let on=0,qi=Oe.length;on<qi;on++){const Yh=Oe[on];Nt.update(Yh,vn),Nt.bind(Yh,vn)}}return vn}function pp(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function mp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,z,J){const X=Ht.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ht.get(C.texture).__webglTexture=z,Ht.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){const J=Ht.get(C);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,J=0){W=C,U=z,B=J;let X=null,Y=!1,_t=!1;if(C){const Mt=Ht.get(C);if(Mt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(V.FRAMEBUFFER,Mt.__webglFramebuffer),tt.copy(C.viewport),St.copy(C.scissor),Rt=C.scissorTest,bt.viewport(tt),bt.scissor(St),bt.setScissorTest(Rt),G=-1;return}else if(Mt.__webglFramebuffer===void 0)Xt.setupRenderTarget(C);else if(Mt.__hasExternalTextures)Xt.rebindTextures(C,Ht.get(C.texture).__webglTexture,Ht.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Yt=C.depthTexture;if(Mt.__boundDepthTexture!==Yt){if(Yt!==null&&Ht.has(Yt)&&(C.width!==Yt.image.width||C.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(C)}}const At=C.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(_t=!0);const Dt=Ht.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Dt[z])?X=Dt[z][J]:X=Dt[z],Y=!0):C.samples>0&&Xt.useMultisampledRTT(C)===!1?X=Ht.get(C).__webglMultisampledFramebuffer:Array.isArray(Dt)?X=Dt[J]:X=Dt,tt.copy(C.viewport),St.copy(C.scissor),Rt=C.scissorTest}else tt.copy(zt).multiplyScalar(lt).floor(),St.copy(ge).multiplyScalar(lt).floor(),Rt=xe;if(J!==0&&(X=k),bt.bindFramebuffer(V.FRAMEBUFFER,X)&&bt.drawBuffers(C,X),bt.viewport(tt),bt.scissor(St),bt.setScissorTest(Rt),Y){const Mt=Ht.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,Mt.__webglTexture,J)}else if(_t){const Mt=z;for(let At=0;At<C.textures.length;At++){const Dt=Ht.get(C.textures[At]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+At,Dt.__webglTexture,J,Mt)}}else if(C!==null&&J!==0){const Mt=Ht.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mt.__webglTexture,J)}G=-1};function qh(C){const z=Ht.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=Ue.textureFormatReadable(C.format),z.__typeReadable=Ue.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,J,X,Y,_t,Pt,Mt=0){if(!(C&&C.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt],Array.isArray(At)&&(At=At[0])),At){bt.bindFramebuffer(V.FRAMEBUFFER,At);try{const Dt=C.textures[Mt],Yt=Dt.format,ce=Dt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);const Lt=qh(Dt);if(Lt.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-X&&J>=0&&J<=C.height-Y&&V.readPixels(z,J,X,Y,ft.convert(Yt),ft.convert(ce),_t)}finally{const Dt=W!==null?Ht.get(W).__webglFramebuffer:null;bt.bindFramebuffer(V.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(C,z,J,X,Y,_t,Pt,Mt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt],Array.isArray(At)&&(At=At[0])),At)if(z>=0&&z<=C.width-X&&J>=0&&J<=C.height-Y){bt.bindFramebuffer(V.FRAMEBUFFER,At);const Dt=C.textures[Mt],Yt=Dt.format,ce=Dt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);const Lt=qh(Dt);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,he),V.bufferData(V.PIXEL_PACK_BUFFER,_t.byteLength,V.STREAM_READ),V.readPixels(z,J,X,Y,ft.convert(Yt),ft.convert(ce),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Ve=W!==null?Ht.get(W).__webglFramebuffer:null;bt.bindFramebuffer(V.FRAMEBUFFER,Ve);const Ie=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await b0(V,Ie,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,he),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_t),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(he),V.deleteSync(Ie),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,J=0){const X=Math.pow(2,-J),Y=Math.floor(C.image.width*X),_t=Math.floor(C.image.height*X),Pt=z!==null?z.x:0,Mt=z!==null?z.y:0;Xt.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Pt,Mt,Y,_t),bt.unbindTexture()},this.copyTextureToTexture=function(C,z,J=null,X=null,Y=0,_t=0){let Pt,Mt,At,Dt,Yt,ce,Lt,he,Ve;const Ie=C.isCompressedTexture?C.mipmaps[_t]:C.image;if(J!==null)Pt=J.max.x-J.min.x,Mt=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Dt=J.min.x,Yt=J.min.y,ce=J.isBox3?J.min.z:0;else{const de=Math.pow(2,-Y);Pt=Math.floor(Ie.width*de),Mt=Math.floor(Ie.height*de),C.isDataArrayTexture?At=Ie.depth:C.isData3DTexture?At=Math.floor(Ie.depth*de):At=1,Dt=0,Yt=0,ce=0}X!==null?(Lt=X.x,he=X.y,Ve=X.z):(Lt=0,he=0,Ve=0);const Ae=ft.convert(z.format),Mn=ft.convert(z.type);let It;z.isData3DTexture?(Xt.setTexture3D(z,0),It=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Xt.setTexture2DArray(z,0),It=V.TEXTURE_2D_ARRAY):(Xt.setTexture2D(z,0),It=V.TEXTURE_2D),bt.activeTexture(V.TEXTURE0),bt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),bt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),bt.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);const Ln=bt.getParameter(V.UNPACK_ROW_LENGTH),Me=bt.getParameter(V.UNPACK_IMAGE_HEIGHT),Ds=bt.getParameter(V.UNPACK_SKIP_PIXELS),vn=bt.getParameter(V.UNPACK_SKIP_ROWS),Er=bt.getParameter(V.UNPACK_SKIP_IMAGES);bt.pixelStorei(V.UNPACK_ROW_LENGTH,Ie.width),bt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ie.height),bt.pixelStorei(V.UNPACK_SKIP_PIXELS,Dt),bt.pixelStorei(V.UNPACK_SKIP_ROWS,Yt),bt.pixelStorei(V.UNPACK_SKIP_IMAGES,ce);const ps=C.isDataArrayTexture||C.isData3DTexture,Ns=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){const de=Ht.get(C),dn=Ht.get(z),pi=Ht.get(de.__renderTarget),Oe=Ht.get(dn.__renderTarget);bt.bindFramebuffer(V.READ_FRAMEBUFFER,pi.__webglFramebuffer),bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let on=0;on<At;on++)ps&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ht.get(C).__webglTexture,Y,ce+on),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ht.get(z).__webglTexture,_t,Ve+on)),V.blitFramebuffer(Dt,Yt,Dt+Pt,Yt+Mt,Lt,he,Lt+Pt,he+Mt,V.DEPTH_BUFFER_BIT,V.NEAREST);bt.bindFramebuffer(V.READ_FRAMEBUFFER,null),bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||Ht.has(C)){const de=Ht.get(C),dn=Ht.get(z);bt.bindFramebuffer(V.READ_FRAMEBUFFER,P),bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,I);for(let pi=0;pi<At;pi++)ps?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,de.__webglTexture,Y,ce+pi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,de.__webglTexture,Y),Ns?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dn.__webglTexture,_t,Ve+pi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dn.__webglTexture,_t),Y!==0?V.blitFramebuffer(Dt,Yt,Dt+Pt,Yt+Mt,Lt,he,Lt+Pt,he+Mt,V.COLOR_BUFFER_BIT,V.NEAREST):Ns?V.copyTexSubImage3D(It,_t,Lt,he,Ve+pi,Dt,Yt,Pt,Mt):V.copyTexSubImage2D(It,_t,Lt,he,Dt,Yt,Pt,Mt);bt.bindFramebuffer(V.READ_FRAMEBUFFER,null),bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ns?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(It,_t,Lt,he,Ve,Pt,Mt,At,Ae,Mn,Ie.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(It,_t,Lt,he,Ve,Pt,Mt,At,Ae,Ie.data):V.texSubImage3D(It,_t,Lt,he,Ve,Pt,Mt,At,Ae,Mn,Ie):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_t,Lt,he,Pt,Mt,Ae,Mn,Ie.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_t,Lt,he,Ie.width,Ie.height,Ae,Ie.data):V.texSubImage2D(V.TEXTURE_2D,_t,Lt,he,Pt,Mt,Ae,Mn,Ie);bt.pixelStorei(V.UNPACK_ROW_LENGTH,Ln),bt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Me),bt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ds),bt.pixelStorei(V.UNPACK_SKIP_ROWS,vn),bt.pixelStorei(V.UNPACK_SKIP_IMAGES,Er),_t===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(It),bt.unbindTexture()},this.initRenderTarget=function(C){Ht.get(C).__webglFramebuffer===void 0&&Xt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xt.setTextureCube(C,0):C.isData3DTexture?Xt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xt.setTexture2DArray(C,0):Xt.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){U=0,B=0,W=null,bt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}function m2(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new Be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in a){const u=Ku(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<r[h].length;++x)d.push(r[h][x][f]);const p=Ku(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ku(s){let t,e,n,i=-1,a=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new Pn(r,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function g2(s,t={}){const e=new pm({color:1710618,emissive:16777215,emissiveIntensity:s,roughness:.45,metalness:.3,...t});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      #if defined( USE_INSTANCING_COLOR ) || defined( USE_COLOR )
        totalEmissiveRadiance *= vColor.rgb;
      #endif`)},e}const Oo={uPlayer:{value:new H},uCam:{value:new H}};function Th(s,t,e=0,n=.98,i=0){s.uniforms.uPlayer=Oo.uPlayer,s.uniforms.uCam=Oo.uCam,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFadeWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vFadeWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`);const a=e>0?`keep = min(keep, smoothstep(${(e*.55).toFixed(1)}, ${e.toFixed(1)}, length(vFadeWorld - uCam)));`:"";s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFadeWorld;
uniform vec3 uPlayer;
uniform vec3 uCam;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      {
        vec3 seg = uPlayer - uCam;
        float t = clamp(dot(vFadeWorld - uCam, seg) / max(dot(seg, seg), 1.0), 0.0, 1.0);
        float d = length(vFadeWorld - (uCam + seg * t));
        float keep = smoothstep(${(t*.55).toFixed(1)}, ${t.toFixed(1)}, d);
        ${a}
        keep = max(keep, ${i.toFixed(2)});
        float n = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
        if (t < ${n.toFixed(2)} && keep < 1.0 && n > keep) discard;
      }`)}class sa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const x2=new wh(-1,1,1,-1,0,1);class M2 extends Be{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const v2=new M2;class Ko{constructor(t){this._mesh=new Pe(v2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,x2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const lr=q.thirdPerson.retro;$t.lights_lambert_pars_fragment=`float brush = 0.0;
`+$t.lights_lambert_pars_fragment.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float lean = dot( geometryNormal, directLight.direction ) + brush;
  float dotNL = 0.6 * smoothstep( 0.1, 0.16, lean ) + 0.4 * smoothstep( 0.52, 0.6, lean );`);$t.fog_fragment=$t.fog_fragment.replace("gl_FragColor.rgb = mix",`fogFactor = min( fogFactor, ${lr.haze.toFixed(2)} );
	gl_FragColor.rgb = mix`);const Vt=64,Zt={cloth:0,hide:1,fur:2,bone:3,metal:4,bark:5,brick:6,rock:7,leaves:8,grass:9,sand:10,dirt:11,scales:12},Ju=13;function _2(s){let t=s;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}const yi=(s,t)=>(t%Vt+Vt)%Vt*Vt+(s%Vt+Vt)%Vt;function bn(s,t){const e=Array.from({length:t*t},s),n=(i,a)=>e[a%t*t+i%t];return(i,a)=>{const r=(i%Vt+Vt)%Vt/Vt*t,o=(a%Vt+Vt)%Vt/Vt*t,l=Math.floor(r),c=Math.floor(o),h=r-l,u=o-c;return(n(l,c)*(1-h)+n(l+1,c)*h)*(1-u)+(n(l,c+1)*(1-h)+n(l+1,c+1)*h)*u}}function nr(s,t,e,n){let i=t()*Vt,a=t()*Vt,r=t()*6.28;for(let o=0;o<e;o++){s[yi(Math.floor(i),Math.floor(a))]=n;const l=yi(Math.floor(i),Math.floor(a)+1);s[l]>n+.1&&(s[l]=Math.max(s[l],1.14)),r+=(t()-.5)*1.3,i+=Math.cos(r),a+=Math.sin(r)}}const y2=[(s,t)=>{const e=bn(t,5);Jn(s,(n,i)=>.86+e(n*2,i)*.28+((n+i)%2?.05:-.05)+(i%8===0?-.1:0))},(s,t)=>{const e=bn(t,6),n=bn(t,21);Jn(s,(i,a)=>.66+e(i,a)*.42+n(i,a)*.26);for(let i=0;i<80;i++)s[yi(Math.floor(t()*Vt),Math.floor(t()*Vt))]=.58;for(let i=0;i<7;i++)nr(s,t,16,.62)},(s,t)=>{const e=bn(t,5);Jn(s,(n,i)=>.8+e(n,i)*.26);for(let n=0;n<420;n++){const i=Math.floor(t()*Vt),a=Math.floor(t()*Vt),r=t()<.5?.66:1.24,o=3+Math.floor(t()*4);for(let l=0;l<o;l++)s[yi(i+(l>o/2?1:0),a-l)]=r}},(s,t)=>{const e=bn(t,6);Jn(s,(n,i)=>.86+e(n,i)*.24);for(let n=0;n<7;n++)nr(s,t,14,.52);for(let n=0;n<26;n++)s[yi(Math.floor(t()*Vt),Math.floor(t()*Vt))]=.62},(s,t)=>{const e=bn(t,7);Jn(s,(n,i)=>{const a=n%16,r=i%16;return a===0||r===0?.55:a===1||r===15?1.28:(a===3||a===13)&&(r===3||r===13)?1.42:.86+e(n,i)*.24});for(let n=0;n<22;n++){const i=Math.floor(t()*Vt),a=Math.floor(t()*Vt);for(let r=0;r<4;r++)s[yi(i+r,a-r)]=1.24}},(s,t)=>{const e=bn(t,4),n=bn(t,16);Jn(s,(i,a)=>{const r=Math.floor(i+e(i,a)*7)%7;return(r===0?.55:r===1?.8:r===4?1.24:1)+(n(i*2,a*.5)-.5)*.2});for(let i=0;i<5;i++)Dl(s,t()*Vt,t()*Vt,2.4,.5)},(s,t)=>{const e=bn(t,9),n=Array.from({length:16},()=>.84+t()*.3);Jn(s,(i,a)=>{const r=Math.floor(a/16),o=(i+r%2*16)%32,l=a%16;return o<2||l<2?.52:n[(r*4+Math.floor((i+r%2*16)%Vt/32))%16]+(l===15?.2:l===2?-.14:0)+(e(i,a)-.5)*.24});for(let i=0;i<5;i++)nr(s,t,12,.58)},(s,t)=>{const e=bn(t,5),n=bn(t,13);Jn(s,(i,a)=>.68+Math.floor((e(i,a)*.65+n(i,a)*.35)*5)*.16);for(let i=0;i<9;i++)nr(s,t,22,.54)},(s,t)=>{Jn(s,()=>.7);for(let e=0;e<340;e++){const n=Math.floor(t()*Vt),i=Math.floor(t()*Vt),a=.82+t()*.5;for(let r=0;r<4;r++)s[yi(n+r,i-r)]=a,s[yi(n-r,i-r)]=a*.92}},(s,t)=>{const e=bn(t,6);Jn(s,(n,i)=>.84+e(n,i)*.24);for(let n=0;n<230;n++){const i=Math.floor(t()*Vt),a=Math.floor(t()*Vt),r=t()<.45?.72:1.22,o=t()<.5?1:-1;for(let l=0;l<3;l++)s[yi(i+(l===2?o:0),a+l)]=r}},(s,t)=>{const e=bn(t,4);Jn(s,(n,i)=>{const a=Math.floor(i+e(n,i)*14)%8;return a===0?.82:a===1?.92:a===4?1.12:1.02});for(let n=0;n<90;n++)s[yi(Math.floor(t()*Vt),Math.floor(t()*Vt))]=t()<.5?.76:1.2},(s,t)=>{const e=bn(t,7),n=bn(t,17);Jn(s,(i,a)=>.76+e(i,a)*.26+n(i,a)*.2);for(let i=0;i<26;i++){const a=t()*Vt,r=t()*Vt;Dl(s,a,r+1,1.6,.6),Dl(s,a,r,1.3,1.26)}for(let i=0;i<6;i++)nr(s,t,20,.6)},(s,t)=>{const e=bn(t,6);Jn(s,(n,i)=>{const a=Math.floor(i/8),r=(n+a%2*4)%8-3.5,o=i%8;return(Math.abs(r)+(o<4?4-o:0)*.9>4?.56:o>5?1.24:.96)+(e(n,i)-.5)*.24})}];function Jn(s,t){for(let e=0;e<Vt;e++)for(let n=0;n<Vt;n++)s[e*Vt+n]=t(n,e)}function Dl(s,t,e,n,i){for(let a=-3;a<=3;a++)for(let r=-3;r<=3;r++)r*r+a*a<=n*n&&(s[yi(Math.floor(t)+r,Math.floor(e)+a)]=i)}let Nl=null;function b2(){if(Nl)return Nl;const s=new Uint8Array(Vt*Vt*Ju*4);y2.forEach((e,n)=>{const i=new Float32Array(Vt*Vt);e(i,_2(n*7919+17));let a=0;for(const o of i)a+=o;const r=a/i.length;for(let o=0;o<i.length;o++){const l=Math.round(i[o]/r*9)/9,c=(n*Vt*Vt+o)*4,h=(l-1)*.12;s[c]=Math.min(255,Math.max(0,(l+h)*127.5)),s[c+1]=Math.min(255,Math.max(0,l*127.5)),s[c+2]=Math.min(255,Math.max(0,(l-h)*127.5)),s[c+3]=255}});const t=new _h(s,Vt,Vt,Ju);return t.wrapS=t.wrapT=Po,t.magFilter=Fn,t.minFilter=ss,t.generateMipmaps=!0,t.needsUpdate=!0,Nl=t,t}function Oi(s,t){const e=t.texel??lr.texel,n=t.space??"model",i=s.onBeforeCompile;s.onBeforeCompile=(r,o)=>{i.call(s,r,o),r.uniforms.uSkins={value:b2()};const l=n==="world"?"(modelMatrix * vec4(position, 1.0)).xyz":n==="sized"?"position * vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz))":"position";r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSkinAt;
varying float vSkin;
${t.skin==="model"?"attribute float skin;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSkinAt = ${l};
vSkin = ${t.skin==="model"?"skin":`${t.skin}.0`};`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;
varying vec3 vSkinAt;
varying float vSkin;
uniform sampler2DArray uSkins;`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec3 px = dFdx(vSkinAt);
          vec3 py = dFdy(vSkinAt);
          vec3 face = abs(cross(px, py));
          float layer = floor(vSkin + 0.5);
          vec2 uv; vec2 gx; vec2 gy;
          if (face.y > face.x && face.y > face.z) {
            uv = vSkinAt.xz; gx = px.xz; gy = py.xz;
            ${t.top!==void 0?`layer = ${t.top}.0;`:""}
          } else if (face.x > face.z) { uv = vSkinAt.zy; gx = px.zy; gy = py.zy; }
          else { uv = vSkinAt.xy; gx = px.xy; gy = py.xy; }
          const float k = ${(1/(e*Vt)).toFixed(7)};
          vec3 grain = textureGrad(uSkins, vec3(uv * k, layer), gx * k, gy * k).rgb * 2.0;
          // Broad brush strokes: they break up the edge of the light and give flat areas a painted look.
          float stroke = textureGrad(uSkins, vec3(uv * k * 0.21 + 0.37, layer), gx * k * 0.21, gy * k * 0.21).g * 2.0;
          brush = (stroke - 1.0) * 0.5;
          grain = mix(vec3(1.0), grain, ${n==="world"?"0.45":"0.75"}) * mix(0.86, 1.05, smoothstep(0.93, 1.0, stroke));
          // Glowing parts stay clean.
          float glows = step(1.02, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)));
          diffuseColor.rgb = mix(min(diffuseColor.rgb * grain * ${(t.gain??1).toFixed(2)}, vec3(0.62)), diffuseColor.rgb, glows);
        }`),t.rim&&(r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`{
          float edge = 1.0 - max(0.0, dot(normalize(normal), normalize(vViewPosition)));
          // Pale parts (claws, teeth) are bright enough already.
          outgoingLight += (diffuseColor.rgb * 1.2 + 0.05) * max(0.0, 1.0 - 2.0 * dot(diffuseColor.rgb, vec3(0.333))) * smoothstep(0.5, 0.85, edge) * ${t.rim.toFixed(2)};
        }
        #include <opaque_fragment>`))};const a=JSON.stringify([t.skin,e,n,t.top??null,t.gain??1,t.rim??0,i.toString()]);return s.customProgramCacheKey=()=>a,s}class S2 extends An{constructor(){super({side:Se,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new ut},uAge:{value:0},uSize:{value:100},uSeed:{value:0},uFill:{value:.7}},vertexShader:"varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        varying vec3 vAt;
        uniform vec3 uColor; uniform float uAge; uniform float uSize; uniform float uSeed; uniform float uFill;
        float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719)) + uSeed) * 43758.5453); }
        float soft(vec3 p) {
          vec3 i = floor(p); vec3 f = fract(p);
          return mix(
            mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
            mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
        }
        void main() {
          vec3 at = vAt * uSize / 34.0 + vec3(0.0, -uAge * 1.6, 0.0);
          float n = soft(at) * 0.6 + soft(at * 2.3) * 0.28 + soft(at * 4.9) * 0.12;
          // How much is left: some gaps from the start, so you can see what's behind it.
          float heat = n - (1.0 - uFill) - uAge * 0.62;
          if (heat < 0.0) discard;
          // Cartoon fire: flat bands, dark at the edge and pale in the middle.
          vec3 c = uColor * vec3(0.75, 0.22, 0.2);
          c = mix(c, uColor, smoothstep(0.045, 0.06, heat));
          c = mix(c, mix(uColor, vec3(1.5, 1.25, 0.6), 0.6), smoothstep(0.14, 0.155, heat));
          c = mix(c, vec3(1.6, 1.5, 1.15), smoothstep(0.26, 0.28, heat));
          gl_FragColor = vec4(c, smoothstep(0.0, 0.012, heat) * 0.94);
        }`})}}class w2 extends sa{constructor(){super();_(this,"quad");_(this,"mat",new An({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse;
      varying vec2 vUv;
      void main() {
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        float l = dot(c, vec3(0.3, 0.59, 0.11));
        c = mix(vec3(l), c, ${lr.saturation.toFixed(2)});
        c = (c - 0.5) * ${lr.contrast.toFixed(2)} + 0.5;
        vec2 e = vUv - 0.5;
        c *= 1.0 - dot(e, e) * ${lr.vignette.toFixed(2)};
        gl_FragColor = vec4(c, 1.0);
      }`,depthTest:!1,depthWrite:!1}));this.quad=new Ko(this.mat)}render(e,n,i){this.mat.uniforms.tDiffuse.value=i.texture,e.setRenderTarget(this.renderToScreen?null:n),this.quad.render(e)}}function E2(s){const t=i=>new ut(i),e=new An({side:Cn,depthWrite:!1,depthTest:!1,uniforms:{uLow:{value:t(s.sky)},uTop:{value:t(s.top)},uCloud:{value:t(s.cloud)},uOrb:{value:t(s.orb)},uClouds:{value:s.clouds},uStars:{value:s.stars},uOrbSize:{value:s.orbSize},uTime:{value:0}},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uLow; uniform vec3 uTop; uniform vec3 uCloud; uniform vec3 uOrb;
      uniform float uClouds; uniform float uStars; uniform float uOrbSize; uniform float uTime;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float soft(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 c = mix(uLow, uTop, pow(h, 0.62));
        if (uStars > 0.0) {
          vec2 s = vec2(atan(d.x, d.z) * 90.0, d.y * 150.0);
          float n = hash(floor(s));
          if (n > 1.0 - uStars && h > 0.06) c += vec3(0.9) * (0.4 + 0.6 * hash(floor(s) + 7.0)) * smoothstep(0.3, 0.08, length(fract(s) - 0.5));
        }
        if (uOrbSize > 0.0) {
          vec3 o = normalize(vec3(-0.45, 0.42, -0.6));
          vec3 side = normalize(cross(o, vec3(0, 1, 0)));
          vec2 q = vec2(dot(d, side), dot(d, cross(side, o))) / uOrbSize;
          float r = length(q);
          if (dot(d, o) > 0.0) {
            c = mix(c, uOrb, 0.3 * exp(-max(0.0, r - 1.0) * 1.6));
            c = mix(c, uOrb * (0.86 + 0.14 * smoothstep(0.35, 0.6, soft(q * 3.0 + 5.0))), smoothstep(1.02, 0.98, r));
          }
        }
        if (h > 0.03 && uClouds > 0.0) {
          vec2 p = d.xz / (d.y + 0.16) + vec2(uTime * 0.004, 0.0);
          float n = soft(p * 1.7) * 0.56 + soft(p * 4.1 + 9.0) * 0.28 + soft(p * 9.3 + 3.0) * 0.16;
          float cover = smoothstep(0.03, 0.16, h);
          c = mix(c, uCloud, smoothstep(0.0, 0.16, n * cover - 0.98 + uClouds) * 0.95);
        }
        // Never bright enough to glow.
        gl_FragColor = vec4(min(c, vec3(0.8)), 1.0);
      }`}),n=new Pe(new Wa(3e3,24,16),e);return n.renderOrder=-10,n.frustumCulled=!1,n.onBeforeRender=(i,a,r)=>{n.position.setFromMatrixPosition(r.matrixWorld),n.updateMatrixWorld(),n.modelViewMatrix.multiplyMatrices(r.matrixWorldInverse,n.matrixWorld),e.uniforms.uTime.value=performance.now()/1e3},n}const Pd=q.thirdPerson.retro.modelTexel,Hs={h:0,s:0,l:0};function T2(s){return s.getHSL(Hs,Wn),Hs.l>.62&&Hs.s<.75&&Hs.h>.05&&Hs.h<.2?Zt.bone:Hs.s<.2&&Hs.l>.22?Zt.metal:Zt.hide}function Yn(s,t,e){for(const n of Array.isArray(s)?s:[s]){const i=n.attributes.skin;for(let a=0;a<i.count;a++)(e===void 0||i.getX(a)===e)&&i.setX(a,t)}return s}function O(s,t,e,n,i,a=0,r=0,o=0){const l=s.index?s.toNonIndexed():s;l.rotateX(a),l.rotateY(r),l.rotateZ(o),l.translate(e,n,i);const c=new ut(t),h=l.attributes.position.count,u=new Float32Array(h*3);l.computeBoundingBox();const{min:f,max:d}=l.boundingBox,p=Math.max(d.y-f.y,.001);for(let x=0;x<h;x++){const m=1+((l.attributes.position.getY(x)-f.y)/p-.55)*.42;u[x*3]=Math.min(1,c.r*m),u[x*3+1]=Math.min(1,c.g*m),u[x*3+2]=Math.min(1,c.b*m)}return l.attributes.normal||l.computeVertexNormals(),l.setAttribute("skin",new Pn(new Float32Array(h).fill(T2(c)),1)),l.setAttribute("color",new Pn(u,3)),l.setAttribute("limb",new Pn(new Float32Array(h*4),4)),l.deleteAttribute("uv"),l}const ct=(s,t,e)=>new Ps(s,t,e);function Ah(s){const t=s[0].length,e=[],n=h=>h.reduce((u,f)=>u.add(f),new H).divideScalar(t);for(const h of s)for(const u of h)e.push(u.x,u.y,u.z);const i=s.length*t;e.push(...n(s[0]).toArray(),...n(s[s.length-1]).toArray());const a=[];for(let h=0;h<s.length-1;h++)for(let u=0;u<t;u++){const f=h*t+u,d=h*t+(u+1)%t;a.push(f,d,f+t,d,d+t,f+t)}const r=(s.length-1)*t;for(let h=0;h<t;h++){const u=(h+1)%t;a.push(i,u,h,i+1,r+h,r+u)}let o=0;const l=h=>new H(e[h*3],e[h*3+1],e[h*3+2]);for(let h=0;h<a.length;h+=3)o+=l(a[h]).dot(l(a[h+1]).cross(l(a[h+2])));if(o<0)for(let h=0;h<a.length;h+=3)[a[h],a[h+1]]=[a[h+1],a[h]];const c=new Be;return c.setAttribute("position",new te(e,3)),c.setAttribute("uv",new te(new Float32Array(e.length/3*2),2)),c.setIndex(a),c.computeVertexNormals(),c}function br(s,t,e,n=2.3,i=0){const a=Math.max(s,t,e),r=a<5?6:a<13?7:a<24?10:a<30?11:16,o=a<5?3:a<13?5:a<24?6:a<30?7:10,l=[];for(let c=0;c<o;c++){const h=(c+.35)/(o-.3)*Math.PI;l.push(Array.from({length:r},(u,f)=>{const d=f/r*Math.PI*2,p=Math.sin(h)*Math.cos(d),x=Math.cos(h),m=Math.sin(h)*Math.sin(d);let g=(Math.abs(p)**n+Math.abs(x)**n+Math.abs(m)**n)**(-1/n);return i&&(g*=1+i*Math.sin(f*2.7+c*4.1+s)*Math.cos(c*1.9+f*1.3+t)),new H(p*g*s*.5,x*g*t*.5,m*g*e*.5)}))}return Ah(l)}function ea(s,t){const e=Math.max(...s.map(l=>l[3])),n=t??(e<1?4:e<2.6?5:e<5?7:e<8?9:12),i=new hm(s.map(([l,c,h])=>new H(l,c,h))),a=(s.length-1)*(e<1?1:e<8?2:3),r=new H,o=[];for(let l=0;l<=a;l++){const c=l/a,h=i.getPoint(c),u=i.getTangent(c);l===0&&r.set(1,0,0).addScaledVector(u,-u.x),r.lengthSq()<.01&&r.set(0,0,1),r.addScaledVector(u,-r.dot(u)).normalize();const f=u.clone().cross(r),d=c*(s.length-1),p=Math.min(s.length-2,Math.floor(d)),x=s[p][3]+(s[p+1][3]-s[p][3])*(d-p),m=(g,M)=>Array.from({length:n},(y,b)=>g.clone().addScaledVector(r,Math.cos(b/n*Math.PI*2)*M).addScaledVector(f,Math.sin(b/n*Math.PI*2)*M));l===0&&o.push(m(h.clone().addScaledVector(u,-x*.6),x*.6)),o.push(m(h,x)),l===a&&o.push(m(h.clone().addScaledVector(u,x*.6),x*.6))}return Ah(o)}function Ts(s,t=2.2){const e=Math.max(...s.map(r=>r[1])),n=e<9?10:e<20?12:18,i=(s.length-1)*2,a=(r,o)=>{const l=r*(s.length-1),c=Math.min(s.length-2,Math.floor(l)),h=l-c,u=m=>s[Math.max(0,Math.min(s.length-1,m))][o]??0,[f,d,p,x]=[u(c-1),u(c),u(c+1),u(c+2)];return d+.5*h*(p-f+h*(2*f-5*d+4*p-x+h*(3*(d-p)+x-f)))};return Ah(Array.from({length:i+1},(r,o)=>{const l=o/i,[c,h,u,f]=[a(l,0),Math.max(.05,a(l,1)),Math.max(.05,a(l,2)),a(l,3)];return Array.from({length:n},(d,p)=>{const x=(p+.5)/n*Math.PI*2,[m,g]=[Math.cos(x),Math.sin(x)],M=(Math.abs(m)**t+Math.abs(g)**t)**(-1/t);return new H(m*M*h,c,g*M*u+f)})}))}function Ct(s,t){const e=s.attributes.color;for(let n=0;n<e.count;n++)e.setXYZ(n,e.getX(n)*t,e.getY(n)*t,e.getZ(n)*t);return s}function He(s,t,e,n,i){for(const a of s){const r=a.attributes.limb;for(let o=0;o<r.count;o++)r.setXYZW(o,t,e,n,i)}return s}function se(s){return m2(s)}function A2(){const s=new Nn({vertexColors:!0});return s.onBeforeCompile=t=>{Ld(t),Th(t,95,260,.93,.12)},Oi(s,{skin:"model",texel:Pd,gain:1.9,rim:1.1})}function C2(s){const t=new Jt({color:s,side:Cn,fog:!1});return t.onBeforeCompile=e=>{Ld(e,`float size = length(instanceMatrix[0].xyz);
          float far = length((modelViewMatrix * instanceMatrix * vec4(position, 1.0)).xyz);
          transformed += normalize(normal) * clamp(far * 0.0024, 1.0, 6.0) / max(size, 0.01);`),Th(e,190,420,.93)},t}function Ld(s,t=""){s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 limb;
attribute float gait;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          ${t}
          float swing = sin(gait + limb.w) * limb.z;
          vec2 arm = transformed.yz - limb.xy;
          transformed.yz = limb.xy + vec2(arm.x * cos(swing) - arm.y * sin(swing), arm.x * sin(swing) + arm.y * cos(swing));
        }`)}function fs(s=!1,t=s?q.thirdPerson.retro.texel:Pd,e={}){return Oi(new Nn({vertexColors:!0}),{skin:"model",texel:t,space:s?"sized":"model",...e})}const Ul=(s,t,e=8)=>new Je(s,t,e),Mi=(s,t,e,n=10)=>new jt(s,t,e,n),ui=s=>[...s(-1),...s(1)],ve=(s,t,e,n,i,a,r,o=0,l=0,c=0,h=2.3)=>O(br(t,e,n,h),s,i,a,r,o,l,c),ae=(s,...t)=>O(ea(t),s,0,0,0),kn=(s,...t)=>O(Ts(t),s,0,0,0),zi=(s,t,e,n,i,a=0)=>O(new $n(1,i/e,6,16).rotateX(Math.PI/2).scale(e,e,n),s,0,t,a),R2={ranger:{skin:"#f0c08a",tunic:"#3f6fb8",shade:"#2f5590",trim:"#e2b64a",pants:"#6b4a2b",boots:"#3a2616",gloves:"#5a3a1e",cape:"#c8402f",bulk:1,extras:()=>[kn("#3e7a34",[38.5,9,7.4,-1.4],[42,7.6,6.8,-2.4],[47,7.8,7.2,-2.4],[52,7.6,7.8,-1.5],[56,5.8,6.6,-1.8],[58.6,2.6,3.6,-4.4],[59,.5,.6,-9]),ae("#8a4a20",[-4.6,51,5.6,1],[0,49,6.6,.1]),ae("#f4efe2",[7,51,1,.5],[9,56,-1,1.1],[10,62,-5,.1]),O(Mi(3.6,2.8,19),"#6b4a2b",5,33,-9.5,0,0,-.35),...[-1.4,.4,2].map(s=>O(Mi(.45,.45,9,5),"#f4efe2",8.4+s,44,-9.5,0,0,-.35)),ae("#6b4a2b",[-8,38,4,1],[0,30,7.4,1],[7,23,5.4,1])],left:()=>[ae("#8a5a2b",[0,-24,-3.4,.5],[0,-20,-.6,.8],[0,-11,3,1.1],[0,0,1.4,1.3],[0,11,3,1.1],[0,20,-.6,.8],[0,24,-3.4,.5]),O(Mi(.25,.25,47,4),"#f4efe2",0,0,-3.4)]},knight:{skin:"#d9dde2",tunic:"#aab4c2",shade:"#8490a2",trim:"#e2b64a",pants:"#6d7888",boots:"#4c5563",gloves:"#8490a2",cape:"#2f4fa8",bulk:1.14,extras:()=>[kn("#b8c2d0",[39,6.4,6.6],[43,7.6,8,.4],[49,7.9,8.4,.3],[54,6.7,7.2],[57.4,3.2,3.6],[58.4,.4,.4]),ve("#0e1118",12.4,2.6,4,0,48.6,7),ae("#e2b64a",[0,39.4,6.6,.8],[0,47,8.8,1],[0,54,7.4,1],[0,58.6,0,.9]),Ct(ve("#8fd3ff",2.4,1.3,1,-3.4,48.6,8.6),1.8),Ct(ve("#8fd3ff",2.4,1.3,1,3.4,48.6,8.6),1.8),ae("#c8402f",[0,58,1,1.4],[0,64,-2,2.8],[0,62,-10,3.4],[0,53,-14,2.4],[0,45,-13,.3]),kn("#2f4fa8",[22.6,6.4,7.6],[28,5.8,7.4],[36,6.6,7.6]),ve("#e2b64a",2,9,1.4,0,31,7.6),ve("#e2b64a",7,2,1.4,0,32.6,7.6),...ui(s=>[ve("#8490a2",13,10,13,s*13,39,0,0,0,-s*.3),O(new $n(5.8,.9,6,14),"#e2b64a",s*14.2,36.6,0,Math.PI/2,0,-s*.35)])],right:()=>[O(Mi(1.1,1.1,9,8),"#5a3a1e",0,0,0,Math.PI/2),ve("#e2b64a",3,3,3,0,0,-5),ae("#e2b64a",[-5.4,0,6.4,.9],[0,0,4.6,1.4],[5.4,0,6.4,.9]),O(Mi(.6,2.2,32,4).scale(1,1,.34),"#dfe8f2",0,0,21,Math.PI/2)],left:()=>[O(Ts([[-14,.6,1],[-8,6,1.6],[0,8.8,2],[8,9,1.8],[11,7,1.4]]),"#2f4fa8",-4.4,1,2,0,-Math.PI/2,0),ae("#e2b64a",[-5.6,-11,2,.6],[-6.8,1,2,1],[-5.8,11,2,.8]),ae("#e2b64a",[-5.4,3.5,-6,.7],[-6.8,3.5,2,1],[-5.4,3.5,10,.7]),ve("#e2b64a",4,5,5,-6.8,3.5,2)]},pyromancer:{skin:"#e8b48c",tunic:"#5a1e2e",shade:"#3f1420",trim:"#ff9a2e",pants:"#3f1420",boots:"#241014",gloves:"#241014",cape:"#7d1f1a",bulk:.9,extras:()=>[kn("#5a1e2e",[3.6,14,13],[9,11.6,11],[16,9.4,8.6],[23,7.4,6.2]),zi("#ff9a2e",4.4,14,13,1),ve("#3a1420",35,3,34,0,53,0,-.08),ae("#3a1420",[0,53,-.4,8.4],[0,60,-1.4,6],[2,67,-4,3.6],[6,70,-9,1.8],[11,67,-12,.2]),zi("#ff9a2e",55.4,8.2,8.2,1.1,-.6),kn("#c2401c",[36,6.6,3,-5],[43,7.4,5.6,-2.8],[50,7.2,6.6,-1.4]),...ui(s=>[ae("#c2401c",[s*6.2,50,2.6,2],[s*7.2,43,3.6,2.3],[s*7,36,6,1.7],[s*5.6,30,7,.2])]),Ct(ve("#ff7a1a",4,4.6,3,0,37,6.6),2)],right:()=>[ae("#4a3020",[0,-20,2,1.1],[.8,-6,2,1.3],[-.6,10,2,1.3],[0,26,2,1.7]),...[0,1,2].map(s=>{const[t,e]=[Math.cos(s*2.1),Math.sin(s*2.1)];return ae("#2a1a10",[t,26,2+e,1.2],[t*5,31,2+e*5,1],[t*3.4,38,2+e*3.4,.1])}),Ct(ve("#ff6a14",8,8,8,0,32,2),2.4),Ct(ae("#ffc23a",[0,33,2,2.6],[.6,38,2,2],[-.4,44,2,.1]),2.2)]},stormcaller:{skin:"#eac7a4",tunic:"#33347e",shade:"#24255c",trim:"#ffe14d",pants:"#24255c",boots:"#17183a",gloves:"#4a4ca8",cape:"#4a4ca8",bulk:.94,extras:()=>[kn("#33347e",[3.6,13.6,12.6],[9,11.4,10.6],[16,9.4,8.6],[23,7.8,6.4]),zi("#ffe14d",4.4,13.6,12.6,.9),kn("#e9edf5",[35,7,3,-6],[42,7.8,5.6,-3.4],[49,7.6,7.2,-1.6],[54,6.6,7,-.6],[57,3.4,4,-.8],[57.8,.4,.4,-.8]),ae("#dfe4ee",[0,42,4,5],[0,36,7.4,4.8],[0,28,8.4,3],[1,20,8,.2]),...ui(s=>[ae("#ffffff",[s*.4,43.8,7.6,1],[s*4,42.6,7,1.2],[s*6.4,38.6,7,.1]),ae("#ffffff",[s*1.4,49.4,7.2,.8],[s*4.4,50.4,6.2,1],[s*7.4,52.6,4.6,.1]),ae("#4a4ca8",[s*9,38,-1,4],[s*14,40,-1,3],[s*19,45,-2,.2])]),zi("#ffe14d",51.8,7.6,7.8,.9,-.6),Ct(ve("#8fe8ff",3,3.6,2,0,52.4,7),2.6)],right:()=>[O(Mi(1.1,1.3,48,8),"#8a94a8",0,5,2),...ui(s=>[ae("#ffe14d",[0,26,2,1.3],[s*6,30,2,1.3],[s*6.4,37,2,1],[s*2.6,43,2,.1])]),Ct(O(new us(4.4,0),"#7ae4ff",0,35,2),2.6)]},barbarian:{skin:"#d79a68",tunic:"#8a5a34",shade:"#d79a68",trim:"#c9a35a",pants:"#4a3524",boots:"#8b7a62",gloves:"#5a3a1e",cape:"#4b3a2c",bulk:1.28,extras:()=>[kn("#7e8794",[50.6,7.6,7.8],[54,7.2,7.4],[57.6,4.6,4.8],[59.4,.5,.5]),zi("#c9a35a",50.8,7.7,7.9,1.2),...ui(s=>[ae("#efe3c4",[s*6.6,53.4,0,2.8],[s*13,54,0,2.6],[s*17.6,59,.6,1.9],[s*17,67,2,.2]),ve("#6a5340",16,11,15,s*14.4,39.6,-1,0,0,-s*.3),ae("#c2571c",[s*6.6,47,3,1.4],[s*6,42,5,2.4],[s*3,38,7,2]),ae("#c2571c",[s*2.6,34,8,1.4],[s*2.8,28,8.4,1.3],[s*2.4,23,8,.4]),ae("#c2571c",[0,43.8,7.4,1],[s*4,42.4,7,1.2],[s*6,39,7.4,.2]),ve("#b3261e",1.6,5,1,s*4.6,44.6,6,0,s*.5,0)]),ae("#c2571c",[0,40.6,5,4.6],[0,35,7.4,3.8],[0,29,8,.6]),ae("#5a3a1e",[-10,38,5,1.2],[0,30,8,1.4],[9,23,6,1.2])],right:()=>[O(Mi(1.5,1.5,34,8),"#6b4a2b",0,0,12,Math.PI/2),ve("#6f7782",12,19,12,0,0,31,0,0,0,5),ve("#c9a35a",13.4,4,13.4,0,0,31,0,0,0,5),O(Ul(3.6,8),"#4c5563",0,12.4,31)]},samurai:{skin:"#e6b88e",tunic:"#a02a2e",shade:"#2a2c38",trim:"#e2b64a",pants:"#2f3242",boots:"#1c1d26",gloves:"#2a2c38",cape:"#23252f",bulk:1.02,extras:()=>[kn("#23252f",[49.6,8,8.4],[53,7.9,8.2],[57,5.6,5.8],[59.4,1.4,1.4],[60,.4,.4]),...[0,1,2].map(s=>kn(s%2?"#a02a2e":"#23252f",[42.6+s*2.6,11.4-s*1.3,8.6-s*.7,-3.6+s*.5],[45.6+s*2.6,8.6-s*.5,7-s*.2,-2.6+s*.4])),ve("#23252f",15,1.6,6,0,50.6,8,.25),...ui(s=>[ae("#f0c24a",[0,53.4,8.4,1.3],[s*5,55,8.6,1.4],[s*9,60,7.6,1.1],[s*10,67,6,.1])]),kn("#701c20",[39.6,3.4,4,2.6],[42.4,5.6,5.4,2.4],[45.4,5.9,5.6,2.2]),...ui(s=>[O(Ul(.7,2.6),"#f4efe2",s*1.8,43.4,8)]),...[25,29,33].map((s,t)=>zi("#e2b64a",s,7.6+t*1,6+t*.35,.6,.3)),...ui(s=>[0,1,2].map(t=>ve(t%2?"#23252f":"#a02a2e",4,5.4,13,s*(13.4+t*1.5),39-t*3.8,0,0,0,s*.35,5))),...[-2,-1,0,1,2].map(s=>ve(s%2?"#23252f":"#a02a2e",5.4,9,2,Math.sin(s*.62)*9,16.4,Math.cos(s*.62)*7.4,-.2,s*.62,0,5)),ae("#15161d",[-9,23,9,1.3],[-10,20,-4,1.5],[-10.6,19,-18,1.4],[-10.6,20.4,-26,1]),ve("#e2b64a",3,3,1.6,-9,23,9.4)],right:()=>[O(Mi(1.1,1.1,11,8),"#23252f",0,0,-1,Math.PI/2),O(Mi(3,3,.9,10),"#e2b64a",0,0,5,Math.PI/2),O(ea([[0,0,5.4,1.5],[0,.5,18,1.5],[0,2,31,1.4],[0,5,42,.1]]).scale(.42,1,1),"#eef4fa",0,0,0)]},cowboy:{skin:"#dca274",tunic:"#c9b48a",shade:"#c9b48a",trim:"#d9a441",pants:"#46587a",boots:"#6b3f22",gloves:"#7a4a28",cape:"#7d5433",bulk:1,extras:()=>[O(Ts([[-.9,14.6,13],[.2,15.4,13.6],[1,14,12.4]]),"#6b4426",0,53,-.4,-.06),...ui(s=>[ae("#6b4426",[s*12.6,53.4,8,1.3],[s*15.4,56,0,1.7],[s*12.6,53.8,-9,1.3])]),kn("#7a5030",[53,7.9,8.3,-.4],[58,7,7.6,-.4],[62,5.8,6.8,-.6],[63.6,3,5,-.8],[63.2,.6,2.6,-.8]),zi("#2a1a10",54.8,7.8,8.2,1,-.4),kn("#4a2c18",[43.6,6.6,3.4,-4],[48,7.2,5.8,-2],[52.6,7,7,-.8]),...ui(s=>[ae("#4a2c18",[s*.3,44.3,7.9,1.2],[s*3.4,43.4,7.2,1.3],[s*5.6,40.4,6.4,.2])]),kn("#b8322a",[36.4,6.2,5.8,.6],[38.6,6,5.9,.5],[40.6,4.8,5,.3]),O(Ul(4.6,9,4).scale(1,1,.4),"#b8322a",0,34.4,7.2,Math.PI+.12),...ui(s=>[ae("#5a3a22",[s*7.6,38,3.4,2.4],[s*6.6,31,5.6,2.6],[s*6,24,5,2.4])]),Ct(O(new us(1.9,0).scale(1,1,.4),"#ffd24a",6,33.4,8.4),1.2),zi("#5a3418",19.4,8.8,7.2,1.5),...[-3,-2,-1,1,2,3].map(s=>ve("#e2b64a",1.1,2.4,1.1,Math.sin(s*.34)*9.2,19.6,Math.cos(s*.34)*7.9)),ve("#4a2c16",3.4,11,6,10,14.6,1,.15)],right:()=>[O(ea([[0,-4.6,-2.4,1.6],[0,-1,-.6,1.7],[0,2.2,1.6,1.4]]),"#8a5630",0,0,0),O(Mi(2.7,2.7,6,8),"#aeb8c6",0,3,5,Math.PI/2),O(Mi(1.25,1.25,13,8),"#c9d2de",0,4,13,Math.PI/2),ve("#c9d2de",1,1.8,1.4,0,5.8,18.6),ve("#8d97a6",1.4,2.6,1.6,0,5.6,.8,-.5)]}};function Id(s){const t=R2[s],e=t.bulk,n=fs(!1,1.25,{gain:1.45,rim:.9}),i=p=>new Pe(p,n),a=new Ei;a.add(i(se([O(Ts([[18,7.6*e,5.8],[22,7.2*e,5.5],[26,7.4*e,5.6],[32,9.4*e,6.6,.3],[36.5,9.4*e,6.2],[39.6,5.4*e,4.6],[41,3.2,3.4]]),t.tunic,0,0,0),O(Ts([[14,8.8*e,6.8],[18,8.2*e,6.4],[21.5,7.5*e,5.8]]),t.shade,0,0,0),zi("#4a3018",22,7.4*e,5.8,1.5),ve(t.trim,4.2,4,2,0,22,6.8,0,0,0,4),zi(t.trim,39.6,5.4*e,4.9,1.2),kn(t.skin,[38.6,3.2,3.2,-.4],[40.4,3.4,3.8,.8],[42,4.9,5.4,1.1],[45.6,6.3,6.6,.7],[50,6.6,7,.2],[53.6,5.2,5.8,-.2],[55.6,1.4,1.6,-.3]),...ui(p=>[ve("#ffffff",3.3,3.2,1.8,p*2.8,47.2,6.5,0,p*.3,0),ve("#23180f",1.6,2.4,1,p*2.6,47,7.3),ae("#3a2616",[p*1,49,7.4,.7],[p*3.2,50.2,6.9,.8],[p*5.2,50,5.4,.3]),ve(t.skin,1.8,3.8,2.8,p*6.5,46.6,0)]),ae(t.skin,[0,48,7,.7],[0,45.4,7.8,1.2]),ae("#7a3a2a",[-1.8,42.9,6.4,.4],[0,42.7,7,.45],[1.8,42.9,6.4,.4]),...t.extras()])));const r=(p,x,m)=>{const g=new Ei;return g.position.set(p,x,0),g.add(i(se(m))),a.add(g),g},o=p=>r(p*5*e,20,[ae(t.pants,[0,0,0,4.3*e],[0,-6,.6,3.6*e],[0,-13,0,2.9*e]),ae(t.boots,[0,-9.6,0,3.7*e],[0,-13,0,3.4*e],[0,-17,0,3.3*e]),O(new $n(3.6*e,.8,6,12),t.trim,0,-9.4,0,Math.PI/2),ve(t.boots,7*e,5.4,12.6,0,-17.6,2.2)]),l=(p,x)=>r(p*11*e,37,[ae(t.shade,[-p*1.4,0,0,4*e],[p*.6,-4,-.2,3.5*e],[p*.8,-8,0,2.7*e]),ae(t.skin,[p*.8,-8,0,2.5*e],[p*.4,-11,1.4,2.4*e],[0,-13.6,3,1.9*e]),ae(t.gloves,[p*.4,-10.6,1.2,2.9*e],[0,-13.4,3,2.5*e]),ve(t.gloves,5*e,5.4,6,0,-15,4.4),ve(t.gloves,2,2.4,3.6,-p*2.4*e,-14.4,5.4),...x?x().map(m=>m.translate(0,-15,5)):[]]),c=o(-1),h=o(1),u=l(-1,t.left),f=l(1,t.right),d=new Ei;return d.position.set(0,39,-7),d.add(i(se([O(Ts([[-27,11.4*e,1.2,-3],[-18,10.4*e,1.2,-1.8],[-8,8.8*e,1.2,-.6],[0,6.6*e,1.4,1]]),t.cape,0,0,0),ae(t.trim,[-7*e,0,2,1.3],[0,.6,.2,1.5],[7*e,0,2,1.3])]))),a.add(d),{root:a,legL:c,legR:h,armL:u,armR:f,cape:d}}function P2(s){const t={},e=new Rd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(336,384,!1);const n=new ad;n.add(new md(15267071,6969914,1.8));const i=new xd(16773590,2.6);i.position.set(-.5,.9,1),n.add(i);const a=new fi(30,280/320,1,600);a.position.set(34,50,150),a.lookAt(0,38,0);for(const r of s){const o=Id(r);o.armR.rotation.x=-.35,o.armL.rotation.x=-.25,o.cape.rotation.x=.15,n.add(o.root),e.render(n,a),t[r]=e.domElement.toDataURL(),n.remove(o.root),kd(o)}return e.dispose(),e.forceContextLoss(),t}function kd(s){s.root.traverse(t=>{var n,i;const e=t;(n=e.geometry)==null||n.dispose(),(i=e.material)==null||i.dispose()})}const L2={read:s=>{try{return localStorage.getItem(s)}catch{return null}},write:(s,t)=>{try{localStorage.setItem(s,t)}catch{}},remove:s=>{try{localStorage.removeItem(s)}catch{}}},Fl="neon-horde-3d:",Qu=1;class I2{constructor(t=L2){this.backend=t}load(t){const e=this.backend.read(Fl+t);if(!e)return null;try{const n=JSON.parse(e);return n.v===Qu?n.data:null}catch{return null}}store(t,e){this.backend.write(Fl+t,JSON.stringify({v:Qu,data:e}))}clear(t){this.backend.remove(Fl+t)}}const ls=new I2,Ci=q.thirdPerson.heroes,Ol=(s,t=1)=>`${bp(s.stat,s.perLevel*t)} ${yp[s.stat].label}`;function k2(){var t;const s=(t=ls.load("profile"))==null?void 0:t.hero;return Ci.find(e=>e.id===s)??Ci[0]}function D2(s){Nd({hero:s.id})}const Dd=()=>{var s;return((s=ls.load("profile"))==null?void 0:s.name)??""};function Vc(s){Nd({name:s})}function Nd(s){ls.store("profile",{hero:Ci[0].id,name:"",...ls.load("profile"),...s})}const Ud={masterVolume:.5,muted:!1,mouseSensitivity:2.2,stickSensitivity:2.6,invertY:!1,fov:70,bloom:!0,maxPixelRatio:2,showFps:!1,damageFlash:!0,damageNumbers:!0},qn={...Ud,...ls.load("settings")},Fd=[];function To(s){Fd.push(s),s(qn)}function vr(s){Object.assign(qn,s),ls.store("settings",{...qn});for(const t of Fd)t(qn)}function ju(){vr({...Ud})}const tf=q.thirdPerson.map,Bn=tf.gridSize*tf.blockSize,Jo=Bn,ys=q.thirdPerson.landmarks,Pa=["magnet","skull","totem"],cr={magnet:{name:"Magnet Shrine",prompt:"Magnet Shrine · pull in all XP and gold",color:"#3ab8ff"},skull:{name:"Skull Shrine",prompt:"Skull Shrine · +1 mini-boss and +1 boss this stage",color:"#c04aff"},totem:{name:"Totem",prompt:`Totem · harder enemies, +${Math.round(ys.totemEffect.reward*100)}% XP and gold`,color:"#ff8a2a"}};class N2{constructor(t){_(this,"list",[]);_(this,"totems",0);this.sim=t}get challenge(){const t=ys.totemEffect,e=this.totems;return{hp:1+t.hp*e,damage:1+t.damage*e,spawns:1+t.spawns*e,reward:1+t.reward*e}}place(){const{sim:t}=this,{x:e,y:n}=t.player,i=[...t.loot.chests,...t.run.altar?[t.run.altar]:[]];this.list=[];for(const a of Pa)for(let r=0,o=0;r<ys.count[a]&&o<600;o++){const l=Math.random()*Bn,c=Math.random()*Bn,h=(f,d)=>Math.hypot(f.x-l,f.y-c)<d;if(t.world.beyond(l,c)>-200||h({x:e,y:n},ys.clearRadius)||this.list.some(f=>h(f,f.kind===a?ys.spacing:500))||i.some(f=>h(f,260))||t.shrines.list.some(f=>h(f,420)))continue;const u=t.world.heightAt(l,c);t.shrines.openAround(t,l,c,u)&&(this.list.push({kind:a,x:l,y:c,z:u,used:!1}),r++)}}ready(t){var e;return!t.used&&(t.kind!=="skull"||((e=this.sim.run.altar)==null?void 0:e.phase)==="idle")}locate(t){const e=t.player;t.nearMark=null;let n=ys.useRadius;for(const i of this.list){const a=e.x-i.x,r=e.y-i.y,o=Math.hypot(a,r);if(o>ys.useRadius||Math.abs(t.pz-i.z)>90)continue;o<n&&this.ready(i)&&(n=o,t.nearMark=i);const l=ys.solidRadius+e.radius;o>=l||(e.x=i.x+(o>.001?a/o*l:l),e.y=i.y+(o>.001?r/o*l:0))}}use(){var i,a,r,o,l,c;const{sim:t}=this,e=t.me.nearMark;if(!e||!t.me.targetable||!this.ready(e))return!1;e.used=!0;for(const h of t.units)h.nearMark===e&&(h.nearMark=null);const{color:n}=cr[e.kind];return e.kind==="magnet"?(t.loot.magnetAll(t),(a=(i=t.hooks).banner)==null||a.call(i,"MAGNET",1.6,n),t.hooks.sound("powerup")):e.kind==="skull"?(t.run.extraBosses++,(o=(r=t.hooks).banner)==null||o.call(r,`SKULL SHRINE · ${t.run.extraBosses} EXTRA BOSS${t.run.extraBosses>1?"ES":""}`,3,n),t.hooks.sound("bossWarning")):(this.totems++,(c=(l=t.hooks).banner)==null||c.call(l,`ENEMIES GROW STRONGER · +${Math.round((this.challenge.reward-1)*100)}% XP AND GOLD`,3,n),t.hooks.sound("horde")),!0}}const zo=q.thirdPerson,we=Object.fromEntries([...Object.keys(q.enemies).map(s=>[s,{...q.enemies[s],...zo.enemyStats[s]}]),...Object.entries(zo.extraEnemies).map(([s,t])=>[s,{color:"",shape:"",behavior:"chase",...t}])]),En=s=>we[s].rank!==void 0,Qo=(()=>{const s=new Set(zo.spawnTable.map(t=>t.kind));for(const t of[...s]){const e=we[t].splitInto;e&&s.add(e.kind);const n=we[t].summon;n&&s.add(n.kind)}s.add("boss");for(const t of Object.keys(zo.extraEnemies))s.add(t);return[...s]})(),Ea=q.thirdPerson,Gn=Ea.map,La=Ea.stages.map((s,t)=>({...s,index:t,final:t===Ea.stages.length-1,map:{flora:"pine",arena:0,hills:Gn.hills.count,bigHills:Gn.hills.big.count,mountains:Gn.hills.mountains.count,plateaus:Gn.plateaus.count,tiered:Gn.plateaus.tiered,pads:Gn.jumpPads.count,ruins:Gn.ruins,trees:Gn.trees.singles,groves:Gn.trees.groves,boulders:Gn.rocks.boulders,smallRocks:Gn.rocks.small,flowers:Gn.wildflowers,tufts:Gn.grassTufts,pyramids:0,oases:0,plots:0,crypts:0,pillars:0,...s.map},colors:{...Gn.colors,...s.colors},look:{sky:Ea.fog.color,near:Ea.fog.near,far:Ea.fog.far,sun:"#fff1d6",sunPower:2.2,above:"#d8efff",below:"#5a7a34",fill:1.5,shade:"#0e1a08",top:"#3f8fdc",cloud:"#ffffff",clouds:.42,stars:0,orb:"#fff6d0",orbSize:.1,...s.look}})),U2="modulepreload",F2=function(s,t){return new URL(s,t).href},ef={},O2=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=r(e.map(h=>{if(h=F2(h,n),h in ef)return;ef[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let x=o.length-1;x>=0;x--){const m=o[x];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":U2,u||(p.as="script"),p.crossOrigin="",p.href=h,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((x,m)=>{p.addEventListener("load",x),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return i.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})},Od="horde3d-room-",Wc="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Ia=5,z2=200,B2=96*1024,H2=2e3,G2=14e3,zd=9e3,Bd=3;class Hd{constructor(t){_(this,"fast",null);_(this,"heard",Date.now());_(this,"timer");_(this,"closed",!1);_(this,"onMessage",()=>{});_(this,"onFast",()=>{});_(this,"onClose",()=>{});this.conn=t;const e=t.peerConnection;this.fast=e.createDataChannel("fast",{negotiated:!0,id:z2,ordered:!1,maxRetransmits:0}),this.fast.binaryType="arraybuffer",this.fast.onmessage=n=>{this.heard=Date.now(),n.data instanceof ArrayBuffer&&this.onFast(n.data)},t.on("data",n=>{this.heard=Date.now();const i=n;!i||typeof i!="object"||typeof i.t!="string"||i.t==="ping"||this.onMessage(i)}),t.on("close",()=>this.lost()),t.on("error",()=>this.lost()),this.timer=setInterval(()=>{Date.now()-this.heard>G2?this.close():this.send({t:"ping"})},H2)}send(t){!this.closed&&this.conn.open&&this.conn.send(t)}sendFast(t){const e=this.fast;this.closed||!e||e.readyState!=="open"||e.bufferedAmount>B2||e.send(t)}close(){this.conn.close(),this.lost()}lost(){this.closed||(this.closed=!0,clearInterval(this.timer),this.onClose())}}const V2=()=>Array.from(crypto.getRandomValues(new Uint8Array(Ia)),s=>Wc[s%Wc.length]).join(""),Gd=s=>[...s.toUpperCase()].filter(t=>Wc.includes(t)).join("").slice(0,Ia);async function Vd(s){const{Peer:t}=await O2(async()=>{const{Peer:n}=await import("./bundler-ChNH_J0n.js");return{Peer:n}},[],import.meta.url),e=s?new t(s,{debug:0}):new t({debug:0});return await new Promise((n,i)=>{const a=setTimeout(()=>i(new Error("timeout")),zd);e.once("open",()=>{clearTimeout(a),n()}),e.once("error",r=>{clearTimeout(a),e.destroy(),i(r)})}).catch(n=>{throw e.destroy(),n}),e}const W2=s=>(s==null?void 0:s.type)??"";async function X2(s){for(let t=0;;t++){const e=V2();let n;try{n=await Vd(Od+e)}catch{if(t<Bd)continue;throw new Error("Could not reach the matchmaking service. Check your internet connection and try again.")}let i=!1;return n.on("error",()=>{}),n.on("disconnected",()=>{i||setTimeout(()=>!i&&!n.destroyed&&n.reconnect(),3e3)}),n.on("connection",a=>a.once("open",()=>s(new Hd(a)))),{code:e,leave:()=>{i=!0,n.destroy()}}}}async function $2(s){let t=new Error("The connection failed. Try again.");for(let e=0;e<Bd;e++){let n;try{n=await Vd()}catch{t=new Error("Could not reach the matchmaking service. Check your internet connection and try again.");continue}try{const i=n.connect(Od+s,{reliable:!0});return await new Promise((a,r)=>{const o=setTimeout(()=>r(new Error("Could not connect to the host. One of your networks may be blocking direct connections.")),zd);i.once("open",()=>{clearTimeout(o),a()}),n.on("error",l=>{clearTimeout(o),r(W2(l)==="peer-unavailable"?new nf(`No room with the code ${s}.`):new Error("The connection failed. Try again."))})}),{room:{code:s,leave:()=>n.destroy()},link:new Hd(i)}}catch(i){if(n.destroy(),i instanceof nf)throw i;t=i}}throw t}class nf extends Error{}const ji=s=>{const t=document.createElement("div");return t.className=s,t};class q2{constructor(t,e){_(this,"list",ji("team"));_(this,"tags",ji("teamtags"));_(this,"rows",new Map);_(this,"shrineTag",ji("mtag altar"));_(this,"shrineNote",document.createElement("span"));_(this,"v",new H);const n=document.createElement("b");this.shrineTag.append(n,this.shrineNote),this.tags.append(this.shrineTag),t.append(this.tags),e.append(this.list)}make(t){const e=ji("mate");e.style.setProperty("--c",t.color);const n=document.createElement("span");n.className="mname",n.textContent=t.name;const i=document.createElement("span");i.className="mnote";const a=ji("mbar"),r=ji("");a.append(r),e.append(n,i,a),this.list.append(e);const o=ji("mtag");o.style.setProperty("--c",t.color);const l=document.createElement("b");l.textContent=t.name;const c=document.createElement("span"),h=ji("mbar"),u=ji("");return h.append(u),o.append(l,c,h),this.tags.append(o),{row:e,fill:r,note:i,tag:o,tagNote:c,tagFill:u}}update(t,e,n){const i=t.units.filter(l=>l!==t.local);for(const[l,c]of this.rows)i.includes(l)||(c.row.remove(),c.tag.remove(),this.rows.delete(l));this.tags.style.display=n?"":"none";const a=t.focusOf(t.local).player,r=t.run.altar,o=!!r&&r.phase==="open"&&Math.hypot(r.x-a.x,r.y-a.y)>320;this.shrineTag.style.display=o?"":"none",r&&o&&n&&(this.shrineTag.style.setProperty("--c","#6ad8ff"),Zr(this.shrineTag.firstChild,"PORTAL"),Zr(this.shrineNote,`${Math.round(Math.hypot(r.x-a.x,r.y-a.y)/40)}m`),this.pin(this.shrineTag,r.x,r.z+270,r.y,e));for(const l of i){let c=this.rows.get(l);c||this.rows.set(l,c=this.make(l));const h=l.player,u=`${Math.max(0,Math.min(1,l.down?l.revive:h.hp/h.maxHp))*100}%`;if(c.fill.style.width=u,c.tagFill.style.width=u,c.row.classList.toggle("down",l.down),c.tag.classList.toggle("down",l.down),Zr(c.note,l.down?"DOWN":l.busy?"choosing...":`LV ${h.level}`),!n)continue;const f=this.pin(c.tag,h.x,l.pz+105,h.y,e),d=Math.hypot(h.x-a.x,h.y-a.y),p=`${Math.round(d/40)}m`;Zr(c.tagNote,l.down?l.revive>.01?`reviving ${Math.round(l.revive*100)}%`:`DOWN: stand close to revive (${p})`:f||d>1200?p:"")}}pin(t,e,n,i,a){const r=this.v.set(e,n,i).applyMatrix4(a.matrixWorldInverse),o=r.z>-1;r.applyMatrix4(a.projectionMatrix);let l=r.x,c=r.y;o&&(l=-l,c=-Math.abs(c)-1);const h=Math.max(Math.abs(l)/.92,Math.abs(c)/.86),u=o||h>1;return u&&h>0&&(l/=h,c/=h),l>.62&&c>.42&&(c=.42),t.classList.toggle("off",u),t.style.transform=`translate(-50%, -100%) translate(${((l*.5+.5)*window.innerWidth).toFixed(1)}px, ${((-c*.5+.5)*window.innerHeight).toFixed(1)}px)`,u}}function Zr(s,t){s.textContent!==t&&(s.textContent=t)}function Y2(s){const t=s.local;return t.down?t.revive>.01?`Being revived · ${Math.round(t.revive*100)}%`:`You are down · a teammate can revive you by standing close for ${q.thirdPerson.coop.reviveTime} s`:""}class Z2{constructor(){_(this,"queue",[]);_(this,"current",null);_(this,"cards",[]);_(this,"rerolls",0);_(this,"serial",0);_(this,"age",0)}push(t,e,n){this.queue.push({title:t,color:e,roll:n})}next(t){for(this.current=null;this.queue.length>0;){const e=this.queue.shift(),n=e.roll();if(n.length!==0)return this.current=e,this.cards=n,this.rerolls=Math.floor(t.player.stats.rerolls),this.serial++,this.age=0,!0}return!1}pick(t,e){return!this.current||!this.cards[t]?!1:(this.cards[t].apply(e),this.current=null,!0)}reroll(){return!this.current||this.rerolls<=0?!1:(this.rerolls--,this.cards=this.current.roll(),this.serial++,!0)}}const Bo=["#ffd24a","#5ac8ff","#ff7ab8","#8be86a"];class K2{constructor(t,e,n){_(this,"player",new Sp);_(this,"pz",0);_(this,"pvz",0);_(this,"grounded",!0);_(this,"heading",0);_(this,"sliding",!1);_(this,"weapons",[]);_(this,"attack",0);_(this,"view",{yaw:0,pitch:q.thirdPerson.camera.startPitch,halfFov:.9,distance:q.thirdPerson.camera.distance});_(this,"nav");_(this,"runX",0);_(this,"runY",0);_(this,"lastX",0);_(this,"lastY",0);_(this,"moving",!1);_(this,"coyote",0);_(this,"jumpBuffer",0);_(this,"airVx",0);_(this,"airVy",0);_(this,"slideCooldown",0);_(this,"slideCarry",!1);_(this,"launchTime",0);_(this,"slideBuffer",0);_(this,"echoes",[]);_(this,"pullClock",0);_(this,"heatClock",0);_(this,"nearChest",null);_(this,"nearPot",null);_(this,"nearMark",null);_(this,"chestsOpened",0);_(this,"inside",null);_(this,"extra",{jumpHeight:0,shield:0,powerupDuration:0,bossDamage:0});_(this,"taken",new Map);_(this,"calm",0);_(this,"lastHp",0);_(this,"lastShield",0);_(this,"choices",new Z2);_(this,"busy",!1);_(this,"down",!1);_(this,"revive",0);_(this,"color");this.id=t,this.name=e,this.hero=n,this.color=Bo[t%Bo.length]}get targetable(){return!this.down&&!this.busy}weapon(t){return this.weapons.find(e=>e.id===t)}}const ka={nuke:{name:"NUKE",color:"#ff6a2a"},magnet:{name:"MAGNET",color:"#3ab8ff"},freeze:{name:"FREEZE",color:"#a8ecff"},rage:{name:"RAGE",color:"#ff3048"},doubleXp:{name:"DOUBLE XP",color:"#9ad25a"}},li=q.thirdPerson.loot;function Wd(s){const t=[...s];for(let e=t.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}class J2{constructor(t){_(this,"coins",[]);_(this,"medkits",[]);_(this,"crates",[]);_(this,"powerups",[]);_(this,"chests",[]);_(this,"pots",[]);_(this,"lastPowerUp",-1/0);_(this,"nextCoin",1);this.sim=t}get nearChest(){return this.sim.me.nearChest}get chestCost(){const t=q.chests;return Math.round(t.baseCost*Math.pow(t.costGrowth,this.sim.me.chestsOpened))}placeChests(t){const e=t.world,n=t.player,i=q.thirdPerson.map.gridSize*q.thirdPerson.map.blockSize,a=q.thirdPerson.map.blockSize*(q.thirdPerson.map.edgeThickness+.5);this.chests=[];const r=t.run.altar,o=(h,u)=>r!==null&&Math.hypot(r.x-h,r.y-u)<320,l=q.thirdPerson.map.highGround,c=Wd(e.highSpots).sort((h,u)=>Number(u.perch)-Number(h.perch));this.crates=[];for(const h of c){if(this.chests.length>=Math.round(li.chestCount*l.chestShare))break;if(!(Math.hypot(h.x-n.x,h.y-n.y)<li.chestClearRadius||o(h.x,h.y))&&!e.wall(h.x,h.y,40,h.z,q.thirdPerson.movement.stepHeight)){if(h.perch&&this.crates.length<l.crates&&Math.random()<.5){this.crates.push({x:h.x,y:h.y,z:h.z,floor:q.crates.floor,placed:!0,dead:!1});continue}this.chests.some(u=>Math.hypot(u.x-h.x,u.y-h.y)<li.chestSpacing*.6)||this.chests.push({x:h.x,y:h.y,z:h.z,opened:!1})}}for(let h=0;this.chests.length<li.chestCount&&h<li.chestCount*300;h++){const u=a+Math.random()*(i-a*2),f=a+Math.random()*(i-a*2);if(Math.hypot(u-n.x,f-n.y)<li.chestClearRadius||o(u,f)||this.chests.some(p=>Math.hypot(p.x-u,p.y-f)<li.chestSpacing))continue;const d=e.heightAt(u,f);e.wall(u,f,40,d,q.thirdPerson.movement.stepHeight)||this.chests.push({x:u,y:f,z:d,opened:!1})}}placePots(t){const e=t.world,{x:n,y:i}=t.player,a=li.pots,r=q.thirdPerson.map.gridSize*q.thirdPerson.map.blockSize,o=(l,c)=>![...this.chests,...t.shrines.list,...t.landmarks.list,...t.run.altar?[t.run.altar]:[]].some(h=>Math.hypot(h.x-l,h.y-c)<160)&&!this.pots.some(h=>Math.hypot(h.x-l,h.y-c)<42);this.pots=[];for(let l=0;this.pots.length<a.count&&l<a.count*40;l++){const c=Math.random()*r,h=Math.random()*r;if(e.beyond(c,h)>-150||Math.hypot(c-n,h-i)<a.clearRadius)continue;const u=a.group.min+Math.floor(Math.random()*(a.group.max-a.group.min+1));for(let f=0;f<u&&this.pots.length<a.count;f++){const d=c+(Math.random()-.5)*130,p=h+(Math.random()-.5)*130,x=e.heightAt(d,p);e.wall(d,p,30,x,q.thirdPerson.movement.stepHeight)||!o(d,p)||this.pots.push({x:d,y:p,z:x,broken:!1})}}}breakPot(t){const e=t.me.nearPot;if(!e||e.broken||!t.me.targetable)return!1;e.broken=!0;for(const r of t.units)r.nearPot===e&&(r.nearPot=null);const{gold:n,medkitChance:i}=li.pots,a=n.min+Math.floor(Math.random()*(n.max-n.min+1));for(let r=0;r<a;r++)this.dropCoin(e.x+(Math.random()-.5)*40,e.y+(Math.random()-.5)*40,e.z+12,q.gold.value);return Math.random()<i&&this.medkits.push({x:e.x,y:e.y,z:e.z,life:q.medkit.lifetime,dead:!1}),t.hooks.sound("pot",e.x,e.y),!0}onKill(t,e){const i=e.player.dropMult,a=t.z+10,r=we[t.kind].rank;if(r==="mini"){for(let h=0;h<6;h++)this.dropCoin(t.x+(Math.random()-.5)*80,t.y+(Math.random()-.5)*80,a,q.gold.eliteValue/2);this.crates.push({x:t.x+40,y:t.y,z:t.z,floor:q.crates.floor,placed:!0,dead:!1}),this.medkits.push({x:t.x-40,y:t.y,z:t.z,life:q.medkit.lifetime,dead:!1});return}if(r){for(let u=0;u<10;u++)this.dropCoin(t.x+(Math.random()-.5)*80,t.y+(Math.random()-.5)*80,a,q.gold.bossValue/10);this.crates.push({x:t.x+40,y:t.y,z:t.z,floor:q.crates.bossFloor,dead:!1}),this.medkits.push({x:t.x-40,y:t.y,z:t.z,life:q.medkit.lifetime,dead:!1});const h=Object.keys(q.powerups.weights);this.powerups.push({kind:h[Math.floor(Math.random()*h.length)],x:t.x,y:t.y+40,z:t.z,life:q.powerups.lifetime,dead:!1});return}Math.random()<li.goldDropChance*i&&this.dropCoin(t.x,t.y,a,q.gold.value);const o=q.medkit;this.medkits.length<o.maxOnField&&Math.random()<o.dropChance*i&&this.medkits.push({x:t.x,y:t.y,z:t.z,life:o.lifetime,dead:!1});const l=(we[t.kind].crateChance??0)+q.crates.anyKillChance;this.crates.filter(h=>!h.placed).length<q.crates.maxOnField&&Math.random()<l*i&&this.crates.push({x:t.x,y:t.y,z:t.z,floor:q.crates.floor,dead:!1});const c=q.powerups;if(this.powerups.length<c.maxOnField&&e.time-this.lastPowerUp>=c.minGap&&Math.random()<c.dropChance*i){this.lastPowerUp=e.time;const h=Object.keys(c.weights).map(f=>({kind:f,weight:c.weights[f]})),u=Ba(h);u&&this.powerups.push({kind:u.kind,x:t.x,y:t.y,z:t.z,life:c.lifetime,dead:!1})}}dropCoin(t,e,n,i){if(this.coins.length>=q.gold.maxOnField){this.coins[Math.floor(Math.random()*this.coins.length)].value+=i;return}this.nextCoin=this.nextCoin+1&65535,this.coins.push({id:this.nextCoin,x:t,y:e,z:n,vz:160,value:i,magnet:!1,speed:0,dead:!1})}magnetAll(t){const e=q.xp.magnetSpeed*2;for(const n of this.coins)n.magnet=!0,n.speed=Math.max(n.speed,e);for(const n of t.gems)n.magnet=!0,n.speed=Math.max(n.speed,e)}update(t,e){var r,o;const n=e.units.filter(l=>l.targetable),i=(l,c,h)=>{for(const u of n){const f=u.player,d=f.radius+l;if(!((f.x-c.x)**2+(f.y-c.y)**2>=d*d||Math.abs(c.z-u.pz)>=70||h&&!h(f)))return e.me=u,!0}return!1};let a=0;for(const l of this.coins){if(!l.magnet){const d=e.world.heightAt(l.x,l.y,l.z);if((l.z>d||l.vz>0)&&(l.vz-=q.thirdPerson.movement.gravity*t,l.z=Math.max(d,l.z+l.vz*t),l.z===d&&(l.vz=0)),l.vz>0)continue}const c=e.nearestPicker(l.x,l.y,l.z,!l.magnet&&!1);if(!c)continue;l.magnet||(l.magnet=!0,l.speed=q.xp.magnetSpeed);const{u:h,d:u}=c;if(u<h.player.radius+q.player.collectDistance+10){l.dead=!0,a+=l.value,e.me=h,e.hooks.sound("coin");continue}l.speed+=q.xp.magnetAccel*t;const f=Math.min(u,l.speed*t);l.x+=(h.player.x-l.x)/u*f,l.y+=(h.player.y-l.y)/u*f,l.z+=(h.pz+12-l.z)/u*f}if(ns(this.coins),a>0)for(const{player:l}of e.units)l.gold+=a/e.crowd*e.landmarks.challenge.reward*Math.max(0,1+l.stats.credits);for(const l of this.medkits)l.life-=t,l.life<=0?l.dead=!0:i(26,l,c=>c.hp<c.maxHp)&&(l.dead=!0,e.player.heal(q.medkit.heal),e.hooks.sound("heal"));ns(this.medkits);for(const l of this.crates)if(i(30,l)){l.dead=!0;for(const c of l.floor===q.crates.bossFloor?e.units:[e.me])e.me=c,(o=(r=e.hooks).crate)==null||o.call(r,l.floor)}ns(this.crates);for(const l of this.powerups)l.life-=t,l.life<=0?l.dead=!0:i(q.powerups.collectRadius+8,l)&&(l.dead=!0,e.applyPowerUp(l.kind));ns(this.powerups);for(const l of e.units)this.findChest(l);e.me=e.local}findChest(t){let e=null,n=li.interactRadius**2;for(const a of this.chests){if(a.opened||Math.abs(a.z-t.pz)>70)continue;const r=(a.x-t.player.x)**2+(a.y-t.player.y)**2;r<n&&(n=r,e=a)}t.nearChest=e,t.nearPot=null;let i=li.pots.useRadius**2;for(const a of this.pots){if(a.broken||Math.abs(a.z-t.pz)>70)continue;const r=(a.x-t.player.x)**2+(a.y-t.player.y)**2;r<i&&(i=r,t.nearPot=a)}}tryOpenChest(t){var i,a;const e=this.nearChest;if(!e||!t.me.targetable)return!1;const n=this.chestCost;if(t.player.gold<n)return t.hooks.sound("denied"),!1;t.player.gold-=n,e.opened=!0,t.me.chestsOpened++;for(const r of t.units)r.nearChest===e&&(r.nearChest=null);return(a=(i=t.hooks).chest)==null||a.call(i,n),!0}}const Ye=q.thirdPerson.shrines,Di=s=>t=>`+${Math.round(t*100)}% ${s}`,Kr=(s,t=0)=>e=>`+${e.toFixed(t)} ${s}`,Q2=[{id:"jumpHeight",name:"Jump Height",text:Di("jump height"),color:"#9fe6ff",weight:1},{id:"moveSpeed",name:"Swiftness",text:Di("move speed"),color:"#7fe0a0",weight:1},{id:"damage",name:"Might",text:Di("damage"),color:"#ff5a4a",weight:1.3},{id:"critChance",name:"Precision",text:Di("crit chance"),color:"#ffd24a",weight:1},{id:"critDamage",name:"Ruin",text:Di("crit damage"),color:"#ff9a3a",weight:1},{id:"regen",name:"Renewal",text:Kr("HP regen / s",1),color:"#6ee07a",weight:1},{id:"killHeal",name:"Hunger",text:Kr("HP per kill",1),color:"#ff6fa8",weight:1},{id:"shield",name:"Aegis",text:Kr("regenerating shield"),color:"#8fb8ff",weight:1},{id:"attackSpeed",name:"Fury",text:Di("attack speed"),color:"#ffb04a",weight:1.2},{id:"projectiles",name:"Multitude",text:s=>`+${s} projectile${s===1?"":"s"}`,color:"#c98aff",weight:.5},{id:"knockback",name:"Force",text:Di("knockback"),color:"#b0a08a",weight:.8},{id:"pickupRadius",name:"Attraction",text:Di("pickup range"),color:"#5ae0e0",weight:.9},{id:"luck",name:"Fortune",text:Kr("luck"),color:"#7cff6b",weight:.9},{id:"powerupDuration",name:"Endurance",text:Di("power-up duration"),color:"#ffe680",weight:.8},{id:"bossDamage",name:"Giantslayer",text:Di("damage to bosses"),color:"#e04aff",weight:.7}],Xd=Q2.map(s=>({...s,amount:Ye.amounts[s.id]??0,weight:Ye.weights[s.id]??s.weight}));class j2{constructor(t){_(this,"list",[]);this.sim=t}get inside(){return this.sim.me.inside}get extra(){return this.sim.me.extra}get taken(){return this.sim.me.taken}place(t){const e=t.world,n=t.player,i=q.thirdPerson.map,a=i.gridSize*i.blockSize,r=i.blockSize*(i.edgeThickness+.5);this.list=[];const o=Wd(e.highSpots.filter(c=>!c.perch)),l=Math.round(Ye.count*i.highGround.shrineShare);for(let c=0;this.list.length<Ye.count&&c<Ye.count*400;c++){const h=this.list.length<l?o.pop():void 0,u=h?h.x:r+Math.random()*(a-r*2),f=h?h.y:r+Math.random()*(a-r*2);if(Math.hypot(u-n.x,f-n.y)<Ye.clearRadius||this.list.some(m=>Math.hypot(m.x-u,m.y-f)<Ye.spacing)||t.loot.chests.some(m=>Math.hypot(m.x-u,m.y-f)<Ye.radius+120))continue;const d=t.run.altar;if(d&&Math.hypot(d.x-u,d.y-f)<Ye.radius+420)continue;const p=e.heightAt(u,f);if(!this.openAround(t,u,f,p))continue;const x=Ye.colors[Math.floor(Math.random()*Ye.colors.length)];this.list.push({x:u,y:f,z:p,color:x,charge:0,done:!1,doneAge:0})}}openAround(t,e,n,i){const a=q.thirdPerson.movement.stepHeight;if(t.world.wall(e,n,60,i,a))return!1;const r=Ye.radius*.7;for(let o=0;o<8;o++){const l=o/8*Math.PI*2,c=e+Math.cos(l)*r,h=n+Math.sin(l)*r;if(t.world.wall(c,h,30,i,a)||Math.abs(t.world.heightAt(c,h)-i)>a)return!1}return!0}update(t,e){var n,i;for(const a of e.units)this.locate(a),e.run.locate(a),e.landmarks.locate(a);for(const a of this.list){if(a.done){a.doneAge+=t;continue}const r=e.units.filter(o=>o.inside===a&&!o.down);if(r.length>0){if(a.charge=Math.min(1,a.charge+t/Ye.chargeTime),a.charge>=1){a.done=!0;for(const o of r)e.me=o,e.hooks.sound("shrine"),(i=(n=e.hooks).shrine)==null||i.call(n,a.color)}}else a.charge>0&&(a.charge=Math.max(0,a.charge-t/Ye.drainTime))}for(const a of e.units)e.me=a,this.updateShield(t,e);e.me=e.local}locate(t){const e=t.player;t.inside=null;for(const n of this.list){const i=e.x-n.x,a=e.y-n.y,r=Math.hypot(i,a),o=Ye.pillarRadius+e.radius;if(r<o&&t.pz<n.z+80&&t.pz>n.z-60){const l=r>.001?o/r:0;e.x=n.x+(l?i*l:o),e.y=n.y+(l?a*l:0)}!n.done&&r<Ye.radius&&Math.abs(t.pz-n.z)<Ye.maxHeight&&(t.inside=n)}}roll(){const t=Xd.filter(n=>n.weight>0),e=[];for(;e.length<Ye.choices&&t.length>0;){const n=Ba(t);t.splice(t.indexOf(n),1),e.push(n)}return e}grant(t,e){t.id in this.extra?this.extra[t.id]+=t.amount:e.player.stats[t.id]+=t.amount,t.id==="shield"&&(e.player.shield+=t.amount),this.taken.set(t.id,(this.taken.get(t.id)??0)+1)}updateShield(t,e){const n=e.player,i=this.extra.shield;if(i<=0)return;const a=e.me;n.hp<a.lastHp||n.shield<a.lastShield-1e-6?a.calm=0:a.calm+=t,a.calm>=Ye.shieldDelay&&n.shield<i&&(n.shield=Math.min(i,n.shield+i*Ye.shieldRegen*t)),a.lastHp=n.hp,a.lastShield=n.shield}totalText(t){return t.text(t.amount*(this.taken.get(t.id)??0))}}const tv={boss:"Rotten Heart of the Forest",pharaoh:"Jackal of the Dead Sun",lich:"Keeper of Every Grave",hollowking:"He Who Waits Below",goretusk:"Razorback",broodqueen:"Mother of Thousands",scarabking:"Crowned Beetle",colossus:"Walking Quarry",dreadwraith:"Hunger in a Shroud",bonetyrant:"First of the Fallen"},Jr=q.thirdPerson.stageClock,sf=s=>s.toLowerCase().replace(/(^|\s)[a-z]/g,t=>t.toUpperCase()),ev=[["Move","W A S D","Left stick"],["Look","Mouse","Right stick"],["Jump (hold to keep hopping)","Space","A"],["Slide","C","B"],["Use shrine, totem, chest, pot, portal","E","Y"],["Pick a card","1 2 3 or click","D-pad"],["Reroll cards","R","Y"],["Pause","Esc or P","Start"],["Fullscreen","F",""],["Mute","M",""]],nv=[{key:"masterVolume",label:"Volume",range:[0,1,.05],fmt:s=>`${Math.round(s*100)}%`},{key:"muted",label:"Mute (M)"},{key:"mouseSensitivity",label:"Mouse sensitivity",range:[.4,6,.1],fmt:s=>s.toFixed(1)},{key:"stickSensitivity",label:"Stick sensitivity",range:[.5,6,.1],fmt:s=>s.toFixed(1)},{key:"invertY",label:"Invert look Y"},{key:"fov",label:"Field of view",range:[50,100,1],fmt:s=>`${s}°`},{key:"bloom",label:"Glow (bloom)"},{key:"maxPixelRatio",label:"Render resolution",range:[.5,2,.25],fmt:s=>`${s}x`},{key:"damageFlash",label:"Damage flash"},{key:"damageNumbers",label:"Damage numbers"},{key:"showFps",label:"Show FPS (F3)"}],Z=(s,t,e)=>{const n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n};class iv{constructor(t,e){_(this,"xp");_(this,"hpFill");_(this,"hpText");_(this,"level");_(this,"timer");_(this,"kills");_(this,"weapons");_(this,"augs");_(this,"items");_(this,"weaponStats");_(this,"meters",[]);_(this,"meterTime",-1);_(this,"fps");_(this,"hurt");_(this,"bannerEl");_(this,"curtainEl",Z("div","curtain"));_(this,"bannerUntil",-1);_(this,"overlays");_(this,"cardsBox");_(this,"summary");_(this,"seedText");_(this,"shown",null);_(this,"last",{hp:"",level:"",timer:"",kills:"",weapons:"",augs:"",items:"",wave:"",boss:"",gold:"",prompt:"",buffs:""});_(this,"gold");_(this,"waveInfo");_(this,"bossBar");_(this,"bossFill");_(this,"bossName");_(this,"bossTitle",Z("div","btitle"));_(this,"finds",Z("div","finds"));_(this,"holdEl",Z("div","holding"));_(this,"bossHp",Z("span","bhp"));_(this,"stageNo",Z("b"));_(this,"hundredths",Z("small"));_(this,"seconds",Z("span"));_(this,"clockBar",Z("div","clock"));_(this,"clockFill",Z("div","cfill"));_(this,"clockText",Z("span"));_(this,"prompt");_(this,"buffs");_(this,"choiceTitle");_(this,"rerollHint");_(this,"choiceHint");_(this,"build");_(this,"pauseStats",Z("table","wstats"));_(this,"team");_(this,"menuPages",{});_(this,"menuPage","home");_(this,"menuItems",[]);_(this,"menuIndex",0);_(this,"records",Z("p","records"));_(this,"coopMode",!1);_(this,"room",null);_(this,"startTitle");_(this,"coopBox");_(this,"startBack",Z("button","big plain","BACK"));_(this,"quitButton",Z("button","big plain"));_(this,"menuButton",Z("button","big plain","MAIN MENU"));_(this,"onPlay",null);_(this,"onMenu",null);_(this,"playButton");_(this,"joinRow",Z("div","coop"));_(this,"roomBox",Z("div","room"));_(this,"coopStatus",Z("p","coopstatus"));_(this,"nameInput",Z("input"));_(this,"codeInput",Z("input"));_(this,"pauseTitle");_(this,"overTitle");_(this,"pauseNote",Z("p",""));_(this,"leaveButton",Z("button","big plain","LEAVE GAME"));_(this,"overWait",Z("p",""));_(this,"overButtons",Z("div","row"));_(this,"onHost",null);_(this,"onJoin",null);_(this,"onLeave",null);_(this,"hudBox");_(this,"onHero",null);_(this,"heroCards",new Map);this.input=e;const n=Z("div","hud"),i=(y,...b)=>{const A=Z("div",y);return A.append(...b),A};this.xp=Z("div"),this.level=Z("div","level"),this.hpFill=Z("div"),this.hpText=Z("span"),this.buffs=Z("div","buffs");const a=i("vitals",this.buffs,i("hp",this.hpFill,this.hpText));this.gold=Z("div","gold"),this.kills=Z("div","kills"),this.weapons=Z("div","weapons"),this.augs=Z("div","augs"),this.items=Z("div","items"),this.timer=Z("div","timer"),this.timer.append(this.seconds,this.hundredths);for(const[y,b]of[...Jr.minis.map(A=>[A,"mini"]),...Jr.swarms.map(A=>[A,"swarm"])]){const A=Z("i",b);A.style.left=`${y/Jr.reapers.at*100}%`,this.clockBar.append(A)}this.clockBar.prepend(this.clockFill),this.clockBar.append(this.clockText),this.waveInfo=Z("div","objective");const r=i("stagebox",i("stagerow",i("stageno",Z("span","","Stage"),this.stageNo),this.timer),this.clockBar,this.waveInfo);this.bossBar=Z("div","bossbar"),this.bossFill=Z("div","fill"),this.bossName=Z("span","name"),this.bossBar.append(i("track",this.bossFill,this.bossHp),this.bossName,this.bossTitle),this.fps=Z("div","fps"),this.hurt=Z("div","hurt"),this.bannerEl=Z("div","banner"),this.prompt=Z("div","prompt");const o=i("leftcol",i("purse",this.gold,this.kills),this.weapons,this.augs);n.append(this.bannerEl,this.hurt,i("xpbar",this.xp,this.level),o,this.items,a,r,this.bossBar,this.prompt,this.finds,this.holdEl,this.fps),t.append(n,this.curtainEl),this.team=new q2(n,o);const l=this.mainMenu(),c=this.overlay("CHOOSE YOUR HERO","#f4e9c8");this.startTitle=c.querySelector("h1"),this.startBack.addEventListener("click",()=>{var y;return(y=this.onMenu)==null?void 0:y.call(this)});const h=Z("div","row");h.append(this.startBack,this.playButton=this.button("PLAY","confirm")),c.append(Z("p","","Your weapons fire on their own. Keep moving."),this.heroPicker(),this.coopBox=this.coopPanel(),h);const u=this.overlay("PAUSED","#f4e9c8");this.pauseTitle=u.querySelector("h1"),this.leaveButton.addEventListener("click",()=>{var y;return(y=this.onLeave)==null?void 0:y.call(this)}),this.leaveButton.style.display="none";const f=Z("button","big plain","DEFAULTS");f.addEventListener("click",()=>ju());const d=Z("div");d.style.display="flex",d.style.gap="1em",this.quitButton.addEventListener("click",()=>{var y;this.quitButton.classList.contains("sure")?(y=this.onMenu)==null||y.call(this):this.askQuit(!0)}),d.append(this.button("RESUME","confirm"),f,this.quitButton,this.leaveButton),this.seedText=Z("p","",""),this.seedText.style.opacity="0.75",this.build=Z("div","build");const p=Z("div","pausecols");p.append(this.settingsPanel(),i("pauseright",this.pauseStats,this.build)),u.append(this.pauseNote,p,d,this.controlsText(),this.seedText);const x=this.overlay("LEVEL UP","#a8d84e");this.cardsBox=Z("div","cards"),this.choiceTitle=x.querySelector("h1"),this.rerollHint=Z("p","hint"),this.choiceHint=Z("p",""),x.append(this.cardsBox,this.choiceHint,this.rerollHint);const m=this.overlay("YOU FELL","#d9483b");this.overTitle=m.querySelector("h1"),this.summary=Z("p"),this.weaponStats=Z("table","wstats"),this.overButtons.append(this.button("RESTART","confirm"),this.button("CHANGE HERO (H)","heroes"),this.menuButton),this.menuButton.addEventListener("click",()=>{var y;return(y=this.onMenu)==null?void 0:y.call(this)});const g=Z("button","big plain","LEAVE GAME");g.addEventListener("click",()=>{var y;return(y=this.onLeave)==null?void 0:y.call(this)});const M=Z("div","waiting");M.append(this.overWait,g),m.append(this.summary,this.weaponStats,this.overButtons,M),this.overlays={menu:l,start:c,pause:u,choice:x,gameover:m};for(const y of Object.values(this.overlays))t.append(y);t.addEventListener("mousedown",y=>{y.target.closest("button")&&y.preventDefault()}),this.hudBox=n,To(y=>{this.fps.style.display=y.showFps?"block":"none"})}mainMenu(){const t=this.overlay("HORDE","#f4e9c8");t.classList.add("mainmenu");const e=(c,...h)=>{const u=Z("div",`page p-${c}`);u.append(...h),this.menuPages[c]=u,t.append(u)},n=()=>{const c=Z("button","big plain","BACK (ESC)");return c.addEventListener("click",()=>this.showMenuPage("home")),c},i=(c,h,u)=>{const f=Z("button","item");f.append(Z("b","",c),Z("span","",h));const d=this.menuItems.push(f)-1;f.tabIndex=-1,f.addEventListener("mouseenter",()=>this.selectMenuItem(d)),f.addEventListener("click",u)};i("PLAY","Four stages. One Hollow King.",()=>{var c;return(c=this.onPlay)==null?void 0:c.call(this,!1)}),i("CO-OP","Up to 4 players online",()=>{var c;return(c=this.onPlay)==null?void 0:c.call(this,!0)}),i("SETTINGS","Sound, mouse, graphics",()=>this.showMenuPage("settings")),i("CONTROLS","Keyboard and controller",()=>this.showMenuPage("controls")),e("home",...this.menuItems,this.records);const a=Z("button","big plain","DEFAULTS");a.addEventListener("click",()=>ju());const r=Z("div","row");r.append(n(),a),e("settings",Z("h2","","Settings"),this.settingsPanel(),r);const o=Z("table","wstats keys"),l=(c,h)=>{const u=Z("tr");for(const f of h)u.append(Z(c,"",f));o.append(u)};l("th",["","Keyboard and mouse","Controller"]);for(const c of ev)l("td",c);return e("controls",Z("h2","","Controls"),o,n()),this.selectMenuItem(0),this.showMenuPage("home"),t}showMenuPage(t){this.menuPage=t;for(const[e,n]of Object.entries(this.menuPages))n.classList.toggle("on",e===t)}selectMenuItem(t){this.menuIndex=t,this.menuItems.forEach((e,n)=>e.classList.toggle("on",n===t))}menuInput(t,e,n){if(this.menuPage!=="home")return n&&this.showMenuPage("home"),n;const i=this.menuItems.length;return t&&this.selectMenuItem((this.menuIndex+t+i)%i),e&&this.menuItems[this.menuIndex].click(),t!==0||e}setRecords(t){this.records.textContent=t!=null&&t.runs?`Best time ${qa(t.bestTime??0)}  ·  Most kills ${(t.bestKills??0).toLocaleString("en")}  ·  Runs ${t.runs}  ·  Wins ${t.wins??0}`:""}askQuit(t){this.quitButton.classList.toggle("sure",t),this.quitButton.textContent=t?"END THIS RUN?":"MAIN MENU"}setCoopMode(t){this.coopMode=t,this.layoutStart()}layoutStart(){const{room:t,coopMode:e}=this;this.startTitle.textContent=e?"CO-OP":"CHOOSE YOUR HERO",this.coopBox.style.display=e?"":"none",this.playButton.style.display=!e||t!=null&&t.host?"":"none",this.playButton.textContent=e?"START CO-OP":"PLAY",this.startBack.style.display=t?"none":""}overlay(t,e){const n=Z("div","overlay"),i=Z("h1","",t);return i.style.color=e,n.append(i),n}button(t,e){const n=Z("button","big",t);return n.addEventListener("click",()=>this.input.trigger(e)),n}heroPicker(){const t=Z("div","heroes"),e=P2(Ci.map(n=>n.id));for(const n of Ci){const i=Z("div","hero"),a=vo(n.weapon);i.style.setProperty("--c",a.color);const r=Z("img");r.src=e[n.id],r.alt="";const o=Z("div","weapon");o.append(Ya(n.weapon),a.name),i.append(r,Z("h2","",n.name),o),i.append(Z("div","good",Ol(n)),Z("div","each","every level")),i.addEventListener("click",()=>{var l;return(l=this.onHero)==null?void 0:l.call(this,n)}),this.heroCards.set(n.id,i),t.append(i)}return t}coopPanel(){const t=Z("div","cooppanel"),e=this.nameInput;e.type="text",e.placeholder="Your name",e.maxLength=12,e.value=Dd(),e.addEventListener("change",()=>Vc(e.value.trim()));const n=Z("button","big plain","HOST CO-OP");n.addEventListener("click",()=>{var o;return(o=this.onHost)==null?void 0:o.call(this,e.value)});const i=this.codeInput;i.type="text",i.placeholder="Room code",i.className="code",i.maxLength=Ia+2,i.addEventListener("input",()=>i.value=Gd(i.value));const a=()=>{var o;i.value.length===Ia?(o=this.onJoin)==null||o.call(this,i.value,e.value):this.setCoopStatus(`A room code has ${Ia} letters and numbers. Ask the host for it.`,!0)};i.addEventListener("keydown",o=>{o.key==="Enter"&&a()});const r=Z("button","big plain","JOIN");return r.addEventListener("click",a),this.joinRow.append(e,n,Z("span","","or"),i,r),this.roomBox.style.display="none",t.append(this.joinRow,this.roomBox,this.coopStatus),t}setCoopStatus(t,e=!1){this.coopStatus.textContent=t,this.coopStatus.classList.toggle("bad",e)}setCode(t){this.codeInput.value=t}setConnecting(t){this.joinRow.classList.toggle("off",t)}setLobby(t){this.joinRow.style.display=t?"none":"",this.roomBox.style.display=t?"":"none",this.room=t,this.layoutStart(),this.leaveButton.style.display=t?"":"none",this.quitButton.style.display=this.menuButton.style.display=t?"none":"",this.pauseTitle.textContent=t?"MENU":"PAUSED",this.pauseNote.textContent=t?"The game goes on for your team: you can still be hurt.":"";const e=!!t&&!t.host;if(this.overButtons.style.display=e?"none":"",this.overWait.textContent=e?"Waiting for the host to start again...":"",this.overWait.parentElement.style.display=t?"":"none",!t)return;const n=Z("div","roomcode");n.append(Z("span","","ROOM CODE"),Z("b","",t.code));const i=["localhost","127.0.0.1","[::1]"].includes(location.hostname),a=Z("button","big plain",i?"COPY CODE":"COPY INVITE LINK");a.addEventListener("click",()=>{var c;const l=i?t.code:`${location.origin}${location.pathname}?join=${t.code}`;(c=navigator.clipboard)==null||c.writeText(l).then(()=>a.textContent="COPIED")});const r=Z("button","big plain","LEAVE");r.addEventListener("click",()=>{var l;return(l=this.onLeave)==null?void 0:l.call(this)}),n.append(a,r);const o=Z("div","roomlist");for(const l of t.players){const c=Z("div");c.style.color=Bo[l.id%Bo.length],c.append(Z("b","",l.name),Z("span","",` · ${l.hero}${l.you?" (you)":""}`)),o.append(c)}this.roomBox.replaceChildren(n,o),this.setCoopStatus(t.host?"Friends join with this code. Start when everyone is here.":"Pick your hero. The host starts the game.")}markHero(t){for(const[e,n]of this.heroCards)n.classList.toggle("on",e===t.id)}controlsText(){const t=Z("p");return t.innerHTML="WASD move &nbsp;·&nbsp; mouse look &nbsp;·&nbsp; Space jump &nbsp;·&nbsp; C slide &nbsp;·&nbsp; E use &nbsp;·&nbsp; Esc pause &nbsp;·&nbsp; F fullscreen &nbsp;·&nbsp; M mute<br>Controller: left stick move, right stick look, A jump, B slide, Y use / reroll, Start pause",t}settingsPanel(){const t=Z("div","settings");for(const e of nv){t.append(Z("div","",e.label));const n=Z("div","val");if(e.range){const[i,a,r]=e.range,o=Z("input");o.type="range",o.min=String(i),o.max=String(a),o.step=String(r),o.addEventListener("input",()=>vr({[e.key]:Number(o.value)})),To(l=>{const c=l[e.key];o.value=String(c),n.textContent=e.fmt?e.fmt(c):String(c)}),t.append(o,n)}else{const i=Z("input");i.type="checkbox",i.addEventListener("change",()=>vr({[e.key]:i.checked})),To(r=>{i.checked=r[e.key],n.textContent=i.checked?"ON":"OFF"});const a=Z("div");a.append(i),t.append(a,n)}}return t}setSeed(t){this.seedText.textContent="Map seed: "+t}show(t){if(this.shown!==t){this.shown=t,this.askQuit(!1),t==="menu"&&this.showMenuPage("home"),this.hudBox.classList.toggle("hidden",t==="menu"||t==="start"||t==="gameover");for(const[e,n]of Object.entries(this.overlays))n.classList.toggle("show",e===t)}}showCards(t,e,n,i){this.choiceTitle.textContent=t,this.choiceTitle.style.color=e,this.cardsBox.replaceChildren(...n.map((a,r)=>{const o=Z("div","card");o.style.setProperty("--c",a.color);const l=Z("div","top");l.append(Z("span","",`[${r+1}]`),Z("span","tag",a.tag)),o.append(l),a.icon&&o.append(Ya(a.icon));const c=a.augment&&xo.get(a.augment);c&&o.append(il(c)),o.append(Z("h2","",a.title)),a.rarity&&o.append(Z("div","rarity",a.rarity)),a.desc&&o.append(Z("div","desc",a.desc));for(const h of a.lines)o.append(Z("div","line",h));return o.addEventListener("click",()=>this.input.trigger(`choose${r+1}`)),o})),this.choiceHint.textContent=`Press ${n.map((a,r)=>r+1).join(" / ")}, click a card, or use the D-pad`,this.rerollHint.textContent=i>0?`R / Y: reroll (${i} left)`:"",this.show("choice")}fillBuild(t){this.fillWeaponStats(t,this.pauseStats,!0);const e=t.player,n=t.hero,i=Z("div","brow");i.append(Ya(n.weapon),Z("span","bname",e.level>1?Ol(n,e.level-1):"Nothing yet"),Z("span","bval",`${Ol(n)} every level`));const a=[Z("h3","",`${n.name.toUpperCase()} · LEVEL ${e.level}`),i,Z("h3","","AUGMENTS")];e.augments.size===0&&a.push(Z("div","none","None yet"));for(const[o,l]of e.augments){const c=xo.get(o);if(!c)continue;const h=Z("div","brow");h.append(il(c),Z("span","bname",`${c.name} ${l.level}`),Z("span","bval",Mo(c,l.bonus))),a.push(h)}const r=Xd.filter(o=>t.shrines.taken.has(o.id));if(r.length>0){a.push(Z("h3","","SHRINES"));for(const o of r){const l=Z("div","brow"),c=Z("span","sw");c.style.background=o.color;const h=t.shrines.taken.get(o.id);l.append(c,Z("span","bname",h>1?`${o.name} x${h}`:o.name),Z("span","bval",t.shrines.totalText(o))),a.push(l)}}a.push(Z("h3","",`ITEMS · GOLD ${Math.floor(e.gold)}`)),e.items.size===0&&a.push(Z("div","none","None yet (buy chests with gold, E)"));for(const[o,l]of e.items){const c=Zh.get(o);if(!c)continue;const h=Z("div","brow"),u=Z("span","sw");u.style.background=as[c.rarity].color,h.append(u,Z("span","bname",l>1?`${c.name} x${l}`:c.name),Z("span","bval",c.desc)),a.push(h)}this.build.replaceChildren(...a)}showGameOver(t,e,n,i){this.overTitle.textContent=i?"VICTORY":"YOU FELL",this.overTitle.style.color=i?"#ffd24a":"#d9483b",this.summary.innerHTML=(i?`The Hollow King is dead${e&&e.wins>1?` (win number ${e.wins})`:""}<br>`:`Stage ${t.run.stage.index+1} of ${La.length}: ${t.run.stage.name}<br>`)+`${i?"Time":"Survived"} ${qa(t.time)} &nbsp;·&nbsp; ${t.kills} kills &nbsp;·&nbsp; level ${t.player.level}<br>`+(e?n&&!i?'<b style="color:#9ad25a">NEW BEST TIME</b>':`Best: ${qa(e.bestTime)} · ${e.bestKills} kills`:`Co-op with ${t.units.length} player${t.units.length===1?"":"s"}`),this.fillWeaponStats(t,this.weaponStats),this.show("gameover")}fillWeaponStats(t,e,n=!1){const i=t.weapons.reduce((o,l)=>o+l.damageDone,0),a=Z("tr");for(const o of["Weapon","Level","Damage","Share",...n?["DPS now"]:[],"Avg DPS","Kills"])a.append(Z("th","",o));const r=[...t.weapons].sort((o,l)=>l.damageDone-o.damageDone).map((o,l)=>{const c=vo(o.id),h=Z("tr",l===0&&o.damageDone>0?"top":""),u=Z("td");u.append(Ya(o.id),c.name);const f=i>0?o.damageDone/i:0,d=Z("td"),p=Z("div","meter"),x=Z("div");x.style.width=`${f*100}%`,x.style.background=c.color,p.append(x),d.append(p,Z("span","",`${Math.round(f*100)}%`));const m=Math.max(1,t.time-o.acquiredAt);return h.append(u,Z("td","",String(o.level)),Z("td","",Qr(o.damageDone)),d,...n?[Z("td","",Qr(o.currentDps(t.time)))]:[],Z("td","",Qr(o.damageDone/m)),Z("td","",String(o.kills))),h});e.replaceChildren(a,...r)}banner(t,e,n,i="#d9483b"){this.bannerEl.textContent=t,this.bannerEl.style.color=i,this.bannerUntil=n+e,this.bannerEl.classList.add("show")}found(t){const e=Z("div","find");for(e.style.setProperty("--c",t.color),e.append(Z("div","ftag",t.tag),Z("b","",t.title),Z("div","fdesc",t.desc)),e.addEventListener("animationend",()=>e.remove()),this.finds.append(e);this.finds.children.length>3;)this.finds.firstChild.remove()}holding(t){const e=t.length>0?`PAUSED · ${t.join(", ")} ${t.length>1?"are":"is"} choosing`:"";this.holdEl.textContent!==e&&(this.holdEl.textContent=e)}curtain(t){this.curtainEl.textContent=t??"",this.curtainEl.classList.toggle("show",t!==null)}clearBanner(){this.bannerUntil=-1,this.bannerEl.classList.remove("show")}update(t,e,n){var k;const i=t.player;this.bannerUntil>=0&&t.time>=this.bannerUntil&&(this.bannerUntil=-1,this.bannerEl.classList.remove("show")),this.xp.style.width=`${i.xp/i.xpToNext*100}%`,this.hpFill.style.width=`${Math.max(0,i.hp/i.maxHp)*100}%`,this.setText("hp",this.hpText,`${Math.ceil(Math.max(0,i.hp))} / ${Math.round(i.maxHp)}`),this.setText("level",this.level,`LEVEL ${i.level}`);const a=t.run;this.setText("timer",this.seconds,qa(a.time)),this.hundredths.textContent=String(Math.floor(a.time%1*100)).padStart(2,"0");const r=a.next,o=a.reaping?"Final swarm":t.hordeLeft>0?`Swarm · ${Math.ceil(t.hordeLeft)}s`:r?`${r.kind==="mini"?"Mini-boss":r.kind==="swarm"?"Swarm":"Reapers"} in ${qa(r.in)}`:"";this.clockFill.style.width=`${Math.min(1,a.time/Jr.reapers.at)*100}%`;const l=(k=a.altar)==null?void 0:k.phase,c=sf(we[a.stage.boss].name??""),h=a.stage.final?[[`Defeat <em>${c}</em>`,!1]]:l==="open"||l==="leaving"?[[`Defeat <em>${c}</em>`,!0],['Enter the <em class="go">Portal</em>',!1]]:l==="fight"||l==="calling"?[["Find the <em>Boss Shrine</em>",!0],[`Defeat <em>${c}</em>`,!1]]:[["Find the <em>Boss Shrine</em>",!1]],{totems:u,challenge:f}=t.landmarks,d=`${a.stage.index}|${o}|${h.join()}|${u}|${a.extraBosses}`;d!==this.last.wave&&(this.last.wave=d,this.stageNo.textContent=String(a.stage.index+1),this.clockText.textContent=o,this.clockBar.classList.toggle("hot",a.reaping||t.hordeLeft>0||!!r&&r.in<30),this.clockBar.style.display=a.stage.final?"none":"",this.waveInfo.innerHTML="<h4>Objective:</h4>"+h.map(([P,I])=>`<div class="${I?"done":""}"><i></i><span>${P}</span></div>`).join("")+(a.extraBosses>0?`<p style="color:${cr.skull.color}">Extra bosses: ${a.extraBosses}</p>`:"")+(u>0?`<p style="color:${cr.totem.color}">Totems: ${u} · +${Math.round((f.reward-1)*100)}% XP and gold</p>`:""));const p=t.boss&&!t.boss.dead?t.boss:null,x=p?t.enemies.filter(P=>!P.dead&&P.kind===p.kind).length-1:0,m=p?`${Math.ceil(p.hp/p.maxHp*200)}|${p.kind}|${x}`:"";m!==this.last.boss&&(this.last.boss=m,this.bossBar.classList.toggle("show",!!p),p&&(this.bossFill.style.width=`${Math.max(0,p.hp/p.maxHp*100)}%`,this.bossName.textContent=sf(we[p.kind].name??"")+(x>0?` (+${x} more)`:""),this.bossTitle.textContent=tv[p.kind]??"",this.bossHp.textContent=`${Math.ceil(p.hp).toLocaleString("en")} / ${Math.round(p.maxHp).toLocaleString("en")}`)),this.setText("kills",this.kills,`${t.kills.toLocaleString("en")}`),this.setText("gold",this.gold,Math.floor(i.gold).toLocaleString("en"));const g=t.loot.nearChest,M=t.loot.chestCost,y=a.usable(t.local),b=t.local.nearMark,A=y||b?null:t.shrines.inside,T=Y2(t),v=T?`no|${T}`:y?y.phase==="idle"?`no|E  Call ${we[a.stage.boss].name}`:`ok|E  Enter the portal to ${La[a.stage.index+1].name}`:b?`ok|E  ${cr[b.kind].prompt}`:A?`shrine|Shrine · charging ${Math.floor(A.charge*100)}%`:g?`${i.gold>=M?"ok":"no"}|E  Open chest · ${M} gold`:t.local.nearPot?"ok|E  Break pot":"";v!==this.last.prompt&&(this.last.prompt=v,this.prompt.textContent=v.split("|")[1]??"",this.prompt.classList.toggle("show",v!==""),this.prompt.classList.toggle("poor",v.startsWith("no")),this.prompt.classList.toggle("shrine",!!A&&!T),this.prompt.style.setProperty("--sc",A?A.color:""));const S=[];i.rageTime>0&&S.push(`<span style="color:${ka.rage.color}">RAGE ${Math.ceil(i.rageTime)}</span>`),i.doubleXpTime>0&&S.push(`<span style="color:${ka.doubleXp.color}">2x XP ${Math.ceil(i.doubleXpTime)}</span>`),t.freezeTime>0&&S.push(`<span style="color:${ka.freeze.color}">FREEZE ${Math.ceil(t.freezeTime)}</span>`),i.overdriveTime>0&&S.push(`<span style="color:#ffae00">OVERDRIVE ${Math.ceil(i.overdriveTime)}</span>`),i.invisTime>0&&S.push('<span style="color:#c8d6ff">HIDDEN</span>'),i.shield>0&&S.push(`<span style="color:#ff8fa3">SHIELD ${Math.ceil(i.shield)}</span>`);const D=S.join(" &nbsp; ");D!==this.last.buffs&&(this.last.buffs=D,this.buffs.innerHTML=D);const L=t.weapons.map(P=>`${P.id}:${P.level}`).join(",");L!==this.last.weapons&&(this.last.weapons=L,this.meters=[],this.weapons.replaceChildren(...t.weapons.map(P=>{const I=vo(P.id),U=Z("div","slot"),B=Z("div","meter"),W=Z("div");W.style.background=I.color,B.append(W);const G=Z("span","wdps");return this.meters.push({fill:W,dps:G}),U.append(Ya(P.id),Z("b","",String(P.level)),B,G),U})),this.meterTime=-1);const w=[...i.augments].map(([P,I])=>`${P}:${I.level}`).join();w!==this.last.augs&&(this.last.augs=w,this.augs.replaceChildren(...[...i.augments].flatMap(([P,I])=>{const U=xo.get(P);if(!U)return[];const B=Z("div","slot");return B.append(il(U),Z("b","",String(I.level))),[B]})));const R=[...i.items].join();if(R!==this.last.items&&(this.last.items=R,this.items.replaceChildren(...[...i.items].flatMap(([P,I])=>{const U=Zh.get(P);if(!U)return[];const B=Z("div","chip",U.name.split(/[\s-]+/).map(W=>W[0]).join("").slice(0,2).toUpperCase());return B.style.setProperty("--c",as[U.rarity].color),I>1&&B.append(Z("small","",`x${I}`)),[B]}))),this.meterTime<0||t.time-this.meterTime>=.25||t.time<this.meterTime){this.meterTime=t.time;const P=t.weapons.reduce((I,U)=>I+U.damageDone,0);t.weapons.forEach((I,U)=>{const B=this.meters[U];B&&(B.fill.style.width=`${P>0?I.damageDone/P*100:0}%`,B.dps.textContent=Qr(I.currentDps(t.time)))}),this.shown==="pause"&&this.fillWeaponStats(t,this.pauseStats,!0)}this.hurt.style.opacity=qn.damageFlash?String(Math.min(1,e*2.5)):"0",qn.showFps&&(this.fps.textContent=n)}setText(t,e,n){this.last[t]!==n&&(this.last[t]=n,e.textContent=n)}}function Qr(s){return s<1e3?String(Math.round(s)):s<1e6?`${(s/1e3).toFixed(s<1e4?1:0)}k`:`${(s/1e6).toFixed(1)}M`}const va=q.thirdPerson.damageNumbers,sv={normal:{color:"#fff6e0",size:1},crit:{color:"#ffc928",size:1.45},dot:{color:"#9be86a",size:.8},player:{color:"#ff5a4a",size:1.25}};class av{constructor(t){_(this,"canvas");_(this,"ctx");_(this,"list",[]);_(this,"v",new H);_(this,"dpr",1);this.canvas=document.createElement("canvas"),this.canvas.className="dmgnums",t.prepend(this.canvas),this.ctx=this.canvas.getContext("2d")}clear(){this.list.length=0}add(t,e,n,i,a,r){if(!(a<=0)){for(const o of this.list)if(o.key===t&&o.kind===r&&o.age<va.mergeWindow){o.amount+=a,o.x=e,o.y=n,o.z=Math.max(o.z,i),o.age=Math.min(o.age,va.mergeWindow*.5);return}if(this.list.length>=va.max){const o=c=>c.kind==="normal"||c.kind==="dot";let l=-1;for(let c=0;c<this.list.length;c++){const h=this.list[c];o(h)&&(l<0||h.age>this.list[l].age)&&(l=c)}if(l<0)return;this.list.splice(l,1)}this.list.push({key:t,x:e,y:n,z:i,amount:a,kind:r,age:0,drift:(Math.random()-.5)*40})}}draw(t,e,n){const i=this.canvas,a=Math.min(window.devicePixelRatio||1,2),r=Math.round(i.clientWidth*a),o=Math.round(i.clientHeight*a);(i.width!==r||i.height!==o||a!==this.dpr)&&(i.width=r,i.height=o,this.dpr=a);const l=this.ctx;if(l.clearRect(0,0,r,o),!n)return;const c=va.lifetime,h=Math.max(11,o*va.fontScale);l.textAlign="center",l.textBaseline="middle",l.lineJoin="round";let u=0;for(const f of this.list){if(f.age+=e,f.age>=c||(this.list[u++]=f,this.v.set(f.x,f.z+va.rise*Math.sqrt(f.age/c),f.y).project(t),this.v.z>1||this.v.z<-1))continue;const d=(this.v.x*.5+.5)*r+f.drift*f.age*a,p=(-this.v.y*.5+.5)*o;if(d<-50||d>r+50||p<-50||p>o+50)continue;const x=sv[f.kind],m=f.age/c,g=f.age<.08?1+(1-f.age/.08)*.5:1,M=h*x.size*g*(m>.7?1-(m-.7)*.8:1);l.globalAlpha=m>.6?1-(m-.6)/.4:1,l.font=`bold ${M.toFixed(1)}px 'Chakra Petch', sans-serif`;const y=f.kind==="player"?`-${af(f.amount)}`:af(f.amount);l.lineWidth=Math.max(2,M*.18),l.strokeStyle="rgba(8, 8, 14, 0.85)",l.strokeText(y,d,p),l.fillStyle=x.color,l.fillText(y,d,p)}this.list.length=u,l.globalAlpha=1}}function af(s){return s>=1e4?`${(s/1e3).toFixed(s>=1e5?0:1)}k`:s>=10?String(Math.round(s)):s>=1?s.toFixed(0):s.toFixed(1)}const rf={pause:["Escape","KeyP"],confirm:["Enter","Space"],jump:["Space"],slide:["KeyC"],interact:["KeyE"],reroll:["KeyR"],prev:["ArrowLeft","KeyA"],next:["ArrowRight","KeyD"],heroes:["KeyH"],up:["ArrowUp","KeyW"],down:["ArrowDown","KeyS"],back:["Escape"],choose1:["Digit1","Numpad1"],choose2:["Digit2","Numpad2"],choose3:["Digit3","Numpad3"],fullscreen:["KeyF","F11"],toggleFps:["F3"],mute:["KeyM"]},jr={up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"]},of={pause:[9],confirm:[0],jump:[0],slide:[1],interact:[3],reroll:[3],prev:[14],next:[15],heroes:[3],up:[12],down:[13],back:[1],choose1:[14,2],choose2:[13,0],choose3:[15,1],fullscreen:[],toggleFps:[8],mute:[]},zl=.18,rv=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","F3","F11"]);class ov{constructor(t){_(this,"move",{x:0,y:0});_(this,"look",{x:0,y:0});_(this,"lastDevice","keyboardMouse");_(this,"onLockChange",null);_(this,"held",new Set);_(this,"queued",new Set);_(this,"pressedNow",new Set);_(this,"mouseDX",0);_(this,"mouseDY",0);_(this,"padPrev",[]);_(this,"wantLock",!1);this.lockTarget=t,window.addEventListener("keydown",e=>{if(!(e.target instanceof HTMLInputElement&&e.target.type==="text")){if(rv.has(e.code)&&e.preventDefault(),this.lastDevice="keyboardMouse",!e.repeat)for(const[n,i]of Object.entries(rf))i.includes(e.code)&&this.queued.add(n);this.held.add(e.code)}}),window.addEventListener("keyup",e=>this.held.delete(e.code)),window.addEventListener("blur",()=>this.held.clear()),document.addEventListener("mousemove",e=>{this.locked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY,this.lastDevice="keyboardMouse")}),document.addEventListener("pointerlockchange",()=>{var e;return(e=this.onLockChange)==null?void 0:e.call(this,this.locked)}),t.addEventListener("click",()=>{this.wantLock&&!this.locked&&this.requestLock()})}get locked(){return document.pointerLockElement===this.lockTarget}lockPointer(){this.wantLock=!0,this.requestLock()}requestLock(){var t;if(!this.locked)try{const e=this.lockTarget.requestPointerLock();(t=e==null?void 0:e.catch)==null||t.call(e,()=>{})}catch{}}unlockPointer(){this.wantLock=!1,this.locked&&document.exitPointerLock()}trigger(t){this.queued.add(t)}pressed(t){return this.pressedNow.has(t)}down(t){return rf[t].some(e=>this.held.has(e))||of[t].some(e=>this.padPrev[e])}update(t){var h;this.pressedNow=this.queued,this.queued=new Set;const e=u=>u.some(f=>this.held.has(f));let n=(e(jr.right)?1:0)-(e(jr.left)?1:0),i=(e(jr.up)?1:0)-(e(jr.down)?1:0);const a=qn.mouseSensitivity/1e3;let r=this.mouseDX*a,o=this.mouseDY*a;this.mouseDX=0,this.mouseDY=0;const l=((h=navigator.getGamepads)==null?void 0:h.call(navigator).find(u=>u&&u.connected))??null;if(l){const u=g=>Math.abs(g)<zl?0:(g-Math.sign(g)*zl)/(1-zl),f=u(l.axes[0]??0),d=u(l.axes[1]??0),p=u(l.axes[2]??0),x=u(l.axes[3]??0);(f||d||p||x)&&(this.lastDevice="gamepad"),n+=f,i-=d,r+=p*qn.stickSensitivity*t,o+=x*qn.stickSensitivity*t;const m=l.buttons.map(g=>g.pressed);for(const[g,M]of Object.entries(of))M.some(y=>m[y]&&!this.padPrev[y])&&(this.pressedNow.add(g),this.lastDevice="gamepad");this.padPrev=m}else this.padPrev=[];const c=Math.hypot(n,i);this.move.x=c>1?n/c:n,this.move.y=c>1?i/c:i,this.look.x=r,this.look.y=qn.invertY?-o:o}}const lv=[["boss",620,60],["tank",400,-250],["tank",430,330],["phantom",520,-400],["charger",270,-165],["charger",300,215],["runner",190,-90],["runner",230,120],["runner",330,-60],["runner",350,150],["bomber",340,-330],["hive",640,-260],["runner",470,-160],["runner",480,230],["tank",660,330]];function cv(s,t){const e=s.local,{x:n,y:i}=e.player;let a=0,r=1/0;for(let c=0;c<24;c++){const h=c/24*Math.PI*2,u=Math.sin(h),f=Math.cos(h);let d=0;for(const p of[-.45,-.2,0,.2,.45]){const x=n-(u+f*p)*650,m=i-(f-u*p)*650;d+=(1-t.raycast(n,e.pz+45,i,x,t.heightAt(x,m)+60,m))*3+Math.abs(t.heightAt(x,m)-e.pz)/150}d+=(1-t.raycast(n,e.pz+45,i,n+u*290,e.pz+70,i+f*290))*30,d<r&&(r=d,a=h)}const o=Math.sin(a),l=Math.cos(a);e.heading=a,s.enemies.length=0;for(const[c,h,u]of lv){const f=n-o*h+l*u,d=i-l*h-o*u;if(t.wall(f,d,24,t.heightAt(f,d),20))continue;const p=s.spawnEnemy(c,f,d);p.heading=Math.atan2(n-f,i-d),p.fireTimer=1e9}return{angle:a}}function hv(s){s.enemies.length=0,s.local.heading=0}const Ao={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class uv extends sa{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof An?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Mr.clone(t.uniforms),this.material=new An({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ko(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class lf extends sa{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class fv extends sa{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class dv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ot);this._width=n.width,this._height=n.height,e=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uv(Ao),this.copyPass.material.blending=Qs,this.timer=new _m}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lf!==void 0&&(r instanceof lf?n=!0:r instanceof fv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const to={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class pv extends sa{constructor(){super(),this.isOutputPass=!0,this.uniforms=Mr.clone(to.uniforms),this.material=new dd({name:to.name,uniforms:this.uniforms,vertexShader:to.vertexShader,fragmentShader:to.fragmentShader}),this._fsQuad=new Ko(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ch?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===oh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mv extends sa{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ut}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const gv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Oa extends sa{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Ot(t.x,t.y):new Ot(256,256),this.clearColor=new ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(a,r,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new zn(a,r,{type:On,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new zn(a,r,{type:On,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),r=Math.round(r/2)}const o=gv;this.highPassUniforms=Mr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new An({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ot(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mr.clone(Ao.uniforms),this.blendMaterial=new An({uniforms:this.copyUniforms,vertexShader:Ao.vertexShader,fragmentShader:Ao.fragmentShader,premultipliedAlpha:!0,blending:Ke,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ut,this._oldClearAlpha=1,this._basic=new Jt,this._fsQuad=new Ko(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Ot(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Oa.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Oa.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const i=[],a=[];for(let r=1;r<t;r+=2){const o=e[r],l=r+1<t?e[r+1]:0,c=o+l;i.push((r*o+(r+1)*l)/c),a.push(c)}return new An({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ot(.5,.5)},direction:{value:new Ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new An({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Oa.BlurDirectionX=new Ot(1,0);Oa.BlurDirectionY=new Ot(0,1);function xv(){const s="#2a2530",t="#3d3744",e=(i,a)=>new Je(i,a,5),n=[O(new jt(118,132,12,10),s,0,6,0),O(new jt(94,104,12,10),t,0,17,0),O(ct(34,28,24),"#d6c9a6",0,214,6),O(ct(24,12,20),"#b5a682",0,195,9),Ct(O(ct(9,9,3),"#ff2a1a",-8,214,19,0,0,-.3),3),Ct(O(ct(9,9,3),"#ff2a1a",8,214,19,0,0,.3),3)];for(const i of[-1,1])n.push(O(ct(34,40,44),t,i*74,40,0),O(ct(24,130,30),s,i*76,110,0,0,0,-i*.03),O(ct(28,26,34),t,i*66,184,0,0,0,i*.5),O(ct(46,20,28),s,i*34,200,0,0,0,-i*.12),O(e(13,74),"#17131a",i*96,214,0,0,0,-i*.5),O(e(8,44),"#17131a",i*28,238,-2,0,0,-i*.3),O(e(7,34),"#17131a",i*94,108,0,0,0,-i*1.3),Ct(O(ct(3,74,3),"#ff3a1a",i*75,108,16,0,0,-i*.03),1.8));for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.39;n.push(O(e(7,40),"#17131a",Math.cos(a)*112,28,Math.sin(a)*112,Math.sin(a)*.25,0,-Math.cos(a)*.25))}return Yn(se(n),Zt.brick)}function Mv(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");t.translate(128,128);const e=t.createRadialGradient(0,0,0,0,0,126);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.65)"),e.addColorStop(.9,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-128,-128,256,256),t.globalCompositeOperation="destination-out";for(let n=0;n<6;n++)for(let i=0;i<60;i++){const a=i/60,r=n/6*Math.PI*2+a*3.6;t.fillStyle="rgba(0,0,0,0.35)",t.beginPath(),t.arc(Math.cos(r)*(14+a*108),Math.sin(r)*(14+a*108),4+a*9,0,7),t.fill()}return new Xo(s)}class vv{constructor(t){_(this,"group",new Ei);_(this,"portal");_(this,"back");_(this,"beam");_(this,"glow");_(this,"ring");const e=(i,a={})=>new Pe(i,new Jt({transparent:!0,depthWrite:!1,side:Se,...a})),n=Mv();this.portal=e(new ta(1,40),{map:n}),this.back=e(new ta(1,40),{map:n}),this.portal.position.set(0,112,3),this.back.position.set(0,112,-3),this.beam=e(new jt(20,34,2600,10,1,!0).translate(0,1500,0),{fog:!1}),this.glow=e(new jt(16,40,330,10,1,!0).translate(0,330,0)),this.glow.material.color.setRGB(1,.06,.05),this.glow.material.opacity=.22,this.ring=e(new Xn(.94,1,56).rotateX(-Math.PI/2)),this.ring.position.y=26,this.group.add(new Pe(xv(),fs()),this.portal,this.back,this.beam,this.glow,this.ring),this.group.visible=!1,t.add(this.group)}draw(t,e){const n=t.run.altar;if(this.group.visible=!!n,!n)return;this.group.position.set(n.x,n.z,n.y);const i=n.phase==="open"||n.phase==="leaving",a=n.phase==="calling",r=i?n.phase==="open"?Math.min(1,n.age/.8):1+n.age*.25:a?.55+Math.sin(e*30)*.05:0;this.portal.visible=this.back.visible=r>0,this.portal.scale.set(56*r,84*r,1),this.back.scale.set(-60*r,88*r,1),this.portal.rotation.z=e*.9,this.back.rotation.z=-e*.5,this.portal.material.color.setRGB(i?.35:1.5,i?1.05:.16,i?1.6:.1),this.back.material.color.setRGB(i?.35:.5,i?.12:.02,i?.85:.04);const o=n.phase==="fight";this.glow.visible=n.phase==="idle",this.beam.visible=i||a,this.beam.material.color.setRGB(i?.15:1,i?.65:.06,i?1:.05),this.beam.material.opacity=.32+Math.sin(e*2.5)*.08+(a?.4:0);const l=150+Math.sin(e*2)*6;this.ring.visible=!o,this.ring.scale.set(l,1,l),this.ring.position.y=3,this.ring.material.color.copy(this.beam.material.color)}}function _v(s,t,e,n,i,a=0,r=0){if(yv(s,t,e,n,i),r>0){const l=1-r,c=l<.35?-2.9+l/.35*.4:-2.5+(l-.35)/.65*2.6,h=Math.min(1,r*4);s.armR.rotation.x+=(c-s.armR.rotation.x)*h,s.armR.rotation.z+=(-.25-s.armR.rotation.z)*h,s.armL.rotation.x+=(-1.45-s.armL.rotation.x)*h*.8}if(a<=0)return;const o=(l,c)=>l+(c-l)*a;s.legL.rotation.x=o(s.legL.rotation.x,-.95),s.legR.rotation.x=o(s.legR.rotation.x,-.55),s.armL.rotation.x=o(s.armL.rotation.x,.9),s.armR.rotation.x=o(s.armR.rotation.x,-.7),s.armL.rotation.z=o(s.armL.rotation.z,-.6),s.armR.rotation.z=o(s.armR.rotation.z,.6),s.cape.rotation.x=o(s.cape.rotation.x,.9)}function yv(s,t,e,n,i){if(n){s.legL.rotation.x=-.7,s.legR.rotation.x=.45,s.armL.rotation.x=-2.3,s.armR.rotation.x=-2,s.armL.rotation.z=-.25,s.armR.rotation.z=.25,s.cape.rotation.x=.7;return}const a=Math.sin(t)*.75*e;s.legL.rotation.x=a,s.legR.rotation.x=-a,s.armL.rotation.x=-a*.8,s.armR.rotation.x=a*.8;const r=Math.sin(i*2.2)*.05*(1-e);s.armL.rotation.z=-.08-r,s.armR.rotation.z=.08+r,s.cape.rotation.x=.12+e*.45+Math.sin(t*2)*.06*e}function bv(){return se([O(ct(1.6,1.6,26),"#8a5a2b",0,0,-2),O(new Je(2.4,7,4),"#d9dde2",0,0,14,Math.PI/2,0,0),O(ct(.4,4.5,7),"#f4efe2",0,0,-13),O(ct(4.5,.4,7),"#c8402f",0,0,-13)])}function Sv(){const s=(t,e,n,i)=>{const a=t.attributes.color;for(let r=0;r<a.count;r++)a.setXYZ(r,e,n,i);return t};return se([s(O(ct(24,1.2,5),"#ffffff",16,0,0),1.05,1.35,1.6),s(O(new Je(2.5,6,4).scale(1,1,.25),"#ffffff",31,0,0,0,0,-Math.PI/2),1.05,1.35,1.6),O(ct(2.5,2.5,13),"#e2b64a",3,0,0),O(ct(8,2,2.5),"#5a3a1e",-2.5,0,0),O(ct(3,3,3),"#e2b64a",-7,0,0)])}function wv(){const t=[],e=[],n=[];for(let a=0;a<=18;a++){const r=(a/18-.5)*2.5,o=15*Math.cos(r/1.25*(Math.PI/2))**.8;if(t.push(Math.sin(r)*36,0,Math.cos(r)*36-20,Math.sin(r)*(36-o*.45),0,Math.cos(r)*(36-o*.45)-20,Math.sin(r)*(36-o),0,Math.cos(r)*(36-o)-20),e.push(1.5,1.3,1.4,1.5,.5,.75,0,0,0),a<18)for(const l of[0,1])n.push(a*3+l,a*3+l+1,a*3+l+3,a*3+l+1,a*3+l+4,a*3+l+3)}const i=new Be;return i.setAttribute("position",new te(t,3)),i.setAttribute("color",new te(e,3)),i.setIndex(n),i}function Ev(){return se([O(ct(18,2,5),"#b9783d",7,0,3,0,.55,0),O(ct(18,2,5),"#b9783d",-7,0,3,0,-.55,0),O(ct(4,2.2,1.6),"#e8d6a8",11,0,.5,0,.55,0),O(ct(4,2.2,1.6),"#e8d6a8",-11,0,.5,0,-.55,0)])}function Tv(){const s=new Xn(14,18,6);s.rotateX(-Math.PI/2);const t=e=>{const n=new Ls(22,3);return n.rotateX(-Math.PI/2),n.rotateY(e),n};return se([O(s,"#ffffff",0,0,0),O(t(Math.PI/4),"#ffffff",0,.2,0),O(t(-Math.PI/4),"#ffffff",0,.2,0)])}function Av(){return Yn(se([O(ct(44,22,28),"#7a4a24",0,11,0),O(new jt(14,14,44,8,1,!1,0,Math.PI).rotateZ(Math.PI/2),"#8a5a2e",0,22,0),O(ct(46,3,30),"#e2b64a",0,22,0),O(ct(3,36,30),"#e2b64a",-16,18,0),O(ct(3,36,30),"#e2b64a",16,18,0),O(ct(7,8,2),"#ffd86b",0,20,15)]),Zt.bark,Zt.hide)}function Cv(){return Yn(se([O(ct(30,30,30),"#a8773f",0,15,0),O(ct(31,4,31),"#6b4a2b",0,2,0),O(ct(31,4,31),"#6b4a2b",0,28,0)]),Zt.bark,Zt.hide)}function Rv(){return se([O(ct(31.5,6,31.5),"#ffffff",0,15,0)])}function Pv(){return se([O(ct(20,12,14),"#f4f1ea",0,6,0),O(ct(12,1,4),"#d9483b",0,12.2,0),O(ct(4,1,12),"#d9483b",0,12.2,0),O(ct(4,8,1),"#d9483b",0,6,7.2),O(ct(10,3,1),"#d9483b",0,6,7.2)])}function Lv(){return Yn(se([O(new jt(46,52,10,8),"#7d7a70",0,5,0),O(new jt(34,40,10,8),"#8f8b80",0,15,0),O(ct(20,58,20),"#a29d90",0,49,0),O(ct(26,6,26),"#8a857a",0,22,0),O(ct(28,6,28),"#8a857a",0,78,0),O(ct(22,4,2),"#6b8f5a",0,40,10.5),O(ct(22,4,2),"#6b8f5a",0,54,-10.5)]),Zt.brick)}function Iv(){const s=t=>[O(new jt(17,17,3,8,1,!1,-.85,1.7).rotateZ(Math.PI/2).scale(1,1,t),"#c9d2dd",0,18,t*2),O(new jt(18.5,18.5,1.4,8,1,!1,-.85,1.7).rotateZ(Math.PI/2).scale(1,1,t),"#f2f7ff",0,18,t*2)];return se([O(ct(3.4,56,3.4),"#6b4320",0,-2,0),O(ct(4.6,9,4.6),"#c9a35a",0,18,0),O(ct(4.4,5,4.4),"#c9a35a",0,-28,0),...s(1),...s(-1).map(kv)])}function kv(s){const t=s.attributes.position;for(let e=0;e<t.count;e+=3){const[n,i,a]=[t.getX(e),t.getY(e),t.getZ(e)];t.setXYZ(e,t.getX(e+1),t.getY(e+1),t.getZ(e+1)),t.setXYZ(e+1,n,i,a)}return s}function Dv(){return se([O(new Je(3.4,18,4).scale(1,1,.3),"#e4eef8",0,0,7,Math.PI/2),O(ct(6,1.8,1.8),"#c9a35a",0,0,-2.4),O(ct(2.2,1.8,8),"#3a2616",0,0,-7)])}function Nv(){const s=(t,e)=>{const n=t.attributes.color;for(let i=0;i<n.count;i++)n.setXYZ(i,n.getX(i)*e,n.getY(i)*e,n.getZ(i)*e);return t};return se([s(O(new Je(4.6,22,5),"#9fe8ff",0,0,8,Math.PI/2),1.5),s(O(new Je(4.6,9,5),"#e4fbff",0,0,-7.4,-Math.PI/2),1.3)])}function Uv(){return se([O(new Tn(9,1),"#7ad63a",0,0,0),O(new jt(3,3.6,8,6),"#bfe6c8",0,11,0),O(new jt(3.4,2.8,4,6),"#8a5a2b",0,16,0)])}function Fv(){const s=[];for(let t=0;t<9;t++){const e=t/8,n=9+e*e*34,i=new jt(n+6,n,11,9,1,!0,t*1.3,4.6);s.push(O(i,t%2?"#dfeee9":"#a9bfb8",Math.sin(t*1.1)*4,6+t*13.5,Math.cos(t*1.1)*4,Math.sin(t*2)*.12,0,Math.cos(t*2)*.12))}return se(s)}function Ov(){const s=(t,e)=>new Je(t,e,5);return se([O(s(15,96),"#b59a78",0,46,0,.06,0,-.05),O(s(11,62),"#97805f",15,28,6,.12,.4,-.38),O(s(10,56),"#a58c69",-14,25,8,.2,.9,.36),O(s(9,46),"#8a7455",2,20,-16,-.42,.2,0),O(s(6,30),"#c7ad88",6,13,20,.5,0,0)])}function $d(){const s=t=>[O(ct(7,11,7),"#e02a34",t*10,4,0),Ct(O(ct(7.4,6,7.4),"#eef6ff",t*10,12,0),1.5)];return se([O(new $n(10,3.7,6,14,Math.PI).rotateZ(Math.PI),"#e02a34",0,-1,0),...s(-1),...s(1)])}function zv(s){switch(s){case"magnet":return $d();case"nuke":{const t=e=>O(ct(2.4,12,11),"#ffb01a",Math.sin(e)*6,15,Math.cos(e)*6,0,e,0);return se([O(new Tn(11,1).scale(1,1.25,1),"#3f4a3a",0,-2,0),Ct(O(new jt(11.5,11.5,4,12),"#ffb01a",0,-1,0),1.6),O(new jt(4,6.5,9,8),"#2c332a",0,13,0),Ct(O(new Je(4,5,8),"#ff4a1a",0,-17,0,Math.PI),2.4),...[0,1,2,3].map(e=>t(e*Math.PI/2))])}case"freeze":{const t=[O(new jt(4.5,4.5,4,6).rotateX(Math.PI/2),"#ffffff",0,0,0)];for(let e=0;e<6;e++){const n=e/6*Math.PI*2,i=a=>a.rotateZ(n);t.push(i(O(ct(3.4,17,3.4),"#a8ecff",0,9,0)));for(const a of[-1,1])t.push(i(O(ct(2.6,7.5,2.6),"#d8f8ff",a*2.8,12.5,0,0,0,-a*.8)))}return Ct(se(t),1.5)}case"rage":{const t=(e,n)=>new Je(e,n,7);return se([Ct(O(new Tn(11,1),"#ff2a1a",0,-5,0),1.5),Ct(O(t(9.5,26),"#ff3a1a",0,9,0),1.5),Ct(O(t(5,18),"#ff6a1a",-8,4,0,0,0,.35),1.6),Ct(O(t(5,18),"#ff6a1a",8,4,0,0,0,-.35),1.6),...[-1,1].flatMap(e=>[Ct(O(ct(6,3.6,3),"#fff2a0",e*4.4,-3,10,0,0,e*.45),2.6),Ct(O(ct(6,3.6,3),"#fff2a0",e*4.4,-3,-10,0,0,e*.45),2.6)]),O(ct(9,2.6,21),"#4a0a08",0,-10,0)])}case"doubleXp":{const t=()=>{const e=(n,i,a,r,o=0)=>Ct(O(ct(n,i,2),"#f6ffd8",a,r,3.4,0,0,o),1.8);return[e(8,2.4,-5,6),e(2.4,6,-2.2,3.4),e(8,2.4,-5,0),e(2.4,6,-7.8,-3),e(8,2.4,-5,-6),e(2.4,10,5.4,-2.4,.7),e(2.4,10,5.4,-2.4,-.7)]};return se([Ct(O(new jt(15,15,5,18).rotateX(Math.PI/2),"#3f9a2a",0,0,0),1.2),Ct(O(new $n(15,2,6,20),"#b8f06a",0,0,0),1.4),...t(),...t().map(e=>e.rotateY(Math.PI))])}}}function Bv(){const s=(t,e,n,i,a)=>O(new jt(t,e,n,10),i,0,a,0);return Yn(se([s(17,10,13,"#b5613a",6.5),s(17.6,17.2,5,"#f0d9a0",15.5),s(11,17,11,"#c46d42",23.5),s(8.5,9,6,"#a5542f",32),s(12,11,4,"#c97a4c",36.5),s(9,9,.6,"#1c0f0a",38.8)]),Zt.hide)}const Xc=(s,t)=>new Je(s,t,5);function qd(s,t){return[O(new jt(42,48,10,8),s,0,5,0),O(new jt(30,36,10,8),t,0,15,0)]}function Hv(){const s=Yn(se([...qd("#5d6b7d","#74849a"),O(ct(26,30,26),"#66758a",0,33,0),O(ct(34,7,34),"#8796ab",0,50,0)]),Zt.brick);return se([s,$d().scale(2.3,2.3,2.3).translate(0,96,0)])}function Gv(){const s=[...qd("#241d2c","#352a42"),O(ct(24,50,24),"#2c2338",0,44,0),O(ct(34,8,34),"#443455",0,72,0)];for(let t=0;t<6;t++){const e=t/6*Math.PI*2;s.push(O(Xc(6,34),"#120e18",Math.cos(e)*38,24,Math.sin(e)*38,Math.sin(e)*.35,0,-Math.cos(e)*.35))}s.push(O(ct(34,28,30),"#dccfae",0,92,0),O(ct(22,12,22),"#b9a883",0,74,5));for(const t of[-1,1])s.push(O(Xc(8,46),"#1a141f",t*26,112,0,0,0,-t*.7),Ct(O(ct(9,10,3),"#c04aff",t*8,92,15),3),Ct(O(ct(3,36,3),"#c04aff",t*7,44,12.5),1.8));return se(s)}function Vv(){const s=[O(new jt(26,32,8,7),"#5b5348",0,4,0)],t=(e,n,i)=>{s.push(O(ct(n,34,n*.9),i,0,e,0),O(ct(n+5,5,n),"#3d2412",0,e+17,0),O(ct(7,12,9),"#c8542c",0,e-1,n*.5),O(ct(n*.66,5,3),"#f0e2bd",0,e-11,n*.46));for(const a of[-1,1])s.push(Ct(O(ct(8,6,3),"#ff8a2a",a*n*.27,e+6,n*.46,0,0,a*.35),3),O(ct(11,4,4),"#3d2412",a*n*.27,e+11,n*.47,0,0,a*.35))};t(26,32,"#8a5a30"),t(64,27,"#a06a38");for(const e of[-1,1])s.push(O(ct(30,9,5),"#c8542c",e*26,70,-2,0,0,e*.4),O(ct(20,7,5),"#e0b04a",e*23,61,-2,0,0,e*.3),O(Xc(5,22),"#f0e2bd",e*10,92,0,0,0,-e*.35));return se(s)}const Wv={magnet:Hv,skull:Gv,totem:Vv};class Xv{constructor(t){_(this,"dummy",new ke);_(this,"color",new ut);_(this,"bodies",{});_(this,"facing",new WeakMap);_(this,"beams");_(this,"rings");const e=(r,o,l)=>{const c=new ni(r,o,l);return c.instanceMatrix.setUsage(Ai),c.frustumCulled=!1,c.count=0,c.setColorAt(0,this.color.set(1,1,1)),t.add(c),c},n=q.thirdPerson.landmarks.count,i=Pa.reduce((r,o)=>r+n[o],0);for(const r of Pa)this.bodies[r]=e(Wv[r](),fs(),n[r]);const a=r=>new Jt({transparent:!0,opacity:r,depthWrite:!1,blending:Ke,side:Se});this.beams=e(new jt(8,17,380,10,1,!0).translate(0,190,0),a(.13),i),this.rings=e(new Xn(.93,1,48).rotateX(-Math.PI/2),a(.7),i)}draw(t,e){const n=this.dummy,i={magnet:0,skull:0,totem:0};let a=0;for(const r of t.landmarks.list){const o=r===t.local.nearMark,l=this.bodies[r.kind];n.position.set(r.x,r.z,r.y);const{x:c,y:h}=t.local.player;if(r.used||this.facing.set(r,Math.atan2(c-r.x,h-r.y)),n.rotation.set(0,this.facing.get(r)??0,0),n.scale.setScalar(1.25),n.updateMatrix(),l.setMatrixAt(i[r.kind],n.matrix),l.setColorAt(i[r.kind]++,this.color.setScalar(r.used?.32:o?1.3+Math.sin(e*6)*.15:1)),r.used)continue;this.color.set(cr[r.kind].color),n.rotation.set(0,0,0),n.scale.setScalar(1),n.updateMatrix(),this.beams.setMatrixAt(a,n.matrix),this.beams.setColorAt(a,this.color);const u=76+Math.sin(e*2.4+r.x)*5;n.position.y=r.z+2.5,n.scale.set(u,1,u),n.updateMatrix(),this.rings.setMatrixAt(a,n.matrix),this.rings.setColorAt(a++,this.color)}for(const r of Pa)this.finish(this.bodies[r],i[r]);this.finish(this.beams,a),this.finish(this.rings,a)}finish(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}const Aa=q.thirdPerson,Ys=Math.PI*2;function $v(s,t,e,n){const i=we[t.kind],a=i.attacks;if(!a)return null;const r=s.player,o=r.x-t.x,l=r.y-t.y,c=Math.hypot(o,l)||1,h={x:0,y:0,speed:0};if(t.phase==="dash"){(t.phaseTimer-=e)<=0&&(t.phase="move"),t.heading=Math.atan2(t.dirX,t.dirY);const d=a[(t.step+a.length-1)%a.length];return{x:t.dirX,y:t.dirY,speed:d.type==="charge"?d.speed:t.speed}}if(t.phase==="blink")return(t.phaseTimer-=e)<=0&&(s.blinkMark(t.x,t.y),t.x=t.dirX,t.y=t.dirY,t.z=s.world.heightAt(t.x,t.y),t.vz=t.kx=t.ky=0,t.phase="move",s.hooks.sound("blink",t.x,t.y)),h;if(t.volley>0){for(t.volleyTimer-=e;t.volley>0&&t.volleyTimer<=0;){t.volleyTimer+=.075,t.volley-=3,t.spin+=.23;const d=a[(t.step+a.length-1)%a.length];for(let p=0;p<3;p++)$c(s,t,t.spin+p/3*Ys,330,d.type==="spiral"?d.damage:8);s.hooks.sound("enemyShot",t.x,t.y)}return h}t.fireTimer-=e;const u=a[t.step%a.length];if(t.fireTimer>0)return t.fireTimer<Aa.boss.plantTime?h:null;if(!n||c>Aa.boss.burstRange)return t.fireTimer=.5,null;t.step++;const f=Aa.boss.furyCooldown+(1-Aa.boss.furyCooldown)*(t.hp/t.maxHp);return t.fireTimer=u.cooldown*(i.rank==="mini"?1:f),qv(s,t,u,o/c,l/c),h}function $c(s,t,e,n,i){const a=n*s.bossScale.shotSpeed,r=Math.cos(e),o=Math.sin(e);s.shots.push({x:t.x+r*t.r*.8,y:t.y+o*t.r*.8,z:t.z+Aa.boss.shotHeight,vx:r*a,vy:o*a,vz:0,r:Aa.boss.shotRadius,damage:i*s.scale.damage,life:q.hostileProjectileLifetime*1.5,dead:!1})}function qv(s,t,e,n,i){const a=s.player,r=Math.atan2(i,n),o=s.scale.damage,l=(h,u,f,d,p,x,m,g=0)=>{s.world.beyond(u,f)>0||s.zones.push({kind:h,x:u,y:f,z:s.world.heightAt(u,f),r:d,age:0,delay:p,life:x,hostile:!0,damage:m*o,every:g,tick:0,knockback:0,source:null})},c=(h,u,f)=>{for(const d of s.units)if(d.targetable)for(let p=0;p<h;p++){const x=Math.random()*Ys,m=p===0?0:90+Math.random()*u;f(d.player.x+(p===0?d.runX*.45:Math.cos(x)*m),d.player.y+(p===0?d.runY*.45:Math.sin(x)*m),p)}};switch(e.type){case"ring":{const h=Math.random()*Ys;for(let u=0;u<e.count;u++)$c(s,t,h+u/e.count*Ys,e.speed,e.damage);s.hooks.sound("enemyShot",t.x,t.y);break}case"fan":for(let h=0;h<e.count;h++)$c(s,t,r+(h/(e.count-1)-.5)*e.spread,e.speed,e.damage);s.hooks.sound("enemyShot",t.x,t.y);break;case"spiral":t.volley=e.count,t.volleyTimer=0,t.spin=r;break;case"meteors":c(e.count,420,(h,u,f)=>l("meteor",h,u,e.r,1.1+f*.12,.3,e.damage)),s.hooks.sound("chargeUp",t.x,t.y);break;case"pools":c(e.count,380,(h,u)=>l("fire",h,u,e.r,1,e.life,e.damage,.5)),s.hooks.sound("chargeUp",t.x,t.y);break;case"spikes":for(let h=0;h<e.lines;h++){const u=r+(h-(e.lines-1)/2)*.42;for(let f=0;f<11;f++){const d=t.r+40+f*78;l("spike",t.x+Math.cos(u)*d,t.y+Math.sin(u)*d,50,.55+f*.05,.7,e.damage)}}s.hooks.sound("chargeUp",t.x,t.y);break;case"quake":for(let h=0;h<e.rings;h++){const u=t.r+60+h*125,f=Math.ceil(u*Ys/105);for(let d=0;d<f;d++)l("spike",t.x+Math.cos(d/f*Ys)*u,t.y+Math.sin(d/f*Ys)*u,50,.6+h*.32,.6,e.damage)}s.hooks.sound("chargeUp",t.x,t.y);break;case"charge":t.phase="dash",t.phaseTimer=e.time,t.dirX=n,t.dirY=i,s.hooks.sound("quake",t.x,t.y);break;case"summon":s.brood(t,e.kind,e.count);break;case"blink":{const h=s.blinkSpot(e.distance);if(!h)break;t.phase="blink",t.phaseTimer=.6,t.dirX=h.x,t.dirY=h.y,s.blinkMark(h.x,h.y),s.hooks.sound("blink",a.x,a.y);break}}}const hr=q.thirdPerson,Hi=hr.stageClock,Gs=hr.bossShrine,Yd=["idle","calling","fight","open","leaving"];class Yv{constructor(t){_(this,"stage");_(this,"time",0);_(this,"altar",null);_(this,"won",!1);_(this,"due",[]);_(this,"extraBosses",0);_(this,"bosses",[]);_(this,"contractClock",0);_(this,"wonAge",0);this.sim=t,this.stage=t.world.stage}begin(){const t=this.stage=this.sim.world.stage;this.time=0,this.bosses=[],this.extraBosses=0,this.altar=null,this.contractClock=0,this.due=t.final?[]:[...Hi.minis.map((e,n)=>({at:e,kind:"mini",name:t.minis[n%t.minis.length],warned:!1})),...Hi.swarms.map(e=>({at:e,kind:"swarm",name:"",warned:!1})),{at:Hi.reapers.at,kind:"reapers",name:"",warned:!1}].sort((e,n)=>e.at-n.at)}place(){const t=this.sim;if(this.stage.final)return;const e=t.world,{x:n,y:i}=t.player;let a=null,r=0;for(let o=0;o<3e3;o++){const l=Math.random()*Bn,c=Math.random()*Bn,h=Math.hypot(l-n,c-i);if(e.beyond(l,c)>-420||a&&h<=r)continue;const u=e.heightAt(l,c);if(t.shrines.openAround(t,l,c,u)&&(a={x:l,y:c,z:u,phase:"idle",age:0},r=h,h>Gs.minDistance))break}this.altar=a}get next(){const t=this.stage.final?void 0:Zv().find(e=>e.at>this.time);return t?{kind:t.kind,in:t.at-this.time}:null}get reaping(){return!this.stage.final&&this.time>=Hi.reapers.at}usable(t){const e=this.altar;if(!e||e.phase!=="idle"&&e.phase!=="open")return null;const n=t.player;return Math.hypot(n.x-e.x,n.y-e.y)<Gs.useRadius&&Math.abs(t.pz-e.z)<90?e:null}use(){var e,n;const t=this.usable(this.sim.me);return!t||!this.sim.me.targetable?!1:(t.phase=t.phase==="idle"?"calling":"leaving",t.age=0,t.phase==="calling"?((n=(e=this.sim.hooks).banner)==null||n.call(e,`${we[this.stage.boss].name}${this.times} AWAKENS`,Gs.callTime,"#ff4a6a"),this.sim.hooks.sound("bossWarning")):this.sim.hooks.sound("portal",t.x,t.y),!0)}get leaving(){var t;return((t=this.altar)==null?void 0:t.phase)==="leaving"&&this.altar.age>=Gs.leaveTime&&!this.sim.units.some(e=>e.busy)}get finished(){return this.won&&this.wonAge>3.5}update(t){var i,a,r,o,l,c;const e=this.sim,n=e.hooks;if(this.time+=t,this.won&&(this.wonAge+=t),this.altar&&(this.altar.age+=t),this.won||((i=this.altar)==null?void 0:i.phase)==="leaving")for(const h of e.units)h.player.invuln=Math.max(h.player.invuln,.3);if(this.stage.final){const h=Hi.finalBossAt;this.time>=h&&this.time-t<h?this.callBoss(e.player.x,e.player.y,900):this.time>=1&&this.time-t<1&&((a=n.banner)==null||a.call(n,`${we[this.stage.boss].name} RISES`,h-1,"#ff4a6a"),n.sound("bossWarning"));return}((r=this.altar)==null?void 0:r.phase)==="calling"&&this.altar.age>=Gs.callTime&&(this.altar.phase="fight",this.altar.age=0,this.callBoss(this.altar.x,this.altar.y,Gs.bossDistance));for(const h of this.due)if(!h.warned&&this.time>=h.at-Hi.warning){h.warned=!0;const u=h.kind==="mini"?`${we[h.name].name}${this.times} IS COMING`:h.kind==="swarm"?"A SWARM IS COMING":"THE REAPERS ARE COMING";(o=n.banner)==null||o.call(n,u,Hi.warning,h.kind==="reapers"?"#c58aff":"#ff5a3a"),n.sound(h.kind==="mini"?"bossWarning":h.kind==="swarm"?"horde":"reaper")}for(;this.due.length>0&&this.time>=this.due[0].at;){const h=this.due[0];if(h.kind==="mini"){for(h.left??(h.left=1+this.extraBosses);h.left>0&&this.spawnBig(h.name);)h.left--;if(h.left>0)break}this.due.shift(),h.kind==="swarm"?(e.startHorde(),(l=n.banner)==null||l.call(n,"SWARM!",1.5,"#ff3b2a")):h.kind==="reapers"&&((c=n.banner)==null||c.call(n,"THE FINAL SWARM: GET OUT",4,"#c58aff"),n.sound("reaper"))}if(e.units.some(h=>h.player.stacks("osserys_contract")>0)&&(this.contractClock+=t,this.contractClock>=q.items.effects.osseryBossInterval)){const h=this.stage.minis;this.spawnBig(h[Math.floor(Math.random()*h.length)])&&(this.contractClock=0,n.sound("bossWarning"))}}get times(){return this.extraBosses>0?` x${this.extraBosses+1}`:""}spawnBig(t){const e=this.sim.ringPoint();return e?(this.sim.spawnBoss(t,e.x,e.y).rising=hr.pursuit.riseTime,!0):!1}callBoss(t,e,n){const i=1+this.extraBosses;for(let a=0;a<i;a++)this.raise(t,e,n,a/i*Math.PI*2)}raise(t,e,n,i){const a=this.sim,r=a.world;let o={x:t,y:e};for(let c=0;c<60;c++){const h=i+c*2.4%(Math.PI*2),u=n*(1-c/60*.6),f=t+Math.cos(h)*u,d=e+Math.sin(h)*u;if(!(r.beyond(f,d)>-120||r.wall(f,d,60,r.heightAt(f,d),hr.movement.stepHeight))){o={x:f,y:d};break}}const l=a.spawnBoss(this.stage.boss,o.x,o.y);l.rising=hr.pursuit.riseTime,this.bosses.push(l),a.blasts.push({x:o.x,y:o.y,z:l.z,r:260,age:0,kind:"quake"}),a.hooks.sound("quake",o.x,o.y)}bossDown(t){var a,r,o,l,c,h;const e=this.sim;if(!En(t.kind))return;const n=we[t.kind].name;e.hooks.sound("bossDeath",t.x,t.y),e.blasts.push({x:t.x,y:t.y,z:t.z,r:t.r*3,age:0,kind:"shroom"});const i=this.bosses.includes(t);if(this.bosses=this.bosses.filter(u=>u!==t),!i||this.bosses.length>0){(r=(a=e.hooks).banner)==null||r.call(a,i?`${n} IS DEAD · ${this.bosses.length} LEFT`:`${n} IS DEAD`,2.5,"#ff9a3a");return}e.threatLevel++,e.clearField();for(const u of e.units)u.down&&e.standUp(u);if(this.stage.final){this.won=!0,(l=(o=e.hooks).banner)==null||l.call(o,`${n} IS DEAD`,5,"#ffd24a");return}(h=(c=e.hooks).banner)==null||h.call(c,`${n} IS DEAD · THE PORTAL IS OPEN`,4,"#ffd24a"),e.hooks.sound("portal"),this.altar&&(this.altar.phase="open",this.altar.age=0)}locate(t){const e=this.altar;if(!e)return;const n=t.player,i=n.x-e.x,a=n.y-e.y,r=Math.hypot(i,a),o=Gs.pillarRadius+n.radius;if(r>=o||t.pz>e.z+130||t.pz<e.z-60)return;const l=r>.001?o/r:0;n.x=e.x+(l?i*l:o),n.y=e.y+a*l}}function Zv(){return[...Hi.minis.map(s=>({at:s,kind:"mini"})),...Hi.swarms.map(s=>({at:s,kind:"swarm"})),{at:Hi.reapers.at,kind:"reapers"}].sort((s,t)=>s.at-t.at)}const Sn=q.thirdPerson.map,Kv=Bn,Jv=Jo,Qv=q.thirdPerson.movement.enemyLeap.height,eo=q.thirdPerson.movement.enemyClimb,jv=Math.SQRT2,_a=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],t_=40;class Zd{constructor(t,e){_(this,"cell",Sn.navCellSize);_(this,"cols",Math.ceil(Kv/Sn.navCellSize));_(this,"rows",Math.ceil(Jv/Sn.navCellSize));_(this,"height");_(this,"blocked");_(this,"dist");_(this,"heap");_(this,"heapKey");_(this,"heapSize",0);_(this,"seedSeen",new Uint8Array(49));_(this,"seedQueue",new Int32Array(49));_(this,"timer",0);_(this,"originCell",-1);_(this,"originZ",-1);_(this,"dirty",!1);this.world=t;const n=this.cols*this.rows;this.height=(e==null?void 0:e.height)??new Float32Array(n),this.blocked=(e==null?void 0:e.blocked)??new Uint8Array(n),this.dist=new Float32Array(n).fill(1/0),this.heap=new Int32Array(n*8),this.heapKey=new Float32Array(n*8),e||this.sample()}refresh(){this.sample(),this.dirty=!0}sample(){const t=Sn.navMargin,e=Sn.navClimb;for(let n=0;n<this.rows;n++)for(let i=0;i<this.cols;i++){const a=(i+.5)*this.cell,r=(n+.5)*this.cell,o=n*this.cols+i,l=this.world.heightAt(a,r);this.height[o]=l,this.blocked[o]=this.world.wall(a,r,t,l,e)?1:0}}cellOf(t,e){const n=Math.min(this.cols-1,Math.max(0,Math.floor(t/this.cell)));return Math.min(this.rows-1,Math.max(0,Math.floor(e/this.cell)))*this.cols+n}update(t,e,n,i,a=!1){if(this.timer-=t,!a&&this.timer>0)return;this.timer=Sn.navUpdateInterval;const r=this.cellOf(e,n);!a&&!this.dirty&&r===this.originCell&&Math.abs(i-this.originZ)<5||(this.dirty=!1,this.originCell=r,this.originZ=i,this.rebuild(e,n,i))}rebuild(t,e,n,i=!1){const{cols:a,rows:r,dist:o,blocked:l,height:c}=this,h=Sn.navClimb;o.fill(1/0),this.heapSize=0;const u=Math.floor(t/this.cell),f=Math.floor(e/this.cell),d=3,p=2*d+1,x=this.seedSeen.fill(0),m=this.seedQueue;let g=0,M=0;for(m[M++]=d*p+d,x[d*p+d]=1;g<M;){const v=m[g++],S=v%p,D=(v-S)/p;for(const[L,w]of _a){if(L!==0&&w!==0)continue;const R=S+L,k=D+w;if(R<0||k<0||R>=p||k>=p)continue;const P=u+R-d,I=f+k-d,U=k*p+R;x[U]||P<0||I<0||P>=a||I>=r||l[I*a+P]||(x[U]=1,m[M++]=U)}}const y=i||M<=1,b=i?d+2:d;for(let v=-b;v<=b;v++)for(let S=-b;S<=b;S++){const D=u+S,L=f+v;if(D<0||L<0||D>=a||L>=r)continue;const w=L*a+D;if(!y&&!x[(v+d)*p+S+d]||l[w]&&!(S===0&&v===0))continue;const R=c[w];if(R>n+h+1)continue;const k=R<n-h;if(k&&n-R>Qv-5)continue;const P=Math.hypot((D+.5)*this.cell-t,(L+.5)*this.cell-e)/this.cell+(k?(i?4:t_)*Math.min(1,(n-R)/160):0);P<o[w]&&(o[w]=P,this.push(w,P))}const A=this.heapKey;let T=0;for(;this.heapSize>0;){const v=A[0],S=this.pop();if(v>o[S])continue;if(T++,v>Sn.navRange)break;const D=S%a,L=(S-D)/a,w=c[S],R=D>0&&!l[S-1]&&w-c[S-1]<=h,k=D<a-1&&!l[S+1]&&w-c[S+1]<=h,P=L>0&&!l[S-a]&&w-c[S-a]<=h,I=L<r-1&&!l[S+a]&&w-c[S+a]<=h,U=v+1;R&&U<o[S-1]&&(o[S-1]=U,this.push(S-1,U)),k&&U<o[S+1]&&(o[S+1]=U,this.push(S+1,U)),P&&U<o[S-a]&&(o[S-a]=U,this.push(S-a,U)),I&&U<o[S+a]&&(o[S+a]=U,this.push(S+a,U));const B=v+jv;let W;R&&P&&!l[W=S-a-1]&&w-c[W]<=h&&B<o[W]&&(o[W]=B,this.push(W,B)),k&&P&&!l[W=S-a+1]&&w-c[W]<=h&&B<o[W]&&(o[W]=B,this.push(W,B)),R&&I&&!l[W=S+a-1]&&w-c[W]<=h&&B<o[W]&&(o[W]=B,this.push(W,B)),k&&I&&!l[W=S+a+1]&&w-c[W]<=h&&B<o[W]&&(o[W]=B,this.push(W,B));for(const[G,K]of _a){if(G!==0&&K!==0)continue;const tt=D+G*2,St=L+K*2;if(tt<0||St<0||tt>=a||St>=r)continue;const Rt=St*a+tt;v+2<o[Rt]&&l[S+G+K*a]&&!l[Rt]&&c[Rt]-w>h&&c[S+G+K*a]<=c[Rt]+1&&(o[Rt]=v+2,this.push(Rt,v+2));const Q=S+G+K*a,dt=w-c[Rt];if(dt>h&&dt<=eo.maxHeight&&!l[S]&&!l[Rt]&&l[Q]&&c[Q]<=c[Rt]+h){const Tt=v+2+dt*eo.cost;Tt<o[Rt]&&(o[Rt]=Tt,this.push(Rt,Tt))}}}!i&&T<300&&this.rebuild(t,e,n,!0)}direction(t,e,n,i,a,r){r.climb=0;const o=i-t,l=a-e,c=Math.hypot(o,l)||1,h=this.cellOf(t,e),u=Math.abs(this.height[h]-n)<=Sn.navClimb,f=u?this.dist[h]:1/0;if(Number.isFinite(f)&&f*this.cell<=c*1.1+this.cell*1.5&&this.clearAhead(t,e,n,o/c,l/c,Math.min(c,this.cell*5))){r.x=o/c,r.y=l/c;return}const d=this.cols,p=h%d,x=h/d|0,m=n;let g=f,M=0,y=0;for(const[v,S]of _a){const D=p+v,L=x+S;if(D<0||L<0||D>=d||L>=this.rows)continue;const w=L*d+D;if(this.height[w]-m>Sn.navClimb)continue;if(v!==0&&S!==0){const k=h+v,P=h+S*d;if(this.blocked[k]||this.blocked[P]||this.height[k]-m>Sn.navClimb||this.height[P]-m>Sn.navClimb)continue}const R=this.dist[w];R<g&&(g=R,M=v,y=S)}if(u)for(const[v,S]of _a){if(v!==0&&S!==0)continue;const D=p+v*2,L=x+S*2;if(D<0||L<0||D>=d||L>=this.rows)continue;const w=L*d+D,R=h+v+S*d;!this.blocked[R]||this.height[R]>n+1||n-this.height[w]<=Sn.navClimb||this.dist[w]<g&&(g=this.dist[w],M=v*2,y=S*2)}for(const[v,S]of _a)if(!(v!==0&&S!==0))for(let D=1;D<=2;D++){const L=p+v*D,w=x+S*D;if(L<0||w<0||L>=d||w>=this.rows)break;const R=w*d+L,k=this.height[R]-n;if(k<=Sn.navClimb)continue;const P=D===1?h:h+v+S*d;if(this.blocked[R]||!this.blocked[P]||k>eo.maxHeight)break;const I=this.dist[R]+k*eo.cost;I<g&&(g=I,M=v*D,y=S*D,r.climb=this.height[R]);break}if(g===1/0||M===0&&y===0){r.x=o/c,r.y=l/c;return}const b=(p+M+.5)*this.cell-t,A=(x+y+.5)*this.cell-e,T=Math.hypot(b,A)||1;r.x=b/T,r.y=A/T}clearAhead(t,e,n,i,a,r){const o=this.cell/2;for(let l=o;l<=r;l+=o){const c=this.cellOf(t+i*l,e+a*l);if(this.blocked[c]||this.height[c]-n>Sn.navClimb)return!1}return!0}walkableFrom(t,e){const{cols:n,rows:i,blocked:a,height:r}=this,o=Sn.navClimb,l=new Uint8Array(n*i),c=new Int32Array(n*i);let h=0,u=0;const f=this.cellOf(t,e);for(l[f]=1,c[u++]=f;h<u;){const d=c[h++],p=d%n,x=(d-p)/n,m=r[d];for(const[g,M]of _a){if(g!==0&&M!==0)continue;const y=p+g,b=x+M;if(y<0||b<0||y>=n||b>=i)continue;const A=b*n+y;l[A]||a[A]||r[A]-m>o||(l[A]=1,c[u++]=A)}}return l}reachable(t,e){const n=this.cellOf(t,e);return!this.blocked[n]&&Number.isFinite(this.dist[n])}push(t,e){if(this.heapSize>=this.heap.length)return;let n=this.heapSize++;for(;n>0;){const i=n-1>>1;if(this.heapKey[i]<=e)break;this.heap[n]=this.heap[i],this.heapKey[n]=this.heapKey[i],n=i}this.heap[n]=t,this.heapKey[n]=e}pop(){const t=this.heap[0],e=--this.heapSize,n=this.heap[e],i=this.heapKey[e];let a=0;for(;;){let r=2*a+1;if(r>=e||(r+1<e&&this.heapKey[r+1]<this.heapKey[r]&&r++,this.heapKey[r]>=i))break;this.heap[a]=this.heap[r],this.heapKey[a]=this.heapKey[r],a=r}return this.heap[a]=n,this.heapKey[a]=i,t}}const Ri=28,no=.5;class di{constructor(){_(this,"level",1);_(this,"stats");_(this,"owner");_(this,"damageDone",0);_(this,"kills",0);_(this,"acquiredAt",0);_(this,"buckets",[]);_(this,"hostDps",null);_(this,"timer",.3)}record(t,e){this.damageDone+=t;const n=Math.floor(e/no),i=this.buckets[this.buckets.length-1];i&&i.idx===n?i.dmg+=t:this.buckets.push({idx:n,dmg:t});const a=n-Math.ceil(q.damageStats.dpsWindow/no);for(;this.buckets.length&&this.buckets[0].idx<=a;)this.buckets.shift()}currentDps(t){if(this.hostDps!==null)return this.hostDps;const e=q.damageStats.dpsWindow,n=Math.floor(t/no)-Math.ceil(e/no);let i=0;for(const a of this.buckets)a.idx>n&&(i+=a.dmg);return i/Math.min(e,Math.max(1,t-this.acquiredAt))}resetCooldown(){this.timer=0}}function aa(s){return Math.max(0,Math.floor(s.stats.area*q.thirdPerson.sizePunch+Math.random()))}function Sr(s,t,e,n,i,a,r){const o=Math.hypot(n-s,i-t,a-e)||1;return{vx:(n-s)/o*r,vy:(i-t)/o*r,vz:(a-e)/o*r}}function Kd(s,t,e,n,i,a,r,o){return{vx:(n-s)/r,vy:(i-t)/r,vz:(a-e)/r+o*r/2}}const Qt=q.thirdPerson.extraWeapons,Ho=1500;function Is(s,t,e,n,i,a,r,o={}){const l=t.player;t.bullets.push({kind:e,x:l.x,y:l.y,z:t.pz+Ri,...n,r:a*l.areaMult,size:l.areaMult,damage:l.rollDamage(i),crit:l.lastCrit,pierce:0,life:r,knockback:0,hit:[],source:s,dead:!1,...o})}function jo(s,t){return{vx:s.vx*Math.cos(t)-s.vy*Math.sin(t),vy:s.vx*Math.sin(t)+s.vy*Math.cos(t),vz:s.vz}}class Pi extends di{update(t,e){if(this.timer-=t,!(this.timer>0)){if(!this.fire(e)){this.timer=.05;return}this.timer=e.player.cooldownFor(this.cooldown),e.fired()}}}class e_ extends Pi{constructor(){super(...arguments);_(this,"id","axe")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestVisible(Qt.axe.range);if(!i)return!1;const a=e.pz+Ri,r=Math.hypot(i.x-n.x,i.y-n.y)||1,o=Math.max(1.25,200/r),l=Kd(n.x,n.y,a,n.x+(i.x-n.x)*o,n.y+(i.y-n.y)*o,i.z+6,Qt.axe.flight,Ho),c=this.s.axes+n.extraProjectiles;for(let h=0;h<c;h++)Is(this,e,"axe",jo(l,(h-(c-1)/2)*.32),this.s.damage,Qt.axe.projectileRadius,3,{pierce:999,gravity:Ho,knockback:Qt.axe.knockback});return e.hooks.sound("whoosh"),!0}}class n_ extends Pi{constructor(){super(...arguments);_(this,"id","knives")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=Qt.knives.speed*n.projectileSpeedMult,a=e.nearestEnemy(n.x,n.y,Qt.knives.speed*Qt.knives.lifetime,void 0,e.pz,90);if(!a)return!1;const r=this.s.knives+n.extraProjectiles*2,o=Math.atan2(a.y-n.y,a.x-n.x);for(let l=0;l<r;l++){const c=o+l/r*Math.PI*2;Is(this,e,"knife",{vx:Math.cos(c)*i,vy:Math.sin(c)*i,vz:0},this.s.damage,Qt.knives.projectileRadius,Qt.knives.lifetime,{pierce:this.s.pierce+n.extraPierce+aa(n),knockback:Qt.knives.knockback})}return e.hooks.sound("blade"),!0}}class i_ extends Pi{constructor(){super(...arguments);_(this,"id","fireball")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestVisible(Qt.fireball.range);if(!i)return!1;const a=Sr(n.x,n.y,e.pz+Ri,i.x,i.y,i.z+i.r,Qt.fireball.speed*n.projectileSpeedMult),r=this.s.balls+n.extraProjectiles,o=this.s.damage,l=this.s.radius*n.areaMult;for(let c=0;c<r;c++)Is(this,e,"fireball",jo(a,(c-(r-1)/2)*Qt.fireball.spreadAngle),0,Qt.fireball.projectileRadius,Qt.fireball.range/Qt.fireball.speed,{burst:h=>e.explode(h.x,h.y,h.z-12,l,o,Qt.fireball.knockback,this,"fire")});return e.hooks.sound("torch"),!0}}class s_ extends Pi{constructor(){super(...arguments);_(this,"id","ice")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestVisible(Qt.ice.range);if(!i)return!1;const a=Qt.ice.speed*n.projectileSpeedMult,r=Sr(n.x,n.y,e.pz+Ri,i.x,i.y,i.z+i.r,a),o=this.s.shards+n.extraProjectiles;for(let l=0;l<o;l++){const c=.85+Math.random()*.3,h=jo(r,(l-(o-1)/2)*Qt.ice.spreadAngle);Is(this,e,"ice",{vx:h.vx*c,vy:h.vy*c,vz:h.vz*c},this.s.damage,Qt.ice.projectileRadius,Qt.ice.range*1.1/a,{pierce:this.s.pierce+n.extraPierce+aa(n),knockback:Qt.ice.knockback,chill:Qt.ice.chillTime*n.durationMult})}return e.hooks.sound("ice"),!0}}class a_ extends Pi{constructor(){super(...arguments);_(this,"id","meteor")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.enemiesNear(n.x,n.y,Qt.meteor.range,e.pz,300);if(i.length===0)return!1;const a=this.s.radius*n.areaMult,r=this.s.meteors+n.extraProjectiles,o=[];for(let l=0;l<r;l++){let c=i[Math.floor(Math.random()*i.length)],h=-1;for(let u=0;u<8;u++){const f=i[Math.floor(Math.random()*i.length)];let d=0;for(const p of i)(p.x-f.x)**2+(p.y-f.y)**2<a*a&&(d+=p.kind==="boss"?5:1);o.some(p=>(p.x-f.x)**2+(p.y-f.y)**2<a*a)&&(d*=.2),d>h&&(h=d,c=f)}o.push(c),e.zones.push({kind:"meteor",x:c.x,y:c.y,z:e.world.heightAt(c.x,c.y,c.z+40),r:a,age:0,delay:Qt.meteor.fall+l*.12,life:.1,hostile:!1,damage:this.s.damage*(l<this.s.meteors?1:q.thirdPerson.extraShotDamage.meteor),every:0,tick:0,knockback:Qt.meteor.knockback,source:this})}return e.hooks.sound("whoosh"),!0}}class r_ extends Pi{constructor(){super(...arguments);_(this,"id","flask")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.enemiesNear(n.x,n.y,Qt.flask.range,e.pz,200);if(i.length===0)return!1;const{s:a}=this,r=a.damage,o=a.radius*n.areaMult,l=a.duration*n.durationMult;for(let c=0;c<a.flasks+n.extraProjectiles;c++){const h=i[Math.floor(Math.random()*i.length)],u=Kd(n.x,n.y,e.pz+Ri,h.x,h.y,h.z,Qt.flask.flight,Ho);Is(this,e,"flask",u,0,Qt.flask.projectileRadius,2,{gravity:Ho,burst:f=>{e.zones.push({kind:"poison",x:f.x,y:f.y,z:e.world.heightAt(f.x,f.y,f.z+20),r:o,age:0,delay:0,life:l,hostile:!1,damage:r,every:Qt.flask.tickInterval,tick:0,knockback:0,source:this}),e.hooks.sound("splash",f.x,f.y)}})}return e.hooks.sound("whoosh"),!0}}class o_ extends Pi{constructor(){super(...arguments);_(this,"id","tornado")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestEnemy(n.x,n.y,Qt.tornado.range,void 0,e.pz,200);if(!i)return!1;const a=Qt.tornado.speed*n.projectileSpeedMult,r=Math.atan2(i.y-n.y,i.x-n.x),o=this.s.tornadoes+n.extraProjectiles;for(let l=0;l<o;l++){const c=r+(l-(o-1)/2)*.7;Is(this,e,"tornado",{vx:Math.cos(c)*a,vy:Math.sin(c)*a,vz:0},this.s.damage,this.s.radius,this.s.duration*n.durationMult,{z:e.floorZ+4,size:this.s.radius*n.areaMult/46,pierce:1e9,knockback:Qt.tornado.knockback,rehit:Qt.tornado.tickInterval})}return e.hooks.sound("whoosh"),!0}}function Jd(s,t,e,n,i,a,r,o=0){const l=t.player,c=a.range*l.areaMult,h=Math.min(Math.PI,a.arc*Math.PI/360);for(const u of t.enemiesNear(l.x,l.y,c,t.pz,80)){const f=u.x-l.x,d=u.y-l.y,p=Math.hypot(f,d)||1,x=Math.atan2(d,f)-n;if(Math.abs(Math.atan2(Math.sin(x),Math.cos(x)))>h+Math.asin(Math.min(1,u.r/p)))continue;let m=l.rollDamage(a.damage),g=l.lastCrit;!g&&Math.random()<o&&(g=!0,m*=q.stats.critMultiplier+l.stats.critDamage),t.hit(u,m,f/p,d/p,r,s,g)}t.slashes.push({kind:e,unit:t.me.id,angle:n,half:h,r:c,dir:i,age:0}),t.fired()}function qc(s,t){const e=s.player,n=s.nearestEnemy(e.x,e.y,t*e.areaMult+30,void 0,s.pz,80);return n&&Math.atan2(n.y-e.y,n.x-e.x)}class l_ extends Pi{constructor(e){super();_(this,"left",0);_(this,"total",1);_(this,"wait",0);_(this,"dir",1);this.id=e}get s(){return this.stats}get cooldown(){return this.s.cooldown}update(e,n){this.left>0&&(this.wait-=e)<=0&&this.sweep(n),super.update(e,n)}fire(e){return qc(e,this.s.range)===null?!1:(this.total=this.left=this.s.sweeps+e.player.extraProjectiles,this.sweep(e),!0)}sweep(e){const n=e.player;this.left--,this.wait=Math.min(Qt[this.id].followUp,n.cooldownFor(this.s.cooldown)*.9/this.total),this.dir=-this.dir,Jd(this,e,this.id,qc(e,this.s.range)??Math.atan2(n.facingY,n.facingX),this.dir,this.s,Qt[this.id].knockback),e.hooks.sound("whoosh")}}class c_ extends Pi{constructor(){super(...arguments);_(this,"id","katana");_(this,"cuts",0)}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=Qt.katana,a=qc(e,this.s.range);if(a===null)return!1;if(this.cuts++,Jd(this,e,"katana",a,this.cuts%2?1:-1,this.s,i.knockback,this.s.crit/100),e.hooks.sound("blade"),this.cuts%i.waveEvery===0){const r=this.s.waves+n.extraProjectiles,o=i.waveSpeed*n.projectileSpeedMult;for(let l=0;l<r;l++){const c=a+(l-(r-1)/2)*i.spreadAngle;Is(this,e,"wave",{vx:Math.cos(c)*o,vy:Math.sin(c)*o,vz:0},this.s.damage*i.waveDamage,i.waveRadius,i.waveLife*n.durationMult,{pierce:999,knockback:i.knockback})}e.hooks.sound("whoosh")}return!0}}class h_ extends di{constructor(){super(...arguments);_(this,"id","revolver");_(this,"loaded",0);_(this,"full",1);_(this,"empty",!0)}resetCooldown(){super.resetCooldown(),this.empty=!0}update(e,n){if(this.timer-=e,this.timer>0)return;const i=n.player,a=Qt.revolver,r=this.stats;this.empty&&(this.loaded=this.full=r.shots+i.extraProjectiles,this.empty=!1);const o=n.nearestVisible(r.range);if(!o){this.timer=.05;return}const l=Sr(i.x,i.y,n.pz+Ri,o.x,o.y,o.z+o.r,r.speed*i.projectileSpeedMult);Is(this,n,"slug",jo(l,(Math.random()-.5)*2*a.stray),r.damage,a.projectileRadius,r.range*1.15/r.speed,{pierce:r.pierce+i.extraPierce+aa(i),knockback:a.knockback}),n.fired(),n.hooks.sound("gun"),this.empty=--this.loaded<=0,this.timer=i.cooldownFor(this.empty?r.cooldown:a.burst/this.full)}}class u_ extends Pi{constructor(){super(...arguments);_(this,"id","spikes")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=Qt.spikes,a=e.nearestEnemy(n.x,n.y,i.range,void 0,e.pz,120);if(!a)return!1;const r=Math.atan2(a.y-n.y,a.x-n.x),o=this.s.lines+n.extraProjectiles,l=n.areaMult;for(let c=0;c<o;c++){const h=r+(c-(o-1)/2)*i.spreadAngle;for(let u=0;u<this.s.spikes;u++){const f=50+(u+.5)*i.spacing*l,d=n.x+Math.cos(h)*f+(Math.random()-.5)*14,p=n.y+Math.sin(h)*f+(Math.random()-.5)*14;e.zones.push({kind:"spike",x:d,y:p,z:e.world.heightAt(d,p,e.pz+90),r:i.radius*l*(.85+u/this.s.spikes*.4),age:0,delay:.05+u*i.ripple,life:.65,hostile:!1,damage:this.s.damage,every:0,tick:0,knockback:i.knockback,source:this})}}return!0}}class f_ extends di{constructor(){super(...arguments);_(this,"id","embers");_(this,"lastX",NaN);_(this,"lastY",NaN)}update(e,n){const i=n.player,a=this.stats;Math.hypot(i.x-this.lastX,i.y-this.lastY)<Qt.embers.spacing||!n.grounded||(this.lastX=i.x,this.lastY=i.y,n.zones.push({kind:"fire",x:i.x,y:i.y,z:n.floorZ,r:a.radius*i.areaMult,age:0,delay:0,life:a.duration*i.durationMult,hostile:!1,damage:a.damage,every:Qt.embers.tickInterval*i.cooldownMult,tick:0,knockback:0,source:this}))}}class d_ extends Pi{constructor(){super(...arguments);_(this,"id","singularity")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=q.weapons.singularity,a=e.nearestVisible(i.range);if(!a)return!1;const{s:r}=this,o=[a],l=n.extraProjectiles>0?e.enemiesNear(n.x,n.y,i.range,e.pz,200):[];for(let c=0;c<n.extraProjectiles&&l.length>0;c++){const h=f=>Math.min(...o.map(d=>Math.hypot(d.x-f.x,d.y-f.y)));let u=l[0];for(let f=0;f<8;f++){const d=l[Math.floor(Math.random()*l.length)];h(d)>h(u)&&(u=d)}o.push(u)}for(const c of o)e.zones.push({kind:"rift",x:c.x,y:c.y,z:e.world.heightAt(c.x,c.y,c.z+40),r:r.radius*n.areaMult,age:0,delay:.15,life:r.duration*n.durationMult,hostile:!1,damage:r.damage,every:i.tickInterval,tick:0,knockback:i.collapseKnockback,source:this,pull:r.pull,collapse:r.collapseDamage});return e.hooks.sound("singularity",a.x,a.y),!0}}function p_(s){switch(s){case"axe":return new e_;case"knives":return new n_;case"fireball":return new i_;case"ice":return new s_;case"meteor":return new a_;case"flask":return new r_;case"tornado":return new o_;case"scythe":case"sword":return new l_(s);case"katana":return new c_;case"revolver":return new h_;case"spikes":return new u_;case"embers":return new f_;case"singularity":return new d_;default:throw new Error(`No such weapon: ${s}`)}}const Ce=q.thirdPerson,Xe=q.items.effects,pe=Ce.movement,ci=pe.slide,Bl=Ce.map.jumpPads,_s=Ce.scaling,Vs=Ce.coop,Qn=Ce.pursuit,Ws=Bn,Xs=Jo,m_=20,g_=45,x_={x:0,y:0},M_=70,Hl=150;let v_=1,Gl=1;class __{constructor(t,e,n=Ci[0],i=[{id:0,name:"",hero:n}],a=0,r=!1){_(this,"units");_(this,"local");_(this,"me");_(this,"time",0);_(this,"kills",0);_(this,"enemies",[]);_(this,"gems",[]);_(this,"bullets",[]);_(this,"rings",[]);_(this,"bolts",[]);_(this,"shots",[]);_(this,"blasts",[]);_(this,"beams",[]);_(this,"zones",[]);_(this,"slashes",[]);_(this,"loot",new J2(this));_(this,"shrines",new j2(this));_(this,"landmarks",new N2(this));_(this,"run");_(this,"freezeTime",0);_(this,"nuking",!1);_(this,"chaining",!1);_(this,"grid",new kf(Ws,Xs,q.world.gridCellSize));_(this,"maxRadius",Math.max(...Qo.filter(t=>!En(t)).map(t=>we[t].radius))*Ce.enemyScale);_(this,"threatLevel",0);_(this,"boss",null);_(this,"hordeLeft",0);_(this,"hordeCount",0);_(this,"spawnAcc",0);_(this,"reaperAcc",0);_(this,"returns",0);_(this,"near",[]);_(this,"steer",{x:0,y:0,climb:0});this.hooks=t,this.world=e,this.replica=r,this.units=i.map(o=>new K2(o.id,o.name,o.hero)),this.local=this.units.find(o=>o.id===a)??this.units[0],this.me=this.local,this.run=new Yv(this);for(const o of this.units){this.me=o;const l=o.player;l.baseSpeed=Ce.playerSpeed,l.basePickupRadius=Ce.pickupRadius,l.hp=l.maxHp,this.addWeapon(o.hero.weapon)}this.settle()}enterStage(t){this.world=t;for(const e of[this.enemies,this.shots,this.bullets,this.gems,this.loot.coins])for(const n of e)n.dead=!0;for(const e of[this.enemies,this.shots,this.bullets,this.gems,this.rings,this.bolts,this.blasts,this.beams,this.zones,this.slashes,this.loot.coins,this.loot.medkits,this.loot.crates,this.loot.powerups,this.loot.chests,this.loot.pots,this.shrines.list,this.landmarks.list])e.length=0;this.grid.rebuild(this.enemies),this.boss=null,this.hordeLeft=0,this.spawnAcc=this.reaperAcc=0,this.freezeTime=0;for(const e of this.units){const n=e.player;e.down=!1,e.revive=0,n.hp=Math.min(n.maxHp,Math.max(0,n.hp)+n.maxHp*Ce.bossShrine.heal),n.invuln=2,e.echoes.length=0;for(const i of e.weapons)i instanceof za&&(i.runes.length=0)}this.settle()}settle(){const t=this.world;this.units.forEach((e,n)=>{this.me=e;const i=e.player;if(i.x=Ws/2,i.y=Xs/2,this.units.length>1){const a=n/this.units.length*Math.PI*2,r=i.x+Math.cos(a)*45,o=i.y+Math.sin(a)*45;t.wall(r,o,i.radius,t.heightAt(i.x,i.y),pe.stepHeight)||(i.x=r,i.y=o)}e.pz=t.heightAt(i.x,i.y),e.pvz=e.airVx=e.airVy=e.runX=e.runY=0,e.grounded=!0,e.sliding=e.slideCarry=!1,e.lastX=i.x,e.lastY=i.y,e.inside=null,e.nearChest=null,e.nearPot=null,e.nearMark=null,this.replica||(e.nav=new Zd(t,n>0?this.units[0].nav:void 0),e.nav.update(0,i.x,i.y,e.pz,!0))}),this.me=this.local,this.run.begin(),!this.replica&&(this.run.place(),!t.stage.final&&(this.loot.placeChests(this),this.shrines.place(this),this.landmarks.place(),this.loot.placePots(this)))}get player(){return this.me.player}get hero(){return this.me.hero}get nav(){return this.me.nav}get view(){return this.me.view}get pz(){return this.me.pz}set pz(t){this.me.pz=t}get pvz(){return this.me.pvz}set pvz(t){this.me.pvz=t}get grounded(){return this.me.grounded}set grounded(t){this.me.grounded=t}get heading(){return this.me.heading}set heading(t){this.me.heading=t}get sliding(){return this.me.sliding}set sliding(t){this.me.sliding=t}get weapons(){return this.me.weapons}get alive(){return this.units.filter(t=>!t.down)}get over(){return this.units.every(t=>t.down)}focusOf(t){if(!t.down)return t;let e=t,n=1/0;for(const i of this.units){if(i.down)continue;const a=(i.player.x-t.player.x)**2+(i.player.y-t.player.y)**2;a<n&&(n=a,e=i)}return e}as(t,e){const n=this.me;this.me=t;try{return e()}finally{this.me=n}}removeUnit(t){const e=this.units.findIndex(n=>n.id===t);e<0||this.units[e]===this.local||(this.units[e].down=!0,this.units.splice(e,1))}get crowd(){return 1+Vs.spawnPerPlayer*(this.units.length-1)}addWeapon(t){const e=ep(t);return e.acquiredAt=this.time,e.owner=this.me,this.weapons.push(e),e}weapon(t){return this.weapons.find(e=>e.id===t)}get floorZ(){const t=this.player;return this.grounded?this.pz:this.world.support(t.x,t.y,t.radius,this.pz,pe.stepHeight)}step(t,e,n,i=!1,a=!1){this.time+=t,this.freezeTime>0&&(this.freezeTime=Math.max(0,this.freezeTime-t));for(const r of this.units){this.me=r,r===this.local&&this.moveLocal(t,e,n,i,a);const o=1-Math.exp(-t/.8);r.runX+=((r.player.x-r.lastX)/t-r.runX)*o,r.runY+=((r.player.y-r.lastY)/t-r.runY)*o,r.lastX=r.player.x,r.lastY=r.player.y,r.down||(r.player.tickTimers(t,r.moving),r.nav.update(t,r.player.x,r.player.y,this.floorZ))}this.me=this.local,this.spawn(t),this.me=this.local,this.grid.rebuild(this.enemies),this.updateEnemies(t);for(const r of this.units)if(r.targetable){this.me=r;for(const o of r.weapons)o.update(t,this)}this.me=this.local,this.updateBullets(t),this.updateRings(t),this.updateShots(t),this.updateZones(t),this.ageEffects(t);for(const r of this.units)r.down||(this.me=r,this.updateItems(t));this.me=this.local,ns(this.enemies),this.findBoss(),this.updateGems(t),this.loot.update(t,this),this.shrines.update(t,this),this.updateDowned(t),this.me=this.local}findBoss(){this.boss=null;for(const t of this.enemies)!t.dead&&En(t.kind)&&(!this.boss||we[this.boss.kind].rank==="mini")&&(this.boss=t)}interact(){this.run.use()||this.landmarks.use()||(this.loot.nearChest?this.loot.tryOpenChest(this):this.loot.breakPot(this))}ageEffects(t){for(const e of this.blasts)e.age+=t;this.blasts=this.blasts.filter(e=>e.age<Qd);for(const e of this.beams)e.age+=t;this.beams=this.beams.filter(e=>e.age<jd);for(const e of this.bolts)e.age+=t;this.bolts=this.bolts.filter(e=>e.age<y_);for(const e of this.zones)e.age+=t;this.zones=this.zones.filter(e=>e.age<e.delay+e.life);for(const e of this.slashes)e.age+=t;this.slashes=this.slashes.filter(e=>e.age<tp);for(const e of this.units)e.attack=Math.max(0,e.attack-t/b_)}fired(){this.me.attack=1}explode(t,e,n,i,a,r,o,l,c=110){const h=o.owner.player;for(const u of this.enemiesNear(t,e,i,n,c)){const f=Math.hypot(u.x-t,u.y-e)||1;this.hit(u,h.rollDamage(a),(u.x-t)/f,(u.y-e)/f,r,o,h.lastCrit)}this.blasts.push({x:t,y:e,z:n,r:i,age:0,kind:l}),this.hooks.sound("explosion",t,e)}updateZones(t){for(const e of this.zones){if(e.age+t-e.delay<0)continue;const i=e.age<=e.delay;if(e.hostile){(i||e.every>0)&&this.zoneHurts(e,i,t);continue}const a=e.source;if(!a)continue;const r=a.owner.player;if(e.kind==="meteor"){i&&this.explode(e.x,e.y,e.z,e.r,e.damage,e.knockback,a,"fire",140);continue}if(e.pull){for(const o of this.enemiesNear(e.x,e.y,e.r*1.35,e.z,130)){const l=e.x-o.x,c=e.y-o.y,h=Math.hypot(l,c);if(h<12)continue;const u=e.pull*q.feel.knockbackDecay*t*(1-o.knockbackResist*.8);o.kx+=l/h*u,o.ky+=c/h*u}e.collapse&&e.age+t>=e.delay+e.life&&this.explode(e.x,e.y,e.z,e.r,e.collapse,e.knockback,a,"pull",130)}if(e.tick-=t,!!(i||e.every>0&&e.tick<=0)){e.tick=e.every;for(const o of this.enemiesNear(e.x,e.y,e.r,e.z,e.kind==="spike"?90:60)){const l=Math.hypot(o.x-e.x,o.y-e.y)||1;this.hit(o,r.rollDamage(e.damage),(o.x-e.x)/l,(o.y-e.y)/l,e.pull?0:e.knockback,a,r.lastCrit)}i&&e.kind==="spike"&&this.hooks.sound("quake",e.x,e.y)}}}zoneHurts(t,e,n){if(!(!e&&(t.tick-=n,t.tick>0))){t.tick=t.every;for(const i of this.units){const a=i.player,r=i.pz-t.z;(a.x-t.x)**2+(a.y-t.y)**2>(t.r+a.radius*.5)**2||r>55||r<-60||(this.me=i,this.hurtMe(t.damage))}this.me=this.local,e&&(t.kind==="meteor"&&this.blasts.push({x:t.x,y:t.y,z:t.z,r:t.r,age:0,kind:"fire"}),this.hooks.sound(t.kind==="meteor"?"explosion":"quake",t.x,t.y))}}updateDowned(t){var e,n;for(const i of this.units){this.me=i;const a=i.player;if(!i.down){if(a.hp>0||this.tryRevive())continue;i.down=!0,i.revive=0,i.sliding=!1,this.units.length>1&&((n=(e=this.hooks).banner)==null||n.call(e,`${i.name.toUpperCase()} IS DOWN`,2.5,"#ff5a3a"));continue}const r=this.units.filter(o=>o.targetable&&(o.player.x-a.x)**2+(o.player.y-a.y)**2<Vs.reviveRadius**2&&Math.abs(o.pz-i.pz)<80).length;i.revive=Us(i.revive+(r>0?r*t/Vs.reviveTime:-t/(Vs.reviveTime*2)),0,1),i.revive>=1&&this.standUp(i)}}standUp(t){var e,n;t.down=!1,t.revive=0,t.player.hp=t.player.maxHp*Vs.reviveHp,t.player.invuln=2,(n=(e=this.hooks).banner)==null||n.call(e,`${t.name.toUpperCase()} IS BACK`,1.5,"#9ad25a"),this.hooks.sound("revive",t.player.x,t.player.y)}moveLocal(t,e,n,i,a){const r=this.me,o=r.targetable;r.moving=o&&(e.x!==0||e.y!==0),this.movePlayer(t,o?e:x_,n,i&&o,a&&o)}moveCircle(t,e,n,i,a,r=pe.stepHeight){const o=this.world;if(n!==0){const l=Us(t.x+n,e,Ws-e);if(!o.wall(l,t.y,e,a,r))t.x=l;else{const c=Us(t.x+n*.4,e,Ws-e);o.wall(c,t.y,e,a,r)||(t.x=c)}}if(i!==0){const l=Us(t.y+i,e,Xs-e);if(!o.wall(t.x,l,e,a,r))t.y=l;else{const c=Us(t.y+i*.4,e,Xs-e);o.wall(t.x,c,e,a,r)||(t.y=c)}}}slopeAlong(t,e){const n=this.player,i=16,a=this.world.support(n.x+t*i,n.y+e*i,1,this.pz,pe.stepHeight),r=this.world.support(n.x-t*i,n.y-e*i,1,this.pz,pe.stepHeight);return Math.abs(a-this.pz)>pe.stepHeight||Math.abs(r-this.pz)>pe.stepHeight?0:(a-r)/(2*i)}checkPads(){const t=this.player;for(const e of this.world.pads){if((e.x-t.x)**2+(e.y-t.y)**2>Bl.radius**2||Math.abs(this.pz-e.z)>30)continue;const n=pe.gravity;this.pvz=Math.sqrt(2*n*(e.rise+Bl.overshoot));const i=this.pvz/n-Math.sqrt(2*(Bl.overshoot-15)/n),a=(t.x-e.x)*e.dx+(t.y-e.y)*e.dy,r=(e.distance-a-t.radius)/i;this.me.airVx=e.dx*r,this.me.airVy=e.dy*r,this.me.launchTime=i+.1,this.grounded=!1,this.sliding=!1,this.me.slideCarry=!1,this.me.coyote=0,this.hooks.sound("shrine");return}}endSlide(){this.sliding=!1,this.me.slideCooldown=ci.cooldown}updateSlide(t,e,n,i){const a=this.player.speed;let r=Math.hypot(this.me.airVx,this.me.airVy);if(this.sliding){if(r<a*ci.minSpeed){this.endSlide();return}}else{if(this.me.slideBuffer<=0||this.me.slideCooldown>0||!e)return;this.me.slideBuffer=0,this.sliding=!0,r=Math.max(r,a*ci.startSpeed),this.me.airVx=n*r,this.me.airVy=i*r}let o=this.me.airVx/r,l=this.me.airVy/r,c=-700;if(e){const u=o*n+l*i;if(u<-.5)c-=ci.brake;else{const f=Math.atan2(o*i-l*n,u),d=Us(f,-2*t,ci.steer*t);[o,l]=[o*Math.cos(d)-l*Math.sin(d),o*Math.sin(d)+l*Math.cos(d)]}}const h=this.slopeAlong(o,l);if(c-=h*(h<0?ci.downhillAccel:ci.uphillDrag),r=Math.min(a*ci.maxSpeed,r+c*t),r<a*ci.minSpeed){this.endSlide();return}this.me.airVx=o*r,this.me.airVy=l*r}movePlayer(t,e,n,i,a){const r=this.player,o=this.world,l=Math.sin(n),c=Math.cos(n),h=-c,u=l,f=l*e.y+h*e.x,d=c*e.y+u*e.x,p=f!==0||d!==0,x=Math.hypot(f,d)||1,m=f/x,g=d/x,M=r.speed*Math.min(1,x);if(this.me.slideCooldown=Math.max(0,this.me.slideCooldown-t),a&&(this.me.slideBuffer=ci.buffer),this.grounded&&(this.updateSlide(t,p,m,g),this.me.slideBuffer-=t),this.me.jumpBuffer=i?pe.jumpBuffer:this.me.jumpBuffer-t,this.me.jumpBuffer>0&&(this.grounded||this.me.coyote>0)){if(this.pvz=pe.jumpSpeed*Math.sqrt(1+this.shrines.extra.jumpHeight),this.grounded=!1,this.me.coyote=0,this.me.jumpBuffer=0,this.sliding||this.me.slideCarry){const v=Math.hypot(this.me.airVx,this.me.airVy)||1,S=Math.max(v,Math.min(v+r.speed*ci.jumpBoost,r.speed*ci.jumpBoostCap));this.me.airVx*=S/v,this.me.airVy*=S/v,this.sliding=!1}else{const v=p?m:r.facingX,S=p?g:r.facingY,D=r.speed*pe.jumpForward;this.me.airVx=v*D,this.me.airVy=S*D}this.me.slideCarry=!1,this.hooks.sound("dodge")}this.grounded&&this.checkPads();let y=0,b=0;if(this.grounded&&this.sliding)y=this.me.airVx,b=this.me.airVy;else if(this.grounded)p&&(y=m*M,b=g*M),this.me.airVx=y,this.me.airVy=b;else{if(this.me.launchTime-=t,p&&this.me.launchTime<=0){const v=Math.max(Math.hypot(this.me.airVx,this.me.airVy),M),S=Math.min(1,pe.airControl*t);this.me.airVx+=(m*v-this.me.airVx)*S,this.me.airVy+=(g*v-this.me.airVy)*S}y=this.me.airVx,b=this.me.airVy}if(y!==0||b!==0){const v=r.x,S=r.y;this.moveCircle(r,r.radius,y*t,b*t,this.pz),(!this.grounded||this.sliding)&&(Math.abs(r.x-v)<Math.abs(y*t)*.5&&(this.me.airVx=0),Math.abs(r.y-S)<Math.abs(b*t)*.5&&(this.me.airVy=0));let L=Math.atan2(y,b)-this.heading;L=Math.atan2(Math.sin(L),Math.cos(L)),this.heading+=L*Math.min(1,t*14);const w=Math.hypot(y,b);r.facingX=y/w,r.facingY=b/w}const A=o.support(r.x,r.y,r.radius,this.pz,pe.stepHeight);this.grounded&&(A>=this.pz-pe.stepHeight?this.pz=A:(this.grounded=!1,this.me.coyote=pe.coyoteTime,this.pvz=0,this.me.slideCarry=this.sliding,this.sliding=!1)),this.grounded||(this.me.coyote-=t,this.pvz-=pe.gravity*(this.pvz<0?pe.fallGravityMult:1)*t,this.pz+=this.pvz*t,this.pvz<=0&&this.pz<=A&&(this.pz=A,this.pvz=0,this.grounded=!0,this.me.slideCarry=!1));const T=o.heightAt(r.x,r.y,this.pz);T>this.pz+pe.stepHeight&&(this.pz=T,this.pvz=0,this.grounded=!0)}get minutes(){return Math.max(this.time/60,this.run.stage.startMinute+this.run.time/60)}get scale(){const t=q.spawning,e=this.minutes,n=q.boss.escalation,i=this.threatLevel,a=this.landmarks.challenge;return{hp:(_s.earlyHp+(1-_s.earlyHp)*Math.min(1,e/_s.earlyHpMinutes))*(1+t.hpGrowthPerMinute*e+t.hpGrowthQuadratic*e*e)*(1+n.hp*i)*(1+Vs.hpPerPlayer*(this.units.length-1))*a.hp,speed:Math.min(_s.maxSpeed,1+t.speedGrowthPerMinute*e),damage:(1+t.damageGrowthPerMinute*e)*(1+n.damage*i)*a.damage}}spawnRate(t){const e=q.spawning,n=this.minutes,i=Math.min(e.maxRate,e.baseRate+e.rateGrowthPerMinute*n)*(1+q.boss.escalation.spawnRate*this.threatLevel)*Math.max(0,1+Math.max(...this.units.map(a=>a.player.stats.spawnRate)))*this.crowd*this.landmarks.challenge.spawns*Math.min(1,Ce.stageClock.ease+(1-Ce.stageClock.ease)*this.run.time/Ce.stageClock.easeTime+(this.run.stage.index===0?1:0));return t?i*e.horde.rateMult+(e.horde.extraRate+_s.hordeRatePerMinute*this.minutesPastFirstHorde)*this.crowd:i}spawnWeights(){const t=this.minutes;return Ce.spawnTable.filter(e=>t>=e.fromMinute).map(e=>({kind:this.localKind(e.kind),weight:e.weight+e.weightPerMinute*(t-e.fromMinute)}))}localKind(t){return this.run.stage.swap[t]??t}get minutesPastFirstHorde(){return Math.max(0,this.minutes-q.spawning.horde.interval/60)}get hordeDuration(){return q.spawning.horde.duration+_s.hordeDurationPerMinute*this.minutesPastFirstHorde}get bossScale(){const t=Math.max(0,this.minutes-q.boss.interval/60);return{hp:(1+_s.bossHpPerMinute*t)*(1+Vs.bossHpPerPlayer*(this.units.length-1)),shotSpeed:1+_s.bossShotSpeedPerMinute*t}}spawn(t){var l,c;const e=q.spawning;if(this.hordeLeft>0&&(this.hordeLeft-=t)<=0&&((c=(l=this.hooks).banner)==null||c.call(l,"SWARM SURVIVED",2,"#9ad25a")),this.run.update(t),this.run.stage.final)return;this.run.reaping&&this.spawnReapers(t);const n=e.horde,i=this.hordeLeft>0,a=this.spawnRate(i)*(this.run.reaping?.4:1),r=e.maxEnemies+(i?n.extraCap:0);this.spawnAcc+=a*t;const o=i&&this.hordeCount===1?n.firstHordeKinds.map(h=>({kind:this.localKind(h),weight:1})):this.spawnWeights();for(;this.spawnAcc>=1;){if(this.spawnAcc-=1,this.enemies.length>=r){this.spawnAcc=0;break}const h=Ba(o);if(!h)break;const u=we[h.kind].maxAlive;if(u&&this.enemies.filter(x=>x.kind===h.kind&&!x.dead).length>=u)continue;const f=this.ringPoint();if(!f)continue;const d=we[h.kind].group;if(!d){this.spawnEnemy(h.kind,f.x,f.y).rising=Qn.riseTime;continue}const p=d.min+Math.floor(Math.random()*(d.max-d.min+1));for(let x=0;x<p;x++){const m=Math.random()*Math.PI*2,g=Math.random()*d.spread*Ce.enemyScale,M=f.x+Math.cos(m)*g,y=f.y+Math.sin(m)*g,b=this.world.heightAt(M,y);!this.world.wall(M,y,12,b,pe.stepHeight)&&this.nav.reachable(M,y)&&(this.spawnEnemy(h.kind,M,y,b).rising=Qn.riseTime)}}}startHorde(){this.hordeLeft=this.hordeDuration,this.hordeCount++}spawnReapers(t){const e=Ce.stageClock.reapers,n=(this.run.time-e.at)/60;for(this.reaperAcc+=Math.min(e.maxRate,e.rate+e.ratePerMinute*n)*this.crowd*t;this.reaperAcc>=1;){if(this.reaperAcc-=1,this.enemies.filter(r=>r.kind==="reaper"&&!r.dead).length>=e.maxAlive)return;const i=this.ringPoint();if(!i)return;const a=this.spawnEnemy("reaper",i.x,i.y);a.rising=Qn.riseTime,a.speed*=1+e.speedPerMinute*n}}spawnBoss(t,e,n){const i=this.spawnEnemy(t,e,n),a=this.bossScale.hp;return i.hp*=a,i.maxHp*=a,i.fireTimer=2,i}clearField(){for(const t of this.enemies)t.dead||(t.dead=!0,this.spawnGem(t.x,t.y,t.z+t.r,t.xp));this.shots.length=0;for(const t of this.zones)t.hostile&&(t.age=t.delay+t.life);this.loot.magnetAll(this)}wallRadius(t){return Math.min(t.r,En(t.kind)?Ce.boss.wallRadius:Ce.map.navMargin)}inView(t,e,n){const i=t.view,a=Math.sin(i.yaw),r=Math.cos(i.yaw),o=i.distance*Math.cos(i.pitch),l=e-(t.player.x-a*o),c=n-(t.player.y-r*o),h=Math.hypot(l,c)||1;return h<Ce.spawnDistance.far&&(l*a+c*r)/h>Math.cos(Math.min(Math.PI,i.halfFov+.2))}ringPoint(){const t=this.alive;t.length>0&&(this.me=t[Math.floor(Math.random()*t.length)]);const e=this.player,{min:n,max:i,far:a}=Ce.spawnDistance,r=(l,c)=>{if(l<30||c<30||l>Ws-30||c>Xs-30)return!1;const h=this.world.heightAt(l,c);return!this.world.wall(l,c,26,h,pe.stepHeight)&&this.nav.reachable(l,c)};if(Math.hypot(this.me.runX,this.me.runY)>Ce.playerSpeed*.4&&Math.random()<Qn.share){const l=Math.atan2(this.me.runY,this.me.runX);for(let c=0;c<10;c++){const h=l+(Math.random()*2-1)*Qn.angle,u=Qn.min+Math.random()*(Qn.max-Qn.min),f=e.x+Math.cos(h)*u,d=e.y+Math.sin(h)*u;if(!t.some(p=>(p.player.x-f)**2+(p.player.y-d)**2<n*n)&&r(f,d))return{x:f,y:d}}}for(let l=0;l<16;l++){const c=Math.random()*Math.PI*2,h=n+Math.random()*(i-n),u=e.x+Math.cos(c)*h,f=e.y+Math.sin(c)*h;if(!t.some(d=>this.inView(d,u,f))&&r(u,f))return{x:u,y:f}}for(let l=0;l<16;l++){const c=Math.random()*Math.PI*2,h=e.x+Math.cos(c)*a,u=e.y+Math.sin(c)*a;if(r(h,u))return{x:h,y:u}}return null}spawnEnemy(t,e,n,i=this.world.heightAt(e,n)){const a=this.makeEnemy(t,e,n,i);return this.enemies.push(a),a}makeEnemy(t,e,n,i){const a=we[t],r=this.scale,o=a.hp*r.hp;return{id:v_++,kind:t,x:e,y:n,z:i,vz:0,kx:0,ky:0,r:a.radius*Ce.enemyScale,hp:o,maxHp:o,speed:a.speed*r.speed,damage:a.damage*r.damage,xp:a.xp,knockbackResist:a.knockbackResist,flash:0,heading:0,phase:"move",phaseTimer:0,dirX:0,dirY:0,fireTimer:a.blink||a.summon?1.5+Math.random()*2:0,slowTime:0,chill:0,poisonTime:0,poisonTick:0,poisonDps:0,poisonBy:null,step:0,volley:0,volleyTimer:0,spin:0,leapX:0,leapY:0,leaping:!1,leapTimer:Math.random()*pe.enemyLeap.cooldown,climbing:!1,climbX:0,climbY:0,climbTop:0,climbTime:0,target:-1,rising:0,lost:0,dead:!1}}targetFor(t){if(this.units.length===1)return this.units[0];let e=this.units[0],n=1/0;for(const i of this.units){if(i.down)continue;let a=(i.player.x-t.x)**2+(i.player.y-t.y)**2;i.id===t.target&&(a*=.7),(i.busy||i.player.invisTime>0)&&(a+=1e9),a<n&&(n=a,e=i)}return t.target=e.id,e}bringBack(t,e,n){if(e<Qn.lostRange||this.units.some(a=>!a.down&&this.inView(a,t.x,t.y)))return t.lost=0,!1;if(t.lost+=n,t.lost<Qn.lostTime||this.returns<1)return!1;const i=this.ringPoint();return i?(this.returns--,t.x=i.x,t.y=i.y,t.z=this.world.heightAt(t.x,t.y),t.vz=t.kx=t.ky=0,t.leaping=!1,t.climbing=!1,t.phase="move",t.lost=0,t.rising=Qn.riseTime,!0):!1}hurtMe(t){if(!this.me.targetable)return 0;const e=this.player.hurt(t);return e>0&&this.hooks.playerHurt(e),e}updateEnemies(t){this.returns=Math.min(Qn.returnsPerSecond,this.returns+Qn.returnsPerSecond*t);const e=this.world,n=Math.exp(-10*t),i=q.feel.separation,a=this.near,r=pe.enemyStepHeight,o=this.freezeTime>0,l=this.units.filter(u=>!u.down&&u.player.stacks("bullet_time_chip")>0),c=Xe.slowAura.radius**2,h=Math.min(.8,Xe.frost.slow*Math.max(...this.units.map(u=>u.player.stacks("frost_core"))));for(const u of this.enemies){if(u.dead||u.poisonTime>0&&(u.poisonTime-=t,u.poisonTick-=t,u.poisonTick<=0&&(u.poisonTick+=.5,this.me=u.poisonBy??this.local,this.hit(u,u.poisonDps*.5,0,0,0,null,!1,!1),u.dead)))continue;if(u.slowTime>0&&(u.slowTime-=t),u.chill>0&&(u.chill-=t),o){this.moveCircle(u,this.wallRadius(u),u.kx*t,u.ky*t,u.z,r),u.kx*=n,u.ky*=n,u.flash>0&&(u.flash-=t);continue}const f=this.targetFor(u);this.me=f;const d=f.player,p=d.invisTime>0||!f.targetable,x=d.x-u.x,m=d.y-u.y,g=Math.hypot(x,m)||1;if(u.rising>0&&(u.rising-=t),this.bringBack(u,g,t))continue;const M=this.steer;this.nav.direction(u.x,u.y,u.z,d.x,d.y,M),u.heading=Math.atan2(M.x,M.y);const y=we[u.kind];let b=M.x,A=M.y,T=u.speed;if(y.attacks){const I=$v(this,u,t,!p);if(u.dead)continue;I&&(b=I.x,A=I.y,T=I.speed)}else if(y.charge){const I=y.charge,U=u.speed/y.speed;u.phase==="move"?g<I.triggerRange&&Math.abs(u.z-this.pz)<60&&this.world.lineOfSight(u.x,u.y,u.z+u.r,d.x,d.y,this.pz+20)&&(u.phase="windup",u.phaseTimer=I.windup,u.dirX=x/g,u.dirY=m/g,this.hooks.sound("chargeUp",u.x,u.y)):u.phase==="windup"?(b=0,A=0,u.heading=Math.atan2(u.dirX,u.dirY),(u.phaseTimer-=t)<=0&&(u.phase="dash",u.phaseTimer=I.dashTime)):u.phase==="dash"?(b=u.dirX,A=u.dirY,T=I.dashSpeed*U,u.heading=Math.atan2(u.dirX,u.dirY),(u.phaseTimer-=t)<=0&&(u.phase="recover",u.phaseTimer=I.recover)):(T*=.3,(u.phaseTimer-=t)<=0&&(u.phase="move"))}else if(y.explode){const I=y.explode;if(u.phase==="move"&&g<I.triggerRange*Ce.enemyScale+d.radius&&Math.abs(u.z-this.pz)<80&&(u.phase="fuse",u.phaseTimer=I.fuse,this.hooks.sound("fuse",u.x,u.y)),u.phase==="fuse"&&(T*=.35,(u.phaseTimer-=t)<=0)){this.detonate(u);continue}}else if(y.blink){if(u.phase==="blink"){T=0;const I=u.phaseTimer;if(u.phaseTimer-=t,I>.45&&u.phaseTimer<=.45&&this.blinkMark(u.dirX,u.dirY),u.phaseTimer<=0){this.blinkMark(u.x,u.y),u.x=u.dirX,u.y=u.dirY,u.z=e.heightAt(u.x,u.y),u.vz=0,u.kx=0,u.ky=0,u.phase="move",u.fireTimer=y.blink.cooldown,this.hooks.sound("blink",u.x,u.y);continue}}else if((u.fireTimer-=t)<=0&&!p&&g>y.blink.minRange&&g<y.blink.maxRange){const I=this.blinkSpot(y.blink.landDistance);I?(u.phase="blink",u.phaseTimer=y.blink.telegraph,u.dirX=I.x,u.dirY=I.y,this.blinkMark(I.x,I.y),this.hooks.sound("blink",u.x,u.y)):u.fireTimer=.5}}else if(y.summon){const I=y.summon;g<I.preferredRange*.8?(b=-x/g,A=-m/g):g<I.preferredRange*1.1&&(T=0),u.heading=Math.atan2(x,m),(u.fireTimer-=t)<=0&&(u.fireTimer=I.cooldown,g<I.preferredRange*2&&this.brood(u,I.kind,I.count))}const v=pe.enemyLeap;u.leapTimer-=t;const S=this.pz-u.z;if(!u.leaping&&!u.climbing&&u.vz===0&&this.grounded&&!p&&u.phase==="move"&&u.leapTimer<=0&&S>r&&S<=v.height&&g<v.range+u.r&&(e.wall(u.x+x/g*Math.min(g,u.r+40),u.y+m/g*Math.min(g,u.r+40),4,u.z,r)||g<u.r+40)){u.leaping=!0,u.leapTimer=v.cooldown,u.vz=Math.sqrt(2*pe.gravity*(S+30));const I=u.vz/pe.gravity;u.leapX=x/I,u.leapY=m/I}if(!u.climbing&&!u.leaping&&M.climb>0&&u.vz===0&&u.phase==="move"&&T>0&&!p){const I=this.wallRadius(u)+6,U=Math.abs(M.x)>Math.abs(M.y)?Math.sign(M.x):0,B=U===0?Math.sign(M.y):0;e.wall(u.x+U*6,u.y+B*6,I,u.z,r)&&(u.climbing=!0,u.climbX=U,u.climbY=B,u.climbTop=M.climb,u.climbTime=pe.enemyClimb.maxTime)}if(u.climbing){u.climbTime-=t,b=u.climbX,A=u.climbY,T=Math.max(T,60),u.heading=Math.atan2(b,A);const I=e.wall(u.x+b*12,u.y+A*12,this.wallRadius(u)+6,u.z,r);(u.climbTime<=0||!I&&u.z<u.climbTop-r)&&(u.climbing=!1)}u.leaping&&(b=u.leapX,A=u.leapY,T=1,u.heading=Math.atan2(x,m)),p&&u.phase!=="dash"&&(b=0,A=0),u.slowTime>0&&(T*=1-h),u.chill>0&&(T*=1-Ce.extraWeapons.ice.slow*(y.attacks?.4:1));for(const I of l)(I.player.x-u.x)**2+(I.player.y-u.y)**2<c&&(T*=Math.pow(1-Xe.slowAura.slow,I.player.stacks("bullet_time_chip")));const D=u.climbing?.35:1;let L=(b*T+u.kx*D)*t,w=(A*T+u.ky*D)*t;if(u.kx*=n,u.ky*=n,u.flash>0&&(u.flash-=t),this.grid.query(u.x,u.y,u.r+this.maxRadius,a),y.attacks)for(const I of a){if(I===u||I.dead||Math.abs(I.z-u.z)>60)continue;const U=I.x-u.x,B=I.y-u.y,W=u.r+I.r,G=U*U+B*B;if(G<W*W&&G>1e-6){const K=Math.sqrt(G),tt=(W-K)*.5;this.moveCircle(I,this.wallRadius(I),U/K*tt,B/K*tt,I.z,r)}}for(const I of a){if(I===u||I.dead||Math.abs(I.z-u.z)>40)continue;const U=u.x-I.x,B=u.y-I.y,W=u.r+I.r,G=U*U+B*B;if(G<W*W&&G>1e-6){const K=Math.sqrt(G),tt=(W-K)/K*i*(I.r/W);L+=U*tt,w+=B*tt}}this.moveCircle(u,this.wallRadius(u),L,w,u.z,r);const R=e.support(u.x,u.y,u.r,u.z,r);u.climbing?(R>=u.climbTop-r&&u.z>=u.climbTop-r?(u.z=R,u.climbing=!1):u.z=Math.min(u.climbTop+2,u.z+pe.enemyClimb.speed*t),u.vz=0):u.vz===0&&R>=u.z-r?u.z=R:(u.vz=(u.leaping?u.vz:Math.min(u.vz,-1))-pe.gravity*t,u.z+=u.vz*t,u.vz<=0&&u.z<=R&&(u.z=R,u.vz=0,u.leaping=!1));const k=e.heightAt(u.x,u.y,u.z);k>u.z+r&&(u.z=k,u.vz=0,u.leaping=!1,u.climbing=!1);const P=u.r+d.radius;if(g<P&&d.hp>0&&Math.abs(u.z-this.pz)<pe.contactHeight&&this.hurtMe(u.damage)>0){const I=d.stacks("thorn_mesh");I>0&&this.hit(u,u.damage*Xe.thorns*I,-x/g,-m/g,0,null,!1,!1)}}this.me=this.local}blinkSpot(t){const e=this.player;for(let n=0;n<10;n++){const i=Math.random()*Math.PI*2,a=e.x+Math.cos(i)*t,r=e.y+Math.sin(i)*t,o=this.world.heightAt(a,r);if(Math.abs(o-this.floorZ)<60&&!this.world.wall(a,r,22,o,pe.stepHeight))return{x:a,y:r}}return null}blinkMark(t,e){this.blasts.push({x:t,y:e,z:this.world.heightAt(t,e),r:42,age:0,kind:"blink"})}brood(t,e,n){for(let i=0;i<n&&this.enemies.length<q.spawning.maxEnemies;i++){const a=i/n*Math.PI*2+Math.random(),r=t.x+Math.cos(a)*(t.r+12),o=t.y+Math.sin(a)*(t.r+12),l=this.world.heightAt(r,o);Math.abs(l-t.z)<40&&!this.world.wall(r,o,10,l,pe.stepHeight)&&this.spawnEnemy(e,r,o,l)}this.hooks.sound("summon",t.x,t.y)}detonate(t){const e=we[t.kind].explode;t.dead=!0;const n=e.radius*Ce.enemyScale,i=this.me;for(const a of this.units){this.me=a;const r=a.player,o=n+r.radius;(r.x-t.x)**2+(r.y-t.y)**2<o*o&&Math.abs(a.pz-t.z)<n*.7&&this.hurtMe(e.damage*this.scale.damage)}this.me=i;for(const a of this.enemiesNear(t.x,t.y,n,t.z,n*.7)){if(a===t)continue;const r=Math.hypot(a.x-t.x,a.y-t.y)||1;this.hit(a,e.enemyDamage,(a.x-t.x)/r,(a.y-t.y)/r,300,null)}this.blasts.push({x:t.x,y:t.y,z:t.z,r:n,age:0,kind:"shroom"}),this.hooks.sound("explosion",t.x,t.y)}updateShots(t){for(const e of this.shots){if(e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.life-=t,e.life<=0||this.world.solidAt(e.x,e.y,e.z,e.r)){e.dead=!0;continue}for(const n of this.units){const i=n.player,a=e.r+i.radius;if(!(!n.targetable||(e.x-i.x)**2+(e.y-i.y)**2>=a*a||e.z<=n.pz-e.r||e.z>=n.pz+56+e.r)){e.dead=!0,this.me=n,this.hurtMe(e.damage);break}}}this.me=this.local,ns(this.shots)}hit(t,e,n,i,a,r,o=!1,l=!0){var u,f;if(t.dead)return;if(r&&r.owner!==this.me){this.as(r.owner,()=>this.hit(t,e,n,i,a,r,o,l));return}En(t.kind)&&(e*=1+this.shrines.extra.bossDamage);const c=Math.min(e,t.hp);r&&r.record(c,this.time),this.nuking||(f=(u=this.hooks).damage)==null||f.call(u,t,e,o,!r),t.hp-=e,t.flash=q.feel.hitFlashTime;const h=a*Ce.knockbackMult*(1-t.knockbackResist)*Math.max(.1,1+this.player.stats.knockback);if(t.kx+=n*h,t.ky+=i*h,this.nuking||this.hooks.sound(o?"crit":"hit",t.x,t.y),r&&l&&this.onWeaponHit(t,c,r),t.hp<=0){t.dead=!0,this.kills++,r&&r.kills++,this.hooks.sound("kill",t.x,t.y),this.spawnGem(t.x,t.y,t.z+t.r,t.xp);const d=we[t.kind].splitInto;if(d&&!this.nuking)for(let p=0;p<d.count;p++){const x=p/d.count*Math.PI*2+Math.random(),m=this.spawnEnemy(d.kind,t.x+Math.cos(x)*t.r*.6,t.y+Math.sin(x)*t.r*.6,t.z);m.kx=Math.cos(x)*220,m.ky=Math.sin(x)*220}this.onKill(t)}}onWeaponHit(t,e,n){const i=this.player;i.stats.lifesteal>0&&i.heal(e*i.stats.lifesteal),i.stacks("frost_core")>0&&(t.slowTime=Xe.frost.duration*i.durationMult);const a=i.stacks("toxin_injector");a>0&&(t.poisonTime<=0&&(t.poisonTick=.5),t.poisonTime=Xe.toxin.duration*i.durationMult,t.poisonBy=this.me,t.poisonDps=Xe.toxin.dps*a*i.damageMult);const r=i.stacks("executioner_script");r>0&&!En(t.kind)&&t.hp>0&&t.hp<t.maxHp*Xe.executeBelow*r&&(t.hp=0);const o=i.stacks("twin_soul");o>0&&this.me.echoes.length<600&&this.me.echoes.push({e:t,amount:e*Xe.shadowClone.damage*o,source:n,at:this.time+Xe.shadowClone.delay})}onKill(t){const e=this.player;if(e.stats.killHeal>0&&e.heal(e.stats.killHeal),En(t.kind)&&this.run.bossDown(t),this.nuking&&!En(t.kind))return;this.loot.onKill(t,this);const n=e.stacks("chain_reaction");if(n>0&&!this.chaining&&Math.random()<Xe.chainReaction.chance*n){this.chaining=!0;const a=Xe.chainReaction;for(const r of this.enemiesNear(t.x,t.y,a.radius,t.z,90)){const o=Math.hypot(r.x-t.x,r.y-t.y)||1;this.hit(r,t.maxHp*a.damageFraction,(r.x-t.x)/o,(r.y-t.y)/o,200,null,!1,!1)}this.chaining=!1,this.blasts.push({x:t.x,y:t.y,z:t.z,r:a.radius,age:0,kind:"shroom"}),this.hooks.sound("explosion",t.x,t.y)}const i=e.stacks("infinite_loop");if(i>0&&Math.random()<Xe.infiniteLoopChance*i)for(const a of this.weapons)a.resetCooldown()}addItem(t){if(this.player.addItem(t),t.id==="neural_overclock")for(const e of this.weapons)Ap(e,"rare")}applyPowerUp(t){var a,r;const e=q.powerups,n=this.player,i=ka[t];switch((r=(a=this.hooks).banner)==null||r.call(a,i.name,1.4,i.color),this.hooks.sound(t==="nuke"?"nuke":"powerup"),t){case"nuke":this.wipeEnemies();break;case"magnet":this.loot.magnetAll(this);break;case"freeze":this.freezeTime=e.freeze.duration*n.durationMult*(1+this.shrines.extra.powerupDuration);break;case"rage":for(const o of this.units)o.player.rageTime=e.rage.duration*o.player.durationMult*(1+o.extra.powerupDuration);break;case"doubleXp":for(const o of this.units)o.player.doubleXpTime=e.doubleXp.duration*o.player.durationMult*(1+o.extra.powerupDuration);break}}wipeEnemies(){this.nuking=!0;const t=q.powerups.nuke.bossDamageFraction;for(const e of[...this.enemies])e.dead||this.hit(e,En(e.kind)?e.maxHp*t:e.hp+1,0,0,0,null,!1,!1);this.nuking=!1,this.shots.length=0}tryRevive(){var e,n,i,a;const t=this.player;return t.revivesUsed<t.stacks("borrowed_time")?(t.revivesUsed++,t.hp=t.maxHp*Xe.reviveHp,t.invuln=2,(n=(e=this.hooks).banner)==null||n.call(e,"BORROWED TIME",2,as.epic.color,!0),this.hooks.sound("revive"),!0):t.stacks("phoenix_core")>0&&!t.phoenixUsed?(t.phoenixUsed=!0,t.hp=t.maxHp,t.invuln=2,this.wipeEnemies(),(a=(i=this.hooks).banner)==null||a.call(i,"PHOENIX CORE",2.5,as.legendary.color,!0),this.hooks.sound("revive"),!0):!1}updateItems(t){const e=this.player;if(this.me.echoes.length>0){let a=0;for(const r of this.me.echoes){if(r.at>this.time){this.me.echoes[a++]=r;continue}r.e.dead||this.hit(r.e,r.amount,0,0,0,r.source,!1,!1)}this.me.echoes.length=a}if(e.items.size===0)return;const n=e.stacks("singularity_bait");if(n>0&&(this.me.pullClock+=t,this.me.pullClock>=Xe.pullBait.every/n)){this.me.pullClock=0;const a=e.x+e.facingX*Xe.pullBait.distance,r=e.y+e.facingY*Xe.pullBait.distance,o=q.feel.knockbackDecay;for(const l of this.enemiesNear(e.x,e.y,Xe.pullBait.radius,this.pz,150))l.kx=(a-l.x)*o*(1-l.knockbackResist*.5),l.ky=(r-l.y)*o*(1-l.knockbackResist*.5);this.blasts.push({x:a,y:r,z:this.world.heightAt(a,r),r:90,age:0,kind:"pull"}),this.hooks.sound("singularity",a,r)}const i=e.stacks("heat_death");if(i>0){this.me.heatClock+=t;const a=Xe.heatDeath;if(this.me.heatClock>=a.tick){this.me.heatClock-=a.tick;for(const r of this.enemiesNear(e.x,e.y,a.radius,this.pz,120)){const o=En(r.kind)?a.bossPercentPerSecond:a.percentPerSecond;this.hit(r,r.maxHp*o*a.tick*i,0,0,0,null,!1,!1)}}}}nearestEnemy(t,e,n,i,a=0,r=1/0){let o=null,l=n*n;this.grid.query(t,e,n,this.near);for(const c of this.near){if(c.dead||i!=null&&i.has(c.id)||Math.abs(c.z-a)>r)continue;const h=(c.x-t)**2+(c.y-e)**2;h<l&&(l=h,o=c)}return o}nearestVisible(t){const e=this.player,n=this.pz+Ri;this.grid.query(e.x,e.y,t,this.near);const i=t*t,a=this.near.filter(r=>!r.dead&&(r.x-e.x)**2+(r.y-e.y)**2<i).sort((r,o)=>(r.x-e.x)**2+(r.y-e.y)**2-((o.x-e.x)**2+(o.y-e.y)**2));for(let r=0;r<Math.min(8,a.length);r++){const o=a[r];if(this.world.lineOfSight(e.x,e.y,n,o.x,o.y,o.z+o.r))return o}return null}enemiesNear(t,e,n,i=0,a=1/0){const r=[];return this.grid.query(t,e,n+this.maxRadius,r),r.filter(o=>!o.dead&&Math.abs(o.z-i)<=a&&(o.x-t)**2+(o.y-e)**2<=(n+o.r)**2)}updateBullets(t){var n,i;const e=this.near;for(const a of this.bullets){if(a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.life-=t,a.gravity&&(a.vz-=a.gravity*t),a.rehit){if(!this.wander(a,t))continue}else if(a.life<=0||a.x<0||a.y<0||a.x>Ws||a.y>Xs||a.z<0){a.dead=!0,(n=a.burst)==null||n.call(a,a);continue}if(!a.rehit&&this.world.solidAt(a.x,a.y,a.z,Math.min(a.r,10))){a.dead=!0,(i=a.burst)==null||i.call(a,a);continue}this.grid.query(a.x,a.y,a.r+this.maxRadius,e);for(const r of e){if(r.dead||a.hit.includes(r.id)||a.z<r.z-6-(a.rehit?60:0)||a.z>r.z+r.r*2+6)continue;const o=r.r+a.r;if((r.x-a.x)**2+(r.y-a.y)**2>o*o)continue;const l=Math.hypot(a.vx,a.vy)||1;if(a.burst){a.dead=!0,a.burst(a);break}if(this.hit(r,a.damage,a.vx/l,a.vy/l,a.knockback,a.source,a.crit),a.hit.push(r.id),a.chill&&(r.chill=Math.max(r.chill,a.chill)),a.bounces&&a.bounces>0){const c=this.nearestEnemy(a.x,a.y,a.bounceRange??0,new Set(a.hit),a.z,150);if(c){const h=Math.hypot(a.vx,a.vy,a.vz),u=Sr(a.x,a.y,a.z,c.x,c.y,c.z+c.r,h);a.vx=u.vx,a.vy=u.vy,a.vz=u.vz,a.bounces--,a.life=Math.max(a.life,.8);break}}if(a.pierce--<=0){a.dead=!0;break}}}ns(this.bullets)}wander(t,e){const n=this.world.heightAt(t.x,t.y,t.z+60);if(t.life<=0||t.x<60||t.y<60||t.x>Ws-60||t.y>Xs-60||n>t.z+70)return t.dead=!0,!1;t.z+=(n+4-t.z)*Math.min(1,e*10);const i=Ce.extraWeapons.tornado,a=this.nearestEnemy(t.x+t.vx*.3,t.y+t.vy*.3,420,void 0,t.z,120);if(a){const r=Math.atan2(t.vy,t.vx),o=Math.atan2(a.y-t.y,a.x-t.x),l=Math.atan2(Math.sin(o-r),Math.cos(o-r)),c=r+Us(l,-2.2*e,i.turn*e),h=Math.hypot(t.vx,t.vy);t.vx=Math.cos(c)*h,t.vy=Math.sin(c)*h}return t.rehitIn=(t.rehitIn??0)-e,t.rehitIn<=0&&(t.rehitIn=t.rehit,t.hit.length=0),!0}updateRings(t){const e=q.weapons.pulse;for(const n of this.rings){const i=n.age;if(n.age+=t,i>=e.expandTime)continue;const a=n.maxR*Math.min(1,n.age/e.expandTime);for(const r of this.enemiesNear(n.x,n.y,a,n.z,M_)){if(n.hit.has(r.id))continue;n.hit.add(r.id);const o=Math.hypot(r.x-n.x,r.y-n.y)||1;this.hit(r,n.damage,(r.x-n.x)/o,(r.y-n.y)/o,e.knockback,n.source,n.crit)}}this.rings=this.rings.filter(n=>n.age<e.expandTime+e.fadeTime)}spawnGem(t,e,n,i){if(this.gems.length>=q.xp.maxGemsOnField){this.gems[Math.floor(Math.random()*this.gems.length)].value+=i;return}Gl=Gl+1&65535,this.gems.push({id:Gl,x:t,y:e,z:n,vz:120,value:i,magnet:!1,speed:0,dead:!1})}nearestPicker(t,e,n,i){let a=null;for(const r of this.units){if(r.down)continue;const o=Math.hypot(r.player.x-t,r.player.y-e,r.pz+12-n);i&&o>r.player.pickupRadius||(!a||o<a.d)&&(a={u:r,d:o})}return a}updateGems(t){let e=0;for(const n of this.gems){if(!n.magnet){const c=this.world.heightAt(n.x,n.y,n.z);n.z>c||n.vz>0?(n.vz-=pe.gravity*t,n.z=Math.max(c,n.z+n.vz*t),n.z===c&&(n.vz=0)):n.z=c}const i=this.nearestPicker(n.x,n.y,n.z,!n.magnet);if(!i)continue;n.magnet||(n.magnet=!0,n.speed=q.xp.magnetSpeed);const{u:a,d:r}=i,o=a.player;if(r<o.radius+q.player.collectDistance+10){n.dead=!0,e+=n.value,this.me=a,this.hooks.sound("xp");continue}n.speed+=q.xp.magnetAccel*t;const l=Math.min(r,n.speed*t);n.x+=(o.x-n.x)/r*l,n.y+=(o.y-n.y)/r*l,n.z+=(a.pz+12-n.z)/r*l}if(ns(this.gems),e>0)for(const n of this.units){this.me=n;const i=n.player.addXp(e/this.crowd*this.landmarks.challenge.reward);if(i<=0)continue;const a=n.hero.perLevel*i;n.player.stats[n.hero.stat]+=a,n.hero.stat==="maxHp"&&n.player.heal(a);const r=n.player.stacks("street_rations");r>0&&n.player.heal(n.player.maxHp*Xe.healOnLevelUp*r*i),this.hooks.levelsGained(i)}this.me=this.local}}const y_=.16,Qd=.45,jd=.3,tp=.32,b_=.3;class S_ extends di{constructor(){super(...arguments);_(this,"id","gun")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=q.weapons.gun,a=this.stats,r=n.player,o=n.nearestVisible(a.range),l=o?{x:o.x,y:o.y,z:o.z+o.r}:null;if(!l){this.timer=0;return}this.timer=r.cooldownFor(a.cooldown),n.fired(),n.hooks.sound("gun");const c=n.pz+Ri,h=Math.hypot(l.x-r.x,l.y-r.y)||1,u=Math.atan2(l.z-c,h),f=a.speed*r.projectileSpeedMult,d=Math.cos(u)*f,p=Math.sin(u)*f,x=Math.atan2(l.y-r.y,l.x-r.x),m=a.projectiles+r.extraProjectiles;for(let g=0;g<m;g++){const M=x+(g-(m-1)/2)*i.spreadAngle;n.bullets.push({kind:"arrow",x:r.x,y:r.y,z:c,vx:Math.cos(M)*d,vy:Math.sin(M)*d,vz:p,r:(i.projectileRadius+2)*r.areaMult,size:r.areaMult,damage:r.rollDamage(a.damage),crit:r.lastCrit,pierce:a.pierce+r.extraPierce+aa(r),life:i.lifetime,knockback:i.knockback,hit:[],source:this,dead:!1})}}}class Ch extends di{constructor(){super(...arguments);_(this,"id","blade");_(this,"angle",0);_(this,"positions",[]);_(this,"cooldowns",new Map)}place(e,n){const i=this.stats,a=n.player;this.angle+=i.rotationSpeed*a.attackRateMult*e;const r=i.orbitRadius*(1+(a.areaMult-1)*.5),o=n.pz+m_;this.positions.length=0;const l=i.blades+a.extraProjectiles;for(let c=0;c<l;c++){const h=this.angle+c/l*Math.PI*2;this.positions.push({x:a.x+Math.cos(h)*r,y:a.y+Math.sin(h)*r,z:o})}}update(e,n){this.place(e,n);const i=q.weapons.blade,a=this.stats,r=n.player;for(const{x:o,y:l}of this.positions)for(const c of n.enemiesNear(o,l,a.bladeRadius*r.areaMult,n.pz,g_*r.areaMult)){if((this.cooldowns.get(c.id)??0)>n.time)continue;this.cooldowns.set(c.id,n.time+a.hitCooldown*r.cooldownMult);const h=Math.hypot(c.x-r.x,c.y-r.y)||1;n.hit(c,r.rollDamage(a.damage),(c.x-r.x)/h,(c.y-r.y)/h,i.knockback,this,r.lastCrit)}if(this.cooldowns.size>800)for(const[o,l]of this.cooldowns)l<n.time&&this.cooldowns.delete(o)}}class w_ extends di{constructor(){super(...arguments);_(this,"id","pulse")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=this.stats,a=n.player;this.timer=a.cooldownFor(i.cooldown),n.fired(),n.hooks.sound("pulse"),n.rings.push({x:a.x,y:a.y,z:n.pz,maxR:i.radius*a.areaMult,age:0,hit:new Set,damage:a.rollDamage(i.damage),crit:a.lastCrit,source:this})}}class E_ extends di{constructor(){super(...arguments);_(this,"id","arc")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=this.stats,a=n.player,r=new Set,o=1+a.extraProjectiles;for(let l=0;l<o;l++){const c=n.nearestEnemy(a.x,a.y,i.range,r,n.pz,Hl)??(l>0?n.nearestEnemy(a.x,a.y,i.range,void 0,n.pz,Hl):null);if(!c)break;r.add(c.id),this.bolt(n,c,o,l>0?Ce.extraShotDamage.arc:1)}if(r.size===0){this.timer=0;return}this.timer=a.cooldownFor(i.cooldown),n.fired(),n.hooks.sound("arc")}bolt(e,n,i,a){const r=this.stats,o=e.player,l=new Set,c=[o.x,o.y,e.pz+Ri];let h={x:o.x,y:o.y},u=n;const f=r.chains+aa(o);for(let d=0;d<=f&&u;d++){l.add(u.id),c.push(u.x,u.y,u.z+u.r);const p=Math.hypot(u.x-h.x,u.y-h.y)||1,x=u;e.hit(x,o.rollDamage(r.damage*a),(x.x-h.x)/p,(x.y-h.y)/p,q.weapons.arc.knockback,this,o.lastCrit),h={x:x.x,y:x.y},u=e.nearestEnemy(x.x,x.y,r.chainRange*o.areaMult,l,x.z,Hl)}e.bolts.push({points:c,age:0,size:o.areaMult/i})}}class T_ extends di{constructor(){super(...arguments);_(this,"id","ricochet")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=q.weapons.ricochet,a=this.stats,r=n.player,o=n.nearestVisible(a.range);if(!o){this.timer=0;return}this.timer=r.cooldownFor(a.cooldown),n.fired(),n.hooks.sound("ricochet");const l=n.pz+Ri,c=Math.atan2(o.y-r.y,o.x-r.x),h=Math.hypot(o.x-r.x,o.y-r.y)||1,u=Math.atan2(o.z+o.r-l,h),f=a.discs+r.extraProjectiles;for(let d=0;d<f;d++){const p=c+(d-(f-1)/2)*i.spreadAngle;n.bullets.push({kind:"boomerang",x:r.x,y:r.y,z:l,vx:Math.cos(p)*Math.cos(u)*a.speed*r.projectileSpeedMult,vy:Math.sin(p)*Math.cos(u)*a.speed*r.projectileSpeedMult,vz:Math.sin(u)*a.speed*r.projectileSpeedMult,r:(i.projectileRadius+4)*r.areaMult,size:r.areaMult,damage:r.rollDamage(a.damage),crit:r.lastCrit,pierce:0,life:i.lifetime,knockback:i.knockback,hit:[],source:this,dead:!1,bounces:a.bounces+r.extraBounce+aa(r),bounceRange:i.bounceRange*r.areaMult})}}}class za extends di{constructor(){super(...arguments);_(this,"id","mine");_(this,"runes",[])}update(e,n){const i=q.weapons.mine,a=this.stats,r=n.player;this.timer-=e;const o=1+r.extraProjectiles;if(this.timer<=0&&this.runes.length<a.maxMines*o){this.timer=r.cooldownFor(a.cooldown);const l=Math.random()*Math.PI*2;for(let c=0;c<o;c++){const h=l+c/Math.max(1,o-1)*Math.PI*2,u=c===0?0:i.triggerRadius*2.4*r.areaMult,f=r.x+Math.cos(h)*u,d=r.y+Math.sin(h)*u;this.runes.push({x:f,y:d,z:c===0?n.floorZ:n.world.heightAt(f,d,n.floorZ+40),t:0,dead:!1})}n.hooks.sound("mineDrop")}for(const l of this.runes){if(l.t+=e,l.t<i.armTime||!(l.t>=i.lifetime||n.enemiesNear(l.x,l.y,i.triggerRadius*r.areaMult,l.z,50).length>0))continue;l.dead=!0;const h=a.radius*r.areaMult;for(const u of n.enemiesNear(l.x,l.y,h,l.z,90)){const f=Math.hypot(u.x-l.x,u.y-l.y)||1;n.hit(u,r.rollDamage(a.damage),(u.x-l.x)/f,(u.y-l.y)/f,i.knockback,this,r.lastCrit)}n.blasts.push({x:l.x,y:l.y,z:l.z,r:h,age:0,kind:"rune"}),n.hooks.sound("explosion",l.x,l.y)}ns(this.runes)}}class A_ extends di{constructor(){super(...arguments);_(this,"id","rail")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=q.weapons.rail,a=this.stats,r=n.player,o=n.nearestVisible(a.length);if(!o){this.timer=0;return}this.timer=r.cooldownFor(a.cooldown),n.fired(),n.hooks.sound("rail");const l=n.pz+Ri,c=a.width/2*r.areaMult**2,h=Math.atan2(o.y-r.y,o.x-r.x),u=Math.hypot(o.x-r.x,o.y-r.y)||1,f=(o.z-n.pz)/u,d=a.beams+r.extraProjectiles;for(let p=0;p<d;p++){const x=h+(p-(d-1)/2)*i.spreadAngle,m=Math.cos(x),g=Math.sin(x);let M=a.length;for(let y=20;y<=a.length;y+=16)if(n.world.solidAt(r.x+m*y,r.y+g*y,l+f*y,2)){M=y;break}for(const y of n.enemies){if(y.dead)continue;const b=Math.max(0,Math.min(M,(y.x-r.x)*m+(y.y-r.y)*g)),A=r.x+m*b,T=r.y+g*b,v=l+f*b,S=c+y.r;(y.x-A)**2+(y.y-T)**2>S*S||v<y.z-c||v>y.z+y.r*2+c||n.hit(y,r.rollDamage(a.damage),m,g,i.knockback,this,r.lastCrit)}n.beams.push({x0:r.x,y0:r.y,z0:l,x1:r.x+m*M,y1:r.y+g*M,z1:l+f*M,width:c,age:0})}}}class Rh extends di{constructor(){super(...arguments);_(this,"id","drone");_(this,"angle",0);_(this,"positions",[]);_(this,"timers",[])}resetCooldown(){this.timers.fill(0)}place(e,n){const i=q.weapons.drone,a=this.stats,r=n.player;this.angle=(this.angle+i.orbitSpeed*e)%(Math.PI*2),this.positions.length=0;const o=a.drones+r.extraProjectiles;for(let l=0;l<o;l++){const c=this.angle+l/o*Math.PI*2;this.positions.push({x:r.x+Math.cos(c)*i.orbitRadius*1.2,y:r.y+Math.sin(c)*i.orbitRadius*1.2,z:n.pz+62+Math.sin(n.time*3+l*2)*5})}}update(e,n){var o;this.place(e,n);const i=q.weapons.drone,a=this.stats,r=n.player;for(let l=0;l<this.positions.length;l++){const c=this.positions[l];if((o=this.timers)[l]??(o[l]=a.cooldown*l/this.positions.length),this.timers[l]-=e,this.timers[l]>0)continue;const h=n.nearestEnemy(c.x,c.y,a.range,void 0,n.pz,200);if(!h){this.timers[l]=.1;continue}this.timers[l]=r.cooldownFor(a.cooldown);const u=Sr(c.x,c.y,c.z,h.x,h.y,h.z+h.r,i.projectileSpeed*r.projectileSpeedMult);n.bullets.push({kind:"wisp",x:c.x,y:c.y,z:c.z,...u,r:(i.projectileRadius+3)*r.areaMult,size:r.areaMult,damage:r.rollDamage(a.damage),crit:r.lastCrit,pierce:0,bounces:aa(r),bounceRange:220,life:a.range/i.projectileSpeed+.3,knockback:i.knockback,hit:[],source:this,dead:!1}),n.hooks.sound("drone",c.x,c.y)}}}class Ph extends di{constructor(){super(...arguments);_(this,"id","torch");_(this,"aim",0);_(this,"active",!1);_(this,"range",0);_(this,"half",0);_(this,"jets",1);_(this,"tick",0)}shape(e){const n=this.stats;this.range=n.range*e.player.areaMult,this.jets=1+e.player.extraProjectiles,this.half=n.cone*Math.PI/180/2}update(e,n){this.shape(n);const i=q.weapons.torch,a=this.stats,r=n.player,o=n.nearestEnemy(r.x,r.y,this.range*1.25,void 0,n.pz,70);if(this.active=o!==null,!o)return;const l=Math.atan2(o.y-r.y,o.x-r.x),c=Math.atan2(Math.sin(l-this.aim),Math.cos(l-this.aim)),h=i.turnSpeed*e;if(this.aim+=Math.max(-h,Math.min(h,c)),this.tick-=e,this.tick>0)return;this.tick=i.tickInterval*r.cooldownMult;const u=Math.PI*2/this.jets;let f=!1;for(const d of n.enemiesNear(r.x,r.y,this.range,n.pz,70)){const p=d.x-r.x,x=d.y-r.y,m=Math.hypot(p,x)||1,g=Math.atan2(x,p)-this.aim,M=Math.asin(Math.min(1,d.r/m));Math.abs(g-Math.round(g/u)*u)>this.half+M||(n.hit(d,r.rollDamage(a.damage),p/m,x/m,i.knockback,this,r.lastCrit),f=!0)}f&&n.hooks.sound("torch",r.x,r.y)}}function ep(s){const t=C_(s);return t.stats=Qc(s),t}function C_(s){switch(s){case"gun":return new S_;case"blade":return new Ch;case"pulse":return new w_;case"arc":return new E_;case"ricochet":return new T_;case"mine":return new za;case"rail":return new A_;case"drone":return new Rh;case"torch":return new Ph;default:return p_(s)}}const R_=new H(0,0,1),P_=new H,cf=1600,wn=(s,t)=>new ut(s).multiplyScalar(t),ya=(s,t)=>{s.quaternion.setFromUnitVectors(R_,P_.set(t.vx,t.vz,t.vy).normalize())},pn=s=>(Math.random()-.5)*s;class L_{constructor(t,e){_(this,"dummy",new ke);_(this,"looks");_(this,"streaks");this.sparks=e;const n=new Jt({vertexColors:!0}),i=fs(),a=(x,m,g,M)=>{const y=new ni(x,m,g);return y.instanceMatrix.setUsage(Ai),y.frustumCulled=!1,y.count=0,t.add(y),{mesh:y,max:g,count:0,...M}},r=wn("#ff7a26",1.8),o=wn("#9fe8ff",.9),l=wn(gn.drone.color,1.2),c=wn("#ff8fb0",1.1),h=wn("#8be04a",.9),u=new ut("#8f8268");this.looks={arrow:a(bv(),n,1200,{pose:ya,streak:{length:46,width:1.7,color:wn("#ffe2a0",.55)}}),boomerang:a(Ev(),i,300,{pose:(x,m,g)=>x.rotation.set(.35,g*q.weapons.ricochet.spin*1.5+m.hit.length,0),streak:{length:40,width:8,color:wn("#ffcf8a",.28)}}),wisp:a(new Tn(4,0),new Jt({color:wn(gn.drone.color,2.2)}),600,{pose:x=>x.rotation.set(0,0,0),streak:{length:34,width:3,color:wn(gn.drone.color,.7)},sheds:{rate:14,make:(x,m)=>m.emit(x.x,x.y,x.z,pn(30),pn(30),pn(30),1.6,.35,l)}}),axe:a(Iv(),i,120,{pose:(x,m,g,M)=>x.rotation.set(g*15+M,Math.atan2(m.vx,m.vy),0,"YXZ"),streak:{length:60,width:13,color:wn("#dfe8f2",.22)}}),knife:a(Dv(),n,500,{pose:(x,m,g)=>{ya(x,m),x.rotateZ(g*20)},streak:{length:44,width:2.2,color:wn("#cfe4f5",.6)}}),fireball:a(new Tn(11,1),new Jt({color:wn("#ffb347",2.4)}),100,{pose:(x,m,g,M)=>{x.rotation.set(g*9,g*7,0),x.scale.multiplyScalar(1+Math.sin(g*30+M)*.12)},streak:{length:70,width:11,color:wn("#ff5a1a",.8)},sheds:{rate:90,make:(x,m)=>m.emit(x.x+pn(12),x.y+pn(12),x.z+pn(12),x.vx*.15+pn(50),x.vy*.15+pn(50),40+pn(60),4.5,.4,r,-80)}}),ice:a(Nv(),new Jt({vertexColors:!0}),400,{pose:ya,streak:{length:40,width:3,color:wn("#8fe9ff",.55)},sheds:{rate:12,make:(x,m)=>m.emit(x.x,x.y,x.z,pn(40),pn(40),pn(30),1.8,.4,o,90)}}),wave:a(wv(),new Jt({vertexColors:!0,transparent:!0,side:Se,depthWrite:!1,blending:Ke}),80,{pose:(x,m,g,M)=>{ya(x,m),x.rotateZ(M%2?.3:-.3)},sheds:{rate:40,make:(x,m)=>m.emit(x.x+pn(50),x.y+pn(50),x.z,x.vx*.2,x.vy*.2,pn(40),2.2,.3,c)}}),slug:a(new Wa(2.6,8,6).scale(1,1,2.6),new Jt({color:wn("#ffe0a0",2)}),300,{pose:ya,streak:{length:85,width:2.4,color:wn("#ffb04a",.9)}}),flask:a(Uv(),i,60,{pose:(x,m,g,M)=>x.rotation.set(g*9+M,g*5,0),sheds:{rate:26,make:(x,m)=>m.emit(x.x,x.y,x.z,pn(30),pn(30),0,2.2,.45,h,300)}}),tornado:a(Fv(),new Jt({vertexColors:!0,transparent:!0,opacity:.42,side:Se,depthWrite:!1}),40,{pose:(x,m,g,M)=>{x.rotation.set(Math.sin(g*5+M)*.1,-g*13,Math.cos(g*4+M)*.1),x.scale.y*=1+Math.sin(g*7+M)*.08},sheds:{rate:40,make:(x,m)=>{const g=Math.random()*Math.PI*2,M=(20+Math.random()*35)*(x.size??1);m.emit(x.x+Math.cos(g)*M,x.y+Math.sin(g)*M,x.z+6,x.vx-Math.sin(g)*260,x.vy+Math.cos(g)*260,120+Math.random()*160,3.4,.5,u,0,!0)}}})};const f=new Je(1,1,5,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),d=f.attributes.position,p=new Float32Array(d.count*3);for(let x=0;x<d.count;x++)p.fill(d.getZ(x)>-.5?1:0,x*3,x*3+3);f.setAttribute("color",new Pn(p,3)),this.streaks=new ni(f,new Jt({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ke,side:Se}),cf),this.streaks.instanceMatrix.setUsage(Ai),this.streaks.setColorAt(0,new ut),this.streaks.frustumCulled=!1,this.streaks.count=0,t.add(this.streaks)}draw(t,e,n){const i=this.dummy;for(const r in this.looks)this.looks[r].count=0;let a=0;for(const r of t.bullets){const o=this.looks[r.kind];if(o.count>=o.max)continue;const l=r.size??1;i.position.set(r.x,r.z,r.y),i.scale.setScalar(l),o.pose(i,r,n,o.count),i.updateMatrix(),o.mesh.setMatrixAt(o.count++,i.matrix),o.streak&&a<cf&&(ya(i,r),i.scale.set(o.streak.width*l,o.streak.width*l,o.streak.length*l),i.updateMatrix(),this.streaks.setMatrixAt(a,i.matrix),this.streaks.setColorAt(a++,o.streak.color)),o.sheds&&Math.random()<o.sheds.rate*e&&o.sheds.make(r,this.sparks)}for(const r in this.looks){const o=this.looks[r];o.mesh.count=o.count,o.mesh.instanceMatrix.needsUpdate=!0}this.streaks.count=a,this.streaks.instanceMatrix.needsUpdate=!0,this.streaks.instanceColor.needsUpdate=!0}}class hf{constructor(t,e,n,i,a){_(this,"mesh");_(this,"bits",[]);_(this,"dummy",new ke);_(this,"color",new ut);this.max=i,this.fade=a,this.mesh=new ni(e,n,i),this.mesh.instanceMatrix.setUsage(Ai),this.mesh.setColorAt(0,this.color),this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh)}add(t){this.bits.length<this.max&&this.bits.push(t)}clear(){this.bits.length=0}draw(t){const e=this.dummy;let n=0;for(const i of this.bits){if(i.age+=t,i.age>=i.life)continue;i.vz-=i.gravity*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,this.bits[n]=i;const a=1-i.age/i.life;e.position.set(i.x,i.z,i.y),e.rotation.set(i.age*9+i.x,i.age*7+i.y,0),e.scale.setScalar(i.size*(this.fade?.35+a*.65:Math.min(1,a*2.5))),e.updateMatrix(),this.mesh.setMatrixAt(n,e.matrix);const r=this.fade?a:1;this.mesh.setColorAt(n,this.color.setRGB(i.r*r,i.g*r,i.b*r)),n++}this.bits.length=n,this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}}class I_{constructor(t){_(this,"glow");_(this,"solid");this.glow=new hf(t,new us(1,0),new Jt({color:16777215,transparent:!0,depthWrite:!1,blending:Ke}),2600,!0),this.solid=new hf(t,new qo(1,0),new Nn({color:16777215,flatShading:!0}),1100,!1)}emit(t,e,n,i,a,r,o,l,c,h=0,u=!1){(u?this.solid:this.glow).add({x:t,y:e,z:n,vx:i,vy:a,vz:r,size:o,age:0,life:l,gravity:h,r:c.r,g:c.g,b:c.b})}burst(t,e,n,i,a){for(let r=0;r<i;r++){const o=Math.random()*Math.PI*2,l=a.speed*(.3+Math.random()*.7),c=(a.spread??0)*Math.sqrt(Math.random()),h=Math.cos(o),u=Math.sin(o);this.emit(t+h*c,e+u*c,n,h*l,u*l,a.up*(.2+Math.random()*.8),a.size*(.6+Math.random()*.8),a.life*(.5+Math.random()*.6),a.color,a.gravity??0,a.solid)}}clear(){this.glow.clear(),this.solid.clear()}draw(t){this.glow.draw(t),this.solid.draw(t)}}const Vl=400,io=(s,t)=>new ut(s).multiplyScalar(t),ba=s=>(Math.random()-.5)*s;function so(s){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");return e.translate(64,64),s(e),new Xo(t)}class k_{constructor(t,e){_(this,"dummy",new ke);_(this,"color",new ut);_(this,"pools");_(this,"glows");_(this,"swirls");_(this,"marks");_(this,"holes");_(this,"rocks");_(this,"spikes");_(this,"ember",io("#ff7a26",1.6));_(this,"hot",io("#ffd06a",1.8));_(this,"venom",io("#9cf04a",.8));_(this,"void",io("#b478ff",1.3));_(this,"stone",new ut("#9a8a72"));_(this,"broke",new WeakSet);this.scene=t,this.sparks=e;const n=()=>new Ls(2,2).rotateX(-Math.PI/2),i=(c,h)=>new Jt({map:c,transparent:!0,depthWrite:!1,blending:h?Ke:Ca,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),a=so(c=>{c.fillStyle="rgba(255,255,255,0.55)",c.beginPath();for(let h=0;h<=40;h++){const u=h/40*Math.PI*2,f=56+Math.sin(u*5)*3.5+Math.sin(u*3+1)*4;c.lineTo(Math.cos(u)*f,Math.sin(u)*f)}c.fill(),c.strokeStyle="rgba(255,255,255,0.95)",c.lineWidth=3,c.stroke(),c.fillStyle="rgba(255,255,255,0.5)";for(const[h,u,f]of[[-20,8,9],[16,-22,7],[24,20,11],[-8,-32,5],[-30,-14,5],[2,34,6]])c.beginPath(),c.arc(h,u,f,0,7),c.fill()}),r=so(c=>{const h=c.createRadialGradient(0,0,0,0,0,62);h.addColorStop(0,"rgba(255,255,255,0.9)"),h.addColorStop(.5,"rgba(255,255,255,0.4)"),h.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=h,c.fillRect(-64,-64,128,128)}),o=so(c=>{c.lineCap="round";for(let h=0;h<5;h++)for(let u=0;u<34;u++){const f=u/34,d=h/5*Math.PI*2+f*4.2,p=6+f*54;c.fillStyle=`rgba(255,255,255,${.85*(1-f)})`,c.beginPath(),c.arc(Math.cos(d)*p,Math.sin(d)*p,5.5-f*3.5,0,7),c.fill()}}),l=so(c=>{c.fillStyle="rgba(255,255,255,0.22)",c.beginPath(),c.arc(0,0,60,0,7),c.fill(),c.strokeStyle="rgba(255,255,255,0.95)",c.lineWidth=4,c.stroke()});this.pools=this.add(n(),i(a,!1),Vl),this.glows=this.add(n(),i(r,!0),Vl),this.swirls=this.add(n(),i(o,!0),60),this.marks=this.add(n(),i(l,!1),200),this.holes=this.add(new Tn(1,2),new Jt({color:459279}),60),this.rocks=this.add(new $o(1,0),new Nn({color:16777215,emissive:16730640,emissiveIntensity:.9,flatShading:!0}),120),this.spikes=this.add(Ov(),fs(),Vl)}add(t,e,n){const i=new ni(t,e,n);return i.instanceMatrix.setUsage(Ai),i.setColorAt(0,new ut),i.frustumCulled=!1,i.count=0,this.scene.add(i),i}put(t,e,n,i,a,r,o,l){if(t.count>=t.instanceMatrix.count)return;const c=this.dummy;c.position.set(e,i,n),c.rotation.set(0,a,0),c.scale.set(r,o,r),c.updateMatrix(),t.setMatrixAt(t.count,c.matrix),t.setColorAt(t.count++,l)}draw(t,e,n){const i=[this.pools,this.glows,this.swirls,this.marks,this.holes,this.rocks,this.spikes];for(const l of i)l.count=0;const a=this.color,r=this.sparks,o=l=>Math.random()<l*e;for(const l of t.zones){const c=l.age-l.delay,h=l.life-c,u=l.x*.37+l.y,f=c<0?0:l.r*Math.min(1,c/.18+.2,h/.35);if(l.hostile&&c<0){const d=l.age/l.delay;this.put(this.marks,l.x,l.y,l.z+2,0,l.r,1,a.setRGB(1.6,.16,.1)),this.put(this.marks,l.x,l.y,l.z+2.4,0,l.r*d,1,a.setRGB(1.9,.3+d*.4,.12))}switch(l.kind){case"poison":if(f<=0)break;if(this.put(this.pools,l.x,l.y,l.z+1.6,u+Math.sin(n+u)*.1,f*1.1,1,l.hostile?a.setRGB(1.1,.12,.2):a.setRGB(.16,.46,.07)),o(16)){const d=Math.random()*Math.PI*2,p=Math.sqrt(Math.random())*f*.9;r.emit(l.x+Math.cos(d)*p,l.y+Math.sin(d)*p,l.z+3,0,0,45+Math.random()*50,3.4,.8,l.hostile?this.ember:this.venom)}break;case"fire":if(f<=0)break;this.put(this.glows,l.x,l.y,l.z+1.8,u,f*1.25,1,l.hostile?a.setRGB(1.3,.14,.05):a.setRGB(1.1,.36,.06));for(let d=0;d<2;d++){if(!o(13))continue;const p=Math.random()*Math.PI*2,x=Math.sqrt(Math.random())*f*.75;r.emit(l.x+Math.cos(p)*x,l.y+Math.sin(p)*x,l.z+4,ba(20),ba(20),70+Math.random()*80,6.5,.5,Math.random()<.35?this.hot:this.ember,-60)}break;case"rift":{if(f<=0)break;this.put(this.swirls,l.x,l.y,l.z+3,n*5,f*1.25,1,a.setRGB(.85,.42,1.5)),this.put(this.swirls,l.x,l.y,l.z+5,n*8+1,f*.7,1,a.setRGB(.5,.6,1.7));const d=f*.2*(1+Math.sin(n*16)*.08);this.put(this.holes,l.x,l.y,l.z+34,n,d,d,a.setRGB(1,1,1)),this.put(this.glows,l.x,l.y,l.z+34-d,0,d*2.6,1,this.void);for(let p=0;p<2;p++){if(!o(45))continue;const x=Math.random()*Math.PI*2,m=Math.cos(x),g=Math.sin(x),M=f/.4;r.emit(l.x+m*f,l.y+g*f,l.z+8+Math.random()*50,-m*M-g*M*.6,-g*M+m*M*.6,10,3,.4,this.void)}break}case"meteor":{if(c>=0)break;const d=l.age/l.delay;l.hostile||this.put(this.marks,l.x,l.y,l.z+2,0,l.r*(.4+.6*d),1,a.setRGB(1.3,.55,.12));const p=(1-d*d)*1e3,x=l.x+p*.42,m=l.y+p*.18;this.put(this.rocks,x,m,l.z+p,n*6,l.r*.26,l.r*.26,a.setRGB(.45,.25,.18));for(let g=0;g<3;g++)o(55)&&r.emit(x+ba(l.r*.3),m+ba(l.r*.3),l.z+p+10,60+ba(60),30+ba(60),160,11,.45,Math.random()<.4?this.hot:this.ember);break}case"spike":{if(c<0)break;this.broke.has(l)||(this.broke.add(l),r.burst(l.x,l.y,l.z+4,6,{color:this.stone,speed:130,up:260,size:4.5,life:.6,gravity:800,solid:!0,spread:l.r*.4}));const p=Math.min(1,c/.07)*(1+.25*Math.max(0,1-c/.16))*Math.min(1,h/.22);this.put(this.spikes,l.x,l.y,l.z-4,u*3,l.r/40,Math.max(.01,p)*(l.r/40)*1.15,l.hostile?a.setRGB(1.5,.5,.45):a.setRGB(1,1,1));break}}}for(const l of i)l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0}}const uf=new H(0,0,1),ao=new H,ff=1400,Wl=16*q.thirdPerson.coop.maxPlayers,Xl=32*q.thirdPerson.coop.maxPlayers,$l=3e3,df=48*q.thirdPerson.coop.maxPlayers,Re=(s,t)=>new ut(s).multiplyScalar(t);function Ni(s,t,e,n){const i=new ni(s,t,e);return i.instanceMatrix.setUsage(Ai),i.frustumCulled=!1,i.count=0,n.add(i),i}function ro(s,t){const e=s.attributes.position,n=new Float32Array(e.count*3);for(let i=0;i<e.count;i++){const a=t(e.getX(i),e.getY(i),e.getZ(i));n.fill(Number.isFinite(a)?Math.max(0,Math.min(1,a)):0,i*3,i*3+3)}return s.setAttribute("color",new Pn(n,3)),s}const D_={rune:{dome:Re(gn.mine.color,1.8),spark:Re(gn.mine.color,1.6),opacity:.6,sparks:22,chips:0},shroom:{dome:Re("#ff8a3a",1.5),spark:Re("#ff9a4a",1.6),opacity:.7,sparks:16,chips:8},fire:{dome:Re("#ff6a1e",1.7),spark:Re("#ffb04a",1.9),opacity:.75,sparks:26,chips:10},quake:{dome:Re("#c79a62",.9),spark:Re("#ffcf8a",1),opacity:.35,sparks:6,chips:24},pull:{dome:Re("#c084fc",1.8),spark:Re("#d0a0ff",1.6),opacity:.7,sparks:26,chips:0},blink:{dome:Re("#3ad0ff",1.6),spark:Re("#3ad0ff",1.2),opacity:.35,sparks:5,chips:0}},pf={scythe:new ut(gn.scythe.color).multiplyScalar(1.9),sword:new ut(gn.sword.color).multiplyScalar(1.7),katana:new ut(gn.katana.color).multiplyScalar(2)},N_={scythe:0,sword:.16,katana:.34};class U_{constructor(t){_(this,"dummy",new ke);_(this,"sparks");_(this,"projectiles");_(this,"zones");_(this,"wispBodies");_(this,"wispHalos");_(this,"blades");_(this,"bladeTrails");_(this,"bolts");_(this,"boltHalos");_(this,"waves",[]);_(this,"slashes",[]);_(this,"up",new H);_(this,"turn",new cs);_(this,"seen",new WeakSet);_(this,"bodies",new Map);_(this,"wispMote",Re(gn.drone.color,1));_(this,"boltSpark",Re("#bfe4ff",1.6));_(this,"dust",new ut("#9a8a6c"));_(this,"spark",Re("#fff0b8",1.5));_(this,"shots");_(this,"runes");_(this,"flames");_(this,"telegraphs");_(this,"heatRing");_(this,"blasts",[]);_(this,"beams",[]);_(this,"flameList",[]);_(this,"flameColor",new ut);_(this,"flameHot",Re("#ffe27a",2.4));_(this,"flameMid",Re("#ff7a2e",1.6));_(this,"flameEnd",new ut("#3a0e04"));this.scene=t,this.heatRing=new Pe(new Xn(.9,1,64).rotateX(-Math.PI/2),new Jt({color:Re("#ff6a2a",1.6),transparent:!0,opacity:.35,depthWrite:!1,blending:Ke,side:Se})),this.heatRing.visible=!1,t.add(this.heatRing),this.sparks=new I_(t),this.projectiles=new L_(t,this.sparks),this.zones=new k_(t,this.sparks);const e=(o,l)=>new Jt({color:o,transparent:!0,opacity:l,depthWrite:!1,blending:Ke,side:Se}),n=Re(gn.drone.color,2.2);this.wispBodies=Ni(new Tn(7,1),new Jt({color:n}),Wl,t),this.wispHalos=Ni(new Tn(13,1),e(Re(gn.drone.color,1),.2),Wl,t),this.blades=Ni(Sv(),new Jt({vertexColors:!0}),Xl,t);const i=new Xn(.8,1.26,14,1,-1.15,1.15).rotateX(Math.PI/2);this.bladeTrails=Ni(ro(i,(o,l,c)=>{const h=Math.atan2(c,o)/-1.15,u=(Math.hypot(o,c)-.8)/.46;return(1-h)**1.6*(.35+.65*u)}),Object.assign(e(Re("#7fc8ff",.9),.75),{vertexColors:!0}),Xl,t);const a=new Ps(1,1,1).translate(0,0,.5);this.bolts=Ni(a,new Jt({color:Re(gn.arc.color,2.4)}),$l,t),this.boltHalos=Ni(a,e(Re("#6ab8ff",1),.3),$l,t),this.shots=Ni(new Tn(1,1),new Jt({color:new ut(3.2,.35,.3)}),600,t),this.runes=Ni(Tv(),new Jt({color:16777215,transparent:!0,opacity:.9,depthWrite:!1,side:Se,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),df,t),this.runes.setColorAt(0,new ut),this.flames=Ni(new Tn(1,1),new Jt({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,blending:Ke}),ff,t),this.flames.setColorAt(0,new ut);const r=new Ls(1,1).rotateX(-Math.PI/2).translate(0,0,.5);this.telegraphs=Ni(r,new Jt({color:16726570,transparent:!0,opacity:.35,depthWrite:!1,side:Se,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),64,t)}clear(){this.sparks.clear(),this.bodies.clear(),this.flameList.length=0}draw(t,e,n){const i=this.dummy;this.projectiles.draw(t,e,n),this.zones.draw(t,e,n),this.drawHits(t,e),this.drawWaves(t),this.drawBolts(t),this.drawSlashes(t);let a=0;for(const p of t.shots){if(a>=600)break;i.position.set(p.x,p.z,p.y),i.rotation.set(0,0,0),i.scale.setScalar(p.r),i.updateMatrix(),this.shots.setMatrixAt(a++,i.matrix)}this.finish(this.shots,a);let r=0,o=0,l=0;const c=q.weapons.mine,h=new ut;for(const p of t.units.flatMap(x=>x.weapons)){const x=p.owner.player;if(!(!p.owner.targetable&&!(p instanceof za)))if(p instanceof Ch){const m=x.areaMult;p.positions.forEach((g,M)=>{if(r>=Xl)return;const y=Math.atan2(g.y-x.y,g.x-x.x),b=Math.sin(n*4+M*2.1)*3,A=Math.hypot(g.x-x.x,g.y-x.y);i.position.set(g.x-Math.cos(y)*12*m,g.z+b,g.y-Math.sin(y)*12*m),i.rotation.set(.55+Math.sin(n*5+M)*.35,-y,Math.sin(n*4+M*2.1)*.12,"YXZ"),i.scale.setScalar(m*1.15),i.updateMatrix(),this.blades.setMatrixAt(r,i.matrix),i.position.set(x.x,g.z+b,x.y),i.rotation.set(0,-y,0),i.scale.set(A,1,A),i.updateMatrix(),this.bladeTrails.setMatrixAt(r++,i.matrix)})}else if(p instanceof Rh)for(const m of p.positions){if(o>=Wl)break;i.position.set(m.x,m.z,m.y),i.rotation.set(n*2,n*3,0),i.scale.setScalar((.85+Math.sin(n*8+o)*.15)*x.areaMult),i.updateMatrix(),this.wispBodies.setMatrixAt(o,i.matrix),i.scale.multiplyScalar(1+Math.sin(n*5+o)*.2),i.updateMatrix(),this.wispHalos.setMatrixAt(o++,i.matrix),Math.random()<e*9&&this.sparks.emit(m.x,m.y,m.z,(Math.random()-.5)*24,(Math.random()-.5)*24,-18,1.7,.6,this.wispMote)}else if(p instanceof za)for(const m of p.runes){if(l>=df)break;const g=m.t>=c.armTime,M=3+8*(m.t/c.lifetime),y=.5+.5*Math.sin(n*M*Math.PI);i.position.set(m.x,m.z+1.5,m.y),i.rotation.set(0,n*.8+l,0),i.scale.setScalar(c.triggerRadius*x.areaMult/18),i.updateMatrix(),this.runes.setMatrixAt(l,i.matrix),h.set(gn.mine.color).multiplyScalar(g?1+y*1.4:.5),this.runes.setColorAt(l++,h)}else p instanceof Ph&&p.active&&e>0&&this.emitFlames(p,e)}this.finish(this.blades,r),this.finish(this.bladeTrails,r),this.finish(this.wispBodies,o),this.finish(this.wispHalos,o),this.finish(this.runes,l),this.drawFlames(e);let u=0;for(const p of t.enemies){if(p.dead||p.phase!=="windup"||u>=64)continue;const x=we[p.kind].charge;if(!x)continue;const m=x.dashSpeed*(p.speed/we[p.kind].speed)*x.dashTime;i.position.set(p.x,p.z+1.5,p.y),i.rotation.set(0,Math.atan2(p.dirX,p.dirY),0),i.scale.set(p.r*1.8,1,m),i.updateMatrix(),this.telegraphs.setMatrixAt(u++,i.matrix)}this.telegraphs.material.opacity=.25+.2*(.5+.5*Math.sin(n*18)),this.finish(this.telegraphs,u);const f=t.player,d=f.stacks("heat_death")>0;this.heatRing.visible=d,d&&(this.heatRing.position.set(f.x,t.floorZ+2,f.y),this.heatRing.scale.setScalar(q.items.effects.heatDeath.radius),this.heatRing.material.opacity=.25+Math.sin(n*5)*.08),this.drawBlasts(t),this.drawBeams(t),this.sparks.draw(e)}fresh(t){return this.seen.has(t)?!1:(this.seen.add(t),!0)}drawHits(t,e){const n=t.focusOf(t.local).player,i=new Map;let a=0,r=0;const o=l=>{const c=n.x-l.x,h=n.y-l.y,u=Math.hypot(c,h)||1;return{x:c/u,y:h/u}};if(!(e<=0)){for(const l of t.enemies)if(!l.dead&&(i.set(l.id,{x:l.x,y:l.y,z:l.z,r:l.r,color:we[l.kind].color}),l.flash>q.feel.hitFlashTime-e*1.01&&a<14)){a++;const c=o(l);this.sparks.burst(l.x+c.x*l.r*.8,l.y+c.y*l.r*.8,l.z+l.r,3,{color:this.spark,speed:190,up:130,size:2.6,life:.22,gravity:400})}for(const[l,c]of this.bodies){if(i.has(l)||r>=16||(c.x-n.x)**2+(c.y-n.y)**2>1500**2)continue;r++;const h=new ut(c.color).multiplyScalar(.75);this.sparks.burst(c.x,c.y,c.z+c.r*.8,7,{color:h,speed:210,up:260,size:c.r*.2,life:.55,gravity:850,solid:!0,spread:c.r*.6}),this.sparks.burst(c.x,c.y,c.z+c.r*.8,3,{color:h.clone().multiplyScalar(1.5),speed:90,up:80,size:c.r*.3,life:.3,spread:c.r*.4})}this.bodies=i}}drawWaves(t){const e=q.weapons.pulse;for(;this.waves.length<t.rings.length;){const n=new Pe(ro(new Xn(.55,1,64,1).rotateX(-Math.PI/2),(a,r,o)=>Math.hypot(a,o)>.8?1:0),new Jt({color:Re("#ffb765",1.1),vertexColors:!0,transparent:!0,side:Se,depthWrite:!1,blending:Ke})),i=new Pe(ro(new jt(1.03,.96,1,48,1,!0).translate(0,.5,0),(a,r)=>r>.5?0:1),new Jt({color:Re("#d99a58",.9),vertexColors:!0,transparent:!0,side:Se,depthWrite:!1,blending:Ke}));this.scene.add(n,i),this.waves.push({flat:n,wall:i})}this.waves.forEach(({flat:n,wall:i},a)=>{const r=t.rings[a];if(n.visible=i.visible=!!r,!r)return;const o=Math.min(1,r.age/e.expandTime),l=Math.max(1,r.maxR*(1-(1-o)**1.7)),c=r.age<e.expandTime?1:Math.max(0,1-(r.age-e.expandTime)/e.fadeTime);if(n.position.set(r.x,r.z+3,r.y),n.scale.set(l,1,l),n.material.opacity=c*.8,i.position.set(r.x,r.z,r.y),i.scale.set(l,12+40*Math.sin(Math.min(1,o*1.1)*Math.PI*.8),l),i.material.opacity=c*.7,this.fresh(r)){this.sparks.burst(r.x,r.y,r.z+3,26,{color:this.dust,speed:60,up:330,size:5,life:.65,gravity:950,solid:!0,spread:r.maxR*.9});for(let h=0;h<18;h++){const u=h/18*Math.PI*2,f=r.maxR/e.expandTime/1.3;this.sparks.emit(r.x+Math.cos(u)*20,r.y+Math.sin(u)*20,r.z+8,Math.cos(u)*f,Math.sin(u)*f,50,6,.4,this.dust,60,!0)}}})}drawBolts(t){const e=this.dummy;let n=0;const i=(r,o,l,c,h,u,f)=>{const d=Math.hypot(c-r,h-o,u-l);n>=$l||d<.01||(e.position.set(r,o,l),ao.set((c-r)/d,(h-o)/d,(u-l)/d),e.quaternion.setFromUnitVectors(uf,ao),e.scale.set(f,f,d),e.updateMatrix(),this.bolts.setMatrixAt(n,e.matrix),e.scale.set(f*4.5,f*4.5,d),e.updateMatrix(),this.boltHalos.setMatrixAt(n++,e.matrix))},a=r=>(Math.random()-.5)*r;for(const r of t.bolts){const o=r.points,l=r.size*(1.25-r.age/.16*.9);if(this.fresh(r))for(let c=3;c+2<o.length;c+=3)this.sparks.burst(o[c],o[c+1],o[c+2],6,{color:this.boltSpark,speed:260,up:220,size:2.8,life:.3,gravity:500});for(let c=0;c+5<o.length;c+=3){const[h,u,f,d,p,x]=o.slice(c,c+6),m=7;let g=h,M=f,y=u;for(let b=1;b<=m;b++){const A=b/m,T=b===m?0:24,v=h+(d-h)*A+a(T),S=f+(x-f)*A+a(T),D=u+(p-u)*A+a(T);if(i(g,M,y,v,S,D,3*l),b<m&&Math.random()<.35){const[L,w,R]=[v+a(44),S+a(34),D+a(44)];i(v,S,D,L,w,R,1.6*l),i(L,w,R,L+a(30),w+a(26),R+a(30),.9*l)}g=v,M=S,y=D}}}this.finish(this.bolts,n),this.finish(this.boltHalos,n)}drawSlashes(t){for(;this.slashes.length<t.slashes.length;){const n=ro(new Xn(.42,1,28,3,-1.9,1.9).rotateX(Math.PI/2),(a,r,o)=>{const l=Math.atan2(o,a)/-1.9;return Math.max(0,1-l)**1.5*((Math.hypot(a,o)-.42)/.58)**1.4}),i=new Pe(n,new Jt({vertexColors:!0,transparent:!0,side:Se,depthWrite:!1,blending:Ke}));this.scene.add(i),this.slashes.push(i)}this.slashes.forEach((n,i)=>{const a=t.slashes[i],r=a&&t.units.find(f=>f.id===a.unit);if(n.visible=!!r,!a||!r)return;const o=a.age/tp,l=1-(1-Math.min(1,o/.6))**2,c=a.angle+a.dir*a.half*(l*2-1),h=N_[a.kind]*a.dir;n.position.set(r.player.x,r.pz+26+Math.abs(h)*40,r.player.y),n.quaternion.setFromAxisAngle(this.up.set(Math.cos(a.angle),0,Math.sin(a.angle)),h),n.quaternion.multiply(this.turn.setFromAxisAngle(this.up.set(0,1,0),-c)),n.scale.set(a.r*1.05,1,a.r*1.05*a.dir);const u=n.material;u.color.copy(pf[a.kind]),u.opacity=Math.min(1,(1-o)*2),o<.6&&Math.random()<.8&&this.sparks.emit(r.player.x+Math.cos(c)*a.r*.9,r.player.y+Math.sin(c)*a.r*.9,r.pz+26,-Math.sin(c)*a.dir*160,Math.cos(c)*a.dir*160,30,3,.35,pf[a.kind])})}finish(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}emitFlames(t,e){const n=t.owner.player,i=Math.min(10,Math.ceil(e*300))*Math.min(t.jets,4);for(let a=0;a<i&&this.flameList.length<ff;a++){const r=t.aim+a%t.jets/t.jets*Math.PI*2,o=r+(Math.random()-.5)*2*t.half*.85,l=.28+Math.random()*.12,c=t.range/l*(.75+Math.random()*.3);this.flameList.push({x:n.x+Math.cos(r)*14,y:n.y+Math.sin(r)*14,z:t.owner.pz+30,vx:Math.cos(o)*c,vy:Math.sin(o)*c,vz:(Math.random()-.3)*60,age:0,life:l})}}drawFlames(t){const e=this.dummy;let n=0;for(const i of this.flameList){i.age+=t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.vz+=40*t;const a=i.age/i.life;a>=1||(this.flameList[n]=i,e.position.set(i.x,i.z,i.y),e.rotation.set(i.age*7,i.age*5,0),e.scale.setScalar((2.5+a*7)*(1-a*.4)),e.updateMatrix(),this.flames.setMatrixAt(n,e.matrix),a<.4?this.flameColor.copy(this.flameHot).lerp(this.flameMid,a/.4):this.flameColor.copy(this.flameMid).lerp(this.flameEnd,(a-.4)/.6),this.flames.setColorAt(n,this.flameColor),n++)}this.flameList.length=n,this.finish(this.flames,n)}drawBlasts(t){for(;this.blasts.length<t.blasts.length;){const e=new S2,n=new Pe(new Wa(1,28,14,0,Math.PI*2,0,Math.PI/2),e),i=new Pe(new Xn(.86,1,56).rotateX(-Math.PI/2).translate(0,.04,0),e);i.scale.set(1.25,1,1.25),n.add(i),this.scene.add(n),this.blasts.push(n)}this.blasts.forEach((e,n)=>{const i=t.blasts[n];if(e.visible=!!i,!i)return;const a=i.age/Qd,r=1-(1-Math.min(1,a*2.5))**3;e.position.set(i.x,i.z,i.y),e.scale.set(i.r*r,i.r*.55*r,i.r*r);const o=e.material.uniforms,l=D_[i.kind];if(o.uColor.value.copy(l.dome),o.uAge.value=a,o.uSize.value=i.r,o.uSeed.value=(i.x+i.y)%17,o.uFill.value=.42+l.opacity*.4,this.fresh(i)){const c=Math.min(2,i.r/110);this.sparks.burst(i.x,i.y,i.z+10,Math.round(l.sparks*c),{color:l.spark,speed:i.r*3.4,up:i.r*2.6,size:4.5,life:.5,gravity:500}),this.sparks.burst(i.x,i.y,i.z+6,Math.round(l.chips*c),{color:this.dust,speed:i.r*2,up:380,size:5,life:.7,gravity:950,solid:!0,spread:i.r*.4})}})}drawBeams(t){for(;this.beams.length<t.beams.length;){const e=new jt(1,1,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,.5),n=new Pe(e,new Jt({color:Re(gn.rail.color,1.9),transparent:!0,depthWrite:!1})),i=new Pe(e,new Jt({color:Re("#ffb53a",1),transparent:!0,opacity:.4,depthWrite:!1,blending:Ke,side:Se}));i.scale.set(3.2,3.2,1),n.add(i),this.scene.add(n),this.beams.push(n)}this.beams.forEach((e,n)=>{const i=t.beams[n];if(e.visible=!!i,!i)return;const a=i.age/jd,r=Math.hypot(i.x1-i.x0,i.y1-i.y0,i.z1-i.z0)||1;e.position.set(i.x0,i.z0,i.y0),ao.set((i.x1-i.x0)/r,(i.z1-i.z0)/r,(i.y1-i.y0)/r),e.quaternion.setFromUnitVectors(uf,ao);const o=i.width*.6*Math.min(1,i.age/.04+.3)*(1-a)**1.4+.2;if(e.scale.set(o,o,r),e.children[0].material.opacity=.45*(1-a),this.fresh(i))for(let l=0;l<r/22;l++){const c=Math.random();this.sparks.emit(i.x0+(i.x1-i.x0)*c,i.y0+(i.y1-i.y0)*c,i.z0+(i.z1-i.z0)*c,(Math.random()-.5)*110,(Math.random()-.5)*110,40+Math.random()*110,3,.55,this.spark)}e.material.opacity=Math.min(1,(1-a)*1.4)})}}const mf=q.gold.maxOnField,Ui=40,ql=Object.keys(ka),Yl=9,gf=.75;function vi(s,t,e,n){const i=new ni(s,t,e);return i.instanceMatrix.setUsage(Ai),i.frustumCulled=!1,i.count=0,n.add(i),i}class F_{constructor(t){_(this,"dummy",new ke);_(this,"chests");_(this,"beams");_(this,"coins");_(this,"crates");_(this,"crateBands");_(this,"powerups",{});_(this,"dropBeams");_(this,"dropRings");_(this,"pots");_(this,"shards");_(this,"whole",new WeakSet);_(this,"breaking",[]);_(this,"medkits");_(this,"color",new ut);const e=fs(),n=q.thirdPerson.loot.chestCount;this.chests=vi(Av(),e,n,t),this.chests.setColorAt(0,this.color.set(1,1,1));const i=new jt(9,16,520,10,1,!0).translate(0,260,0);this.beams=vi(i,new Jt({color:new ut("#e0b850"),transparent:!0,opacity:.09,depthWrite:!1,blending:Ke,side:Se}),n,t),this.coins=vi(new jt(6,6,1.6,10).rotateX(Math.PI/2),new Jt({color:new ut("#ffcf4a").multiplyScalar(1.25)}),mf,t),this.crates=vi(Cv(),e,Ui,t),this.crateBands=vi(Rv(),new Jt({vertexColors:!0}),Ui,t),this.crateBands.setColorAt(0,this.color.set(1,1,1));for(const r of ql)this.powerups[r]=vi(zv(r),e,Ui,t);const a=r=>new Jt({transparent:!0,opacity:r,depthWrite:!1,blending:Ke,side:Se,fog:!1});this.dropBeams=vi(new jt(9,15,900,12,1,!0).translate(0,450,0),a(.42),Ui*2,t),this.dropRings=vi(new Xn(.8,1,40).rotateX(-Math.PI/2),a(.8),Ui*2,t),this.dropBeams.setColorAt(0,this.color.set(1,1,1)),this.dropRings.setColorAt(0,this.color.set(1,1,1)),this.medkits=vi(Pv(),e,Ui,t),this.pots=vi(Bv(),e,q.thirdPerson.loot.pots.count,t),this.pots.setColorAt(0,this.color.set(1,1,1)),this.shards=vi(new qo(7),new Jt({color:"#b5613a"}),Yl*12,t)}draw(t,e){const n=this.dummy,i=t.loot;let a=0;for(const f of i.chests){if(f.opened)continue;const d=f===i.nearChest;n.position.set(f.x,f.z+(d?2+Math.sin(e*6)*2:0),f.y),n.rotation.set(0,f.x*.013%(Math.PI*2),0),n.scale.setScalar(1),n.updateMatrix(),this.chests.setMatrixAt(a,n.matrix),this.chests.setColorAt(a,d?this.color.setScalar(1.35+Math.sin(e*6)*.15):this.color.setScalar(1)),n.position.set(f.x,f.z,f.y),n.rotation.set(0,e*.4,0),n.updateMatrix(),this.beams.setMatrixAt(a,n.matrix),a++}this.finish(this.chests,a),this.finish(this.beams,a),this.drawPots(t,e);let r=0;for(const f of i.coins){if(r>=mf)break;n.position.set(f.x,f.z+7,f.y),n.rotation.set(0,e*5+f.x,0),n.scale.setScalar(Math.min(1.8,1+(f.value-1)*.1)),n.updateMatrix(),this.coins.setMatrixAt(r++,n.matrix)}this.finish(this.coins,r),r=0;let o=0;const l=(f,d,p,x,m,g)=>{if(o>=Ui*2)return;this.color.set(d),n.position.set(f.x,f.z+g,f.y),n.rotation.set(0,0,0),n.scale.set(x,m,x),n.updateMatrix(),this.dropBeams.setMatrixAt(o,n.matrix),this.dropBeams.setColorAt(o,this.color);const M=p*(1+Math.sin(e*5)*.12);n.position.y=f.z+2.5,n.scale.set(M,1,M),n.updateMatrix(),this.dropRings.setMatrixAt(o,n.matrix),this.dropRings.setColorAt(o++,this.color)};for(const f of i.crates.slice(0,Ui))n.position.set(f.x,f.z+Math.abs(Math.sin(e*2.5))*3,f.y),n.rotation.set(0,e*.8,0),n.scale.setScalar(1),n.updateMatrix(),this.crates.setMatrixAt(r,n.matrix),this.crateBands.setMatrixAt(r,n.matrix),this.crateBands.setColorAt(r++,this.color.set(q.rarity.colors[f.floor]).multiplyScalar(1.6)),l(f,q.rarity.colors[f.floor],34,.6,.45,40);this.finish(this.crates,r),this.finish(this.crateBands,r);const c=Object.fromEntries(ql.map(f=>[f,0])),h=q.powerups.blinkTime;for(const f of i.powerups.slice(0,Ui)){const d=f.life<h&&Math.floor(f.life*8)%2===0;n.position.set(f.x,f.z+50+Math.sin(e*3+f.x)*6,f.y),n.rotation.set(0,e*1.8,0),n.scale.setScalar(d?.001:1.9+Math.sin(e*6)*.1),n.updateMatrix(),this.powerups[f.kind].setMatrixAt(c[f.kind]++,n.matrix),d||l(f,ka[f.kind].color,52,1.3,1,96)}for(const f of ql)this.finish(this.powerups[f],c[f]);r=0;const u=q.medkit.blinkTime;for(const f of i.medkits.slice(0,Ui)){const d=f.life<u&&Math.floor(f.life*8)%2===0;n.position.set(f.x,f.z+4+Math.sin(e*3+f.y)*3,f.y),n.rotation.set(0,e*1.2,0),n.scale.setScalar(d?.001:1.4),n.updateMatrix(),this.medkits.setMatrixAt(r++,n.matrix),d||l(f,"#ff5a6a",28,.5,.25,30)}this.finish(this.medkits,r),this.finish(this.dropBeams,o),this.finish(this.dropRings,o)}drawPots(t,e){const n=this.dummy;let i=0;for(const a of t.loot.pots){if(a.broken){this.whole.delete(a)&&this.breaking.push({pot:a,at:e});continue}this.whole.add(a);const r=a===t.local.nearPot;n.position.set(a.x,a.z,a.y),n.rotation.set(0,a.x,0),n.scale.setScalar(.85+a.x*7.3%1*.4),n.updateMatrix(),this.pots.setMatrixAt(i,n.matrix),this.pots.setColorAt(i++,this.color.setScalar(r?1.5+Math.sin(e*6)*.2:1))}this.finish(this.pots,i),i=0,this.breaking=this.breaking.filter(a=>e-a.at<gf).slice(-12);for(const{pot:a,at:r}of this.breaking){const o=e-r;for(let l=0;l<Yl;l++){const c=l/Yl*Math.PI*2+a.x,h=12+o*(70+l%3*45);n.position.set(a.x+Math.cos(c)*h,a.z+Math.max(3,16+o*(150+l%4*50)-480*o*o),a.y+Math.sin(c)*h),n.rotation.set(o*9+l,o*7,l),n.scale.setScalar(1-(o/gf)**3),n.updateMatrix(),this.shards.setMatrixAt(i++,n.matrix)}}this.finish(this.shards,i)}finish(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}const Zl=q.thirdPerson.shrines,xf=.9,Mf=96;function oo(s,t,e,n){const i=new ni(s,t,e);return i.instanceMatrix.setUsage(Ai),i.frustumCulled=!1,i.count=0,n.add(i),i}class O_{constructor(t){_(this,"dummy",new ke);_(this,"color",new ut);_(this,"pillars");_(this,"crystals");_(this,"bubbles");_(this,"rims");_(this,"arcs",[]);_(this,"arcGeo");this.scene=t;const e=Zl.count;this.pillars=oo(Lv(),fs(),e,t),this.crystals=oo(new us(13,0).scale(1,1.6,1),new Jt({color:16777215}),e,t),this.crystals.setColorAt(0,this.color.set(1,1,1)),this.bubbles=oo(new Wa(1,32,16,0,Math.PI*2,0,Math.PI/2),new Jt({color:16777215,transparent:!0,opacity:.08,depthWrite:!1,blending:Ke,side:Se}),e,t),this.bubbles.setColorAt(0,this.color.set(1,1,1)),this.rims=oo(new Xn(.97,1,64).rotateX(-Math.PI/2),new Jt({color:16777215,transparent:!0,opacity:.5,depthWrite:!1,blending:Ke,side:Se}),e,t),this.rims.setColorAt(0,this.color.set(1,1,1)),this.arcGeo=new Xn(.9,.96,Mf,1,Math.PI/2,-Math.PI*2).rotateX(-Math.PI/2)}ensureArcs(t){for(;this.arcs.length<t;){const e=new Pe(this.arcGeo.clone(),new Jt({color:16777215,transparent:!0,opacity:.6,depthWrite:!1,blending:Ke,side:Se}));e.visible=!1,this.scene.add(e),this.arcs.push(e)}}draw(t,e){const n=this.dummy,i=t.shrines.list;this.ensureArcs(i.length);let a=0;i.forEach((r,o)=>{const l=r.color;n.position.set(r.x,r.z,r.y),n.rotation.set(0,r.x*.007%6.283,0),n.scale.setScalar(1),n.updateMatrix(),this.pillars.setMatrixAt(o,n.matrix);const c=r.done?0:Math.sin(e*2+o)*4;n.position.set(r.x,r.z+106+c,r.y),n.rotation.set(0,e*(r.done?.2:1+r.charge*4),0),n.scale.setScalar(r.done?.8:1+r.charge*.25),n.updateMatrix(),this.crystals.setMatrixAt(o,n.matrix),r.done?this.color.set("#4a4a52"):this.color.set(l).multiplyScalar(1.2+r.charge*1.6+Math.sin(e*3+o)*.15),this.crystals.setColorAt(o,this.color);const h=r.done&&r.doneAge<xf?r.doneAge/xf:-1;if(!r.done||h>=0){const f=Zl.radius*(h>=0?1+h*.6:1);n.position.set(r.x,r.z,r.y),n.rotation.set(0,0,0),n.scale.set(f,f*.75,f),n.updateMatrix(),this.bubbles.setMatrixAt(a,n.matrix);const d=t.shrines.inside===r,p=h>=0?1.4*(1-h):(d?.3:.45)+r.charge*.2;this.bubbles.setColorAt(a,this.color.set(l).multiplyScalar(p)),n.position.y=r.z+1.5,n.scale.set(f,1,f),n.updateMatrix(),this.rims.setMatrixAt(a,n.matrix),this.rims.setColorAt(a,this.color.set(l).multiplyScalar(h>=0?1.5*(1-h):d?1.1:.8)),a++}const u=this.arcs[o];u.visible=!r.done&&r.charge>.002,u.visible&&(u.position.set(r.x,r.z+2,r.y),u.scale.setScalar(Zl.radius),u.material.color.set(l).multiplyScalar(.9),u.geometry.setDrawRange(0,Math.ceil(r.charge*Mf)*6))});for(let r=i.length;r<this.arcs.length;r++)this.arcs[r].visible=!1;for(const r of[this.pillars,this.crystals])this.finish(r,i.length);this.finish(this.bubbles,a),this.finish(this.rims,a)}finish(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}const en=q.thirdPerson.map.plateaus,kt=en.cellSize,ye=Math.ceil(Bn/kt),Co=0,un=1,Es=2,Lh=3,Rs=4,tl=5;function Ta(s,t,e){return s===0?[t,e]:s===1?[-e,t]:s===2?[-t,-e]:[e,-t]}class z_{constructor(){_(this,"kind",new Uint8Array(ye*ye));_(this,"lo",new Float32Array(ye*ye));_(this,"hi",new Float32Array(ye*ye));_(this,"stone",new Uint8Array(ye*ye));_(this,"perch",new Uint8Array(ye*ye))}place(t,e,n,i){for(const a of t){const[r,o]=Ta(i,a.i+.5,a.j+.5),l=Math.floor(n+o)*ye+Math.floor(e+r);this.kind[l]=a.kind<Es?a.kind:Es+(a.kind-Es+i)%4,this.lo[l]=a.lo,this.hi[l]=a.hi,this.stone[l]=a.stone?1:0,this.perch[l]=a.perch?1:0}}index(t,e){const n=Math.floor(t/kt),i=Math.floor(e/kt);return n<0||i<0||n>=ye||i>=ye?-1:i*ye+n}cellHeight(t,e,n){const i=this.kind[t];if(i===Co)return 0;const a=this.lo[t];if(i===un)return a;let r=i===Es||i===Rs?e/kt-t%ye:n/kt-Math.floor(t/ye);return r=r<0?0:r>1?1:r,(i===Rs||i===tl)&&(r=1-r),a+(this.hi[t]-a)*r}at(t,e){const n=this.index(t,e);return n<0?0:this.cellHeight(n,t,e)}isPerch(t,e){const n=this.index(t,e);return n>=0&&this.perch[n]===1}ledge(t,e,n,i,a){let r=0;return this.around(t,e,n,(o,l,c)=>{o>r&&o<=i&&Math.abs(o-a(l,c))>1&&(r=o)}),r}above(t,e,n,i){let a=this.at(t,e)>i;return this.around(t,e,n,r=>{r>i&&(a=!0)}),a}around(t,e,n,i){const a=Math.max(0,Math.floor((t-n)/kt)),r=Math.min(ye-1,Math.floor((t+n)/kt)),o=Math.max(0,Math.floor((e-n)/kt)),l=Math.min(ye-1,Math.floor((e+n)/kt)),c=this.index(t,e);for(let h=o;h<=l;h++)for(let u=a;u<=r;u++){const f=h*ye+u;if(f===c||this.kind[f]===Co)continue;const d=Math.max(u*kt,Math.min(t,(u+1)*kt)),p=Math.max(h*kt,Math.min(e,(h+1)*kt));(d-t)**2+(p-e)**2>=n*n||i(this.cellHeight(f,d,p),d,p)}}extend(t,e,n,i){const a=this.index(t,e);return a<0||this.kind[a]===Co?0:this.cellHeight(a,n,i)}}const Yc=s=>Math.max(1,Math.ceil(s/(en.rampSlope*kt)));function B_(s,t,e){const n=(p,x)=>p+Math.floor(s()*(x-p+1)),i=en.levelHeight,a=en.rampWidth,r=t?n(9,10):n(en.size.min,en.size.max),o=t?n(6,7):n(en.size.min,en.size.max),l=i*(t?en.levels.min:n(en.levels.min,en.levels.max)),c=new Map,h=(p,x,m,g,M=g,y=!1)=>{c.set(`${p},${x}`,{i:p,j:x,kind:m,lo:g,hi:M,perch:y})};for(let p=0;p<o;p++)for(let x=0;x<r;x++)h(x,p,un,l);for(const[p,x,m,g]of[[0,0,1,1],[r-1,0,-1,1],[0,o-1,1,-1],[r-1,o-1,-1,-1]])s()<.25||(c.delete(`${p},${x}`),s()<.4&&c.delete(s()<.5?`${p+m},${x}`:`${p},${x+g}`));const u=Yc(l),f=Math.floor(r/2)-Math.floor(a/2);for(let p=0;p<a;p++)if(h(f+p,0,un,l),l>i*2){for(let x=0;x<a;x++)h(f+x,-1-p,un,l);for(let x=0;x<u;x++)h(f-u+x,-1-p,Es,l*x/u,l*(x+1)/u)}else for(let x=0;x<u;x++)h(f+p,-u+x,Lh,l*x/u,l*(x+1)/u);if(t||s()<en.secondRampChance)for(let p=0;p<a;p++){h(f+p,o-1,un,l);for(let x=0;x<u;x++)h(f+p,o+u-1-x,tl,l*x/u,l*(x+1)/u)}if(t){const p=i*(en.levels.max-en.levels.min),x=l+p,m=Yc(p),g=Math.max(2,r-2-m);for(let M=1;M<o-1;M++)for(let y=1;y<=g;y++)h(y,M,un,x);for(let M=0;M<Math.min(a,o-3);M++)for(let y=0;y<m;y++)h(g+m-y,1+M,Rs,l+p*y/m,l+p*(y+1)/m);h(1,o-2,un,x+en.perchHeight,x+en.perchHeight,!0)}else s()<en.perchChance&&h(r-2,o-2,un,l+en.perchHeight,l+en.perchHeight,!0);let d=null;if(e){const p=t?o-2:Math.floor(o/2)-(o>5?1:0);h(r-1,p,un,l);const x=q.thirdPerson.map.jumpPads.distance;d={x:r*kt+x,y:(p+.5)*kt,rise:l,distance:x}}return H_(c),{cells:[...c.values()],pad:d}}function H_(s){const t=(i,a,r)=>{if(i.kind===un)return i.lo;const o=i.kind===Es?a:i.kind===Rs?-a:i.kind===Lh?r:-r;return o>0?i.hi:o<0?i.lo:(i.lo+i.hi)/2},e=[...s.values()].filter(i=>i.kind!==un&&i.lo===0),n=new Set(e);for(;e.length;){const i=e.pop();for(const[a,r]of[[1,0],[-1,0],[0,1],[0,-1]]){const o=s.get(`${i.i+a},${i.j+r}`);!o||n.has(o)||Math.abs(t(i,a,r)-t(o,-a,-r))>1||(n.add(o),e.push(o))}}for(const[i,a]of s)!a.perch&&!n.has(a)&&s.delete(i)}const ts=3,G_=17,V_=46,lo=6;function W_(s){const t=s.cliffs,e=s.stage.colors,n=[],i=[],a=new ut(e.grass),r=new ut(e.grassLight),o=new ut(e.grassDark),l=e.cliff.map(x=>new ut(x)),c=e.stone.map(x=>new ut(x)),h=new ut,u=(x,m,g)=>{const M=Math.sin(x*12.9898+m*78.233+g*37.719)*43758.5453;return M-Math.floor(M)},f=(x,m,g,M)=>{for(const y of[x,m,g,x,g,M])n.push(y[0],y[1],y[2]),i.push(h.r,h.g,h.b)},d=(x,m,g)=>{const M=s.patch(x/750,m/750),y=s.patch(x/160+91,m/160+37),b=Math.min(1,Math.max(0,.5+(M-.5)*1.8+(y-.5)*.6));b<.5?h.copy(o).lerp(a,b*2):h.copy(a).lerp(r,(b-.5)*2),h.offsetHSL(0,0,g*18e-5)};for(let x=0;x<ye;x++)for(let m=0;m<ye;m++){const g=x*ye+m,M=t.kind[g];if(M===Co)continue;const y=m*kt,b=x*kt,A=t.stone[g]===1,T=(v,S)=>t.cellHeight(g,v,S);if(A&&M!==un){const v=M===Es||M===Rs,S=M===Rs||M===tl;for(let D=0;D<lo;D++){const L=D/lo*kt,w=(D+1)/lo*kt,R=(L+w)/2,k=v?T(y+R,b):T(y,b+R),P=(t.hi[g]-t.lo[g])/lo;h.copy(c[D%2?0:2]),v?f([y+L,k,b+kt],[y+w,k,b+kt],[y+w,k,b],[y+L,k,b]):f([y,k,b+w],[y+kt,k,b+w],[y+kt,k,b+L],[y,k,b+L]),h.multiplyScalar(.8);const I=S?w:L;v&&S?f([y+I,k-P,b+kt],[y+I,k-P,b],[y+I,k,b],[y+I,k,b+kt]):v?f([y+I,k-P,b],[y+I,k-P,b+kt],[y+I,k,b+kt],[y+I,k,b]):S?f([y,k-P,b+I],[y+kt,k-P,b+I],[y+kt,k,b+I],[y,k,b+I]):f([y+kt,k-P,b+I],[y,k-P,b+I],[y,k,b+I],[y+kt,k,b+I])}}else{const v=kt/ts;for(let S=0;S<ts;S++)for(let D=0;D<ts;D++){const L=y+D*v,w=b+S*v;A?h.copy(c[Math.floor(u(L,w,1)*c.length)]):(d(L+v/2,w+v/2,T(L,w)),M!==un&&h.lerp(r,.45)),f([L,T(L,w+v),w+v],[L+v,T(L+v,w+v),w+v],[L+v,T(L+v,w),w],[L,T(L,w),w])}}for(const[v,S]of[[1,0],[-1,0],[0,1],[0,-1]]){const D=m+v,L=x+S,w=D<0||L<0||D>=ye||L>=ye?-1:L*ye+D,R=v>0?y+kt:S>0?y:S<0?y+kt:y,k=v>0?b+kt:v<0?b:S>0?b+kt:b,P=S,I=-v,U=(G,K,tt)=>[R+P*kt*G+v*tt,K,k+I*kt*G+S*tt],B=G=>T(R+P*kt*G,k+I*kt*G),W=G=>(w<0?0:t.cellHeight(w,R+P*kt*G,k+I*kt*G))-4;for(let G=0;G<ts;G++){const K=G/ts,tt=(G+1)/ts,St=B(K),Rt=B(tt),Q=Math.min(St,W(K)),dt=Math.min(Rt,W(tt));if(St-Q<4.5&&Rt-dt<4.5)continue;const Tt=Math.max(1,Math.ceil(Math.max(St-Q,Rt-dt)/V_)),Ut=(lt,Gt,De)=>A||Gt===0||Gt===Tt||lt===0||lt===ts?0:u(R+P*kt*(lt/ts)+v,k+I*kt*(lt/ts)+S,Math.round(De))*11-1;for(let lt=0;lt<Tt;lt++){const Gt=Q+(St-Q)*lt/Tt,De=dt+(Rt-dt)*lt/Tt,zt=Q+(St-Q)*(lt+1)/Tt,ge=dt+(Rt-dt)*(lt+1)/Tt,xe=u(R+G*7,k+lt*13,v+S*2),ne=A?c:l;h.copy(ne[A?Math.floor(xe*ne.length):(lt+(xe>.7?1:0))%ne.length]).offsetHSL(0,0,(xe-.5)*.05),f(U(K,Gt,Ut(G,lt,Gt)),U(tt,De,Ut(G+1,lt,De)),U(tt,ge,Ut(G+1,lt+1,ge)),U(K,zt,Ut(G,lt+1,zt)))}if(!A){d(R,k,St),h.multiplyScalar(.85);const lt=G_*(.7+u(R+G*31,k,5)*.9);f(U(K,Math.max(Q,St-lt),3),U(tt,Math.max(dt,Rt-lt),3),U(tt,Rt,3),U(K,St,3)),f(U(K,St,3),U(tt,Rt,3),U(tt,Rt,0),U(K,St,0))}}}}const p=new Be;return p.setAttribute("position",new te(n,3)),p.setAttribute("color",new te(i,3)),p.computeVertexNormals(),p}function X_(){const s=[],t=[],e=(i,a,r,o)=>{const c=(i.index?i.toNonIndexed():i).attributes.position;for(let h=0;h<c.count;h++)s.push(c.getX(h),c.getY(h),c.getZ(h)),t.push(a,r,o)};e(new jt(1.12,1.25,.12,12).translate(0,.06,0),.3,.31,.33),e(new jt(.95,.95,.04,12).translate(0,.13,0),.1,.75,1.25);for(const i of[-.45,.1]){const a=new Be;a.setAttribute("position",new te([.45,.17,i,-.45,.17,i,0,.17,i+.45],3)),e(a,1.6,1.6,1.3)}const n=new Be;return n.setAttribute("position",new te(s,3)),n.setAttribute("color",new te(t,3)),n}const Ti=(s,t,e,n=7)=>new jt(s,t,e,n);function $_(){const s="#4f8a45",t="#66a355",e=(n,i,a,r,o)=>[O(Ti(o,o,a,6),s,n*a/2,i,0,0,0,Math.PI/2),O(Ti(o*.85,o,r,6),t,n*a,i+r/2-o,0),O(new Tn(o*.9,0),t,n*a,i+r-o,0)];return Yn(se([O(Ti(.075,.09,.94,8),s,0,.47,0),O(new Tn(.078,1),t,0,.94,0),...[0,1,2,3].map(n=>O(ct(.018,.9,.018),"#7fbb66",Math.cos(n*1.57+.4)*.08,.46,Math.sin(n*1.57+.4)*.08)),...e(1,.42,.2,.34,.05),...e(-1,.56,.17,.26,.045),O(new Tn(.035,0),"#ff6fa0",0,1,0)]),Zt.leaves)}function q_(){const s=[];for(let t=0;t<6;t++)s.push(O(Ti(.034-t*.002,.042-t*.002,.16,6),t%2?"#8a6238":"#77532e",t*t*.004,.08+t*.15,0,0,0,-t*.03));for(let t=0;t<9;t++){const e=t/9*Math.PI*2,n=t%2?"#3f8a3a":"#57a546";for(const[i,a,r,o]of[[.13,.955,.24,.1],[.33,.89,.22,.55]]){const l=new Je(.07,r,4).scale(1,1,.22).rotateX(Math.PI/2).rotateZ(0);s.push(O(l.rotateX(o).translate(0,a,i).rotateY(e),n,.1,0,0))}}for(let t=0;t<3;t++)s.push(O(new Tn(.026,0),"#5b3d24",.1+Math.cos(t*2.1)*.05,.9,Math.sin(t*2.1)*.05));return Yn(se(s),Zt.bark)}function Y_(){const s=[O(Ti(.03,.062,.62,6),"#ffffff",0,.3,0,0,0,.05),O(Ti(.012,.03,.44,5),"#ffffff",-.045,.78,.02,.1,0,.12)],t=(e,n,i,a,r)=>{const o=new H(Math.cos(n)*Math.cos(a),Math.sin(a),Math.sin(n)*Math.cos(a)),l=Ti(r*.3,r,i,4).translate(0,i/2,0).applyQuaternion(new cs().setFromUnitVectors(new H(0,1,0),o));s.push(O(l,"#ffffff",-.02,e,0));const c=o.clone().multiplyScalar(i*.7),h=new H(Math.cos(n+.9)*.5,.85,Math.sin(n+.9)*.5).normalize(),u=Ti(r*.12,r*.45,i*.6,3).translate(0,i*.3,0).applyQuaternion(new cs().setFromUnitVectors(new H(0,1,0),h));s.push(O(u,"#ffffff",c.x-.02,e+c.y,c.z))};return t(.42,.3,.34,.6,.024),t(.5,2.5,.38,.5,.026),t(.58,4.4,.32,.7,.022),t(.7,1.4,.26,.6,.017),t(.76,3.4,.24,.8,.016),t(.84,5.4,.2,.9,.013),Yn(se(s),Zt.bark)}function vf(){return Yn(se([O(new Je(.26,1,5),"#ffffff",0,.5,0,0,0,.04),O(new Je(.17,.62,5),"#e2e2e2",.19,.3,.06,.05,1,-.16),O(new Je(.15,.48,4),"#d0d0d0",-.16,.23,.1,.12,2,.2)]),Zt.rock)}function Z_(){const s="#ffffff",t=O(ct(1.15,.12,2.2),"#c4c4c4",0,.06,0),e=[se([t.clone(),O(ct(1,.72,1),s,0,.36,0),O(Ti(.5,.5,1,10).rotateX(Math.PI/2).scale(1,.56,1),s,0,.72,0),O(ct(.6,.06,1.06),"#6a6a6a",0,.62,0),O(ct(.45,.05,1.06),"#6a6a6a",0,.5,0)]),se([t.clone(),O(ct(.28,1,.9),s,0,.5,0),O(ct(1,.22,.9),s,0,.68,0)]),se([t,O(ct(1,.5,1),s,0,.25,0),O(ct(.5,.4,1),s,-.24,.62,0,0,0,.16)])];return Yn(e,Zt.rock)}function K_(){return Yn(se([O(ct(1.1,.08,1.1),"#bdbdbd",0,.04,0),O(ct(.9,.78,.9),"#ffffff",0,.42,0),O(ct(1.08,.09,1.08),"#d6d6d6",0,.84,0),O(ct(.94,.12,.94),"#a8a8a8",0,.94,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([t,e])=>O(Ti(.055,.065,.76,7),"#e8e8e8",t*.47,.43,e*.47)),O(ct(.4,.58,.04),"#4a4a4a",0,.36,.45),Ct(O(ct(.3,.5,.04),"#3fe0c0",0,.33,.462),2.4),...[-.07,.07].map(t=>O(ct(.025,.5,.04),"#222222",t,.33,.475))]),Zt.brick)}function J_(){return Yn(se([O(ct(.9,.7,1),"#7a5238",0,.35,0),O(ct(1,.22,1.02),"#5e3d29",.08,.86,.02,0,.16,0),O(ct(.14,.06,.55),"#d8c58a",.08,1,0,0,.16,0),O(ct(.5,.06,.12),"#d8c58a",.06,1,-.14,0,.16,0)]),Zt.bark)}function Q_(){return se([O(Ti(1.6,2.4,84,5),"#23242c",0,42,0),O(ct(20,2.4,2.4),"#23242c",8,84,0),O(ct(1.2,8,1.2),"#23242c",16,79,0),Ct(O(ct(11,14,11),"#7dffc4",16,69,0),4.2),O(new Je(8,5,4),"#23242c",16,77,0,0,Math.PI/4,0),O(ct(9.5,1.6,9.5),"#23242c",16,63,0)])}const _f=q.thirdPerson.map,$s=Bn,Sa=Jo,co=32,j_=120,Fi=s=>new ut(s);function In(s,t,e){const n=new ni(s,t,Math.max(1,e));return n.count=0,n.frustumCulled=!1,n}const yf=new H(-.6,.72,.42).normalize();function ty(){const s=[],t=[];for(let i=0;i<9;i++){const a=i/8,r=.24+a*.7,o=(1-a)**.75*.92+.1,l=a>.8?5:7;for(let c=0;c<l;c++){const h=(i*.37+c*.618)%1,u=(c+i%2*.5)/l*Math.PI*2+h*.35,f=o*(.68+h*.42),[d,p]=[Math.cos(u),Math.sin(u)],x=f*.33,m=.05+.05*(1-a)+h*.03,g=[d*.02,r+.045,p*.02],M=b=>[d*f*.5-p*x*b,r-m*.45,p*f*.5+d*x*b],y=[d*f,r-m*1.5,p*f];for(const b of[-1,1]){const A=b<0?[g,M(-1),y]:[g,y,M(1)];for(const v of A)s.push(...v);const T=new H(d*.6-p*.45*b,.72,p*.6+d*.45*b).normalize();for(let v=0;v<3;v++)t.push(T.x,T.y,T.z)}}}for(let i=0;i<4;i++){const[a,r]=[i/4*Math.PI*2,(i+1)/4*Math.PI*2];s.push(0,1.02,0,Math.cos(r)*.09,.88,Math.sin(r)*.09,Math.cos(a)*.09,.88,Math.sin(a)*.09);for(let o=0;o<3;o++)t.push(Math.cos(a)*.8,.6,Math.sin(a)*.8)}const n=new Be;return n.setAttribute("position",new te(s,3)),n.setAttribute("normal",new te(t,3)),n}function ey(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Xo(s)}class ny{constructor(t){_(this,"group",new Ei);_(this,"dummy",new ke);_(this,"color",new ut);_(this,"C");_(this,"soil");_(this,"sun");_(this,"shadowAt",new H(1/0,0,0));this.map=t,this.C=t.stage.colors,this.soil={forest:Zt.grass,desert:Zt.sand,graveyard:Zt.dirt,throne:Zt.dirt}[t.stage.id]??Zt.grass,this.addLights(),this.addGround(),this.addCliffs(),this.addTrees(),this.addSpecials(),this.addRocksAndRuins(),this.addDecor(),this.addHorizon(),this.addShadows(),this.group.traverse(e=>{const n=e,i=n.material;!i||i.transparent||!i.isMeshLambertMaterial||(n.receiveShadow=!0,n.castShadow=!n.userData.flat)})}update(t,e,n=!1){this.sun.shadow.intensity=n?.25:1;const i=Math.hypot(t.x-this.shadowAt.x,t.z-this.shadowAt.z)>q.thirdPerson.sunShadow.redrawAfter;return i&&(this.shadowAt.copy(t),this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(yf,3e3),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld()),Oo.uPlayer.value.copy(t),Oo.uCam.value.copy(e),i}addLights(){const t=this.map.stage.look;this.group.add(new md(t.above,t.below,t.fill));const e=new xd(t.sun,t.sunPower);e.position.copy(yf);const{reach:n,size:i}=q.thirdPerson.sunShadow;e.castShadow=!0,e.shadow.mapSize.set(i,i),e.shadow.bias=-6e-4,e.shadow.normalBias=2;const a=e.shadow.camera;a.left=a.bottom=-n,a.right=a.top=n,a.near=200,a.far=6e3,this.sun=e,this.group.add(e,e.target)}addGround(){const t=this.map,e=Math.ceil($s/co),n=Math.ceil(Sa/co),i=(e+1)*(n+1),a=new Float32Array(i*3),r=new Float32Array(i*3),o=Fi(this.C.grass),l=Fi(this.C.grassLight),c=Fi(this.C.grassDark),h=Fi(this.C.stoneFloor),u=Fi(this.C.forestFloor),f=Fi("#6f9a4e"),d=new ut(2.6,.55,.08),p=t.stage.map.arena,x=new ut;let m=0;for(let A=0;A<=n;A++)for(let T=0;T<=e;T++){const v=Math.min($s,T*co),S=Math.min(Sa,A*co),D=t.hillHeight(v,S);a[m*3]=v,a[m*3+1]=D,a[m*3+2]=S;const L=t.patch(v/750,S/750),w=t.patch(v/160+91,S/160+37),R=Math.min(1,Math.max(0,.5+(L-.5)*1.8+(w-.5)*.6));R<.5?x.copy(c).lerp(o,R*2):x.copy(o).lerp(l,(R-.5)*2),x.offsetHSL(0,0,D/_f.hills.levelHeight*.011),Math.max(t.cliffs.at(v-34,S),t.cliffs.at(v+34,S),t.cliffs.at(v,S-34),t.cliffs.at(v,S+34))>40&&x.multiplyScalar(.72);for(const I of t.ruins){const U=Math.max(Math.abs(v-I.x)-I.hw,0),B=Math.max(Math.abs(S-I.y)-I.hd,0),W=Math.hypot(U,B);if(W<50){const G=(1-W/50)*(w>.35?.85:.45);x.lerp(h,G)}}const P=t.beyond(v,S);P>-40&&x.lerp(u,Math.min(1,(P+40)/120));for(const I of t.pools){const U=Math.hypot(v-I.x,S-I.y)-I.r;U<90&&x.lerp(f,Math.min(1,1-U/90)*.75)}if(p>0&&P<1400){const I=Math.abs(t.patch(v/420+11,S/420+5)-.5)+Math.abs(w-.5)*.05,U=.02+.035*Math.max(0,Math.min(1,(P+900)/900));I<U&&Math.hypot(v-$s/2,S-Sa/2)>260&&x.lerp(d,1-I/U)}r[m*3]=x.r,r[m*3+1]=x.g,r[m*3+2]=x.b,m++}const g=[];for(let A=0;A<n;A++)for(let T=0;T<e;T++){const v=A*(e+1)+T,S=v+1,D=v+e+1,L=D+1;g.push(v,D,S,S,D,L)}const M=new Be;M.setAttribute("position",new Pn(a,3)),M.setAttribute("color",new Pn(r,3)),M.setIndex(g),M.computeVertexNormals();const y=new Pe(M,Oi(new Nn({vertexColors:!0}),{skin:this.soil,space:"world"}));y.userData.flat=!0,this.group.add(y);const b=new Pe(new Ls($s*3,Sa*3),Oi(new Nn({color:u}),{skin:Zt.dirt,space:"world"}));b.rotation.x=-Math.PI/2,b.position.set($s/2,-2,Sa/2),b.userData.flat=!0,this.group.add(b)}addCliffs(){const t=Oi(new Nn({vertexColors:!0,flatShading:!0}),{skin:Zt.rock,top:this.soil,space:"world"});this.group.add(new Pe(W_(this.map),t));const e=In(X_(),new Jt({vertexColors:!0}),this.map.pads.length),n=this.dummy;for(const i of this.map.pads)n.position.set(i.x,i.z,i.y),n.rotation.set(0,Math.atan2(i.dx,i.dy),0),n.scale.setScalar(_f.jumpPads.radius),n.updateMatrix(),e.setMatrixAt(e.count++,n.matrix);this.group.add(e)}fadingMaterial(t=!1,e=Zt.leaves,n=!1){const i=new Nn({flatShading:!n,vertexColors:t,side:n?Se:As});return i.onBeforeCompile=a=>{Th(a,j_)},Oi(i,{skin:e,space:"sized"})}addTrees(){const t=this.map,e=t.stage.map.flora,n=[...t.obstacles.filter(l=>l.kind==="tree").map(l=>({x:l.x,y:l.y,base:l.base,height:l.top-l.base,canopy:l.canopy,shade:l.shade,trunkR:l.r,palm:l.palm===!0,edge:!1})),...t.forest.map(l=>({x:l.x,y:l.y,base:l.base,height:l.height,canopy:l.canopy,shade:l.shade,trunkR:11,palm:!1,edge:!0}))],i=this.dummy;if(e!=="pine"){const l=e==="cactus"||t.stage.map.arena>0;[[e==="cactus"?$_():Y_(),n.filter(h=>!h.palm&&!(h.edge&&l)),e!=="cactus"],[q_(),n.filter(h=>h.palm),!1],[vf(),l?n.filter(h=>h.edge):[],!0]].forEach(([h,u,f],d)=>{const p=In(h,this.fadingMaterial(!0,"model"),u.length),x=d===2?1.35:1;u.forEach((m,g)=>{const M=g*.618%1-.5;i.position.set(m.x,m.base-6,m.y),i.rotation.set(M*.08,g*2.4,0),i.scale.set(m.height*x,m.height*(d===2?.9+M*.5:1),m.height*x),i.updateMatrix(),p.setMatrixAt(p.count,i.matrix),f?this.color.set(d===2?this.C.pine[m.shade%this.C.pine.length]:this.C.trunk).offsetHSL(0,0,M*.05):this.color.setRGB(1,1,1).multiplyScalar(1+M*.25),p.setColorAt(p.count++,this.color)}),this.group.add(p)});return}const a=new jt(.25,1,1,6);a.translate(0,.5,0);const r=In(a,Oi(new Nn({color:Fi(this.C.trunk),flatShading:!0}),{skin:Zt.bark,space:"sized",texel:2.5}),n.length),o=In(ty(),this.fadingMaterial(!1,Zt.leaves,!0),n.length);n.forEach((l,c)=>{i.position.set(l.x,l.base-6,l.y),i.rotation.set(0,0,0),i.scale.set(l.trunkR*.75,l.height*.97+6,l.trunkR*.75),i.updateMatrix(),r.setMatrixAt(r.count++,i.matrix);const h=c*.618%1-.5;i.position.y=l.base,i.rotation.set(h*.06,c*1.3,0),i.scale.set(l.canopy*1.05,l.height*1.08,l.canopy*1.05),i.updateMatrix(),o.setMatrixAt(o.count,i.matrix),this.color.set(this.C.pine[l.shade%this.C.pine.length]).offsetHSL(0,0,h*.05),o.setColorAt(o.count++,this.color)}),this.group.add(r,o)}addSpecials(){const t=this.map,e=this.dummy;if(t.pools.length>0){const a=In(new ta(1,40).rotateX(-Math.PI/2),new Nn({color:"#3fb6c4",emissive:"#0f5566",emissiveIntensity:.7}),t.pools.length*2),r=In(new Xn(.93,1.01,40).rotateX(-Math.PI/2),new Jt({color:"#c8f4ee",transparent:!0,opacity:.6}),t.pools.length);for(const o of t.pools)e.rotation.set(0,o.x,0),e.position.set(o.x,t.terrainHeight(o.x,o.y)+2.5,o.y),e.scale.set(o.r,1,o.r),e.updateMatrix(),a.setMatrixAt(a.count++,e.matrix),e.position.y+=.6,e.updateMatrix(),r.setMatrixAt(r.count++,e.matrix);this.group.add(a,r)}const n=(a,r,o,l)=>{if(r.length===0)return;const c=In(a,fs(!0,3),r.length);r.forEach((h,u)=>{const f=l&&h.hy>h.hx,d=h.kind==="grave"?(u*.618%1-.5)*.14:0;e.position.set(h.x,h.base-3,h.y),e.rotation.set(d,f?Math.PI/2:0,d*.7,"YXZ"),e.scale.set((f?h.hy:h.hx)*2,h.top-h.base+3,(f?h.hx:h.hy)*2),e.updateMatrix(),c.setMatrixAt(c.count,e.matrix),o?this.color.set(this.C.stone[h.shade%this.C.stone.length]).offsetHSL(0,0,d*.4):this.color.setRGB(1,1,1),c.setColorAt(c.count++,this.color)}),this.group.add(c)},i=t.obstacles.filter(a=>a.kind==="grave");if(Z_().forEach((a,r)=>n(a,i.filter(o=>o.shade%3===r),!0,!0)),n(K_(),t.obstacles.filter(a=>a.kind==="crypt"),!0,!0),n(J_(),t.obstacles.filter(a=>a.kind==="coffin"),!1,!1),t.lamps.length>0){const a=In(Q_(),fs(),t.lamps.length);t.lamps.forEach((r,o)=>{e.position.set(r.x,r.z-2,r.y),e.rotation.set(.05,o*2.1,0),e.scale.setScalar(1.15),e.updateMatrix(),a.setMatrixAt(a.count++,e.matrix)}),this.group.add(a)}}addRocksAndRuins(){const t=this.map,e=this.dummy,n=(m,g)=>this.color.set(this.C.stone[m%this.C.stone.length]).offsetHSL(0,0,(g-.5)*.08),i=t.obstacles.filter(m=>m.kind==="boulder"),a=new $o(1,0),r=In(a,Oi(new Nn({flatShading:!0}),{skin:Zt.rock,space:"sized"}),i.length+t.pebbles.length),o=(m,g,M,y,b,A,T)=>{e.position.set(m,g+b*.38,M),e.rotation.set(T*3,T*11,T*5),e.scale.set(y*1.08,b*.62,y),e.updateMatrix(),r.setMatrixAt(r.count,e.matrix),r.setColorAt(r.count++,n(A,T))};i.forEach((m,g)=>o(m.x,m.base,m.y,m.r,m.top-m.base,m.shade,g*.618%1)),t.pebbles.forEach((m,g)=>o(m.x,m.z-m.size*.3,m.y,m.size,m.size*1.3,m.shade,g*.377%1));const l=t.obstacles.filter(m=>m.r===0&&m.kind!=="grave"&&m.kind!=="crypt"&&m.kind!=="coffin"),c=t.obstacles.filter(m=>m.kind==="pillar"),h=new Ps(1,1,1);h.translate(0,.5,0);const u=Oi(new Nn({flatShading:!0}),{skin:Zt.brick,space:"sized",texel:3}),f=In(h,u,l.length);l.forEach((m,g)=>{if(m.kind==="column")return;const M=m.kind==="lintel"&&!m.raised,y=m.kind==="lintel"&&!M?0:8;e.position.set(m.x,m.base-y,m.y),e.rotation.set(0,M?.04:0,M?.05:0),e.scale.set(m.hx*2,m.top-m.base+y,m.hy*2),e.updateMatrix(),f.setMatrixAt(f.count,e.matrix),f.setColorAt(f.count++,n(m.shade,g*.618%1))});const d=new jt(1,1,1,9);d.translate(0,.5,0);const p=l.filter(m=>m.kind==="column"),x=In(d,u,c.length*2+p.length);c.forEach((m,g)=>{e.rotation.set(0,0,0),e.position.set(m.x,m.base-6,m.y),e.scale.set(m.r,m.top-m.base+6,m.r),e.updateMatrix(),x.setMatrixAt(x.count,e.matrix),x.setColorAt(x.count++,n(m.shade,g*.618%1)),e.scale.set(m.r*1.35,16,m.r*1.35),e.updateMatrix(),x.setMatrixAt(x.count,e.matrix),x.setColorAt(x.count++,n(m.shade+1,.4))}),p.forEach(m=>{const g=m.hx>m.hy,M=Math.max(m.hx,m.hy)*2,y=Math.min(m.hx,m.hy);e.position.set(m.x-(g?M/2:0),m.base+y*.9,m.y-(g?0:M/2)),e.rotation.set(g?0:Math.PI/2,0,g?-Math.PI/2:0),e.scale.set(y,M,y),e.updateMatrix(),x.setMatrixAt(x.count,e.matrix),x.setColorAt(x.count++,n(m.shade,.5))}),this.group.add(r,f,x)}addDecor(){const t=this.map,e=this.dummy,n=new us(1,0),i=In(n,new Nn({flatShading:!0}),t.flowers.length);t.flowers.forEach((h,u)=>{e.position.set(h.x,h.z+6+u%3,h.y),e.rotation.set(0,u,0),e.scale.set(h.size,h.size*.7,h.size),e.updateMatrix(),i.setMatrixAt(i.count,e.matrix),i.setColorAt(i.count++,this.color.set(this.C.flowers[h.shade%this.C.flowers.length]))});const a=[];for(let h=0;h<7;h++){const u=h/7*Math.PI*2,f=.3+h%3*.16,d=Math.cos(u)*.4,p=Math.sin(u)*.4,x=-Math.sin(u)*.1,m=Math.cos(u)*.1,g=.8+h*3%4*.24;a.push(d-x,0,p-m,d+x,0,p+m,d+Math.cos(u)*f,g,p+Math.sin(u)*f)}const r=new Be;r.setAttribute("position",new te(a,3)),r.setAttribute("normal",new te(a.map((h,u)=>u%3===1?1:0),3));const o=new Nn({side:Se});o.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)};const l=In(r,o,t.tufts.length),c=[Fi(this.C.grassDark),Fi(this.C.grass),Fi(this.C.grassLight)];t.tufts.forEach((h,u)=>{e.position.set(h.x,h.z-1,h.y),e.rotation.set(0,u*1.7,0),e.scale.set(h.size,h.size*(.95+u*.618%1*.85),h.size),e.updateMatrix(),l.setMatrixAt(l.count,e.matrix),l.setColorAt(l.count++,this.color.copy(c[h.shade%3]).offsetHSL(.015,.1,.03))}),i.userData.flat=l.userData.flat=!0,this.group.add(i,l)}addHorizon(){const t=new $n(1,.13,4,16,Math.PI*.8).rotateZ(.12),e=new $n(1,.15,4,9,Math.PI*.42).rotateZ(.3),n=br(2,2,2,3.4,.14),i=vf(),a=[[t,!0],[n,!1],[i,!1],[e,!0],[n,!1]],r=40,o=()=>{const c=new Nn({flatShading:!0});return c.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vHigh = (instanceMatrix * vec4(position, 1.0)).y;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <fog_fragment>",$t.fog_fragment.replace(/min\( fogFactor, [\d.]+ \)/,"mix( 0.95, 0.62, smoothstep( 250.0, 1000.0, vHigh ) )"))},Oi(c,{skin:Zt.rock,space:"sized",texel:14})},l=this.dummy;a.forEach(([c,h],u)=>{const f=In(c,o(),r/a.length);for(let d=u;d<r;d+=a.length){const p=d/r*Math.PI*2+d%3*.05,x=d*.618%1,g=$s/2/Math.max(Math.abs(Math.cos(p)),Math.abs(Math.sin(p)))+700+x*900,M=900+x*800;l.position.set($s/2+Math.cos(p)*g,h?-M*.1:-60,Sa/2+Math.sin(p)*g),l.rotation.set(0,h?-p+Math.PI/2+(x-.5):d*2.1,0),h?l.scale.set(M*1.1,M*1.25,M*1.6):c===n?l.scale.set(M*.75,M*(.7+x*.6),M*.6):l.scale.set(M*.9,M*2,M*.9),l.updateMatrix(),f.setMatrixAt(f.count,l.matrix),f.setColorAt(f.count++,this.color.set(h?this.C.stone[d%4]:this.C.cliff[d%3]))}f.userData.flat=!0,this.group.add(f)})}addShadows(){const t=this.map,e=this.dummy,n=new ta(1,20);n.rotateX(-Math.PI/2);const i=new Jt({color:t.stage.look.shade,alphaMap:ey(),transparent:!0,opacity:.16,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),a=In(n,i,t.obstacles.length),r=.25,o=.15,l=(c,h,u,f,d)=>{const p=c+r*d,x=h+o*d;e.position.set(p,t.terrainHeight(p,x)+1.5,x),e.rotation.set(0,0,0),e.scale.set(u,1,f),e.updateMatrix(),a.setMatrixAt(a.count++,e.matrix)};for(const c of t.obstacles)c.raised||(c.kind==="tree"?l(c.x,c.y,c.r*3,c.r*3,0):c.r>0?l(c.x,c.y,c.r*1.5,c.r*1.5,(c.top-c.base)*.3):l(c.x,c.y,c.hx+18,c.hy+18,(c.top-c.base)*.3));this.group.add(a)}}const _i=Math.PI/2,jn="#e6dac0",mn="#160404",Un=(s,t,e=5)=>new Je(s,t,e),rt=(s,t,e,n,i,a,r,o=0,l=0,c=0,h=2.3)=>O(br(t,e,n,h),s,i,a,r,o,l,c),es=(s,t,e,n,i,a,r,o=0,l=0,c=0)=>O(br(t,e,n,2.8,.09),s,i,a,r,o,l,c),at=(s,...t)=>O(ea(t),s,0,0,0),cn=(s,...t)=>O(Ts(t),s,0,0,0),ho=(s,t,e,...n)=>O(ea(n.map(([i,a,r])=>[0,i,a,r]),6).scale(t,1,1),s,e,0,0),Te=s=>[...s(-1),...s(1)];function tn(s,t,e,n,i,a,r=jn){const o=[];for(let l=0;l<s;l++){const c=s===1?0:l/(s-1)-.5,h=i*(Math.abs(c)>.3?1.25:.85),u=(1-Math.sqrt(1-(1.7*c)**2))*t*.34;o.push(O(Un(t/s/1.8,h),r,c*t,e+(a?-h/2:h/2),n-u,a?Math.PI:0))}return o}const hi=(s,t,e,n,i,a,r,o=jn)=>Array.from({length:s},(l,c)=>{const h=(c-(s-1)/2)*i;return at(o,[t+h,e,n,r],[t+h*1.2,e+a*.1,n+a*.55,r*.75],[t+h*1.15,Math.max(.3,e-a*.25),n+a,.1])}),Vn=(s,t,e,n,i,a,r=2.6)=>Te(o=>[Ct(O(br(n,i,Math.min(n,i)*.8,2),a,o*s,t,e,0,o*.25,o*.42),r)]),Kl=(s,t,e,n,i,a,r)=>He([at(a,[s*e*.12,n*.62,t*.8,i*.6],[s*e*.6,n*1.18,t*1.05,i*.55],[s*e*.82,n*.7,t*1.15,i*.4],[s*e*1.02,0,t*1.3,.1])],n*.6,t,.4,r),iy={runner:10,tank:20,swarm:7,charger:13,bomber:12,splitter:17,splitling:8,phantom:11,hive:22,mite:6,boss:40,mummy:10,skeleton:10,reaper:11,pharaoh:40,lich:40,hollowking:46},Zc=s=>we[s].model??s;function sy(s,t){var l;const e=Zc(s),n=se([...(bf[e]??bf.runner)(),...((l=Jl[s])==null?void 0:l.call(Jl))??[]]),i=ay[e];i!==void 0&&Yn(n,i,Zt.hide);const a=t/(iy[e]??10),r=we[s].tint;if(r){const c=n.attributes.color;for(let h=0;h<c.count;h++)Math.max(c.getX(h),c.getY(h),c.getZ(h))<=1&&c.setXYZ(h,Math.min(1,c.getX(h)*r[0]),Math.min(1,c.getY(h)*r[1]),Math.min(1,c.getZ(h)*r[2]))}n.scale(a,a,a);const o=n.attributes.limb;for(let c=0;c<o.count;c++)o.setXY(c,o.getX(c)*a,o.getY(c)*a);return n}const ay={tank:Zt.rock,swarm:Zt.scales,charger:Zt.fur,mite:Zt.fur,hive:Zt.fur,phantom:Zt.cloth,boss:Zt.bark,mummy:Zt.cloth,skeleton:Zt.bone,reaper:Zt.cloth,lich:Zt.cloth,hollowking:Zt.metal},Js=(s,t,e,n,i,a=8)=>[O(new jt(e,e*.95,n*.45,a,1),i,0,s,t),...Array.from({length:a},(r,o)=>{const l=o/a*Math.PI*2;return O(Un(e*.26,n),i,Math.cos(l)*e*.92,s+n*.6,t+Math.sin(l)*e*.92)})],Jl={goretusk:()=>[...Te(s=>[at("#fff6de",[s*6,17,21,2],[s*13,17,24,2],[s*16,24,28,1.4],[s*14,32,29,.2]),O(Un(3,16),"#7a1a14",s*10,33,-2,-.4,0,-s*.6)]),...[[31,6],[31,-3],[28,-11]].map(([s,t])=>Ct(O(Un(1.6,14),"#ff3a14",0,s+5,t,-.55),1.6))],broodqueen:()=>[...Js(33,14,6,9,"#e8c04a",7)],scarabking:()=>[...Js(12,8,3.2,5,"#ffd24a",7),Ct(rt("#3affd0",5.2,2.6,6.2,0,12.4,-2),2)],colossus:()=>[...Js(59,6,8,9,"#d8b04a",7),...Te(s=>[rt("#d8b04a",24,12,22,s*19,51,-1,0,0,-s*.3),at("#d8b04a",[s*19,54,-1,3.4],[s*25,62,-2,2.4],[s*25,71,-4,.2])])],dreadwraith:()=>[...Js(57,1,7.5,9,"#b48cff",7)],bonetyrant:()=>[...Js(39,1,5.4,7,"#d8a83a",7),...Te(s=>[rt("#4a4552",11,7.6,9.6,s*8.6,26.4,0,0,0,-s*.3),at("#2a2630",[s*9,29,0,1.8],[s*13,33,0,1.2],[s*14,39,-1,.1])])]},bf={runner:()=>[at("#5a1414",[0,9,-4,4.4],[0,15,-5,6.2],[0,21,-1,6.6],[0,25,3,5]),rt("#8a3a28",8,11,5,0,15,1,-.2),...[[23,-7],[17,-11],[11,-9.5]].map(([s,t])=>O(Un(1.5,7),"#1c0808",0,s,t,-1.9)),rt("#8a1d18",16,11,14,0,28.6,4),rt("#7a1814",12,6,9,0,25,7),rt(mn,11.4,9,9,0,21,6),rt("#5a1212",11.6,4.6,11,0,17,5.8,.25),...tn(5,10.5,23.4,11,4.2,!0),...tn(4,9.4,17.4,11,3.6,!1),...Vn(3.7,28.4,9.9,5,2.8,"#ff7a10",3),...Te(s=>[at("#3a0c0c",[s*.8,28.2,11.4,1.1],[s*4,30.6,10.6,1.6],[s*7.6,33.4,6.4,.8]),at(jn,[s*5,32,3,2.5],[s*10,35,2,2.2],[s*12.6,41,1,1.4],[s*10.6,47,0,.2]),at("#6a1815",[s*7,28,2,2.2],[s*11,29.4,0,1.6],[s*15.4,32,-3,.2]),...He([at("#6a1815",[s*5.6,22,0,3],[s*11,17,-.4,2.7],[s*11,12.6,5,2],[s*11,13.6,11,1.8],[s*11,14,13.4,2.4]),...hi(3,s*11,14,14,1.8,6.4,.9)],20,1,.55,s>0?0:Math.PI),...He([at("#4a1010",[s*3.4,11,-3,3.8],[s*5.4,7.6,1.6,3],[s*5,4,-3,1.8],[s*5,1.6,-.6,1.9]),rt("#2a0808",5.4,3,8,s*5,1.4,1.6),...hi(3,s*5,1.6,4.6,1.6,3,.7)],10,-2,.75,s>0?Math.PI:0)]),at("#4a1010",[0,10,-6,2.4],[0,6,-12,1.7],[0,7,-18,1.1],[0,12,-21,.2])],tank:()=>[es("#3f3b39",38,28,27,0,35,0,.12),es("#2e2b2a",26,18,20,0,20,0),Ct(at("#ff4a0c",[-9,42,11.4,.6],[-4.4,38,13.4,1.1],[-7,32,13.4,.9],[-2,26,12.4,.3]),2.4),Ct(at("#ff4a0c",[8,42,11.8,.4],[4.6,36,13.6,1.1],[9.4,31,12.8,.8],[6,26,12.2,.3]),2.4),Ct(at("#ff4a0c",[-4.4,38,13.4,.8],[.4,40,13.2,1],[4.6,36,13.6,.8]),2.4),...Te(s=>[es("#4a4543",21,18,19,s*19,45,-1),at("#26221f",[s*20,50,-2,3.8],[s*24,57,-3,2.4],[s*24,63,-5,.2]),at("#26221f",[s*13,50,-6,3],[s*14,57,-9,1.8],[s*13,62,-12,.2]),...He([es("#3a3634",13,23,14,s*24,33,3,-.15,0,s*.12),Ct(at("#ff4a0c",[s*22,39,9.4,.4],[s*25.4,34,10.2,1],[s*23,28,9.8,.4]),2.2),es("#4d4845",20,18,19,s*26,17,6),...hi(3,s*26,15,13,4,7.4,2,"#1f1b19")],44,0,.45,s>0?0:Math.PI),...He([es("#35312f",14,18,15,s*8.5,9,0),es("#262220",15,7,18,s*8.5,3,2)],15,0,.5,s>0?Math.PI:0)]),es("#383432",19,14,17,0,52.6,7),at("#1f1c1b",[-9.6,57.6,9,1.6],[-4,56.4,15,2.2],[0,54.8,16,1.8],[4,56.4,15,2.2],[9.6,57.6,9,1.6]),Ct(rt("#ff5a10",13,6,6,0,46.8,11.6),2),es("#2a2725",16,6,14,0,42.6,9,.2),...tn(5,11.6,49.4,15.4,4.6,!0,"#1a1716"),...tn(4,10.6,43.8,15.6,3.6,!1,"#1a1716"),...Vn(4.6,53,14.8,5.2,2.8,"#ffb020",3.2)],swarm:()=>[rt("#17131f",15,10,19.5,0,7.4,-2),Ct(at("#c81e3c",[0,9.6,6,.3],[0,12,1,.7],[0,12,-5,.7],[0,9,-10.6,.3]),1.8),...[-7,-2,3].flatMap(s=>Te(t=>[O(Un(1.1,6),"#3a2c4a",t*4,12.4,s,-.5,0,-t*.5)])),rt("#0e0b12",9.4,7,8.6,0,6,8),...Te(s=>[at("#7a1a24",[s*2.6,4.6,11,1.4],[s*5,4.4,15,1.2],[s*3.4,4.4,19.6,.8],[s*.6,4.4,21.4,.1]),Ct(rt("#ff2a2a",2.7,2.7,2.4,s*2.2,8,11),3),Ct(rt("#ff2a2a",1.8,1.8,1.6,s*4,7.2,10.2),3),...[-6,0,6].flatMap((t,e)=>Kl(s,t,11,8,1.4,"#0e0b12",e*Math.PI+(s>0?0:Math.PI)))])],charger:()=>[at("#3b2920",[0,16,-15,6.4],[0,17.6,-7,9],[0,20,5,11],[0,19,14,8.4],[0,17.4,21,6]),...[[30,9,11],[31,4,13],[29,-2,12],[26,-8,10],[22,-14,8]].map(([s,t,e])=>O(Un(2.4,e,5),"#120c09",0,s+2,t,-.55)),...[2,-6].flatMap(s=>Te(t=>[O(Un(1.9,8,5),"#120c09",t*6.5,27,s,-.5,0,-t*.4)])),at("#5a3a30",[0,18,20,5],[0,17,25,4.2],[0,16.8,28,3.6]),rt(mn,9,5.4,9,0,13,22),rt("#2a1b15",9.4,3.6,11,0,10.4,21.6,.2),...tn(4,7,14.6,27,3,!0),Ct(rt("#ff3a1a",1.7,2,1,-1.6,17.4,31),1.5),Ct(rt("#ff3a1a",1.7,2,1,1.6,17.4,31),1.5),...Vn(4.4,21.2,22.4,4.2,2.4,"#ff2a10",3.2),...Te(s=>[at("#120c09",[s*1,21.8,24,1],[s*4.4,23.4,21.8,1.5],[s*7.4,25,17,.6]),at(jn,[s*4,13.6,24,2],[s*8,13,28.4,1.9],[s*9.6,18,32,1.3],[s*7.6,25,32,.2]),at("#2a1b15",[s*5,25,14,2.4],[s*8.4,28,12,1.8],[s*11,31,9,.2]),...[9,-11].flatMap((t,e)=>He([at("#2a1b15",[s*5.6,14,t,4.6],[s*6.8,8.6,t+.6,3],[s*6.5,4,t-.8,2.1],[s*6.5,2.4,t,2.4]),rt("#0c0806",5.6,3.6,6.6,s*6.5,1.6,t+1)],12,t,.7,(s>0?0:Math.PI)+e*_i))]),at("#120c09",[0,19,-19,1.2],[0,22,-24,.8],[0,18,-28,.9],[0,15,-28,.1])],bomber:()=>[cn("#b9a98a",[1.4,7.4,7],[5,9.6,9],[11,8.4,8],[18,7,6.8],[21,7.4,7]),rt("#1a0a08",12,11,7,0,8.6,5.6),Ct(rt("#ff4a0c",7,4,3,0,7,8.2),1.7),...tn(4,9.5,13.4,9.4,3.8,!0),...tn(4,9,4.2,9.4,3.4,!1),rt("#1a0a08",6.4,5,4,-3.7,16,5.6,0,0,-.4),rt("#1a0a08",6.4,5,4,3.7,16,5.6,0,0,.4),...Vn(3.7,15.8,7.7,3.6,2.2,"#ffd21a",3),O(Ts([[17,9,9],[16.4,15,15],[19,16.4,16.4],[24,14.6,14.6],[29,9.6,9.6],[31.4,3,3]]),"#6e1218",0,0,-1),...[[0,31,1,7,0,0],[-9,27.4,5,6,.4,.6],[9,27.4,4,6,.3,-.6],[4,28.4,-9,6,-.7,-.2],[-7,28,-7,5,-.5,.5],[14,23,-4,4.4,-.2,-1.1],[-14.6,22,0,4.4,0,1.1]].map(([s,t,e,n,i,a])=>Ct(rt("#ff6a14",n,n*.5,n,s,t,e,i,0,a),1.9)),...Te(s=>[...He([at("#8d7d60",[s*7,12,1,2.3],[s*11,11,3,2],[s*10.6,9.4,9,1.7]),...hi(2,s*10.6,9.4,9.6,1.6,4.6,.9,"#2a1d12")],12,1,.6,s>0?0:Math.PI),...He([rt("#7a6a50",6.6,5.4,10,s*4.8,2.6,1.8)],6,0,.7,s>0?Math.PI:0)])],splitter:()=>[cn("#2f6b1f",[.4,19,18],[3,20,19],[9,17.6,16.6],[17,16.4,15.4],[24,12.6,11.6],[29,6,6],[30.4,1,1]),rt("#0a1606",23,13,10,0,10.6,13),Ct(rt("#8aff1a",15,4,3,0,8,17),1.2),...tn(6,19,16.4,18,6,!0),...tn(5,17,5,18.4,5.4,!1),...Vn(6,21.8,12.4,6.6,3.8,"#d8ff1a",2.8),Ct(rt("#d8ff1a",3.6,3.6,2.4,0,25.6,10.6),2.8),rt(jn,9,9,8.4,9,26,-4),rt(mn,2.4,2.8,1.6,7.2,26.4,0),rt(mn,2.4,2.8,1.6,10.8,26.4,-.2),at(jn,[-6,18,-6,1.2],[-10,25,-5,.9],[-13,30,-4,1.1]),rt(jn,3.8,3,3,-14,31,-4,0,0,.6),...[[-15,9,7],[15.6,8,3],[-9,8,-14],[8,9,-13]].map(([s,t,e])=>rt("#3f8a29",9,10,9,s,t,e))],splitling:()=>[cn("#4c9a2c",[.2,8.4,8],[2,8.8,8.4],[7,7.6,7.2],[11,5,5],[13.4,1,1]),rt("#0a1606",10.6,6,5,0,5,5.8),...tn(4,8.6,7.8,8,3.2,!0),...Vn(3,10.2,5.4,3.4,2,"#d8ff1a",2.8)],phantom:()=>[cn("#191c2b",[9,11,10],[16,9.4,8.6],[26,7,6.2],[34,8.6,6.4],[39,8,6.4],[43,4,4]),...[0,1,2,3,4,5,6].map(s=>{const[t,e]=[Math.cos(s*.9),Math.sin(s*.9)];return at(s%2?"#11131e":"#23273a",[t*7,15,e*6.6,3.6],[t*9.4,8,e*9,2.6],[t*9,1+s%3*1.4,e*9-2,.2])}),cn("#11131e",[37,10,7.4,-.6],[42,8.6,7.6,-1],[48,8.2,8,-1.2],[54,6.4,7,-3],[58,3,4,-6.4],[60,.4,.5,-10.5]),rt("#0a0b12",12.4,14,6,0,46,4.4),rt("#cfc8b2",9.4,9.4,7,0,47,5.8),rt("#b0a88f",6.2,5,5,0,41,6.2),...tn(5,5.4,43.4,8.8,2.6,!0,"#efe8d2"),rt(mn,3.5,3.8,2,-2.2,46.8,8.5),rt(mn,3.5,3.8,2,2.2,46.8,8.5),...Vn(2.2,46.7,9.5,2.5,1.8,"#3ad0ff",3.6),...Te(s=>He([at("#23273a",[s*7.6,37,0,3.4],[s*12.6,32,2.6,3.2],[s*13.6,27.6,9,4.4]),at("#cfc8b2",[s*13.6,27.4,9,1],[s*13.6,26.6,16,.9],[s*13.6,26.8,18,1.6]),ho("#aeb8c8",.35,s*13.6,[25,16,1.6],[34,20,2.8],[38,27,2.4],[35,34,1.4],[29,38,.1]),Ct(ho("#3ad0ff",.5,s*13.6,[32,21,.4],[35.4,27,.7],[32.6,33.6,.5],[28.6,37.6,.1]),1.8)],36,0,.45,s>0?0:_i))],hive:()=>[rt("#1d1420",34,30,40,0,27,-17,.12),Ct(O(Un(4.6,8,3),"#e0142c",0,41,-20,Math.PI+.2),1.9),Ct(O(Un(4.6,8,3),"#e0142c",0,42.4,-13,.2),1.9),...[[-9,36,-25],[9,36,-26],[0,32,-36],[-14,27,-24],[14,26,-23],[-6,22,-35],[7,23,-35]].map(([s,t,e],n)=>rt(n%2?"#c9bf98":"#a89c70",9+n%3,11+n%3,9+n%3,s,t,e)),rt("#2b1d2e",25,19,27,0,22,4),rt("#1d1420",20,16,18,0,23,16),...Te(s=>[at("#3a2438",[s*3.6,21,22,3],[s*5,16,25.4,3.2],[s*4.6,12.4,25.6,2.2]),at("#d8c8a0",[s*4.6,13,25.6,1.9],[s*5,7,26.4,1.3],[s*2.6,2.6,24.4,.1]),Ct(rt("#ff1e1e",4.8,4.8,4,s*3.4,26.4,23.2),3),Ct(rt("#ff1e1e",3.4,3.4,3,s*7,25.4,21),3),Ct(rt("#ff1e1e",2.6,2.6,2.4,s*2.6,30,20.6),3),...[15,6,-3,-12].flatMap((t,e)=>Kl(s,t,34,32,3.8,e%2?"#2b1d2e":"#150e18",e*Math.PI+(s>0?0:Math.PI)))])],mite:()=>[rt("#241827",10,8.6,12.4,0,6.4,-4),Ct(rt("#e0142c",2.4,1.6,5,0,10.4,-4),1.8),rt("#150e18",7.4,6.6,7.4,0,5.6,4),...Te(s=>[Ct(rt("#ff1e1e",2.4,2.4,2,s*1.7,7.2,6.8),3),O(Un(.9,4.6),"#d8c8a0",s*1.4,3,7.4,Math.PI),...[4,1,-2].flatMap((t,e)=>Kl(s,t,10,8,1.1,"#150e18",e*Math.PI+(s>0?0:Math.PI)))])],boss:()=>[cn("#2b1d14",[34,21,17],[46,20,17],[62,26,21],[80,34,24],[92,30,22,2],[101,15,14,6]),rt("#120806",34,38,14,0,64,17),Ct(rt("#ff3a0a",22,27,12,0,63,20),2.6),...Te(s=>[78,68,58,49].map((t,e)=>at("#d6c9a6",[s*1,t-3,26,1.6],[s*10,t,27,2.4],[s*(20-e),t+4,19,2.6],[s*(26-e*2),t+7,8,1.6]))),...[-16,0,16].map(s=>at("#17100b",[s,86,-16,7],[s*1.2,100,-27,4.6],[s*1.5,114,-34,2.4],[s*1.4,126,-36,.3])),...Te(s=>[rt("#23301a",46,28,38,s*30,92,-2,0,0,-s*.2),at("#17100b",[s*34,100,-4,6],[s*44,115,-5,4],[s*45,132,-8,.3]),at("#17100b",[s*22,100,-8,5],[s*25,114,-14,3],[s*22,126,-19,.3]),...He([at("#33221a",[s*32,90,0,13],[s*45,74,2,10.6],[s*50,54,7,8.4],[s*50,42,14,10],[s*50,32,21,9]),at("#21160f",[s*40,84,8,2],[s*53,64,12,3],[s*48,48,20,2.4],[s*55,38,24,1.6]),Ct(at("#ff3a0a",[s*40,82,11.4,.6],[s*45,72,12.4,1.6],[s*44,62,13.4,1.4],[s*48.4,54,15.4,.4]),2),...[-8,0,8].map(t=>at("#d6c9a6",[s*50+t,32,25,3.4],[s*50+t*1.2,27,36,2.8],[s*50+t*1.1,14,41,.3])),at("#d6c9a6",[s*42,35,24,3],[s*36,30,30,2.4],[s*34,20,33,.3])],90,0,.4,s>0?0:Math.PI),...He([at("#2b1d14",[s*14,46,0,13],[s*19,28,4,10.4],[s*18,14,0,9],[s*18,7,2,10.4]),at("#17100b",[s*24,36,4,3],[s*27,20,6,3.4],[s*30,4,6,2]),rt("#17100b",27,13,34,s*19,5.4,5),...[-8,0,8].map(t=>at("#d6c9a6",[s*19+t,6,19,3.6],[s*19+t*1.2,6,27,2.8],[s*19+t*1.3,1.4,34,.3]))],42,0,.4,s>0?Math.PI:0)]),rt("#d6c9a6",42,34,36,0,116,16),rt("#d6c9a6",30,17,20,0,106,24),...Te(s=>[rt(mn,14,13,10,s*9.4,113,29,0,s*.2,s*.25),at("#b5a682",[s*1,117.6,35,2.4],[s*9,122,33.6,3.6],[s*19,125,24,2.4]),at("#b5a682",[s*18,114,24,3],[s*17,105,28,3.4],[s*10,102,32,2])]),...Vn(9.4,112.6,34.2,9.6,5.4,"#ff2a0a",3.6),O(Un(3.6,8,3),mn,0,106,33.6),rt(mn,28,16,24,0,96,19),Ct(rt("#ff5a14",19,5,6,0,94.4,28),1.8),at("#b5a682",[-16,98,8,3],[-14,88.4,22,4],[0,86.6,31,4.6],[14,88.4,22,4],[16,98,8,3]),...tn(7,27,101.4,34,9,!0,"#fff3d6"),...tn(6,24,89,34,8,!1,"#fff3d6"),...Te(s=>[at("#2a1d14",[s*14,128,12,5.4],[s*28,137,12,4.8],[s*40,152,14,3.4],[s*41,172,17,.3]),at("#2a1d14",[s*28,137,12,3.4],[s*44,138,16,2.4],[s*56,147,20,.3]),at("#2a1d14",[s*24,134,12,3],[s*25,150,8,2.2],[s*20,165,6,.3]),at("#2a1d14",[s*40,152,14,2.4],[s*51,160,12,1.6],[s*56,170,12,.3])])],mummy:()=>[cn("#b8a276",[11,5.4,3.8],[15,5.2,3.7,.2],[21,6.8,4.4,.8],[25,5.4,3.8,1.4],[28,2.6,2.6,1.8]),...[13,17,21,24].map((s,t)=>rt(t%2?"#8f7b54":"#d6c196",12+(t===2?2.4:0),2.4,8.4+(t===2?1:0),0,s,.4+t*.25,.14,0,t%2?.2:-.16)),cn("#c4ae80",[25.6,2.6,3,2.6],[28,4.6,4.8,2.4],[32,5.4,5.4,2],[36,4.4,4.6,1.6],[38,1,1,1.6]),...[29.4,35.4].map((s,t)=>rt(t%2?"#8f7b54":"#ddc99e",11,2.2,11,0,s,2,.08,0,t%2?-.24:.2)),rt("#1c120a",9,3.8,4,0,32.4,5.6),...Vn(2.4,32.4,7.4,3,2,"#5affc0",3.2),rt("#1c120a",5.6,4,3,0,27.6,6),...tn(4,5,29.2,7.4,2.4,!0,"#d8cba0"),at("#d6c196",[-4,30,-3,.9],[-7,24,-6,.8],[-6,17,-8,.2]),at("#d6c196",[4,16,-3.6,.9],[5,11,-6,.8],[6,6,-7,.2]),...Te(s=>[...He([at("#b8a276",[s*5.8,24,1,2.5],[s*8,22.6,5,2.1],[s*7.6,24,12,1.7],[s*7.6,24.4,15,2.1]),rt("#ddc99e",4.8,4.6,2,s*7.8,23.4,8.6,.3,0,0),at("#d6c196",[s*7.6,23,12,.8],[s*8,18,12.6,.7],[s*7.4,13,11.4,.2]),...hi(3,s*7.6,24.6,15.6,1.4,5,.7,"#3a2a18")],24,1,.22,s>0?0:Math.PI),...He([at("#a8925f",[s*3,13,0,3],[s*3.8,7.4,.8,2.4],[s*3.6,2.4,0,2]),rt("#ddc99e",5.6,2.2,5.8,s*3.6,7,.4,0,0,s*.24),rt("#8f7b54",4.8,3,8.4,s*3.6,1.4,1.6)],12,0,.6,s>0?Math.PI:0)])],skeleton:()=>[at(jn,[0,11,-.6,1.4],[0,17,-2,1.2],[0,23,-1.8,1.2],[0,29,.6,1.3]),...Te(s=>[16,19.4,22.8].map((t,e)=>at(e%2?"#cfc2a2":jn,[0,t+1,-2,.8],[s*(4.6+e*.5),t+.8,-.6,.9],[s*(4.4+e*.4),t-.4,2.8,.8],[s*.4,t-.8,4,.6]))),at(jn,[-7,25.4,0,1.2],[0,24.6,2.2,1],[7,25.4,0,1.2]),rt("#cfc2a2",9.4,4,5.4,0,12.4,0),cn("#efe6cc",[30,3.6,4,3],[32.6,5,5,2.4],[36,5.7,5.9,1.4],[39.4,4,4.4,1],[40.8,.8,.8,1]),at("#cfc2a2",[-4.4,31,1.6,1.1],[-3,27.8,5,1.3],[0,27.2,7,1.5],[3,27.8,5,1.3],[4.4,31,1.6,1.1]),rt(mn,3.9,4,2.6,-2.4,34,6.6),rt(mn,3.9,4,2.6,2.4,34,6.6),...Vn(2.4,34,7.7,2.4,1.8,"#4ab4ff",3.8),O(Un(1.2,2.4,3),mn,0,31.6,7.2),...tn(5,6,31,7.2,2.4,!0,"#fff8e4"),...Te(s=>[...He([at(jn,[s*7,25,0,1.7],[s*7.8,21,0,.9],[s*8,17,1.4,1.5],[s*8,16.6,7,.8],[s*8,17,11,1.4]),...s>0?[at("#4a3322",[8,17,9,.9],[8,17,15,.9]),at("#8a6a3a",[5,17,15.6,.7],[8,17,14.8,1.1],[11,17,15.6,.7]),O(new jt(.3,2.1,23,4).scale(1,1,.35),"#9a8f86",8,17.2,27,_i)]:hi(3,-8,17,11.4,1.3,5,.6,"#fff8e4")],25,0,.6,s>0?0:Math.PI),...He([at(jn,[s*3,12,0,1.7],[s*3.2,9,.6,.9],[s*3,6.6,.8,1.6],[s*3,4,0,.9],[s*3,1.6,0,1.4]),rt("#cfc2a2",3.4,2,7.4,s*3,1,1.8)],12,0,.75,s>0?Math.PI:0)])],reaper:()=>[cn("#0c0a12",[8,13,12],[16,10.6,10],[28,7.6,7],[37,11,7.4],[43,10,7.4],[47,4,4]),...[0,1,2,3,4,5,6,7].map(s=>{const[t,e]=[Math.cos(s*.785),Math.sin(s*.785)];return at(s%2?"#07060b":"#16121f",[t*9,14,e*8.6,4],[t*11.6,7,e*11,2.8],[t*11,.8+s%3*1.5,e*11-2,.2])}),...Te(s=>[at("#0c0a12",[s*9,42,-1,4],[s*14.6,47,-2,2.6],[s*17,54,-4,.2])]),cn("#0c0a12",[41,11,8,-1],[47,9.6,8.6,-1.4],[54,9,9,-1.6],[60,6.8,7.8,-4],[65,3,4,-8],[67,.4,.5,-13]),rt("#040306",14,16,7,0,51,4.6),rt("#efe6cc",10.4,10.4,7.6,0,52,6),rt("#cfc2a2",7,5.4,5.6,0,45.4,6.6),...tn(6,6.2,48.2,9.6,3,!0,"#fff8e4"),rt(mn,3.9,4.2,2.2,-2.4,51.8,9),rt(mn,3.9,4.2,2.2,2.4,51.8,9),...Vn(2.4,51.7,10.1,2.8,2,"#ff1a2a",4),Ct(at("#8a2aff",[0,38,8,.3],[0,28,7.8,.7],[0,18,10.4,.3]),1.3),...He([at("#16121f",[9.6,42,0,4],[14,35,3,3.8],[14,30.4,9.6,4.6]),rt("#efe6cc",4,4,5,14,29.6,14),at("#3a281a",[14,2,9.6,1],[14.4,30,14.4,1.2],[13.8,56,15.6,1.1],[14,78,20,1]),ho("#c8ccd8",.3,14,[77,17,2.4],[80,27,4.4],[76,39,4],[66,49,2.4],[54,54,.1]),Ct(ho("#c050ff",.4,14,[75,20,.6],[76,28,.9],[72,37.6,.9],[63.6,47,.6],[54,53.4,.1]),2.2)],42,0,.5,0),...He([at("#16121f",[-9.6,42,0,4],[-14,35,3,3.8],[-13.4,30,9.6,4.6]),...hi(4,-13.4,30,11,1.8,9,.9,"#efe6cc")],42,0,.35,Math.PI)],pharaoh:()=>[cn("#241a14",[46,19,15],[58,18,14],[74,25,18],[88,31,20],[98,24,17],[108,12,12]),...[98,91,84].map((s,t)=>O(new $n(1,.13,7,20).rotateX(_i).scale(25+t*4,26,18.4+t*1.6),t%2?"#1f4fa8":"#e8b83a",0,s,0)),Ct(rt("#3affd0",13,13,7,0,79,20),2.4),cn("#e6d8b0",[25,32,27],[32,29,24],[44,22,18],[52,20,16]),rt("#1f4fa8",15,38,7,0,36,22,-.2,0,0,4),...[24,32,40,48].map(s=>rt("#e8b83a",16.4,3,7.6,0,s,24.8-(s-24)*.21,-.2,0,0,4)),O(new $n(1,.14,7,20).rotateX(_i).scale(21,20,17),"#e8b83a",0,52,0),cn("#1a1310",[100,9,9,0],[110,11,12,3],[121,13,14.6,3],[131,10.6,12,1],[137,3,4,0]),at("#1a1310",[0,121,10,9.4],[0,118,23,6.8],[0,115.6,36,5],[0,115.4,41,3.8]),rt("#050304",7,5,5,0,118,45),at("#2c1f18",[0,110,8,5],[0,107,22,3.6],[0,106.6,36,2.2]),rt("#4a0f0c",8,4.6,26,0,110,25,.08),...tn(6,7,112,42,6,!0),...Te(s=>[...[20,27,34].map(t=>O(Un(1.5,5.6),jn,s*4.4,110.4,t,Math.PI)),at("#1a1310",[s*7,131,0,5.6],[s*10,144,-2,5.4],[s*11.6,157,-4,3],[s*12,168,-5,.3]),at("#1f4fa8",[s*11,133,-3,6],[s*16.6,122,-3,7.4],[s*18,108,1,7],[s*17,94,8,5]),...[98,106,114,122].map(t=>O(new $n(7.2,1.3,6,14),"#e8b83a",s*17.2,t,4.4-(t-98)*.33,_i-.3)),rt("#e8b83a",36,24,30,s*34,98,0,0,0,-s*.25),at("#e8b83a",[s*40,104,-1,5],[s*49,114,-2,3.6],[s*52,127,-3,.3]),...He([at("#241a14",[s*34,96,0,9.6],[s*43,80,2,8.6],[s*45,64,8,6.8],[s*46,50,18,7],[s*46,43,27,6]),O(new jt(8.4,8,10,12),"#e8b83a",s*45.4,60,10.4,-.5),...hi(3,s*46,42,30,5,13,2.4,"#e8d9a8"),...s>0?[O(new jt(2.2,2.2,130,8),"#e8b83a",46,74,30),O(new $n(13,3,8,18,Math.PI*1.4),"#1f4fa8",46,144,38,0,_i,0),Ct(rt("#ff8a1a",15,15,15,46,142,36),3)]:[]],94,0,.34,s>0?0:Math.PI),...He([at("#241a14",[s*13,34,0,10],[s*14.6,22,2,8.6],[s*14,8,0,6.6]),O(new jt(8.6,8,6,12),"#e8b83a",s*14,12,0),rt("#1a1310",17,10,29,s*14,4.4,5),...hi(3,s*14,4,16,5,6,2)],30,0,.42,s>0?Math.PI:0)]),...Vn(6.6,124,16,8,4.4,"#ffc21a",3.6),Ct(rt("#ff2a1a",6,8,5,0,133,12),2.6),Ct(O(new $n(31,2.6,8,36),"#ffb020",0,132,-13),1.7)],lich:()=>[cn("#1a1430",[18,40,36],[34,32,28],[52,23,20],[70,18,13],[92,20,12],[104,10,9]),...Array.from({length:11},(s,t)=>{const[e,n]=[Math.cos(t*.571),Math.sin(t*.571)];return at(t%2?"#0e0a1c":"#2a1f4a",[e*29,36,n*26,11],[e*36,18,n*33,7.6],[e*34,2+t%3*4,n*33-5,.4])}),...Te(s=>[66,75,84,93].map(t=>at("#cfc2a2",[s*1,t-2,18,1.8],[s*11,t-1,17.4,2.4],[s*20,t+2,9,2.4],[s*22,t+4,-2,1.6]))),at("#efe6cc",[0,98,15,2.6],[0,80,17.6,2.4],[0,58,18,1.4]),Ct(rt("#3affb0",16,18,14,0,80,14),3),...Te(s=>[rt("#2a1f4a",44,28,34,s*29,101,-2,0,0,-s*.25),...[0,1,2].map(t=>at("#cfc2a2",[s*(20+t*10),108-t*3,-4,4.6],[s*(25+t*15),122-t*6,-6,3.2],[s*(25+t*19),138-t*9,-10,.3])),...He([at("#1a1430",[s*30,100,0,11],[s*43,84,4,9.6],[s*47,70,14,10],[s*47,60,27,13]),at("#efe6cc",[s*47,62,24,3],[s*47,57,37,2.6],[s*47,56,45,5]),...hi(4,s*47,56,46,4,18,1.9,"#fff8e4"),...s>0?[at("#3a2a44",[47,0,46,2],[49,40,46,2.6],[45.6,90,46,2.6],[47,148,46,3.4]),...[0,1,2,3].map(t=>{const[e,n]=[Math.cos(t*_i),Math.sin(t*_i)];return at("#cfc2a2",[47+e*2,146,46+n*2,2.6],[47+e*15,158,46+n*15,2.4],[47+e*15,176,46+n*15,1.6],[47+e*6,190,46+n*6,.3])}),Ct(O(new us(11),"#3affb0",47,170,46),3)]:[Ct(rt("#3affb0",15,15,15,-47,70,58),2.6)]],102,0,.26,s>0?0:Math.PI)]),rt("#efe6cc",36,36,36,0,133,4),rt("#efe6cc",25,15,18,0,120,13),rt(mn,22,14,18,0,112,11),at("#cfc2a2",[-14,118,2,3],[-12,107,14,3.6],[0,104.6,22,4],[12,107,14,3.6],[14,118,2,3]),...Te(s=>[rt(mn,12.4,13,9,s*7.8,130,18,0,s*.2,s*.2),at("#cfc2a2",[s*1,135,22.4,1.8],[s*8,139.6,21,2.8],[s*16,140,11,1.6]),at("#cfc2a2",[s*15,130,13,2.4],[s*13,122,18,2.8],[s*7,119,21,1.4])]),...Vn(7.8,130,22.6,7.6,5,"#3affb0",4),O(Un(3.4,7,3),mn,0,122.6,22),...tn(8,21,118,23,8,!0,"#fff8e4"),...tn(7,19,107.4,23,6,!1,"#fff8e4"),...Js(147,4,18,24,"#d8a83a",9),Ct(rt("#b45aff",9,10,7,0,148,22),3)],hollowking:()=>[cn("#17131a",[54,24,19],[66,25,20],[82,33,25],[102,42,28],[115,34,24],[126,14,14]),rt("#070508",42,48,16,0,86,20),Ct(rt("#ff4a0a",28,36,14,0,86,23),3),...Te(s=>[...[106,96,86,76,67].map((t,e)=>at("#4a4048",[s*1,t-4,32-e*.6,1.8],[s*11,t,32-e,2.8],[s*(24-e),t+5,23-e,3],[s*(33-e*2),t+8,8,1.8])),rt("#241d28",58,38,50,s*41,116,-2,0,0,-s*.3),...[0,1,2].map(t=>at("#0c0a0e",[s*(30+t*12),126-t*5,-4,6.4-t*.8],[s*(35+t*17),142-t*8,-5,4.6-t*.6],[s*(33+t*22),162-t*12,-10,.3])),Ct(at("#ff4a0a",[s*32,133.4,8,.6],[s*42,134,5,1.6],[s*54,128,4,1.4],[s*62,119,4,.4]),2.2),...[0,1,2,3,4].map(t=>O(ea([[0,-40+t*5,0,2],[s*-2,-14,0,7],[0,12,0,5.4],[s*9,40-t*5,0,.3]]).scale(1,1,.3),t%2?"#2a222e":"#17131a",s*(44+t*17),128-t*13,-30,.1,0,-s*(.75+t*.22))),...He([at("#241d28",[s*42,112,0,15],[s*54,94,3,12.6],[s*58,74,8,10],[s*59,58,16,13],[s*59,42,26,12]),at("#0c0a0e",[s*60,78,0,6],[s*65,82,-12,4],[s*67,92,-21,.3]),at("#17131a",[s*58.6,68,11,13],[s*59,54,18,15],[s*59,46,24,13]),Ct(at("#ff4a0a",[s*50,102,13,.6],[s*56,91,15.6,1.8],[s*54,80,17.6,1.6],[s*58,70,24,.5]),2.4),rt("#17131a",20,18,20,s*59,38,36),...s>0?[at("#3a2a22",[60,38,22,3.4],[60,38,56,3.4]),at("#4a4048",[40,38,66,1.4],[50,38,58,4],[60,38,56,5],[70,38,58,4],[80,38,66,1.4]),O(new jt(.6,11,134,4).scale(1,1,.34),"#2e2834",60,38,124,_i),Ct(O(new jt(.3,3,108,4).scale(1,1,1.4),"#ff5a14",60,38,116,_i),2.4)]:hi(4,-59,36,42,6,24,3.4,"#d6c9a6")],112,0,.36,s>0?0:Math.PI),...He([at("#241d28",[s*17,58,0,15],[s*22,42,3,13],[s*21,26,0,12],[s*21,12,2,13]),rt("#17131a",24,20,18,s*22,40,9),at("#0c0a0e",[s*22,42,15,5.4],[s*22,50,22,3.6],[s*22,60,25,.3]),rt("#0c0a0e",30,15,44,s*21,6,8),...hi(3,s*21,6,26,9,13,4,"#4a4048")],56,0,.4,s>0?Math.PI:0)]),cn("#241d28",[50,33,23],[58,32,22],[66,25,20]),...[-22,-8,8,22].map((s,t)=>O(ea([[0,18,0,9],[0,0,1,9],[t%2?2:-2,-20,-1,.6]]).scale(1,1,.35),"#3a0f10",s,38,19)),cn("#17131a",[118,12,13,5],[127,17,17,8],[140,20,20,8],[154,19,19,7],[164,10,11,6],[167,2,2,6]),rt("#050304",31,30,16,0,142,21,0,0,0,3),...Vn(8.2,147,28.8,11,6,"#ff2a0a",4.4),...[-9,-3,3,9].map(s=>Ct(at("#ff5a14",[s,136,28-Math.abs(s)*.25,.8],[s*.9,130,28-Math.abs(s)*.25,1.4],[s*.7,125,25,.5]),2)),at("#4a4048",[0,125,26,2.4],[0,138,30.4,3],[0,154,28.6,3.4],[0,165,17,2]),...Te(s=>[at("#241d28",[s*1,151,31,2.6],[s*10,156,28,4],[s*20,161,17,3]),at("#0c0a0e",[s*14,158,6,8],[s*34,164,6,7],[s*46,182,9,4.6],[s*42,210,14,.4]),at("#0c0a0e",[s*9,162,2,5.6],[s*17,178,-2,4],[s*16,198,-8,.3])]),...Js(163,6,16,26,"#8a6a2a",9),Ct(rt("#ff2a0a",10,12,8,0,164,22),3)]},uo=q.thirdPerson;class ry{constructor(t,e,n){_(this,"group",new Ei);_(this,"shadow");_(this,"body",new Ei);_(this,"rig");_(this,"landSquash",0);_(this,"wasAirborne",!1);_(this,"slideAmount",0);_(this,"fallen",0);_(this,"moved",0);_(this,"pace",0);_(this,"walkPhase",0);_(this,"lastX");_(this,"lastY");_(this,"ghost",!1);this.unit=t,this.scene=e,this.shadow=n,this.rig=Id(t.hero.id),this.group.scale.setScalar(uo.heroScale),this.body.add(this.rig.root),this.group.add(this.body),this.lastX=t.player.x,this.lastY=t.player.y,e.add(this.group,n)}dispose(){var e;this.scene.remove(this.group,this.shadow),kd(this.rig),this.shadow.geometry.dispose();const t=this.shadow.material;(e=t.alphaMap)==null||e.dispose(),t.dispose()}draw(t,e,n){const i=this.unit,a=i.player,r=!i.grounded;this.wasAirborne&&!r&&(this.landSquash=1),this.wasAirborne=r,this.landSquash=Math.max(0,this.landSquash-e/.16),this.group.position.set(a.x,i.pz,a.y);const o=Math.hypot(a.x-this.lastX,a.y-this.lastY);this.lastX=a.x,this.lastY=a.y,this.moved=o<50?o:0;const l=e>0?Math.min(1,o/e/a.speed):0;this.pace=i===t.local?l:this.pace+(l-this.pace)*(1-Math.exp(-12*e)),this.slideAmount+=((i.sliding?1:0)-this.slideAmount)*(1-Math.exp(-14*e));const c=this.slideAmount<.01?0:this.slideAmount;i.sliding||(this.walkPhase+=this.moved/(46*uo.heroScale)*Math.PI),_v(this.rig,this.walkPhase,this.pace,r,n,c,i.attack),this.group.rotation.y=i.heading,this.group.visible=!(a.invuln>0&&!i.down&&Math.floor(a.invuln*20)%2===0),this.setGhost(a.invisTime>0||i.busy);const u=1+(r?Math.max(-1,Math.min(1,i.pvz/uo.movement.jumpSpeed)):0)*.16-this.landSquash*.22-c*.12;this.body.scale.set(1/Math.sqrt(u),u,1/Math.sqrt(u)),this.fallen+=((i.down?1:0)-this.fallen)*(1-Math.exp(-8*e)),this.body.rotation.x=((r?.15:0)*(1-c)-.6*c)*(1-this.fallen)-Math.PI/2*this.fallen,this.body.position.y=-7*c+8*this.fallen;const f=t.as(i,()=>t.floorZ),d=Math.max(.45,1-Math.max(0,i.pz-f)/220);this.shadow.position.set(a.x,f+1.5,a.y),this.shadow.scale.setScalar(q.player.radius*1.5*uo.heroScale*d),this.shadow.material.opacity=.5*d,this.shadow.visible=this.group.visible}setGhost(t){t!==this.ghost&&(this.ghost=t,this.rig.root.traverse(e=>{const n=e.material;n&&(n.transparent=t,n.opacity=t?.35:1,n.needsUpdate=!0)}))}}const hn=q.thirdPerson,Ql=q.spawning.maxEnemies+q.spawning.horde.extraCap,oy=[new ut("#00f0ff"),new ut("#39ff88"),new ut("#ff2bd6")],jl=new ut("#ffffff"),ly=new ut(3.2,3.2,3.2),cy={runner:19,tank:12,swarm:32,charger:20,bomber:16,splitter:0,splitling:0,phantom:3,hive:11,mite:34,boss:6,mummy:11,skeleton:18,reaper:5,pharaoh:6,lich:3,hollowking:6},hy=new ut(.75,1.05,1.7),uy=new ut(.8,1.35,.65),fy=new ut(.85,1.05,1.35);function dy(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.6,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Xo(s)}function Sf(s){return new Jt({color:660486,alphaMap:dy(),transparent:!0,opacity:s,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})}function wf(){const s=new ta(1,20);return s.rotateX(-Math.PI/2),s}class py{constructor(t){_(this,"renderer");_(this,"scene",new ad);_(this,"camera");_(this,"yaw",0);_(this,"pitch",hn.camera.startPitch);_(this,"composer");_(this,"bloom");_(this,"palette",new w2);_(this,"smoothRatio",1);_(this,"views",new Map);_(this,"focusView",null);_(this,"camGround",0);_(this,"lastGround",0);_(this,"lift",0);_(this,"baseFov",70);_(this,"fovKick",0);_(this,"enemyShadows");_(this,"effects");_(this,"lootRender");_(this,"shrineRender");_(this,"altarRender");_(this,"landmarkRender");_(this,"enemyMeshes",new Map);_(this,"outlines",new Map);_(this,"gemMesh");_(this,"menuShot",null);_(this,"camPos",new H);_(this,"dummy",new ke);_(this,"hasCamPos",!1);_(this,"world",null);_(this,"worldRender",null);this.renderer=new Rd({antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Wn,this.renderer.info.autoReset=!1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ar,this.renderer.shadowMap.autoUpdate=!1,t.appendChild(this.renderer.domElement),this.renderer.domElement.tabIndex=0;const e=new ut(hn.fog.color);this.scene.background=e,this.scene.fog=new yh(e.clone(),hn.fog.near,hn.fog.far),this.camera=new fi(70,1,2,14e3);const n=A2(),i=C2(new ut(1.5,.42,.05));for(const r of Qo){const o=we[r],l=sy(r,o.radius*hn.enemyScale),c=En(r)?24:Ql,h=new Bc(new Float32Array(c),1);h.setUsage(Ai),l.setAttribute("gait",h);const u=new ni(l,n,c);if(u.instanceMatrix.setUsage(Ai),u.setColorAt(0,jl),u.frustumCulled=!1,u.count=0,u.receiveShadow=!0,this.scene.add(u),this.enemyMeshes.set(r,u),En(r)){const f=new ni(l,i,c);f.instanceMatrix=u.instanceMatrix,f.frustumCulled=!1,f.count=0,this.scene.add(f),this.outlines.set(r,f)}}this.effects=new U_(this.scene),this.lootRender=new F_(this.scene),this.shrineRender=new O_(this.scene),this.altarRender=new vv(this.scene),this.landmarkRender=new Xv(this.scene),this.enemyShadows=new ni(wf(),Sf(.4),Ql),this.enemyShadows.instanceMatrix.setUsage(Ai),this.enemyShadows.frustumCulled=!1,this.enemyShadows.count=0,this.scene.add(this.enemyShadows),this.gemMesh=new ni(new us(6,0),g2(.9),q.xp.maxGemsOnField),this.gemMesh.setColorAt(0,jl),this.gemMesh.frustumCulled=!1,this.gemMesh.count=0,this.scene.add(this.gemMesh),this.composer=new dv(this.renderer,new zn(1,1,{type:On,samples:4})),this.composer.addPass(new mv(this.scene,this.camera));const a=hn.bloom;this.bloom=new Oa(new Ot(256,256),a.strength,a.radius,a.threshold),this.composer.addPass(this.bloom),this.composer.addPass(new pv),this.composer.addPass(this.palette)}applySettings(t){this.bloom.enabled=t.bloom,this.baseFov=t.fov,this.camera.fov=t.fov,this.smoothRatio=Math.min(t.maxPixelRatio,window.devicePixelRatio||1),this.resize()}resize(){const t=window.innerWidth,e=window.innerHeight,n=this.renderer.domElement;n.style.width=n.style.height="",this.renderer.setPixelRatio(this.smoothRatio),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}turn(t,e){this.yaw-=t,this.pitch=Math.max(hn.camera.minPitch,Math.min(hn.camera.maxPitch,this.pitch+e))}rightVector(){return{x:-Math.cos(this.yaw),y:Math.sin(this.yaw)}}draw(t,e,n){var u;this.renderer.info.reset();const i=this.dummy;this.syncViews(t);for(const f of this.views.values())f.draw(t,e,n);const a=t.focusOf(t.local),r=this.views.get(a.id);if(this.focusView=r,e>0){const f=(r.moved/e/a.player.speed-1.1)/(hn.movement.slide.maxSpeed-1.1);this.fovKick+=(Math.max(0,Math.min(1,f))*hn.camera.speedFov-this.fovKick)*(1-Math.exp(-6*e)),this.camera.fov=this.baseFov+this.fovKick,this.camera.updateProjectionMatrix()}const o=f=>{let d=1/0;for(const p of t.units)p.down||(d=Math.min(d,Math.hypot(p.player.x-f.x,p.player.y-f.y)));return d},l=new Map;let c=0;for(const f of t.enemies){if(f.dead)continue;const d=this.enemyMeshes.get(f.kind);if(!d)continue;const p=l.get(f.kind)??0;if(p>=d.instanceMatrix.count)continue;l.set(f.kind,p+1);const x=this.poseEnemy(f,this.menuShot?n*.3:n,o(f)),m=En(f.kind),g=!!this.menuShot||t.freezeTime>0||m&&f.phase==="move"&&f.fireTimer<hn.boss.plantTime;d.geometry.attributes.gait.setX(p,f.id*1.7+(g?0:n*(cy[Zc(f.kind)]??10)*(m&&Zc(f.kind)!==f.kind?.5:1))),i.updateMatrix(),d.setMatrixAt(p,i.matrix),d.setColorAt(p,f.flash>0||x?ly:t.freezeTime>0?hy:f.poisonTime>0?uy:f.slowTime>0||f.chill>0?fy:jl),c<Ql&&(i.position.set(f.x,f.z+1.2,f.y),i.rotation.set(0,0,0),i.scale.set(f.r*1.25,1,f.r*1.25),i.updateMatrix(),this.enemyShadows.setMatrixAt(c++,i.matrix))}this.enemyShadows.count=c,this.enemyShadows.instanceMatrix.needsUpdate=!0;for(const[f,d]of this.enemyMeshes){d.count=l.get(f)??0;const p=this.outlines.get(f);p&&(p.count=this.menuShot?0:d.count),d.instanceMatrix.needsUpdate=!0,d.geometry.attributes.gait.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}let h=0;for(const f of t.gems)i.position.set(f.x,f.z+10+Math.sin(n*3+f.x*.05)*3,f.y),i.rotation.set(0,n*2+f.y,0),i.scale.setScalar(f.value>=20?1.7:f.value>=5?1.3:1),i.updateMatrix(),this.gemMesh.setMatrixAt(h,i.matrix),this.gemMesh.setColorAt(h,oy[f.value>=20?2:f.value>=5?1:0]),h++;this.gemMesh.count=h,this.gemMesh.instanceMatrix.needsUpdate=!0,this.gemMesh.instanceColor&&(this.gemMesh.instanceColor.needsUpdate=!0),this.effects.draw(t,e,n),this.lootRender.draw(t,n),this.shrineRender.draw(t,n),this.altarRender.draw(t,n),this.landmarkRender.draw(t,n),this.menuShot?this.menuCamera(this.menuShot,r.group.position,n):t.as(a,()=>this.updateCamera(t,e)),(u=this.worldRender)!=null&&u.update(r.group.position,this.camera.position,!!this.menuShot)&&(this.renderer.shadowMap.needsUpdate=!0),this.composer.render()}poseEnemy(t,e,n){var p,x;const i=this.dummy,a=t.id*1.7;let r=0,o=0,l=0,c=1,h=1,u=!1;const f=t.kind==="reaper"||t.kind==="lich"||t.kind==="dreadwraith";switch(En(t.kind)?"boss":t.kind){case"reaper":r=12+Math.sin(e*3+a)*6,o=.22;break;case"mummy":l=Math.sin(e*5.5+a)*.12,r=Math.abs(Math.sin(e*5.5+a))*1.5;break;case"tank":r=Math.abs(Math.sin(e*5+a))*1.5,l=Math.sin(e*5+a)*.07;break;case"phantom":r=8+Math.sin(e*3+a)*5,o=.18,t.phase==="blink"&&(c=Math.max(.05,t.phaseTimer/(((p=we.phantom.blink)==null?void 0:p.telegraph)??1)),h=1.2-c*.2);break;case"hive":h=1+Math.sin(e*4+a)*.04;break;case"mite":case"swarm":r=Math.abs(Math.sin(e*24+a))*1.2;break;case"charger":t.phase==="windup"?(o=-.3,l=Math.sin(e*40)*.06):t.phase==="dash"?(o=.12,r=Math.abs(Math.sin(e*22+a))*4):r=Math.abs(Math.sin(e*11+a))*3;break;case"bomber":if(l=Math.sin(e*8+a)*.14,t.phase==="fuse"){const m=((x=we.bomber.explode)==null?void 0:x.fuse)??1,g=1-Math.max(0,t.phaseTimer)/m;c=1+g*.35,h=1+g*.25,u=Math.sin(e*(14+g*30))>0}break;case"splitter":case"splitling":{const m=Math.sin(e*7+a);h=1+m*.14,c=1/Math.sqrt(h),r=Math.max(0,m)*3;break}case"boss":{const m=q.thirdPerson.boss.plantTime;if(t.phase==="blink")c=Math.max(.05,t.phaseTimer/.6),h=1.2-c*.2;else if(t.phase==="dash")o=.3;else if(t.fireTimer<m){const g=1-Math.max(0,t.fireTimer)/m;o=-.22*g,h=1+.08*g,u=Math.sin(e*(10+g*30))>.3}else r=Math.abs(Math.sin(e*3+a))*3,l=Math.sin(e*3+a)*.05;f&&(r+=14+Math.sin(e*2)*6);break}default:r=Math.abs(Math.sin(e*13+a))*5,o=.12}if(t.climbing){const m=Math.sin(e*16+a);return i.position.set(t.x+Math.sin(t.heading)*t.r*.4,t.z+t.r*.4+Math.abs(m)*3,t.y+Math.cos(t.heading)*t.r*.4),i.rotation.set(-1.25,t.heading,m*.16,"YXZ"),i.scale.set(c,h,c),u}const d=t.r+75;if(n<d&&t.phase==="move"&&!En(t.kind)&&t.kind!=="hive"){const m=Math.max(0,Math.sin(e*8+a));o+=m*.4-.12,r+=m*t.r*.25}return t.rising>0&&(r-=t.r*3*(t.rising/hn.pursuit.riseTime)),i.position.set(t.x,t.z+r,t.y),i.rotation.set(o,t.heading,l,"YXZ"),i.scale.set(c,h,c),u}syncViews(t){for(const[e,n]of this.views)t.units.includes(n.unit)||(n.dispose(),this.views.delete(e));for(const e of t.units)this.views.has(e.id)||this.views.set(e.id,new ry(e,this.scene,new Pe(wf(),Sf(.5))))}setMenuShot(t){!t&&this.menuShot&&(this.camera.clearViewOffset(),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.resetCamera()),this.menuShot=t}menuCamera(t,e,n){const i=t.angle+Math.sin(n*.22)*.07,a=Math.min(1,Math.max(0,this.camera.aspect-.9));this.camera.position.set(e.x+Math.sin(i)*285,e.y+62+Math.sin(n*.31)*5,e.z+Math.cos(i)*285),this.camera.lookAt(e.x,e.y+74,e.z),this.camera.fov=46;const r=window.innerWidth,o=window.innerHeight;this.camera.setViewOffset(r,o,-.19*a*r,0,r,o)}updateCamera(t,e){var T,v;const n=hn.camera,i=t.player;this.lift+=(this.wantedLift(t)-this.lift)*(this.hasCamPos?1-Math.exp(-6*e):1);const a=Math.min(n.maxPitch,this.pitch+this.lift),r=Math.cos(a),o=Math.sin(this.yaw)*r,l=-Math.sin(a),c=Math.cos(this.yaw)*r,h=-Math.cos(this.yaw),u=Math.sin(this.yaw),f=i.x+h*n.shoulder;(t.grounded||!this.hasCamPos)&&(this.lastGround=t.pz);const d=t.pz-this.lastGround,p=d>0?this.lastGround+Math.min(d,n.jumpBand)*n.jumpFollow+Math.max(0,d-n.jumpBand):t.pz,x=t.grounded?n.heightSharpness:n.airSharpness;this.camGround+=(p-this.camGround)*(this.hasCamPos?1-Math.exp(-x*e):1);const m=this.camGround+n.lookHeight-hn.movement.slide.cameraDrop*(((T=this.focusView)==null?void 0:T.slideAmount)??0),g=i.y+u*n.shoulder,M=new H(f-o*n.distance,Math.max(12,m-l*n.distance),g-c*n.distance);let y=!1;const b=Math.max(m,t.floorZ+30);if(this.world){const S=i.x,D=b,L=i.y;let w=1;for(const R of[0,-20,n.sideClearance])w=Math.min(w,this.world.raycast(S,D,L,M.x+h*R,M.y-Math.abs(R)*.4,M.z+u*R));if(w<1){const R=Math.hypot(M.x-S,M.y-D,M.z-L)||1,k=Math.max(.05,w-hn.map.cameraCollisionPadding/R);M.set(S+(M.x-S)*k,D+(M.y-D)*k,L+(M.z-L)*k),y=!0}}if(this.hasCamPos?y&&M.distanceToSquared(new H(i.x,m,i.y))<this.camPos.distanceToSquared(new H(i.x,m,i.y))?this.camPos.copy(M):this.camPos.lerp(M,1-Math.exp(-14*e)):(this.camPos.copy(M),this.hasCamPos=!0),this.world&&this.camPos.y<this.world.terrainHeight(this.camPos.x,this.camPos.z)+10){this.camPos.copy(M);const S=new H(i.x,b,i.y);for(let D=0;D<12&&this.camPos.y<this.world.terrainHeight(this.camPos.x,this.camPos.z)+10;D++)this.camPos.lerp(S,.2)}this.camera.position.copy(this.camPos),this.camera.lookAt(f+o*10,m+l*10,g+c*10);const A=(v=this.focusView)==null?void 0:v.group;A&&this.camPos.distanceTo(A.position)<75&&(A.visible=!1)}wantedLift(t){if(!this.world)return 0;const e=hn.camera,n=t.player;for(let i=0;i<=e.maxLift;i+=.12){const a=Math.min(e.maxPitch,this.pitch+i),r=Math.cos(a)*e.distance;if(this.world.raycast(n.x,t.pz+18,n.y,n.x-Math.sin(this.yaw)*r,t.pz+e.lookHeight+Math.sin(a)*e.distance,n.y-Math.cos(this.yaw)*r)>=1)return i}return 0}setWorld(t){if(this.world===t)return;this.worldRender&&(this.scene.remove(this.worldRender.group),this.worldRender.group.traverse(r=>{var c;const o=r;r.isLight&&r.dispose(),(c=o.geometry)==null||c.dispose();const l=o.material;Array.isArray(l)?l.forEach(h=>h.dispose()):l==null||l.dispose()})),this.world=t;const{sky:e,near:n,far:i}=t.stage.look;this.scene.background.set(e);const a=this.scene.fog;a.color.set(e),a.near=n,a.far=i,this.worldRender=new ny(t),this.worldRender.group.add(E2(t.stage.look)),this.scene.add(this.worldRender.group)}viewInfo(){const t=z0.degToRad(this.camera.fov/2);return{yaw:this.yaw,pitch:this.pitch,halfFov:Math.atan(Math.tan(t)*this.camera.aspect),distance:hn.camera.distance}}resetCamera(){this.hasCamPos=!1,this.effects.clear(),this.lift=0,this.yaw=0,this.pitch=hn.camera.startPitch}stats(){return{calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles}}}const oe=q.thirdPerson.map,Bt=oe.gridSize,me=oe.blockSize,my=oe.hills.levelHeight,Ge=Bn,$e=Jo,fe=oe.edgeThickness*me;function gy(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ef(s){const t=(e,n)=>{let i=Math.imul(e,374761393)^Math.imul(n,668265263)^Math.imul(s,2246822519);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};return(e,n)=>{const i=Math.floor(e),a=Math.floor(n),r=e-i,o=n-a,l=r*r*(3-2*r),c=o*o*(3-2*o),h=t(i,a),u=t(i+1,a),f=t(i,a+1),d=t(i+1,a+1);return h+(u-h)*l+(f-h)*c+(h-u-f+d)*l*c}}const Tf=(s,t)=>s.raised===!0&&t<s.base,qe=kt/120,fo=oe.trees.scale,tc=oe.rocks.scale,Af=s=>s*s*(3-2*s);function qs(s,t,e){if(s.r>0)return Math.hypot(t-s.x,e-s.y)-s.r;const n=Math.max(Math.abs(t-s.x)-s.hx,0),i=Math.max(Math.abs(e-s.y)-s.hy,0);return Math.hypot(n,i)}class Kc{constructor(t,e=La[0]){_(this,"blocks");_(this,"obstacles",[]);_(this,"forest",[]);_(this,"pebbles",[]);_(this,"flowers",[]);_(this,"tufts",[]);_(this,"ruins",[]);_(this,"pools",[]);_(this,"lamps",[]);_(this,"cliffs",new z_);_(this,"pads",[]);_(this,"plateauCount",0);_(this,"highSpots",[]);_(this,"patch");_(this,"pruned",0);_(this,"levels");_(this,"grid",new kf(Ge,$e,150));_(this,"maxExtent",1);_(this,"near",[]);this.seed=t,this.stage=e;const n=e.map,i=e.colors,a=gy(t+e.index*7919),r=w=>w[Math.floor(a()*w.length)],o=w=>w.min+a()*(w.max-w.min);this.patch=Ef(t^1540483477);const l=Ef(t);this.blocks=[];for(let w=0;w<Bt;w++){const R=[];for(let k=0;k<Bt;k++){const P=Math.min(k,w,Bt-1-k,Bt-1-w);R.push({terrain:P<oe.edgeThickness?"forest":"grass",height:0,objects:[]})}this.blocks.push(R)}const c=(w,R,k=0)=>Math.min(w,R,Bt-1-w,Bt-1-R)>=oe.edgeThickness+k,h=[];for(let w=0;w<800&&h.length<n.mountains;w++){const R=o(oe.hills.mountains.radius),k=oe.edgeThickness+R*.8,P=k+a()*(Bt-2*k),I=k+a()*(Bt-2*k);Math.hypot(P-Bt/2,I-Bt/2)<oe.valleyRadius/me+R||h.some(U=>Math.hypot(U.x-P,U.y-I)<U.r+R+2)||h.push({x:P,y:I,r:R})}const u=Math.round(o({min:n.ruins.min,max:n.ruins.max+.99})-.49),f=[];for(let w=0;w<600&&this.ruins.length<u;w++){const R=oe.edgeThickness+2+Math.floor(a()*(Bt-2*oe.edgeThickness-5)),k=oe.edgeThickness+2+Math.floor(a()*(Bt-2*oe.edgeThickness-5)),P=(R+1)*me,I=(k+1)*me;if(!(Math.hypot(P-Ge/2,I-$e/2)<5.5*me)&&!h.some(U=>Math.hypot(U.x-R-1,U.y-k-1)<U.r+2)&&!this.ruins.some(U=>Math.hypot(U.x-P,U.y-I)<5*me)){this.ruins.push({x:P,y:I,hw:0,hd:0}),f.push([R,k]);for(const[U,B]of[[0,0],[1,0],[0,1],[1,1]])this.blocks[k+B][R+U].terrain="ruin"}}const d=new Uint8Array(Bt*Bt);for(const[w,R]of f)for(let k=R-2;k<=R+3;k++)for(let P=w-2;P<=w+3;P++)d[k*Bt+P]=1;for(let w=0;w<Bt;w++)for(let R=0;R<Bt;R++)Math.hypot((R+.5)*me-Ge/2,(w+.5)*me-$e/2)<oe.valleyRadius&&(d[w*Bt+R]=1);n.arena>0?d.fill(1):this.addPlateaus(a,d,h);for(const w of h)for(let R=0;R<Bt;R++)for(let k=0;k<Bt;k++){if(!c(k,R)||d[R*Bt+k])continue;const P=Math.hypot(k+.5-w.x,R+.5-w.y)+(l(k*.5+80,R*.5+80)-.5)*1.6;P<w.r&&(this.blocks[R][k].height=Math.max(this.blocks[R][k].height,Math.floor(w.r-P)+1))}const p=[];for(let w=0;w<n.hills;w++)p.push({r:o(oe.hills.radius),levels:a()<oe.hills.secondLevelChance?2:1});for(let w=0;w<n.bigHills;w++)p.push({r:o(oe.hills.big.radius),levels:oe.hills.big.levels});for(const w of p){const R=oe.edgeThickness+a()*(Bt-2*oe.edgeThickness),k=oe.edgeThickness+a()*(Bt-2*oe.edgeThickness),P=w.r,I=P*(.6+a()*.8);for(let U=0;U<Bt;U++)for(let B=0;B<Bt;B++){if(!c(B,U)||d[U*Bt+B])continue;const W=Math.hypot((B+.5-R)/P,(U+.5-k)/I);if(W>=1)continue;const G=Math.min(w.levels,Math.floor((1-W)*w.levels)+1),K=this.blocks[U][B];K.height=Math.max(K.height,G)}}for(let w=0,R=!0;R&&w<60;w++){R=!1;for(let k=0;k<Bt;k++)for(let P=0;P<Bt;P++){let I=1/0;for(let U=-1;U<=1;U++)for(let B=-1;B<=1;B++){const W=P+B,G=k+U;(B||U)&&W>=0&&G>=0&&W<Bt&&G<Bt&&(I=Math.min(I,this.blocks[G][W].height))}this.blocks[k][P].height>I+1&&(this.blocks[k][P].height=I+1,R=!0)}}this.levels=new Float32Array(Bt*Bt);for(let w=0;w<Bt;w++)for(let R=0;R<Bt;R++)this.levels[w*Bt+R]=this.blocks[w][R].height;for(let w=0;w<Bt;w++)for(let R=0;R<Bt;R++){const k=this.blocks[w][R];if(k.terrain!=="grass")continue;const P=l(R*.3,w*.3),I=l(R*.45+40,w*.45+40);k.terrain=I>.68?"meadow":P>.62?"lightGrass":P<.36?"darkGrass":"grass"}let x=0;for(let w=0;w<Bt;w++)for(let R=0;R<Bt;R++)c(R,w)&&x++;const m=Math.floor((1-oe.openFraction)*x),g=new Set,M=(w,R)=>Math.floor(R/me)*Bt+Math.floor(w/me),y=(w,R)=>g.has(M(w,R))||g.size<m,b=w=>{this.obstacles.push(w),g.add(M(w.x,w.y))},A=(w,R,k,P)=>{if(this.beyond(w,R)>-k-30)return!1;for(const W of this.pools)if(Math.hypot(w-W.x,R-W.y)<W.r+k+20)return!1;if(Math.hypot(w-Ge/2,R-$e/2)<oe.spawnClearRadius+k||this.blocks[Math.floor(R/me)][Math.floor(w/me)].terrain==="ruin")return!1;for(const W of this.obstacles)if(qs(W,w,R)<k+P)return!1;for(const W of this.pads){const G=Math.max(0,Math.min(W.distance+260,(w-W.x)*W.dx+(R-W.y)*W.dy));if(Math.hypot(w-W.x-W.dx*G,R-W.y-W.dy*G)<k+110)return!1}const U=this.cliffs.index(w,R);if(this.cliffs.kind[U]>un||this.cliffs.perch[U])return!1;const B=this.cliffs.at(w,R);for(let W=0;W<8;W++){const G=W/8*Math.PI*2;if(Math.abs(this.cliffs.at(w+Math.cos(G)*(k+65),R+Math.sin(G)*(k+65))-B)>1)return!1}return!0};for(const w of this.ruins)a()<oe.ruinTowers.chance?this.buildTowerRuin(w,a,b):this.buildRuin(w,a,b);this.findHighSpots(),this.addSpecials(a,o,A,y,b);const T=n.flora==="cactus"?.55:n.flora==="dead"?.85:1,v=n.flora==="cactus"?.5:1,S=(w,R,k)=>{const P=(230+a()*120)*k*T,I=this.terrainHeight(w,R);return{kind:"tree",x:w,y:R,r:(13+a()*5)*k,hx:0,hy:0,base:I,top:I+P,trunk:P*.22,canopy:(50+a()*22)*k*v,shade:Math.floor(a()*3)}};for(let w=0,R=0;w<n.groves&&R<900;R++){const k=fe+a()*(Ge-2*fe),P=fe+a()*($e-2*fe);if(!A(k,P,30,120)||!y(k,P))continue;w++;const I=Math.round(o(oe.trees.groveSize));for(let U=0,B=0;U<I&&B<60;B++){const W=a()*Math.PI*2,G=(60+a()*170)*1.4,K=k+Math.cos(W)*G,tt=P+Math.sin(W)*G;!A(K,tt,26,100)||!y(K,tt)||(b(S(K,tt,(.9+a()*.35)*fo)),U++)}}for(let w=0,R=0;w<n.boulders&&R<1800;R++){const k=fe+a()*(Ge-2*fe),P=fe+a()*($e-2*fe),I=(30+a()*26)*tc;if(!A(k,P,I,90)||!y(k,P))continue;const U=this.terrainHeight(k,P);b({kind:"boulder",x:k,y:P,r:I,hx:0,hy:0,base:U,top:U+50+a()*45*tc,trunk:0,canopy:0,shade:Math.floor(a()*4)}),w++}for(let w=0,R=0;w<n.trees&&R<3e3;R++){const k=fe+a()*(Ge-2*fe),P=fe+a()*($e-2*fe);!A(k,P,22,110)||!y(k,P)||(b(S(k,P,(.95+a()*.5)*fo)),w++)}this.reindex(),this.pruneUnreachable();for(const w of this.obstacles)this.blocks[Math.floor(w.y/me)][Math.floor(w.x/me)].objects.push(w);const D=(w,R)=>{this.forest.push({x:w,y:R,base:this.terrainHeight(w,R),height:(220+a()*180)*fo,canopy:(55+a()*30)*fo*.85,shade:Math.floor(a()*3)})};for(let w=0;n.arena>0&&w<620;w++){const R=a()*Math.PI*2,k=n.arena+40+(w<260?a()*90:100+a()*900);D(Ge/2+Math.cos(R)*k,$e/2+Math.sin(R)*k)}for(let w=0;n.arena===0&&w<Ge;w+=75)for(const R of[0,1,2,3]){const k=fe-10-a()*50,P=w+(a()-.5)*40;R===0?D(P,k):R===1?D(P,$e-k):D(R===2?k:Ge-k,P)}for(let w=0;w<Bt;w++)for(let R=0;R<Bt;R++)if(!(this.blocks[w][R].terrain!=="forest"||n.arena>0))for(let k=0;k<oe.trees.edgeTreesPerBlock;k++)D((R+a())*me,(w+a())*me);const L=(w,R,k)=>{if(this.beyond(w,R)>0)return!1;for(const P of this.pools)if(Math.hypot(w-P.x,R-P.y)<P.r+k)return!1;this.grid.query(w,R,k+this.maxExtent,this.near);for(const P of this.near)if(qs(P,w,R)<k)return!1;return!0};for(let w=0,R=0;w<n.smallRocks&&R<n.smallRocks*(n.arena>0?40:4);R++){const k=w%4===0&&this.ruins.length?r(this.ruins):null,P=k?k.x+(a()-.5)*560*qe:fe+a()*(Ge-2*fe),I=k?k.y+(a()-.5)*560*qe:fe+a()*($e-2*fe),U=(k?5+a()*12:4+a()*9)*tc;L(P,I,U)&&(this.pebbles.push({x:P,y:I,z:this.terrainHeight(P,I),size:U,shade:Math.floor(a()*4)}),w++)}for(let w=0;this.flowers.length<n.flowers&&w<4e3;w++){const R=fe+a()*(Ge-2*fe),k=fe+a()*($e-2*fe);if(this.blocks[Math.floor(k/me)][Math.floor(R/me)].terrain!=="meadow"&&a()<.7)continue;const I=[Math.floor(a()*i.flowers.length),Math.floor(a()*i.flowers.length)],U=14+Math.floor(a()*26);for(let B=0;B<U&&this.flowers.length<n.flowers;B++){const W=a()*Math.PI*2,G=Math.sqrt(a())*110,K=R+Math.cos(W)*G,tt=k+Math.sin(W)*G;L(K,tt,6)&&this.flowers.push({x:K,y:tt,z:this.terrainHeight(K,tt),size:3.5+a()*2.5,shade:a()<.75?I[0]:I[1]})}}for(let w=0;this.tufts.length<n.tufts&&w<n.tufts*3;w++){let R=fe+a()*(Ge-2*fe),k=fe+a()*($e-2*fe);if(a()<.5&&this.tufts.length){const I=this.tufts[Math.floor(a()*this.tufts.length)];R=I.x+(a()-.5)*90,k=I.y+(a()-.5)*90}!L(R,k,8)||this.blocks[Math.floor(k/me)][Math.floor(R/me)].terrain==="ruin"&&a()<.6||this.tufts.push({x:R,y:k,z:this.terrainHeight(R,k),size:12+a()*12,shade:Math.floor(a()*3)})}}buildRuin(t,e,n){const i=Math.floor(e()*4),a=this.terrainHeight(t.x,t.y),r=(p,x,m,g,M,y,b)=>{const[A,T]=Ta(i,x*qe,m*qe),[v,S]=i%2?[M*qe,g*qe]:[g*qe,M*qe];n({kind:p,x:t.x+A,y:t.y+T,r:y*qe,hx:v,hy:S,base:a,top:a+b*qe,trunk:0,canopy:0,shade:Math.floor(e()*4)})},o=140+e()*40,l=100+e()*30,c=13;t.hw=(o+60)*qe,t.hd=(l+60)*qe;const h=[[-o,-l,o,-l,!0],[-o,l,o,l,!0],[-o,-l,-o,l,!1],[o,-l,o,l,!1]];for(const[p,x,m,g,M]of h){const y=M?m-p:g-x,b=Math.max(3,Math.round(y/62)),A=y/b,T=1+Math.floor(e()*(b-2));for(let v=0;v<b;v++){if(v===T||v===T+1||e()<.25)continue;const S=-y/2+(v+.5)*A,D=45+e()*80;M?r("wall",S,x,A/2+(v===0||v===b-1?c:0),c,0,D):r("wall",p,S,c,A/2,0,D)}}const u=l+75;for(let p=0;p<5;p++)e()<.2||r("pillar",-150+p*75,u,0,0,16,e()<.4?50+e()*30:120+e()*60);r("column",-20+e()*60,u+55,60,16,0,30);const f=-l-95,d=-60+e()*120;r("archPillar",d-60,f,20,20,0,150+e()*20),r("archPillar",d+60,f,20,20,0,55+e()*25),r("lintel",d+10,f-55,75,17,0,32)}addPlateaus(t,e,n){const i=this.stage.map,a=kt*2,r=this.ruins.map(l=>({x0:l.x-620,y0:l.y-620,x1:l.x+620,y1:l.y+620}));for(const l of n){const c=l.r*.8*me;r.push({x0:l.x*me-c,y0:l.y*me-c,x1:l.x*me+c,y1:l.y*me+c})}let o=0;for(let l=0;l<6e3&&o<i.pyramids+i.plateaus;l++){const c=o-i.pyramids,{cells:h,pad:u}=c<0?{cells:xy(oe.pyramids.rings,oe.pyramids.step),pad:null}:B_(t,c<i.tiered,this.pads.length<i.pads),f=Math.floor(t()*4),d=Math.floor(t()*ye),p=Math.floor(t()*ye),x={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0},m=(b,A,T)=>{const[v,S]=Ta(f,b,A);x.x0=Math.min(x.x0,d*kt+v-T),x.y0=Math.min(x.y0,p*kt+S-T),x.x1=Math.max(x.x1,d*kt+v+T),x.y1=Math.max(x.y1,p*kt+S+T)};for(const b of h)m((b.i+.5)*kt,(b.j+.5)*kt,kt/2);u&&m(u.x,u.y,80);const g=fe+kt*1.5;if(x.x0<g||x.y0<g||x.x1>Ge-g||x.y1>$e-g)continue;const M=Math.max(x.x0,Math.min(Ge/2,x.x1))-Ge/2,y=Math.max(x.y0,Math.min($e/2,x.y1))-$e/2;if(!(Math.hypot(M,y)<oe.valleyRadius)&&!r.some(b=>x.x0<b.x1+a&&x.x1>b.x0-a&&x.y0<b.y1+a&&x.y1>b.y0-a)){if(r.push(x),o++,this.plateauCount++,this.cliffs.place(h,d,p,f),u){const[b,A]=Ta(f,u.x,u.y),[T,v]=Ta(f,-1,0);this.pads.push({x:d*kt+b,y:p*kt+A,z:0,dx:T,dy:v,rise:u.rise,distance:u.distance})}for(let b=Math.floor(x.y0/me-.5);b<=Math.floor(x.y1/me-.5)+1;b++)for(let A=Math.floor(x.x0/me-.5);A<=Math.floor(x.x1/me-.5)+1;A++)A>=0&&b>=0&&A<Bt&&b<Bt&&(e[b*Bt+A]=1)}}}buildTowerRuin(t,e,n){const i=Math.floor(e()*4),a=oe.ruinTowers.height,r=Math.round(t.x/kt),o=Math.round(t.y/kt);t.x=r*kt,t.y=o*kt,t.hw=t.hd=330*qe;const l=!0,c=[];for(let p=-2;p<0;p++)for(let x=-2;x<0;x++)c.push({i:x,j:p,kind:un,lo:a,hi:a,stone:l});const h=Yc(a);for(let p=0;p<h;p++)c.push({i:h-1-p,j:-2,kind:Rs,lo:a*p/h,hi:a*(p+1)/h,stone:l});const u=a+oe.plateaus.perchHeight;c.push({i:-2,j:-2,kind:un,lo:u,hi:u,stone:l,perch:!0}),this.cliffs.place(c,r,o,i);const f=(p,x,m,g,M,y,b,A)=>{const[T,v]=Ta(i,x*qe,m*qe),[S,D]=i%2?[M*qe,g*qe]:[g*qe,M*qe];n({kind:p,x:t.x+T,y:t.y+v,r:y*qe,hx:S,hy:D,base:b,top:A,trunk:0,canopy:0,shade:Math.floor(e()*4),raised:b>0})},d=a-10;f("wall",-180,130,24,130,0,0,d),f("archPillar",-180,284,28,24,0,0,d),f("archPillar",100,284,28,24,0,0,d),f("lintel",-40,284,112,24,0,d-36,d),f("pillar",205,284,0,0,27,0,d*.66),f("pillar",300,250,0,0,27,0,d*.33);for(const[p,x,m,g]of[[230,40,45,13],[330,110,13,40],[90,120,13,34]])e()<.75&&f("wall",p,x,m,g,0,0,45+e()*45);f("column",30,190,55,15,0,0,30)}addSpecials(t,e,n,i,a){const r=this.stage.map,o=(h,u,f,d,p,x,m)=>{const g=this.terrainHeight(u,f),M={kind:h,x:u,y:f,r:x,hx:d,hy:p,base:g,top:g+m,trunk:0,canopy:0,shade:Math.floor(t()*4)};return a(M),M},l=()=>[fe+t()*(Ge-2*fe),fe+t()*($e-2*fe)],c=(h,u,f,d)=>{const p=this.terrainHeight(h,u);for(let x=0;x<8;x++){const m=x/8*Math.PI*2;if(Math.abs(this.terrainHeight(h+Math.cos(m)*f,u+Math.sin(m)*f)-p)>d)return!1}return!0};for(let h=0;this.pools.length<r.oases&&h<6e3;h++){const[u,f]=l(),d=260+t()*160;if(!c(u,f,d,1)||!c(u,f,d*.5,1)||!n(u,f,d,160))continue;const p=7+Math.floor(t()*4);for(let x=0;x<p;x++){const m=(x+t()*.6)/p*Math.PI*2,g=d+60+t()*90,M=u+Math.cos(m)*g,y=f+Math.sin(m)*g;if(!n(M,y,20,90))continue;const b=300+t()*130,A=o("tree",M,y,0,0,16,b);A.palm=!0,A.trunk=b*.8,A.canopy=120}this.pools.push({x:u,y:f,r:d})}for(let h=0,u=0;h<r.crypts&&u<4e3;u++){const[f,d]=l();if(!c(f,d,150,14)||!n(f,d,150,110)||!i(f,d))continue;const p=t()<.5;o("crypt",f,d,p?105:80,p?80:105,0,150+t()*40),this.lamps.push({x:f+(p?0:130),y:d+(p?130:0),z:this.terrainHeight(f,d),size:1,shade:0}),h++}for(let h=0,u=0;h<r.plots&&u<4e3;u++){const[f,d]=l();if(!c(f,d,300,40)||!n(f,d,60,200)||!i(f,d))continue;const p=t()<.5,x=Math.round(e({min:3,max:5})),m=Math.round(e({min:2,max:4}));for(let g=0;g<m;g++)for(let M=0;M<x;M++){if(t()<.16)continue;const y=(M-(x-1)/2)*165+(t()-.5)*16,b=(g-(m-1)/2)*215+(t()-.5)*16,A=f+(p?b:y),T=d+(p?y:b);n(A,T,30,70)&&(t()<.12?o("coffin",A,T,p?52:22,p?22:52,0,30):o("grave",A,T,p?9:30,p?30:9,0,66+t()*34))}for(const g of[-1,1]){const M=f+g*(p?m*107+30:x*83+30),y=d+g*40;this.beyond(M,y)<-100&&this.lamps.push({x:M,y,z:this.terrainHeight(M,y),size:1,shade:0})}h++}for(let h=0;h<r.pillars;h++){const u=(h+.5)/r.pillars*Math.PI*2,f=r.arena*(h%2?.5:.76);o("pillar",Ge/2+Math.cos(u)*f,$e/2+Math.sin(u)*f,0,0,52,h%3===2?130:330+t()*90)}}findHighSpots(){const t=this.cliffs;for(let e=0;e<ye;e++)for(let n=0;n<ye;n++){const i=e*ye+n;t.kind[i]===un&&this.highSpots.push({x:(n+.5)*kt,y:(e+.5)*kt,z:t.lo[i],perch:t.perch[i]===1})}for(let e=0;e<Bt;e++)for(let n=0;n<Bt;n++){if(this.blocks[e][n].height<3)continue;const i=(n+.5)*me,a=(e+.5)*me;this.highSpots.push({x:i,y:a,z:this.terrainHeight(i,a),perch:!1})}}reindex(){this.grid.rebuild(this.obstacles),this.maxExtent=1;for(const t of this.obstacles)this.maxExtent=Math.max(this.maxExtent,t.r,Math.hypot(t.hx,t.hy))}pruneUnreachable(){for(let t=0;t<5;t++){const e=new Zd(this),n=e.walkableFrom(Ge/2,$e/2),i=[];for(let r=0;r<n.length;r++){if(n[r]||e.blocked[r])continue;const o=(r%e.cols+.5)*e.cell,l=(Math.floor(r/e.cols)+.5)*e.cell;this.beyond(o,l)>0||e.height[r]>this.terrainHeight(o,l)+1||this.cliffs.isPerch(o,l)||i.push([o,l])}if(!i.length)return;const a=this.obstacles.length;if(this.obstacles=this.obstacles.filter(r=>!i.some(([o,l])=>qs(r,o,l)<90)),this.pruned+=a-this.obstacles.length,this.reindex(),this.obstacles.length===a)return}}terrainHeight(t,e){return Math.max(this.hillHeight(t,e),this.cliffs.at(t,e))}hillHeight(t,e){const n=t/me-.5,i=e/me-.5,a=Math.floor(n),r=Math.floor(i),o=Af(n-a),l=Af(i-r),c=this.levels,h=(d,p)=>c[(p<0?0:p>=Bt?Bt-1:p)*Bt+(d<0?0:d>=Bt?Bt-1:d)],u=h(a,r)+(h(a+1,r)-h(a,r))*o,f=h(a,r+1)+(h(a+1,r+1)-h(a,r+1))*o;return(u+(f-u)*l)*my}inForest(t,e,n){return this.beyond(t,e)>-n}beyond(t,e){const n=this.stage.map.arena;return n>0?Math.hypot(t-Ge/2,e-$e/2)-n:Math.max(fe-t,fe-e,t-(Ge-fe),e-($e-fe))}heightAt(t,e,n=Number.MAX_VALUE){let i=this.terrainHeight(t,e);this.grid.query(t,e,this.maxExtent,this.near);for(const a of this.near)a.top>i&&!Tf(a,n)&&qs(a,t,e)<=0&&(i=a.top);return i}support(t,e,n,i,a){const r=i+a;let o=this.terrainHeight(t,e);o=Math.max(o,this.cliffs.ledge(t,e,n,r,(l,c)=>Math.max(this.cliffs.extend(t,e,l,c),this.hillHeight(l,c)))),this.grid.query(t,e,n+this.maxExtent,this.near);for(const l of this.near)l.top>o&&l.top<=r&&qs(l,t,e)<n&&(o=l.top);return o}wall(t,e,n,i,a){if(this.inForest(t,e,n))return!0;const r=i+a;if(this.hillHeight(t,e)>r||this.cliffs.above(t,e,n,r))return!0;this.grid.query(t,e,n+this.maxExtent,this.near);for(const o of this.near)if(o.top>r&&!Tf(o,i)&&qs(o,t,e)<n)return!0;return!1}solidAt(t,e,n,i){const a=this.terrainHeight(t,e);if(n<a)return!0;if(this.inForest(t,e,0))return n<a+oe.forestHeight;this.grid.query(t,e,i+this.maxExtent,this.near);for(const r of this.near)if(n<r.top&&n>r.base-10&&qs(r,t,e)<i)return!0;return!1}raycast(t,e,n,i,a,r){return this.segment(t,n,e,i,r,a)}lineOfSight(t,e,n,i,a,r){return this.segment(t,e,n,i,a,r)>=.999}segment(t,e,n,i,a,r){let o=1;const l=i-t,c=a-e,h=r-n,u=Math.hypot(l,c);this.grid.query((t+i)/2,(e+a)/2,u/2+this.maxExtent,this.near);for(const d of this.near){const p=d.r>0?d.r:d.hx,x=d.r>0?d.r:d.hy;let m=0,g=o,M=!0;if(d.r>0){const y=t-d.x,b=e-d.y,A=l*l+c*c,T=y*y+b*b-d.r*d.r;if(A<1e-9)M=T<=0;else{const v=y*l+b*c,S=v*v-A*T;if(S<0)M=!1;else{const D=Math.sqrt(S);m=Math.max(m,(-v-D)/A),g=Math.min(g,(-v+D)/A),m>g&&(M=!1)}}}for(let y=d.r>0?2:0;y<3&&M;y++){const b=y===0?t:y===1?e:n,A=y===0?l:y===1?c:h,T=y===0?d.x-p:y===1?d.y-x:d.base-10,v=y===0?d.x+p:y===1?d.y+x:d.top;if(Math.abs(A)<1e-9){(b<T||b>v)&&(M=!1);continue}let S=(T-b)/A,D=(v-b)/A;S>D&&([S,D]=[D,S]),m=Math.max(m,S),g=Math.min(g,D),m>g&&(M=!1)}M&&m<o&&(o=m)}const f=Math.max(1,Math.ceil(Math.max(u,Math.abs(h))/14));for(let d=1;d<=f;d++){const p=d/f;if(p>=o)break;const x=t+l*p,m=e+c*p,g=n+h*p,M=this.terrainHeight(x,m);if(g<M-1||this.inForest(x,m,0)&&g<M+oe.forestHeight){let y=p-1/f,b=p;for(let A=0;A<5;A++){const T=(y+b)/2,v=t+l*T,S=e+c*T,D=n+h*T,L=this.terrainHeight(v,S);D<L-1||this.inForest(v,S,0)&&D<L+oe.forestHeight?b=T:y=T}o=y;break}}return o}}function Cf(){return new Kc(Math.floor(Math.random()*1e9))}function xy(s,t){const e=s*2+1,n=[];for(let i=0;i<e;i++)for(let a=0;a<e;a++){const r=Math.min(a,i,e-1-a,e-1-i);if(!(r<s&&(a===s||i===s))){n.push({i:a,j:i,kind:un,lo:t*Math.min(s,r+1),hi:t*Math.min(s,r+1),stone:!0});continue}const l=a===s?i<s?Lh:tl:a<s?Es:Rs;n.push({i:a,j:i,kind:l,lo:t*r,hi:t*(r+1),stone:!0})}return n}class np{constructor(){_(this,"buf",new ArrayBuffer(65536));_(this,"v",new DataView(this.buf));_(this,"n",0)}room(t){if(this.n+t>this.buf.byteLength){const n=new ArrayBuffer(this.buf.byteLength*2);new Uint8Array(n).set(new Uint8Array(this.buf)),this.buf=n,this.v=new DataView(n)}const e=this.n;return this.n+=t,e}reset(){return this.n=0,this}u8(t){this.v.setUint8(this.room(1),Math.max(0,Math.min(255,Math.round(t))))}u16(t){this.v.setUint16(this.room(2),Math.max(0,Math.min(65535,Math.round(t))))}i16(t){this.v.setInt16(this.room(2),Math.max(-32768,Math.min(32767,Math.round(t))))}u32(t){this.v.setUint32(this.room(4),t)}f32(t){this.v.setFloat32(this.room(4),t)}angle(t){this.v.setUint8(this.room(1),Math.round(t/(Math.PI*2)*256)&255)}list(t,e,n){const i=Math.min(t.length,e);this.u16(i);for(let a=0;a<i;a++)n(t[a])}done(){return this.buf.slice(0,this.n)}}class ip{constructor(t){_(this,"v");_(this,"n",0);this.v=new DataView(t)}at(t){const e=this.n;return this.n+=t,e}u8(){return this.v.getUint8(this.at(1))}u16(){return this.v.getUint16(this.at(2))}i16(){return this.v.getInt16(this.at(2))}u32(){return this.v.getUint32(this.at(4))}f32(){const t=this.v.getFloat32(this.at(4));return Number.isFinite(t)?t:0}angle(){return this.v.getUint8(this.at(1))/256*Math.PI*2}list(t){const e=this.u16();for(let n=0;n<e;n++)t()}}class ur{constructor(){_(this,"x0",0);_(this,"y0",0);_(this,"z0",0);_(this,"x1",0);_(this,"y1",0);_(this,"z1",0);_(this,"t",1)}to(t,e,n,i){const a=Math.abs(e-t.x)+Math.abs(n-t.y)>400;this.x0=a?e:t.x,this.y0=a?n:t.y,this.z0=a?i:t.z,this.x1=e,this.y1=n,this.z1=i,this.t=0}step(t,e,n){this.t>=1||(this.t=Math.min(1,this.t+e/n),t.x=this.x0+(this.x1-this.x0)*this.t,t.y=this.y0+(this.y1-this.y0)*this.t,t.z=this.z0+(this.z1-this.z0)*this.t)}}const sp=(s,t)=>Math.atan2(Math.sin(t-s),Math.cos(t-s)),Rf=q.thirdPerson.coop,ap=6,Go=65535/Bn,rp=8,Wi=4,op=["move","windup","dash","recover","fuse","blink"],lp=["arrow","boomerang","wisp","axe","knife","fireball","ice","flask","tornado","wave","slug"],Gi={down:1,busy:2,grounded:4,sliding:8,breath:16,attack:32},Zs={flash:8,poison:16,slow:32,leaping:64,rising:128,climbing:256},My=s=>Math.atan2(Math.sin(s),Math.cos(s)),vy=new np;function _y(s,t,e){const n=vy.reset(),i=s.focusOf(t).player,a=c=>(c.x-i.x)**2+(c.y-i.y)**2<Rf.viewRange**2,r=c=>{n.u16(c.x*Go),n.u16(c.y*Go),n.i16(c.z*rp)},o=c=>{n.i16(c.vx*Wi),n.i16(c.vy*Wi),n.i16(c.vz*Wi)};n.u32(e),n.f32(s.time),n.f32(s.freezeTime),n.list(s.units,Rf.maxPlayers,c=>{const h=c.player,u=c.weapon("torch"),f=Gi;n.u8(c.id),n.u8((c.down?f.down:0)|(c.busy?f.busy:0)|(c.grounded?f.grounded:0)|(c.sliding?f.sliding:0)|(u!=null&&u.active?f.breath:0)|(c.attack>.5?f.attack:0)),n.f32(h.x),n.f32(h.y),n.f32(c.pz),n.i16(c.pvz*Wi),n.i16(My(c.heading)*1e4),n.f32(h.hp),n.u8(h.invuln*50),n.u8(h.invisTime*25),n.u8(c.revive*255),n.angle((u==null?void 0:u.aim)??0)}),n.list(s.enemies.filter(c=>!c.dead&&(En(c.kind)||a(c))),65535,c=>{const h=Zs;n.u16(c.id&65535),n.u8(Qo.indexOf(c.kind)),r(c),n.angle(c.phase==="windup"?Math.atan2(c.dirX,c.dirY):c.heading),n.u16(op.indexOf(c.phase)|(c.flash>0?h.flash:0)|(c.poisonTime>0?h.poison:0)|(c.slowTime>0||c.chill>0?h.slow:0)|(c.leaping?h.leaping:0)|(c.rising>0?h.rising:0)|(c.climbing?h.climbing:0)),n.u8((c.phase==="move"?c.fireTimer:c.phaseTimer)*50)}),n.list(s.bullets.filter(a),500,c=>{n.u8(lp.indexOf(c.kind)),r(c),o(c),n.u8((c.size??1)*40)}),n.list(s.shots.filter(a),600,c=>{r(c),o(c),n.u8(c.r*4)}),n.list(s.gems.filter(a),q.xp.maxGemsOnField,c=>{n.u16(c.id),r(c),n.u8(c.value)}),n.list(s.loot.coins.filter(a),q.gold.maxOnField,c=>{n.u16(c.id),r(c),n.u8(c.value)});const l=s.units.flatMap(c=>c.weapons.flatMap(h=>h instanceof za?h.runes.map(u=>({u:c,r:u})):[]));return n.list(l,192,({u:c,r:h})=>{n.u8(c.id),r(h),n.u16(h.t*100)}),n.done()}const Ze=s=>Math.round(s*1e3)/1e3;function Pf(s){const t=s.boss&&!s.boss.dead?s.boss:null;return{kills:s.kills,threat:s.threatLevel,hordeLeft:Ze(s.hordeLeft),stageTime:Ze(s.run.time),altar:s.run.altar&&[Yd.indexOf(s.run.altar.phase),Ze(s.run.altar.age)],boss:t&&{id:t.id&65535,hp:Math.round(t.hp),max:Math.round(t.maxHp)},units:s.units.map(e=>{const n=e.player;return{id:e.id,level:n.level,xp:Ze(n.xp),xpToNext:n.xpToNext,shield:Ze(n.shield),gold:Ze(n.gold),stats:Object.fromEntries(Object.entries(n.stats).map(([i,a])=>[i,Ze(a)])),augments:[...n.augments].map(([i,a])=>[i,a.level,Ze(a.bonus)]),items:[...n.items],weapons:e.weapons.map(i=>[i.id,i.level,Math.round(i.damageDone),i.kills,Math.round(i.currentDps(s.time)),Ze(i.acquiredAt),Object.values(i.stats).map(Ze)]),extra:{...e.extra},taken:[...e.taken],chestsOpened:e.chestsOpened,buffs:[Ze(n.rageTime),Ze(n.doubleXpTime),Ze(n.overdriveTime),Ze(n.speedBoostTime)]}}),medkits:s.loot.medkits.map(e=>({x:e.x,y:e.y,z:e.z,life:Ze(e.life),dead:!1})),crates:s.loot.crates.map(e=>({x:e.x,y:e.y,z:e.z,floor:e.floor,dead:!1})),powerups:s.loot.powerups.map(e=>({kind:e.kind,x:e.x,y:e.y,z:e.z,life:Ze(e.life),dead:!1})),opened:s.loot.chests.flatMap((e,n)=>e.opened?[n]:[]),broken:s.loot.pots.flatMap((e,n)=>e.broken?[n]:[]),used:s.landmarks.list.flatMap((e,n)=>e.used?[n]:[]),totems:s.landmarks.totems,extraBosses:s.run.extraBosses,shrines:s.shrines.list.map(e=>e.done?-1:Ze(e.charge))}}function yy(s,t,e){const n=s.run.altar;return{stage:s.world.stage.index,next:e,altar:n&&[n.x,n.y,n.z],seed:s.world.seed,check:cp(s.world),you:t,team:s.units.map(i=>({id:i.id,name:i.name,hero:i.hero.id})),chests:s.loot.chests.map(i=>[i.x,i.y,i.z]),pots:s.loot.pots.map(i=>[Ze(i.x),Ze(i.y),Ze(i.z)]),marks:s.landmarks.list.map(i=>[Pa.indexOf(i.kind),i.x,i.y,i.z]),shrines:s.shrines.list.map(i=>[i.x,i.y,i.z,i.color])}}function cp(s){let t=7;const e=90;for(let n=0;n<e*e;n++){const i=s.heightAt((n%e+.5)*Bn/e,(Math.floor(n/e)+.5)*Bn/e);t=Math.imul(t,31)+Math.round(i/4)|0}return t}function by(s,t){const e=s.player;e.level=t.level,e.xp=t.xp,e.xpToNext=t.xpToNext,e.shield=t.shield,e.gold=t.gold,Object.assign(e.stats,t.stats),e.augments=new Map(t.augments.map(([n,i,a])=>[n,{level:i,bonus:a}])),e.items=new Map(t.items),[e.rageTime,e.doubleXpTime,e.overdriveTime,e.speedBoostTime]=t.buffs,s.extra={...t.extra},s.taken=new Map(t.taken),s.chestsOpened=t.chestsOpened;for(const[n,i,a,r,o,l,c]of t.weapons){let h=s.weapon(n);h||(h=ep(n),h.owner=s,s.weapons.push(h)),h.level=i,Object.keys(h.stats).forEach((u,f)=>h.stats[u]=c[f]),h.damageDone=a,h.kills=r,h.hostDps=o,h.acquiredAt=l}}const po=q.thirdPerson.coop,Sy=.25,wy=25e3,mo=1500,Ey=new Set(["horde","bossWarning","nuke","powerup","reaper","portal"]);function Lf(s,t){return String(s??"").replace(/[^\p{L}\p{N} _.'-]/gu,"").trim().slice(0,12)||t}const Vo=s=>Ci.find(t=>t.id===s)??Ci[0];class Ih{constructor(t,e,n){_(this,"role","host");_(this,"phase","lobby");_(this,"guests",[]);_(this,"sim",null);_(this,"seq",0);_(this,"snapTimer",0);_(this,"stateTimer",0);_(this,"loadTimer");_(this,"shown",new WeakSet);_(this,"waitingFor",[]);this.room=t,this.me=e,this.on=n}static async open(t,e,n){const i=[];let a=null;const r=await X2(o=>a?a.greet(o):i.push(o));return a=new Ih(r,{id:0,name:Lf(t,"Player 1"),hero:e},n),i.forEach(o=>a.greet(o)),a}get code(){return this.room.code}get team(){return[this.me,...this.guests].map(({id:t,name:e,hero:n})=>({id:t,name:e,hero:n}))}get held(){return this.phase==="running"?this.waitingFor:[]}hold(t){t.join("|")!==this.waitingFor.join("|")&&(this.waitingFor=t,this.toAll({t:"hold",names:t}))}leave(){clearTimeout(this.loadTimer),this.toAll({t:"end"}),setTimeout(()=>this.room.leave(),200),this.guests=[]}greet(t){const e=n=>{t.send({t:"refuse",why:n}),setTimeout(()=>t.close(),500)};t.onMessage=n=>{if(n.t!=="hello")return;if(n.v!==ap)return e("You and the host have different versions of the game. Reload the page and try again.");if(this.phase!=="lobby")return e("That game has already started. Ask the host to go back to hero select.");if(this.guests.length+1>=po.maxPlayers)return e("That room is full.");let i=1;for(;this.guests.some(r=>r.id===i);)i++;const a={id:i,name:Lf(n.name,`Player ${i+1}`),hero:Vo(n.hero),link:t,ready:!1,seq:0,glide:new ur,at:{x:0,y:0,z:0},heading:0,events:[]};this.guests.push(a),this.guests.sort((r,o)=>r.id-o.id),t.onMessage=r=>this.message(a,r),t.onFast=r=>this.moved(a,r),t.onClose=()=>this.gone(a),this.lobby()}}gone(t){var n;const e=this.guests.indexOf(t);e<0||(this.guests.splice(e,1),(n=this.sim)==null||n.removeUnit(t.id),this.on.left(t.name),this.phase==="loading"&&this.checkReady(),this.lobby())}lobby(){const t=this.team.map(e=>({id:e.id,name:e.name,hero:e.hero.id}));for(const e of this.guests)e.link.send({t:"lobby",you:e.id,phase:this.phase,players:t});this.on.changed()}setHero(t){this.me.hero=t,this.lobby()}toLobby(){this.phase="lobby",this.sim=null,this.lobby()}begin(t,e=!1){this.sim=t,this.phase="loading",this.waitingFor=[],this.seq=0,this.snapTimer=0,this.stateTimer=0;for(const n of this.guests){n.ready=!1,n.seq=0,n.events=[],n.glide=new ur;const i=this.unit(n);i&&(n.at={x:i.player.x,y:i.player.y,z:i.pz},n.heading=i.heading),n.link.send({t:"start",...yy(t,n.id,e)})}clearTimeout(this.loadTimer),this.loadTimer=setTimeout(()=>this.go(),wy),this.checkReady()}checkReady(){this.guests.every(t=>t.ready)&&this.go()}go(){this.phase==="loading"&&(clearTimeout(this.loadTimer),this.phase="running",this.toAll({t:"go"}),this.on.go())}over(t){!this.sim||this.phase!=="running"||(this.phase="over",this.toAll({t:"state",s:Pf(this.sim)}),this.toAll({t:"over",time:this.sim.time,won:t}))}unit(t){var e;return(e=this.sim)==null?void 0:e.units.find(n=>n.id===t.id)}toAll(t){for(const e of this.guests)e.link.send(t)}message(t,e){e.t==="hero"&&this.phase==="lobby"?(t.hero=Vo(e.hero),this.lobby()):e.t==="ready"&&(t.ready=!0,this.phase==="loading"&&this.checkReady());const n=this.sim,i=this.unit(t);!n||!i||this.phase!=="running"||(e.t==="use"&&this.waitingFor.length===0&&n.as(i,()=>n.interact()),e.n===i.choices.serial&&(e.t==="pick"?n.as(i,()=>i.choices.pick(Number(e.i),n)):e.t==="reroll"&&n.as(i,()=>i.choices.reroll())&&this.showCards(i)))}moved(t,e){const n=this.unit(t);if(!(!n||this.phase!=="running"))try{const i=new ip(e),a=i.u32();if(a<=t.seq)return;t.seq=a;const r=Math.max(0,Math.min(Bn,i.f32())),o=Math.max(0,Math.min(Bn,i.f32())),l=Math.max(-1e3,Math.min(6e3,i.f32())),c=i.i16()/Wi,h=i.i16()/1e4,u=i.u8(),f=i.f32(),d=i.f32(),p=i.f32();if(n.down)return;t.glide.to(t.at,r,o,l),t.heading=h,n.pvz=c,n.moving=(u&1)!==0,n.grounded=(u&Gi.grounded)!==0,n.sliding=(u&Gi.sliding)!==0,n.player.facingX=Math.sin(h),n.player.facingY=Math.cos(h),n.view.yaw=f,n.view.pitch=d,n.view.halfFov=p}catch{}}beforeStep(t){for(const e of this.guests){const n=this.unit(e);n&&(e.glide.step(e.at,t,1.3/po.inputRate),n.player.x=e.at.x,n.player.y=e.at.y,n.pz=e.at.z,n.heading+=sp(n.heading,e.heading)*Math.min(1,t*14))}}afterSteps(t){const e=this.sim;if(!(!e||this.phase!=="running")){if(this.collectEffects(e),this.snapTimer-=t,this.snapTimer<=0){this.snapTimer=Math.max(0,this.snapTimer+1/po.snapshotRate),this.seq++;for(const n of this.guests){const i=this.unit(n);i&&(n.link.sendFast(_y(e,i,this.seq)),n.events.length>0&&n.link.send({t:"ev",l:n.events}),n.events=[])}}this.stateTimer-=t,this.stateTimer<=0&&(this.stateTimer=Sy,this.toAll({t:"state",s:Pf(e)}))}}showCards(t){const e=this.guests.find(a=>a.id===t.id),n=t.choices;if(!e||!n.current)return;const i=n.cards.map(({title:a,tag:r,desc:o,lines:l,color:c,rarity:h,icon:u,augment:f})=>({title:a,tag:r,desc:o,lines:l,color:c,rarity:h??"",...u&&{icon:u},...f&&{augment:f}}));e.link.send({t:"cards",n:n.serial,title:n.current.title,color:n.current.color,cards:i,rerolls:n.rerolls})}cardsDone(t){var e;this.stateTimer=0,(e=this.guests.find(n=>n.id===t.id))==null||e.link.send({t:"picked"})}tellNear(t,e,n,i){for(const a of this.guests){const r=this.unit(a);if(!r||!this.sim)continue;const o=this.sim.focusOf(r).player;(o.x-t)**2+(o.y-e)**2<n*n&&a.events.push(i)}}unitAt(t){var e,n;return((n=(e=this.sim)==null?void 0:e.units.find(i=>i.id===t))==null?void 0:n.player)??{x:0,y:0}}collectEffects(t){const e=a=>a.filter(r=>this.shown.has(r)?!1:(this.shown.add(r),!0)),n=Math.round,i=po.viewRange;for(const a of e(t.rings))this.tellNear(a.x,a.y,i,["r",n(a.x),n(a.y),n(a.z),n(a.maxR)]);for(const a of e(t.bolts))this.tellNear(a.points[0],a.points[1],i,["z",a.size,...a.points.map(n)]);for(const a of e(t.blasts))this.tellNear(a.x,a.y,i,["x",n(a.x),n(a.y),n(a.z),n(a.r),a.kind]);for(const a of e(t.zones))this.tellNear(a.x,a.y,i,["q",a.kind,n(a.x),n(a.y),n(a.z),n(a.r),a.delay,a.life,a.hostile?1:0]);for(const a of e(t.slashes))this.tellNear(this.unitAt(a.unit).x,this.unitAt(a.unit).y,i,["w",a.unit,a.angle,a.half,n(a.r),a.dir,a.kind]);for(const a of e(t.beams))this.tellNear(a.x0,a.y0,i,["m",n(a.x0),n(a.y0),n(a.z0),n(a.x1),n(a.y1),n(a.z1),a.width])}route(t,e){const n=()=>e().me===e().local,i=a=>{var r;(r=this.guests.find(o=>o.id===e().me.id))==null||r.events.push(a)};return{...t,sound:(a,r,o)=>{if(r===void 0||o===void 0){const c=Ey.has(a);if((c||n())&&t.sound(a),c)for(const h of this.guests)h.events.push(["s",a]);else n()||i(["s",a]);return}const l=e().focusOf(e().local).player;(l.x-r)**2+(l.y-o)**2<mo*mo&&t.sound(a,r,o);for(const c of this.guests){const h=this.unit(c);if(!h||c.events.length>150)continue;const u=e().focusOf(h).player;(u.x-r)**2+(u.y-o)**2<mo*mo&&c.events.push(["s",a,Math.round(r),Math.round(o)])}},damage:(a,r,o,l)=>{var c;n()?(c=t.damage)==null||c.call(t,a,r,o,l):i(["d",a.id&65535,Math.round(a.x),Math.round(a.y),Math.round(a.z+a.r*2+10),Math.round(r*10)/10,l?2:o?1:0])},found:a=>{var r;n()?(r=t.found)==null||r.call(t,a):i(["f",a])},playerHurt:a=>{n()?t.playerHurt(a):i(["h",a])},banner:(a,r,o,l)=>{var c;if((!l||n())&&((c=t.banner)==null||c.call(t,a,r,o)),l)n()||i(["b",a,r,o]);else for(const h of this.guests)h.events.push(["b",a,r,o])}}}}const hp=q.thirdPerson,go=1.25/hp.coop.snapshotRate;class Ty{constructor(t){_(this,"seq",0);_(this,"enemies",new Map);_(this,"gems",new Map);_(this,"coins",new Map);_(this,"unitGlides",new Map);_(this,"boss",null);this.sim=t}step(t,e,n,i,a){const r=this.sim,o=r.local;r.time+=t,r.run.time+=t,r.run.altar&&(r.run.altar.age+=t),r.freezeTime=Math.max(0,r.freezeTime-t),r.moveLocal(t,e,n,i,a),r.shrines.locate(o),r.run.locate(o),r.landmarks.locate(o),r.loot.findChest(o);for(const c of r.units){const h=c.player;h.invuln=Math.max(0,h.invuln-t);const u=this.unitGlides.get(c.id);c!==o&&u&&(u.glide.step(u.at,t,go),h.x=u.at.x,h.y=u.at.y,c.pz=u.at.z,c.heading+=sp(c.heading,u.heading)*Math.min(1,t*14)),r.me=c;for(const f of c.weapons)if(f instanceof Ch||f instanceof Rh)f.place(t,r);else if(f instanceof Ph)f.shape(r);else if(f instanceof za)for(const d of f.runes)d.t+=t}r.me=o;for(const c of this.enemies.values())c.glide.step(c,t,go),c.fireTimer=Math.max(0,c.fireTimer-t),c.phaseTimer=Math.max(0,c.phaseTimer-t),c.flash>0&&(c.flash-=t),c.rising=Math.max(.001,c.rising-t)*+(c.rising>0);for(const c of this.gems.values())c.glide.step(c,t,go);for(const c of this.coins.values())c.glide.step(c,t,go);for(const c of[r.bullets,r.shots])for(const h of c)h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t;for(const c of r.rings)c.age+=t;const l=q.weapons.pulse;r.rings=r.rings.filter(c=>c.age<l.expandTime+l.fadeTime);for(const c of r.shrines.list)c.done&&(c.doneAge+=t);for(const c of[...r.loot.medkits,...r.loot.powerups])c.life-=t;r.ageEffects(t)}input(t,e){const n=this.sim.local,i=Gi;return t.reset(),t.u32(e),t.f32(n.player.x),t.f32(n.player.y),t.f32(n.pz),t.i16(n.pvz*Wi),t.i16(Math.atan2(Math.sin(n.heading),Math.cos(n.heading))*1e4),t.u8((n.moving?1:0)|(n.grounded?i.grounded:0)|(n.sliding?i.sliding:0)),t.f32(n.view.yaw),t.f32(n.view.pitch),t.f32(n.view.halfFov),t.done()}snapshot(t){var u;const e=this.sim,n=new ip(t),i=n.u32();if(i<=this.seq)return;this.seq=i;const a=n.f32();Math.abs(a-e.time)>.25?e.time=a:e.time+=(a-e.time)*.1,e.freezeTime=n.f32();const r=()=>({x:n.u16()/Go,y:n.u16()/Go,z:n.i16()/rp}),o=()=>({vx:n.i16()/Wi,vy:n.i16()/Wi,vz:n.i16()/Wi});n.list(()=>{const f=n.u8(),d=e.units.find(L=>L.id===f),p=n.u8(),x=n.f32(),m=n.f32(),g=n.f32(),M=n.i16()/Wi,y=n.i16()/1e4,b=n.f32(),A=n.u8()/50,T=n.u8()/25,v=n.u8()/255,S=n.angle();if(!d)return;d.down=(p&Gi.down)!==0,d.busy=(p&Gi.busy)!==0,d.player.hp=b,d.player.invuln=A,d.player.invisTime=T,d.revive=v,p&Gi.attack&&d.attack<.4&&(d.attack=1);const D=d.weapon("torch");D&&(D.active=(p&Gi.breath)!==0,D.aim=S),d!==e.local&&(d.grounded=(p&Gi.grounded)!==0,d.sliding=(p&Gi.sliding)!==0,d.pvz=M,this.moveUnit(d,x,m,g,y))}),n.list(()=>{const f=n.u16(),d=Qo[n.u8()]??"runner",p=r(),x=n.angle(),m=n.u16(),g=n.u8()/50;let M=this.enemies.get(f);!M||M.kind!==d?(M=Object.assign(e.makeEnemy(d,p.x,p.y,p.z),{id:f,glide:new ur,seen:0}),this.enemies.set(f,M)):M.glide.to(M,p.x,p.y,p.z),M.seen=i,M.phase=op[m&7]??"move",M.heading=x,M.dirX=Math.sin(x),M.dirY=Math.cos(x),M.fireTimer=g,M.phaseTimer=g,M.speed=we[d].speed*e.scale.speed,M.flash=m&Zs.flash?q.feel.hitFlashTime:0,M.poisonTime=m&Zs.poison?1:0,M.slowTime=m&Zs.slow?1:0,M.leaping=(m&Zs.leaping)!==0,M.climbing=(m&Zs.climbing)!==0,m&Zs.rising?M.rising<=0&&(M.rising=hp.pursuit.riseTime):M.rising=0});for(const[f,d]of this.enemies)d.seen!==i&&this.enemies.delete(f);e.enemies=[...this.enemies.values()],this.findBoss(),e.bullets.length=0;const l=e.local.weapons[0];n.list(()=>{const f=lp[n.u8()]??"arrow";e.bullets.push({kind:f,...r(),...o(),size:n.u8()/40,r:4,damage:0,crit:!1,pierce:0,life:1,knockback:0,hit:[],source:l,dead:!1})}),e.shots.length=0,n.list(()=>{e.shots.push({...r(),...o(),r:n.u8()/4,damage:0,life:1,dead:!1})});const c=(f,d)=>{n.list(()=>{const p=n.u16(),x=r(),m=n.u8(),g=f.get(p);g?(g.glide.to(g,x.x,x.y,x.z),g.seen=i):f.set(p,Object.assign(d(p,x,m),{glide:new ur,seen:i}))});for(const[p,x]of f)x.seen!==i&&f.delete(p);return[...f.values()]},h=(f,d,p)=>({id:f,...d,vz:0,value:p,magnet:!1,speed:0,dead:!1});e.gems=c(this.gems,h),e.loot.coins=c(this.coins,h);for(const f of e.units)(u=f.weapon("mine"))==null||u.runes.splice(0);n.list(()=>{var m;const f=n.u8(),d=r(),p=n.u16()/100,x=(m=e.units.find(g=>g.id===f))==null?void 0:m.weapon("mine");x==null||x.runes.push({...d,t:p,dead:!1})})}moveUnit(t,e,n,i,a){let r=this.unitGlides.get(t.id);r||(r={glide:new ur,at:{x:e,y:n,z:i},heading:a},this.unitGlides.set(t.id,r)),r.glide.to(r.at,e,n,i),r.heading=a}state(t){const e=this.sim;e.kills=t.kills,e.threatLevel=t.threat,e.hordeLeft=t.hordeLeft,Math.abs(e.run.time-t.stageTime)>.25&&(e.run.time=t.stageTime),t.altar&&e.run.altar&&(e.run.altar.phase=Yd[t.altar[0]]??"idle",e.run.altar.age=t.altar[1]),this.boss=t.boss,this.findBoss();for(const n of t.units){const i=e.units.find(a=>a.id===n.id);i&&by(i,n)}for(const n of[...e.units])t.units.some(i=>i.id===n.id)||e.removeUnit(n.id);e.loot.medkits=t.medkits,e.loot.crates=t.crates,e.loot.powerups=t.powerups;for(const n of t.opened)e.loot.chests[n]&&(e.loot.chests[n].opened=!0);for(const n of t.broken)e.loot.pots[n]&&(e.loot.pots[n].broken=!0);for(const n of t.used)e.landmarks.list[n]&&(e.landmarks.list[n].used=!0);e.landmarks.totems=t.totems,e.run.extraBosses=t.extraBosses,t.shrines.forEach((n,i)=>{const a=e.shrines.list[i];a&&(a.done=n<0,a.charge=n<0?1:n)})}findBoss(){const t=this.boss,e=t?this.enemies.get(t.id):void 0;this.sim.boss=e??null,!(!t||!e)&&(e.hp=t.hp,e.maxHp=t.max)}}const Ay=q.thirdPerson.coop;class kh{constructor(t,e,n){_(this,"role","guest");_(this,"phase","lobby");_(this,"team",[]);_(this,"myId",-1);_(this,"replica",null);_(this,"sim",null);_(this,"writer",new np);_(this,"seq",0);_(this,"inputTimer",0);_(this,"serial",-1);_(this,"done",!1);_(this,"waitingFor",[]);this.room=t,this.link=e,this.on=n}static async join(t,e,n,i){const{room:a,link:r}=await $2(t),o=new kh(a,r,i);return await new Promise((l,c)=>{const h=setTimeout(()=>c(new Error("The host did not answer.")),1e4);r.onMessage=u=>{clearTimeout(h),u.t==="lobby"?(o.message(u),l()):c(new Error(typeof u.why=="string"?u.why:"The host turned you away."))},r.onClose=()=>c(new Error("The connection was lost.")),r.send({t:"hello",v:ap,name:e,hero:n.id})}).catch(l=>{throw a.leave(),l}),r.onMessage=l=>o.message(l),r.onFast=l=>{var c;if(o.phase==="running")try{(c=o.replica)==null||c.snapshot(l)}catch(h){if(!(h instanceof RangeError))throw h}},r.onClose=()=>o.end("The connection to the host was lost."),o}get code(){return this.room.code}get held(){return this.phase==="running"?this.waitingFor:[]}leave(){this.done=!0,this.link.close(),this.room.leave()}end(t){this.done||(this.leave(),this.on.lost(t))}setHero(t){this.link.send({t:"hero",hero:t.id})}ready(t){this.sim=t,this.replica=new Ty(t),this.seq=0,this.link.send({t:"ready"})}step(t,e,n,i,a){var r;(r=this.replica)==null||r.step(t,e,n,i,a)}afterSteps(t){!this.replica||this.phase!=="running"||(this.inputTimer-=t,!(this.inputTimer>0)&&(this.inputTimer=Math.max(0,this.inputTimer+1/Ay.inputRate),this.link.sendFast(this.replica.input(this.writer,++this.seq))))}use(){this.link.send({t:"use"})}pick(t){this.link.send({t:"pick",i:t,n:this.serial})}reroll(){this.link.send({t:"reroll",n:this.serial})}message(t){var e;switch(t.t){case"lobby":{this.myId=Number(t.you),this.team=t.players.map(i=>({id:i.id,name:String(i.name),hero:Vo(i.hero)}));const n=t.phase==="lobby";n&&(this.phase="lobby"),this.on.changed(n);break}case"start":this.phase="loading",this.waitingFor=[],this.on.start(t);break;case"go":if(!this.replica)break;this.phase="running",this.on.go();break;case"state":(e=this.replica)==null||e.state(t.s);break;case"ev":for(const n of t.l)this.event(n);break;case"cards":this.serial=Number(t.n),this.on.cards(String(t.title),String(t.color),t.cards,Number(t.rerolls));break;case"hold":this.waitingFor=t.names.map(String);break;case"picked":this.on.picked();break;case"over":this.phase="over",this.sim&&(this.sim.time=Number(t.time)),this.on.over(t.won===!0);break;case"end":this.end("The host closed the room.");break}}event(t){const e=this.sim;if(!e)return;const[n,...i]=t,a=i;switch(n){case"s":this.on.sound(i[0],i[1],i[2]);break;case"d":this.on.damage(a[0],a[1],a[2],a[3],a[4],a[5]===2?"dot":a[5]===1?"crit":"normal");break;case"h":this.on.hurt(a[0]);break;case"b":this.on.banner(String(i[0]),a[1],i[2]);break;case"f":this.on.found(i[0]);break;case"r":e.rings.push({x:a[0],y:a[1],z:a[2],maxR:a[3],age:0,hit:new Set,damage:0,crit:!1,source:e.local.weapons[0]});break;case"z":e.bolts.push({size:a[0],points:a.slice(1),age:0});break;case"x":e.blasts.push({x:a[0],y:a[1],z:a[2],r:a[3],age:0,kind:i[4]});break;case"q":e.zones.push({kind:i[0],x:a[1],y:a[2],z:a[3],r:a[4],delay:a[5],life:a[6],hostile:a[7]===1,age:0,damage:0,every:0,tick:0,knockback:0,source:null});break;case"w":e.slashes.push({unit:a[0],angle:a[1],half:a[2],r:a[3],dir:a[4],kind:i[5],age:0});break;case"m":e.beams.push({x0:a[0],y0:a[1],z0:a[2],x1:a[3],y1:a[4],z1:a[5],width:a[6],age:0});break}}}function Cy(s,t=33){const e=URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), ${t})`],{type:"text/javascript"}));let n=null;document.addEventListener("visibilitychange",()=>{document.hidden&&!n?(n=new Worker(e),n.onmessage=s):document.hidden||(n==null||n.terminate(),n=null)})}const Ry=q.thirdPerson.coop,Py={x:0,y:0};class Ly{constructor(t,e){_(this,"input");_(this,"renderer");_(this,"hud");_(this,"numbers");_(this,"sfx",new wp);_(this,"sim");_(this,"hero",k2());_(this,"map");_(this,"state","menu");_(this,"coopMode",!1);_(this,"backdrop",null);_(this,"coop",null);_(this,"connecting",!1);_(this,"travelling",!1);_(this,"dealt",null);_(this,"hurtFlash",0);_(this,"lastFrame",0);_(this,"perf",{frames:0,time:0,workMs:0,text:""});_(this,"listener",{x:0,y:0,screenW:1,screenX:()=>.5});_(this,"frame",t=>{var r;const e=performance.now(),n=this.advance(t),i=this.running&&!this.held;this.renderer.draw(this.sim,i?n:0,t/1e3);const a=this.running&&this.state!=="choosing";this.numbers.draw(this.renderer.camera,i?n:0,qn.damageNumbers&&a),qn.damageNumbers||this.numbers.clear(),this.trackPerf(n,performance.now()-e),this.hud.update(this.sim,this.hurtFlash,this.perf.text),this.hud.holding(this.running&&this.state!=="choosing"?((r=this.coop)==null?void 0:r.held)??[]:[]),this.hud.team.update(this.sim,this.renderer.camera,a),requestAnimationFrame(this.frame)});this.renderer=new py(t),this.input=new ov(this.renderer.renderer.domElement),this.hud=new iv(e,this.input),this.numbers=new av(e),this.hud.onHero=i=>this.pickHero(i),this.hud.onHost=i=>void this.host(i),this.hud.onJoin=(i,a)=>void this.join(i,a),this.hud.onLeave=()=>this.leaveRoom(""),this.hud.onPlay=i=>{this.sound("select"),this.openHeroes(i)},this.hud.onMenu=()=>this.toMenu(),window.addEventListener("pagehide",()=>{var i;return(i=this.coop)==null?void 0:i.leave()}),Cy(()=>{var i;((i=this.coop)==null?void 0:i.phase)==="running"&&this.advance(performance.now())}),window.addEventListener("resize",()=>this.renderer.resize()),To(i=>{this.renderer.applySettings(i),this.sfx.setVolume(i.masterVolume,i.muted)}),this.input.onLockChange=i=>{!i&&this.state==="playing"&&this.setState("paused")},this.newRun(),this.hud.setLobby(null),this.toMenu();const n=Gd(new URLSearchParams(location.search).get("join")??"");n.length===Ia&&(this.openHeroes(!0),this.hud.setCode(n),this.join(n,Dd()))}start(){requestAnimationFrame(this.frame)}toMenu(){this.coop||this.connecting||(this.state!=="menu"&&this.state!=="start"&&this.newRun(),this.hud.setRecords(ls.load("records")),this.setState("menu"))}openHeroes(t){this.coopMode=t,this.hud.setCoopMode(t),this.setState("start")}updateBackdrop(){const t=this.state==="menu"||this.state==="start";t&&this.backdrop!==this.sim?(this.backdrop=this.sim,this.renderer.setMenuShot(cv(this.sim,this.map))):!t&&this.backdrop&&(this.backdrop===this.sim&&hv(this.sim),this.backdrop=null,this.renderer.setMenuShot(null))}pickHero(t){var e;this.state!=="start"||t===this.hero||(this.hero=t,D2(t),this.sound("select"),this.newRun(this.map),this.updateBackdrop(),(e=this.coop)==null||e.setHero(t))}newRun(t=Cf(),e,n=0){var o,l,c;this.map=t,this.travelling=!1,this.hud.curtain(null),this.hud.markHero(this.hero),this.renderer.setWorld(t),this.hud.setSeed(t.seed),(o=this.numbers)==null||o.clear();const i=!!e&&((l=this.coop)==null?void 0:l.role)==="guest",a={sound:(h,u,f)=>this.sound(h,u,f),damage:(h,u,f,d)=>this.numbers.add(h.id,h.x,h.y,h.z+h.r*2+10,u,d?"dot":f?"crit":"normal"),playerHurt:h=>{const u=this.sim.player;this.numbers.add(-1,u.x,u.y,this.sim.pz+95,h,"player"),this.hurtFlash=q.render.hurtFlashTime,this.sound("hurt")},levelsGained:h=>{for(let u=0;u<h;u++)this.sim.me.choices.push("LEVEL UP","#9ad25a",()=>Ip(this.sim));r.sound("levelUp")},banner:(h,u,f)=>this.hud.banner(h,u,this.sim.time,f),crate:h=>{const u=h===q.crates.bossFloor;this.sim.me.choices.push(u?"BOSS CACHE":"SUPPLY CRATE",q.rarity.colors[h],()=>kp(this.sim,h)),r.sound("crate")},shrine:h=>{this.sim.me.choices.push("SHRINE",h,()=>Dp(this.sim))},chest:h=>{var f;const u=Fp(this.sim);r.sound("chest"),u?u.apply(this.sim):this.sim.player.gold+=h,(f=r.found)==null||f.call(r,u?{title:u.title,tag:`${u.rarity??""} ${u.tag}`,desc:u.desc,color:u.color}:{title:"Nothing new",tag:"ITEM CHEST",desc:"You own every item. Your gold is back.",color:"#f2c14e"})},found:h=>this.hud.found(h)},r=e&&((c=this.coop)==null?void 0:c.role)==="host"?this.coop.route(a,()=>this.sim):a;this.sim=new __(r,t,this.hero,e,n,i),this.dealt=null,this.hurtFlash=0,this.hud.clearBanner(),this.renderer.resetCamera()}setState(t){this.state=t,this.updateBackdrop(),t==="paused"&&this.hud.fillBuild(this.sim),this.hud.show(t==="playing"||t==="waiting"?null:t==="paused"?"pause":t==="choosing"?"choice":t),t==="playing"?this.input.lockPointer():this.input.unlockPointer()}get running(){return this.travelling?!1:this.coop?this.coop.phase==="running"&&this.state!=="menu"&&this.state!=="start"&&this.state!=="gameover":this.state==="playing"}get held(){var t;return(((t=this.coop)==null?void 0:t.held.length)??0)>0}advance(t){const e=this.lastFrame?Math.max(0,Math.min((t-this.lastFrame)/1e3,q.sim.maxFrameDt)):0;if(this.lastFrame=t,this.input.update(e),this.handleActions(),!this.running||e<=0)return e;const n=Math.ceil(e/q.sim.maxStep),i=this.state==="playing";i&&this.renderer.turn(this.input.look.x,this.input.look.y);const a=i&&this.input.pressed("jump"),r=i&&q.thirdPerson.movement.holdToHop&&this.input.down("jump"),o=i&&this.input.pressed("slide"),l=i?this.input.move:Py,c=this.coop;Object.assign(this.sim.view,this.renderer.viewInfo());for(let h=0;h<n&&this.running&&!this.held;h++){const u=a&&h===0||r&&this.sim.grounded;if((c==null?void 0:c.role)==="guest")c.step(e/n,l,this.renderer.yaw,u,o&&h===0);else if(c==null||c.beforeStep(e/n),this.sim.step(e/n,l,this.renderer.yaw,u,o&&h===0),this.sim.over)this.gameOver(!1);else if(this.sim.run.finished)this.gameOver(!0);else if(this.sim.run.leaving){this.nextStage();break}}return(c==null?void 0:c.role)==="host"?this.travelling||this.dealCards(e):!c&&this.state==="playing"&&this.openNextChoice(),this.running&&(c==null||c.afterSteps(e)),this.hurtFlash=Math.max(0,this.hurtFlash-e),e}handleActions(){var e,n,i;const t=this.input;switch(t.pressed("fullscreen")&&Iy(),t.pressed("mute")&&vr({muted:!qn.muted}),t.pressed("toggleFps")&&vr({showFps:!qn.showFps}),this.state){case"menu":this.hud.menuInput((t.pressed("down")?1:0)-(t.pressed("up")?1:0),t.pressed("confirm"),t.pressed("back"));break;case"start":if(t.pressed("back"))this.toMenu();else if(t.pressed("confirm")){if(this.connecting)break;((e=this.coop)==null?void 0:e.role)==="host"?this.startCoop(this.coop):!this.coop&&!this.coopMode&&this.setState("playing")}else if(t.pressed("prev")||t.pressed("next")){const a=Ci.length;this.pickHero(Ci[(Ci.indexOf(this.hero)+(t.pressed("next")?1:a-1))%a])}break;case"playing":t.pressed("pause")?this.setState("paused"):t.pressed("interact")&&!this.held&&(((n=this.coop)==null?void 0:n.role)==="guest"?this.coop.use():this.sim.interact());break;case"paused":(t.pressed("pause")||t.pressed("confirm"))&&this.setState("playing");break;case"choosing":{const a=t.pressed("choose1")?0:t.pressed("choose2")?1:t.pressed("choose3")?2:-1,r=this.coop;if((r==null?void 0:r.role)==="guest"){if(!this.dealt)break;a>=0&&a<this.dealt.cards.length?(r.pick(a),this.sound("select"),this.dealt=null,this.setState("playing")):t.pressed("reroll")&&this.dealt.rerolls>0&&r.reroll();break}const o=this.sim.local.choices;a>=0&&o.pick(a,this.sim)?(this.sound("select"),(r||!this.openNextChoice())&&this.setState("playing")):t.pressed("reroll")&&o.reroll()&&(this.sound("select"),this.showChoice());break}case"gameover":if(((i=this.coop)==null?void 0:i.role)==="guest")break;if(this.coop){t.pressed("confirm")?this.startCoop(this.coop):t.pressed("heroes")&&(this.coop.toLobby(),this.newRun(),this.setState("start"));break}t.pressed("confirm")?(this.newRun(),this.setState("playing")):t.pressed("heroes")?(this.newRun(),this.openHeroes(!1)):t.pressed("pause")&&this.toMenu();break}}showChoice(){const t=this.sim.local.choices;t.current&&this.hud.showCards(t.current.title,t.current.color,t.cards,t.rerolls)}openNextChoice(){return this.sim.local.choices.next(this.sim)?(this.setState("choosing"),this.showChoice(),!0):!1}dealCards(t){const e=this.coop;if((e==null?void 0:e.role)!=="host")return;const n=this.sim;for(const i of n.units)n.as(i,()=>{const a=i.choices,r=i===n.local;a.current&&(a.age+=t,a.age>Ry.pickSeconds&&a.pick(Math.floor(Math.random()*a.cards.length),n)),!a.current&&(i.busy&&(i.busy=!1,i.player.invuln=Math.max(i.player.invuln,.7),r&&this.state==="choosing"?this.setState("playing"):r||e.cardsDone(i)),!(r&&this.state!=="playing"||!a.next(n))&&(i.busy=!0,r?(this.setState("choosing"),this.showChoice()):e.showCards(i)))});e.hold(n.units.filter(i=>i.busy).map(i=>i.name))}async host(t){this.coop||this.connecting||(Vc(t.trim()),await this.connect("Opening a room...",async()=>{const e=await Ih.open(t,this.hero,{changed:()=>this.showLobby(),go:()=>{this.hud.curtain(null),this.sim.run.stage.index>0?this.hud.banner(this.sim.run.stage.name,3,this.sim.time,"#f2c14e"):this.hud.clearBanner(),this.setState("playing")},left:n=>{var i;((i=this.coop)==null?void 0:i.phase)==="running"&&this.hud.banner(`${n.toUpperCase()} LEFT`,2.5,this.sim.time,"#ffb04a")}});this.coop=e}))}async join(t,e){this.coop||this.connecting||(Vc(e.trim()),await this.connect(`Joining room ${t}...`,async()=>{this.coop=await kh.join(t,e,this.hero,{changed:n=>{n&&this.coop&&this.state!=="start"&&this.setState("start"),this.showLobby()},start:n=>{if(!n.next)return this.joinRun(n);this.hud.curtain(La[n.stage].name),setTimeout(()=>this.joinRun(n),450)},go:()=>{this.hud.curtain(null),this.sim.run.stage.index>0?this.hud.banner(this.sim.run.stage.name,3,this.sim.time,"#f2c14e"):this.hud.clearBanner(),this.setState("playing"),this.input.locked||this.hud.banner("CLICK TO LOOK AROUND",4,this.sim.time,"#f2c14e")},cards:(n,i,a,r)=>{this.dealt={cards:a,rerolls:r},this.setState("choosing"),this.hud.showCards(n,i,a,r)},picked:()=>{this.dealt=null,this.state==="choosing"&&this.setState("playing")},over:n=>this.gameOver(n),lost:n=>this.leaveRoom(n),sound:(n,i,a)=>this.sound(n,i,a),damage:(n,i,a,r,o,l)=>this.numbers.add(n,i,a,r,o,l),hurt:n=>this.sim.hooks.playerHurt(n),banner:(n,i,a)=>this.hud.banner(n,i,this.sim.time,a),found:n=>this.hud.found(n)})}))}async connect(t,e){this.connecting=!0,this.hud.setConnecting(!0),this.hud.setCoopStatus(t);try{await e(),this.showLobby()}catch(n){this.hud.setCoopStatus(n instanceof Error?n.message:"The connection failed. Try again.",!0)}finally{this.connecting=!1,this.hud.setConnecting(!1)}}showLobby(){const t=this.coop;if(!t)return;const e=t.role==="host"?0:t.myId;this.hud.setLobby({code:t.code,host:t.role==="host",players:t.team.map(n=>({id:n.id,name:n.name,hero:n.hero.name,you:n.id===e}))})}leaveRoom(t){var n;const e=t===""&&this.state!=="start";(n=this.coop)==null||n.leave(),this.coop=null,this.hud.setLobby(null),this.hud.setCoopStatus(t,t!==""),this.newRun(),this.openHeroes(!0),e&&this.toMenu()}startCoop(t){this.newRun(Cf(),t.team),this.setState("waiting"),this.hud.banner("WAITING FOR PLAYERS",60,this.sim.time,"#f2c14e"),t.begin(this.sim)}joinRun(t){const e=this.coop;if((e==null?void 0:e.role)!=="guest")return;const n=new Kc(t.seed,La[t.stage]);if(cp(n)!==t.check){this.leaveRoom("Your browser built a different map than the host. Try the same browser as the host (Chrome or Edge).");return}t.next?this.arrive(n):this.newRun(n,t.team.map(i=>({id:i.id,name:i.name,hero:Vo(i.hero)})),t.you),this.sim.run.altar=t.altar&&{x:t.altar[0],y:t.altar[1],z:t.altar[2],phase:"idle",age:0},this.sim.loot.chests=t.chests.map(([i,a,r])=>({x:i,y:a,z:r,opened:!1})),this.sim.loot.pots=t.pots.map(([i,a,r])=>({x:i,y:a,z:r,broken:!1})),this.sim.landmarks.list=t.marks.map(([i,a,r,o])=>({kind:Pa[i],x:a,y:r,z:o,used:!1})),this.sim.shrines.list=t.shrines.map(([i,a,r,o])=>({x:i,y:a,z:r,color:o,charge:0,done:!1,doneAge:99})),this.setState("waiting"),t.next||this.hud.banner("WAITING FOR PLAYERS",60,this.sim.time,"#f2c14e"),e.ready(this.sim)}nextStage(){const t=La[this.sim.run.stage.index+1];this.travelling=!0,this.hud.clearBanner(),this.hud.curtain(t.name);const e=this.sim;setTimeout(()=>{var n;if(this.travelling=!1,this.sim!==e)return this.hud.curtain(null);this.arrive(new Kc(this.map.seed,t)),((n=this.coop)==null?void 0:n.role)==="host"?(this.state==="playing"&&this.setState("waiting"),this.coop.begin(e,!0)):this.hud.curtain(null)},450)}arrive(t){this.map=t,this.renderer.setWorld(t),this.sim.enterStage(t),this.numbers.clear(),this.renderer.resetCamera(),this.hud.banner(t.stage.name,3,this.sim.time,"#f2c14e"),this.lastFrame=0}gameOver(t){const e=this.sim,n=this.coop;if(this.dealt=null,this.hud.clearBanner(),n){n.role==="host"&&n.over(t),this.sound(t?"levelUp":"gameOver"),this.setState("gameover"),this.hud.showGameOver(e,null,!1,t);return}const i={bestTime:0,bestKills:0,bestLevel:0,runs:0,wins:0,...ls.load("records")},a=e.time>i.bestTime,r={bestTime:Math.max(i.bestTime,e.time),bestKills:Math.max(i.bestKills,e.kills),bestLevel:Math.max(i.bestLevel,e.player.level),runs:i.runs+1,wins:i.wins+(t?1:0)};ls.store("records",r),this.sound(t?"levelUp":"gameOver"),this.setState("gameover"),this.hud.showGameOver(e,r,a,t)}sound(t,e,n){const i=this.sim.focusOf(this.sim.local).player,a=this.renderer.rightVector();this.listener.x=i.x,this.listener.y=i.y,this.listener.screenX=(r,o)=>{const l=((r-i.x)*a.x+(o-i.y)*a.y)/500;return .5+.5*Math.max(-1,Math.min(1,l))},this.sfx.play(t,e,n,this.listener)}trackPerf(t,e){const n=this.perf;if(n.frames++,n.time+=t,n.workMs+=e,n.time>=.5){const i=this.renderer.stats();n.text=`${Math.round(n.frames/n.time)} fps  ${(n.workMs/n.frames).toFixed(1)} ms
${this.sim.enemies.length} enemies  ${i.calls} draws  ${(i.triangles/1e3).toFixed(0)}k tris`,n.frames=0,n.time=0,n.workMs=0}}}function Iy(){var s,t;document.fullscreenElement?document.exitFullscreen():(t=(s=document.documentElement).requestFullscreen)==null||t.call(s).catch(()=>{})}const ky=new Ly(document.getElementById("view"),document.getElementById("hud"));ky.start();
