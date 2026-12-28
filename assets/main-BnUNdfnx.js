var rp=Object.defineProperty;var op=(s,t,e)=>t in s?rp(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var b=(s,t,e)=>op(s,typeof t!="symbol"?t+"":t,e);import{W as wf,C as Y,w as Ua,R as Gi,n as lp,j as cp,k as hp,b as fo,i as po,d as up,e as fp,P as dp,c as es,f as Va,p as Gh,S as Ef,a as Ds,l as pp}from"./augments-CZGrcqw2.js";const mn={gun:{name:"Hunter's Bow",description:"Looses arrows at the nearest enemy.",color:"#e8b04a",stats:{damage:["Damage",""],cooldown:["Draw time","s"],projectiles:["Arrows",""],pierce:["Pierce",""],range:["Range",""]}},blade:{name:"Spirit Swords",description:"Enchanted swords circle you, cutting anything they touch.",color:"#9fd8ff",stats:{damage:["Damage",""],blades:["Swords",""],orbitRadius:["Orbit",""],rotationSpeed:["Spin",""]}},pulse:{name:"Earthshaker",description:"Stamp the ground: a shockwave hurts and throws back everything around you.",color:"#c98a4b",stats:{damage:["Damage",""],radius:["Radius",""],cooldown:["Interval","s"]}},arc:{name:"Storm Staff",description:"Lightning that leaps between nearby enemies.",color:"#fff08a",stats:{damage:["Damage",""],cooldown:["Interval","s"],chains:["Chains",""],chainRange:["Jump range",""]}},ricochet:{name:"Boomerang",description:"A spinning boomerang that bounces from enemy to enemy.",color:"#d9a05b",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],discs:["Boomerangs",""],bounces:["Bounces",""],range:["Range",""]}},mine:{name:"Rune Traps",description:"Leaves glowing runes where you stand. They burst when enemies step on them.",color:"#7fe3ff",stats:{damage:["Damage",""],radius:["Blast radius",""],cooldown:["Drop delay","s"],maxMines:["Max runes",""]}},rail:{name:"Sunbeam",description:"A beam of sunlight that burns through every enemy in a line.",color:"#ffe9a8",stats:{damage:["Damage",""],cooldown:["Interval","s"],beams:["Beams",""],length:["Length",""],width:["Width",""]}},drone:{name:"Wisps",description:"Little lights circle above you and shoot at nearby enemies.",color:"#b8ff8a",stats:{damage:["Damage",""],cooldown:["Fire delay","s"],drones:["Wisps",""],range:["Range",""]}},torch:{name:"Dragon's Breath",description:"A cone of fire that sweeps toward the nearest enemy.",color:"#ff7a2e",stats:{damage:["Damage",""],range:["Range",""],cone:["Cone","°"]}},singularity:{name:"Void Rift",description:"Tears open a rift that drags enemies in, grinds them down and collapses.",color:"#b478ff",stats:{damage:["Damage",""],collapseDamage:["Collapse",""],radius:["Radius",""],duration:["Duration","s"],cooldown:["Interval","s"]}},axe:{name:"War Axe",description:"Lobs a spinning axe over the front ranks. It cuts through everything it falls on.",color:"#d8dee8",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],axes:["Axes",""]}},knives:{name:"Knife Fan",description:"Throws knives out in every direction at once.",color:"#a9c3d6",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],knives:["Knives",""],pierce:["Pierce",""]}},fireball:{name:"Fireball",description:"A ball of fire that explodes on the first enemy it hits.",color:"#ff5a26",stats:{damage:["Damage",""],cooldown:["Interval","s"],balls:["Fireballs",""],radius:["Blast radius",""]}},ice:{name:"Frost Shards",description:"A close-range blast of ice that chills enemies, slowing them down.",color:"#8fe9ff",stats:{damage:["Damage",""],cooldown:["Interval","s"],shards:["Shards",""],pierce:["Pierce",""]}},meteor:{name:"Meteor",description:"Calls a burning rock down on the thickest part of the horde.",color:"#ff8a3a",stats:{damage:["Damage",""],cooldown:["Interval","s"],meteors:["Meteors",""],radius:["Blast radius",""]}},flask:{name:"Plague Flask",description:"Throws a flask that leaves a bubbling pool of poison.",color:"#8be04a",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],flasks:["Flasks",""],radius:["Pool size",""],duration:["Duration","s"]}},tornado:{name:"Whirlwind",description:"A twister that hunts through the crowd and drags enemies along.",color:"#cfe6df",stats:{damage:["Damage",""],cooldown:["Interval","s"],tornadoes:["Whirlwinds",""],radius:["Size",""],duration:["Duration","s"]}},scythe:{name:"Soul Scythe",description:"Spins a great scythe all the way around you.",color:"#7dffc4",stats:{damage:["Damage",""],cooldown:["Interval","s"],sweeps:["Sweeps",""],range:["Reach",""]}},spikes:{name:"Stone Spikes",description:"A line of rock spikes bursts out of the ground toward the nearest enemy.",color:"#c7a57a",stats:{damage:["Damage",""],cooldown:["Interval","s"],lines:["Lines",""],spikes:["Spikes",""]}},embers:{name:"Ember Boots",description:"The ground burns where you run.",color:"#ffb03a",stats:{damage:["Damage",""],radius:["Fire size",""],duration:["Burn time","s"]}},sword:{name:"Broadsword",description:"Wide sweeps, left then right, that cut down everything in front of you.",color:"#ffd98a",stats:{damage:["Damage",""],cooldown:["Interval","s"],sweeps:["Sweeps",""],range:["Reach",""],arc:["Arc","°"]}},katana:{name:"Katana",description:"Lightning-quick cuts that often crit. Every third cut sends out a flying slash.",color:"#ff8fb0",stats:{damage:["Damage",""],cooldown:["Interval","s"],range:["Reach",""],crit:["Crit chance","%"],waves:["Flying slashes",""]}},revolver:{name:"Revolver",description:"Fires every round in the cylinder in a hurry, then reloads.",color:"#ffc46b",stats:{damage:["Damage",""],cooldown:["Reload","s"],shots:["Rounds",""],pierce:["Pierce",""]}}};function mo(s){return mn[s]}const Tf=Y.thirdPerson.weaponStats,Eo=Y.thirdPerson.weaponCards,Vc=s=>Tf[s].up,Wc=s=>({...Tf[s].base});function Xc(s,t,e){const n=s.whole?t+(s.add??1)*(e>=2.5?2:1):s.mult?t*(1-(1-s.mult)*Math.min(e,2)):t+(s.add??0)*e,i=10**(s.digits??0);return Math.min(s.max??1/0,Math.max(s.min??-1/0,Math.round(n*i)/i))}function Af(s,t,e,n){const i=Object.entries(Vc(s)).filter(([r,l])=>Xc(l,t[r],n)!==t[r]).map(([r,l])=>({stat:r,weight:l.weight??1})),a=[];for(;a.length<e&&i.length>0;){const r=Ua(i);i.splice(i.indexOf(r),1),a.push({stat:r.stat,size:n})}return a}const Cf=(s,t)=>Af(s.id,s.stats,Eo[t].stats,Eo[t].size),mp=(s,t)=>Af(s,Wc(s),Eo[t].fresh,Eo[t].size);function Rf(s,t){const e=s.stats;for(const n of t)e[n.stat]=Xc(Vc(s.id)[n.stat],e[n.stat],n.size)}function gp(s,t,e){return e.map(n=>{const[i,a]=mn[s].stats[n.stat];return`${i} ${t[n.stat]}${a} → ${Xc(Vc(s)[n.stat],t[n.stat],n.size)}${a}`})}function xp(s,t){s.level>=wf||(Rf(s,Cf(s,t)),s.level++)}const Mp=new Set,vp={multishot:"Every full +1 gives each weapon one more: arrow, sword, sweep, bolt, wisp, flame... Not Earthshaker or Ember Boots.",emitter:"Every weapon hits a bigger area. Big shots also punch through more enemies."},Yl=s=>s.toUpperCase();function _p(s){const t=[],e=Y.upgrades.ownedWeight;for(const i of s.weapons)i.level<wf&&t.push({kind:"weapon",id:i.id,level:i.level,bonus:0,weight:e});if(s.weapons.length<Y.upgrades.maxWeapons)for(const i of Y.thirdPerson.weapons)s.weapon(i)||t.push({kind:"weapon",id:i,level:0,bonus:0,weight:1});const n=s.player.augments;for(const i of Y.augments.list){const a=n.get(i.id),r=(a==null?void 0:a.level)??0;a&&r<hp(i)?t.push({kind:"augment",id:i.id,level:r,bonus:a.bonus,weight:e}):r===0&&n.size<Y.augments.maxSlots&&t.push({kind:"augment",id:i.id,level:0,bonus:0,weight:1})}return t}function yp(s,t,e){const n=t.level+1,i=t.level===0?t.kind==="weapon"?"NEW WEAPON":"NEW":`LV ${t.level} → ${n}`;if(t.kind==="weapon"){const o=t.id,c=mo(o),h=s.weapon(o),u=h?Cf(h,e):mp(o,e),f=gp(o,h?h.stats:Wc(o),u);return{title:c.name,tag:i,desc:t.level===0?c.description:"",lines:f,color:Y.rarity.colors[e],rarity:Yl(e),icon:o,apply:d=>{const p=d.weapon(o)??d.addWeapon(o);t.level>0&&(p.level=n),Rf(p,u)}}}const a=fo.get(t.id),r=a.rarityScales===!1?null:e,l=a.perLevel*(r?Y.rarity.augmentMult[r]:1);return{title:a.name,tag:t.level===0?"NEW AUGMENT":i,desc:vp[a.id]??a.desc??"",lines:t.level===0?[po(a,l)]:[`${po(a,t.bonus)} →`,po(a,t.bonus+l)],color:r?Y.rarity.colors[r]:a.color,rarity:r?Yl(r):void 0,augment:a.id,apply:o=>o.player.addAugmentLevel(a,l)}}function Pf(s,t,e){const n=_p(s),i=[];for(;i.length<Y.upgrades.choices&&n.length>0;){const a=Ua(n);n.splice(n.indexOf(a),1),i.push(yp(s,a,cp(t,e)))}return i}function bp(s){return Pf(s,s.player.stats.luck,"common")}function Sp(s,t){return Pf(s,s.player.stats.luck+Y.crates.bonusLuck,t)}function wp(s){return s.shrines.roll().map(t=>{const e=s.shrines.taken.get(t.id)??0;return{title:t.name,tag:e>0?`SHRINE · OWNED x${e}`:"SHRINE",desc:t.text(t.amount),lines:e>0?[`Total: ${t.text(t.amount*(e+1))}`]:[],color:t.color,apply:n=>n.shrines.grant(t,n)}})}const Ep=["common","uncommon","rare","epic","legendary"];function Lf(s,t,e){const n=Gi[t].maxStacks;return lp.filter(i=>i.rarity===t&&!e.has(i.id)&&!Mp.has(i.id)&&s.player.stacks(i.id)<n)}function Tp(s,t){var i;const e=s.player.stats.luck*Y.items.luckScale,n=Ep.filter(a=>s.player.level>=Gi[a].minLevel&&Lf(s,a,t).length>0).map(a=>({r:a,weight:Math.max(0,Gi[a].weight+Gi[a].luckBonus*e)}));return n.length===0?null:((i=Ua(n))==null?void 0:i.r)??n[n.length-1].r}function Ap(s){const t=new Set,e=[];for(let n=0;n<Y.chests.choices;n++){const i=Tp(s,t);if(!i)break;const a=Lf(s,i,t),r=a[Math.floor(Math.random()*a.length)];t.add(r.id);const l=s.player.stacks(r.id),o=Gi[r.rarity];e.push({title:r.name,tag:l>0?`ITEM ${l+1}/${o.maxStacks}`:`ITEM · MAX ${o.maxStacks}`,desc:r.desc,lines:[],color:o.color,rarity:Yl(r.rarity),apply:c=>c.addItem(r)})}return e}const $c='stroke="#140d06" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',re=(s,t,e)=>`<path d="${s}" fill="none" stroke="#140d06" stroke-width="${e+3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${s}" fill="none" stroke="${t}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`,_t=(s,t)=>`<path d="${s}" fill="${t}" ${$c}/>`,Zt=(s,t)=>`<path d="${s}" fill="${t}"/>`,Kn=(s,t,e,n)=>`<circle cx="${s}" cy="${t}" r="${e}" fill="${n}" ${$c}/>`,Ys=(s,t,e,n)=>Zt(`M${s} ${t-e}L${s+e*.28} ${t-e*.28}L${s+e} ${t}L${s+e*.28} ${t+e*.28}L${s} ${t+e}L${s-e*.28} ${t+e*.28}L${s-e} ${t}L${s-e*.28} ${t-e*.28}Z`,n),Ui=(s,t)=>`<g transform="rotate(${s} 24 24)">${t}</g>`,Vh=(s,t)=>_t("M24 5L28 11V29H20V11Z",s)+Zt("M24 7.5L26.6 11.5V28H24Z",t)+_t("M15.5 29H32.5V33H15.5Z","#e2b64a")+_t("M22 33H26V40H22Z","#7a4a24")+Kn(24,41.5,2.4,"#e2b64a"),Cp={gun:Ui(45,re("M12 21C15 9 33 9 36 21","#a8672e",4)+re("M12 21L24 34L36 21","#f4efe2",1)+re("M24 35V10","#e9d9b0",2)+_t("M24 3L28.5 11H19.5Z","#dfe6ee")+_t("M24 33L28 37V42L24 38L20 42V37Z","#d9483b")),blade:Ui(38,Vh("#9fd8ff","#e6f6ff"))+Ui(-38,Vh("#c4e8ff","#ffffff")),pulse:Ui(24,_t("M22 17H26V38H22Z","#8a5a2e")+_t("M12 6H36V18H12Z","#9aa3ae")+Zt("M13.5 7.5H34.5V11H13.5Z","#cfd6de")+_t("M12 10.5H16V18H12Z","#c9a35a")+_t("M32 6H36V18H32Z","#c9a35a"))+re("M5 40L12 36L17 41L24 36.5L31 41.5L36 37L43 40","#ffb765",2.6),arc:re("M10 42L24 20","#8a94a8",3.4)+_t("M26 6L32 13L27 21L20 15Z","#7ae4ff")+Zt("M26 8.5L29.4 12.8L25 15Z","#e2fbff")+_t("M36 14L28 27H34L29 41L43 23H36.5L41 14Z","#ffe14d"),ricochet:_t("M9 14C20 9 31 14 36 24C39 30 39 35 37 39L30 38C32 32 29 25 22 21.5C18 19.5 13 20 10 21Z","#c98644")+Zt("M11 15.6C20 12 29 16 33.6 24L31 26C27 19.4 19 16.6 11.4 18.8Z","#efc78c")+re("M8 30C10 36 15 40 21 41","#ffe2b0",1.8)+re("M30 7C35 8 39 11 41 15","#ffe2b0",1.8),mine:'<circle cx="24" cy="24" r="16.5" fill="#0d3040" stroke="#140d06" stroke-width="5"/><circle cx="24" cy="24" r="16.5" fill="none" stroke="#7fe3ff" stroke-width="2.6"/>'+re("M24 12V36M24 12L33 20M24 24L15 17M24 30L32 27","#c9f5ff",2.6),rail:_t("M20 21L44 35L36 45L15 27Z","#ffd76a")+Zt("M20 23.5L41 36.5L38 40.5L18 26Z","#fff7d6")+[0,45,90,135,180,225,270,315].map(s=>`<g transform="rotate(${s} 16 16)">${re("M16 5V2.8","#ffe9a8",2.2)}</g>`).join("")+Kn(16,16,8,"#ffc93a")+Zt("M12 13C13 11 15 10 17 10.4C14.8 11.4 13.2 13 12.8 15.4Z","#fff7d6"),drone:[[15,28,6.4],[31,32,5.2],[28,14,6]].map(([s,t,e])=>_t(`M${s-e} ${t}C${s-e} ${t-e*1.5} ${s-e*.2} ${t-e*1.4} ${s+e*.3} ${t-e*2}C${s+e*.5} ${t-e*1.2} ${s+e} ${t-e} ${s+e} ${t}A${e} ${e} 0 0 1 ${s-e} ${t}Z`,"#a8f078")+`<circle cx="${s}" cy="${t+.4}" r="${e*.52}" fill="#f4ffe6"/>`).join(""),torch:_t("M22 27C31 21 38 23 45 18C43 25 45 28 44 33C40 32 36 37 30 35C27 34 24 32 21 32Z","#ff7a2e")+Zt("M25 28.5C31 25 36 27 41 24C40 28 40 29 40 30C36 30 33 33 25 31Z","#ffe27a")+_t("M4 34C5 22 9 15 18 13L15 6L23 12C28 14 30 18 30 22L22 24L27 27L20 30C18 36 12 40 6 41Z","#3f9a4a")+Zt("M8 33C9 25 12 19 19 17C14 21 12 27 12 34Z","#7fd07a")+Kn(20,18.6,2,"#ffe14d"),singularity:`<circle cx="24" cy="24" r="17" fill="#2a1246" ${$c}/>`+re("M24 9C34 9 40 17 38 25C36 33 27 37 20 33","#b478ff",3)+re("M24 39C14 39 8 31 10 23C12 15 21 11 28 15","#7a9bff",3)+'<circle cx="24" cy="24" r="6.4" fill="#07020f" stroke="#e6ccff" stroke-width="1.8"/>'+Ys(37,9,3.6,"#e6ccff")+Ys(10,39,3,"#b9c8ff"),axe:Ui(35,_t("M22 7H26V44H22Z","#8a5a2e")+_t("M22 10C15 5 8 8 6 12C8 17 8 20 6 25C9 29 16 30 22 25Z","#c3ccd8")+_t("M26 10C33 5 40 8 42 12C40 17 40 20 42 25C39 29 32 30 26 25Z","#c3ccd8")+Zt("M8 12.4C10 17 10 20 8 24.6C9 26.2 11 27 12.4 27.2C10.6 21 10.6 15 12.6 8.8C10.6 9.4 9 10.6 8 12.4Z","#ffffff")+Zt("M40 12.4C38 17 38 20 40 24.6C39 26.2 37 27 35.6 27.2C37.4 21 37.4 15 35.4 8.8C37.4 9.4 39 10.6 40 12.4Z","#ffffff")+_t("M20.5 14H27.5V21H20.5Z","#c9a35a")),knives:[-36,36,0].map(s=>`<g transform="rotate(${s} 24 46)">${_t("M24 4L28 12V25H20V12Z","#cfdce8")+Zt("M24 6.6L26.4 12.2V24H24Z","#ffffff")+_t("M18.5 25H29.5V28H18.5Z","#c9a35a")+_t("M22 28H26V37H22Z","#4a2f1a")}</g>`).join(""),fireball:_t("M43 5C36 8 34 5 28 9C30 5 27 4 25 5C20 9 9 15 8 27C7 36 13 42 22 41C33 40 36 31 38 24C39 25 41 24 41 22C39 18 42 12 43 5Z","#ff5a26")+Zt("M34 14C27 14 15 18 13 28C12 34 16 38 22 37.5C30 37 32 30 32 24C33 21 32 18 34 14Z","#ffa53a")+'<circle cx="21" cy="29" r="6.4" fill="#fff0a8"/>',ice:_t("M24 3L30 14L27 41H21L18 14Z","#8fe9ff")+Zt("M24 6L24 40H26L28.6 14.4Z","#e4fbff")+_t("M9 14L17 20L21 41H15L7 24Z","#5cc4ea")+Zt("M10 17L15.6 21L18.6 39.6L16.6 39.4Z","#c5f3ff")+_t("M39 14L31 20L27 41H33L41 24Z","#5cc4ea")+Zt("M38 17L32.4 21.4L29.4 39.6L31 39.4Z","#c5f3ff")+Ys(38,7,4,"#ffffff"),meteor:_t("M45 3L27 13L33 3L18 17C12 23 12 30 17 34C22 38 30 37 34 31L45 16L36 20Z","#ff8a3a")+Zt("M39 8L27 17L29 11.6L20 20L30 31L39 18.6L31 22.4Z","#ffe27a")+_t("M8 27L14 20L23 20L29 27L28 36L20 42L11 39Z","#6b5146")+Zt("M11 27.6L15 22.4L20 22.6L16 29Z","#a3806c")+Kn(21,33,2.8,"#ff6a1e")+Kn(14.4,33.4,1.8,"#ff6a1e"),flask:_t("M19 7H29V18L39 34C41 39 38 43 33 43H15C10 43 7 39 9 34L19 18Z","#cdeedd")+Zt("M14.4 29H33.6L37 35C38 38.6 36 41 33 41H15C12 41 10 38.6 11 35Z","#7ad63a")+Zt("M14.4 29C18 26.6 21 31 24.6 29C28 27 31 30.6 33.6 29L34.6 31H13.4Z","#c4ff8a")+'<circle cx="19" cy="36" r="2.4" fill="#dcffb0"/><circle cx="28" cy="35" r="3.2" fill="#dcffb0"/><circle cx="24" cy="23" r="1.8" fill="#8be04a"/>'+_t("M17 3H31V9H17Z","#8a5a2b"),tornado:_t("M6 8C16 4 34 4 42 8C44 11 40 14 36 15C37 19 34 21 31 22C32 26 29 28 27 29C28 33 27 38 22 44C24 37 21 34 19 31C15 30 15 26 17 24C12 23 11 19 13 16C8 15 4 11 6 8Z","#a9c7bf")+re("M10 9.6C18 13 32 12.6 38 9.6","#f2fffb",2)+re("M15 18C20 20.4 28 20 33 17.4","#f2fffb",2)+re("M18.6 26C21.6 27.6 25.6 27.4 29 25.4","#f2fffb",2),scythe:re("M14 44L31 11","#7a5636",3.6)+_t("M33 12C24 3 11 5 4 17C13 12 22 13 28 21Z","#7dffc4")+Zt("M30 11.6C23 5.6 14 6.6 8 13C16 9.4 23 10.6 28 15.6Z","#e6fff4")+_t("M27 8L36 12L32 20L24 16Z","#4a3524")+re("M20 27L27 31","#7a5636",2.4),spikes:_t("M24 4L32 40H16Z","#c7a57a")+Zt("M24 8L30 39H24Z","#8f7350")+_t("M10 17L18 41H4Z","#b08f66")+Zt("M10 20.6L15.6 39.6H10Z","#7d6446")+_t("M38 14L45 41H29Z","#b08f66")+Zt("M38 18L42.6 39.6H37Z","#7d6446")+re("M3 42H45","#6b5136",2.6),embers:_t("M8 45C1 37 10 33 8 25C14 29 13 33 17 32C16 27 20 24 19 19C27 25 24 31 29 33C32 31 31 28 34 26C35 32 44 36 40 45Z","#ff7a26")+Zt("M13 44C10 39 15 38 14.6 34C18 37 19 36 21 33C25 37 30 38 35 35C37 39 38 41 36.6 44Z","#ffd96a")+_t("M17 4H30V20C35 22 41 23 41 30V33H17Z","#7a4a24")+_t("M15.5 4H31.5V10H15.5Z","#c9a35a")+_t("M17 31H41V35H17Z","#3a2414")+Zt("M19.6 12H23V28H19.6Z","#a86c3a"),sword:re("M7 31C6 17 17 6 32 7","#ffe9b8",3.4)+re("M13 35C12 24 20 14 30 13.6","#ffc95a",2)+Ui(45,_t("M24 2L30 9V30H18V9Z","#cfdce8")+Zt("M24 5L28 9.8V29H24Z","#ffffff")+_t("M13 30H35V34.5H13Z","#e2b64a")+_t("M21.6 34.5H26.4V42H21.6Z","#7a4a24")+Kn(24,44,2.8,"#e2b64a")),katana:'<circle cx="24" cy="22" r="15" fill="#c9283e" stroke="#140d06" stroke-width="2"/>'+_t("M42 4C35 16 27 25 17.6 32.4L14.4 29.2C24 22 33 13 42 4Z","#eef4fa")+Zt("M41 6C34 16 27 23.6 17.6 31L16.6 30C26 23 33 15 41 6Z","#9fb4c6")+re("M15 32L6 42","#2a2c38",4.4)+re("M12.8 34.4L14 36M10 37.4L11.4 39","#e2b64a",1.4)+Ui(0,_t("M11.6 27.6L19.8 35.4L17.6 37.4L9.6 29.8Z","#e2b64a")),revolver:_t("M14 14H43V20.6H14Z","#aeb9c8")+Zt("M15.4 15.4H42V17.2H15.4Z","#e8eef6")+_t("M40 11H43V14H40Z","#aeb9c8")+_t("M7 13L14 12V24C14 26 13 28 12 30L9 41C7.6 43.6 2.6 42 3.4 39L7.4 26Z","#9a5f30")+Zt("M8.8 16L11 15.6V24L6.6 39L5.6 38.6L9 26Z","#c98a50")+_t("M14 12.6H27V25H14Z","#8592a4")+Zt("M15.4 14.4H25.6V16.4H15.4ZM15.4 18H25.6V20H15.4ZM15.4 21.6H25.6V23.4H15.4Z","#c4cedb")+re("M14.6 26C15 31.4 22 31.4 23 26","#8592a4",2)+re("M17 25.4L18 28.6","#5d6878",1.8)+Ys(42,31,7,"#ffc46b")+Ys(33,38,4,"#ffe9b8")},Rp="M24 41C9 31 6 22 9 15C12 8.6 20 8.6 24 15C28 8.6 36 8.6 39 15C42 22 39 31 24 41Z",Pp={power:[-60,-30,0,30,60].map(s=>Ui(s,re("M24 7V3.6","#ffb0bf",2.4))).join("")+_t("M12 20C12 16 16 15 18 17C18 13 23 12.6 24.6 15.4C26 13 31 13.4 31.4 17C34 15.4 37.4 17.4 37.4 21V29C37.4 34 34 36 34 36V43H17V36C13 33 12 30 12 27Z","#ff3860")+re("M18.4 18V24M24.8 17V24M31.2 18V24M13 27H24C27.6 27 27.6 31.6 24 31.6H21","#7d1028",1),overclock:_t("M20 3H28V8H20Z","#c9a35a")+re("M37 10L40 13","#c9a35a",3)+Kn(24,26,16,"#ffae00")+'<circle cx="24" cy="26" r="11.4" fill="#fff6dc"/>'+re("M24 26V18.4","#5a3a00",1.6)+re("M24 26L30 29.4","#d9483b",1.6)+re("M2.6 20H6M1.6 27H5M3.4 34H7","#ffd98a",1.8),plating:_t(Rp,"#39d67c")+Zt("M14 15C16.6 12.6 20 13.4 21.4 16C17 16 14 19 13.6 23C11.6 20 12 17 14 15Z","#c4ffdc")+re("M24 20V32M18 26H30","#ffffff",3),servos:_t("M20 10H32V24C36 26 43 27 43 33V38H20Z","#4a90b8")+_t("M20 37H43V41.6H20Z","#20364a")+_t("M18.6 8H33.6V13.6H18.6Z","#7af0ff")+_t("M21 17C14 11 8 11 3 12C5 15 7 16 9 17C6 17.6 5 18 4.6 18.4C7 21.6 9 22 12 22.4C10 23.4 9.6 24 9.6 24.6C14 28 19 27 22 24Z","#f2fdff"),magnet:Ui(35,_t("M9 9H18V25C18 33 30 33 30 25V9H39V25C39 45 9 45 9 25Z","#e0354a")+_t("M9 9H18V16H9Z","#eef2f6")+_t("M30 9H39V16H30Z","#eef2f6"))+Ys(40,8,4.4,"#7fe0ff")+Ys(9,12,3.4,"#7fe0ff"),fortune:re("M25 27C26 34 29 39 34 43","#3f8a34",3)+[0,90,180,270].map(s=>`<g transform="rotate(${s+45} 24 22)">${_t("M24 21C15 15 15 6 20 5.4C22.4 5 23.4 6.4 24 8C24.6 6.4 25.6 5 28 5.4C33 6 33 15 24 21Z","#5cc24a")+re("M24 18V11","#bdf0a0",.6)}</g>`).join("")+Kn(24,22,2,"#ffd23f"),kevlar:_t("M24 4L40 9V23C40 33 33 40 24 44C15 40 8 33 8 23V9Z","#8d99ad")+Zt("M24 8L36.6 12V23C36.6 31 31 37 24 40.4Z","#c4cedd")+Zt("M24 8L11.4 12V23C11.4 31 17 37 24 40.4Z","#a9b5c8")+_t("M24 14L27 21L34 21.6L28.6 26L30.4 33L24 29L17.6 33L19.4 26L14 21.6L21 21Z","#e2b64a"),regen:_t("M18.6 12H29.4V18.6H36V29.4H29.4V36H18.6V29.4H12V18.6H18.6Z","#5dffa0")+Zt("M20.4 13.8H24V34H20.4V27.6H13.8V20.4H20.4Z","#d4ffe4")+re("M40 18C37 8 26 3 16 7","#b8ffd6",2.4)+re("M8 30C11 40 22 45 32 41","#b8ffd6",2.4)+Zt("M43.6 15L41 23.4L35.4 17.4Z","#b8ffd6")+Zt("M4.4 33L7 24.6L12.6 30.6Z","#b8ffd6"),targeting:Kn(24,25,18,"#f4efe2")+Kn(24,25,12.6,"#ff6a00")+Kn(24,25,7,"#f4efe2")+Kn(24,25,2.6,"#d9281e")+re("M25 24L38 11","#6b4320",2.4)+_t("M36 13L37 6L42 2.6L42 7.6L46 8L42 12.4Z","#7fe0ff"),emitter:_t("M24 15L33 24L24 33L15 24Z","#a070ff")+Zt("M24 17.6L30 24H24Z","#e4d6ff")+[0,90,180,270].map(s=>Ui(s+45,_t("M24 1.6L30.4 9H26.4V13.6H21.6V9H17.6Z","#d9c6ff"))).join(""),siphon:_t("M18 8L30 20L18 43L6 20Z","#c45aff")+Zt("M18 11L18 39L8.6 20.4Z","#eabfff")+Zt("M18 11L27 20.4H18Z","#dc94ff")+_t("M36 7L45 18H39.6V34H32.4V18H27Z","#ffe27a"),phase:[[-9,.28],[-4.5,.5],[2,1]].map(([s,t])=>`<g transform="translate(${s} 0)" opacity="${t}">${Kn(27,10.6,5.6,"#9ec9ff")+_t("M22 18C27 16 33 17 35 21L38 30L34 31.6L32 27V34L36 43H30.6L26.6 36L22 43H16.6L21 33V26L17 30L14 26.6Z","#9ec9ff")}</g>`).join(""),leech:_t("M5 12C14 5 34 5 43 12C41 18 38 20 36 20L33 32L28 20.6H20L15 32L12 20C10 20 7 18 5 12Z","#ff4fa3")+Zt("M12.6 17.4H20L15.4 28Z","#ffffff")+Zt("M28 17.4H35.4L32.6 28Z","#ffffff")+_t("M24 27C28 33 30 36 30 39A6 6 0 0 1 18 39C18 36 20 33 24 27Z","#d9203e")+'<circle cx="22" cy="39" r="1.6" fill="#ffb3c2"/>',multishot:[-28,28,0].map(s=>`<g transform="rotate(${s} 24 44)">${re("M24 40V14","#c9945a",2.2)+_t("M24 3L30 14.6H18Z","#e8f9ff")+_t("M24 32L28 36V42L24 39L20 42V36Z","#5ac8ff")}</g>`).join(""),beacon:_t("M10 17C3 14 3 7 6 3C8 8 12 10 16 10Z","#e8dcc0")+_t("M38 17C45 14 45 7 42 3C40 8 36 10 32 10Z","#e8dcc0")+_t("M24 7C35 7 40 15 38 24C37.4 27 35 29 34 31V38H14V31C13 29 10.6 27 10 24C8 15 13 7 24 7Z","#f0e6d0")+_t("M13.6 19L22 22C22 27 15 28 13.6 24Z","#ff1f3a")+_t("M34.4 19L26 22C26 27 33 28 34.4 24Z","#ff1f3a")+Zt("M24 25.4L26.4 30H21.6Z","#3a2616")+re("M19 33V38M24 33V38M29 33V38","#3a2616",.4)};function If(s,t){const e=document.createElement("span");return e.className="wicon",e.style.setProperty("--ic",s),e.innerHTML=`<svg viewBox="-3 -3 54 54" aria-hidden="true"><rect x="-1.5" y="-1.5" width="51" height="51" rx="10" fill="#241a10" stroke="${s}" stroke-width="2.4"/><circle cx="24" cy="24" r="21" fill="${s}" opacity="0.16"/><circle cx="24" cy="24" r="14" fill="${s}" opacity="0.18"/>${t}</svg>`,e}const Wa=s=>If(mn[s].color,Cp[s]),Qo=s=>If(s.color,Pp[s.id]??"");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qc="187",Lp=0,Wh=1,Ip=2,er=1,Dp=2,ja=3,Ss=0,An=1,Te=2,Ks=0,Ta=1,cn=2,Xh=3,$h=4,kp=5,ba=100,Np=101,Up=102,Fp=103,Op=104,zp=200,Bp=201,Hp=202,Gp=203,Df=204,kf=205,Vp=206,Wp=207,Xp=208,$p=209,qp=210,Yp=211,Zp=212,Kp=213,Jp=214,Zl=0,Kl=1,Jl=2,lr=3,Ql=4,jl=5,tc=6,ec=7,Yc=0,Qp=1,jp=2,ss=0,Zc=1,Kc=2,Jc=3,Qc=4,jc=5,th=6,eh=7,Nf=300,Pa=301,cr=302,jo=303,tl=304,To=1e3,ns=1001,nc=1002,gn=1003,t0=1004,br=1005,Un=1006,el=1007,is=1008,Jn=1009,Uf=1010,Ff=1011,hr=1012,nh=1013,Wi=1014,yi=1015,On=1016,ih=1017,sh=1018,La=1020,Of=35902,zf=35899,Bf=1021,Hf=1022,Hi=1023,ws=1026,_s=1027,ah=1028,rh=1029,Js=1030,oh=1031,lh=1033,go=33776,xo=33777,Mo=33778,vo=33779,ic=35840,sc=35841,ac=35842,rc=35843,oc=36196,lc=37492,cc=37496,hc=37488,uc=37489,Ao=37490,fc=37491,dc=37808,pc=37809,mc=37810,gc=37811,xc=37812,Mc=37813,vc=37814,_c=37815,yc=37816,bc=37817,Sc=37818,wc=37819,Ec=37820,Tc=37821,Ac=36492,Cc=36494,Rc=36495,Pc=36283,Lc=36284,Co=36285,Ic=36286,e0=3200,Ro=0,n0=1,vs="",Vn="srgb",Po="srgb-linear",Lo="linear",ye="srgb",nl=7680,i0=519,s0=512,a0=513,r0=514,Gf=515,o0=516,l0=517,Vf=518,Wf=519,c0=35044,Vi=35048,qh="300 es",bi=2e3,ur=2001;function h0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Io(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function u0(){const s=Io("canvas");return s.style.display="block",s}const Yh={};function Zh(...s){const t="THREE."+s.shift();console.log(t,...s)}function Xf(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Wt(...s){s=Xf(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Me(...s){s=Xf(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function _o(...s){const t=s.join(" ");t in Yh||(Yh[t]=!0,Wt(...s))}function f0(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const d0={[Zl]:Zl,[Jl]:tc,[Ql]:Ql,[lr]:jl,[Kl]:Kl,[tc]:Jl,[ec]:ec,[jl]:lr};class ta{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kh=1234567;const nr=Math.PI/180,fr=180/Math.PI;function Fa(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function se(s,t,e){return Math.max(t,Math.min(e,s))}function ch(s,t){return(s%t+t)%t}function p0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function m0(s,t,e){return s!==t?(e-s)/(t-s):0}function ir(s,t,e){return(1-e)*s+e*t}function g0(s,t,e,n){return ir(s,t,1-Math.exp(-e*n))}function x0(s,t=1){return t-Math.abs(ch(s,t*2)-t)}function M0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function v0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function _0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function y0(s,t){return s+Math.random()*(t-s)}function b0(s){return s*(.5-Math.random())}function S0(s){s!==void 0&&(Kh=s);let t=Kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function w0(s){return s*nr}function E0(s){return s*fr}function T0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function A0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $f(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function C0(s,t,e,n,i){const a=Math.cos,r=Math.sin,l=a(e/2),o=r(e/2),c=a((t+n)/2),h=r((t+n)/2),u=a((t-n)/2),f=r((t-n)/2),d=a((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":s.set(l*h,o*u,o*f,l*c);break;case"YZY":s.set(o*f,l*h,o*u,l*c);break;case"ZXZ":s.set(o*u,o*f,l*h,l*c);break;case"XZX":s.set(l*h,o*p,o*d,l*c);break;case"YXY":s.set(o*d,l*h,o*p,l*c);break;case"ZYZ":s.set(o*p,o*d,l*h,l*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qf(s,t){if(t.constructor===Float32Array)return s;const e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Yf(s,t){if(t.constructor===Float32Array)return s;const e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const R0={DEG2RAD:nr,RAD2DEG:fr,generateUUID:Fa,clamp:se,euclideanModulo:ch,mapLinear:p0,inverseLerp:m0,lerp:ir,damp:g0,pingpong:x0,smoothstep:M0,smootherstep:v0,randInt:_0,randFloat:y0,randFloatSpread:b0,seededRandom:S0,degToRad:w0,radToDeg:E0,isPowerOfTwo:T0,ceilPowerOfTwo:A0,floorPowerOfTwo:$f,setQuaternionFromProperEuler:C0,normalize:Yf,denormalize:qf},Ah=class Ah{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ah.prototype.isVector2=!0;let Ot=Ah;class os{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,l){let o=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=a[r+0],d=a[r+1],p=a[r+2],x=a[r+3];if(u!==x||o!==f||c!==d||h!==p){let m=o*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-l;if(m<.9995){const M=Math.acos(m),_=Math.sin(M);g=Math.sin(g*M)/_,l=Math.sin(l*M)/_,o=o*g+f*l,c=c*g+d*l,h=h*g+p*l,u=u*g+x*l}else{o=o*g+f*l,c=c*g+d*l,h=h*g+p*l,u=u*g+x*l;const M=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=M,c*=M,h*=M,u*=M}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,r){const l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],u=a[r],f=a[r+1],d=a[r+2],p=a[r+3];return t[e]=l*p+h*u+o*d-c*f,t[e+1]=o*p+h*f+c*u-l*d,t[e+2]=c*p+h*d+l*f-o*u,t[e+3]=h*p-l*u-o*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),u=l(a/2),f=o(n/2),d=o(i/2),p=o(a/2);switch(r){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],l=e[5],o=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-c)*d,this._z=(r-i)*d}else if(n>l&&n>u){const d=2*Math.sqrt(1+n-l-u);this._w=(h-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(a+c)/d}else if(l>u){const d=2*Math.sqrt(1+l-n-u);this._w=(a-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+h)/d}else{const d=2*Math.sqrt(1+u-n-l);this._w=(r-i)/d,this._x=(a+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+r*l+i*c-a*o,this._y=i*h+r*o+a*l-n*c,this._z=a*h+r*c+n*o-i*l,this._w=r*h-n*l-i*o-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,a=t._z,r=t._w,l=this.dot(t);l<0&&(n=-n,i=-i,a=-a,r=-r,l=-l);let o=1-e;if(l<.9995){const c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+a*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+a*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ch=class Ch{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,l=t.z,o=t.w,c=2*(r*i-l*n),h=2*(l*e-a*i),u=2*(a*n-r*e);return this.x=e+o*c+r*u-l*h,this.y=n+o*h+l*c-a*u,this.z=i+o*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,l=e.y,o=e.z;return this.x=i*o-a*l,this.y=a*r-n*o,this.z=n*l-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ch.prototype.isVector3=!0;let z=Ch;const il=new z,Jh=new os,Rh=class Rh{constructor(t,e,n,i,a,r,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,l,o,c)}set(t,e,n,i,a,r,l,o,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=l,h[3]=e,h[4]=a,h[5]=o,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],M=i[1],_=i[4],y=i[7],A=i[2],T=i[5],v=i[8];return a[0]=r*x+l*M+o*A,a[3]=r*m+l*_+o*T,a[6]=r*g+l*y+o*v,a[1]=c*x+h*M+u*A,a[4]=c*m+h*_+u*T,a[7]=c*g+h*y+u*v,a[2]=f*x+d*M+p*A,a[5]=f*m+d*_+p*T,a[8]=f*g+d*y+p*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*r*h-e*l*c-n*a*h+n*l*o+i*a*c-i*r*o}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=h*r-l*c,f=l*o-h*a,d=c*a-r*o,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(l*n-i*r)*x,t[3]=f*x,t[4]=(h*e-i*o)*x,t[5]=(i*a-l*e)*x,t[6]=d*x,t[7]=(n*o-c*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,l){const o=Math.cos(a),c=Math.sin(a);return this.set(n*o,n*c,-n*(o*r+c*l)+r+t,-i*c,i*o,-i*(-c*r+o*l)+l+e,0,0,1),this}scale(t,e){return _o("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(t,e)),this}rotate(t){return _o("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return _o("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;let qt=Rh;const sl=new qt,Qh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){const s={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ye&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(i.r=Aa(i.r),i.g=Aa(i.g),i.b=Aa(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vs?Lo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Po]:{primaries:t,whitePoint:n,transfer:Lo,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),s}const ce=P0();function as(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Aa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let sa;class L0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sa===void 0&&(sa=Io("canvas")),sa.width=t.width,sa.height=t.height;const i=sa.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=sa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Io("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=as(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let I0=0;class uh{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Fa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,l=i.length;r<l;r++)i[r].isDataTexture?a.push(al(i[r].image)):a.push(al(i[r]))}else a=al(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function al(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?L0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}let D0=0;const rl=new z;class Cn extends ta{constructor(t=Cn.DEFAULT_IMAGE,e=Cn.DEFAULT_MAPPING,n=ns,i=ns,a=Un,r=is,l=Hi,o=Jn,c=Cn.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Fa(),this.name="",this.source=new uh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case To:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case To:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Nf;Cn.DEFAULT_ANISOTROPY=1;const Ph=class Ph{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const o=t.elements,c=o[0],h=o[4],u=o[8],f=o[1],d=o[5],p=o[9],x=o[2],m=o[6],g=o[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(d+1)/2,A=(g+1)/2,T=(h+f)/4,v=(u+x)/4,S=(p+m)/4;return _>y&&_>A?_<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(_),i=T/n,a=v/n):y>A?y<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(y),n=T/i,a=S/i):A<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(A),n=v/a,i=S/a),this.set(n,i,a,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ph.prototype.isVector4=!0;let ze=Ph;class k0 extends ta{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];const i=n.count;for(let a=0;a<i;a++)this.textures[a]=new Cn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new uh(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends k0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fh extends Cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class N0 extends Cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Bo=class Bo{constructor(t,e,n,i,a,r,l,o,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,l,o,c,h,u,f,d,p,x,m)}set(t,e,n,i,a,r,l,o,c,h,u,f,d,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=a,g[5]=r,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/aa.setFromMatrixColumn(t,0).length(),a=1/aa.setFromMatrixColumn(t,1).length(),r=1/aa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,p=l*h,x=l*u;e[0]=o*h,e[4]=-o*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-l*o,e[2]=x-f*c,e[6]=p+d*c,e[10]=r*o}else if(t.order==="YXZ"){const f=o*h,d=o*u,p=c*h,x=c*u;e[0]=f+x*l,e[4]=p*l-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-l,e[2]=d*l-p,e[6]=x+f*l,e[10]=r*o}else if(t.order==="ZXY"){const f=o*h,d=o*u,p=c*h,x=c*u;e[0]=f-x*l,e[4]=-r*u,e[8]=p+d*l,e[1]=d+p*l,e[5]=r*h,e[9]=x-f*l,e[2]=-r*c,e[6]=l,e[10]=r*o}else if(t.order==="ZYX"){const f=r*h,d=r*u,p=l*h,x=l*u;e[0]=o*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=o*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=l*o,e[10]=r*o}else if(t.order==="YZX"){const f=r*o,d=r*c,p=l*o,x=l*c;e[0]=o*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=r*o,d=r*c,p=l*o,x=l*c;e[0]=o*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=l*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,F0)}lookAt(t,e,n){const i=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),fs.crossVectors(n,Xn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),fs.crossVectors(n,Xn)),fs.normalize(),Sr.crossVectors(Xn,fs),i[0]=fs.x,i[4]=Sr.x,i[8]=Xn.x,i[1]=fs.y,i[5]=Sr.y,i[9]=Xn.y,i[2]=fs.z,i[6]=Sr.z,i[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],_=n[7],y=n[11],A=n[15],T=i[0],v=i[4],S=i[8],D=i[12],L=i[1],w=i[5],R=i[9],I=i[13],P=i[2],k=i[6],F=i[10],B=i[14],X=i[3],G=i[7],K=i[11],tt=i[15];return a[0]=r*T+l*L+o*P+c*X,a[4]=r*v+l*w+o*k+c*G,a[8]=r*S+l*R+o*F+c*K,a[12]=r*D+l*I+o*B+c*tt,a[1]=h*T+u*L+f*P+d*X,a[5]=h*v+u*w+f*k+d*G,a[9]=h*S+u*R+f*F+d*K,a[13]=h*D+u*I+f*B+d*tt,a[2]=p*T+x*L+m*P+g*X,a[6]=p*v+x*w+m*k+g*G,a[10]=p*S+x*R+m*F+g*K,a[14]=p*D+x*I+m*B+g*tt,a[3]=M*T+_*L+y*P+A*X,a[7]=M*v+_*w+y*k+A*G,a[11]=M*S+_*R+y*F+A*K,a[15]=M*D+_*I+y*B+A*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],l=t[5],o=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=o*d-c*f,_=l*d-c*u,y=l*f-o*u,A=r*d-c*h,T=r*f-o*h,v=r*u-l*h;return e*(x*M-m*_+g*y)-n*(p*M-m*A+g*T)+i*(p*_-x*A+g*v)-a*(p*y-x*T+m*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[1],r=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(r*h-l*c)-n*(a*h-l*o)+i*(a*c-r*o)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*l-n*r,_=e*o-i*r,y=e*c-a*r,A=n*o-i*l,T=n*c-a*l,v=i*c-a*o,S=h*x-u*p,D=h*m-f*p,L=h*g-d*p,w=u*m-f*x,R=u*g-d*x,I=f*g-d*m,P=M*I-_*R+y*w+A*L-T*D+v*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/P;return t[0]=(l*I-o*R+c*w)*k,t[1]=(i*R-n*I-a*w)*k,t[2]=(x*v-m*T+g*A)*k,t[3]=(f*T-u*v-d*A)*k,t[4]=(o*L-r*I-c*D)*k,t[5]=(e*I-i*L+a*D)*k,t[6]=(m*y-p*v-g*_)*k,t[7]=(h*v-f*y+d*_)*k,t[8]=(r*R-l*L+c*S)*k,t[9]=(n*L-e*R-a*S)*k,t[10]=(p*T-x*y+g*M)*k,t[11]=(u*y-h*T-d*M)*k,t[12]=(l*D-r*w-o*S)*k,t[13]=(e*w-n*D+i*S)*k,t[14]=(x*_-p*A-m*M)*k,t[15]=(h*A-u*_+f*M)*k,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,l=t.y,o=t.z,c=a*r,h=a*l;return this.set(c*r+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*r,0,c*o-i*l,h*o+i*r,a*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,l=e._z,o=e._w,c=a+a,h=r+r,u=l+l,f=a*c,d=a*h,p=a*u,x=r*h,m=r*u,g=l*u,M=o*c,_=o*h,y=o*u,A=n.x,T=n.y,v=n.z;return i[0]=(1-(x+g))*A,i[1]=(d+y)*A,i[2]=(p-_)*A,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(f+g))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(p+_)*v,i[9]=(m-M)*v,i[10]=(1-(f+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=aa.set(i[0],i[1],i[2]).length();const l=aa.set(i[4],i[5],i[6]).length(),o=aa.set(i[8],i[9],i[10]).length();a<0&&(r=-r),pi.copy(this);const c=1/r,h=1/l,u=1/o;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,e.setFromRotationMatrix(pi),n.x=r,n.y=l,n.z=o,this}makePerspective(t,e,n,i,a,r,l=bi,o=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,x;if(o)p=a/(r-a),x=r*a/(r-a);else if(l===bi)p=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(l===ur)p=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,a,r,l=bi,o=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,x;if(o)p=1/(r-a),x=r/(r-a);else if(l===bi)p=-2/(r-a),x=-(r+a)/(r-a);else if(l===ur)p=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Bo.prototype.isMatrix4=!0;let Pe=Bo;const aa=new z,pi=new Pe,U0=new z(0,0,0),F0=new z(1,1,1),fs=new z,Sr=new z,Xn=new z,tu=new Pe,eu=new os;class ls{constructor(t=0,e=0,n=0,i=ls.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],l=i[8],o=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ls.DEFAULT_ORDER="XYZ";class Zf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let O0=0;const nu=new z,ra=new os,$i=new Pe,wr=new z,Xa=new z,z0=new z,B0=new os,iu=new z(1,0,0),su=new z(0,1,0),au=new z(0,0,1),ru={type:"added"},H0={type:"removed"},oa={type:"childadded",child:null},ol={type:"childremoved",child:null};class ke extends ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new z,e=new ls,n=new os,i=new z(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new qt}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ra.setFromAxisAngle(t,e),this.quaternion.multiply(ra),this}rotateOnWorldAxis(t,e){return ra.setFromAxisAngle(t,e),this.quaternion.premultiply(ra),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Xa,wr,this.up):$i.lookAt(wr,Xa,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),ra.setFromRotationMatrix($i),this.quaternion.premultiply(ra.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),oa.child=t,this.dispatchEvent(oa),oa.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(H0),ol.child=t,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),oa.child=t,this.dispatchEvent(oa),oa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,t,z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,B0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*i,a[13]+=n-a[1]*e-a[5]*n-a[9]*i,a[14]+=i-a[2]*e-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,l=a.length;r<l;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){const u=o[c];a(t.shapes,u)}else a(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(t.materials,this.material[o]));i.material=l}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];i.animations.push(a(t.animations,o))}}if(e){const l=r(t.geometries),o=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(l){const o=[];for(const c in l){const h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ke.DEFAULT_UP=new z(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Si extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const G0={type:"move"};class ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Er={h:0,s:0,l:0};function cl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=ch(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=cl(r,a,t+1/3),this.g=cl(r,a,t),this.b=cl(r,a,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=Vn){function n(a){a!==void 0&&parseFloat(a)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],l=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vn){const n=Kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Aa(t.r),this.g=Aa(t.g),this.b=Aa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vn){return ce.workingToColorSpace(yn.copy(this),t),Math.round(se(yn.r*255,0,255))*65536+Math.round(se(yn.g*255,0,255))*256+Math.round(se(yn.b*255,0,255))}getHexString(t=Vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(yn.copy(this),e);const n=yn.r,i=yn.g,a=yn.b,r=Math.max(n,i,a),l=Math.min(n,i,a);let o,c;const h=(l+r)/2;if(l===r)o=0,c=0;else{const u=r-l;switch(c=h<=.5?u/(r+l):u/(2-r-l),r){case n:o=(i-a)/u+(i<a?6:0);break;case i:o=(a-n)/u+2;break;case a:o=(n-i)/u+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Vn){ce.workingToColorSpace(yn.copy(this),t);const e=yn.r,n=yn.g,i=yn.b;return t!==Vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Er);const n=ir(ds.h,Er.h,e),i=ir(ds.s,Er.s,e),a=ir(ds.l,Er.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new ut;ut.NAMES=Kf;class dh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=n}clone(){return new dh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Jf extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const mi=new z,qi=new z,hl=new z,Yi=new z,la=new z,ca=new z,ou=new z,ul=new z,fl=new z,dl=new z,pl=new ze,ml=new ze,gl=new ze;class _i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mi.subVectors(t,e),i.cross(mi);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){mi.subVectors(i,e),qi.subVectors(n,e),hl.subVectors(t,e);const r=mi.dot(mi),l=mi.dot(qi),o=mi.dot(hl),c=qi.dot(qi),h=qi.dot(hl),u=r*c-l*l;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(c*o-l*h)*f,p=(r*h-l*o)*f;return a.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,i,a,r,l,o){return this.getBarycoord(t,e,n,i,Yi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,Yi.x),o.addScaledVector(r,Yi.y),o.addScaledVector(l,Yi.z),o)}static getInterpolatedAttribute(t,e,n,i,a,r){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,n),gl.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(pl,a.x),r.addScaledVector(ml,a.y),r.addScaledVector(gl,a.z),r}static isFrontFacing(t,e,n,i){return mi.subVectors(n,e),qi.subVectors(t,e),mi.cross(qi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),mi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return _i.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return _i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,l;la.subVectors(i,n),ca.subVectors(a,n),ul.subVectors(t,n);const o=la.dot(ul),c=ca.dot(ul);if(o<=0&&c<=0)return e.copy(n);fl.subVectors(t,i);const h=la.dot(fl),u=ca.dot(fl);if(h>=0&&u<=h)return e.copy(i);const f=o*u-h*c;if(f<=0&&o>=0&&h<=0&&o-h>0)return r=o/(o-h),e.copy(n).addScaledVector(la,r);dl.subVectors(t,a);const d=la.dot(dl),p=ca.dot(dl);if(p>=0&&d<=p)return e.copy(a);const x=d*c-o*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(ca,l);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return ou.subVectors(a,i),l=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(ou,l);const g=1/(m+x+f);return r=x*g,l=f*g,e.copy(n).addScaledVector(la,r).addScaledVector(ca,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ea{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,l=a.count;r<l;r++)t.isMesh===!0?t.getVertexPosition(r,gi):gi.fromBufferAttribute(a,r),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($a),Ar.subVectors(this.max,$a),ha.subVectors(t.a,$a),ua.subVectors(t.b,$a),fa.subVectors(t.c,$a),ps.subVectors(ua,ha),ms.subVectors(fa,ua),ks.subVectors(ha,fa);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-ks.z,ks.y,ps.z,0,-ps.x,ms.z,0,-ms.x,ks.z,0,-ks.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-ks.y,ks.x,0];return!xl(e,ha,ua,fa,Ar)||(e=[1,0,0,0,1,0,0,0,1],!xl(e,ha,ua,fa,Ar))?!1:(Cr.crossVectors(ps,ms),e=[Cr.x,Cr.y,Cr.z],xl(e,ha,ua,fa,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zi=[new z,new z,new z,new z,new z,new z,new z,new z],gi=new z,Tr=new ea,ha=new z,ua=new z,fa=new z,ps=new z,ms=new z,ks=new z,$a=new z,Ar=new z,Cr=new z,Ns=new z;function xl(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Ns.fromArray(s,a);const l=i.x*Math.abs(Ns.x)+i.y*Math.abs(Ns.y)+i.z*Math.abs(Ns.z),o=t.dot(Ns),c=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}const We=new z,Rr=new Ot;let V0=0;class Rn extends ta{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=c0,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=t!==void 0?hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yf(t,this.array)}}class Qf extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jf extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const W0=new ea,qa=new z,Ml=new z;class gr{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qa.subVectors(t,this.center);const e=qa.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(qa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qa.copy(t.center).add(Ml)),this.expandByPoint(qa.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let X0=0;const ii=new Pe,vl=new ke,da=new z,$n=new ea,Ya=new ea,an=new z;class Be extends ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(h0(t)?jf:Qf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new qt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ea);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];$n.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const l=e[a];Ya.setFromBufferAttribute(l),this.morphTargetsRelative?(an.addVectors($n.min,Ya.min),$n.expandByPoint(an),an.addVectors($n.max,Ya.max),$n.expandByPoint(an)):($n.expandByPoint(Ya.min),$n.expandByPoint(Ya.max))}$n.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)an.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(an));if(e)for(let a=0,r=e.length;a<r;a++){const l=e[a],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)an.fromBufferAttribute(l,c),o&&(da.fromBufferAttribute(t,c),an.add(da)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const l=[],o=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new z,o[D]=new z;const h=new z,u=new z,f=new z,d=new Ot,p=new Ot,x=new Ot,m=new z,g=new z;function M(D,L,w){c[D]=c[L]=c[w]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,w),d.fromBufferAttribute(a,D),p.fromBufferAttribute(a,L),x.fromBufferAttribute(a,w),u.sub(h),f.sub(h),p.sub(d),x.sub(d);const R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(R),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),l[D].add(m),l[L].add(m),l[w].add(m),o[D].add(g),o[L].add(g),o[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,L=_.length;D<L;++D){const w=_[D],R=w.start,I=w.count;for(let P=R,k=R+I;P<k;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const y=new z,A=new z,T=new z,v=new z;function S(D){T.fromBufferAttribute(i,D),v.copy(T);const L=l[D];y.copy(L),y.sub(T.multiplyScalar(T.dot(L))).normalize(),A.crossVectors(v,L);const R=A.dot(o[D])<0?-1:1;r.setXYZW(D,y.x,y.y,y.z,R)}for(let D=0,L=n.count;D<L;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new z,a=new z,r=new z,l=new z,o=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(l,o){const c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(o.length*h);let d=0,p=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?d=o[x]*l.data.stride+l.offset:d=o[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Rn(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,i=this.attributes;for(const l in i){const o=i[l],c=t(o,n);e.setAttribute(l,c)}const a=this.morphAttributes;for(const l in a){const o=[],c=a[l];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,o=r.length;l<o;l++){const c=r[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const o in n){const c=n[o];t.data.attributes[o]=c.toJSON(t.data)}const i={};let a=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[o]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _l=new z,$0=new z,q0=new qt;class Ms{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=_l.subVectors(n,e).cross($0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(_l),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||q0.getNormalMatrix(t),i=this.coplanarPoint(_l).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Y0=0;class Oa extends ta{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Fa(),this.name="",this.type="Material",this.blending=Ta,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Df,this.blendDst=kf,this.blendEquation=ba,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=i0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const l in a){const o=a[l];delete o.metadata,r.push(o)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ms().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ki=new z,yl=new z,Pr=new z,Lr=new z;class Z0{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yl.copy(t).add(e).multiplyScalar(.5),Pr.copy(e).sub(t).normalize(),Lr.copy(this.origin).sub(yl);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Pr),l=Lr.dot(this.direction),o=-Lr.dot(Pr),c=Lr.lengthSq(),h=Math.abs(1-r*r);let u,f,d,p;if(h>0)if(u=r*o-l,f=r*l-o,p=a*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+r*f+2*l)+f*(r*u+f+2*o)+c}else f=a,u=Math.max(0,-(r*f+l)),d=-u*u+f*(f+2*o)+c;else f=-a,u=Math.max(0,-(r*f+l)),d=-u*u+f*(f+2*o)+c;else f<=-p?(u=Math.max(0,-(-r*a+l)),f=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+f*(f+2*o)+c):f<=p?(u=0,f=Math.min(Math.max(-a,-o),a),d=f*(f+2*o)+c):(u=Math.max(0,-(r*a+l)),f=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+f*(f+2*o)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+l)),d=-u*u+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(yl).addScaledVector(Pr,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);const n=Ki.dot(this.direction),i=Ki.dot(Ki)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),l=n-r,o=n+r;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,l,o;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(l=(t.min.z-f.z)*u,o=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,o=(t.min.z-f.z)*u),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,n,i,a){const r=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,p=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=n.x-r.x,M=n.y-r.y,_=n.z-r.z,y=Math.abs(o),A=Math.abs(c),T=Math.abs(h);let v,S,D,L,w,R,I,P,k,F,B,X;if(y>=A&&y>=T?(D=o,R=u,k=p,X=g,o>=0?(v=c,S=h,L=f,w=d,I=x,P=m,F=M,B=_):(v=h,S=c,L=d,w=f,I=m,P=x,F=_,B=M)):A>=T?(D=c,R=f,k=x,X=M,c>=0?(v=h,S=o,L=d,w=u,I=m,P=p,F=_,B=g):(v=o,S=h,L=u,w=d,I=p,P=m,F=g,B=_)):(D=h,R=d,k=m,X=_,h>=0?(v=o,S=c,L=u,w=f,I=p,P=x,F=g,B=M):(v=c,S=o,L=f,w=u,I=x,P=p,F=M,B=g)),D===0)return null;const G=v/D,K=S/D,tt=1/D,bt=L-G*R,Ct=w-K*R,Q=I-G*k,ft=P-K*k,Et=F-G*X,Ut=B-K*X,lt=Et*ft-Ut*Q,Gt=bt*Ut-Ct*Et,De=Q*Ct-ft*bt;if(i){if(lt<0||Gt<0||De<0)return null}else if((lt<0||Gt<0||De<0)&&(lt>0||Gt>0||De>0))return null;const zt=lt+Gt+De;if(zt===0)return null;const pe=tt*(lt*R+Gt*k+De*X);return(zt>0?pe<0:pe>0)?null:this.at(pe/zt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te extends Oa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const lu=new Pe,Us=new Z0,Ir=new gr,cu=new z,Dr=new z,kr=new z,Nr=new z,bl=new z,Ur=new z,hu=new z,Fr=new z;class Re extends ke{constructor(t=new Be,e=new te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const l=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const l=this.morphTargetInfluences;if(a&&l){Ur.set(0,0,0);for(let o=0,c=a.length;o<c;o++){const h=l[o],u=a[o];h!==0&&(bl.fromBufferAttribute(u,t),r?Ur.addScaledVector(bl,h):Ur.addScaledVector(bl.sub(e),h))}e.add(Ur)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(a),Us.copy(t.ray).recast(t.near),!(Ir.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Ir,cu)===null||Us.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(a).invert(),Us.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(l!==null)if(Array.isArray(r))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=r[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,A=_;y<A;y+=3){const T=l.getX(y),v=l.getX(y+1),S=l.getX(y+2);i=Or(this,g,t,n,c,h,u,T,v,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const M=l.getX(m),_=l.getX(m+1),y=l.getX(m+2);i=Or(this,r,t,n,c,h,u,M,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=r[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,A=_;y<A;y+=3){const T=y,v=y+1,S=y+2;i=Or(this,g,t,n,c,h,u,T,v,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const M=m,_=m+1,y=m+2;i=Or(this,r,t,n,c,h,u,M,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function K0(s,t,e,n,i,a,r,l){let o;if(t.side===An?o=n.intersectTriangle(r,a,i,!0,l):o=n.intersectTriangle(i,a,r,t.side===Ss,l),o===null)return null;Fr.copy(l),Fr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Fr);return c<e.near||c>e.far?null:{distance:c,point:Fr.clone(),object:s}}function Or(s,t,e,n,i,a,r,l,o,c){s.getVertexPosition(l,Dr),s.getVertexPosition(o,kr),s.getVertexPosition(c,Nr);const h=K0(s,t,e,n,Dr,kr,Nr,hu);if(h){const u=new z;_i.getBarycoord(hu,Dr,kr,Nr,u),i&&(h.uv=_i.getInterpolatedAttribute(i,l,o,c,u,new Ot)),a&&(h.uv1=_i.getInterpolatedAttribute(a,l,o,c,u,new Ot)),r&&(h.normal=_i.getInterpolatedAttribute(r,l,o,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:l,b:o,c,normal:new z,materialIndex:0};_i.getNormal(Dr,kr,Nr,f.normal),h.face=f,h.barycoord=u}return h}class td extends Cn{constructor(t=null,e=1,n=1,i,a,r,l,o,c=gn,h=gn,u,f){super(null,r,l,o,c,h,i,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dc extends Rn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const pa=new Pe,uu=new Pe,zr=[],fu=new ea,J0=new Pe,Za=new Re,Ka=new gr;class hi extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,J0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ea),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pa),fu.copy(t.boundingBox).applyMatrix4(pa),this.boundingBox.union(fu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pa),Ka.copy(t.boundingSphere).applyMatrix4(pa),this.boundingSphere.union(Ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let l=0;l<n.length;l++)n[l]=i[r+l]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Za.geometry=this.geometry,Za.material=this.material,Za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),t.ray.intersectsSphere(Ka)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,pa),uu.multiplyMatrices(n,pa),Za.matrixWorld=uu,Za.raycast(t,zr);for(let r=0,l=zr.length;r<l;r++){const o=zr[r];o.instanceId=a,o.object=this,e.push(o)}zr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new td(new Float32Array(i*this.count),i,this.count,ah,yi));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const l=this.geometry.morphTargetsRelative?1:1-r,o=i*t;return a[o]=l,a.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fs=new gr,Q0=new Ot(.5,.5),Br=new z;class dr{constructor(t=new Ms,e=new Ms,n=new Ms,i=new Ms,a=new Ms,r=new Ms){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(i),l[4].copy(a),l[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){const i=this.planes,a=t.elements,r=a[0],l=a[1],o=a[2],c=a[3],h=a[4],u=a[5],f=a[6],d=a[7],p=a[8],x=a[9],m=a[10],g=a[11],M=a[12],_=a[13],y=a[14],A=a[15];if(i[0].setComponents(c-r,d-h,g-p,A-M).normalize(),i[1].setComponents(c+r,d+h,g+p,A+M).normalize(),i[2].setComponents(c+l,d+u,g+x,A+_).normalize(),i[3].setComponents(c-l,d-u,g-x,A-_).normalize(),n)i[4].setComponents(o,f,m,y).normalize(),i[5].setComponents(c-o,d-f,g-m,A-y).normalize();else if(i[4].setComponents(c-o,d-f,g-m,A-y).normalize(),e===bi)i[5].setComponents(c+o,d+f,g+m,A+y).normalize();else if(e===ur)i[5].setComponents(o,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);const e=Q0.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Br.x=i.normal.x>0?t.max.x:t.min.x,Br.y=i.normal.y>0?t.max.y:t.min.y,Br.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const du=new Pe;class ph{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const a=e[i];du.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[i]===void 0&&(n[i]=new dr),n[i].setFromProjectionMatrix(du,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new dr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new ph().copy(this)}}class ed extends Cn{constructor(t=[],e=Pa,n,i,a,r,l,o,c,h){super(t,e,n,i,a,r,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ho extends Cn{constructor(t,e,n,i,a,r,l,o,c){super(t,e,n,i,a,r,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ia extends Cn{constructor(t,e,n=Wi,i,a,r,l=gn,o=gn,c,h=ws,u=1){if(h!==ws&&h!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,a,r,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new uh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class nd extends Ia{constructor(t,e=Wi,n=Pa,i,a,r=gn,l=gn,o,c=ws){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,a,r,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class id extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class As extends Be{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const l=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const o=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,a,4),p("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(o),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function p(x,m,g,M,_,y,A,T,v,S,D){const L=y/v,w=A/S,R=y/2,I=A/2,P=T/2,k=v+1,F=S+1;let B=0,X=0;const G=new z;for(let K=0;K<F;K++){const tt=K*w-I;for(let bt=0;bt<k;bt++){const Ct=bt*L-R;G[x]=Ct*M,G[m]=tt*_,G[g]=P,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(bt/v),u.push(1-K/S),B+=1}}for(let K=0;K<S;K++)for(let tt=0;tt<v;tt++){const bt=f+tt+k*K,Ct=f+tt+k*(K+1),Q=f+(tt+1)+k*(K+1),ft=f+(tt+1)+k*K;o.push(bt,Ct,ft),o.push(Ct,Q,ft),X+=6}l.addGroup(d,X,D),d+=X,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Qs extends Be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],r=[],l=[],o=[],c=new z,h=new Ot;r.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,o.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ve extends Be{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:l,thetaLength:o};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],f=[],d=[];let p=0;const x=[],m=n/2;let g=0;M(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function M(){const y=new z,A=new z;let T=0;const v=(e-t)/n;for(let S=0;S<=a;S++){const D=[],L=S/a,w=L*(e-t)+t;for(let R=0;R<=i;R++){const I=R/i,P=I*o+l,k=Math.sin(P),F=Math.cos(P);A.x=w*k,A.y=-L*n+m,A.z=w*F,u.push(A.x,A.y,A.z),y.set(k,v,F).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-L),D.push(p++)}x.push(D)}for(let S=0;S<i;S++)for(let D=0;D<a;D++){const L=x[D][S],w=x[D+1][S],R=x[D+1][S+1],I=x[D][S+1];(t>0||D!==0)&&(h.push(L,w,I),T+=3),(e>0||D!==a-1)&&(h.push(w,R,I),T+=3)}c.addGroup(g,T,0),g+=T}function _(y){const A=p,T=new Ot,v=new z;let S=0;const D=y===!0?t:e,L=y===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,m*L,0),f.push(0,L,0),d.push(.5,.5),p++;const w=p;for(let R=0;R<=i;R++){const P=R/i*o+l,k=Math.cos(P),F=Math.sin(P);v.x=D*F,v.y=m*L,v.z=D*k,u.push(v.x,v.y,v.z),f.push(0,L,0),T.x=k*.5+.5,T.y=F*.5*L+.5,d.push(T.x,T.y),p++}for(let R=0;R<i;R++){const I=A+R,P=w+R;y===!0?h.push(P,P+1,I):h.push(P+1,P,I),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xn extends ve{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,l=Math.PI*2){super(0,t,e,n,i,a,r,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:l}}static fromJSON(t){return new xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class za extends Be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];l(i),c(n),h(),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(a.slice(),3)),this.setAttribute("uv",new Qt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(M){const _=new z,y=new z,A=new z;for(let T=0;T<e.length;T+=3)d(e[T+0],_),d(e[T+1],y),d(e[T+2],A),o(_,y,A,M)}function o(M,_,y,A){const T=A+1,v=[];for(let S=0;S<=T;S++){v[S]=[];const D=M.clone().lerp(y,S/T),L=_.clone().lerp(y,S/T),w=T-S;for(let R=0;R<=w;R++)R===0&&S===T?v[S][R]=D:v[S][R]=D.clone().lerp(L,R/w)}for(let S=0;S<T;S++)for(let D=0;D<2*(T-S)-1;D++){const L=Math.floor(D/2);D%2===0?(f(v[S][L+1]),f(v[S+1][L]),f(v[S][L])):(f(v[S][L+1]),f(v[S+1][L+1]),f(v[S+1][L]))}}function c(M){const _=new z;for(let y=0;y<a.length;y+=3)_.x=a[y+0],_.y=a[y+1],_.z=a[y+2],_.normalize().multiplyScalar(M),a[y+0]=_.x,a[y+1]=_.y,a[y+2]=_.z}function h(){const M=new z;for(let _=0;_<a.length;_+=3){M.x=a[_+0],M.y=a[_+1],M.z=a[_+2];const y=m(M)/2/Math.PI+.5,A=g(M)/Math.PI+.5;r.push(y,1-A)}p(),u()}function u(){for(let M=0;M<r.length;M+=6){const _=r[M+0],y=r[M+2],A=r[M+4],T=Math.max(_,y,A),v=Math.min(_,y,A);T>.9&&v<.1&&(_<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),A<.2&&(r[M+4]+=1))}}function f(M){a.push(M.x,M.y,M.z)}function d(M,_){const y=M*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){const M=new z,_=new z,y=new z,A=new z,T=new Ot,v=new Ot,S=new Ot;for(let D=0,L=0;D<a.length;D+=9,L+=6){M.set(a[D+0],a[D+1],a[D+2]),_.set(a[D+3],a[D+4],a[D+5]),y.set(a[D+6],a[D+7],a[D+8]),T.set(r[L+0],r[L+1]),v.set(r[L+2],r[L+3]),S.set(r[L+4],r[L+5]),A.copy(M).add(_).add(y).divideScalar(3);const w=m(A);x(T,L+0,M,w),x(v,L+2,_,w),x(S,L+4,y,w)}}function x(M,_,y,A){A<0&&M.x===1&&(r[_]=M.x-1),y.x===0&&y.z===0&&(r[_]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new za(t.vertices,t.indices,t.radius,t.detail)}}class Go extends za{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Go(t.radius,t.detail)}}class j0{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let l=0,o=a-1,c;for(;l<=o;)if(i=Math.floor(l+(o-l)/2),c=n[i]-r,c<0)l=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(a-1);const h=n[i],f=n[i+1]-h,d=(r-h)/f;return(i+d)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),l=this.getPoint(a),o=e||(r.isVector2?new Ot:new z);return o.copy(l).sub(r).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new z,i=[],a=[],r=[],l=new z,o=new Pe;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new z)}a[0]=new z,r[0]=new z;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],l),r[0].crossVectors(i[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),l.crossVectors(i[d-1],i[d]),l.length()>Number.EPSILON){l.normalize();const p=Math.acos(se(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(l,p))}r[d].crossVectors(i[d],a[d])}if(e===!0){let d=Math.acos(se(a[0].dot(a[t]),-1,1));d/=t,i[0].dot(l.crossVectors(a[0],a[t]))>0&&(d=-d);for(let p=1;p<=t;p++)a[p].applyMatrix4(o.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}function mh(){let s=0,t=0,e=0,n=0;function i(a,r,l,o){s=a,t=l,e=-3*a+3*r-2*l-o,n=2*a-2*r+l+o}return{initCatmullRom:function(a,r,l,o,c){i(r,l,c*(l-a),c*(o-r))},initNonuniformCatmullRom:function(a,r,l,o,c,h,u){let f=(r-a)/c-(l-a)/(c+h)+(l-r)/h,d=(l-r)/h-(o-r)/(h+u)+(o-l)/u;f*=h,d*=h,i(r,l,f,d)},calc:function(a){const r=a*a,l=r*a;return s+t*a+e*r+n*l}}}const pu=new z,mu=new z,Sl=new mh,wl=new mh,El=new mh;class tm extends j0{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let l=Math.floor(r),o=r-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:o===0&&l===a-1&&(l=a-2,o=1);let c,h;this.closed||l>0?c=i[(l-1)%a]:(mu.subVectors(i[0],i[1]).add(i[0]),c=mu);const u=i[l%a],f=i[(l+1)%a];if(this.closed||l+2<a?h=i[(l+2)%a]:(pu.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=pu),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Sl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),wl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),El.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),wl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),El.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Sl.calc(o),wl.calc(o),El.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Fn extends za{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fn(t.radius,t.detail)}}class cs extends za{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cs(t.radius,t.detail)}}class Cs extends Be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,u=t/l,f=e/o,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const M=g*f-r;for(let _=0;_<c;_++){const y=_*u-a;p.push(y,-M,0),x.push(0,0,1),m.push(_/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let M=0;M<l;M++){const _=M+c*g,y=M+c*(g+1),A=M+1+c*(g+1),T=M+1+c*g;d.push(_,y,T),d.push(y,A,T)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.width,t.height,t.widthSegments,t.heightSegments)}}class li extends Be{constructor(t=.5,e=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const l=[],o=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new z,p=new Ot;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const g=a+m/n*r;d.x=u*Math.cos(g),d.y=u*Math.sin(g),o.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let g=0;g<n;g++){const M=g+m,_=M,y=M+n+1,A=M+n+2,T=M+1;l.push(_,y,T),l.push(y,A,T)}}this.setIndex(l),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ba extends Be{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(r+l,Math.PI);let c=0;const h=[],u=new z,f=new z,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const M=[],_=g/n,y=r+_*l,A=t*Math.cos(y),T=Math.sqrt(t*t-A*A);let v=0;g===0&&r===0?v=.5/e:g===n&&o===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const D=S/e,L=i+D*a;u.x=-T*Math.cos(L),u.y=A,u.z=T*Math.sin(L),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(D+v,1-_),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){const _=h[g][M+1],y=h[g][M],A=h[g+1][M],T=h[g+1][M+1];(g!==0||r>0)&&d.push(_,y,T),(g!==n-1||o<Math.PI)&&d.push(y,A,T)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ba(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gh extends za{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gh(t.radius,t.detail)}}class ci extends Be{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2,r=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:l},n=Math.floor(n),i=Math.floor(i);const o=[],c=[],h=[],u=[],f=new z,d=new z,p=new z;for(let x=0;x<=n;x++){const m=r+x/n*l;for(let g=0;g<=i;g++){const M=g/i*a;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){const g=(i+1)*x+m-1,M=(i+1)*(x-1)+m-1,_=(i+1)*(x-1)+m,y=(i+1)*x+m;o.push(g,M,y),o.push(M,_,y)}this.setIndex(o),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Da(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(gu(i))i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(gu(i[0])){const a=[];for(let r=0,l=i.length;r<l;r++)a[r]=i[r].clone();t[e][n]=a}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Dn(s){const t={};for(let e=0;e<s.length;e++){const n=Da(s[e]);for(const i in n)t[i]=n[i]}return t}function gu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function em(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function sd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const pr={clone:Da,merge:Dn};var nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends Oa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Da(t.uniforms),this.uniformsGroups=em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(i.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class ad extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sm extends Oa{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kn extends Oa{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=Yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class am extends Oa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rm extends Oa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class rd extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class od extends rd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Tl=new Pe,xu=new z,Mu=new z;class om{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),Mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tl,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=i?i.z/a.x:1,l=i?i.w/a.y:1,o=i?i.x/a.x:0,c=i?i.y/a.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*r,0,0,.5*r+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hr=new z,Gr=new os,Ri=new z;class ld extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hr,Gr,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Gr,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Hr,Gr,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Gr,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gs=new z,vu=new Ot,_u=new Ot;class oi extends ld{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,vu,_u),e.subVectors(_u,vu)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(nr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const o=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/o,e-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}const l=this.filmOffset;l!==0&&(a+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class xh extends ld{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,l=i+e,o=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class lm extends om{constructor(){super(new xh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cd extends rd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new lm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ma=-90,ga=1;class kc extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new oi(ma,ga,t,e);i.layers=this.layers,this.add(i);const a=new oi(ma,ga,t,e);a.layers=this.layers,this.add(a);const r=new oi(ma,ga,t,e);r.layers=this.layers,this.add(r);const l=new oi(ma,ga,t,e);l.layers=this.layers,this.add(l);const o=new oi(ma,ga,t,e);o.layers=this.layers,this.add(o);const c=new oi(ma,ga,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,l,o]=e;for(const c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,l,o,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class cm extends oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class hm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=um.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function um(){this._document.hidden===!1&&this.reset()}function yu(s,t,e,n){const i=fm(n);switch(e){case Bf:return s*t;case ah:return s*t/i.components*i.byteLength;case rh:return s*t/i.components*i.byteLength;case Js:return s*t*2/i.components*i.byteLength;case oh:return s*t*2/i.components*i.byteLength;case Hf:return s*t*3/i.components*i.byteLength;case Hi:return s*t*4/i.components*i.byteLength;case lh:return s*t*4/i.components*i.byteLength;case go:case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:case vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sc:case rc:return Math.max(s,16)*Math.max(t,8)/4;case ic:case ac:return Math.max(s,8)*Math.max(t,8)/2;case oc:case lc:case hc:case uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cc:case Ao:case fc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Cc:case Rc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Pc:case Lc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Co:case Ic:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fm(s){switch(s){case Jn:case Uf:return{byteLength:1,components:1};case hr:case Ff:case On:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case Wi:case nh:case yi:return{byteLength:4,components:1};case Of:case zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qc}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hd(){let s=null,t=!1,e=null,n=null;function i(a,r){n=s.requestAnimationFrame(i),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function dm(s){const t=new WeakMap;function e(l,o){const c=l.array,h=l.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(o,f),s.bufferData(o,c,h),l.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,o,c){const h=o.array,u=o.updateRanges;if(s.bindBuffer(c,l),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const o=t.get(l);o&&(s.deleteBuffer(o.buffer),t.delete(l))}function r(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=t.get(l);if(c===void 0)t.set(l,e(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:i,remove:a,update:r}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ag=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const d1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p1=`uniform sampler2D t2D;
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform float backgroundBlurriness;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`#include <common>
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
}`,_1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,b1=`#define DISTANCE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`uniform float scale;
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,C1=`uniform vec3 diffuse;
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
}`,R1=`#define LAMBERT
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
}`,P1=`#define LAMBERT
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
}`,L1=`#define MATCAP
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
}`,I1=`#define MATCAP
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
}`,D1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
}`,N1=`#define PHONG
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
}`,U1=`#define PHONG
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
}`,F1=`#define STANDARD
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
}`,O1=`#define STANDARD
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
}`,z1=`#define TOON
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
}`,B1=`#define TOON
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
}`,H1=`uniform float size;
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
}`,G1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,W1=`uniform vec3 color;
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
}`,X1=`uniform float rotation;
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
}`,$1=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:xm,alphatest_fragment:Mm,alphatest_pars_fragment:vm,aomap_fragment:_m,aomap_pars_fragment:ym,batching_pars_vertex:bm,batching_vertex:Sm,begin_vertex:wm,beginnormal_vertex:Em,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Im,color_fragment:Dm,color_pars_fragment:km,color_pars_vertex:Nm,color_vertex:Um,common:Fm,defaultnormal_vertex:Om,displacementmap_pars_vertex:zm,displacementmap_vertex:Bm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Gm,colorspace_fragment:Vm,colorspace_pars_fragment:Wm,envmap_fragment:Xm,envmap_common_pars_fragment:$m,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:ag,envmap_vertex:Zm,fog_vertex:Km,fog_pars_vertex:Jm,fog_fragment:Qm,fog_pars_fragment:jm,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:vg,map_fragment:_g,map_pars_fragment:yg,map_particle_fragment:bg,map_particle_pars_fragment:Sg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Tg,morphcolor_vertex:Ag,morphnormal_vertex:Cg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Pg,normal_fragment_begin:Lg,normal_fragment_maps:Ig,normal_pars_fragment:Dg,normal_pars_vertex:kg,normal_vertex:Ng,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Bg,opaque_fragment:Hg,packing:Gg,premultiplied_alpha_fragment:Vg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:$g,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Kg,shadowmap_vertex:Jg,shadowmask_pars_fragment:Qg,skinbase_vertex:jg,skinning_pars_vertex:t1,skinning_vertex:e1,skinnormal_vertex:n1,specularmap_fragment:i1,specularmap_pars_fragment:s1,tonemapping_fragment:a1,tonemapping_pars_fragment:r1,transmission_fragment:o1,transmission_pars_fragment:l1,uv_pars_fragment:c1,uv_pars_vertex:h1,uv_vertex:u1,worldpos_vertex:f1,background_vert:d1,background_frag:p1,backgroundCube_vert:m1,backgroundCube_frag:g1,cube_vert:x1,cube_frag:M1,depth_vert:v1,depth_frag:_1,distance_vert:y1,distance_frag:b1,equirect_vert:S1,equirect_frag:w1,linedashed_vert:E1,linedashed_frag:T1,meshbasic_vert:A1,meshbasic_frag:C1,meshlambert_vert:R1,meshlambert_frag:P1,meshmatcap_vert:L1,meshmatcap_frag:I1,meshnormal_vert:D1,meshnormal_frag:k1,meshphong_vert:N1,meshphong_frag:U1,meshphysical_vert:F1,meshphysical_frag:O1,meshtoon_vert:z1,meshtoon_frag:B1,points_vert:H1,points_frag:G1,shadow_vert:V1,shadow_frag:W1,sprite_vert:X1,sprite_frag:$1},wt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},zi={basic:{uniforms:Dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Dn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Dn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ut(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Dn([wt.points,wt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Dn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Dn([wt.common,wt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Dn([wt.sprite,wt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Dn([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Dn([wt.lights,wt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};zi.physical={uniforms:Dn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Vr={r:0,b:0,g:0},q1=new Pe,ud=new qt;ud.set(-1,0,0,0,1,0,0,0,1);function Y1(s,t,e,n,i,a){const r=new ut(0);let l=i===!0?0:1,o,c,h=null,u=0,f=null;function d(M){let _=M.isScene===!0?M.background:null;if(_&&_.isTexture){const y=M.backgroundBlurriness>0;_=t.get(_,y)}return _}function p(M){let _=!1;const y=d(M);y===null?m(r,l):y&&y.isColor&&(m(y,1),_=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(M,_){const y=d(_);y&&y.isCubeTexture?(c===void 0&&(c=new Re(new As(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Da(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=ce.getTransfer(y.colorSpace)!==ye,(h!==y||u!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new Re(new Cs(2,2),new Tn({name:"BackgroundMaterial",uniforms:Da(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,o.material.toneMapped=ce.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==s.toneMapping)&&(o.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null))}function m(M,_){M.getRGB(Vr,sd(s)),e.buffers.color.setClear(Vr.r,Vr.g,Vr.b,_,a)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,_=1){r.set(M),l=_,m(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(r,l)},render:p,addToRenderList:x,dispose:g}}function Z1(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,r=!1;function l(w,R,I,P,k){let F=!1;const B=u(w,P,I,R);a!==B&&(a=B,c(a.object)),F=d(w,P,I,k),F&&p(w,P,I,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,y(w,R,I,P),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function o(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,R,I,P){const k=P.wireframe===!0;let F=n[R.id];F===void 0&&(F={},n[R.id]=F);const B=w.isInstancedMesh===!0?w.id:0;let X=F[B];X===void 0&&(X={},F[B]=X);let G=X[I.id];G===void 0&&(G={},X[I.id]=G);let K=G[k];return K===void 0&&(K=f(o()),G[k]=K),K}function f(w){const R=[],I=[],P=[];for(let k=0;k<e;k++)R[k]=0,I[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:P,object:w,attributes:{},index:null}}function d(w,R,I,P){const k=a.attributes,F=R.attributes;let B=0;const X=I.getAttributes();for(const G in X)if(X[G].location>=0){const tt=k[G];let bt=F[G];if(bt===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(bt=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(bt=w.instanceColor)),tt===void 0||tt.attribute!==bt||bt&&tt.data!==bt.data)return!0;B++}return a.attributesNum!==B||a.index!==P}function p(w,R,I,P){const k={},F=R.attributes;let B=0;const X=I.getAttributes();for(const G in X)if(X[G].location>=0){let tt=F[G];tt===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor));const bt={};bt.attribute=tt,tt&&tt.data&&(bt.data=tt.data),k[G]=bt,B++}a.attributes=k,a.attributesNum=B,a.index=P}function x(){const w=a.newAttributes;for(let R=0,I=w.length;R<I;R++)w[R]=0}function m(w){g(w,0)}function g(w,R){const I=a.newAttributes,P=a.enabledAttributes,k=a.attributeDivisors;I[w]=1,P[w]===0&&(s.enableVertexAttribArray(w),P[w]=1),k[w]!==R&&(s.vertexAttribDivisor(w,R),k[w]=R)}function M(){const w=a.newAttributes,R=a.enabledAttributes;for(let I=0,P=R.length;I<P;I++)R[I]!==w[I]&&(s.disableVertexAttribArray(I),R[I]=0)}function _(w,R,I,P,k,F,B){B===!0?s.vertexAttribIPointer(w,R,I,k,F):s.vertexAttribPointer(w,R,I,P,k,F)}function y(w,R,I,P){x();const k=P.attributes,F=I.getAttributes(),B=R.defaultAttributeValues;for(const X in F){const G=F[X];if(G.location>=0){let K=k[X];if(K===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),K!==void 0){const tt=K.normalized,bt=K.itemSize,Ct=t.get(K);if(Ct===void 0)continue;const Q=Ct.buffer,ft=Ct.type,Et=Ct.bytesPerElement,Ut=ft===s.INT||ft===s.UNSIGNED_INT||K.gpuType===nh;if(K.isInterleavedBufferAttribute){const lt=K.data,Gt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,De=K.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)g(G.location+zt,lt.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let zt=0;zt<G.locationSize;zt++)_(G.location+zt,bt/G.locationSize,ft,tt,Gt*Et,(De+bt/G.locationSize*zt)*Et,Ut)}else{if(K.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt,K.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let lt=0;lt<G.locationSize;lt++)m(G.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let lt=0;lt<G.locationSize;lt++)_(G.location+lt,bt/G.locationSize,ft,tt,bt*Et,bt/G.locationSize*lt*Et,Ut)}}else if(B!==void 0){const tt=B[X];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(G.location,tt);break;case 3:s.vertexAttrib3fv(G.location,tt);break;case 4:s.vertexAttrib4fv(G.location,tt);break;default:s.vertexAttrib1fv(G.location,tt)}}}}M()}function A(){D();for(const w in n){const R=n[w];for(const I in R){const P=R[I];for(const k in P){const F=P[k];for(const B in F)h(F[B].object),delete F[B];delete P[k]}}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const R=n[w.id];for(const I in R){const P=R[I];for(const k in P){const F=P[k];for(const B in F)h(F[B].object),delete F[B];delete P[k]}}delete n[w.id]}function v(w){for(const R in n){const I=n[R];for(const P in I){const k=I[P];if(k[w.id]===void 0)continue;const F=k[w.id];for(const B in F)h(F[B].object),delete F[B];delete k[w.id]}}}function S(w){for(const R in n){const I=n[R],P=w.isInstancedMesh===!0?w.id:0,k=I[P];if(k!==void 0){for(const F in k){const B=k[F];for(const X in B)h(B[X].object),delete B[X];delete k[F]}delete I[P],Object.keys(I).length===0&&delete n[R]}}}function D(){L(),r=!0,a!==i&&(a=i,c(a.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:D,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function K1(s,t,e){let n;function i(o){n=o}function a(o,c){s.drawArrays(n,o,c),e.update(c,n,1)}function r(o,c,h){h!==0&&(s.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=l}function J1(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(v){return!(v!==Hi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){const S=v===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Jn&&v!==yi&&!S&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=o(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,maxSamples:A,samples:T}}function Q1(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new Ms,l=new qt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||a&&!m)a?h(null):c();else{const M=a?0:n,_=M*4;let y=g.clippingState||null;o.value=y,y=h(p,f,_,d);for(let A=0;A!==_;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=o.value,p!==!0||m===null){const g=d+x*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=d;_!==x;++_,y+=4)r.copy(u[_]).applyMatrix4(M,l),r.normal.toArray(m,y),m[y+3]=r.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class Mh extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ed(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new As(5,5,5),a=new Tn({name:"CubemapFromEquirect",uniforms:Da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Ks});a.uniforms.tEquirect.value=e;const r=new Re(i,a),l=e.minFilter;return e.minFilter===is&&(e.minFilter=Un),new kc(1,10,this).update(t,r),e.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const bu=256,j1=3,tx=20,fd=256,dd=16,ex=3,nx=new z,ix=new ut;class Do{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kc(1,10,null),this._boxMesh=new Re(new As(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,a={}){const{size:r=256,position:l=nx}=a,o=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=o.autoClear,f=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(ix));const m=new kc(n,i,h);return m.position.copy(l),m.update(o,t),o.autoClear=u,o.autoClearColor=f,o.autoClearDepth=d,o.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bu,$f(t))}_fromTexture(t,e){t.mapping===Pa||t.mapping===cr?this._setSize(t.image.length===0?bu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Su(t,!1,!1),n=Math.log2(t)-j1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Su(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,a=this._cubeCamera;i.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Pa||t.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sx(),this._integrationMaterial=ax());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/dd);for(let r=0;r<=n;r++){const l=Do.lodToRoughness(r,n);if(r>n-ex)a.roughness.value=l,this._renderCube(t,r,this._integrationMaterial);else{const o=l>0?Math.log2(e)+.5*Math.log2(6/(fd*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rx());const n=this._blurMaterial,i=n.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(a,0,n)}}function Su(s,t,e){return new Mh(s,{minFilter:is,generateMipmaps:t,type:On,colorSpace:Po,depthBuffer:e})}function xr(s,t,e){return new Tn({name:s,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:An,blending:Ks,depthTest:!1,depthWrite:!1})}function sx(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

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
	`)}function ax(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function rx(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tx}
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
	`)}function wu(){return xr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eu(){return xr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ox(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?r(f):a(f)}function a(f){if(f&&f.isTexture){const d=f.mapping;if(d===jo||d===tl)if(t.has(f)){const p=t.get(f).texture;return l(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Mh(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),l(x.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===jo||d===tl,x=d===Pa||d===cr;if(p||x){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Do(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const M=f.image;return p&&M&&M.height>0||x&&M&&o(M)?(n===null&&(n=new Do(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,d){return d===jo?f.mapping=Pa:d===tl&&(f.mapping=cr),f}function o(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function lx(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&_o("WebGLRenderer: "+n+" extension not supported."),i}}}function cx(s,t,e,n){const i={},a=new WeakMap,r=new FinalizationRegistry(p=>delete i[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete i[p.id],r.unregister(p);const x=a.get(p);x&&(t.remove(x),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",l),i[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const M=x!==null?x.array.length:m.array.length/3-1,_=m.count>=65535?jf:Qf,y=new _(Math.ceil(M/3)*6,1),A=y.array;if(x!==null){const v=x.array;g=x.version;for(let S=0,D=0;S<M;S+=3){const L=v[S+0],w=v[S+1],R=v[S+2];A[D++]=L,A[D++]=w,A[D++]=w,A[D++]=R,A[D++]=R,A[D++]=L}}else{g=m.version;for(let v=0,S=0;v<M;v+=3){const D=v+0,L=v+1,w=v+2;A[S++]=D,A[S++]=L,A[S++]=L,A[S++]=w,A[S++]=w,A[S++]=D}}y.version=g;const T=a.get(p);T&&t.remove(T),a.set(p,y)}function f(p){const x=a.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return a.get(p)}function d(){for(const p in i){const x=i[p].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function hx(s,t,e){let n;function i(u){n=u}let a,r;function l(u){a=u.type,r=u.bytesPerElement}function o(u,f){s.drawElements(n,f,a,u*r),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,a,u*r,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function ux(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,l){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=l*(a/3);break;case s.LINES:e.lines+=l*(a/2);break;case s.LINE_STRIP:e.lines+=l*(a-1);break;case s.LINE_LOOP:e.lines+=l*a;break;case s.POINTS:e.points+=l*a;break;default:Me("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function fx(s,t,e){const n=new WeakMap,i=new ze;function a(r,l,o){const c=r.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(l);if(f===void 0||f.count!==u){let D=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();const d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let _=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=l.attributes.position.count*_,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*A*4*u),v=new fh(T,y,A,u);v.type=yi,v.needsUpdate=!0;const S=_*4;for(let L=0;L<u;L++){const w=m[L],R=g[L],I=M[L],P=y*A*4*L;for(let k=0;k<w.count;k++){const F=k*S;d===!0&&(i.fromBufferAttribute(w,k),T[P+F+0]=i.x,T[P+F+1]=i.y,T[P+F+2]=i.z,T[P+F+3]=0),p===!0&&(i.fromBufferAttribute(R,k),T[P+F+4]=i.x,T[P+F+5]=i.y,T[P+F+6]=i.z,T[P+F+7]=0),x===!0&&(i.fromBufferAttribute(I,k),T[P+F+8]=i.x,T[P+F+9]=i.y,T[P+F+10]=i.z,T[P+F+11]=I.itemSize===4?i.w:1)}}f={count:u,texture:v,size:new Ot(y,A)},n.set(l,f),l.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const p=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function dx(s,t,e,n,i){let a=new WeakMap;function r(c){const h=i.render.frame,u=c.geometry,f=t.get(c,u);if(a.get(f)!==h&&(t.update(f),a.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return f}function l(){a=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:l}}const px={[Zc]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function mx(s,t,e,n,i,a){const r=new zn(t,e,{type:s,depthBuffer:i,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,o=null,c=null;const h=new Be;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));const u=new ad({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Re(h,u),d=new xh(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,M=null,_=[],y=!1;this.setSize=function(A,T){r.setSize(A,T),l!==null&&l.setSize(A,T),o!==null&&o.setSize(A,T);for(let v=0;v<_.length;v++){const S=_[v];S.setSize&&S.setSize(A,T)}},this.setEffects=function(A){_=A,y=_.length>0&&_[0].isRenderPass===!0;const T=r.width,v=r.height;_.length>0&&l===null&&(l=new zn(T,v,{type:On,depthBuffer:!1,stencilBuffer:!1}),o=new zn(T,v,{type:On,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&_.some(D=>D.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ia(T,v),a===!0&&(c.format=_s,c.type=La)),r.dispose(),r.depthTexture=S?c:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let D=0;D<_.length;D++){const L=_[D];L.setSize&&L.setSize(T,v),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(A,T){if(m||A.toneMapping===ss&&_.length===0)return!1;if(M=T,T!==null){const v=T.width,S=T.height;(r.width!==v||r.height!==S)&&this.setSize(v,S)}return y===!1&&A.setRenderTarget(r),g=A.toneMapping,A.toneMapping=ss,!0},this.hasRenderPass=function(){return y},this.end=function(A,T){A.toneMapping=g,m=!0;let v=r,S=l;for(let D=0;D<_.length;D++){const L=_[D];L.enabled!==!1&&(L.render(A,S,v,T),L.needsSwap!==!1&&(v=S,S=S===l?o:l))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,u.defines={},ce.getTransfer(p)===ye&&(u.defines.SRGB_TRANSFER="");const D=px[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(M),A.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h.dispose(),u.dispose()}}const pd=new Cn,md=new Ia(1,1),gd=new nd(1),xd=new fh,Md=new N0,vd=new ed,Tu=[],Au=[],Cu=new Float32Array(16),Ru=new Float32Array(9),Pu=new Float32Array(4);function Ha(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Tu[i];if(a===void 0&&(a=new Float32Array(i),Tu[i]=a),t!==0){n.toArray(a,0);for(let r=1,l=0;r!==t;++r)l+=e,s[r].toArray(a,l)}return a}function je(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function tn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Vo(s,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function gx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function xx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2fv(this.addr,t),tn(e,t)}}function Mx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;s.uniform3fv(this.addr,t),tn(e,t)}}function vx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4fv(this.addr,t),tn(e,t)}}function _x(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Pu.set(n),s.uniformMatrix2fv(this.addr,!1,Pu),tn(e,n)}}function yx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Ru.set(n),s.uniformMatrix3fv(this.addr,!1,Ru),tn(e,n)}}function bx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Cu.set(n),s.uniformMatrix4fv(this.addr,!1,Cu),tn(e,n)}}function Sx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2iv(this.addr,t),tn(e,t)}}function Ex(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3iv(this.addr,t),tn(e,t)}}function Tx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4iv(this.addr,t),tn(e,t)}}function Ax(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Cx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2uiv(this.addr,t),tn(e,t)}}function Rx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3uiv(this.addr,t),tn(e,t)}}function Px(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4uiv(this.addr,t),tn(e,t)}}function Wo(s){return s.version===0&&(s.compareFunction=Wf,s.needsUpdate=!0),s}function Lx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?a=Wo(md):a=pd,e.setTexture2D(t||a,i)}function Ix(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Md,i)}function Dx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Wo(gd):a=vd,e.setTextureCube(t||a,i)}function kx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xd,i)}function Nx(s){switch(s){case 5126:return gx;case 35664:return xx;case 35665:return Mx;case 35666:return vx;case 35674:return _x;case 35675:return yx;case 35676:return bx;case 5124:case 35670:return Sx;case 35667:case 35671:return wx;case 35668:case 35672:return Ex;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Cx;case 36295:return Rx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return kx}}function Ux(s,t){s.uniform1fv(this.addr,t)}function Fx(s,t){const e=Ha(t,this.size,2);s.uniform2fv(this.addr,e)}function Ox(s,t){const e=Ha(t,this.size,3);s.uniform3fv(this.addr,e)}function zx(s,t){const e=Ha(t,this.size,4);s.uniform4fv(this.addr,e)}function Bx(s,t){const e=Ha(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Hx(s,t){const e=Ha(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gx(s,t){const e=Ha(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Vx(s,t){s.uniform1iv(this.addr,t)}function Wx(s,t){s.uniform2iv(this.addr,t)}function Xx(s,t){s.uniform3iv(this.addr,t)}function $x(s,t){s.uniform4iv(this.addr,t)}function qx(s,t){s.uniform1uiv(this.addr,t)}function Yx(s,t){s.uniform2uiv(this.addr,t)}function Zx(s,t){s.uniform3uiv(this.addr,t)}function Kx(s,t){s.uniform4uiv(this.addr,t)}function Jx(s,t,e){const n=this.cache,i=t.length,a=Vo(e,i);je(n,a)||(s.uniform1iv(this.addr,a),tn(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Wo(md):r=pd;for(let l=0;l!==i;++l)e.setTexture2D(t[l]||r,a[l])}function Qx(s,t,e){const n=this.cache,i=t.length,a=Vo(e,i);je(n,a)||(s.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Md,a[r])}function jx(s,t,e){const n=this.cache,i=t.length,a=Vo(e,i);je(n,a)||(s.uniform1iv(this.addr,a),tn(n,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Wo(gd):r=vd;for(let l=0;l!==i;++l)e.setTextureCube(t[l]||r,a[l])}function tM(s,t,e){const n=this.cache,i=t.length,a=Vo(e,i);je(n,a)||(s.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||xd,a[r])}function eM(s){switch(s){case 5126:return Ux;case 35664:return Fx;case 35665:return Ox;case 35666:return zx;case 35674:return Bx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return $x;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return tM}}class nM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}}class iM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eM(e.type)}}class sM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const l=i[a];l.setValue(t,e[l.id],n)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function Lu(s,t){s.seq.push(t),s.map[t.id]=t}function aM(s,t,e){const n=s.name,i=n.length;for(Al.lastIndex=0;;){const a=Al.exec(n),r=Al.lastIndex;let l=a[1];const o=a[2]==="]",c=a[3];if(o&&(l=l|0),c===void 0||c==="["&&r+2===i){Lu(e,c===void 0?new nM(l,s,t):new iM(l,s,t));break}else{let u=e.map[l];u===void 0&&(u=new sM(l),Lu(e,u)),e=u}}}class yo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const l=t.getActiveUniform(e,r),o=t.getUniformLocation(e,l.name);aM(l,o,this)}const i=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const l=e[a],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Iu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const rM=37297;let oM=0;function lM(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const l=r+1;n.push(`${l===t?">":" "} ${l}: ${e[r]}`)}return n.join(`
`)}const Du=new qt;function cM(s){ce._getMatrix(Du,ce.workingColorSpace,s);const t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case Lo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ku(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const l=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+lM(s.getShaderSource(t),l)}else return a}function hM(s,t){const e=cM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const uM={[Zc]:"Linear",[Kc]:"Reinhard",[Jc]:"Cineon",[Qc]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[jc]:"Custom"};function fM(s,t){const e=uM[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wr=new z;function dM(){ce.getLuminanceCoefficients(Wr);const s=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function mM(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gM(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let l=1;a.type===s.FLOAT_MAT2&&(l=2),a.type===s.FLOAT_MAT3&&(l=3),a.type===s.FLOAT_MAT4&&(l=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:l}}return e}function tr(s){return s!==""}function Nu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(s){return s.replace(xM,MM)}function MM(s,t){const e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nc(e)}const vM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(s){return s.replace(vM,_M)}function _M(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Ou(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const yM={[er]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function bM(s){return yM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const SM={[cr]:"ENVMAP_MODE_REFRACTION"};function wM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":SM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const EM={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[Qp]:"ENVMAP_BLENDING_MIX",[jp]:"ENVMAP_BLENDING_ADD"};function TM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":EM[s.combine]||"ENVMAP_BLENDING_NONE"}function AM(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,l=e.fragmentShader;const o=bM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wM(e),u=TM(e),f=pM(e),d=mM(a),p=i.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(tr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(tr).join(`
`),m.length>0&&(m+=`
`)):(x=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),m=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ss?"#define TONE_MAPPING":"",e.toneMapping!==ss?$t.tonemapping_pars_fragment:"",e.toneMapping!==ss?fM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,hM("linearToOutputTexel",e.outputColorSpace),dM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),r=Nc(r),r=Nu(r,e),r=Uu(r,e),l=Nc(l),l=Nu(l,e),l=Uu(l,e),r=Fu(r),l=Fu(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+x+r,_=g+m+l,y=Iu(i,i.VERTEX_SHADER,M),A=Iu(i,i.FRAGMENT_SHADER,_);i.attachShader(p,y),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(L){if(s.debug.checkShaderErrors){const w=i.getProgramInfoLog(p)||"",R=i.getShaderInfoLog(y)||"",I=i.getShaderInfoLog(A)||"",P=w.trim(),k=R.trim(),F=I.trim();let B=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,A);else{const G=ku(i,y,"vertex"),K=ku(i,A,"fragment");Me("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+G+`
`+K)}else P!==""?Wt("WebGLProgram: Program Info Log:",P):(k===""||F==="")&&(X=!1);X&&(L.diagnostics={runnable:B,programLog:P,vertexShader:{log:k,prefix:x},fragmentShader:{log:F,prefix:m}})}i.deleteShader(y),i.deleteShader(A),v=new yo(i,p),S=gM(i,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,rM)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}let CM=0;class RM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new PM(t),e.set(t,n)),n}}class PM{constructor(t){this.id=CM++,this.code=t,this.usedTimes=0}}function LM(s){return s===Js||s===Ao||s===Co}function IM(s,t,e,n,i,a){const r=new Zf,l=new RM,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return o.add(v),v===0?"uv":`uv${v}`}function p(v,S,D,L,w,R){const I=L.fog,P=w.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||k,F),X=f[v.type];let G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Wt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));const K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,tt=K!==void 0?K.length:0;let bt=0;P.morphAttributes.position!==void 0&&(bt=1),P.morphAttributes.normal!==void 0&&(bt=2),P.morphAttributes.color!==void 0&&(bt=3);let Ct,Q,ft,Et;if(X){const St=zi[X];Ct=St.vertexShader,Q=St.fragmentShader}else{Ct=v.vertexShader,Q=v.fragmentShader;const St=l.getVertexShaderStage(v),we=l.getFragmentShaderStage(v);l.update(v,St,we),ft=St.id,Et=we.id}const Ut=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),Gt=w.isInstancedMesh===!0,De=w.isBatchedMesh===!0,zt=!!v.map,pe=!!v.matcap,me=!!B,ee=me&&B.isPMREMTexture===!0,hn=!!v.aoMap,Ze=!!v.lightMap,Bn=!!v.bumpMap&&v.wireframe===!1,Fe=!!v.normalMap,Ci=!!v.displacementMap,en=!!v.emissiveMap,jn=!!v.metalnessMap,ti=!!v.roughnessMap,ei=v.anisotropy>0,H=v.clearcoat>0,ni=v.diffuseRoughness>0,Ne=v.dispersion>0,Ue=v.retroreflectivity>0,yt=v.iridescence>0,Ke=v.sheen>0,Ht=v.transmission>0,Xt=ei&&!!v.anisotropyMap,N=H&&!!v.clearcoatMap,E=H&&!!v.clearcoatNormalMap,$=H&&!!v.clearcoatRoughnessMap,ot=ni&&!!v.diffuseRoughnessMap,st=yt&&!!v.iridescenceMap,dt=yt&&!!v.iridescenceThicknessMap,Mt=Ke&&!!v.sheenColorMap,et=Ke&&!!v.sheenRoughnessMap,nt=!!v.specularMap,mt=!!v.specularColorMap,U=!!v.specularIntensityMap,it=Ht&&!!v.transmissionMap,j=Ht&&!!v.thicknessMap,gt=!!v.gradientMap,ht=!!v.alphaMap,pt=v.alphaTest>0,kt=!!v.alphaHash,ne=!!v.extensions;let ct=ss;v.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ct=s.toneMapping);const Ft=ee?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,jt={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Ct,fragmentShader:Q,defines:v.defines,customVertexShaderID:ft,customFragmentShaderID:Et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:De,batchingColor:De&&w._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&w.instanceColor!==null,instancingMorph:Gt&&w.morphTexture!==null,outputColorSpace:Ut===null?s.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:pe,envMap:me,envMapMode:me&&B.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ft.length-1:null,envMapSize:ee?Ft[0].width:null,aoMap:hn,lightMap:Ze,bumpMap:Bn,normalMap:Fe,displacementMap:Ci,emissiveMap:en,normalMapObjectSpace:Fe&&v.normalMapType===n0,normalMapTangentSpace:Fe&&v.normalMapType===Ro,packedNormalMap:Fe&&v.normalMapType===Ro&&LM(v.normalMap.format),metalnessMap:jn,roughnessMap:ti,anisotropy:ei,anisotropyMap:Xt,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:ni,diffuseRoughnessMap:ot,dispersion:Ne,retroreflection:Ue,iridescence:yt,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:Ke,sheenColorMap:Mt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:mt,specularIntensityMap:U,transmission:Ht,transmissionMap:it,thicknessMap:j,gradientMap:gt,opaque:v.transparent===!1&&v.blending===Ta&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:pt,alphaHash:kt,combine:v.combine,mapUv:zt&&d(v.map.channel),aoMapUv:hn&&d(v.aoMap.channel),lightMapUv:Ze&&d(v.lightMap.channel),bumpMapUv:Bn&&d(v.bumpMap.channel),normalMapUv:Fe&&d(v.normalMap.channel),displacementMapUv:Ci&&d(v.displacementMap.channel),emissiveMapUv:en&&d(v.emissiveMap.channel),metalnessMapUv:jn&&d(v.metalnessMap.channel),roughnessMapUv:ti&&d(v.roughnessMap.channel),anisotropyMapUv:Xt&&d(v.anisotropyMap.channel),clearcoatMapUv:N&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(v.sheenRoughnessMap.channel),specularMapUv:nt&&d(v.specularMap.channel),specularColorMapUv:mt&&d(v.specularColorMap.channel),specularIntensityMapUv:U&&d(v.specularIntensityMap.channel),transmissionMapUv:it&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:ht&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Fe||ei),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!P.attributes.uv&&(zt||ht),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(St=>St.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&ce.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:en&&v.emissiveMap.isVideoTexture===!0&&ce.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Te,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ne&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&v.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return jt.vertexUv1s=o.has(1),jt.vertexUv2s=o.has(2),jt.vertexUv3s=o.has(3),o.clear(),jt}function x(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)S.push(D),S.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function M(v){const S=f[v.type];let D;if(S){const L=zi[S];D=pr.clone(L.uniforms)}else D=v.uniforms;return D}function _(v,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new AM(s,S,v,i),c.push(D),h.set(S,D)),D}function y(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){l.remove(v)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:_,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:T}}function DM(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let l=s.get(r);return l===void 0&&(l={},s.set(r,l)),l}function n(r){s.delete(r)}function i(r,l,o){s.get(r)[l]=o}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function kM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function zu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bu(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,x,m,g){let M=s[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:p,materialVariant:r(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=p,M.materialVariant=r(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=m,M.group=g),t++,M}function o(f,d,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);const _=l(f,d,p,x,m,g);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):e.push(_)}function c(f,d,p,x,m,g){const M=l(f,d,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||kM),n.length>1&&n.sort(d||zu),i.length>1&&i.sort(d||zu)}function u(){for(let f=t,d=s.length;f<d;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:c,finish:u,sort:h}}function NM(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Bu,s.set(n,[r])):i>=a.length?(r=new Bu,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function UM(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new ut};break;case"SpotLight":e={position:new z,direction:new z,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function FM(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let OM=0;function zM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function BM(s){const t=new UM,e=FM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const i=new z,a=new Pe,r=new Pe;function l(c){let h=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,M=0,_=0,y=0,A=0,T=0,v=0,S=0,D=0,L=0;c.sort(zM);for(let R=0,I=c.length;R<I;R++){const P=c[R],k=P.color,F=P.intensity,B=P.distance;let X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Js?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*F,u+=k.g*F,f+=k.b*F;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],F);L++}else if(P.isSunLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=X;const bt=K.getViewportCount();for(let Ct=0;Ct<bt;Ct++)n.sunShadowMatrix[x+Ct]=K.getMatrix(Ct),n.sunShadowCascade[x+Ct]=K._cascadeData[Ct];x+=bt,p++}n.sun[d]=G,d++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=P.shadow.matrix,A++}n.directional[m]=G,m++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(k).multiplyScalar(F),G.distance=B,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[M]=G;const K=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,K.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[M]=K.matrix,P.castShadow){const tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.spotShadow[M]=tt,n.spotShadowMap[M]=X,v++}M++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(k).multiplyScalar(F),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=G,_++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const K=P.shadow,tt=e.get(P);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=G,g++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(F),G.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[y]=G,y++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==g||w.spotLength!==M||w.rectAreaLength!==_||w.hemiLength!==y||w.numSunShadows!==p||w.numDirectionalShadows!==A||w.numPointShadows!==T||w.numSpotShadows!==v||w.numSpotMaps!==S||w.numLightProbes!==L)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=_,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=L,w.sunLength=d,w.directionalLength=m,w.pointLength=g,w.spotLength=M,w.rectAreaLength=_,w.hemiLength=y,w.numSunShadows=p,w.numDirectionalShadows=A,w.numPointShadows=T,w.numSpotShadows=v,w.numSpotMaps=S,w.numLightProbes=L,n.version=OM++)}function o(c,h){let u=0,f=0,d=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){const y=c[M];if(y.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),u++}else if(y.isDirectionalLight){const A=n.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),f++}else if(y.isSpotLight){const A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),r.identity(),a.copy(y.matrixWorld),a.premultiply(g),r.extractRotation(a),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),x++}else if(y.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:n}}function Hu(s){const t=new BM(s),e=[],n=[],i=[];function a(u){h.camera=u,e.length=0,n.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):e.push(u)}function l(u){n.push(u)}function o(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:l}}function HM(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let l;return r===void 0?(l=new Hu(s),t.set(i,[l])):a>=r.length?(l=new Hu(s),r.push(l)):l=r[a],l}function n(){t=new WeakMap}return{get:e,dispose:n}}const GM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VM=`uniform sampler2D shadow_pass;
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
}`,WM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],XM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Gu=new Pe,Ja=new z,Cl=new z;function $M(s,t,e){let n=new dr;const i=new Ot,a=new Ot,r=new ze,l=new am,o=new rm,c={},h=e.maxTextureSize,u={[Ss]:An,[An]:Ss,[Te]:Te},f=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:GM,fragmentShader:VM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Be;p.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Re(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let g=this.type;this.render=function(T,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Dp&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);const D=s.getRenderTarget(),L=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Ks),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const I=g!==this.type;I&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=T.length;P<k;P++){const F=T[P],B=F.shadow;if(B===void 0){Wt("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const X=B.getFrameExtents();i.multiply(X),a.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/X.x),i.x=a.x*X.x,B.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/X.y),i.y=a.y*X.y,B.mapSize.y=a.y));const G=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ja){if(F.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new zn(i.x,i.y,{format:Js,type:On,minFilter:Un,magFilter:Un,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new Ia(i.x,i.y,yi),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=ws,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=gn,B.map.depthTexture.magFilter=gn}else F.isPointLight?(B.map=new Mh(i.x),B.map.depthTexture=new nd(i.x,Wi)):(B.map=new zn(i.x,i.y),B.map.depthTexture=new Ia(i.x,i.y,Wi)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=ws,this.type===er?(B.map.depthTexture.compareFunction=G?Vf:Gf,B.map.depthTexture.minFilter=Un,B.map.depthTexture.magFilter=Un):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=gn,B.map.depthTexture.magFilter=gn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);const K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,S);const tt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let bt=0;bt<K;bt++){const Ct=B.getCamera(bt);if(F.isPointLight){const Q=B.camera,ft=B.matrix,Et=F.distance||Q.far;Et!==Q.far&&(Q.far=Et,Q.updateProjectionMatrix()),Ja.setFromMatrixPosition(F.matrixWorld),Q.position.copy(Ja),Cl.copy(Q.position),Cl.add(WM[bt]),Q.up.copy(XM[bt]),Q.lookAt(Cl),Q.updateMatrixWorld(),ft.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Gu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Gu,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,bt),s.clear();else{bt===0&&(s.setRenderTarget(B.map),s.clear());const Q=B.getViewport(bt);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),R.viewport(r)}n=B.getFrustum(bt),y(v,S,Ct,F,tt,this.type)}B.isPointLightShadow!==!0&&this.type===ja&&M(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(D,L,w)};function M(T,v){const S=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new zn(i.x,i.y,{format:Js,type:On}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(v,null,S,d,x,null)}function _(T,v,S,D){let L=null;const w=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)L=w;else if(L=S.isPointLight===!0?o:l,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const R=L.uuid,I=v.uuid;let P=c[R];P===void 0&&(P={},c[R]=P);let k=P[I];k===void 0&&(k=L.clone(),P[I]=k,v.addEventListener("dispose",A)),L=k}if(L.visible=v.visible,L.wireframe=v.wireframe,D===ja?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:u[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const R=s.properties.get(L);R.light=S}return L}function y(T,v,S,D,L,w){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===ja)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const P=t.update(T),k=T.material;if(Array.isArray(k)){const F=P.groups;for(let B=0,X=F.length;B<X;B++){const G=F[B],K=k[G.materialIndex];if(K&&K.visible){const tt=_(T,K,D,w);T.onBeforeShadow(s,T,v,S,P,tt,G),s.renderBufferDirect(S,null,P,tt,T,G),T.onAfterShadow(s,T,v,S,P,tt,G)}}}else if(k.visible){const F=_(T,k,D,w);T.onBeforeShadow(s,T,v,S,P,F,null),s.renderBufferDirect(S,null,P,F,T,null),T.onAfterShadow(s,T,v,S,P,F,null)}}const I=T.children;for(let P=0,k=I.length;P<k;P++)y(I[P],v,S,D,L,w)}function A(T){T.target.removeEventListener("dispose",A);for(const S in c){const D=c[S],L=T.target.uuid;L in D&&(D[L].dispose(),delete D[L])}}}function qM(s,t){function e(){let U=!1;const it=new ze;let j=null;const gt=new ze(0,0,0,0);return{setMask:function(ht){j!==ht&&!U&&(s.colorMask(ht,ht,ht,ht),j=ht)},setLocked:function(ht){U=ht},setClear:function(ht,pt,kt,ne,ct){ct===!0&&(ht*=ne,pt*=ne,kt*=ne),it.set(ht,pt,kt,ne),gt.equals(it)===!1&&(s.clearColor(ht,pt,kt,ne),gt.copy(it))},reset:function(){U=!1,j=null,gt.set(-1,0,0,0)}}}function n(){let U=!1,it=!1,j=null,gt=null,ht=null;return{setReversed:function(pt){if(it!==pt){const kt=t.get("EXT_clip_control");pt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),it=pt;const ne=ht;ht=null,this.setClear(ne)}},getReversed:function(){return it},setTest:function(pt){pt?lt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(pt){j!==pt&&!U&&(s.depthMask(pt),j=pt)},setFunc:function(pt){if(it&&(pt=d0[pt]),gt!==pt){switch(pt){case Zl:s.depthFunc(s.NEVER);break;case Kl:s.depthFunc(s.ALWAYS);break;case Jl:s.depthFunc(s.LESS);break;case lr:s.depthFunc(s.LEQUAL);break;case Ql:s.depthFunc(s.EQUAL);break;case jl:s.depthFunc(s.GEQUAL);break;case tc:s.depthFunc(s.GREATER);break;case ec:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}gt=pt}},setLocked:function(pt){U=pt},setClear:function(pt){ht!==pt&&(ht=pt,it&&(pt=1-pt),s.clearDepth(pt))},reset:function(){U=!1,j=null,gt=null,ht=null,it=!1}}}function i(){let U=!1,it=null,j=null,gt=null,ht=null,pt=null,kt=null,ne=null,ct=null;return{setTest:function(Ft){U||(Ft?lt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Ft){it!==Ft&&!U&&(s.stencilMask(Ft),it=Ft)},setFunc:function(Ft,jt,St){(j!==Ft||gt!==jt||ht!==St)&&(s.stencilFunc(Ft,jt,St),j=Ft,gt=jt,ht=St)},setOp:function(Ft,jt,St){(pt!==Ft||kt!==jt||ne!==St)&&(s.stencilOp(Ft,jt,St),pt=Ft,kt=jt,ne=St)},setLocked:function(Ft){U=Ft},setClear:function(Ft){ct!==Ft&&(s.clearStencil(Ft),ct=Ft)},reset:function(){U=!1,it=null,j=null,gt=null,ht=null,pt=null,kt=null,ne=null,ct=null}}}const a=new e,r=new n,l=new i;let o={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,_=null,y=null,A=null,T=null,v=null,S=new ut(0,0,0),D=0,L=!1,w=null,R=null,I=null,P=null,k=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,X=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=X>=2);let K=null,tt={};const bt=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Q=new ze().fromArray(bt),ft=new ze().fromArray(Ct);function Et(U,it,j,gt){const ht=new Uint8Array(4),pt=s.createTexture();s.bindTexture(U,pt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<j;kt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,gt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(it+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return pt}const Ut={};Ut[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),Ut[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ut[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),l.setClear(0),lt(s.DEPTH_TEST),r.setFunc(lr),Bn(!1),Fe(Wh),lt(s.CULL_FACE),hn(Ks);function lt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Gt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function De(U,it){return f[U]!==it?(s.bindFramebuffer(U,it),f[U]=it,U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=it),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=it),!0):!1}function zt(U,it){let j=p,gt=!1;if(U){j=d.get(it),j===void 0&&(j=[],d.set(it,j));const ht=U.textures;if(j.length!==ht.length||j[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,kt=ht.length;pt<kt;pt++)j[pt]=s.COLOR_ATTACHMENT0+pt;j.length=ht.length,gt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,gt=!0);gt&&s.drawBuffers(j)}function pe(U){return x!==U?(s.useProgram(U),x=U,!0):!1}const me={[ba]:s.FUNC_ADD,[Np]:s.FUNC_SUBTRACT,[Up]:s.FUNC_REVERSE_SUBTRACT};me[Fp]=s.MIN,me[Op]=s.MAX;const ee={[zp]:s.ZERO,[Bp]:s.ONE,[Hp]:s.SRC_COLOR,[Df]:s.SRC_ALPHA,[qp]:s.SRC_ALPHA_SATURATE,[Xp]:s.DST_COLOR,[Vp]:s.DST_ALPHA,[Gp]:s.ONE_MINUS_SRC_COLOR,[kf]:s.ONE_MINUS_SRC_ALPHA,[$p]:s.ONE_MINUS_DST_COLOR,[Wp]:s.ONE_MINUS_DST_ALPHA,[Yp]:s.CONSTANT_COLOR,[Zp]:s.ONE_MINUS_CONSTANT_COLOR,[Kp]:s.CONSTANT_ALPHA,[Jp]:s.ONE_MINUS_CONSTANT_ALPHA};function hn(U,it,j,gt,ht,pt,kt,ne,ct,Ft){if(U===Ks){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(lt(s.BLEND),m=!0),U!==kp){if(U!==g||Ft!==L){if((M!==ba||A!==ba)&&(s.blendEquation(s.FUNC_ADD),M=ba,A=ba),Ft)switch(U){case Ta:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cn:s.blendFunc(s.ONE,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $h:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Me("WebGLState: Invalid blending: ",U);break}else switch(U){case Ta:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xh:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $h:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",U);break}_=null,y=null,T=null,v=null,S.set(0,0,0),D=0,g=U,L=Ft}return}ht=ht||it,pt=pt||j,kt=kt||gt,(it!==M||ht!==A)&&(s.blendEquationSeparate(me[it],me[ht]),M=it,A=ht),(j!==_||gt!==y||pt!==T||kt!==v)&&(s.blendFuncSeparate(ee[j],ee[gt],ee[pt],ee[kt]),_=j,y=gt,T=pt,v=kt),(ne.equals(S)===!1||ct!==D)&&(s.blendColor(ne.r,ne.g,ne.b,ct),S.copy(ne),D=ct),g=U,L=!1}function Ze(U,it){U.side===Te?Gt(s.CULL_FACE):lt(s.CULL_FACE);let j=U.side===An;it&&(j=!j),Bn(j),U.blending===Ta&&U.transparent===!1?hn(Ks):hn(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const gt=U.stencilWrite;l.setTest(gt),gt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),en(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bn(U){w!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),w=U)}function Fe(U){U!==Lp?(lt(s.CULL_FACE),U!==R&&(U===Wh?s.cullFace(s.BACK):U===Ip?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),R=U}function Ci(U){U!==I&&(B&&s.lineWidth(U),I=U)}function en(U,it,j){U?(lt(s.POLYGON_OFFSET_FILL),(P!==it||k!==j)&&(P=it,k=j,r.getReversed()&&(it=-it,j=-j),s.polygonOffset(it,j))):Gt(s.POLYGON_OFFSET_FILL)}function jn(U){U?lt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function ti(U){U===void 0&&(U=s.TEXTURE0+F-1),K!==U&&(s.activeTexture(U),K=U)}function ei(U,it,j){j===void 0&&(K===null?j=s.TEXTURE0+F-1:j=K);let gt=tt[j];gt===void 0&&(gt={type:void 0,texture:void 0},tt[j]=gt),(gt.type!==U||gt.texture!==it)&&(K!==j&&(s.activeTexture(j),K=j),s.bindTexture(U,it||Ut[U]),gt.type=U,gt.texture=it)}function H(){const U=tt[K];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ni(){try{s.compressedTexImage2D(...arguments)}catch(U){Me("WebGLState:",U)}}function Ne(){try{s.compressedTexImage3D(...arguments)}catch(U){Me("WebGLState:",U)}}function Ue(){try{s.texSubImage2D(...arguments)}catch(U){Me("WebGLState:",U)}}function yt(){try{s.texSubImage3D(...arguments)}catch(U){Me("WebGLState:",U)}}function Ke(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Me("WebGLState:",U)}}function Ht(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Me("WebGLState:",U)}}function Xt(){try{s.texStorage2D(...arguments)}catch(U){Me("WebGLState:",U)}}function N(){try{s.texStorage3D(...arguments)}catch(U){Me("WebGLState:",U)}}function E(){try{s.texImage2D(...arguments)}catch(U){Me("WebGLState:",U)}}function $(){try{s.texImage3D(...arguments)}catch(U){Me("WebGLState:",U)}}function ot(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function st(U,it){u[U]!==it&&(s.pixelStorei(U,it),u[U]=it)}function dt(U){Q.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function Mt(U){ft.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function et(U,it){let j=c.get(it);j===void 0&&(j=new WeakMap,c.set(it,j));let gt=j.get(U);gt===void 0&&(gt=s.getUniformBlockIndex(it,U.name),s.uniformBlockBinding(it,gt,gt),j.set(U,gt))}function nt(U,it,j){const ht=c.get(it).get(U);o[ht]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,j),o[ht]=j)}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,tt={},f={},o={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,_=null,y=null,A=null,T=null,v=null,S=new ut(0,0,0),D=0,L=!1,w=null,R=null,I=null,P=null,k=null,Q.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),l.reset()}return{buffers:{color:a,depth:r,stencil:l},enable:lt,disable:Gt,bindFramebuffer:De,drawBuffers:zt,useProgram:pe,setBlending:hn,setMaterial:Ze,setFlipSided:Bn,setCullFace:Fe,setLineWidth:Ci,setPolygonOffset:en,setScissorTest:jn,activeTexture:ti,bindTexture:ei,unbindTexture:H,compressedTexImage2D:ni,compressedTexImage3D:Ne,texImage2D:E,texImage3D:$,pixelStorei:st,getParameter:ot,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:Xt,texStorage3D:N,texSubImage2D:Ue,texSubImage3D:yt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Ht,scissor:dt,viewport:Mt,reset:mt}}function YM(s,t,e,n,i,a,r){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,E){return m?new OffscreenCanvas(N,E):Io("canvas")}function M(N,E,$){let ot=1;const st=Xt(N);if((st.width>$||st.height>$)&&(ot=$/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const dt=Math.floor(ot*st.width),Mt=Math.floor(ot*st.height);f===void 0&&(f=g(dt,Mt));const et=E?g(dt,Mt):f;return et.width=dt,et.height=Mt,et.getContext("2d").drawImage(N,0,0,dt,Mt),Wt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+dt+"x"+Mt+")."),et}else return"data"in N&&Wt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),N;return N}function _(N){return N.generateMipmaps}function y(N){s.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,E,$,ot,st,dt=!1){if(N!==null){if(s[N]!==void 0)return s[N];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=E;if(E===s.RED&&($===s.FLOAT&&(et=s.R32F),$===s.HALF_FLOAT&&(et=s.R16F),$===s.UNSIGNED_BYTE&&(et=s.R8),$===s.UNSIGNED_SHORT&&Mt&&(et=Mt.R16_EXT),$===s.SHORT&&Mt&&(et=Mt.R16_SNORM_EXT)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(et=s.R8UI),$===s.UNSIGNED_SHORT&&(et=s.R16UI),$===s.UNSIGNED_INT&&(et=s.R32UI),$===s.BYTE&&(et=s.R8I),$===s.SHORT&&(et=s.R16I),$===s.INT&&(et=s.R32I)),E===s.RG&&($===s.FLOAT&&(et=s.RG32F),$===s.HALF_FLOAT&&(et=s.RG16F),$===s.UNSIGNED_BYTE&&(et=s.RG8),$===s.UNSIGNED_SHORT&&Mt&&(et=Mt.RG16_EXT),$===s.SHORT&&Mt&&(et=Mt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(et=s.RG8UI),$===s.UNSIGNED_SHORT&&(et=s.RG16UI),$===s.UNSIGNED_INT&&(et=s.RG32UI),$===s.BYTE&&(et=s.RG8I),$===s.SHORT&&(et=s.RG16I),$===s.INT&&(et=s.RG32I)),E===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(et=s.RGB8UI),$===s.UNSIGNED_SHORT&&(et=s.RGB16UI),$===s.UNSIGNED_INT&&(et=s.RGB32UI),$===s.BYTE&&(et=s.RGB8I),$===s.SHORT&&(et=s.RGB16I),$===s.INT&&(et=s.RGB32I)),E===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),$===s.UNSIGNED_INT&&(et=s.RGBA32UI),$===s.BYTE&&(et=s.RGBA8I),$===s.SHORT&&(et=s.RGBA16I),$===s.INT&&(et=s.RGBA32I)),E===s.RGB&&($===s.UNSIGNED_SHORT&&Mt&&(et=Mt.RGB16_EXT),$===s.SHORT&&Mt&&(et=Mt.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),E===s.RGBA){const nt=dt?Lo:ce.getTransfer(st);$===s.FLOAT&&(et=s.RGBA32F),$===s.HALF_FLOAT&&(et=s.RGBA16F),$===s.UNSIGNED_BYTE&&(et=nt===ye?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&Mt&&(et=Mt.RGBA16_EXT),$===s.SHORT&&Mt&&(et=Mt.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(N,E){let $;return N?E===null||E===Wi||E===La?$=s.DEPTH24_STENCIL8:E===yi?$=s.DEPTH32F_STENCIL8:E===hr&&($=s.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wi||E===La?$=s.DEPTH_COMPONENT24:E===yi?$=s.DEPTH_COMPONENT32F:E===hr&&($=s.DEPTH_COMPONENT16),$}function S(N,E){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==gn&&N.minFilter!==Un?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function D(N){const E=new WeakRef(N);n.get(N).__ref=E,p.add(E),x.register(N,E,E)}function L(N){const E=n.get(N).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function w(N){I(N.target)}function R(N){P(N.target)}function I(N){N.removeEventListener("dispose",w),L(N),F(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function P(N){N.removeEventListener("dispose",R),L(N),X(N)}function k(){for(const N of p){const E=N.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):I(E))}p.clear(),u.clear()}function F(N){const E=n.get(N);if(E.__webglInit===void 0)return;const $=N.source,ot=d.get($);if(ot){const st=ot[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&B(N),Object.keys(ot).length===0&&d.delete($)}n.remove(N)}function B(N){const E=n.get(N);s.deleteTexture(E.__webglTexture);const $=N.source,ot=d.get($);delete ot[E.__cacheKey],r.memory.textures--}function X(N){const E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();const $=N.depthTexture;if($&&$.renderTarget===N&&I($),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let dt=0;dt<E.__webglFramebuffer[st].length;dt++)s.deleteFramebuffer(E.__webglFramebuffer[st][dt]);else s.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)s.deleteFramebuffer(E.__webglFramebuffer[st]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ot=N.textures;for(let st=0,dt=ot.length;st<dt;st++){const Mt=n.get(ot[st]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),r.memory.textures--),n.remove(ot[st])}n.remove(N)}let G=0;function K(){G=0}function tt(){return G}function bt(N){G=N}function Ct(){const N=G;return N>=i.maxTextures&&Wt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,N}function Q(N){const E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function ft(N,E){const $=n.get(N);if(N.isVideoTexture&&Ke(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){const ot=N.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze($,N,E);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function Et(N,E){const $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){Ze($,N,E);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function Ut(N,E){const $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){Ze($,N,E);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function lt(N,E){const $=n.get(N);if(N.version>0&&$.__version!==N.version){Bn($,N,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}const Gt={[To]:s.REPEAT,[ns]:s.CLAMP_TO_EDGE,[nc]:s.MIRRORED_REPEAT},De={[gn]:s.NEAREST,[t0]:s.NEAREST_MIPMAP_NEAREST,[br]:s.NEAREST_MIPMAP_LINEAR,[Un]:s.LINEAR,[el]:s.LINEAR_MIPMAP_NEAREST,[is]:s.LINEAR_MIPMAP_LINEAR},zt={[s0]:s.NEVER,[Wf]:s.ALWAYS,[a0]:s.LESS,[Gf]:s.LEQUAL,[r0]:s.EQUAL,[Vf]:s.GEQUAL,[o0]:s.GREATER,[l0]:s.NOTEQUAL};function pe(N,E){if(E.type===yi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Un||E.magFilter===el||E.magFilter===br||E.magFilter===is||E.minFilter===Un||E.minFilter===el||E.minFilter===br||E.minFilter===is)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,Gt[E.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Gt[E.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Gt[E.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,De[E.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,De[E.minFilter]),E.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,zt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===gn||E.minFilter!==br&&E.minFilter!==is||E.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function me(N,E){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",w),D(E));const ot=E.source;let st=d.get(ot);st===void 0&&(st={},d.set(ot,st));const dt=Q(E);if(dt!==N.__cacheKey){st[dt]===void 0&&(st[dt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,$=!0),st[dt].usedTimes++;const Mt=st[N.__cacheKey];Mt!==void 0&&(st[N.__cacheKey].usedTimes--,Mt.usedTimes===0&&B(E)),N.__cacheKey=dt,N.__webglTexture=st[dt].texture}return $}function ee(N,E,$){return Math.floor(Math.floor(N/$)/E)}function hn(N,E,$,ot){const dt=N.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,$,ot,E.data);else{dt.sort((U,it)=>U.start-it.start);let Mt=0;for(let U=1;U<dt.length;U++){const it=dt[Mt],j=dt[U],gt=it.start+it.count,ht=ee(j.start,E.width,4),pt=ee(it.start,E.width,4);j.start<=gt+1&&ht===pt&&ee(j.start+j.count-1,E.width,4)===ht?it.count=Math.max(it.count,j.start+j.count-it.start):(++Mt,dt[Mt]=j)}dt.length=Mt+1;const et=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let U=0,it=dt.length;U<it;U++){const j=dt[U],gt=Math.floor(j.start/4),ht=Math.ceil(j.count/4),pt=gt%E.width,kt=Math.floor(gt/E.width),ne=ht,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(s.TEXTURE_2D,0,pt,kt,ne,ct,$,ot,E.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt)}}function Ze(N,E,$){let ot=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=s.TEXTURE_3D);const st=me(N,E),dt=E.source;e.bindTexture(ot,N.__webglTexture,s.TEXTURE0+$);const Mt=n.get(dt);if(dt.version!==Mt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ct=ce.getPrimaries(ce.workingColorSpace),Ft=E.colorSpace===vs?null:ce.getPrimaries(E.colorSpace),jt=E.colorSpace===vs||ct===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=M(E.image,!1,i.maxTextureSize);nt=Ht(E,nt);const mt=a.convert(E.format,E.colorSpace),U=a.convert(E.type);let it=T(E.internalFormat,mt,U,E.normalized,E.colorSpace,E.isVideoTexture);pe(ot,E);let j;const gt=E.mipmaps,ht=E.isVideoTexture!==!0,pt=Mt.__version===void 0||st===!0,kt=dt.dataReady,ne=S(E,nt);if(E.isDepthTexture)it=v(E.format===_s,E.type),pt&&(ht?e.texStorage2D(s.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,it,nt.width,nt.height,0,mt,U,null));else if(E.isDataTexture)if(gt.length>0){ht&&pt&&e.texStorage2D(s.TEXTURE_2D,ne,it,gt[0].width,gt[0].height);for(let ct=0,Ft=gt.length;ct<Ft;ct++)j=gt[ct],ht?kt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,j.width,j.height,mt,U,j.data):e.texImage2D(s.TEXTURE_2D,ct,it,j.width,j.height,0,mt,U,j.data);E.generateMipmaps=!1}else ht?(pt&&e.texStorage2D(s.TEXTURE_2D,ne,it,nt.width,nt.height),kt&&hn(E,nt,mt,U)):e.texImage2D(s.TEXTURE_2D,0,it,nt.width,nt.height,0,mt,U,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ht&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,it,gt[0].width,gt[0].height,nt.depth);for(let ct=0,Ft=gt.length;ct<Ft;ct++)if(j=gt[ct],E.format!==Hi)if(mt!==null)if(ht){if(kt)if(E.layerUpdates.size>0){const jt=yu(j.width,j.height,E.format,E.type);for(const St of E.layerUpdates){const we=j.data.subarray(St*jt/j.data.BYTES_PER_ELEMENT,(St+1)*jt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,St,j.width,j.height,1,mt,we)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,nt.depth,mt,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,it,j.width,j.height,nt.depth,0,j.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?kt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,nt.depth,mt,U,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,it,j.width,j.height,nt.depth,0,mt,U,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ht&&pt&&e.texStorage2D(s.TEXTURE_2D,ne,it,gt[0].width,gt[0].height);for(let ct=0,Ft=gt.length;ct<Ft;ct++)j=gt[ct],E.format!==Hi?mt!==null?ht?kt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,j.width,j.height,mt,j.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,it,j.width,j.height,0,j.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?kt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,j.width,j.height,mt,U,j.data):e.texImage2D(s.TEXTURE_2D,ct,it,j.width,j.height,0,mt,U,j.data)}else if(E.isDataArrayTexture)if(ht){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,it,nt.width,nt.height,nt.depth),kt)if(E.layerUpdates.size>0){const ct=yu(nt.width,nt.height,E.format,E.type);for(const Ft of E.layerUpdates){const jt=nt.data.subarray(Ft*ct/nt.data.BYTES_PER_ELEMENT,(Ft+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ft,nt.width,nt.height,1,mt,U,jt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,U,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,mt,U,nt.data);else if(E.isData3DTexture)ht?(pt&&e.texStorage3D(s.TEXTURE_3D,ne,it,nt.width,nt.height,nt.depth),kt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,U,nt.data)):e.texImage3D(s.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,mt,U,nt.data);else if(E.isFramebufferTexture){if(pt)if(ht)e.texStorage2D(s.TEXTURE_2D,ne,it,nt.width,nt.height);else{let ct=nt.width,Ft=nt.height;for(let jt=0;jt<ne;jt++)e.texImage2D(s.TEXTURE_2D,jt,it,ct,Ft,0,mt,U,null),ct>>=1,Ft>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){const ct=s.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),nt.parentNode!==ct){ct.appendChild(nt),u.add(E),ct.onpaint=Ft=>{const jt=Ft.changedElements;for(const St of u)jt.includes(St.image)&&(St.needsUpdate=!0)},ct.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,nt);else{const jt=s.RGBA,St=s.RGBA,we=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,jt,St,we,nt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ht&&pt){const ct=Xt(gt[0]);e.texStorage2D(s.TEXTURE_2D,ne,it,ct.width,ct.height)}for(let ct=0,Ft=gt.length;ct<Ft;ct++)j=gt[ct],ht?kt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,mt,U,j):e.texImage2D(s.TEXTURE_2D,ct,it,mt,U,j);E.generateMipmaps=!1}else if(ht){if(pt){const ct=Xt(nt);e.texStorage2D(s.TEXTURE_2D,ne,it,ct.width,ct.height)}kt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,U,nt)}else e.texImage2D(s.TEXTURE_2D,0,it,mt,U,nt);_(E)&&E.mipmapsAutoUpdate===!0&&y(ot),Mt.__version=dt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Bn(N,E,$){if(E.image.length!==6)return;const ot=me(N,E),st=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+$);const dt=n.get(st);if(st.version!==dt.__version||ot===!0){e.activeTexture(s.TEXTURE0+$);const Mt=ce.getPrimaries(ce.workingColorSpace),et=E.colorSpace===vs?null:ce.getPrimaries(E.colorSpace),nt=E.colorSpace===vs||Mt===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const mt=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,it=[];for(let St=0;St<6;St++)!mt&&!U?it[St]=M(E.image[St],!0,i.maxCubemapSize):it[St]=U?E.image[St].image:E.image[St],it[St]=Ht(E,it[St]);const j=it[0],gt=a.convert(E.format,E.colorSpace),ht=a.convert(E.type);let pt=T(E.internalFormat,gt,ht,E.normalized,E.colorSpace);const kt=E.isVideoTexture!==!0,ne=dt.__version===void 0||ot===!0,ct=st.dataReady;let Ft=S(E,j);pe(s.TEXTURE_CUBE_MAP,E);let jt;if(E.isDepthTexture){if(pt=v(E.format===_s,E.type),ne)if(kt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,j.width,j.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,j.width,j.height,0,gt,ht,null)}else if(mt){kt&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,pt,j.width,j.height);for(let St=0;St<6;St++){jt=it[St].mipmaps;for(let we=0;we<jt.length;we++){const nn=jt[we];E.format!==Hi?gt!==null?kt?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,we,0,0,nn.width,nn.height,gt,nn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,we,pt,nn.width,nn.height,0,nn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,we,0,0,nn.width,nn.height,gt,ht,nn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,we,pt,nn.width,nn.height,0,gt,ht,nn.data)}}}else{if(jt=E.mipmaps,kt&&ne){jt.length>0&&Ft++;const St=Xt(it[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,pt,St.width,St.height)}for(let St=0;St<6;St++)if(U){kt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,it[St].width,it[St].height,gt,ht,it[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,it[St].width,it[St].height,0,gt,ht,it[St].data);for(let we=0;we<jt.length;we++){const hs=jt[we].image[St].image;kt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,we+1,0,0,hs.width,hs.height,gt,ht,hs.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,we+1,pt,hs.width,hs.height,0,gt,ht,hs.data)}}else{kt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,gt,ht,it[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,gt,ht,it[St]);for(let we=0;we<jt.length;we++){const nn=jt[we];kt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,we+1,0,0,gt,ht,nn.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,we+1,pt,gt,ht,nn.image[St])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),dt.__version=st.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Fe(N,E,$,ot,st,dt){const Mt=a.convert($.format,$.colorSpace),et=a.convert($.type),nt=T($.internalFormat,Mt,et,$.normalized,$.colorSpace),mt=n.get(E),U=n.get($);if(U.__renderTarget=E,!mt.__hasExternalTextures){const it=Math.max(1,E.width>>dt),j=Math.max(1,E.height>>dt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,dt,nt,it,j,E.depth,0,Mt,et,null):e.texImage2D(st,dt,nt,it,j,0,Mt,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),yt(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,st,U.__webglTexture,0,Ue(E)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,st,U.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ci(N,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,N),E.depthBuffer){const ot=E.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,dt=v(E.stencilBuffer,st),Mt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(E)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue(E),dt,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue(E),dt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,dt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,N)}else{const ot=E.textures;for(let st=0;st<ot.length;st++){const dt=ot[st],Mt=a.convert(dt.format,dt.colorSpace),et=a.convert(dt.type),nt=T(dt.internalFormat,Mt,et,dt.normalized,dt.colorSpace);yt(E)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue(E),nt,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue(E),nt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,nt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function en(N,E,$){const ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const st=n.get(E.depthTexture);st.__renderTarget=E;const dt=ot?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||dt.width!==E.width||dt.height!==E.height)&&(dt.width=E.width,dt.height=E.height,E.depthTexture.needsUpdate=!0),ot?lt(E.depthTexture,0):ft(E.depthTexture,0);const Mt=st.__webglTexture,et=Ue(E),nt=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,mt=E.depthTexture.format===_s?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===ws)yt(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,nt,Mt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,mt,nt,Mt,0);else if(E.depthTexture.format===_s)yt(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,nt,Mt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,mt,nt,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jn(N){const E=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){const ot=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){const st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=ot}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let ot=0;ot<6;ot++)en(E.__webglFramebuffer[ot],N,ot);else N.texture.mipmaps.length>0?en(E.__webglFramebuffer[0],N,0):en(E.__webglFramebuffer,N,0);else if($){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=s.createRenderbuffer(),Ci(E.__webglDepthbuffer[ot],N,!1);else{const st=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,dt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ci(E.__webglDepthbuffer,N,!1);else{const st=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ti(N,E,$){const ot=n.get(N);E!==void 0&&Fe(ot.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&jn(N)}function ei(N){const E=N.texture,$=n.get(N),ot=n.get(E);N.addEventListener("dispose",R),D(N);const st=N.textures,dt=N.isWebGLCubeRenderTarget===!0,Mt=st.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=E.version,r.memory.textures++),dt){$.__webglFramebuffer=[];for(let et=0;et<6;et++)if(E.mipmaps.length>0){$.__webglFramebuffer[et]=[];for(let nt=0;nt<E.mipmaps.length;nt++)$.__webglFramebuffer[et][nt]=s.createFramebuffer()}else $.__webglFramebuffer[et]=s.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let et=0;et<E.mipmaps.length;et++)$.__webglFramebuffer[et]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let et=0,nt=st.length;et<nt;et++){const mt=n.get(st[et]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),r.memory.textures++)}if(N.samples>0&&yt(N)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){const nt=st[et];$.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[et]);const mt=a.convert(nt.format,nt.colorSpace),U=a.convert(nt.type),it=T(nt.internalFormat,mt,U,nt.normalized,nt.colorSpace,N.isXRRenderTarget===!0),j=Ue(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,it,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,$.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Ci($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),pe(s.TEXTURE_CUBE_MAP,E);for(let et=0;et<6;et++)if(E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)Fe($.__webglFramebuffer[et][nt],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Fe($.__webglFramebuffer[et],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);_(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let et=0,nt=st.length;et<nt;et++){const mt=st[et],U=n.get(mt);let it=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(it=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,U.__webglTexture),pe(it,mt),Fe($.__webglFramebuffer,N,mt,s.COLOR_ATTACHMENT0+et,it,0),_(mt)&&y(it)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(et=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),pe(et,E),E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)Fe($.__webglFramebuffer[nt],N,E,s.COLOR_ATTACHMENT0,et,nt);else Fe($.__webglFramebuffer,N,E,s.COLOR_ATTACHMENT0,et,0);_(E)?y(et):E.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&jn(N)}function H(N){const E=N.textures;for(let $=0,ot=E.length;$<ot;$++){const st=E[$];if(_(st)&&st.mipmapsAutoUpdate===!0){const dt=A(N),Mt=n.get(st).__webglTexture;e.bindTexture(dt,Mt),y(dt),e.unbindTexture()}}}const ni=[];function Ne(N){if(N.samples>0){if(yt(N)===!1){const E=N.textures,$=N.width,ot=N.height;let st=s.COLOR_BUFFER_BIT;const dt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(N),et=E.length>1;if(et)for(let mt=0;mt<E.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let mt=0;mt<E.length;mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);const U=n.get(E[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,$,ot,0,0,$,ot,st,s.NEAREST),o===!0&&(ni.length=0,ni.push(s.COLOR_ATTACHMENT0+mt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ni.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ni))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let mt=0;mt<E.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);const U=n.get(E[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&o){const E=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ue(N){return Math.min(i.maxSamples,N.samples)}function yt(N){const E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ke(N){const E=r.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Ht(N,E){const $=N.colorSpace,ot=N.format,st=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==Po&&$!==vs&&(ce.getTransfer($)===ye?(ot!==Hi||st!==Jn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",$)),E}function Xt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=bt,this.setTexture2D=ft,this.setTexture2DArray=Et,this.setTexture3D=Ut,this.setTextureCube=lt,this.rebindTextures=ti,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=jn,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=yt,this.dispose=k}function ZM(s,t){function e(n,i=vs){let a;const r=ce.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===ih)return s.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uf)return s.BYTE;if(n===Ff)return s.SHORT;if(n===hr)return s.UNSIGNED_SHORT;if(n===nh)return s.INT;if(n===Wi)return s.UNSIGNED_INT;if(n===yi)return s.FLOAT;if(n===On)return s.HALF_FLOAT;if(n===Bf)return s.ALPHA;if(n===Hf)return s.RGB;if(n===Hi)return s.RGBA;if(n===ws)return s.DEPTH_COMPONENT;if(n===_s)return s.DEPTH_STENCIL;if(n===ah)return s.RED;if(n===rh)return s.RED_INTEGER;if(n===Js)return s.RG;if(n===oh)return s.RG_INTEGER;if(n===lh)return s.RGBA_INTEGER;if(n===go||n===xo||n===Mo||n===vo)if(r===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===go)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===go)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===ac||n===rc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ic)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc||n===hc||n===uc||n===Ao||n===fc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===oc||n===lc)return r===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===cc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return a.COMPRESSED_R11_EAC;if(n===uc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return a.COMPRESSED_RG11_EAC;if(n===fc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===pc||n===mc||n===gc||n===xc||n===Mc||n===vc||n===_c||n===yc||n===bc||n===Sc||n===wc||n===Ec||n===Tc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===dc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Cc||n===Rc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ac)return r===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Lc||n===Co||n===Ic)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Pc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===La?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const KM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JM=`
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

}`;class QM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new id(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Tn({vertexShader:KM,fragmentShader:JM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jM extends ta{constructor(t,e){super();const n=this;let i=null,a=1,r=null,l="local-floor",o=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new QM,g={},M=e.getContextAttributes();let _=null,y=null;const A=[],T=[],v=new Ot;let S=null,D=null;const L=new oi;L.viewport=new ze;const w=new oi;w.viewport=new ze;const R=[L,w],I=new cm;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ft=A[Q];return ft===void 0&&(ft=new ll,A[Q]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Q){let ft=A[Q];return ft===void 0&&(ft=new ll,A[Q]=ft),ft.getGripSpace()},this.getHand=function(Q){let ft=A[Q];return ft===void 0&&(ft=new ll,A[Q]=ft),ft.getHandSpace()};function F(Q){const ft=T.indexOf(Q.inputSource);if(ft===-1)return;const Et=A[ft];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,c||r),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",X);for(let Q=0;Q<A.length;Q++){const ft=T[Q];ft!==null&&(T[Q]=null,A[Q].disconnect(ft))}P=null,k=null,m.reset();for(const Q in g)delete g[Q];if(t.setRenderTarget(_),d=null,f=null,u=null,i=null,y=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),D!==null){const Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){l=Q,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",B),i.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ut=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=M.stencil?_s:ws,Ut=M.stencil?La:Wi);const Gt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(Gt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new zn(f.textureWidth,f.textureHeight,{format:Hi,type:Jn,depthTexture:new Ia(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Et={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new zn(d.framebufferWidth,d.framebufferHeight,{format:Hi,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(l),Ct.setContext(i),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Q){for(let ft=0;ft<Q.removed.length;ft++){const Et=Q.removed[ft],Ut=T.indexOf(Et);Ut>=0&&(T[Ut]=null,A[Ut].disconnect(Et))}for(let ft=0;ft<Q.added.length;ft++){const Et=Q.added[ft];let Ut=T.indexOf(Et);if(Ut===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=T.length){T.push(Et),Ut=Gt;break}else if(T[Gt]===null){T[Gt]=Et,Ut=Gt;break}if(Ut===-1)break}const lt=A[Ut];lt&&lt.connect(Et)}}function G(Q,ft){ft===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ft.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ft=Q.near,Et=Q.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),I.near=w.near=L.near=ft,I.far=w.far=L.far=Et,(P!==I.near||k!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,k=I.far),I.layers.mask=Q.layers.mask|6,L.layers.mask=I.layers.mask&-5,w.layers.mask=I.layers.mask&-3;const Ut=Q.parent,lt=I.cameras;G(I,Ut);for(let Gt=0;Gt<lt.length;Gt++)G(lt[Gt],Ut);I.projectionMatrix.copy(L.projectionMatrix),I.projectionMatrixInverse.copy(L.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,I,Ut)};function K(Q,ft,Et){Et===null?Q.matrix.copy(ft.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ft.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ft.projectionMatrix),Q.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=fr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(Q){o=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Q){return g[Q]};let tt=null;function bt(Q,ft){if(h=ft.getViewerPose(c||r),p=ft,h!==null){const Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ut=!1;Et.length!==I.cameras.length&&(I.cameras.length=0,Ut=!0);for(let zt=0;zt<Et.length;zt++){const pe=Et[zt];let me=null;if(d!==null)me=d.getViewport(pe);else{const hn=u.getViewSubImage(f,pe);me=hn.viewport,zt===0&&(t.setRenderTargetTextures(y,hn.colorTexture,hn.depthStencilTexture),t.setRenderTarget(y))}let ee=R[zt];ee===void 0&&(ee=new oi,ee.layers.enable(zt),ee.viewport=new ze,R[zt]=ee),ee.matrix.fromArray(pe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(pe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(me.x,me.y,me.width,me.height),zt===0&&(I.matrix.copy(ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ut===!0&&I.cameras.push(ee)}const lt=i.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const zt=u.getDepthInformation(Et[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,i.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<Et.length;zt++){const pe=Et[zt].camera;if(pe){let me=g[pe];me||(me=new id,g[pe]=me);const ee=u.getCameraImage(pe);me.sourceTexture=ee}}}}for(let Et=0;Et<A.length;Et++){const Ut=T[Et],lt=A[Et];Ut!==null&&lt!==void 0&&lt.update(Ut,ft,c||r)}tt&&tt(Q,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}const Ct=new hd;Ct.setAnimationLoop(bt),this.setAnimationLoop=function(Q){tt=Q},this.dispose=function(){}}}const tv=new Pe,_d=new qt;_d.set(-1,0,0,0,1,0,0,0,1);function ev(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,sd(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),x(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,M,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=t.get(g),_=M.envMap,y=M.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_d),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,M,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function nv(s,t,e,n){let i={},a={};function r(M,_){const y=_.program;n.uniformBlockBinding(M,y,i[M.id])}function l(M,_){let y=i[M.id];y===void 0&&(p(M),y=o(M),i[M.id]=y,M.addEventListener("dispose",m));const A=_.program;n.updateUBOMapping(M,A);const T=t.render.frame;a[M.id]!==T&&(c(M),a[M.id]=T)}function o(M){const _=s.createBuffer(),y=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,A),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(M){const _=i[M.id],y=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,v=y.length;T<v;T++){const S=y[T];if(Array.isArray(S))for(let D=0,L=S.length;D<L;D++)h(S[D],T,D,A);else h(S,T,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,_,y,A){if(f(M,_,y,A)===!0){const T=M.__offset,v=M.value;if(Array.isArray(v)){let S=0;for(let D=0;D<v.length;D++){const L=v[D],w=x(L,!0);u(L,M.__data,S),S+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,M.__data)}}function u(M,_,y){typeof M=="number"||typeof M=="boolean"?_[y]=M:M.isMatrix3?(_[y]=M.elements[0],_[y+1]=M.elements[1],_[y+2]=M.elements[2],_[y+3]=0,_[y+4]=M.elements[3],_[y+5]=M.elements[4],_[y+6]=M.elements[5],_[y+7]=0,_[y+8]=M.elements[6],_[y+9]=M.elements[7],_[y+10]=M.elements[8],_[y+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-y),y):M.toArray(_,y)}function f(M,_,y,A){const T=M.value,v=_+"_"+y;if(Array.isArray(T)){A[v]===void 0&&(A[v]=[]);const S=A[v];let D=!1;for(let L=0;L<T.length;L++)d(T[L],S,L)===!0&&(D=!0);return D}return d(T,A,v)}function d(M,_,y){if(_[y]===void 0)return typeof M=="number"||typeof M=="boolean"?_[y]=M:ArrayBuffer.isView(M)?_[y]=M.slice():_[y]=M.clone(),!0;{const A=_[y];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return _[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function p(M){const _=M.uniforms;let y=0;const A=16;for(let v=0,S=_.length;v<S;v++){const D=Array.isArray(_[v])?_[v]:[_[v]];for(let L=0,w=D.length;L<w;L++){const R=D[L],I=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(_[v])||Array.isArray(R.value);let k=y;for(let B=0,X=I.length;B<X;B++){const G=I[B],K=x(G,P),tt=y%A,bt=tt%K.boundary,Ct=tt+bt;y+=bt,Ct!==0&&A-Ct<K.storage&&(y+=A-Ct),B===0&&(k=y),y+=K.storage}const F=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new F((y-k)/Float32Array.BYTES_PER_ELEMENT),R.__offset=k}}const T=y%A;return T>0&&(y+=A-T),M.__size=y,M.__cache={},this}function x(M,_){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){const _=M.target;_.removeEventListener("dispose",m),s.deleteBuffer(i[_.id]),delete i[_.id],delete a[_.id]}function g(){for(const M in i)s.deleteBuffer(i[M]);i={},a={}}return{bind:r,update:l,dispose:g}}const iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function sv(){return Pi===null&&(Pi=new td(iv,16,16,Js,On),Pi.name="DFG_LUT",Pi.minFilter=Un,Pi.magFilter=Un,Pi.wrapS=ns,Pi.wrapT=ns,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class yd{constructor(t={}){const{canvas:e=u0(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Jn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const x=d,m=new Set([lh,oh,rh]),g=new Set([Jn,Wi,hr,La,ih,sh]),M=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const v=[],S=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let w=!1,R=null,I=null,P=null,k=null;this._outputColorSpace=Vn;let F=0,B=0,X=null,G=-1,K=null;const tt=new ze,bt=new ze;let Ct=null;const Q=new ut(0);let ft=0,Et=e.width,Ut=e.height,lt=1,Gt=null,De=null;const zt=new ze(0,0,Et,Ut),pe=new ze(0,0,Et,Ut);let me=!1;const ee=new dr,hn=new ph;let Ze=!1,Bn=!1;const Fe=new Pe,Ci=new z,en=new ze,jn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ti=!1;function ei(){return X===null?lt:1}let H=n;function ni(C,O){return e.getContext(C,O)}let Ne,Ue,yt,Ke,Ht,Xt,N,E,$,ot,st,dt,Mt,et,nt,mt,U,it,j,gt,ht,pt,kt;try{const C={alpha:!0,depth:i,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qc}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",St,!1),H===null){const O="webgl2";if(H=ni(O,C),H===null)throw ni(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(C){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Me("WebGLRenderer: "+C.message),C}function ne(){Ne=new lx(H),Ne.init(),ht=new ZM(H,Ne),Ue=new J1(H,Ne,t,ht),yt=new qM(H,Ne),Ue.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),I=H.createFramebuffer(),P=H.createFramebuffer(),k=H.createFramebuffer(),Ke=new ux(H),Ht=new DM,Xt=new YM(H,Ne,yt,Ht,Ue,ht,Ke),N=new ox(L),E=new dm(H),pt=new Z1(H,E),$=new cx(H,E,Ke,pt),ot=new dx(H,$,E,pt,Ke),it=new fx(H,Ue,Xt),nt=new Q1(Ht),st=new IM(L,N,Ne,Ue,pt,nt),dt=new ev(L,Ht),Mt=new NM,et=new HM(Ne),U=new Y1(L,N,yt,ot,p,o),mt=new $M(L,ot,Ue),kt=new nv(H,Ke,Ue,yt),j=new K1(H,Ne,Ke),gt=new hx(H,Ne,Ke),Ke.programs=st.programs,L.capabilities=Ue,L.extensions=Ne,L.properties=Ht,L.renderLists=Mt,L.shadowMap=mt,L.state=yt,L.info=Ke}x!==Jn&&(D=new mx(x,e.width,e.height,l,i,a));const ct=new jM(L,H);this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=Ne.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ne.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(C){C!==void 0&&(lt=C,this.setSize(Et,Ut,!1))},this.getSize=function(C){return C.set(Et,Ut)},this.setSize=function(C,O,J=!0){if(ct.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=C,Ut=O,e.width=Math.floor(C*lt),e.height=Math.floor(O*lt),J===!0&&(e.style.width=C+"px",e.style.height=O+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(Et*lt,Ut*lt).floor()},this.setDrawingBufferSize=function(C,O,J){Et=C,Ut=O,lt=J,e.width=Math.floor(C*J),e.height=Math.floor(O*J),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(x===Jn){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(tt)},this.getViewport=function(C){return C.copy(zt)},this.setViewport=function(C,O,J,W){C.isVector4?zt.set(C.x,C.y,C.z,C.w):zt.set(C,O,J,W),yt.viewport(tt.copy(zt).multiplyScalar(ei()).round())},this.getScissor=function(C){return C.copy(pe)},this.setScissor=function(C,O,J,W){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,O,J,W),yt.scissor(bt.copy(pe).multiplyScalar(ei()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(C){yt.setScissorTest(me=C)},this.setOpaqueSort=function(C){Gt=C},this.setTransparentSort=function(C){De=C},this.getClearColor=function(C){return C.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,J=!0){let W=0;if(C){let q=!1;if(X!==null){const vt=X.texture.format;q=m.has(vt)}if(q){const vt=X.texture.type,Rt=g.has(vt),xt=U.getClearColor(),Tt=U.getClearAlpha(),Dt=xt.r,Yt=xt.g,oe=xt.b;Rt?(M[0]=Dt,M[1]=Yt,M[2]=oe,M[3]=Tt,H.clearBufferuiv(H.COLOR,0,M)):(_[0]=Dt,_[1]=Yt,_[2]=oe,_[3]=Tt,H.clearBufferiv(H.COLOR,0,_))}else W|=H.COLOR_BUFFER_BIT}O&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),U.dispose(),Mt.dispose(),et.dispose(),Xt.dispose(),Ht.dispose(),N.dispose(),ot.dispose(),$.dispose(),pt.dispose(),kt.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ih),ct.removeEventListener("sessionend",Dh),Ps.stop()};function Ft(C){C.preventDefault(),Zh("WebGLRenderer: Context Lost."),w=!0}function jt(){Zh("WebGLRenderer: Context Restored."),w=!1;const C=Ke.autoReset,O=mt.enabled,J=mt.autoUpdate,W=mt.needsUpdate,q=mt.type;ne(),Ke.autoReset=C,mt.enabled=O,mt.autoUpdate=J,mt.needsUpdate=W,mt.type=q}function St(C){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function we(C){const O=C.target;O.removeEventListener("dispose",we),nn(O)}function nn(C){hs(C),Ht.remove(C)}function hs(C){const O=Ht.get(C).programs;O!==void 0&&(O.forEach(function(J){st.releaseProgram(J)}),C.isShaderMaterial&&st.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,J,W,q,vt){O===null&&(O=jn);const Rt=q.isMesh&&q.matrixWorld.determinantAffine()<0,xt=ip(C,O,J,W,q);yt.setMaterial(W,Rt);let Tt=J.index,Dt=1;if(W.wireframe===!0){if(Tt=$.getWireframeAttribute(J),Tt===void 0)return;Dt=2}const Yt=J.drawRange,oe=J.attributes.position;let Pt=Yt.start*Dt,le=(Yt.start+Yt.count)*Dt;vt!==null&&(Pt=Math.max(Pt,vt.start*Dt),le=Math.min(le,(vt.start+vt.count)*Dt)),Tt!==null?(Pt=Math.max(Pt,0),le=Math.min(le,Tt.count)):oe!=null&&(Pt=Math.max(Pt,0),le=Math.min(le,oe.count));const Ve=le-Pt;if(Ve<0||Ve===1/0)return;pt.setup(q,W,xt,J,Tt);let Le,Ae=j;if(Tt!==null&&(Le=E.get(Tt),Ae=gt,Ae.setIndex(Le)),q.isMesh)W.wireframe===!0?(yt.setLineWidth(W.wireframeLinewidth*ei()),Ae.setMode(H.LINES)):Ae.setMode(H.TRIANGLES);else if(q.isLine){let Mn=W.linewidth;Mn===void 0&&(Mn=1),yt.setLineWidth(Mn*ei()),q.isLineSegments?Ae.setMode(H.LINES):q.isLineLoop?Ae.setMode(H.LINE_LOOP):Ae.setMode(H.LINE_STRIP)}else q.isPoints?Ae.setMode(H.POINTS):q.isSprite&&Ae.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Ae.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Mn=q._multiDrawStarts,Lt=q._multiDrawCounts,Pn=q._multiDrawCount,ge=Tt?E.get(Tt).bytesPerElement:1,Ls=Ht.get(W).currentProgram.getUniforms();for(let vn=0;vn<Pn;vn++)Ls.setValue(H,"_gl_DrawID",vn),Ae.render(Mn[vn]/ge,Lt[vn])}else if(q.isInstancedMesh)Ae.renderInstances(Pt,Ve,q.count);else if(J.isInstancedBufferGeometry){const Mn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Lt=Math.min(J.instanceCount,Mn);Ae.renderInstances(Pt,Ve,Lt)}else Ae.render(Pt,Ve)};function Lh(C,O,J,W){R!==null&&C.isNodeMaterial&&R.setObject(W,C),Ze===!0&&nt.setState(C,J,!1),C.transparent===!0&&C.side===Te&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,Ga(C,O,W),C.side=Ss,C.needsUpdate=!0,Ga(C,O,W),C.side=Te):Ga(C,O,W)}this.compile=function(C,O,J=null){J===null&&(J=C),R!==null&&R.renderStart(C,O,J),T=et.get(J),T.init(O),S.push(T),J.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),C!==J&&C.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),Bn=this.localClippingEnabled,Ze=nt.init(this.clippingPlanes,Bn),Ze===!0&&nt.setGlobalState(this.clippingPlanes,O),R!==null&&mt.render(T.state.shadowsArray,J,O);const W=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const vt=q.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){const xt=vt[Rt];Lh(xt,J,O,q),W.add(xt)}else Lh(vt,J,O,q),W.add(vt)}),T=S.pop(),R!==null&&R.renderEnd(),W},this.compileAsync=function(C,O,J=null){const W=this.compile(C,O,J);return new Promise(q=>{function vt(){if(W.forEach(function(Rt){const Tt=Ht.get(Rt).currentProgram;(Tt===void 0||Tt.isReady())&&W.delete(Rt)}),W.size===0){q(C);return}setTimeout(vt,10)}Ne.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ko=null;function ep(C){Ko&&Ko(C)}function Ih(){Ps.stop()}function Dh(){Ps.start()}const Ps=new hd;Ps.setAnimationLoop(ep),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(C){Ko=C,ct.setAnimationLoop(C),C===null?Ps.stop():Ps.start()},ct.addEventListener("sessionstart",Ih),ct.addEventListener("sessionend",Dh),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;R!==null&&R.renderStart(C,O);const J=ct.enabled===!0&&ct.isPresenting===!0,W=D!==null&&(X===null||J)&&D.begin(L,X);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(L,C,O,X),T=et.get(C,S.length),T.init(O),T.state.textureUnits=Xt.getTextureUnits(),S.push(T),Fe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?hn.setFromArrayCamera(O):ee.setFromProjectionMatrix(Fe,bi,O.reversedDepth),Bn=this.localClippingEnabled,Ze=nt.init(this.clippingPlanes,Bn),A=Mt.get(C,v.length),A.init(),v.push(A),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Rt=L.xr.getDepthSensingMesh();Rt!==null&&Jo(Rt,O,-1/0,L.sortObjects)}Jo(C,O,0,L.sortObjects),A.finish(),R!==null&&R.updateLights(T.state.lightsArray),L.sortObjects===!0&&A.sort(Gt,De),ti=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ti&&U.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&nt.beginShadows();const q=T.state.shadowsArray;if(mt.render(q,C,O),Ze===!0&&nt.endShadows(),(W&&D.hasRenderPass())===!1){const Rt=A.opaque,xt=A.transmissive;if(T.setupLights(),O.isArrayCamera){const Tt=O.cameras;if(xt.length>0)for(let Dt=0,Yt=Tt.length;Dt<Yt;Dt++){const oe=Tt[Dt];Nh(Rt,xt,C,oe)}ti&&U.render(C);for(let Dt=0,Yt=Tt.length;Dt<Yt;Dt++){const oe=Tt[Dt];kh(A,C,oe,oe.viewport)}}else xt.length>0&&Nh(Rt,xt,C,O),ti&&U.render(C),kh(A,C,O)}X!==null&&B===0&&(Xt.updateMultisampleRenderTarget(X),Xt.updateRenderTargetMipmap(X)),W&&D.end(L),C.isScene===!0&&C.onAfterRender(L,C,O),pt.resetDefaultState(),G=-1,K=null,S.pop(),S.length>0?(T=S[S.length-1],Xt.setTextureUnits(T.state.textureUnits),Ze===!0&&nt.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,R!==null&&R.renderEnd()};function Jo(C,O,J,W){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){const Rt=O.isArrayCamera?hn:ee;if(!C.frustumCulled||C.intersectsFrustum(Rt)){W&&en.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Fe);const xt=ot.update(C),Tt=C.material;Tt.visible&&A.push(C,xt,Tt,J,en.z,null,O)}}else if(C.isMesh||C.isLine||C.isPoints){const Rt=O.isArrayCamera?hn:ee;if(!C.frustumCulled||C.intersectsFrustum(Rt)){const xt=ot.update(C),Tt=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),en.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),en.copy(xt.boundingSphere.center)),en.applyMatrix4(C.matrixWorld).applyMatrix4(Fe)),Array.isArray(Tt)){const Dt=xt.groups;for(let Yt=0,oe=Dt.length;Yt<oe;Yt++){const Pt=Dt[Yt],le=Tt[Pt.materialIndex];le&&le.visible&&A.push(C,xt,le,J,en.z,Pt,O)}}else Tt.visible&&A.push(C,xt,Tt,J,en.z,null,O)}}}const vt=C.children;for(let Rt=0,xt=vt.length;Rt<xt;Rt++)Jo(vt[Rt],O,J,W)}function kh(C,O,J,W){const{opaque:q,transmissive:vt,transparent:Rt}=C;T.setupLightsView(J),Ze===!0&&nt.setGlobalState(L.clippingPlanes,J),W&&yt.viewport(tt.copy(W)),q.length>0&&_r(q,O,J),vt.length>0&&_r(vt,O,J),Rt.length>0&&_r(Rt,O,J),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Nh(C,O,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){const Pt=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new zn(1,1,{generateMipmaps:!0,type:Pt?On:Jn,minFilter:is,samples:Math.max(4,Ue.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const vt=T.state.transmissionRenderTarget[W.id],Rt=W.viewport||tt;vt.setSize(Rt.z*L.transmissionResolutionScale,Rt.w*L.transmissionResolutionScale);const xt=L.getRenderTarget(),Tt=L.getActiveCubeFace(),Dt=L.getActiveMipmapLevel();L.setRenderTarget(vt),L.getClearColor(Q),ft=L.getClearAlpha(),ft<1&&L.setClearColor(16777215,.5),L.clear(),ti&&U.render(J);const Yt=L.toneMapping;L.toneMapping=ss;const oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),Ze===!0&&nt.setGlobalState(L.clippingPlanes,W),_r(C,J,W),Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let le=0,Ve=O.length;le<Ve;le++){const Le=O[le],{object:Ae,geometry:Mn,material:Lt,group:Pn}=Le;if(Lt.side===Te&&Ae.layers.test(W.layers)){const ge=Lt.side;Lt.side=An,Lt.needsUpdate=!0,Uh(Ae,J,W,Mn,Lt,Pn),Lt.side=ge,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt))}L.setRenderTarget(xt,Tt,Dt),L.setClearColor(Q,ft),oe!==void 0&&(W.viewport=oe),L.toneMapping=Yt}function _r(C,O,J){const W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,vt=C.length;q<vt;q++){const Rt=C[q],{object:xt,geometry:Tt,group:Dt}=Rt;let Yt=Rt.material;Yt.allowOverride===!0&&W!==null&&(Yt=W),xt.layers.test(J.layers)&&Uh(xt,O,J,Tt,Yt,Dt)}}function Uh(C,O,J,W,q,vt){R!==null&&q.isNodeMaterial&&R.setObject(C,q),C.onBeforeRender(L,O,J,W,q,vt),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(L,O,J,W,C,vt),q.transparent===!0&&q.side===Te&&q.forceSinglePass===!1?(q.side=An,q.needsUpdate=!0,L.renderBufferDirect(J,O,W,q,C,vt),q.side=Ss,q.needsUpdate=!0,L.renderBufferDirect(J,O,W,q,C,vt),q.side=Te):L.renderBufferDirect(J,O,W,q,C,vt),C.onAfterRender(L,O,J,W,q,vt)}function Fh(C){let O=0;for(const J of C)J.texture!==null&&O++;return O}function Ga(C,O,J){O.isScene!==!0&&(O=jn);const W=Ht.get(C),q=T.state.lights,vt=T.state.shadowsArray,Rt=q.state.version,xt=st.getParameters(C,q.state,vt,O,J,T.state.lightProbeGridArray),Tt=st.getProgramCacheKey(xt);let Dt=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;const Yt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=N.get(C.envMap||W.environment,Yt),W.envMapRotation=W.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Dt===void 0&&(C.addEventListener("dispose",we),Dt=new Map,W.programs=Dt,W.programVariants=new Map);let oe=Dt.get(Tt);if(oe!==void 0){if(W.currentProgram===oe&&W.lightsStateVersion===Rt)return zh(C,xt),oe}else xt.uniforms=st.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,J,xt),C.onBeforeCompile(xt,L),oe=st.acquireProgram(xt,Tt),Dt.set(Tt,oe),W.uniforms=xt.uniforms;const Pt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pt.clippingPlanes=nt.uniform),zh(C,xt),W.needsLights=ap(C),W.lightsStateVersion=Rt,W.needsLights&&(Pt.ambientLightColor.value=q.state.ambient,Pt.lightProbe.value=q.state.probe,Pt.sunLights.value=q.state.sun,Pt.sunLightShadows.value=q.state.sunShadow,Pt.directionalLights.value=q.state.directional,Pt.directionalLightShadows.value=q.state.directionalShadow,Pt.spotLights.value=q.state.spot,Pt.spotLightShadows.value=q.state.spotShadow,Pt.rectAreaLights.value=q.state.rectArea,Pt.ltc_1.value=q.state.rectAreaLTC1,Pt.ltc_2.value=q.state.rectAreaLTC2,Pt.pointLights.value=q.state.point,Pt.pointLightShadows.value=q.state.pointShadow,Pt.hemisphereLights.value=q.state.hemi,Pt.sunShadowMatrix.value=q.state.sunShadowMatrix,Pt.sunShadowCascade.value=q.state.sunShadowCascade,Pt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pt.spotLightMatrix.value=q.state.spotLightMatrix,Pt.spotLightMap.value=q.state.spotLightMap,Pt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Fh(T.state.lightProbeGridArray),W.currentProgram=oe,W.uniformsList=null,oe}function np(C,O,J,W,q){const vt=Ht.get(C),Rt=vt.currentProgram.id+","+W+","+q;let xt=vt.programVariants.get(Rt);return xt===void 0?(xt=Ga(C,O,J),vt.programVariants.set(Rt,xt)):(vt.currentProgram=xt,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=q),xt}function Oh(C){if(C.uniformsList===null){const O=C.currentProgram.getUniforms();C.uniformsList=yo.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function zh(C,O){const J=Ht.get(C);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function ip(C,O,J,W,q){O.isScene!==!0&&(O=jn),Xt.resetTextureUnits();const vt=O.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,xt=X===null?L.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ce.workingColorSpace,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Dt=N.get(W.envMap||Rt,Tt),Yt=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,oe=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!J.morphAttributes.position,le=!!J.morphAttributes.normal,Ve=!!J.morphAttributes.color;let Le=ss;W.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Le=L.toneMapping);const Ae=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Mn=Ae!==void 0?Ae.length:0,Lt=Ht.get(W),Pn=T.state.lights;if(Ze===!0&&(Bn===!0||C!==K)){const Oe=C===K&&W.id===G;nt.setState(W,C,Oe)}let ge=!1,Ls=!1;W.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Pn.state.version||q.isBatchedMesh&&Lt.batching===!1||!q.isBatchedMesh&&Lt.batching===!0||q.isBatchedMesh&&Lt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Lt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Lt.instancing===!1||!q.isInstancedMesh&&Lt.instancing===!0||q.isSkinnedMesh&&Lt.skinning===!1||!q.isSkinnedMesh&&Lt.skinning===!0||q.isInstancedMesh&&Lt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Lt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Lt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Lt.instancingMorph===!1&&q.morphTexture!==null||Lt.envMap!==Dt||W.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==nt.numPlanes||Lt.numIntersection!==nt.numIntersection)||Lt.vertexAlphas!==Yt||Lt.vertexTangents!==oe||Lt.morphTargets!==Pt||Lt.morphNormals!==le||Lt.morphColors!==Ve||Lt.morphTargetsCount!==Mn||Lt.numLightProbeGrids!==Fh(T.state.lightProbeGridArray)?ge=!0:(Lt.outputColorSpace!==xt||Lt.toneMapping!==Le)&&(Ls=!0):(ge=!0,Lt.__version=W.version);let vn=Lt.currentProgram;(ge===!0||Ls===!0)&&(vn=Ls===!0?np(W,O,q,xt,Le):Ga(W,O,q),R&&W.isNodeMaterial&&R.onUpdateProgram(W,vn,Lt));let yr=!1,us=!1,Is=!1;const ue=vn.getUniforms(),un=Lt.uniforms;if(yt.useProgram(vn.program)&&(yr=!0,us=!0,Is=!0),W.id!==G&&(G=W.id,us=!0),yr||K!==C){yt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ue.setValue(H,"projectionMatrix",C.projectionMatrix),ue.setValue(H,"viewMatrix",C.matrixWorldInverse);const sn=ue.map.cameraPosition;sn!==void 0&&sn.setValue(H,Ci.setFromMatrixPosition(C.matrixWorld)),Ue.logarithmicDepthBuffer&&ue.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ue.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,us=!0,Is=!0)}if(Lt.needsLights&&(Pn.state.sunShadowMap.length>0&&ue.setValue(H,"sunShadowMap",Pn.state.sunShadowMap,Xt),Pn.state.directionalShadowMap.length>0&&ue.setValue(H,"directionalShadowMap",Pn.state.directionalShadowMap,Xt),Pn.state.spotShadowMap.length>0&&ue.setValue(H,"spotShadowMap",Pn.state.spotShadowMap,Xt),Pn.state.pointShadowMap.length>0&&ue.setValue(H,"pointShadowMap",Pn.state.pointShadowMap,Xt)),q.isSkinnedMesh){ue.setOptional(H,q,"bindMatrix"),ue.setOptional(H,q,"bindMatrixInverse");const Oe=q.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ue.setValue(H,"boneTexture",Oe.boneTexture,Xt))}q.isBatchedMesh&&(ue.setOptional(H,q,"batchingTexture"),ue.setValue(H,"batchingTexture",q._matricesTexture,Xt),ue.setOptional(H,q,"batchingIdTexture"),ue.setValue(H,"batchingIdTexture",q._indirectTexture,Xt),ue.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&ue.setValue(H,"batchingColorTexture",q._colorsTexture,Xt));const di=J.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&it.update(q,J,vn),(us||Lt.receiveShadow!==q.receiveShadow)&&(Lt.receiveShadow=q.receiveShadow,ue.setValue(H,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(un.envMapIntensity.value=O.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=sv()),us){if(ue.setValue(H,"toneMappingExposure",L.toneMappingExposure),Lt.needsLights&&sp(un,Is),vt&&W.fog===!0&&dt.refreshFogUniforms(un,vt),dt.refreshMaterialUniforms(un,W,lt,Ut,T.state.transmissionRenderTarget[C.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){const Oe=y;let sn=0;for(const Xi of T.state.lightProbeGridArray)Xi.texture!==null&&(Oe.textures[sn]=Xi.texture,Oe.min[sn]=Xi.boundingBox.min,Oe.max[sn]=Xi.boundingBox.max,Oe.resolution[sn]=Xi.resolution,sn++);for(const Xi in Oe)Oe[Xi].length=sn;un.probesSH.value=Oe.textures,un.probesMin.value=Oe.min,un.probesMax.value=Oe.max,un.probesResolution.value=Oe.resolution}yo.upload(H,Oh(Lt),un,Xt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(yo.upload(H,Oh(Lt),un,Xt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ue.setValue(H,"center",q.center),ue.setValue(H,"modelViewMatrix",q.modelViewMatrix),ue.setValue(H,"normalMatrix",q.normalMatrix),ue.setValue(H,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){const Oe=W.uniformsGroups;for(let sn=0,Xi=Oe.length;sn<Xi;sn++){const Hh=Oe[sn];kt.update(Hh,vn),kt.bind(Hh,vn)}}return vn}function sp(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function ap(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(C,O,J){const W=Ht.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ht.get(C.texture).__webglTexture=O,Ht.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){const J=Ht.get(C);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,J=0){X=C,F=O,B=J;let W=null,q=!1,vt=!1;if(C){const xt=Ht.get(C);if(xt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(H.FRAMEBUFFER,xt.__webglFramebuffer),tt.copy(C.viewport),bt.copy(C.scissor),Ct=C.scissorTest,yt.viewport(tt),yt.scissor(bt),yt.setScissorTest(Ct),G=-1;return}else if(xt.__webglFramebuffer===void 0)Xt.setupRenderTarget(C);else if(xt.__hasExternalTextures)Xt.rebindTextures(C,Ht.get(C.texture).__webglTexture,Ht.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Yt=C.depthTexture;if(xt.__boundDepthTexture!==Yt){if(Yt!==null&&Ht.has(Yt)&&(C.width!==Yt.image.width||C.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(C)}}const Tt=C.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);const Dt=Ht.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Dt[O])?W=Dt[O][J]:W=Dt[O],q=!0):C.samples>0&&Xt.useMultisampledRTT(C)===!1?W=Ht.get(C).__webglMultisampledFramebuffer:Array.isArray(Dt)?W=Dt[J]:W=Dt,tt.copy(C.viewport),bt.copy(C.scissor),Ct=C.scissorTest}else tt.copy(zt).multiplyScalar(lt).floor(),bt.copy(pe).multiplyScalar(lt).floor(),Ct=me;if(J!==0&&(W=I),yt.bindFramebuffer(H.FRAMEBUFFER,W)&&yt.drawBuffers(C,W),yt.viewport(tt),yt.scissor(bt),yt.setScissorTest(Ct),q){const xt=Ht.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt.__webglTexture,J)}else if(vt){const xt=O;for(let Tt=0;Tt<C.textures.length;Tt++){const Dt=Ht.get(C.textures[Tt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Tt,Dt.__webglTexture,J,xt)}}else if(C!==null&&J!==0){const xt=Ht.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xt.__webglTexture,J)}G=-1};function Bh(C){const O=Ht.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=Ue.textureFormatReadable(C.format),O.__typeReadable=Ue.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,J,W,q,vt,Rt,xt=0){if(!(C&&C.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){yt.bindFramebuffer(H.FRAMEBUFFER,Tt);try{const Dt=C.textures[xt],Yt=Dt.format,oe=Dt.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+xt);const Pt=Bh(Dt);if(Pt.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-W&&J>=0&&J<=C.height-q&&H.readPixels(O,J,W,q,ht.convert(Yt),ht.convert(oe),vt)}finally{const Dt=X!==null?Ht.get(X).__webglFramebuffer:null;yt.bindFramebuffer(H.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(C,O,J,W,q,vt,Rt,xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(O>=0&&O<=C.width-W&&J>=0&&J<=C.height-q){yt.bindFramebuffer(H.FRAMEBUFFER,Tt);const Dt=C.textures[xt],Yt=Dt.format,oe=Dt.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+xt);const Pt=Bh(Dt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const le=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,le),H.bufferData(H.PIXEL_PACK_BUFFER,vt.byteLength,H.STREAM_READ),H.readPixels(O,J,W,q,ht.convert(Yt),ht.convert(oe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Ve=X!==null?Ht.get(X).__webglFramebuffer:null;yt.bindFramebuffer(H.FRAMEBUFFER,Ve);const Le=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await f0(H,Le,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,le),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,vt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(le),H.deleteSync(Le),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,J=0){const W=Math.pow(2,-J),q=Math.floor(C.image.width*W),vt=Math.floor(C.image.height*W),Rt=O!==null?O.x:0,xt=O!==null?O.y:0;Xt.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Rt,xt,q,vt),yt.unbindTexture()},this.copyTextureToTexture=function(C,O,J=null,W=null,q=0,vt=0){let Rt,xt,Tt,Dt,Yt,oe,Pt,le,Ve;const Le=C.isCompressedTexture?C.mipmaps[vt]:C.image;if(J!==null)Rt=J.max.x-J.min.x,xt=J.max.y-J.min.y,Tt=J.isBox3?J.max.z-J.min.z:1,Dt=J.min.x,Yt=J.min.y,oe=J.isBox3?J.min.z:0;else{const ue=Math.pow(2,-q);Rt=Math.floor(Le.width*ue),xt=Math.floor(Le.height*ue),C.isDataArrayTexture?Tt=Le.depth:C.isData3DTexture?Tt=Math.floor(Le.depth*ue):Tt=1,Dt=0,Yt=0,oe=0}W!==null?(Pt=W.x,le=W.y,Ve=W.z):(Pt=0,le=0,Ve=0);const Ae=ht.convert(O.format),Mn=ht.convert(O.type);let Lt;O.isData3DTexture?(Xt.setTexture3D(O,0),Lt=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xt.setTexture2DArray(O,0),Lt=H.TEXTURE_2D_ARRAY):(Xt.setTexture2D(O,0),Lt=H.TEXTURE_2D),yt.activeTexture(H.TEXTURE0),yt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),yt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),yt.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);const Pn=yt.getParameter(H.UNPACK_ROW_LENGTH),ge=yt.getParameter(H.UNPACK_IMAGE_HEIGHT),Ls=yt.getParameter(H.UNPACK_SKIP_PIXELS),vn=yt.getParameter(H.UNPACK_SKIP_ROWS),yr=yt.getParameter(H.UNPACK_SKIP_IMAGES);yt.pixelStorei(H.UNPACK_ROW_LENGTH,Le.width),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Le.height),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,Dt),yt.pixelStorei(H.UNPACK_SKIP_ROWS,Yt),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,oe);const us=C.isDataArrayTexture||C.isData3DTexture,Is=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){const ue=Ht.get(C),un=Ht.get(O),di=Ht.get(ue.__renderTarget),Oe=Ht.get(un.__renderTarget);yt.bindFramebuffer(H.READ_FRAMEBUFFER,di.__webglFramebuffer),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let sn=0;sn<Tt;sn++)us&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ht.get(C).__webglTexture,q,oe+sn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ht.get(O).__webglTexture,vt,Ve+sn)),H.blitFramebuffer(Dt,Yt,Dt+Rt,Yt+xt,Pt,le,Pt+Rt,le+xt,H.DEPTH_BUFFER_BIT,H.NEAREST);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||Ht.has(C)){const ue=Ht.get(C),un=Ht.get(O);yt.bindFramebuffer(H.READ_FRAMEBUFFER,P),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let di=0;di<Tt;di++)us?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ue.__webglTexture,q,oe+di):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ue.__webglTexture,q),Is?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,un.__webglTexture,vt,Ve+di):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,un.__webglTexture,vt),q!==0?H.blitFramebuffer(Dt,Yt,Dt+Rt,Yt+xt,Pt,le,Pt+Rt,le+xt,H.COLOR_BUFFER_BIT,H.NEAREST):Is?H.copyTexSubImage3D(Lt,vt,Pt,le,Ve+di,Dt,Yt,Rt,xt):H.copyTexSubImage2D(Lt,vt,Pt,le,Dt,Yt,Rt,xt);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Is?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Lt,vt,Pt,le,Ve,Rt,xt,Tt,Ae,Mn,Le.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Lt,vt,Pt,le,Ve,Rt,xt,Tt,Ae,Le.data):H.texSubImage3D(Lt,vt,Pt,le,Ve,Rt,xt,Tt,Ae,Mn,Le):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,vt,Pt,le,Rt,xt,Ae,Mn,Le.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,vt,Pt,le,Le.width,Le.height,Ae,Le.data):H.texSubImage2D(H.TEXTURE_2D,vt,Pt,le,Rt,xt,Ae,Mn,Le);yt.pixelStorei(H.UNPACK_ROW_LENGTH,Pn),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ge),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ls),yt.pixelStorei(H.UNPACK_SKIP_ROWS,vn),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,yr),vt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Lt),yt.unbindTexture()},this.initRenderTarget=function(C){Ht.get(C).__webglFramebuffer===void 0&&Xt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xt.setTextureCube(C,0):C.isData3DTexture?Xt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xt.setTexture2DArray(C,0):Xt.setTexture2D(C,0),yt.unbindTexture()},this.resetState=function(){F=0,B=0,X=null,yt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}function av(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},l=s[0].morphTargetsRelative,o=new Be;o.morphTargetsRelative=l;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}o.setIndex(u)}for(const h in a){const u=Vu(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<r[h].length;++x)d.push(r[h][x][f]);const p=Vu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function Vu(s){let t,e,n,i=-1,a=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),l=new Rn(r,e,n);let o=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=o/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const x=h.getComponent(f,p);l.setComponent(f+u,p,x)}}else r.set(h.array,o);o+=h.count*e}return i!==void 0&&(l.gpuType=i),l}function rv(s,t={}){const e=new sm({color:1710618,emissive:16777215,emissiveIntensity:s,roughness:.45,metalness:.3,...t});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      #if defined( USE_INSTANCING_COLOR ) || defined( USE_COLOR )
        totalEmissiveRadiance *= vColor.rgb;
      #endif`)},e}const ko={uPlayer:{value:new z},uCam:{value:new z}};function vh(s,t,e=0,n=.98,i=0){s.uniforms.uPlayer=ko.uPlayer,s.uniforms.uCam=ko.uCam,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)}class na{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ov=new xh(-1,1,1,-1,0,1);class lv extends Be{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}}const cv=new lv;class Xo{constructor(t){this._mesh=new Re(cv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ov)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const sr=Y.thirdPerson.retro;$t.lights_lambert_pars_fragment=`float brush = 0.0;
`+$t.lights_lambert_pars_fragment.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float lean = dot( geometryNormal, directLight.direction ) + brush;
  float dotNL = 0.6 * smoothstep( 0.1, 0.16, lean ) + 0.4 * smoothstep( 0.52, 0.6, lean );`);$t.fog_fragment=$t.fog_fragment.replace("gl_FragColor.rgb = mix",`fogFactor = min( fogFactor, ${sr.haze.toFixed(2)} );
	gl_FragColor.rgb = mix`);const Vt=64,Kt={cloth:0,hide:1,fur:2,bone:3,metal:4,bark:5,brick:6,rock:7,leaves:8,grass:9,sand:10,dirt:11,scales:12},Wu=13;function hv(s){let t=s;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}const vi=(s,t)=>(t%Vt+Vt)%Vt*Vt+(s%Vt+Vt)%Vt;function bn(s,t){const e=Array.from({length:t*t},s),n=(i,a)=>e[a%t*t+i%t];return(i,a)=>{const r=(i%Vt+Vt)%Vt/Vt*t,l=(a%Vt+Vt)%Vt/Vt*t,o=Math.floor(r),c=Math.floor(l),h=r-o,u=l-c;return(n(o,c)*(1-h)+n(o+1,c)*h)*(1-u)+(n(o,c+1)*(1-h)+n(o+1,c+1)*h)*u}}function Qa(s,t,e,n){let i=t()*Vt,a=t()*Vt,r=t()*6.28;for(let l=0;l<e;l++){s[vi(Math.floor(i),Math.floor(a))]=n;const o=vi(Math.floor(i),Math.floor(a)+1);s[o]>n+.1&&(s[o]=Math.max(s[o],1.14)),r+=(t()-.5)*1.3,i+=Math.cos(r),a+=Math.sin(r)}}const uv=[(s,t)=>{const e=bn(t,5);qn(s,(n,i)=>.86+e(n*2,i)*.28+((n+i)%2?.05:-.05)+(i%8===0?-.1:0))},(s,t)=>{const e=bn(t,6),n=bn(t,21);qn(s,(i,a)=>.66+e(i,a)*.42+n(i,a)*.26);for(let i=0;i<80;i++)s[vi(Math.floor(t()*Vt),Math.floor(t()*Vt))]=.58;for(let i=0;i<7;i++)Qa(s,t,16,.62)},(s,t)=>{const e=bn(t,5);qn(s,(n,i)=>.8+e(n,i)*.26);for(let n=0;n<420;n++){const i=Math.floor(t()*Vt),a=Math.floor(t()*Vt),r=t()<.5?.66:1.24,l=3+Math.floor(t()*4);for(let o=0;o<l;o++)s[vi(i+(o>l/2?1:0),a-o)]=r}},(s,t)=>{const e=bn(t,6);qn(s,(n,i)=>.86+e(n,i)*.24);for(let n=0;n<7;n++)Qa(s,t,14,.52);for(let n=0;n<26;n++)s[vi(Math.floor(t()*Vt),Math.floor(t()*Vt))]=.62},(s,t)=>{const e=bn(t,7);qn(s,(n,i)=>{const a=n%16,r=i%16;return a===0||r===0?.55:a===1||r===15?1.28:(a===3||a===13)&&(r===3||r===13)?1.42:.86+e(n,i)*.24});for(let n=0;n<22;n++){const i=Math.floor(t()*Vt),a=Math.floor(t()*Vt);for(let r=0;r<4;r++)s[vi(i+r,a-r)]=1.24}},(s,t)=>{const e=bn(t,4),n=bn(t,16);qn(s,(i,a)=>{const r=Math.floor(i+e(i,a)*7)%7;return(r===0?.55:r===1?.8:r===4?1.24:1)+(n(i*2,a*.5)-.5)*.2});for(let i=0;i<5;i++)Rl(s,t()*Vt,t()*Vt,2.4,.5)},(s,t)=>{const e=bn(t,9),n=Array.from({length:16},()=>.84+t()*.3);qn(s,(i,a)=>{const r=Math.floor(a/16),l=(i+r%2*16)%32,o=a%16;return l<2||o<2?.52:n[(r*4+Math.floor((i+r%2*16)%Vt/32))%16]+(o===15?.2:o===2?-.14:0)+(e(i,a)-.5)*.24});for(let i=0;i<5;i++)Qa(s,t,12,.58)},(s,t)=>{const e=bn(t,5),n=bn(t,13);qn(s,(i,a)=>.68+Math.floor((e(i,a)*.65+n(i,a)*.35)*5)*.16);for(let i=0;i<9;i++)Qa(s,t,22,.54)},(s,t)=>{qn(s,()=>.7);for(let e=0;e<340;e++){const n=Math.floor(t()*Vt),i=Math.floor(t()*Vt),a=.82+t()*.5;for(let r=0;r<4;r++)s[vi(n+r,i-r)]=a,s[vi(n-r,i-r)]=a*.92}},(s,t)=>{const e=bn(t,6);qn(s,(n,i)=>.84+e(n,i)*.24);for(let n=0;n<230;n++){const i=Math.floor(t()*Vt),a=Math.floor(t()*Vt),r=t()<.45?.72:1.22,l=t()<.5?1:-1;for(let o=0;o<3;o++)s[vi(i+(o===2?l:0),a+o)]=r}},(s,t)=>{const e=bn(t,4);qn(s,(n,i)=>{const a=Math.floor(i+e(n,i)*14)%8;return a===0?.82:a===1?.92:a===4?1.12:1.02});for(let n=0;n<90;n++)s[vi(Math.floor(t()*Vt),Math.floor(t()*Vt))]=t()<.5?.76:1.2},(s,t)=>{const e=bn(t,7),n=bn(t,17);qn(s,(i,a)=>.76+e(i,a)*.26+n(i,a)*.2);for(let i=0;i<26;i++){const a=t()*Vt,r=t()*Vt;Rl(s,a,r+1,1.6,.6),Rl(s,a,r,1.3,1.26)}for(let i=0;i<6;i++)Qa(s,t,20,.6)},(s,t)=>{const e=bn(t,6);qn(s,(n,i)=>{const a=Math.floor(i/8),r=(n+a%2*4)%8-3.5,l=i%8;return(Math.abs(r)+(l<4?4-l:0)*.9>4?.56:l>5?1.24:.96)+(e(n,i)-.5)*.24})}];function qn(s,t){for(let e=0;e<Vt;e++)for(let n=0;n<Vt;n++)s[e*Vt+n]=t(n,e)}function Rl(s,t,e,n,i){for(let a=-3;a<=3;a++)for(let r=-3;r<=3;r++)r*r+a*a<=n*n&&(s[vi(Math.floor(t)+r,Math.floor(e)+a)]=i)}let Pl=null;function fv(){if(Pl)return Pl;const s=new Uint8Array(Vt*Vt*Wu*4);uv.forEach((e,n)=>{const i=new Float32Array(Vt*Vt);e(i,hv(n*7919+17));let a=0;for(const l of i)a+=l;const r=a/i.length;for(let l=0;l<i.length;l++){const o=Math.round(i[l]/r*9)/9,c=(n*Vt*Vt+l)*4,h=(o-1)*.12;s[c]=Math.min(255,Math.max(0,(o+h)*127.5)),s[c+1]=Math.min(255,Math.max(0,o*127.5)),s[c+2]=Math.min(255,Math.max(0,(o-h)*127.5)),s[c+3]=255}});const t=new fh(s,Vt,Vt,Wu);return t.wrapS=t.wrapT=To,t.magFilter=Un,t.minFilter=is,t.generateMipmaps=!0,t.needsUpdate=!0,Pl=t,t}function ki(s,t){const e=t.texel??sr.texel,n=t.space??"model",i=s.onBeforeCompile;s.onBeforeCompile=(r,l)=>{i.call(s,r,l),r.uniforms.uSkins={value:fv()};const o=n==="world"?"(modelMatrix * vec4(position, 1.0)).xyz":n==="sized"?"position * vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz))":"position";r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSkinAt;
varying float vSkin;
${t.skin==="model"?"attribute float skin;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSkinAt = ${o};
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
        #include <opaque_fragment>`))};const a=JSON.stringify([t.skin,e,n,t.top??null,t.gain??1,t.rim??0,i.toString()]);return s.customProgramCacheKey=()=>a,s}class dv extends Tn{constructor(){super({side:Te,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new ut},uAge:{value:0},uSize:{value:100},uSeed:{value:0},uFill:{value:.7}},vertexShader:"varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
        }`})}}class pv extends na{constructor(){super();b(this,"quad");b(this,"mat",new Tn({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse;
      varying vec2 vUv;
      void main() {
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        float l = dot(c, vec3(0.3, 0.59, 0.11));
        c = mix(vec3(l), c, ${sr.saturation.toFixed(2)});
        c = (c - 0.5) * ${sr.contrast.toFixed(2)} + 0.5;
        vec2 e = vUv - 0.5;
        c *= 1.0 - dot(e, e) * ${sr.vignette.toFixed(2)};
        gl_FragColor = vec4(c, 1.0);
      }`,depthTest:!1,depthWrite:!1}));this.quad=new Xo(this.mat)}render(e,n,i){this.mat.uniforms.tDiffuse.value=i.texture,e.setRenderTarget(this.renderToScreen?null:n),this.quad.render(e)}}function mv(s){const t=i=>new ut(i),e=new Tn({side:An,depthWrite:!1,depthTest:!1,uniforms:{uLow:{value:t(s.sky)},uTop:{value:t(s.top)},uCloud:{value:t(s.cloud)},uOrb:{value:t(s.orb)},uClouds:{value:s.clouds},uStars:{value:s.stars},uOrbSize:{value:s.orbSize},uTime:{value:0}},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),n=new Re(new Ba(3e3,24,16),e);return n.renderOrder=-10,n.frustumCulled=!1,n.onBeforeRender=(i,a,r)=>{n.position.setFromMatrixPosition(r.matrixWorld),n.updateMatrixWorld(),n.modelViewMatrix.multiplyMatrices(r.matrixWorldInverse,n.matrixWorld),e.uniforms.uTime.value=performance.now()/1e3},n}const bd=Y.thirdPerson.retro.modelTexel,Os={h:0,s:0,l:0};function gv(s){return s.getHSL(Os,Vn),Os.l>.62&&Os.s<.75&&Os.h>.05&&Os.h<.2?Kt.bone:Os.s<.2&&Os.l>.22?Kt.metal:Kt.hide}function ui(s,t,e){for(const n of Array.isArray(s)?s:[s]){const i=n.attributes.skin;for(let a=0;a<i.count;a++)(e===void 0||i.getX(a)===e)&&i.setX(a,t)}return s}function V(s,t,e,n,i,a=0,r=0,l=0){const o=s.index?s.toNonIndexed():s;o.rotateX(a),o.rotateY(r),o.rotateZ(l),o.translate(e,n,i);const c=new ut(t),h=o.attributes.position.count,u=new Float32Array(h*3);o.computeBoundingBox();const{min:f,max:d}=o.boundingBox,p=Math.max(d.y-f.y,.001);for(let x=0;x<h;x++){const m=1+((o.attributes.position.getY(x)-f.y)/p-.55)*.42;u[x*3]=Math.min(1,c.r*m),u[x*3+1]=Math.min(1,c.g*m),u[x*3+2]=Math.min(1,c.b*m)}return o.attributes.normal||o.computeVertexNormals(),o.setAttribute("skin",new Rn(new Float32Array(h).fill(gv(c)),1)),o.setAttribute("color",new Rn(u,3)),o.setAttribute("limb",new Rn(new Float32Array(h*4),4)),o.deleteAttribute("uv"),o}const At=(s,t,e)=>new As(s,t,e);function _h(s){const t=s[0].length,e=[],n=h=>h.reduce((u,f)=>u.add(f),new z).divideScalar(t);for(const h of s)for(const u of h)e.push(u.x,u.y,u.z);const i=s.length*t;e.push(...n(s[0]).toArray(),...n(s[s.length-1]).toArray());const a=[];for(let h=0;h<s.length-1;h++)for(let u=0;u<t;u++){const f=h*t+u,d=h*t+(u+1)%t;a.push(f,d,f+t,d,d+t,f+t)}const r=(s.length-1)*t;for(let h=0;h<t;h++){const u=(h+1)%t;a.push(i,u,h,i+1,r+h,r+u)}let l=0;const o=h=>new z(e[h*3],e[h*3+1],e[h*3+2]);for(let h=0;h<a.length;h+=3)l+=o(a[h]).dot(o(a[h+1]).cross(o(a[h+2])));if(l<0)for(let h=0;h<a.length;h+=3)[a[h],a[h+1]]=[a[h+1],a[h]];const c=new Be;return c.setAttribute("position",new Qt(e,3)),c.setAttribute("uv",new Qt(new Float32Array(e.length/3*2),2)),c.setIndex(a),c.computeVertexNormals(),c}function Mr(s,t,e,n=2.3,i=0){const a=Math.max(s,t,e),r=a<5?6:a<13?7:a<24?10:a<30?11:16,l=a<5?3:a<13?5:a<24?6:a<30?7:10,o=[];for(let c=0;c<l;c++){const h=(c+.35)/(l-.3)*Math.PI;o.push(Array.from({length:r},(u,f)=>{const d=f/r*Math.PI*2,p=Math.sin(h)*Math.cos(d),x=Math.cos(h),m=Math.sin(h)*Math.sin(d);let g=(Math.abs(p)**n+Math.abs(x)**n+Math.abs(m)**n)**(-1/n);return i&&(g*=1+i*Math.sin(f*2.7+c*4.1+s)*Math.cos(c*1.9+f*1.3+t)),new z(p*g*s*.5,x*g*t*.5,m*g*e*.5)}))}return _h(o)}function js(s,t){const e=Math.max(...s.map(o=>o[3])),n=t??(e<1?4:e<2.6?5:e<5?7:e<8?9:12),i=new tm(s.map(([o,c,h])=>new z(o,c,h))),a=(s.length-1)*(e<1?1:e<8?2:3),r=new z,l=[];for(let o=0;o<=a;o++){const c=o/a,h=i.getPoint(c),u=i.getTangent(c);o===0&&r.set(1,0,0).addScaledVector(u,-u.x),r.lengthSq()<.01&&r.set(0,0,1),r.addScaledVector(u,-r.dot(u)).normalize();const f=u.clone().cross(r),d=c*(s.length-1),p=Math.min(s.length-2,Math.floor(d)),x=s[p][3]+(s[p+1][3]-s[p][3])*(d-p),m=(g,M)=>Array.from({length:n},(_,y)=>g.clone().addScaledVector(r,Math.cos(y/n*Math.PI*2)*M).addScaledVector(f,Math.sin(y/n*Math.PI*2)*M));o===0&&l.push(m(h.clone().addScaledVector(u,-x*.6),x*.6)),l.push(m(h,x)),o===a&&l.push(m(h.clone().addScaledVector(u,x*.6),x*.6))}return _h(l)}function bs(s,t=2.2){const e=Math.max(...s.map(r=>r[1])),n=e<9?10:e<20?12:18,i=(s.length-1)*2,a=(r,l)=>{const o=r*(s.length-1),c=Math.min(s.length-2,Math.floor(o)),h=o-c,u=m=>s[Math.max(0,Math.min(s.length-1,m))][l]??0,[f,d,p,x]=[u(c-1),u(c),u(c+1),u(c+2)];return d+.5*h*(p-f+h*(2*f-5*d+4*p-x+h*(3*(d-p)+x-f)))};return _h(Array.from({length:i+1},(r,l)=>{const o=l/i,[c,h,u,f]=[a(o,0),Math.max(.05,a(o,1)),Math.max(.05,a(o,2)),a(o,3)];return Array.from({length:n},(d,p)=>{const x=(p+.5)/n*Math.PI*2,[m,g]=[Math.cos(x),Math.sin(x)],M=(Math.abs(m)**t+Math.abs(g)**t)**(-1/t);return new z(m*M*h,c,g*M*u+f)})}))}function Nt(s,t){const e=s.attributes.color;for(let n=0;n<e.count;n++)e.setXYZ(n,e.getX(n)*t,e.getY(n)*t,e.getZ(n)*t);return s}function He(s,t,e,n,i){for(const a of s){const r=a.attributes.limb;for(let l=0;l<r.count;l++)r.setXYZW(l,t,e,n,i)}return s}function Se(s){return av(s)}function xv(){const s=new kn({vertexColors:!0});return s.onBeforeCompile=t=>{Sd(t),vh(t,95,260,.93,.12)},ki(s,{skin:"model",texel:bd,gain:1.9,rim:1.1})}function Mv(s){const t=new te({color:s,side:An,fog:!1});return t.onBeforeCompile=e=>{Sd(e,`float size = length(instanceMatrix[0].xyz);
          float far = length((modelViewMatrix * instanceMatrix * vec4(position, 1.0)).xyz);
          transformed += normalize(normal) * clamp(far * 0.0024, 1.0, 6.0) / max(size, 0.01);`),vh(e,190,420,.93)},t}function Sd(s,t=""){s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 limb;
attribute float gait;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          ${t}
          float swing = sin(gait + limb.w) * limb.z;
          vec2 arm = transformed.yz - limb.xy;
          transformed.yz = limb.xy + vec2(arm.x * cos(swing) - arm.y * sin(swing), arm.x * sin(swing) + arm.y * cos(swing));
        }`)}function Es(s=!1,t=s?Y.thirdPerson.retro.texel:bd,e={}){return ki(new kn({vertexColors:!0}),{skin:"model",texel:t,space:s?"sized":"model",...e})}const Ll=(s,t,e=8)=>new xn(s,t,e),xi=(s,t,e,n=10)=>new ve(s,t,e,n),ri=s=>[...s(-1),...s(1)],xe=(s,t,e,n,i,a,r,l=0,o=0,c=0,h=2.3)=>V(Mr(t,e,n,h),s,i,a,r,l,o,c),ie=(s,...t)=>V(js(t),s,0,0,0),In=(s,...t)=>V(bs(t),s,0,0,0),Ni=(s,t,e,n,i,a=0)=>V(new ci(1,i/e,6,16).rotateX(Math.PI/2).scale(e,e,n),s,0,t,a),vv={ranger:{skin:"#f0c08a",tunic:"#3f6fb8",shade:"#2f5590",trim:"#e2b64a",pants:"#6b4a2b",boots:"#3a2616",gloves:"#5a3a1e",cape:"#c8402f",bulk:1,extras:()=>[In("#3e7a34",[38.5,9,7.4,-1.4],[42,7.6,6.8,-2.4],[47,7.8,7.2,-2.4],[52,7.6,7.8,-1.5],[56,5.8,6.6,-1.8],[58.6,2.6,3.6,-4.4],[59,.5,.6,-9]),ie("#8a4a20",[-4.6,51,5.6,1],[0,49,6.6,.1]),ie("#f4efe2",[7,51,1,.5],[9,56,-1,1.1],[10,62,-5,.1]),V(xi(3.6,2.8,19),"#6b4a2b",5,33,-9.5,0,0,-.35),...[-1.4,.4,2].map(s=>V(xi(.45,.45,9,5),"#f4efe2",8.4+s,44,-9.5,0,0,-.35)),ie("#6b4a2b",[-8,38,4,1],[0,30,7.4,1],[7,23,5.4,1])],left:()=>[ie("#8a5a2b",[0,-24,-3.4,.5],[0,-20,-.6,.8],[0,-11,3,1.1],[0,0,1.4,1.3],[0,11,3,1.1],[0,20,-.6,.8],[0,24,-3.4,.5]),V(xi(.25,.25,47,4),"#f4efe2",0,0,-3.4)]},knight:{skin:"#d9dde2",tunic:"#aab4c2",shade:"#8490a2",trim:"#e2b64a",pants:"#6d7888",boots:"#4c5563",gloves:"#8490a2",cape:"#2f4fa8",bulk:1.14,extras:()=>[In("#b8c2d0",[39,6.4,6.6],[43,7.6,8,.4],[49,7.9,8.4,.3],[54,6.7,7.2],[57.4,3.2,3.6],[58.4,.4,.4]),xe("#0e1118",12.4,2.6,4,0,48.6,7),ie("#e2b64a",[0,39.4,6.6,.8],[0,47,8.8,1],[0,54,7.4,1],[0,58.6,0,.9]),Nt(xe("#8fd3ff",2.4,1.3,1,-3.4,48.6,8.6),1.8),Nt(xe("#8fd3ff",2.4,1.3,1,3.4,48.6,8.6),1.8),ie("#c8402f",[0,58,1,1.4],[0,64,-2,2.8],[0,62,-10,3.4],[0,53,-14,2.4],[0,45,-13,.3]),In("#2f4fa8",[22.6,6.4,7.6],[28,5.8,7.4],[36,6.6,7.6]),xe("#e2b64a",2,9,1.4,0,31,7.6),xe("#e2b64a",7,2,1.4,0,32.6,7.6),...ri(s=>[xe("#8490a2",13,10,13,s*13,39,0,0,0,-s*.3),V(new ci(5.8,.9,6,14),"#e2b64a",s*14.2,36.6,0,Math.PI/2,0,-s*.35)])],right:()=>[V(xi(1.1,1.1,9,8),"#5a3a1e",0,0,0,Math.PI/2),xe("#e2b64a",3,3,3,0,0,-5),ie("#e2b64a",[-5.4,0,6.4,.9],[0,0,4.6,1.4],[5.4,0,6.4,.9]),V(xi(.6,2.2,32,4).scale(1,1,.34),"#dfe8f2",0,0,21,Math.PI/2)],left:()=>[V(bs([[-14,.6,1],[-8,6,1.6],[0,8.8,2],[8,9,1.8],[11,7,1.4]]),"#2f4fa8",-4.4,1,2,0,-Math.PI/2,0),ie("#e2b64a",[-5.6,-11,2,.6],[-6.8,1,2,1],[-5.8,11,2,.8]),ie("#e2b64a",[-5.4,3.5,-6,.7],[-6.8,3.5,2,1],[-5.4,3.5,10,.7]),xe("#e2b64a",4,5,5,-6.8,3.5,2)]},pyromancer:{skin:"#e8b48c",tunic:"#5a1e2e",shade:"#3f1420",trim:"#ff9a2e",pants:"#3f1420",boots:"#241014",gloves:"#241014",cape:"#7d1f1a",bulk:.9,extras:()=>[In("#5a1e2e",[3.6,14,13],[9,11.6,11],[16,9.4,8.6],[23,7.4,6.2]),Ni("#ff9a2e",4.4,14,13,1),xe("#3a1420",35,3,34,0,53,0,-.08),ie("#3a1420",[0,53,-.4,8.4],[0,60,-1.4,6],[2,67,-4,3.6],[6,70,-9,1.8],[11,67,-12,.2]),Ni("#ff9a2e",55.4,8.2,8.2,1.1,-.6),In("#c2401c",[36,6.6,3,-5],[43,7.4,5.6,-2.8],[50,7.2,6.6,-1.4]),...ri(s=>[ie("#c2401c",[s*6.2,50,2.6,2],[s*7.2,43,3.6,2.3],[s*7,36,6,1.7],[s*5.6,30,7,.2])]),Nt(xe("#ff7a1a",4,4.6,3,0,37,6.6),2)],right:()=>[ie("#4a3020",[0,-20,2,1.1],[.8,-6,2,1.3],[-.6,10,2,1.3],[0,26,2,1.7]),...[0,1,2].map(s=>{const[t,e]=[Math.cos(s*2.1),Math.sin(s*2.1)];return ie("#2a1a10",[t,26,2+e,1.2],[t*5,31,2+e*5,1],[t*3.4,38,2+e*3.4,.1])}),Nt(xe("#ff6a14",8,8,8,0,32,2),2.4),Nt(ie("#ffc23a",[0,33,2,2.6],[.6,38,2,2],[-.4,44,2,.1]),2.2)]},stormcaller:{skin:"#eac7a4",tunic:"#33347e",shade:"#24255c",trim:"#ffe14d",pants:"#24255c",boots:"#17183a",gloves:"#4a4ca8",cape:"#4a4ca8",bulk:.94,extras:()=>[In("#33347e",[3.6,13.6,12.6],[9,11.4,10.6],[16,9.4,8.6],[23,7.8,6.4]),Ni("#ffe14d",4.4,13.6,12.6,.9),In("#e9edf5",[35,7,3,-6],[42,7.8,5.6,-3.4],[49,7.6,7.2,-1.6],[54,6.6,7,-.6],[57,3.4,4,-.8],[57.8,.4,.4,-.8]),ie("#dfe4ee",[0,42,4,5],[0,36,7.4,4.8],[0,28,8.4,3],[1,20,8,.2]),...ri(s=>[ie("#ffffff",[s*.4,43.8,7.6,1],[s*4,42.6,7,1.2],[s*6.4,38.6,7,.1]),ie("#ffffff",[s*1.4,49.4,7.2,.8],[s*4.4,50.4,6.2,1],[s*7.4,52.6,4.6,.1]),ie("#4a4ca8",[s*9,38,-1,4],[s*14,40,-1,3],[s*19,45,-2,.2])]),Ni("#ffe14d",51.8,7.6,7.8,.9,-.6),Nt(xe("#8fe8ff",3,3.6,2,0,52.4,7),2.6)],right:()=>[V(xi(1.1,1.3,48,8),"#8a94a8",0,5,2),...ri(s=>[ie("#ffe14d",[0,26,2,1.3],[s*6,30,2,1.3],[s*6.4,37,2,1],[s*2.6,43,2,.1])]),Nt(V(new cs(4.4,0),"#7ae4ff",0,35,2),2.6)]},barbarian:{skin:"#d79a68",tunic:"#8a5a34",shade:"#d79a68",trim:"#c9a35a",pants:"#4a3524",boots:"#8b7a62",gloves:"#5a3a1e",cape:"#4b3a2c",bulk:1.28,extras:()=>[In("#7e8794",[50.6,7.6,7.8],[54,7.2,7.4],[57.6,4.6,4.8],[59.4,.5,.5]),Ni("#c9a35a",50.8,7.7,7.9,1.2),...ri(s=>[ie("#efe3c4",[s*6.6,53.4,0,2.8],[s*13,54,0,2.6],[s*17.6,59,.6,1.9],[s*17,67,2,.2]),xe("#6a5340",16,11,15,s*14.4,39.6,-1,0,0,-s*.3),ie("#c2571c",[s*6.6,47,3,1.4],[s*6,42,5,2.4],[s*3,38,7,2]),ie("#c2571c",[s*2.6,34,8,1.4],[s*2.8,28,8.4,1.3],[s*2.4,23,8,.4]),ie("#c2571c",[0,43.8,7.4,1],[s*4,42.4,7,1.2],[s*6,39,7.4,.2]),xe("#b3261e",1.6,5,1,s*4.6,44.6,6,0,s*.5,0)]),ie("#c2571c",[0,40.6,5,4.6],[0,35,7.4,3.8],[0,29,8,.6]),ie("#5a3a1e",[-10,38,5,1.2],[0,30,8,1.4],[9,23,6,1.2])],right:()=>[V(xi(1.5,1.5,34,8),"#6b4a2b",0,0,12,Math.PI/2),xe("#6f7782",12,19,12,0,0,31,0,0,0,5),xe("#c9a35a",13.4,4,13.4,0,0,31,0,0,0,5),V(Ll(3.6,8),"#4c5563",0,12.4,31)]},samurai:{skin:"#e6b88e",tunic:"#a02a2e",shade:"#2a2c38",trim:"#e2b64a",pants:"#2f3242",boots:"#1c1d26",gloves:"#2a2c38",cape:"#23252f",bulk:1.02,extras:()=>[In("#23252f",[49.6,8,8.4],[53,7.9,8.2],[57,5.6,5.8],[59.4,1.4,1.4],[60,.4,.4]),...[0,1,2].map(s=>In(s%2?"#a02a2e":"#23252f",[42.6+s*2.6,11.4-s*1.3,8.6-s*.7,-3.6+s*.5],[45.6+s*2.6,8.6-s*.5,7-s*.2,-2.6+s*.4])),xe("#23252f",15,1.6,6,0,50.6,8,.25),...ri(s=>[ie("#f0c24a",[0,53.4,8.4,1.3],[s*5,55,8.6,1.4],[s*9,60,7.6,1.1],[s*10,67,6,.1])]),In("#701c20",[39.6,3.4,4,2.6],[42.4,5.6,5.4,2.4],[45.4,5.9,5.6,2.2]),...ri(s=>[V(Ll(.7,2.6),"#f4efe2",s*1.8,43.4,8)]),...[25,29,33].map((s,t)=>Ni("#e2b64a",s,7.6+t*1,6+t*.35,.6,.3)),...ri(s=>[0,1,2].map(t=>xe(t%2?"#23252f":"#a02a2e",4,5.4,13,s*(13.4+t*1.5),39-t*3.8,0,0,0,s*.35,5))),...[-2,-1,0,1,2].map(s=>xe(s%2?"#23252f":"#a02a2e",5.4,9,2,Math.sin(s*.62)*9,16.4,Math.cos(s*.62)*7.4,-.2,s*.62,0,5)),ie("#15161d",[-9,23,9,1.3],[-10,20,-4,1.5],[-10.6,19,-18,1.4],[-10.6,20.4,-26,1]),xe("#e2b64a",3,3,1.6,-9,23,9.4)],right:()=>[V(xi(1.1,1.1,11,8),"#23252f",0,0,-1,Math.PI/2),V(xi(3,3,.9,10),"#e2b64a",0,0,5,Math.PI/2),V(js([[0,0,5.4,1.5],[0,.5,18,1.5],[0,2,31,1.4],[0,5,42,.1]]).scale(.42,1,1),"#eef4fa",0,0,0)]},cowboy:{skin:"#dca274",tunic:"#c9b48a",shade:"#c9b48a",trim:"#d9a441",pants:"#46587a",boots:"#6b3f22",gloves:"#7a4a28",cape:"#7d5433",bulk:1,extras:()=>[V(bs([[-.9,14.6,13],[.2,15.4,13.6],[1,14,12.4]]),"#6b4426",0,53,-.4,-.06),...ri(s=>[ie("#6b4426",[s*12.6,53.4,8,1.3],[s*15.4,56,0,1.7],[s*12.6,53.8,-9,1.3])]),In("#7a5030",[53,7.9,8.3,-.4],[58,7,7.6,-.4],[62,5.8,6.8,-.6],[63.6,3,5,-.8],[63.2,.6,2.6,-.8]),Ni("#2a1a10",54.8,7.8,8.2,1,-.4),In("#4a2c18",[43.6,6.6,3.4,-4],[48,7.2,5.8,-2],[52.6,7,7,-.8]),...ri(s=>[ie("#4a2c18",[s*.3,44.3,7.9,1.2],[s*3.4,43.4,7.2,1.3],[s*5.6,40.4,6.4,.2])]),In("#b8322a",[36.4,6.2,5.8,.6],[38.6,6,5.9,.5],[40.6,4.8,5,.3]),V(Ll(4.6,9,4).scale(1,1,.4),"#b8322a",0,34.4,7.2,Math.PI+.12),...ri(s=>[ie("#5a3a22",[s*7.6,38,3.4,2.4],[s*6.6,31,5.6,2.6],[s*6,24,5,2.4])]),Nt(V(new cs(1.9,0).scale(1,1,.4),"#ffd24a",6,33.4,8.4),1.2),Ni("#5a3418",19.4,8.8,7.2,1.5),...[-3,-2,-1,1,2,3].map(s=>xe("#e2b64a",1.1,2.4,1.1,Math.sin(s*.34)*9.2,19.6,Math.cos(s*.34)*7.9)),xe("#4a2c16",3.4,11,6,10,14.6,1,.15)],right:()=>[V(js([[0,-4.6,-2.4,1.6],[0,-1,-.6,1.7],[0,2.2,1.6,1.4]]),"#8a5630",0,0,0),V(xi(2.7,2.7,6,8),"#aeb8c6",0,3,5,Math.PI/2),V(xi(1.25,1.25,13,8),"#c9d2de",0,4,13,Math.PI/2),xe("#c9d2de",1,1.8,1.4,0,5.8,18.6),xe("#8d97a6",1.4,2.6,1.6,0,5.6,.8,-.5)]}};function wd(s){const t=vv[s],e=t.bulk,n=Es(!1,1.25,{gain:1.45,rim:.9}),i=p=>new Re(p,n),a=new Si;a.add(i(Se([V(bs([[18,7.6*e,5.8],[22,7.2*e,5.5],[26,7.4*e,5.6],[32,9.4*e,6.6,.3],[36.5,9.4*e,6.2],[39.6,5.4*e,4.6],[41,3.2,3.4]]),t.tunic,0,0,0),V(bs([[14,8.8*e,6.8],[18,8.2*e,6.4],[21.5,7.5*e,5.8]]),t.shade,0,0,0),Ni("#4a3018",22,7.4*e,5.8,1.5),xe(t.trim,4.2,4,2,0,22,6.8,0,0,0,4),Ni(t.trim,39.6,5.4*e,4.9,1.2),In(t.skin,[38.6,3.2,3.2,-.4],[40.4,3.4,3.8,.8],[42,4.9,5.4,1.1],[45.6,6.3,6.6,.7],[50,6.6,7,.2],[53.6,5.2,5.8,-.2],[55.6,1.4,1.6,-.3]),...ri(p=>[xe("#ffffff",3.3,3.2,1.8,p*2.8,47.2,6.5,0,p*.3,0),xe("#23180f",1.6,2.4,1,p*2.6,47,7.3),ie("#3a2616",[p*1,49,7.4,.7],[p*3.2,50.2,6.9,.8],[p*5.2,50,5.4,.3]),xe(t.skin,1.8,3.8,2.8,p*6.5,46.6,0)]),ie(t.skin,[0,48,7,.7],[0,45.4,7.8,1.2]),ie("#7a3a2a",[-1.8,42.9,6.4,.4],[0,42.7,7,.45],[1.8,42.9,6.4,.4]),...t.extras()])));const r=(p,x,m)=>{const g=new Si;return g.position.set(p,x,0),g.add(i(Se(m))),a.add(g),g},l=p=>r(p*5*e,20,[ie(t.pants,[0,0,0,4.3*e],[0,-6,.6,3.6*e],[0,-13,0,2.9*e]),ie(t.boots,[0,-9.6,0,3.7*e],[0,-13,0,3.4*e],[0,-17,0,3.3*e]),V(new ci(3.6*e,.8,6,12),t.trim,0,-9.4,0,Math.PI/2),xe(t.boots,7*e,5.4,12.6,0,-17.6,2.2)]),o=(p,x)=>r(p*11*e,37,[ie(t.shade,[-p*1.4,0,0,4*e],[p*.6,-4,-.2,3.5*e],[p*.8,-8,0,2.7*e]),ie(t.skin,[p*.8,-8,0,2.5*e],[p*.4,-11,1.4,2.4*e],[0,-13.6,3,1.9*e]),ie(t.gloves,[p*.4,-10.6,1.2,2.9*e],[0,-13.4,3,2.5*e]),xe(t.gloves,5*e,5.4,6,0,-15,4.4),xe(t.gloves,2,2.4,3.6,-p*2.4*e,-14.4,5.4),...x?x().map(m=>m.translate(0,-15,5)):[]]),c=l(-1),h=l(1),u=o(-1,t.left),f=o(1,t.right),d=new Si;return d.position.set(0,39,-7),d.add(i(Se([V(bs([[-27,11.4*e,1.2,-3],[-18,10.4*e,1.2,-1.8],[-8,8.8*e,1.2,-.6],[0,6.6*e,1.4,1]]),t.cape,0,0,0),ie(t.trim,[-7*e,0,2,1.3],[0,.6,.2,1.5],[7*e,0,2,1.3])]))),a.add(d),{root:a,legL:c,legR:h,armL:u,armR:f,cape:d}}function _v(s){const t={},e=new yd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(336,384,!1);const n=new Jf;n.add(new od(15267071,6969914,1.8));const i=new cd(16773590,2.6);i.position.set(-.5,.9,1),n.add(i);const a=new oi(30,280/320,1,600);a.position.set(34,50,150),a.lookAt(0,38,0);for(const r of s){const l=wd(r);l.armR.rotation.x=-.35,l.armL.rotation.x=-.25,l.cape.rotation.x=.15,n.add(l.root),e.render(n,a),t[r]=e.domElement.toDataURL(),n.remove(l.root),Ed(l)}return e.dispose(),e.forceContextLoss(),t}function Ed(s){s.root.traverse(t=>{var n,i;const e=t;(n=e.geometry)==null||n.dispose(),(i=e.material)==null||i.dispose()})}const yv={read:s=>{try{return localStorage.getItem(s)}catch{return null}},write:(s,t)=>{try{localStorage.setItem(s,t)}catch{}},remove:s=>{try{localStorage.removeItem(s)}catch{}}},Il="neon-horde-3d:",Xu=1;class bv{constructor(t=yv){this.backend=t}load(t){const e=this.backend.read(Il+t);if(!e)return null;try{const n=JSON.parse(e);return n.v===Xu?n.data:null}catch{return null}}store(t,e){this.backend.write(Il+t,JSON.stringify({v:Xu,data:e}))}clear(t){this.backend.remove(Il+t)}}const rs=new bv,Ei=Y.thirdPerson.heroes,Dl=(s,t=1)=>`${fp(s.stat,s.perLevel*t)} ${up[s.stat].label}`;function Sv(){var t;const s=(t=rs.load("profile"))==null?void 0:t.hero;return Ei.find(e=>e.id===s)??Ei[0]}function wv(s){Ad({hero:s.id})}const Td=()=>{var s;return((s=rs.load("profile"))==null?void 0:s.name)??""};function Uc(s){Ad({name:s})}function Ad(s){rs.store("profile",{hero:Ei[0].id,name:"",...rs.load("profile"),...s})}const Cd={masterVolume:.5,muted:!1,mouseSensitivity:2.2,stickSensitivity:2.6,invertY:!1,fov:70,bloom:!0,maxPixelRatio:2,showFps:!1,damageFlash:!0,damageNumbers:!0},Wn={...Cd,...rs.load("settings")},Rd=[];function bo(s){Rd.push(s),s(Wn)}function mr(s){Object.assign(Wn,s),rs.store("settings",{...Wn});for(const t of Rd)t(Wn)}function $u(){mr({...Cd})}const No=Y.thirdPerson,be=Object.fromEntries([...Object.keys(Y.enemies).map(s=>[s,{...Y.enemies[s],...No.enemyStats[s]}]),...Object.entries(No.extraEnemies).map(([s,t])=>[s,{color:"",shape:"",behavior:"chase",...t}])]),En=s=>be[s].rank!==void 0,$o=(()=>{const s=new Set(No.spawnTable.map(t=>t.kind));for(const t of[...s]){const e=be[t].splitInto;e&&s.add(e.kind);const n=be[t].summon;n&&s.add(n.kind)}s.add("boss");for(const t of Object.keys(No.extraEnemies))s.add(t);return[...s]})(),Sa=Y.thirdPerson,Hn=Sa.map,Ca=Sa.stages.map((s,t)=>({...s,index:t,final:t===Sa.stages.length-1,map:{flora:"pine",arena:0,hills:Hn.hills.count,bigHills:Hn.hills.big.count,mountains:Hn.hills.mountains.count,plateaus:Hn.plateaus.count,tiered:Hn.plateaus.tiered,pads:Hn.jumpPads.count,ruins:Hn.ruins,trees:Hn.trees.singles,groves:Hn.trees.groves,boulders:Hn.rocks.boulders,smallRocks:Hn.rocks.small,flowers:Hn.wildflowers,tufts:Hn.grassTufts,pyramids:0,oases:0,plots:0,crypts:0,pillars:0,...s.map},colors:{...Hn.colors,...s.colors},look:{sky:Sa.fog.color,near:Sa.fog.near,far:Sa.fog.far,sun:"#fff1d6",sunPower:2.2,above:"#d8efff",below:"#5a7a34",fill:1.5,shade:"#0e1a08",top:"#3f8fdc",cloud:"#ffffff",clouds:.42,stars:0,orb:"#fff6d0",orbSize:.1,...s.look}})),Ev="modulepreload",Tv=function(s,t){return new URL(s,t).href},qu={},Av=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const l=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=r(e.map(h=>{if(h=Tv(h,n),h in qu)return;qu[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let x=l.length-1;x>=0;x--){const m=l[x];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":Ev,u||(p.as="script"),p.crossOrigin="",p.href=h,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((x,m)=>{p.addEventListener("load",x),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return i.then(r=>{for(const l of r||[])l.status==="rejected"&&a(l.reason);return t().catch(a)})},Pd="horde3d-room-",Fc="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Ra=5,Cv=200,Rv=96*1024,Pv=2e3,Lv=14e3,Ld=9e3,Id=3;class Dd{constructor(t){b(this,"fast",null);b(this,"heard",Date.now());b(this,"timer");b(this,"closed",!1);b(this,"onMessage",()=>{});b(this,"onFast",()=>{});b(this,"onClose",()=>{});this.conn=t;const e=t.peerConnection;this.fast=e.createDataChannel("fast",{negotiated:!0,id:Cv,ordered:!1,maxRetransmits:0}),this.fast.binaryType="arraybuffer",this.fast.onmessage=n=>{this.heard=Date.now(),n.data instanceof ArrayBuffer&&this.onFast(n.data)},t.on("data",n=>{this.heard=Date.now();const i=n;!i||typeof i!="object"||typeof i.t!="string"||i.t==="ping"||this.onMessage(i)}),t.on("close",()=>this.lost()),t.on("error",()=>this.lost()),this.timer=setInterval(()=>{Date.now()-this.heard>Lv?this.close():this.send({t:"ping"})},Pv)}send(t){!this.closed&&this.conn.open&&this.conn.send(t)}sendFast(t){const e=this.fast;this.closed||!e||e.readyState!=="open"||e.bufferedAmount>Rv||e.send(t)}close(){this.conn.close(),this.lost()}lost(){this.closed||(this.closed=!0,clearInterval(this.timer),this.onClose())}}const Iv=()=>Array.from(crypto.getRandomValues(new Uint8Array(Ra)),s=>Fc[s%Fc.length]).join(""),kd=s=>[...s.toUpperCase()].filter(t=>Fc.includes(t)).join("").slice(0,Ra);async function Nd(s){const{Peer:t}=await Av(async()=>{const{Peer:n}=await import("./bundler-ChNH_J0n.js");return{Peer:n}},[],import.meta.url),e=s?new t(s,{debug:0}):new t({debug:0});return await new Promise((n,i)=>{const a=setTimeout(()=>i(new Error("timeout")),Ld);e.once("open",()=>{clearTimeout(a),n()}),e.once("error",r=>{clearTimeout(a),e.destroy(),i(r)})}).catch(n=>{throw e.destroy(),n}),e}const Dv=s=>(s==null?void 0:s.type)??"";async function kv(s){for(let t=0;;t++){const e=Iv();let n;try{n=await Nd(Pd+e)}catch{if(t<Id)continue;throw new Error("Could not reach the matchmaking service. Check your internet connection and try again.")}let i=!1;return n.on("error",()=>{}),n.on("disconnected",()=>{i||setTimeout(()=>!i&&!n.destroyed&&n.reconnect(),3e3)}),n.on("connection",a=>a.once("open",()=>s(new Dd(a)))),{code:e,leave:()=>{i=!0,n.destroy()}}}}async function Nv(s){let t=new Error("The connection failed. Try again.");for(let e=0;e<Id;e++){let n;try{n=await Nd()}catch{t=new Error("Could not reach the matchmaking service. Check your internet connection and try again.");continue}try{const i=n.connect(Pd+s,{reliable:!0});return await new Promise((a,r)=>{const l=setTimeout(()=>r(new Error("Could not connect to the host. One of your networks may be blocking direct connections.")),Ld);i.once("open",()=>{clearTimeout(l),a()}),n.on("error",o=>{clearTimeout(l),r(Dv(o)==="peer-unavailable"?new Yu(`No room with the code ${s}.`):new Error("The connection failed. Try again."))})}),{room:{code:s,leave:()=>n.destroy()},link:new Dd(i)}}catch(i){if(n.destroy(),i instanceof Yu)throw i;t=i}}throw t}class Yu extends Error{}const Ji=s=>{const t=document.createElement("div");return t.className=s,t};class Uv{constructor(t,e){b(this,"list",Ji("team"));b(this,"tags",Ji("teamtags"));b(this,"rows",new Map);b(this,"shrineTag",Ji("mtag altar"));b(this,"shrineNote",document.createElement("span"));b(this,"v",new z);const n=document.createElement("b");this.shrineTag.append(n,this.shrineNote),this.tags.append(this.shrineTag),t.append(this.tags),e.append(this.list)}make(t){const e=Ji("mate");e.style.setProperty("--c",t.color);const n=document.createElement("span");n.className="mname",n.textContent=t.name;const i=document.createElement("span");i.className="mnote";const a=Ji("mbar"),r=Ji("");a.append(r),e.append(n,i,a),this.list.append(e);const l=Ji("mtag");l.style.setProperty("--c",t.color);const o=document.createElement("b");o.textContent=t.name;const c=document.createElement("span"),h=Ji("mbar"),u=Ji("");return h.append(u),l.append(o,c,h),this.tags.append(l),{row:e,fill:r,note:i,tag:l,tagNote:c,tagFill:u}}update(t,e,n){const i=t.units.filter(o=>o!==t.local);for(const[o,c]of this.rows)i.includes(o)||(c.row.remove(),c.tag.remove(),this.rows.delete(o));this.tags.style.display=n?"":"none";const a=t.focusOf(t.local).player,r=t.run.altar,l=!!r&&(r.phase==="idle"||r.phase==="open")&&Math.hypot(r.x-a.x,r.y-a.y)>320;if(this.shrineTag.style.display=l?"":"none",r&&l&&n){const o=r.phase==="open";this.shrineTag.style.setProperty("--c",o?"#6ad8ff":"#ff6a5a"),Xr(this.shrineTag.firstChild,o?"PORTAL":"BOSS SHRINE"),Xr(this.shrineNote,`${Math.round(Math.hypot(r.x-a.x,r.y-a.y)/40)}m`),this.pin(this.shrineTag,r.x,r.z+270,r.y,e)}for(const o of i){let c=this.rows.get(o);c||this.rows.set(o,c=this.make(o));const h=o.player,u=`${Math.max(0,Math.min(1,o.down?o.revive:h.hp/h.maxHp))*100}%`;if(c.fill.style.width=u,c.tagFill.style.width=u,c.row.classList.toggle("down",o.down),c.tag.classList.toggle("down",o.down),Xr(c.note,o.down?"DOWN":o.busy?"choosing...":`LV ${h.level}`),!n)continue;const f=this.pin(c.tag,h.x,o.pz+105,h.y,e),d=Math.hypot(h.x-a.x,h.y-a.y),p=`${Math.round(d/40)}m`;Xr(c.tagNote,o.down?o.revive>.01?`reviving ${Math.round(o.revive*100)}%`:`DOWN: stand close to revive (${p})`:f||d>1200?p:"")}}pin(t,e,n,i,a){const r=this.v.set(e,n,i).applyMatrix4(a.matrixWorldInverse),l=r.z>-1;r.applyMatrix4(a.projectionMatrix);let o=r.x,c=r.y;l&&(o=-o,c=-Math.abs(c)-1);const h=Math.max(Math.abs(o)/.92,Math.abs(c)/.86),u=l||h>1;return u&&h>0&&(o/=h,c/=h),o>.62&&c>.42&&(c=.42),t.classList.toggle("off",u),t.style.transform=`translate(-50%, -100%) translate(${((o*.5+.5)*window.innerWidth).toFixed(1)}px, ${((-c*.5+.5)*window.innerHeight).toFixed(1)}px)`,u}}function Xr(s,t){s.textContent!==t&&(s.textContent=t)}function Fv(s){const t=s.local;return t.down?t.revive>.01?`Being revived · ${Math.round(t.revive*100)}%`:`You are down · a teammate can revive you by standing close for ${Y.thirdPerson.coop.reviveTime} s`:""}class Ov{constructor(){b(this,"queue",[]);b(this,"current",null);b(this,"cards",[]);b(this,"rerolls",0);b(this,"serial",0);b(this,"age",0)}push(t,e,n){this.queue.push({title:t,color:e,roll:n})}next(t){for(this.current=null;this.queue.length>0;){const e=this.queue.shift(),n=e.roll();if(n.length!==0)return this.current=e,this.cards=n,this.rerolls=Math.floor(t.player.stats.rerolls),this.serial++,this.age=0,!0}return!1}pick(t,e){return!this.current||!this.cards[t]?!1:(this.cards[t].apply(e),this.current=null,!0)}reroll(){return!this.current||this.rerolls<=0?!1:(this.rerolls--,this.cards=this.current.roll(),this.serial++,!0)}}const Uo=["#ffd24a","#5ac8ff","#ff7ab8","#8be86a"];class zv{constructor(t,e,n){b(this,"player",new dp);b(this,"pz",0);b(this,"pvz",0);b(this,"grounded",!0);b(this,"heading",0);b(this,"sliding",!1);b(this,"weapons",[]);b(this,"attack",0);b(this,"view",{yaw:0,pitch:Y.thirdPerson.camera.startPitch,halfFov:.9,distance:Y.thirdPerson.camera.distance});b(this,"nav");b(this,"runX",0);b(this,"runY",0);b(this,"lastX",0);b(this,"lastY",0);b(this,"moving",!1);b(this,"coyote",0);b(this,"jumpBuffer",0);b(this,"airVx",0);b(this,"airVy",0);b(this,"slideCooldown",0);b(this,"slideCarry",!1);b(this,"launchTime",0);b(this,"slideBuffer",0);b(this,"echoes",[]);b(this,"pullClock",0);b(this,"heatClock",0);b(this,"nearChest",null);b(this,"chestsOpened",0);b(this,"inside",null);b(this,"extra",{jumpHeight:0,shield:0,powerupDuration:0,bossDamage:0});b(this,"taken",new Map);b(this,"calm",0);b(this,"lastHp",0);b(this,"lastShield",0);b(this,"choices",new Ov);b(this,"busy",!1);b(this,"down",!1);b(this,"revive",0);b(this,"color");this.id=t,this.name=e,this.hero=n,this.color=Uo[t%Uo.length]}get targetable(){return!this.down&&!this.busy}weapon(t){return this.weapons.find(e=>e.id===t)}}const ar={nuke:{name:"NUKE",color:"#ff6a2a"},magnet:{name:"MAGNET",color:"#3ab8ff"},freeze:{name:"FREEZE",color:"#a8ecff"},rage:{name:"RAGE",color:"#ff3048"},doubleXp:{name:"DOUBLE XP",color:"#9ad25a"}},Qi=Y.thirdPerson.loot;function Ud(s){const t=[...s];for(let e=t.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}class Bv{constructor(t){b(this,"coins",[]);b(this,"medkits",[]);b(this,"crates",[]);b(this,"powerups",[]);b(this,"chests",[]);b(this,"lastPowerUp",-1/0);b(this,"nextCoin",1);this.sim=t}get nearChest(){return this.sim.me.nearChest}get chestCost(){const t=Y.chests;return Math.round(t.baseCost*Math.pow(t.costGrowth,this.sim.me.chestsOpened))}placeChests(t){const e=t.world,n=t.player,i=Y.thirdPerson.map.gridSize*Y.thirdPerson.map.blockSize,a=Y.thirdPerson.map.blockSize*(Y.thirdPerson.map.edgeThickness+.5);this.chests=[];const r=t.run.altar,l=(h,u)=>r!==null&&Math.hypot(r.x-h,r.y-u)<320,o=Y.thirdPerson.map.highGround,c=Ud(e.highSpots).sort((h,u)=>Number(u.perch)-Number(h.perch));this.crates=[];for(const h of c){if(this.chests.length>=Math.round(Qi.chestCount*o.chestShare))break;if(!(Math.hypot(h.x-n.x,h.y-n.y)<Qi.chestClearRadius||l(h.x,h.y))&&!e.wall(h.x,h.y,40,h.z,Y.thirdPerson.movement.stepHeight)){if(h.perch&&this.crates.length<o.crates&&Math.random()<.5){this.crates.push({x:h.x,y:h.y,z:h.z,floor:Y.crates.floor,placed:!0,dead:!1});continue}this.chests.some(u=>Math.hypot(u.x-h.x,u.y-h.y)<Qi.chestSpacing*.6)||this.chests.push({x:h.x,y:h.y,z:h.z,opened:!1})}}for(let h=0;this.chests.length<Qi.chestCount&&h<Qi.chestCount*300;h++){const u=a+Math.random()*(i-a*2),f=a+Math.random()*(i-a*2);if(Math.hypot(u-n.x,f-n.y)<Qi.chestClearRadius||l(u,f)||this.chests.some(p=>Math.hypot(p.x-u,p.y-f)<Qi.chestSpacing))continue;const d=e.heightAt(u,f);e.wall(u,f,40,d,Y.thirdPerson.movement.stepHeight)||this.chests.push({x:u,y:f,z:d,opened:!1})}}onKill(t,e){const i=e.player.dropMult,a=t.z+10,r=be[t.kind].rank;if(r==="mini"){for(let h=0;h<6;h++)this.dropCoin(t.x+(Math.random()-.5)*80,t.y+(Math.random()-.5)*80,a,Y.gold.eliteValue/2);this.crates.push({x:t.x+40,y:t.y,z:t.z,floor:Y.crates.floor,placed:!0,dead:!1}),this.medkits.push({x:t.x-40,y:t.y,z:t.z,life:Y.medkit.lifetime,dead:!1});return}if(r){for(let u=0;u<10;u++)this.dropCoin(t.x+(Math.random()-.5)*80,t.y+(Math.random()-.5)*80,a,Y.gold.bossValue/10);this.crates.push({x:t.x+40,y:t.y,z:t.z,floor:Y.crates.bossFloor,dead:!1}),this.medkits.push({x:t.x-40,y:t.y,z:t.z,life:Y.medkit.lifetime,dead:!1});const h=Object.keys(Y.powerups.weights);this.powerups.push({kind:h[Math.floor(Math.random()*h.length)],x:t.x,y:t.y+40,z:t.z,life:Y.powerups.lifetime,dead:!1});return}Math.random()<Qi.goldDropChance*i&&this.dropCoin(t.x,t.y,a,Y.gold.value);const l=Y.medkit;this.medkits.length<l.maxOnField&&Math.random()<l.dropChance*i&&this.medkits.push({x:t.x,y:t.y,z:t.z,life:l.lifetime,dead:!1});const o=(be[t.kind].crateChance??0)+Y.crates.anyKillChance;this.crates.filter(h=>!h.placed).length<Y.crates.maxOnField&&Math.random()<o*i&&this.crates.push({x:t.x,y:t.y,z:t.z,floor:Y.crates.floor,dead:!1});const c=Y.powerups;if(this.powerups.length<c.maxOnField&&e.time-this.lastPowerUp>=c.minGap&&Math.random()<c.dropChance*i){this.lastPowerUp=e.time;const h=Object.keys(c.weights).map(f=>({kind:f,weight:c.weights[f]})),u=Ua(h);u&&this.powerups.push({kind:u.kind,x:t.x,y:t.y,z:t.z,life:c.lifetime,dead:!1})}}dropCoin(t,e,n,i){if(this.coins.length>=Y.gold.maxOnField){this.coins[Math.floor(Math.random()*this.coins.length)].value+=i;return}this.nextCoin=this.nextCoin+1&65535,this.coins.push({id:this.nextCoin,x:t,y:e,z:n,vz:160,value:i,magnet:!1,speed:0,dead:!1})}magnetAll(t){const e=Y.xp.magnetSpeed*2;for(const n of this.coins)n.magnet=!0,n.speed=Math.max(n.speed,e);for(const n of t.gems)n.magnet=!0,n.speed=Math.max(n.speed,e)}update(t,e){var r,l;const n=e.units.filter(o=>o.targetable),i=(o,c,h)=>{for(const u of n){const f=u.player,d=f.radius+o;if(!((f.x-c.x)**2+(f.y-c.y)**2>=d*d||Math.abs(c.z-u.pz)>=70||h&&!h(f)))return e.me=u,!0}return!1};let a=0;for(const o of this.coins){if(!o.magnet){const d=e.world.heightAt(o.x,o.y,o.z);if((o.z>d||o.vz>0)&&(o.vz-=Y.thirdPerson.movement.gravity*t,o.z=Math.max(d,o.z+o.vz*t),o.z===d&&(o.vz=0)),o.vz>0)continue}const c=e.nearestPicker(o.x,o.y,o.z,!o.magnet&&!1);if(!c)continue;o.magnet||(o.magnet=!0,o.speed=Y.xp.magnetSpeed);const{u:h,d:u}=c;if(u<h.player.radius+Y.player.collectDistance+10){o.dead=!0,a+=o.value,e.me=h,e.hooks.sound("coin");continue}o.speed+=Y.xp.magnetAccel*t;const f=Math.min(u,o.speed*t);o.x+=(h.player.x-o.x)/u*f,o.y+=(h.player.y-o.y)/u*f,o.z+=(h.pz+12-o.z)/u*f}if(es(this.coins),a>0)for(const{player:o}of e.units)o.gold+=a/e.crowd*Math.max(0,1+o.stats.credits);for(const o of this.medkits)o.life-=t,o.life<=0?o.dead=!0:i(26,o,c=>c.hp<c.maxHp)&&(o.dead=!0,e.player.heal(Y.medkit.heal),e.hooks.sound("heal"));es(this.medkits);for(const o of this.crates)if(i(30,o)){o.dead=!0;for(const c of o.floor===Y.crates.bossFloor?e.units:[e.me])e.me=c,(l=(r=e.hooks).crate)==null||l.call(r,o.floor)}es(this.crates);for(const o of this.powerups)o.life-=t,o.life<=0?o.dead=!0:i(Y.powerups.collectRadius+8,o)&&(o.dead=!0,e.applyPowerUp(o.kind));es(this.powerups);for(const o of e.units)this.findChest(o);e.me=e.local}findChest(t){let e=null,n=Qi.interactRadius**2;for(const i of this.chests){if(i.opened||Math.abs(i.z-t.pz)>70)continue;const a=(i.x-t.player.x)**2+(i.y-t.player.y)**2;a<n&&(n=a,e=i)}t.nearChest=e}tryOpenChest(t){var i,a;const e=this.nearChest;if(!e||!t.me.targetable)return!1;const n=this.chestCost;if(t.player.gold<n)return t.hooks.sound("denied"),!1;t.player.gold-=n,e.opened=!0,t.me.chestsOpened++;for(const r of t.units)r.nearChest===e&&(r.nearChest=null);return(a=(i=t.hooks).chest)==null||a.call(i),!0}}const Ye=Y.thirdPerson.shrines,Li=s=>t=>`+${Math.round(t*100)}% ${s}`,$r=(s,t=0)=>e=>`+${e.toFixed(t)} ${s}`,Hv=[{id:"jumpHeight",name:"Jump Height",text:Li("jump height"),color:"#9fe6ff",weight:1},{id:"moveSpeed",name:"Swiftness",text:Li("move speed"),color:"#7fe0a0",weight:1},{id:"damage",name:"Might",text:Li("damage"),color:"#ff5a4a",weight:1.3},{id:"critChance",name:"Precision",text:Li("crit chance"),color:"#ffd24a",weight:1},{id:"critDamage",name:"Ruin",text:Li("crit damage"),color:"#ff9a3a",weight:1},{id:"regen",name:"Renewal",text:$r("HP regen / s",1),color:"#6ee07a",weight:1},{id:"killHeal",name:"Hunger",text:$r("HP per kill",1),color:"#ff6fa8",weight:1},{id:"shield",name:"Aegis",text:$r("regenerating shield"),color:"#8fb8ff",weight:1},{id:"attackSpeed",name:"Fury",text:Li("attack speed"),color:"#ffb04a",weight:1.2},{id:"projectiles",name:"Multitude",text:s=>`+${s} projectile${s===1?"":"s"}`,color:"#c98aff",weight:.5},{id:"knockback",name:"Force",text:Li("knockback"),color:"#b0a08a",weight:.8},{id:"pickupRadius",name:"Attraction",text:Li("pickup range"),color:"#5ae0e0",weight:.9},{id:"luck",name:"Fortune",text:$r("luck"),color:"#7cff6b",weight:.9},{id:"powerupDuration",name:"Endurance",text:Li("power-up duration"),color:"#ffe680",weight:.8},{id:"bossDamage",name:"Giantslayer",text:Li("damage to bosses"),color:"#e04aff",weight:.7}],Fd=Hv.map(s=>({...s,amount:Ye.amounts[s.id]??0,weight:Ye.weights[s.id]??s.weight}));class Gv{constructor(t){b(this,"list",[]);this.sim=t}get inside(){return this.sim.me.inside}get extra(){return this.sim.me.extra}get taken(){return this.sim.me.taken}place(t){const e=t.world,n=t.player,i=Y.thirdPerson.map,a=i.gridSize*i.blockSize,r=i.blockSize*(i.edgeThickness+.5);this.list=[];const l=Ud(e.highSpots.filter(c=>!c.perch)),o=Math.round(Ye.count*i.highGround.shrineShare);for(let c=0;this.list.length<Ye.count&&c<Ye.count*400;c++){const h=this.list.length<o?l.pop():void 0,u=h?h.x:r+Math.random()*(a-r*2),f=h?h.y:r+Math.random()*(a-r*2);if(Math.hypot(u-n.x,f-n.y)<Ye.clearRadius||this.list.some(m=>Math.hypot(m.x-u,m.y-f)<Ye.spacing)||t.loot.chests.some(m=>Math.hypot(m.x-u,m.y-f)<Ye.radius+120))continue;const d=t.run.altar;if(d&&Math.hypot(d.x-u,d.y-f)<Ye.radius+420)continue;const p=e.heightAt(u,f);if(!this.openAround(t,u,f,p))continue;const x=Ye.colors[Math.floor(Math.random()*Ye.colors.length)];this.list.push({x:u,y:f,z:p,color:x,charge:0,done:!1,doneAge:0})}}openAround(t,e,n,i){const a=Y.thirdPerson.movement.stepHeight;if(t.world.wall(e,n,60,i,a))return!1;const r=Ye.radius*.7;for(let l=0;l<8;l++){const o=l/8*Math.PI*2,c=e+Math.cos(o)*r,h=n+Math.sin(o)*r;if(t.world.wall(c,h,30,i,a)||Math.abs(t.world.heightAt(c,h)-i)>a)return!1}return!0}update(t,e){var n,i;for(const a of e.units)this.locate(a),e.run.locate(a);for(const a of this.list){if(a.done){a.doneAge+=t;continue}const r=e.units.filter(l=>l.inside===a&&!l.down);if(r.length>0){if(a.charge=Math.min(1,a.charge+t/Ye.chargeTime),a.charge>=1){a.done=!0;for(const l of r)e.me=l,e.hooks.sound("shrine"),(i=(n=e.hooks).shrine)==null||i.call(n,a.color)}}else a.charge>0&&(a.charge=Math.max(0,a.charge-t/Ye.drainTime))}for(const a of e.units)e.me=a,this.updateShield(t,e);e.me=e.local}locate(t){const e=t.player;t.inside=null;for(const n of this.list){const i=e.x-n.x,a=e.y-n.y,r=Math.hypot(i,a),l=Ye.pillarRadius+e.radius;if(r<l&&t.pz<n.z+80&&t.pz>n.z-60){const o=r>.001?l/r:0;e.x=n.x+(o?i*o:l),e.y=n.y+(o?a*o:0)}!n.done&&r<Ye.radius&&Math.abs(t.pz-n.z)<Ye.maxHeight&&(t.inside=n)}}roll(){const t=Fd.filter(n=>n.weight>0),e=[];for(;e.length<Ye.choices&&t.length>0;){const n=Ua(t);t.splice(t.indexOf(n),1),e.push(n)}return e}grant(t,e){t.id in this.extra?this.extra[t.id]+=t.amount:e.player.stats[t.id]+=t.amount,t.id==="shield"&&(e.player.shield+=t.amount),this.taken.set(t.id,(this.taken.get(t.id)??0)+1)}updateShield(t,e){const n=e.player,i=this.extra.shield;if(i<=0)return;const a=e.me;n.hp<a.lastHp||n.shield<a.lastShield-1e-6?a.calm=0:a.calm+=t,a.calm>=Ye.shieldDelay&&n.shield<i&&(n.shield=Math.min(i,n.shield+i*Ye.shieldRegen*t)),a.lastHp=n.hp,a.lastShield=n.shield}totalText(t){return t.text(t.amount*(this.taken.get(t.id)??0))}}const Vv={boss:"Rotten Heart of the Forest",pharaoh:"Jackal of the Dead Sun",lich:"Keeper of Every Grave",hollowking:"He Who Waits Below",goretusk:"Razorback",broodqueen:"Mother of Thousands",scarabking:"Crowned Beetle",colossus:"Walking Quarry",dreadwraith:"Hunger in a Shroud",bonetyrant:"First of the Fallen"},qr=Y.thirdPerson.stageClock,Zu=s=>s.toLowerCase().replace(/(^|\s)[a-z]/g,t=>t.toUpperCase()),Wv=[["Move","W A S D","Left stick"],["Look","Mouse","Right stick"],["Jump (hold to keep hopping)","Space","A"],["Slide","C","B"],["Open chest, boss shrine, portal","E","Y"],["Pick a card","1 2 3 or click","D-pad"],["Reroll cards","R","Y"],["Pause","Esc or P","Start"],["Fullscreen","F",""],["Mute","M",""]],Xv=[{key:"masterVolume",label:"Volume",range:[0,1,.05],fmt:s=>`${Math.round(s*100)}%`},{key:"muted",label:"Mute (M)"},{key:"mouseSensitivity",label:"Mouse sensitivity",range:[.4,6,.1],fmt:s=>s.toFixed(1)},{key:"stickSensitivity",label:"Stick sensitivity",range:[.5,6,.1],fmt:s=>s.toFixed(1)},{key:"invertY",label:"Invert look Y"},{key:"fov",label:"Field of view",range:[50,100,1],fmt:s=>`${s}°`},{key:"bloom",label:"Glow (bloom)"},{key:"maxPixelRatio",label:"Render resolution",range:[.5,2,.25],fmt:s=>`${s}x`},{key:"damageFlash",label:"Damage flash"},{key:"damageNumbers",label:"Damage numbers"},{key:"showFps",label:"Show FPS (F3)"}],Z=(s,t,e)=>{const n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n};class $v{constructor(t,e){b(this,"xp");b(this,"hpFill");b(this,"hpText");b(this,"level");b(this,"timer");b(this,"kills");b(this,"weapons");b(this,"augs");b(this,"items");b(this,"weaponStats");b(this,"meters",[]);b(this,"meterTime",-1);b(this,"fps");b(this,"hurt");b(this,"bannerEl");b(this,"curtainEl",Z("div","curtain"));b(this,"bannerUntil",-1);b(this,"overlays");b(this,"cardsBox");b(this,"summary");b(this,"seedText");b(this,"shown",null);b(this,"last",{hp:"",level:"",timer:"",kills:"",weapons:"",augs:"",items:"",wave:"",boss:"",gold:"",prompt:"",buffs:""});b(this,"gold");b(this,"waveInfo");b(this,"bossBar");b(this,"bossFill");b(this,"bossName");b(this,"bossTitle",Z("div","btitle"));b(this,"bossHp",Z("span","bhp"));b(this,"stageNo",Z("b"));b(this,"hundredths",Z("small"));b(this,"seconds",Z("span"));b(this,"clockBar",Z("div","clock"));b(this,"clockFill",Z("div","cfill"));b(this,"clockText",Z("span"));b(this,"prompt");b(this,"buffs");b(this,"choiceTitle");b(this,"rerollHint");b(this,"choiceHint");b(this,"build");b(this,"pauseStats",Z("table","wstats"));b(this,"team");b(this,"menuPages",{});b(this,"menuPage","home");b(this,"menuItems",[]);b(this,"menuIndex",0);b(this,"records",Z("p","records"));b(this,"coopMode",!1);b(this,"room",null);b(this,"startTitle");b(this,"coopBox");b(this,"startBack",Z("button","big plain","BACK"));b(this,"quitButton",Z("button","big plain"));b(this,"menuButton",Z("button","big plain","MAIN MENU"));b(this,"onPlay",null);b(this,"onMenu",null);b(this,"playButton");b(this,"joinRow",Z("div","coop"));b(this,"roomBox",Z("div","room"));b(this,"coopStatus",Z("p","coopstatus"));b(this,"nameInput",Z("input"));b(this,"codeInput",Z("input"));b(this,"pauseTitle");b(this,"overTitle");b(this,"pauseNote",Z("p",""));b(this,"leaveButton",Z("button","big plain","LEAVE GAME"));b(this,"overWait",Z("p",""));b(this,"overButtons",Z("div","row"));b(this,"onHost",null);b(this,"onJoin",null);b(this,"onLeave",null);b(this,"hudBox");b(this,"onHero",null);b(this,"heroCards",new Map);this.input=e;const n=Z("div","hud"),i=(_,...y)=>{const A=Z("div",_);return A.append(...y),A};this.xp=Z("div"),this.level=Z("div","level"),this.hpFill=Z("div"),this.hpText=Z("span"),this.buffs=Z("div","buffs");const a=i("vitals",this.buffs,i("hp",this.hpFill,this.hpText));this.gold=Z("div","gold"),this.kills=Z("div","kills"),this.weapons=Z("div","weapons"),this.augs=Z("div","augs"),this.items=Z("div","items"),this.timer=Z("div","timer"),this.timer.append(this.seconds,this.hundredths);for(const[_,y]of[...qr.minis.map(A=>[A,"mini"]),...qr.swarms.map(A=>[A,"swarm"])]){const A=Z("i",y);A.style.left=`${_/qr.reapers.at*100}%`,this.clockBar.append(A)}this.clockBar.prepend(this.clockFill),this.clockBar.append(this.clockText),this.waveInfo=Z("div","objective");const r=i("stagebox",i("stagerow",i("stageno",Z("span","","Stage"),this.stageNo),this.timer),this.clockBar,this.waveInfo);this.bossBar=Z("div","bossbar"),this.bossFill=Z("div","fill"),this.bossName=Z("span","name"),this.bossBar.append(i("track",this.bossFill,this.bossHp),this.bossName,this.bossTitle),this.fps=Z("div","fps"),this.hurt=Z("div","hurt"),this.bannerEl=Z("div","banner"),this.prompt=Z("div","prompt");const l=i("leftcol",i("purse",this.gold,this.kills),this.weapons,this.augs);n.append(this.bannerEl,this.hurt,i("xpbar",this.xp,this.level),l,this.items,a,r,this.bossBar,this.prompt,this.fps),t.append(n,this.curtainEl),this.team=new Uv(n,l);const o=this.mainMenu(),c=this.overlay("CHOOSE YOUR HERO","#f4e9c8");this.startTitle=c.querySelector("h1"),this.startBack.addEventListener("click",()=>{var _;return(_=this.onMenu)==null?void 0:_.call(this)});const h=Z("div","row");h.append(this.startBack,this.playButton=this.button("PLAY","confirm")),c.append(Z("p","","Your weapons fire on their own. Keep moving."),this.heroPicker(),this.coopBox=this.coopPanel(),h);const u=this.overlay("PAUSED","#f4e9c8");this.pauseTitle=u.querySelector("h1"),this.leaveButton.addEventListener("click",()=>{var _;return(_=this.onLeave)==null?void 0:_.call(this)}),this.leaveButton.style.display="none";const f=Z("button","big plain","DEFAULTS");f.addEventListener("click",()=>$u());const d=Z("div");d.style.display="flex",d.style.gap="1em",this.quitButton.addEventListener("click",()=>{var _;this.quitButton.classList.contains("sure")?(_=this.onMenu)==null||_.call(this):this.askQuit(!0)}),d.append(this.button("RESUME","confirm"),f,this.quitButton,this.leaveButton),this.seedText=Z("p","",""),this.seedText.style.opacity="0.75",this.build=Z("div","build");const p=Z("div","pausecols");p.append(this.settingsPanel(),i("pauseright",this.pauseStats,this.build)),u.append(this.pauseNote,p,d,this.controlsText(),this.seedText);const x=this.overlay("LEVEL UP","#a8d84e");this.cardsBox=Z("div","cards"),this.choiceTitle=x.querySelector("h1"),this.rerollHint=Z("p","hint"),this.choiceHint=Z("p",""),x.append(this.cardsBox,this.choiceHint,this.rerollHint);const m=this.overlay("YOU FELL","#d9483b");this.overTitle=m.querySelector("h1"),this.summary=Z("p"),this.weaponStats=Z("table","wstats"),this.overButtons.append(this.button("RESTART","confirm"),this.button("CHANGE HERO (H)","heroes"),this.menuButton),this.menuButton.addEventListener("click",()=>{var _;return(_=this.onMenu)==null?void 0:_.call(this)});const g=Z("button","big plain","LEAVE GAME");g.addEventListener("click",()=>{var _;return(_=this.onLeave)==null?void 0:_.call(this)});const M=Z("div","waiting");M.append(this.overWait,g),m.append(this.summary,this.weaponStats,this.overButtons,M),this.overlays={menu:o,start:c,pause:u,choice:x,gameover:m};for(const _ of Object.values(this.overlays))t.append(_);t.addEventListener("mousedown",_=>{_.target.closest("button")&&_.preventDefault()}),this.hudBox=n,bo(_=>{this.fps.style.display=_.showFps?"block":"none"})}mainMenu(){const t=this.overlay("HORDE","#f4e9c8");t.classList.add("mainmenu");const e=(c,...h)=>{const u=Z("div",`page p-${c}`);u.append(...h),this.menuPages[c]=u,t.append(u)},n=()=>{const c=Z("button","big plain","BACK (ESC)");return c.addEventListener("click",()=>this.showMenuPage("home")),c},i=(c,h,u)=>{const f=Z("button","item");f.append(Z("b","",c),Z("span","",h));const d=this.menuItems.push(f)-1;f.tabIndex=-1,f.addEventListener("mouseenter",()=>this.selectMenuItem(d)),f.addEventListener("click",u)};i("PLAY","Four stages. One Hollow King.",()=>{var c;return(c=this.onPlay)==null?void 0:c.call(this,!1)}),i("CO-OP","Up to 4 players online",()=>{var c;return(c=this.onPlay)==null?void 0:c.call(this,!0)}),i("SETTINGS","Sound, mouse, graphics",()=>this.showMenuPage("settings")),i("CONTROLS","Keyboard and controller",()=>this.showMenuPage("controls")),e("home",...this.menuItems,this.records);const a=Z("button","big plain","DEFAULTS");a.addEventListener("click",()=>$u());const r=Z("div","row");r.append(n(),a),e("settings",Z("h2","","Settings"),this.settingsPanel(),r);const l=Z("table","wstats keys"),o=(c,h)=>{const u=Z("tr");for(const f of h)u.append(Z(c,"",f));l.append(u)};o("th",["","Keyboard and mouse","Controller"]);for(const c of Wv)o("td",c);return e("controls",Z("h2","","Controls"),l,n()),this.selectMenuItem(0),this.showMenuPage("home"),t}showMenuPage(t){this.menuPage=t;for(const[e,n]of Object.entries(this.menuPages))n.classList.toggle("on",e===t)}selectMenuItem(t){this.menuIndex=t,this.menuItems.forEach((e,n)=>e.classList.toggle("on",n===t))}menuInput(t,e,n){if(this.menuPage!=="home")return n&&this.showMenuPage("home"),n;const i=this.menuItems.length;return t&&this.selectMenuItem((this.menuIndex+t+i)%i),e&&this.menuItems[this.menuIndex].click(),t!==0||e}setRecords(t){this.records.textContent=t!=null&&t.runs?`Best time ${Va(t.bestTime??0)}  ·  Most kills ${(t.bestKills??0).toLocaleString("en")}  ·  Runs ${t.runs}  ·  Wins ${t.wins??0}`:""}askQuit(t){this.quitButton.classList.toggle("sure",t),this.quitButton.textContent=t?"END THIS RUN?":"MAIN MENU"}setCoopMode(t){this.coopMode=t,this.layoutStart()}layoutStart(){const{room:t,coopMode:e}=this;this.startTitle.textContent=e?"CO-OP":"CHOOSE YOUR HERO",this.coopBox.style.display=e?"":"none",this.playButton.style.display=!e||t!=null&&t.host?"":"none",this.playButton.textContent=e?"START CO-OP":"PLAY",this.startBack.style.display=t?"none":""}overlay(t,e){const n=Z("div","overlay"),i=Z("h1","",t);return i.style.color=e,n.append(i),n}button(t,e){const n=Z("button","big",t);return n.addEventListener("click",()=>this.input.trigger(e)),n}heroPicker(){const t=Z("div","heroes"),e=_v(Ei.map(n=>n.id));for(const n of Ei){const i=Z("div","hero"),a=mo(n.weapon);i.style.setProperty("--c",a.color);const r=Z("img");r.src=e[n.id],r.alt="";const l=Z("div","weapon");l.append(Wa(n.weapon),a.name),i.append(r,Z("h2","",n.name),l),i.append(Z("div","good",Dl(n)),Z("div","each","every level")),i.addEventListener("click",()=>{var o;return(o=this.onHero)==null?void 0:o.call(this,n)}),this.heroCards.set(n.id,i),t.append(i)}return t}coopPanel(){const t=Z("div","cooppanel"),e=this.nameInput;e.type="text",e.placeholder="Your name",e.maxLength=12,e.value=Td(),e.addEventListener("change",()=>Uc(e.value.trim()));const n=Z("button","big plain","HOST CO-OP");n.addEventListener("click",()=>{var l;return(l=this.onHost)==null?void 0:l.call(this,e.value)});const i=this.codeInput;i.type="text",i.placeholder="Room code",i.className="code",i.maxLength=Ra+2,i.addEventListener("input",()=>i.value=kd(i.value));const a=()=>{var l;i.value.length===Ra?(l=this.onJoin)==null||l.call(this,i.value,e.value):this.setCoopStatus(`A room code has ${Ra} letters and numbers. Ask the host for it.`,!0)};i.addEventListener("keydown",l=>{l.key==="Enter"&&a()});const r=Z("button","big plain","JOIN");return r.addEventListener("click",a),this.joinRow.append(e,n,Z("span","","or"),i,r),this.roomBox.style.display="none",t.append(this.joinRow,this.roomBox,this.coopStatus),t}setCoopStatus(t,e=!1){this.coopStatus.textContent=t,this.coopStatus.classList.toggle("bad",e)}setCode(t){this.codeInput.value=t}setConnecting(t){this.joinRow.classList.toggle("off",t)}setLobby(t){this.joinRow.style.display=t?"none":"",this.roomBox.style.display=t?"":"none",this.room=t,this.layoutStart(),this.leaveButton.style.display=t?"":"none",this.quitButton.style.display=this.menuButton.style.display=t?"none":"",this.pauseTitle.textContent=t?"MENU":"PAUSED",this.pauseNote.textContent=t?"The game goes on for your team: you can still be hurt.":"";const e=!!t&&!t.host;if(this.overButtons.style.display=e?"none":"",this.overWait.textContent=e?"Waiting for the host to start again...":"",this.overWait.parentElement.style.display=t?"":"none",!t)return;const n=Z("div","roomcode");n.append(Z("span","","ROOM CODE"),Z("b","",t.code));const i=["localhost","127.0.0.1","[::1]"].includes(location.hostname),a=Z("button","big plain",i?"COPY CODE":"COPY INVITE LINK");a.addEventListener("click",()=>{var c;const o=i?t.code:`${location.origin}${location.pathname}?join=${t.code}`;(c=navigator.clipboard)==null||c.writeText(o).then(()=>a.textContent="COPIED")});const r=Z("button","big plain","LEAVE");r.addEventListener("click",()=>{var o;return(o=this.onLeave)==null?void 0:o.call(this)}),n.append(a,r);const l=Z("div","roomlist");for(const o of t.players){const c=Z("div");c.style.color=Uo[o.id%Uo.length],c.append(Z("b","",o.name),Z("span","",` · ${o.hero}${o.you?" (you)":""}`)),l.append(c)}this.roomBox.replaceChildren(n,l),this.setCoopStatus(t.host?"Friends join with this code. Start when everyone is here.":"Pick your hero. The host starts the game.")}markHero(t){for(const[e,n]of this.heroCards)n.classList.toggle("on",e===t.id)}controlsText(){const t=Z("p");return t.innerHTML="WASD move &nbsp;·&nbsp; mouse look &nbsp;·&nbsp; Space jump &nbsp;·&nbsp; C slide &nbsp;·&nbsp; E use &nbsp;·&nbsp; Esc pause &nbsp;·&nbsp; F fullscreen &nbsp;·&nbsp; M mute<br>Controller: left stick move, right stick look, A jump, B slide, Y use / reroll, Start pause",t}settingsPanel(){const t=Z("div","settings");for(const e of Xv){t.append(Z("div","",e.label));const n=Z("div","val");if(e.range){const[i,a,r]=e.range,l=Z("input");l.type="range",l.min=String(i),l.max=String(a),l.step=String(r),l.addEventListener("input",()=>mr({[e.key]:Number(l.value)})),bo(o=>{const c=o[e.key];l.value=String(c),n.textContent=e.fmt?e.fmt(c):String(c)}),t.append(l,n)}else{const i=Z("input");i.type="checkbox",i.addEventListener("change",()=>mr({[e.key]:i.checked})),bo(r=>{i.checked=r[e.key],n.textContent=i.checked?"ON":"OFF"});const a=Z("div");a.append(i),t.append(a,n)}}return t}setSeed(t){this.seedText.textContent="Map seed: "+t}show(t){if(this.shown!==t){this.shown=t,this.askQuit(!1),t==="menu"&&this.showMenuPage("home"),this.hudBox.classList.toggle("hidden",t==="menu"||t==="start"||t==="gameover");for(const[e,n]of Object.entries(this.overlays))n.classList.toggle("show",e===t)}}showCards(t,e,n,i){this.choiceTitle.textContent=t,this.choiceTitle.style.color=e,this.cardsBox.replaceChildren(...n.map((a,r)=>{const l=Z("div","card");l.style.setProperty("--c",a.color);const o=Z("div","top");o.append(Z("span","",`[${r+1}]`),Z("span","tag",a.tag)),l.append(o),a.icon&&l.append(Wa(a.icon));const c=a.augment&&fo.get(a.augment);c&&l.append(Qo(c)),l.append(Z("h2","",a.title)),a.rarity&&l.append(Z("div","rarity",a.rarity)),a.desc&&l.append(Z("div","desc",a.desc));for(const h of a.lines)l.append(Z("div","line",h));return l.addEventListener("click",()=>this.input.trigger(`choose${r+1}`)),l})),this.choiceHint.textContent=`Press ${n.map((a,r)=>r+1).join(" / ")}, click a card, or use the D-pad`,this.rerollHint.textContent=i>0?`R / Y: reroll (${i} left)`:"",this.show("choice")}fillBuild(t){this.fillWeaponStats(t,this.pauseStats,!0);const e=t.player,n=t.hero,i=Z("div","brow");i.append(Wa(n.weapon),Z("span","bname",e.level>1?Dl(n,e.level-1):"Nothing yet"),Z("span","bval",`${Dl(n)} every level`));const a=[Z("h3","",`${n.name.toUpperCase()} · LEVEL ${e.level}`),i,Z("h3","","AUGMENTS")];e.augments.size===0&&a.push(Z("div","none","None yet"));for(const[l,o]of e.augments){const c=fo.get(l);if(!c)continue;const h=Z("div","brow");h.append(Qo(c),Z("span","bname",`${c.name} ${o.level}`),Z("span","bval",po(c,o.bonus))),a.push(h)}const r=Fd.filter(l=>t.shrines.taken.has(l.id));if(r.length>0){a.push(Z("h3","","SHRINES"));for(const l of r){const o=Z("div","brow"),c=Z("span","sw");c.style.background=l.color;const h=t.shrines.taken.get(l.id);o.append(c,Z("span","bname",h>1?`${l.name} x${h}`:l.name),Z("span","bval",t.shrines.totalText(l))),a.push(o)}}a.push(Z("h3","",`ITEMS · GOLD ${Math.floor(e.gold)}`)),e.items.size===0&&a.push(Z("div","none","None yet (buy chests with gold, E)"));for(const[l,o]of e.items){const c=Gh.get(l);if(!c)continue;const h=Z("div","brow"),u=Z("span","sw");u.style.background=Gi[c.rarity].color,h.append(u,Z("span","bname",o>1?`${c.name} x${o}`:c.name),Z("span","bval",c.desc)),a.push(h)}this.build.replaceChildren(...a)}showGameOver(t,e,n,i){this.overTitle.textContent=i?"VICTORY":"YOU FELL",this.overTitle.style.color=i?"#ffd24a":"#d9483b",this.summary.innerHTML=(i?`The Hollow King is dead${e&&e.wins>1?` (win number ${e.wins})`:""}<br>`:`Stage ${t.run.stage.index+1} of ${Ca.length}: ${t.run.stage.name}<br>`)+`${i?"Time":"Survived"} ${Va(t.time)} &nbsp;·&nbsp; ${t.kills} kills &nbsp;·&nbsp; level ${t.player.level}<br>`+(e?n&&!i?'<b style="color:#9ad25a">NEW BEST TIME</b>':`Best: ${Va(e.bestTime)} · ${e.bestKills} kills`:`Co-op with ${t.units.length} player${t.units.length===1?"":"s"}`),this.fillWeaponStats(t,this.weaponStats),this.show("gameover")}fillWeaponStats(t,e,n=!1){const i=t.weapons.reduce((l,o)=>l+o.damageDone,0),a=Z("tr");for(const l of["Weapon","Level","Damage","Share",...n?["DPS now"]:[],"Avg DPS","Kills"])a.append(Z("th","",l));const r=[...t.weapons].sort((l,o)=>o.damageDone-l.damageDone).map((l,o)=>{const c=mo(l.id),h=Z("tr",o===0&&l.damageDone>0?"top":""),u=Z("td");u.append(Wa(l.id),c.name);const f=i>0?l.damageDone/i:0,d=Z("td"),p=Z("div","meter"),x=Z("div");x.style.width=`${f*100}%`,x.style.background=c.color,p.append(x),d.append(p,Z("span","",`${Math.round(f*100)}%`));const m=Math.max(1,t.time-l.acquiredAt);return h.append(u,Z("td","",String(l.level)),Z("td","",Yr(l.damageDone)),d,...n?[Z("td","",Yr(l.currentDps(t.time)))]:[],Z("td","",Yr(l.damageDone/m)),Z("td","",String(l.kills))),h});e.replaceChildren(a,...r)}banner(t,e,n,i="#d9483b"){this.bannerEl.textContent=t,this.bannerEl.style.color=i,this.bannerUntil=n+e,this.bannerEl.classList.add("show")}curtain(t){this.curtainEl.textContent=t??"",this.curtainEl.classList.toggle("show",t!==null)}clearBanner(){this.bannerUntil=-1,this.bannerEl.classList.remove("show")}update(t,e,n){var D;const i=t.player;this.bannerUntil>=0&&t.time>=this.bannerUntil&&(this.bannerUntil=-1,this.bannerEl.classList.remove("show")),this.xp.style.width=`${i.xp/i.xpToNext*100}%`,this.hpFill.style.width=`${Math.max(0,i.hp/i.maxHp)*100}%`,this.setText("hp",this.hpText,`${Math.ceil(Math.max(0,i.hp))} / ${Math.round(i.maxHp)}`),this.setText("level",this.level,`LEVEL ${i.level}`);const a=t.run;this.setText("timer",this.seconds,Va(a.time)),this.hundredths.textContent=String(Math.floor(a.time%1*100)).padStart(2,"0");const r=a.next,l=a.reaping?"Final swarm":t.hordeLeft>0?`Swarm · ${Math.ceil(t.hordeLeft)}s`:r?`${r.kind==="mini"?"Mini-boss":r.kind==="swarm"?"Swarm":"Reapers"} in ${Va(r.in)}`:"";this.clockFill.style.width=`${Math.min(1,a.time/qr.reapers.at)*100}%`;const o=(D=a.altar)==null?void 0:D.phase,c=Zu(be[a.stage.boss].name??""),h=a.stage.final?[[`Defeat <em>${c}</em>`,!1]]:o==="open"||o==="leaving"?[[`Defeat <em>${c}</em>`,!0],['Enter the <em class="go">Portal</em>',!1]]:o==="fight"||o==="calling"?[["Find the <em>Boss Shrine</em>",!0],[`Defeat <em>${c}</em>`,!1]]:[["Find the <em>Boss Shrine</em>",!1]],u=`${a.stage.index}|${l}|${h.join()}`;u!==this.last.wave&&(this.last.wave=u,this.stageNo.textContent=String(a.stage.index+1),this.clockText.textContent=l,this.clockBar.classList.toggle("hot",a.reaping||t.hordeLeft>0||!!r&&r.in<30),this.clockBar.style.display=a.stage.final?"none":"",this.waveInfo.innerHTML="<h4>Objective:</h4>"+h.map(([L,w])=>`<div class="${w?"done":""}"><i></i><span>${L}</span></div>`).join(""));const f=t.boss&&!t.boss.dead?t.boss:null,d=f?`${Math.ceil(f.hp/f.maxHp*200)}|${f.kind}`:"";d!==this.last.boss&&(this.last.boss=d,this.bossBar.classList.toggle("show",!!f),f&&(this.bossFill.style.width=`${Math.max(0,f.hp/f.maxHp*100)}%`,this.bossName.textContent=Zu(be[f.kind].name??""),this.bossTitle.textContent=Vv[f.kind]??"",this.bossHp.textContent=`${Math.ceil(f.hp).toLocaleString("en")} / ${Math.round(f.maxHp).toLocaleString("en")}`)),this.setText("kills",this.kills,`${t.kills.toLocaleString("en")}`),this.setText("gold",this.gold,Math.floor(i.gold).toLocaleString("en"));const p=t.loot.nearChest,x=t.loot.chestCost,m=a.usable(t.local),g=m?null:t.shrines.inside,M=Fv(t),_=M?`no|${M}`:m?m.phase==="idle"?`no|E  Call ${be[a.stage.boss].name}`:`ok|E  Enter the portal to ${Ca[a.stage.index+1].name}`:g?`shrine|Shrine · charging ${Math.floor(g.charge*100)}%`:p?`${i.gold>=x?"ok":"no"}|E  Open chest · ${x} gold`:"";_!==this.last.prompt&&(this.last.prompt=_,this.prompt.textContent=_.split("|")[1]??"",this.prompt.classList.toggle("show",_!==""),this.prompt.classList.toggle("poor",_.startsWith("no")),this.prompt.classList.toggle("shrine",!!g&&!M),this.prompt.style.setProperty("--sc",g?g.color:""));const y=[];i.rageTime>0&&y.push(`<span style="color:${ar.rage.color}">RAGE ${Math.ceil(i.rageTime)}</span>`),i.doubleXpTime>0&&y.push(`<span style="color:${ar.doubleXp.color}">2x XP ${Math.ceil(i.doubleXpTime)}</span>`),t.freezeTime>0&&y.push(`<span style="color:${ar.freeze.color}">FREEZE ${Math.ceil(t.freezeTime)}</span>`),i.overdriveTime>0&&y.push(`<span style="color:#ffae00">OVERDRIVE ${Math.ceil(i.overdriveTime)}</span>`),i.invisTime>0&&y.push('<span style="color:#c8d6ff">HIDDEN</span>'),i.shield>0&&y.push(`<span style="color:#ff8fa3">SHIELD ${Math.ceil(i.shield)}</span>`);const A=y.join(" &nbsp; ");A!==this.last.buffs&&(this.last.buffs=A,this.buffs.innerHTML=A);const T=t.weapons.map(L=>`${L.id}:${L.level}`).join(",");T!==this.last.weapons&&(this.last.weapons=T,this.meters=[],this.weapons.replaceChildren(...t.weapons.map(L=>{const w=mo(L.id),R=Z("div","slot"),I=Z("div","meter"),P=Z("div");P.style.background=w.color,I.append(P);const k=Z("span","wdps");return this.meters.push({fill:P,dps:k}),R.append(Wa(L.id),Z("b","",String(L.level)),I,k),R})),this.meterTime=-1);const v=[...i.augments].map(([L,w])=>`${L}:${w.level}`).join();v!==this.last.augs&&(this.last.augs=v,this.augs.replaceChildren(...[...i.augments].flatMap(([L,w])=>{const R=fo.get(L);if(!R)return[];const I=Z("div","slot");return I.append(Qo(R),Z("b","",String(w.level))),[I]})));const S=[...i.items].join();if(S!==this.last.items&&(this.last.items=S,this.items.replaceChildren(...[...i.items].flatMap(([L,w])=>{const R=Gh.get(L);if(!R)return[];const I=Z("div","chip",R.name.split(/[\s-]+/).map(P=>P[0]).join("").slice(0,2).toUpperCase());return I.style.setProperty("--c",Gi[R.rarity].color),w>1&&I.append(Z("small","",`x${w}`)),[I]}))),this.meterTime<0||t.time-this.meterTime>=.25||t.time<this.meterTime){this.meterTime=t.time;const L=t.weapons.reduce((w,R)=>w+R.damageDone,0);t.weapons.forEach((w,R)=>{const I=this.meters[R];I&&(I.fill.style.width=`${L>0?w.damageDone/L*100:0}%`,I.dps.textContent=Yr(w.currentDps(t.time)))}),this.shown==="pause"&&this.fillWeaponStats(t,this.pauseStats,!0)}this.hurt.style.opacity=Wn.damageFlash?String(Math.min(1,e*2.5)):"0",Wn.showFps&&(this.fps.textContent=n)}setText(t,e,n){this.last[t]!==n&&(this.last[t]=n,e.textContent=n)}}function Yr(s){return s<1e3?String(Math.round(s)):s<1e6?`${(s/1e3).toFixed(s<1e4?1:0)}k`:`${(s/1e6).toFixed(1)}M`}const xa=Y.thirdPerson.damageNumbers,qv={normal:{color:"#fff6e0",size:1},crit:{color:"#ffc928",size:1.45},dot:{color:"#9be86a",size:.8},player:{color:"#ff5a4a",size:1.25}};class Yv{constructor(t){b(this,"canvas");b(this,"ctx");b(this,"list",[]);b(this,"v",new z);b(this,"dpr",1);this.canvas=document.createElement("canvas"),this.canvas.className="dmgnums",t.prepend(this.canvas),this.ctx=this.canvas.getContext("2d")}clear(){this.list.length=0}add(t,e,n,i,a,r){if(!(a<=0)){for(const l of this.list)if(l.key===t&&l.kind===r&&l.age<xa.mergeWindow){l.amount+=a,l.x=e,l.y=n,l.z=Math.max(l.z,i),l.age=Math.min(l.age,xa.mergeWindow*.5);return}if(this.list.length>=xa.max){const l=c=>c.kind==="normal"||c.kind==="dot";let o=-1;for(let c=0;c<this.list.length;c++){const h=this.list[c];l(h)&&(o<0||h.age>this.list[o].age)&&(o=c)}if(o<0)return;this.list.splice(o,1)}this.list.push({key:t,x:e,y:n,z:i,amount:a,kind:r,age:0,drift:(Math.random()-.5)*40})}}draw(t,e,n){const i=this.canvas,a=Math.min(window.devicePixelRatio||1,2),r=Math.round(i.clientWidth*a),l=Math.round(i.clientHeight*a);(i.width!==r||i.height!==l||a!==this.dpr)&&(i.width=r,i.height=l,this.dpr=a);const o=this.ctx;if(o.clearRect(0,0,r,l),!n)return;const c=xa.lifetime,h=Math.max(11,l*xa.fontScale);o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";let u=0;for(const f of this.list){if(f.age+=e,f.age>=c||(this.list[u++]=f,this.v.set(f.x,f.z+xa.rise*Math.sqrt(f.age/c),f.y).project(t),this.v.z>1||this.v.z<-1))continue;const d=(this.v.x*.5+.5)*r+f.drift*f.age*a,p=(-this.v.y*.5+.5)*l;if(d<-50||d>r+50||p<-50||p>l+50)continue;const x=qv[f.kind],m=f.age/c,g=f.age<.08?1+(1-f.age/.08)*.5:1,M=h*x.size*g*(m>.7?1-(m-.7)*.8:1);o.globalAlpha=m>.6?1-(m-.6)/.4:1,o.font=`bold ${M.toFixed(1)}px 'Chakra Petch', sans-serif`;const _=f.kind==="player"?`-${Ku(f.amount)}`:Ku(f.amount);o.lineWidth=Math.max(2,M*.18),o.strokeStyle="rgba(8, 8, 14, 0.85)",o.strokeText(_,d,p),o.fillStyle=x.color,o.fillText(_,d,p)}this.list.length=u,o.globalAlpha=1}}function Ku(s){return s>=1e4?`${(s/1e3).toFixed(s>=1e5?0:1)}k`:s>=10?String(Math.round(s)):s>=1?s.toFixed(0):s.toFixed(1)}const Ju={pause:["Escape","KeyP"],confirm:["Enter","Space"],jump:["Space"],slide:["KeyC"],interact:["KeyE"],reroll:["KeyR"],prev:["ArrowLeft","KeyA"],next:["ArrowRight","KeyD"],heroes:["KeyH"],up:["ArrowUp","KeyW"],down:["ArrowDown","KeyS"],back:["Escape"],choose1:["Digit1","Numpad1"],choose2:["Digit2","Numpad2"],choose3:["Digit3","Numpad3"],fullscreen:["KeyF","F11"],toggleFps:["F3"],mute:["KeyM"]},Zr={up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"]},Qu={pause:[9],confirm:[0],jump:[0],slide:[1],interact:[3],reroll:[3],prev:[14],next:[15],heroes:[3],up:[12],down:[13],back:[1],choose1:[14,2],choose2:[13,0],choose3:[15,1],fullscreen:[],toggleFps:[8],mute:[]},kl=.18,Zv=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","F3","F11"]);class Kv{constructor(t){b(this,"move",{x:0,y:0});b(this,"look",{x:0,y:0});b(this,"lastDevice","keyboardMouse");b(this,"onLockChange",null);b(this,"held",new Set);b(this,"queued",new Set);b(this,"pressedNow",new Set);b(this,"mouseDX",0);b(this,"mouseDY",0);b(this,"padPrev",[]);b(this,"wantLock",!1);this.lockTarget=t,window.addEventListener("keydown",e=>{if(!(e.target instanceof HTMLInputElement&&e.target.type==="text")){if(Zv.has(e.code)&&e.preventDefault(),this.lastDevice="keyboardMouse",!e.repeat)for(const[n,i]of Object.entries(Ju))i.includes(e.code)&&this.queued.add(n);this.held.add(e.code)}}),window.addEventListener("keyup",e=>this.held.delete(e.code)),window.addEventListener("blur",()=>this.held.clear()),document.addEventListener("mousemove",e=>{this.locked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY,this.lastDevice="keyboardMouse")}),document.addEventListener("pointerlockchange",()=>{var e;return(e=this.onLockChange)==null?void 0:e.call(this,this.locked)}),t.addEventListener("click",()=>{this.wantLock&&!this.locked&&this.requestLock()})}get locked(){return document.pointerLockElement===this.lockTarget}lockPointer(){this.wantLock=!0,this.requestLock()}requestLock(){var t;if(!this.locked)try{const e=this.lockTarget.requestPointerLock();(t=e==null?void 0:e.catch)==null||t.call(e,()=>{})}catch{}}unlockPointer(){this.wantLock=!1,this.locked&&document.exitPointerLock()}trigger(t){this.queued.add(t)}pressed(t){return this.pressedNow.has(t)}down(t){return Ju[t].some(e=>this.held.has(e))||Qu[t].some(e=>this.padPrev[e])}update(t){var h;this.pressedNow=this.queued,this.queued=new Set;const e=u=>u.some(f=>this.held.has(f));let n=(e(Zr.right)?1:0)-(e(Zr.left)?1:0),i=(e(Zr.up)?1:0)-(e(Zr.down)?1:0);const a=Wn.mouseSensitivity/1e3;let r=this.mouseDX*a,l=this.mouseDY*a;this.mouseDX=0,this.mouseDY=0;const o=((h=navigator.getGamepads)==null?void 0:h.call(navigator).find(u=>u&&u.connected))??null;if(o){const u=g=>Math.abs(g)<kl?0:(g-Math.sign(g)*kl)/(1-kl),f=u(o.axes[0]??0),d=u(o.axes[1]??0),p=u(o.axes[2]??0),x=u(o.axes[3]??0);(f||d||p||x)&&(this.lastDevice="gamepad"),n+=f,i-=d,r+=p*Wn.stickSensitivity*t,l+=x*Wn.stickSensitivity*t;const m=o.buttons.map(g=>g.pressed);for(const[g,M]of Object.entries(Qu))M.some(_=>m[_]&&!this.padPrev[_])&&(this.pressedNow.add(g),this.lastDevice="gamepad");this.padPrev=m}else this.padPrev=[];const c=Math.hypot(n,i);this.move.x=c>1?n/c:n,this.move.y=c>1?i/c:i,this.look.x=r,this.look.y=Wn.invertY?-l:l}}const Jv=[["boss",620,60],["tank",400,-250],["tank",430,330],["phantom",520,-400],["charger",270,-165],["charger",300,215],["runner",190,-90],["runner",230,120],["runner",330,-60],["runner",350,150],["bomber",340,-330],["hive",640,-260],["runner",470,-160],["runner",480,230],["tank",660,330]];function Qv(s,t){const e=s.local,{x:n,y:i}=e.player;let a=0,r=1/0;for(let c=0;c<24;c++){const h=c/24*Math.PI*2,u=Math.sin(h),f=Math.cos(h);let d=0;for(const p of[-.45,-.2,0,.2,.45]){const x=n-(u+f*p)*650,m=i-(f-u*p)*650;d+=(1-t.raycast(n,e.pz+45,i,x,t.heightAt(x,m)+60,m))*3+Math.abs(t.heightAt(x,m)-e.pz)/150}d+=(1-t.raycast(n,e.pz+45,i,n+u*290,e.pz+70,i+f*290))*30,d<r&&(r=d,a=h)}const l=Math.sin(a),o=Math.cos(a);e.heading=a,s.enemies.length=0;for(const[c,h,u]of Jv){const f=n-l*h+o*u,d=i-o*h-l*u;if(t.wall(f,d,24,t.heightAt(f,d),20))continue;const p=s.spawnEnemy(c,f,d);p.heading=Math.atan2(n-f,i-d),p.fireTimer=1e9}return{angle:a}}function jv(s){s.enemies.length=0,s.local.heading=0}const So={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class t2 extends na{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Tn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pr.clone(t.uniforms),this.material=new Tn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Xo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ju extends na{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class e2 extends na{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class n2{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ot);this._width=n.width,this._height=n.height,e=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new t2(So),this.copyPass.material.blending=Ks,this.timer=new hm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}ju!==void 0&&(r instanceof ju?n=!0:r instanceof e2&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Kr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class i2 extends na{constructor(){super(),this.isOutputPass=!0,this.uniforms=pr.clone(Kr.uniforms),this.material=new ad({name:Kr.name,uniforms:this.uniforms,vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader}),this._fsQuad=new Xo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===th?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===eh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class s2 extends na{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ut}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const a2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ka extends na{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Ot(t.x,t.y):new Ot(256,256),this.clearColor=new ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(a,r,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new zn(a,r,{type:On,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new zn(a,r,{type:On,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),r=Math.round(r/2)}const l=a2;this.highPassUniforms=pr.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tn({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const o=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ot(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pr.clone(So.uniforms),this.blendMaterial=new Tn({uniforms:this.copyUniforms,vertexShader:So.vertexShader,fragmentShader:So.fragmentShader,premultipliedAlpha:!0,blending:cn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ut,this._oldClearAlpha=1,this._basic=new te,this._fsQuad=new Xo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Ot(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=ka.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[o]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=ka.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[o]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const i=[],a=[];for(let r=1;r<t;r+=2){const l=e[r],o=r+1<t?e[r+1]:0,c=l+o;i.push((r*l+(r+1)*o)/c),a.push(c)}return new Tn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ot(.5,.5)},direction:{value:new Ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Tn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ka.BlurDirectionX=new Ot(1,0);ka.BlurDirectionY=new Ot(0,1);function r2(){const s="#2a2530",t="#3d3744",e=(i,a)=>new xn(i,a,5),n=[V(new ve(118,132,12,10),s,0,6,0),V(new ve(94,104,12,10),t,0,17,0),V(At(34,28,24),"#d6c9a6",0,214,6),V(At(24,12,20),"#b5a682",0,195,9),Nt(V(At(9,9,3),"#ff2a1a",-8,214,19,0,0,-.3),3),Nt(V(At(9,9,3),"#ff2a1a",8,214,19,0,0,.3),3)];for(const i of[-1,1])n.push(V(At(34,40,44),t,i*74,40,0),V(At(24,130,30),s,i*76,110,0,0,0,-i*.03),V(At(28,26,34),t,i*66,184,0,0,0,i*.5),V(At(46,20,28),s,i*34,200,0,0,0,-i*.12),V(e(13,74),"#17131a",i*96,214,0,0,0,-i*.5),V(e(8,44),"#17131a",i*28,238,-2,0,0,-i*.3),V(e(7,34),"#17131a",i*94,108,0,0,0,-i*1.3),Nt(V(At(3,74,3),"#ff3a1a",i*75,108,16,0,0,-i*.03),1.8));for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.39;n.push(V(e(7,40),"#17131a",Math.cos(a)*112,28,Math.sin(a)*112,Math.sin(a)*.25,0,-Math.cos(a)*.25))}return ui(Se(n),Kt.brick)}function o2(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");t.translate(128,128);const e=t.createRadialGradient(0,0,0,0,0,126);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.65)"),e.addColorStop(.9,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-128,-128,256,256),t.globalCompositeOperation="destination-out";for(let n=0;n<6;n++)for(let i=0;i<60;i++){const a=i/60,r=n/6*Math.PI*2+a*3.6;t.fillStyle="rgba(0,0,0,0.35)",t.beginPath(),t.arc(Math.cos(r)*(14+a*108),Math.sin(r)*(14+a*108),4+a*9,0,7),t.fill()}return new Ho(s)}class l2{constructor(t){b(this,"group",new Si);b(this,"portal");b(this,"back");b(this,"beam");b(this,"ring");const e=(i,a={})=>new Re(i,new te({transparent:!0,depthWrite:!1,side:Te,...a})),n=o2();this.portal=e(new Qs(1,40),{map:n}),this.back=e(new Qs(1,40),{map:n}),this.portal.position.set(0,112,3),this.back.position.set(0,112,-3),this.beam=e(new ve(20,34,2600,10,1,!0).translate(0,1500,0),{fog:!1}),this.ring=e(new li(.94,1,56).rotateX(-Math.PI/2)),this.ring.position.y=26,this.group.add(new Re(r2(),Es()),this.portal,this.back,this.beam,this.ring),this.group.visible=!1,t.add(this.group)}draw(t,e){const n=t.run.altar;if(this.group.visible=!!n,!n)return;this.group.position.set(n.x,n.z,n.y);const i=n.phase==="open"||n.phase==="leaving",a=n.phase==="calling",r=i?n.phase==="open"?Math.min(1,n.age/.8):1+n.age*.25:a?.55+Math.sin(e*30)*.05:0;this.portal.visible=this.back.visible=r>0,this.portal.scale.set(56*r,84*r,1),this.back.scale.set(-60*r,88*r,1),this.portal.rotation.z=e*.9,this.back.rotation.z=-e*.5,this.portal.material.color.setRGB(i?.35:1.5,i?1.05:.16,i?1.6:.1),this.back.material.color.setRGB(i?.35:.5,i?.12:.02,i?.85:.04);const l=n.phase==="fight";this.beam.visible=!l,this.beam.material.color.setRGB(i?.15:1,i?.65:.06,i?1:.05),this.beam.material.opacity=.32+Math.sin(e*2.5)*.08+(a?.4:0);const o=150+Math.sin(e*2)*6;this.ring.visible=!l,this.ring.scale.set(o,1,o),this.ring.position.y=3,this.ring.material.color.copy(this.beam.material.color)}}const Ea=Y.thirdPerson,$s=Math.PI*2;function c2(s,t,e,n){const i=be[t.kind],a=i.attacks;if(!a)return null;const r=s.player,l=r.x-t.x,o=r.y-t.y,c=Math.hypot(l,o)||1,h={x:0,y:0,speed:0};if(t.phase==="dash"){(t.phaseTimer-=e)<=0&&(t.phase="move"),t.heading=Math.atan2(t.dirX,t.dirY);const d=a[(t.step+a.length-1)%a.length];return{x:t.dirX,y:t.dirY,speed:d.type==="charge"?d.speed:t.speed}}if(t.phase==="blink")return(t.phaseTimer-=e)<=0&&(s.blinkMark(t.x,t.y),t.x=t.dirX,t.y=t.dirY,t.z=s.world.heightAt(t.x,t.y),t.vz=t.kx=t.ky=0,t.phase="move",s.hooks.sound("blink",t.x,t.y)),h;if(t.volley>0){for(t.volleyTimer-=e;t.volley>0&&t.volleyTimer<=0;){t.volleyTimer+=.075,t.volley-=3,t.spin+=.23;const d=a[(t.step+a.length-1)%a.length];for(let p=0;p<3;p++)Oc(s,t,t.spin+p/3*$s,330,d.type==="spiral"?d.damage:8);s.hooks.sound("enemyShot",t.x,t.y)}return h}t.fireTimer-=e;const u=a[t.step%a.length];if(t.fireTimer>0)return t.fireTimer<Ea.boss.plantTime?h:null;if(!n||c>Ea.boss.burstRange)return t.fireTimer=.5,null;t.step++;const f=Ea.boss.furyCooldown+(1-Ea.boss.furyCooldown)*(t.hp/t.maxHp);return t.fireTimer=u.cooldown*(i.rank==="mini"?1:f),h2(s,t,u,l/c,o/c),h}function Oc(s,t,e,n,i){const a=n*s.bossScale.shotSpeed,r=Math.cos(e),l=Math.sin(e);s.shots.push({x:t.x+r*t.r*.8,y:t.y+l*t.r*.8,z:t.z+Ea.boss.shotHeight,vx:r*a,vy:l*a,vz:0,r:Ea.boss.shotRadius,damage:i*s.scale.damage,life:Y.hostileProjectileLifetime*1.5,dead:!1})}function h2(s,t,e,n,i){const a=s.player,r=Math.atan2(i,n),l=s.scale.damage,o=(h,u,f,d,p,x,m,g=0)=>{s.world.beyond(u,f)>0||s.zones.push({kind:h,x:u,y:f,z:s.world.heightAt(u,f),r:d,age:0,delay:p,life:x,hostile:!0,damage:m*l,every:g,tick:0,knockback:0,source:null})},c=(h,u,f)=>{for(const d of s.units)if(d.targetable)for(let p=0;p<h;p++){const x=Math.random()*$s,m=p===0?0:90+Math.random()*u;f(d.player.x+(p===0?d.runX*.45:Math.cos(x)*m),d.player.y+(p===0?d.runY*.45:Math.sin(x)*m),p)}};switch(e.type){case"ring":{const h=Math.random()*$s;for(let u=0;u<e.count;u++)Oc(s,t,h+u/e.count*$s,e.speed,e.damage);s.hooks.sound("enemyShot",t.x,t.y);break}case"fan":for(let h=0;h<e.count;h++)Oc(s,t,r+(h/(e.count-1)-.5)*e.spread,e.speed,e.damage);s.hooks.sound("enemyShot",t.x,t.y);break;case"spiral":t.volley=e.count,t.volleyTimer=0,t.spin=r;break;case"meteors":c(e.count,420,(h,u,f)=>o("meteor",h,u,e.r,1.1+f*.12,.3,e.damage)),s.hooks.sound("chargeUp",t.x,t.y);break;case"pools":c(e.count,380,(h,u)=>o("fire",h,u,e.r,1,e.life,e.damage,.5)),s.hooks.sound("chargeUp",t.x,t.y);break;case"spikes":for(let h=0;h<e.lines;h++){const u=r+(h-(e.lines-1)/2)*.42;for(let f=0;f<11;f++){const d=t.r+40+f*78;o("spike",t.x+Math.cos(u)*d,t.y+Math.sin(u)*d,50,.55+f*.05,.7,e.damage)}}s.hooks.sound("chargeUp",t.x,t.y);break;case"quake":for(let h=0;h<e.rings;h++){const u=t.r+60+h*125,f=Math.ceil(u*$s/105);for(let d=0;d<f;d++)o("spike",t.x+Math.cos(d/f*$s)*u,t.y+Math.sin(d/f*$s)*u,50,.6+h*.32,.6,e.damage)}s.hooks.sound("chargeUp",t.x,t.y);break;case"charge":t.phase="dash",t.phaseTimer=e.time,t.dirX=n,t.dirY=i,s.hooks.sound("quake",t.x,t.y);break;case"summon":s.brood(t,e.kind,e.count);break;case"blink":{const h=s.blinkSpot(e.distance);if(!h)break;t.phase="blink",t.phaseTimer=.6,t.dirX=h.x,t.dirY=h.y,s.blinkMark(h.x,h.y),s.hooks.sound("blink",a.x,a.y);break}}}const tf=Y.thirdPerson.map,Qn=tf.gridSize*tf.blockSize,qo=Qn,rr=Y.thirdPerson,Fi=rr.stageClock,zs=rr.bossShrine,Od=["idle","calling","fight","open","leaving"];class u2{constructor(t){b(this,"stage");b(this,"time",0);b(this,"altar",null);b(this,"won",!1);b(this,"due",[]);b(this,"boss",null);b(this,"contractClock",0);b(this,"wonAge",0);this.sim=t,this.stage=t.world.stage}begin(){const t=this.stage=this.sim.world.stage;this.time=0,this.boss=null,this.altar=null,this.contractClock=0,this.due=t.final?[]:[...Fi.minis.map((e,n)=>({at:e,kind:"mini",name:t.minis[n%t.minis.length],warned:!1})),...Fi.swarms.map(e=>({at:e,kind:"swarm",name:"",warned:!1})),{at:Fi.reapers.at,kind:"reapers",name:"",warned:!1}].sort((e,n)=>e.at-n.at)}place(){const t=this.sim;if(this.stage.final)return;const e=t.world,{x:n,y:i}=t.player;let a=null,r=0;for(let l=0;l<3e3;l++){const o=Math.random()*Qn,c=Math.random()*Qn,h=Math.hypot(o-n,c-i);if(e.beyond(o,c)>-420||a&&h<=r)continue;const u=e.heightAt(o,c);if(t.shrines.openAround(t,o,c,u)&&(a={x:o,y:c,z:u,phase:"idle",age:0},r=h,h>zs.minDistance))break}this.altar=a}get next(){const t=this.stage.final?void 0:f2().find(e=>e.at>this.time);return t?{kind:t.kind,in:t.at-this.time}:null}get reaping(){return!this.stage.final&&this.time>=Fi.reapers.at}usable(t){const e=this.altar;if(!e||e.phase!=="idle"&&e.phase!=="open")return null;const n=t.player;return Math.hypot(n.x-e.x,n.y-e.y)<zs.useRadius&&Math.abs(t.pz-e.z)<90?e:null}use(){var e,n;const t=this.usable(this.sim.me);return!t||!this.sim.me.targetable?!1:(t.phase=t.phase==="idle"?"calling":"leaving",t.age=0,t.phase==="calling"?((n=(e=this.sim.hooks).banner)==null||n.call(e,`${be[this.stage.boss].name} AWAKENS`,zs.callTime,"#ff4a6a"),this.sim.hooks.sound("bossWarning")):this.sim.hooks.sound("portal",t.x,t.y),!0)}get leaving(){var t;return((t=this.altar)==null?void 0:t.phase)==="leaving"&&this.altar.age>=zs.leaveTime&&!this.sim.units.some(e=>e.busy)}get finished(){return this.won&&this.wonAge>3.5}update(t){var i,a,r,l,o,c;const e=this.sim,n=e.hooks;if(this.time+=t,this.won&&(this.wonAge+=t),this.altar&&(this.altar.age+=t),this.won||((i=this.altar)==null?void 0:i.phase)==="leaving")for(const h of e.units)h.player.invuln=Math.max(h.player.invuln,.3);if(this.stage.final){const h=Fi.finalBossAt;this.time>=h&&this.time-t<h?this.callBoss(e.player.x,e.player.y,900):this.time>=1&&this.time-t<1&&((a=n.banner)==null||a.call(n,`${be[this.stage.boss].name} RISES`,h-1,"#ff4a6a"),n.sound("bossWarning"));return}((r=this.altar)==null?void 0:r.phase)==="calling"&&this.altar.age>=zs.callTime&&(this.altar.phase="fight",this.altar.age=0,this.callBoss(this.altar.x,this.altar.y,zs.bossDistance));for(const h of this.due)if(!h.warned&&this.time>=h.at-Fi.warning){h.warned=!0;const u=h.kind==="mini"?`${be[h.name].name} IS COMING`:h.kind==="swarm"?"A SWARM IS COMING":"THE REAPERS ARE COMING";(l=n.banner)==null||l.call(n,u,Fi.warning,h.kind==="reapers"?"#c58aff":"#ff5a3a"),n.sound(h.kind==="mini"?"bossWarning":h.kind==="swarm"?"horde":"reaper")}for(;this.due.length>0&&this.time>=this.due[0].at;){const h=this.due[0];if(h.kind==="mini"&&!this.spawnBig(h.name))break;this.due.shift(),h.kind==="swarm"?(e.startHorde(),(o=n.banner)==null||o.call(n,"SWARM!",1.5,"#ff3b2a")):h.kind==="reapers"&&((c=n.banner)==null||c.call(n,"THE FINAL SWARM: GET OUT",4,"#c58aff"),n.sound("reaper"))}if(e.units.some(h=>h.player.stacks("osserys_contract")>0)&&(this.contractClock+=t,this.contractClock>=Y.items.effects.osseryBossInterval)){const h=this.stage.minis;this.spawnBig(h[Math.floor(Math.random()*h.length)])&&(this.contractClock=0,n.sound("bossWarning"))}}spawnBig(t){const e=this.sim.ringPoint();return e?(this.sim.spawnBoss(t,e.x,e.y).rising=rr.pursuit.riseTime,!0):!1}callBoss(t,e,n){const i=this.sim,a=i.world;let r={x:t,y:e};for(let l=0;l<60;l++){const o=l*2.4%(Math.PI*2),c=n*(1-l/60*.6),h=t+Math.cos(o)*c,u=e+Math.sin(o)*c;if(!(a.beyond(h,u)>-120||a.wall(h,u,60,a.heightAt(h,u),rr.movement.stepHeight))){r={x:h,y:u};break}}this.boss=i.spawnBoss(this.stage.boss,r.x,r.y),this.boss.rising=rr.pursuit.riseTime,i.blasts.push({x:r.x,y:r.y,z:this.boss.z,r:260,age:0,kind:"quake"}),i.hooks.sound("quake",r.x,r.y)}bossDown(t){var i,a,r,l,o,c;const e=this.sim;if(!En(t.kind))return;const n=be[t.kind].name;if(e.hooks.sound("bossDeath",t.x,t.y),e.blasts.push({x:t.x,y:t.y,z:t.z,r:t.r*3,age:0,kind:"shroom"}),t!==this.boss){(a=(i=e.hooks).banner)==null||a.call(i,`${n} IS DEAD`,2.5,"#ff9a3a");return}this.boss=null,e.threatLevel++,e.clearField();for(const h of e.units)h.down&&e.standUp(h);if(this.stage.final){this.won=!0,(l=(r=e.hooks).banner)==null||l.call(r,`${n} IS DEAD`,5,"#ffd24a");return}(c=(o=e.hooks).banner)==null||c.call(o,`${n} IS DEAD · THE PORTAL IS OPEN`,4,"#ffd24a"),e.hooks.sound("portal"),this.altar&&(this.altar.phase="open",this.altar.age=0)}locate(t){const e=this.altar;if(!e)return;const n=t.player,i=n.x-e.x,a=n.y-e.y,r=Math.hypot(i,a),l=zs.pillarRadius+n.radius;if(r>=l||t.pz>e.z+130||t.pz<e.z-60)return;const o=r>.001?l/r:0;n.x=e.x+(o?i*o:l),n.y=e.y+a*o}}function f2(){return[...Fi.minis.map(s=>({at:s,kind:"mini"})),...Fi.swarms.map(s=>({at:s,kind:"swarm"})),{at:Fi.reapers.at,kind:"reapers"}].sort((s,t)=>s.at-t.at)}const Sn=Y.thirdPerson.map,d2=Qn,p2=qo,m2=Y.thirdPerson.movement.enemyLeap.height,Jr=Y.thirdPerson.movement.enemyClimb,g2=Math.SQRT2,Ma=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],x2=40;class zd{constructor(t,e){b(this,"cell",Sn.navCellSize);b(this,"cols",Math.ceil(d2/Sn.navCellSize));b(this,"rows",Math.ceil(p2/Sn.navCellSize));b(this,"height");b(this,"blocked");b(this,"dist");b(this,"heap");b(this,"heapKey");b(this,"heapSize",0);b(this,"seedSeen",new Uint8Array(49));b(this,"seedQueue",new Int32Array(49));b(this,"timer",0);b(this,"originCell",-1);b(this,"originZ",-1);b(this,"dirty",!1);this.world=t;const n=this.cols*this.rows;this.height=(e==null?void 0:e.height)??new Float32Array(n),this.blocked=(e==null?void 0:e.blocked)??new Uint8Array(n),this.dist=new Float32Array(n).fill(1/0),this.heap=new Int32Array(n*8),this.heapKey=new Float32Array(n*8),e||this.sample()}refresh(){this.sample(),this.dirty=!0}sample(){const t=Sn.navMargin,e=Sn.navClimb;for(let n=0;n<this.rows;n++)for(let i=0;i<this.cols;i++){const a=(i+.5)*this.cell,r=(n+.5)*this.cell,l=n*this.cols+i,o=this.world.heightAt(a,r);this.height[l]=o,this.blocked[l]=this.world.wall(a,r,t,o,e)?1:0}}cellOf(t,e){const n=Math.min(this.cols-1,Math.max(0,Math.floor(t/this.cell)));return Math.min(this.rows-1,Math.max(0,Math.floor(e/this.cell)))*this.cols+n}update(t,e,n,i,a=!1){if(this.timer-=t,!a&&this.timer>0)return;this.timer=Sn.navUpdateInterval;const r=this.cellOf(e,n);!a&&!this.dirty&&r===this.originCell&&Math.abs(i-this.originZ)<5||(this.dirty=!1,this.originCell=r,this.originZ=i,this.rebuild(e,n,i))}rebuild(t,e,n,i=!1){const{cols:a,rows:r,dist:l,blocked:o,height:c}=this,h=Sn.navClimb;l.fill(1/0),this.heapSize=0;const u=Math.floor(t/this.cell),f=Math.floor(e/this.cell),d=3,p=2*d+1,x=this.seedSeen.fill(0),m=this.seedQueue;let g=0,M=0;for(m[M++]=d*p+d,x[d*p+d]=1;g<M;){const v=m[g++],S=v%p,D=(v-S)/p;for(const[L,w]of Ma){if(L!==0&&w!==0)continue;const R=S+L,I=D+w;if(R<0||I<0||R>=p||I>=p)continue;const P=u+R-d,k=f+I-d,F=I*p+R;x[F]||P<0||k<0||P>=a||k>=r||o[k*a+P]||(x[F]=1,m[M++]=F)}}const _=i||M<=1,y=i?d+2:d;for(let v=-y;v<=y;v++)for(let S=-y;S<=y;S++){const D=u+S,L=f+v;if(D<0||L<0||D>=a||L>=r)continue;const w=L*a+D;if(!_&&!x[(v+d)*p+S+d]||o[w]&&!(S===0&&v===0))continue;const R=c[w];if(R>n+h+1)continue;const I=R<n-h;if(I&&n-R>m2-5)continue;const P=Math.hypot((D+.5)*this.cell-t,(L+.5)*this.cell-e)/this.cell+(I?(i?4:x2)*Math.min(1,(n-R)/160):0);P<l[w]&&(l[w]=P,this.push(w,P))}const A=this.heapKey;let T=0;for(;this.heapSize>0;){const v=A[0],S=this.pop();if(v>l[S])continue;if(T++,v>Sn.navRange)break;const D=S%a,L=(S-D)/a,w=c[S],R=D>0&&!o[S-1]&&w-c[S-1]<=h,I=D<a-1&&!o[S+1]&&w-c[S+1]<=h,P=L>0&&!o[S-a]&&w-c[S-a]<=h,k=L<r-1&&!o[S+a]&&w-c[S+a]<=h,F=v+1;R&&F<l[S-1]&&(l[S-1]=F,this.push(S-1,F)),I&&F<l[S+1]&&(l[S+1]=F,this.push(S+1,F)),P&&F<l[S-a]&&(l[S-a]=F,this.push(S-a,F)),k&&F<l[S+a]&&(l[S+a]=F,this.push(S+a,F));const B=v+g2;let X;R&&P&&!o[X=S-a-1]&&w-c[X]<=h&&B<l[X]&&(l[X]=B,this.push(X,B)),I&&P&&!o[X=S-a+1]&&w-c[X]<=h&&B<l[X]&&(l[X]=B,this.push(X,B)),R&&k&&!o[X=S+a-1]&&w-c[X]<=h&&B<l[X]&&(l[X]=B,this.push(X,B)),I&&k&&!o[X=S+a+1]&&w-c[X]<=h&&B<l[X]&&(l[X]=B,this.push(X,B));for(const[G,K]of Ma){if(G!==0&&K!==0)continue;const tt=D+G*2,bt=L+K*2;if(tt<0||bt<0||tt>=a||bt>=r)continue;const Ct=bt*a+tt;v+2<l[Ct]&&o[S+G+K*a]&&!o[Ct]&&c[Ct]-w>h&&c[S+G+K*a]<=c[Ct]+1&&(l[Ct]=v+2,this.push(Ct,v+2));const Q=S+G+K*a,ft=w-c[Ct];if(ft>h&&ft<=Jr.maxHeight&&!o[S]&&!o[Ct]&&o[Q]&&c[Q]<=c[Ct]+h){const Et=v+2+ft*Jr.cost;Et<l[Ct]&&(l[Ct]=Et,this.push(Ct,Et))}}}!i&&T<300&&this.rebuild(t,e,n,!0)}direction(t,e,n,i,a,r){r.climb=0;const l=i-t,o=a-e,c=Math.hypot(l,o)||1,h=this.cellOf(t,e),u=Math.abs(this.height[h]-n)<=Sn.navClimb,f=u?this.dist[h]:1/0;if(Number.isFinite(f)&&f*this.cell<=c*1.1+this.cell*1.5&&this.clearAhead(t,e,n,l/c,o/c,Math.min(c,this.cell*5))){r.x=l/c,r.y=o/c;return}const d=this.cols,p=h%d,x=h/d|0,m=n;let g=f,M=0,_=0;for(const[v,S]of Ma){const D=p+v,L=x+S;if(D<0||L<0||D>=d||L>=this.rows)continue;const w=L*d+D;if(this.height[w]-m>Sn.navClimb)continue;if(v!==0&&S!==0){const I=h+v,P=h+S*d;if(this.blocked[I]||this.blocked[P]||this.height[I]-m>Sn.navClimb||this.height[P]-m>Sn.navClimb)continue}const R=this.dist[w];R<g&&(g=R,M=v,_=S)}if(u)for(const[v,S]of Ma){if(v!==0&&S!==0)continue;const D=p+v*2,L=x+S*2;if(D<0||L<0||D>=d||L>=this.rows)continue;const w=L*d+D,R=h+v+S*d;!this.blocked[R]||this.height[R]>n+1||n-this.height[w]<=Sn.navClimb||this.dist[w]<g&&(g=this.dist[w],M=v*2,_=S*2)}for(const[v,S]of Ma)if(!(v!==0&&S!==0))for(let D=1;D<=2;D++){const L=p+v*D,w=x+S*D;if(L<0||w<0||L>=d||w>=this.rows)break;const R=w*d+L,I=this.height[R]-n;if(I<=Sn.navClimb)continue;const P=D===1?h:h+v+S*d;if(this.blocked[R]||!this.blocked[P]||I>Jr.maxHeight)break;const k=this.dist[R]+I*Jr.cost;k<g&&(g=k,M=v*D,_=S*D,r.climb=this.height[R]);break}if(g===1/0||M===0&&_===0){r.x=l/c,r.y=o/c;return}const y=(p+M+.5)*this.cell-t,A=(x+_+.5)*this.cell-e,T=Math.hypot(y,A)||1;r.x=y/T,r.y=A/T}clearAhead(t,e,n,i,a,r){const l=this.cell/2;for(let o=l;o<=r;o+=l){const c=this.cellOf(t+i*o,e+a*o);if(this.blocked[c]||this.height[c]-n>Sn.navClimb)return!1}return!0}walkableFrom(t,e){const{cols:n,rows:i,blocked:a,height:r}=this,l=Sn.navClimb,o=new Uint8Array(n*i),c=new Int32Array(n*i);let h=0,u=0;const f=this.cellOf(t,e);for(o[f]=1,c[u++]=f;h<u;){const d=c[h++],p=d%n,x=(d-p)/n,m=r[d];for(const[g,M]of Ma){if(g!==0&&M!==0)continue;const _=p+g,y=x+M;if(_<0||y<0||_>=n||y>=i)continue;const A=y*n+_;o[A]||a[A]||r[A]-m>l||(o[A]=1,c[u++]=A)}}return o}reachable(t,e){const n=this.cellOf(t,e);return!this.blocked[n]&&Number.isFinite(this.dist[n])}push(t,e){if(this.heapSize>=this.heap.length)return;let n=this.heapSize++;for(;n>0;){const i=n-1>>1;if(this.heapKey[i]<=e)break;this.heap[n]=this.heap[i],this.heapKey[n]=this.heapKey[i],n=i}this.heap[n]=t,this.heapKey[n]=e}pop(){const t=this.heap[0],e=--this.heapSize,n=this.heap[e],i=this.heapKey[e];let a=0;for(;;){let r=2*a+1;if(r>=e||(r+1<e&&this.heapKey[r+1]<this.heapKey[r]&&r++,this.heapKey[r]>=i))break;this.heap[a]=this.heap[r],this.heapKey[a]=this.heapKey[r],a=r}return this.heap[a]=n,this.heapKey[a]=i,t}}const Ti=28,Qr=.5;class fi{constructor(){b(this,"level",1);b(this,"stats");b(this,"owner");b(this,"damageDone",0);b(this,"kills",0);b(this,"acquiredAt",0);b(this,"buckets",[]);b(this,"hostDps",null);b(this,"timer",.3)}record(t,e){this.damageDone+=t;const n=Math.floor(e/Qr),i=this.buckets[this.buckets.length-1];i&&i.idx===n?i.dmg+=t:this.buckets.push({idx:n,dmg:t});const a=n-Math.ceil(Y.damageStats.dpsWindow/Qr);for(;this.buckets.length&&this.buckets[0].idx<=a;)this.buckets.shift()}currentDps(t){if(this.hostDps!==null)return this.hostDps;const e=Y.damageStats.dpsWindow,n=Math.floor(t/Qr)-Math.ceil(e/Qr);let i=0;for(const a of this.buckets)a.idx>n&&(i+=a.dmg);return i/Math.min(e,Math.max(1,t-this.acquiredAt))}resetCooldown(){this.timer=0}}function ia(s){return Math.max(0,Math.floor(s.stats.area*Y.thirdPerson.sizePunch+Math.random()))}function vr(s,t,e,n,i,a,r){const l=Math.hypot(n-s,i-t,a-e)||1;return{vx:(n-s)/l*r,vy:(i-t)/l*r,vz:(a-e)/l*r}}function Bd(s,t,e,n,i,a,r,l){return{vx:(n-s)/r,vy:(i-t)/r,vz:(a-e)/r+l*r/2}}const Jt=Y.thirdPerson.extraWeapons,Fo=1500;function Rs(s,t,e,n,i,a,r,l={}){const o=t.player;t.bullets.push({kind:e,x:o.x,y:o.y,z:t.pz+Ti,...n,r:a*o.areaMult,size:o.areaMult,damage:o.rollDamage(i),crit:o.lastCrit,pierce:0,life:r,knockback:0,hit:[],source:s,dead:!1,...l})}function Yo(s,t){return{vx:s.vx*Math.cos(t)-s.vy*Math.sin(t),vy:s.vx*Math.sin(t)+s.vy*Math.cos(t),vz:s.vz}}class Ai extends fi{update(t,e){if(this.timer-=t,!(this.timer>0)){if(!this.fire(e)){this.timer=.05;return}this.timer=e.player.cooldownFor(this.cooldown),e.fired()}}}class M2 extends Ai{constructor(){super(...arguments);b(this,"id","axe")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestVisible(Jt.axe.range);if(!i)return!1;const a=e.pz+Ti,r=Math.hypot(i.x-n.x,i.y-n.y)||1,l=Math.max(1.25,200/r),o=Bd(n.x,n.y,a,n.x+(i.x-n.x)*l,n.y+(i.y-n.y)*l,i.z+6,Jt.axe.flight,Fo),c=this.s.axes+n.extraProjectiles;for(let h=0;h<c;h++)Rs(this,e,"axe",Yo(o,(h-(c-1)/2)*.32),this.s.damage,Jt.axe.projectileRadius,3,{pierce:999,gravity:Fo,knockback:Jt.axe.knockback});return e.hooks.sound("whoosh"),!0}}class v2 extends Ai{constructor(){super(...arguments);b(this,"id","knives")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=Jt.knives.speed*n.projectileSpeedMult,a=e.nearestEnemy(n.x,n.y,Jt.knives.speed*Jt.knives.lifetime,void 0,e.pz,90);if(!a)return!1;const r=this.s.knives+n.extraProjectiles*2,l=Math.atan2(a.y-n.y,a.x-n.x);for(let o=0;o<r;o++){const c=l+o/r*Math.PI*2;Rs(this,e,"knife",{vx:Math.cos(c)*i,vy:Math.sin(c)*i,vz:0},this.s.damage,Jt.knives.projectileRadius,Jt.knives.lifetime,{pierce:this.s.pierce+n.extraPierce+ia(n),knockback:Jt.knives.knockback})}return e.hooks.sound("blade"),!0}}class _2 extends Ai{constructor(){super(...arguments);b(this,"id","fireball")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestVisible(Jt.fireball.range);if(!i)return!1;const a=vr(n.x,n.y,e.pz+Ti,i.x,i.y,i.z+i.r,Jt.fireball.speed*n.projectileSpeedMult),r=this.s.balls+n.extraProjectiles,l=this.s.damage,o=this.s.radius*n.areaMult;for(let c=0;c<r;c++)Rs(this,e,"fireball",Yo(a,(c-(r-1)/2)*Jt.fireball.spreadAngle),0,Jt.fireball.projectileRadius,Jt.fireball.range/Jt.fireball.speed,{burst:h=>e.explode(h.x,h.y,h.z-12,o,l,Jt.fireball.knockback,this,"fire")});return e.hooks.sound("torch"),!0}}class y2 extends Ai{constructor(){super(...arguments);b(this,"id","ice")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestVisible(Jt.ice.range);if(!i)return!1;const a=Jt.ice.speed*n.projectileSpeedMult,r=vr(n.x,n.y,e.pz+Ti,i.x,i.y,i.z+i.r,a),l=this.s.shards+n.extraProjectiles;for(let o=0;o<l;o++){const c=.85+Math.random()*.3,h=Yo(r,(o-(l-1)/2)*Jt.ice.spreadAngle);Rs(this,e,"ice",{vx:h.vx*c,vy:h.vy*c,vz:h.vz*c},this.s.damage,Jt.ice.projectileRadius,Jt.ice.range*1.1/a,{pierce:this.s.pierce+n.extraPierce+ia(n),knockback:Jt.ice.knockback,chill:Jt.ice.chillTime*n.durationMult})}return e.hooks.sound("ice"),!0}}class b2 extends Ai{constructor(){super(...arguments);b(this,"id","meteor")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.enemiesNear(n.x,n.y,Jt.meteor.range,e.pz,300);if(i.length===0)return!1;const a=this.s.radius*n.areaMult,r=this.s.meteors+n.extraProjectiles,l=[];for(let o=0;o<r;o++){let c=i[Math.floor(Math.random()*i.length)],h=-1;for(let u=0;u<8;u++){const f=i[Math.floor(Math.random()*i.length)];let d=0;for(const p of i)(p.x-f.x)**2+(p.y-f.y)**2<a*a&&(d+=p.kind==="boss"?5:1);l.some(p=>(p.x-f.x)**2+(p.y-f.y)**2<a*a)&&(d*=.2),d>h&&(h=d,c=f)}l.push(c),e.zones.push({kind:"meteor",x:c.x,y:c.y,z:e.world.heightAt(c.x,c.y,c.z+40),r:a,age:0,delay:Jt.meteor.fall+o*.12,life:.1,hostile:!1,damage:this.s.damage,every:0,tick:0,knockback:Jt.meteor.knockback,source:this})}return e.hooks.sound("whoosh"),!0}}class S2 extends Ai{constructor(){super(...arguments);b(this,"id","flask")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.enemiesNear(n.x,n.y,Jt.flask.range,e.pz,200);if(i.length===0)return!1;const{s:a}=this,r=a.damage,l=a.radius*n.areaMult,o=a.duration*n.durationMult;for(let c=0;c<a.flasks+n.extraProjectiles;c++){const h=i[Math.floor(Math.random()*i.length)],u=Bd(n.x,n.y,e.pz+Ti,h.x,h.y,h.z,Jt.flask.flight,Fo);Rs(this,e,"flask",u,0,Jt.flask.projectileRadius,2,{gravity:Fo,burst:f=>{e.zones.push({kind:"poison",x:f.x,y:f.y,z:e.world.heightAt(f.x,f.y,f.z+20),r:l,age:0,delay:0,life:o,hostile:!1,damage:r,every:Jt.flask.tickInterval,tick:0,knockback:0,source:this}),e.hooks.sound("splash",f.x,f.y)}})}return e.hooks.sound("whoosh"),!0}}class w2 extends Ai{constructor(){super(...arguments);b(this,"id","tornado")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestEnemy(n.x,n.y,Jt.tornado.range,void 0,e.pz,200);if(!i)return!1;const a=Jt.tornado.speed*n.projectileSpeedMult,r=Math.atan2(i.y-n.y,i.x-n.x),l=this.s.tornadoes+n.extraProjectiles;for(let o=0;o<l;o++){const c=r+(o-(l-1)/2)*.7;Rs(this,e,"tornado",{vx:Math.cos(c)*a,vy:Math.sin(c)*a,vz:0},this.s.damage,this.s.radius,this.s.duration*n.durationMult,{z:e.floorZ+4,size:this.s.radius*n.areaMult/46,pierce:1e9,knockback:Jt.tornado.knockback,rehit:Jt.tornado.tickInterval})}return e.hooks.sound("whoosh"),!0}}function Hd(s,t,e,n,i,a,r,l=0){const o=t.player,c=a.range*o.areaMult,h=Math.min(Math.PI,a.arc*Math.PI/360);for(const u of t.enemiesNear(o.x,o.y,c,t.pz,80)){const f=u.x-o.x,d=u.y-o.y,p=Math.hypot(f,d)||1,x=Math.atan2(d,f)-n;if(Math.abs(Math.atan2(Math.sin(x),Math.cos(x)))>h+Math.asin(Math.min(1,u.r/p)))continue;let m=o.rollDamage(a.damage),g=o.lastCrit;!g&&Math.random()<l&&(g=!0,m*=Y.stats.critMultiplier+o.stats.critDamage),t.hit(u,m,f/p,d/p,r,s,g)}t.slashes.push({kind:e,unit:t.me.id,angle:n,half:h,r:c,dir:i,age:0}),t.fired()}function zc(s,t){const e=s.player,n=s.nearestEnemy(e.x,e.y,t*e.areaMult+30,void 0,s.pz,80);return n&&Math.atan2(n.y-e.y,n.x-e.x)}class E2 extends Ai{constructor(e){super();b(this,"left",0);b(this,"total",1);b(this,"wait",0);b(this,"dir",1);this.id=e}get s(){return this.stats}get cooldown(){return this.s.cooldown}update(e,n){this.left>0&&(this.wait-=e)<=0&&this.sweep(n),super.update(e,n)}fire(e){return zc(e,this.s.range)===null?!1:(this.total=this.left=this.s.sweeps+e.player.extraProjectiles,this.sweep(e),!0)}sweep(e){const n=e.player;this.left--,this.wait=Math.min(Jt[this.id].followUp,n.cooldownFor(this.s.cooldown)*.9/this.total),this.dir=-this.dir,Hd(this,e,this.id,zc(e,this.s.range)??Math.atan2(n.facingY,n.facingX),this.dir,this.s,Jt[this.id].knockback),e.hooks.sound("whoosh")}}class T2 extends Ai{constructor(){super(...arguments);b(this,"id","katana");b(this,"cuts",0)}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=Jt.katana,a=zc(e,this.s.range);if(a===null)return!1;if(this.cuts++,Hd(this,e,"katana",a,this.cuts%2?1:-1,this.s,i.knockback,this.s.crit/100),e.hooks.sound("blade"),this.cuts%i.waveEvery===0){const r=this.s.waves+n.extraProjectiles,l=i.waveSpeed*n.projectileSpeedMult;for(let o=0;o<r;o++){const c=a+(o-(r-1)/2)*i.spreadAngle;Rs(this,e,"wave",{vx:Math.cos(c)*l,vy:Math.sin(c)*l,vz:0},this.s.damage*i.waveDamage,i.waveRadius,i.waveLife*n.durationMult,{pierce:999,knockback:i.knockback})}e.hooks.sound("whoosh")}return!0}}class A2 extends fi{constructor(){super(...arguments);b(this,"id","revolver");b(this,"loaded",0);b(this,"full",1);b(this,"empty",!0)}resetCooldown(){super.resetCooldown(),this.empty=!0}update(e,n){if(this.timer-=e,this.timer>0)return;const i=n.player,a=Jt.revolver,r=this.stats;this.empty&&(this.loaded=this.full=r.shots+i.extraProjectiles,this.empty=!1);const l=n.nearestVisible(r.range);if(!l){this.timer=.05;return}const o=vr(i.x,i.y,n.pz+Ti,l.x,l.y,l.z+l.r,r.speed*i.projectileSpeedMult);Rs(this,n,"slug",Yo(o,(Math.random()-.5)*2*a.stray),r.damage,a.projectileRadius,r.range*1.15/r.speed,{pierce:r.pierce+i.extraPierce+ia(i),knockback:a.knockback}),n.fired(),n.hooks.sound("gun"),this.empty=--this.loaded<=0,this.timer=i.cooldownFor(this.empty?r.cooldown:a.burst/this.full)}}class C2 extends Ai{constructor(){super(...arguments);b(this,"id","spikes")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=Jt.spikes,a=e.nearestEnemy(n.x,n.y,i.range,void 0,e.pz,120);if(!a)return!1;const r=Math.atan2(a.y-n.y,a.x-n.x),l=this.s.lines+n.extraProjectiles,o=n.areaMult;for(let c=0;c<l;c++){const h=r+(c-(l-1)/2)*i.spreadAngle;for(let u=0;u<this.s.spikes;u++){const f=50+(u+.5)*i.spacing*o,d=n.x+Math.cos(h)*f+(Math.random()-.5)*14,p=n.y+Math.sin(h)*f+(Math.random()-.5)*14;e.zones.push({kind:"spike",x:d,y:p,z:e.world.heightAt(d,p,e.pz+90),r:i.radius*o*(.85+u/this.s.spikes*.4),age:0,delay:.05+u*i.ripple,life:.65,hostile:!1,damage:this.s.damage,every:0,tick:0,knockback:i.knockback,source:this})}}return!0}}class R2 extends fi{constructor(){super(...arguments);b(this,"id","embers");b(this,"lastX",NaN);b(this,"lastY",NaN)}update(e,n){const i=n.player,a=this.stats;Math.hypot(i.x-this.lastX,i.y-this.lastY)<Jt.embers.spacing||!n.grounded||(this.lastX=i.x,this.lastY=i.y,n.zones.push({kind:"fire",x:i.x,y:i.y,z:n.floorZ,r:a.radius*i.areaMult,age:0,delay:0,life:a.duration*i.durationMult,hostile:!1,damage:a.damage,every:Jt.embers.tickInterval*i.cooldownMult,tick:0,knockback:0,source:this}))}}class P2 extends Ai{constructor(){super(...arguments);b(this,"id","singularity")}get s(){return this.stats}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=Y.weapons.singularity,a=e.nearestVisible(i.range);if(!a)return!1;const{s:r}=this,l=[a],o=n.extraProjectiles>0?e.enemiesNear(n.x,n.y,i.range,e.pz,200):[];for(let c=0;c<n.extraProjectiles&&o.length>0;c++){const h=f=>Math.min(...l.map(d=>Math.hypot(d.x-f.x,d.y-f.y)));let u=o[0];for(let f=0;f<8;f++){const d=o[Math.floor(Math.random()*o.length)];h(d)>h(u)&&(u=d)}l.push(u)}for(const c of l)e.zones.push({kind:"rift",x:c.x,y:c.y,z:e.world.heightAt(c.x,c.y,c.z+40),r:r.radius*n.areaMult,age:0,delay:.15,life:r.duration*n.durationMult,hostile:!1,damage:r.damage,every:i.tickInterval,tick:0,knockback:i.collapseKnockback,source:this,pull:r.pull,collapse:r.collapseDamage});return e.hooks.sound("singularity",a.x,a.y),!0}}function L2(s){switch(s){case"axe":return new M2;case"knives":return new v2;case"fireball":return new _2;case"ice":return new y2;case"meteor":return new b2;case"flask":return new S2;case"tornado":return new w2;case"scythe":case"sword":return new E2(s);case"katana":return new T2;case"revolver":return new A2;case"spikes":return new C2;case"embers":return new R2;case"singularity":return new P2;default:throw new Error(`No such weapon: ${s}`)}}const Ie=Y.thirdPerson,Xe=Y.items.effects,fe=Ie.movement,si=fe.slide,Nl=Ie.map.jumpPads,xs=Ie.scaling,Bs=Ie.coop,Yn=Ie.pursuit,Hs=Qn,Gs=qo,I2=20,D2=45,k2={x:0,y:0},N2=70,Ul=150;let U2=1,Fl=1;class F2{constructor(t,e,n=Ei[0],i=[{id:0,name:"",hero:n}],a=0,r=!1){b(this,"units");b(this,"local");b(this,"me");b(this,"time",0);b(this,"kills",0);b(this,"enemies",[]);b(this,"gems",[]);b(this,"bullets",[]);b(this,"rings",[]);b(this,"bolts",[]);b(this,"shots",[]);b(this,"blasts",[]);b(this,"beams",[]);b(this,"zones",[]);b(this,"slashes",[]);b(this,"loot",new Bv(this));b(this,"shrines",new Gv(this));b(this,"run");b(this,"freezeTime",0);b(this,"nuking",!1);b(this,"chaining",!1);b(this,"grid",new Ef(Hs,Gs,Y.world.gridCellSize));b(this,"maxRadius",Math.max(...$o.filter(t=>!En(t)).map(t=>be[t].radius))*Ie.enemyScale);b(this,"threatLevel",0);b(this,"boss",null);b(this,"hordeLeft",0);b(this,"hordeCount",0);b(this,"spawnAcc",0);b(this,"reaperAcc",0);b(this,"returns",0);b(this,"near",[]);b(this,"steer",{x:0,y:0,climb:0});this.hooks=t,this.world=e,this.replica=r,this.units=i.map(l=>new zv(l.id,l.name,l.hero)),this.local=this.units.find(l=>l.id===a)??this.units[0],this.me=this.local,this.run=new u2(this);for(const l of this.units){this.me=l;const o=l.player;o.baseSpeed=Ie.playerSpeed,o.basePickupRadius=Ie.pickupRadius,o.hp=o.maxHp,this.addWeapon(l.hero.weapon)}this.settle()}enterStage(t){this.world=t;for(const e of[this.enemies,this.shots,this.bullets,this.gems,this.loot.coins])for(const n of e)n.dead=!0;for(const e of[this.enemies,this.shots,this.bullets,this.gems,this.rings,this.bolts,this.blasts,this.beams,this.zones,this.slashes,this.loot.coins,this.loot.medkits,this.loot.crates,this.loot.powerups,this.loot.chests,this.shrines.list])e.length=0;this.grid.rebuild(this.enemies),this.boss=null,this.hordeLeft=0,this.spawnAcc=this.reaperAcc=0,this.freezeTime=0;for(const e of this.units){const n=e.player;e.down=!1,e.revive=0,n.hp=Math.min(n.maxHp,Math.max(0,n.hp)+n.maxHp*Ie.bossShrine.heal),n.invuln=2,e.echoes.length=0;for(const i of e.weapons)i instanceof Na&&(i.runes.length=0)}this.settle()}settle(){const t=this.world;this.units.forEach((e,n)=>{this.me=e;const i=e.player;if(i.x=Hs/2,i.y=Gs/2,this.units.length>1){const a=n/this.units.length*Math.PI*2,r=i.x+Math.cos(a)*45,l=i.y+Math.sin(a)*45;t.wall(r,l,i.radius,t.heightAt(i.x,i.y),fe.stepHeight)||(i.x=r,i.y=l)}e.pz=t.heightAt(i.x,i.y),e.pvz=e.airVx=e.airVy=e.runX=e.runY=0,e.grounded=!0,e.sliding=e.slideCarry=!1,e.lastX=i.x,e.lastY=i.y,e.inside=null,e.nearChest=null,this.replica||(e.nav=new zd(t,n>0?this.units[0].nav:void 0),e.nav.update(0,i.x,i.y,e.pz,!0))}),this.me=this.local,this.run.begin(),!this.replica&&(this.run.place(),!t.stage.final&&(this.loot.placeChests(this),this.shrines.place(this)))}get player(){return this.me.player}get hero(){return this.me.hero}get nav(){return this.me.nav}get view(){return this.me.view}get pz(){return this.me.pz}set pz(t){this.me.pz=t}get pvz(){return this.me.pvz}set pvz(t){this.me.pvz=t}get grounded(){return this.me.grounded}set grounded(t){this.me.grounded=t}get heading(){return this.me.heading}set heading(t){this.me.heading=t}get sliding(){return this.me.sliding}set sliding(t){this.me.sliding=t}get weapons(){return this.me.weapons}get alive(){return this.units.filter(t=>!t.down)}get over(){return this.units.every(t=>t.down)}focusOf(t){if(!t.down)return t;let e=t,n=1/0;for(const i of this.units){if(i.down)continue;const a=(i.player.x-t.player.x)**2+(i.player.y-t.player.y)**2;a<n&&(n=a,e=i)}return e}as(t,e){const n=this.me;this.me=t;try{return e()}finally{this.me=n}}removeUnit(t){const e=this.units.findIndex(n=>n.id===t);e<0||this.units[e]===this.local||(this.units[e].down=!0,this.units.splice(e,1))}get crowd(){return 1+Bs.spawnPerPlayer*(this.units.length-1)}addWeapon(t){const e=Xd(t);return e.acquiredAt=this.time,e.owner=this.me,this.weapons.push(e),e}weapon(t){return this.weapons.find(e=>e.id===t)}get floorZ(){const t=this.player;return this.grounded?this.pz:this.world.support(t.x,t.y,t.radius,this.pz,fe.stepHeight)}step(t,e,n,i=!1,a=!1){this.time+=t,this.freezeTime>0&&(this.freezeTime=Math.max(0,this.freezeTime-t));for(const r of this.units){this.me=r,r===this.local&&this.moveLocal(t,e,n,i,a);const l=1-Math.exp(-t/.8);r.runX+=((r.player.x-r.lastX)/t-r.runX)*l,r.runY+=((r.player.y-r.lastY)/t-r.runY)*l,r.lastX=r.player.x,r.lastY=r.player.y,r.down||(r.player.tickTimers(t,r.moving),r.nav.update(t,r.player.x,r.player.y,this.floorZ))}this.me=this.local,this.spawn(t),this.me=this.local,this.grid.rebuild(this.enemies),this.updateEnemies(t);for(const r of this.units)if(r.targetable){this.me=r;for(const l of r.weapons)l.update(t,this)}this.me=this.local,this.updateBullets(t),this.updateRings(t),this.updateShots(t),this.updateZones(t),this.ageEffects(t);for(const r of this.units)r.down||(this.me=r,this.updateItems(t));this.me=this.local,es(this.enemies),this.findBoss(),this.updateGems(t),this.loot.update(t,this),this.shrines.update(t,this),this.updateDowned(t),this.me=this.local}findBoss(){this.boss=null;for(const t of this.enemies)!t.dead&&En(t.kind)&&(!this.boss||be[this.boss.kind].rank==="mini")&&(this.boss=t)}interact(){this.run.use()||this.loot.tryOpenChest(this)}ageEffects(t){for(const e of this.blasts)e.age+=t;this.blasts=this.blasts.filter(e=>e.age<Gd);for(const e of this.beams)e.age+=t;this.beams=this.beams.filter(e=>e.age<Vd);for(const e of this.bolts)e.age+=t;this.bolts=this.bolts.filter(e=>e.age<O2);for(const e of this.zones)e.age+=t;this.zones=this.zones.filter(e=>e.age<e.delay+e.life);for(const e of this.slashes)e.age+=t;this.slashes=this.slashes.filter(e=>e.age<Wd);for(const e of this.units)e.attack=Math.max(0,e.attack-t/z2)}fired(){this.me.attack=1}explode(t,e,n,i,a,r,l,o,c=110){const h=l.owner.player;for(const u of this.enemiesNear(t,e,i,n,c)){const f=Math.hypot(u.x-t,u.y-e)||1;this.hit(u,h.rollDamage(a),(u.x-t)/f,(u.y-e)/f,r,l,h.lastCrit)}this.blasts.push({x:t,y:e,z:n,r:i,age:0,kind:o}),this.hooks.sound("explosion",t,e)}updateZones(t){for(const e of this.zones){if(e.age+t-e.delay<0)continue;const i=e.age<=e.delay;if(e.hostile){(i||e.every>0)&&this.zoneHurts(e,i,t);continue}const a=e.source;if(!a)continue;const r=a.owner.player;if(e.kind==="meteor"){i&&this.explode(e.x,e.y,e.z,e.r,e.damage,e.knockback,a,"fire",140);continue}if(e.pull){for(const l of this.enemiesNear(e.x,e.y,e.r*1.35,e.z,130)){const o=e.x-l.x,c=e.y-l.y,h=Math.hypot(o,c);if(h<12)continue;const u=e.pull*Y.feel.knockbackDecay*t*(1-l.knockbackResist*.8);l.kx+=o/h*u,l.ky+=c/h*u}e.collapse&&e.age+t>=e.delay+e.life&&this.explode(e.x,e.y,e.z,e.r,e.collapse,e.knockback,a,"pull",130)}if(e.tick-=t,!!(i||e.every>0&&e.tick<=0)){e.tick=e.every;for(const l of this.enemiesNear(e.x,e.y,e.r,e.z,e.kind==="spike"?90:60)){const o=Math.hypot(l.x-e.x,l.y-e.y)||1;this.hit(l,r.rollDamage(e.damage),(l.x-e.x)/o,(l.y-e.y)/o,e.pull?0:e.knockback,a,r.lastCrit)}i&&e.kind==="spike"&&this.hooks.sound("quake",e.x,e.y)}}}zoneHurts(t,e,n){if(!(!e&&(t.tick-=n,t.tick>0))){t.tick=t.every;for(const i of this.units){const a=i.player,r=i.pz-t.z;(a.x-t.x)**2+(a.y-t.y)**2>(t.r+a.radius*.5)**2||r>55||r<-60||(this.me=i,this.hurtMe(t.damage))}this.me=this.local,e&&(t.kind==="meteor"&&this.blasts.push({x:t.x,y:t.y,z:t.z,r:t.r,age:0,kind:"fire"}),this.hooks.sound(t.kind==="meteor"?"explosion":"quake",t.x,t.y))}}updateDowned(t){var e,n;for(const i of this.units){this.me=i;const a=i.player;if(!i.down){if(a.hp>0||this.tryRevive())continue;i.down=!0,i.revive=0,i.sliding=!1,this.units.length>1&&((n=(e=this.hooks).banner)==null||n.call(e,`${i.name.toUpperCase()} IS DOWN`,2.5,"#ff5a3a"));continue}const r=this.units.filter(l=>l.targetable&&(l.player.x-a.x)**2+(l.player.y-a.y)**2<Bs.reviveRadius**2&&Math.abs(l.pz-i.pz)<80).length;i.revive=Ds(i.revive+(r>0?r*t/Bs.reviveTime:-t/(Bs.reviveTime*2)),0,1),i.revive>=1&&this.standUp(i)}}standUp(t){var e,n;t.down=!1,t.revive=0,t.player.hp=t.player.maxHp*Bs.reviveHp,t.player.invuln=2,(n=(e=this.hooks).banner)==null||n.call(e,`${t.name.toUpperCase()} IS BACK`,1.5,"#9ad25a"),this.hooks.sound("revive",t.player.x,t.player.y)}moveLocal(t,e,n,i,a){const r=this.me,l=r.targetable;r.moving=l&&(e.x!==0||e.y!==0),this.movePlayer(t,l?e:k2,n,i&&l,a&&l)}moveCircle(t,e,n,i,a,r=fe.stepHeight){const l=this.world;if(n!==0){const o=Ds(t.x+n,e,Hs-e);if(!l.wall(o,t.y,e,a,r))t.x=o;else{const c=Ds(t.x+n*.4,e,Hs-e);l.wall(c,t.y,e,a,r)||(t.x=c)}}if(i!==0){const o=Ds(t.y+i,e,Gs-e);if(!l.wall(t.x,o,e,a,r))t.y=o;else{const c=Ds(t.y+i*.4,e,Gs-e);l.wall(t.x,c,e,a,r)||(t.y=c)}}}slopeAlong(t,e){const n=this.player,i=16,a=this.world.support(n.x+t*i,n.y+e*i,1,this.pz,fe.stepHeight),r=this.world.support(n.x-t*i,n.y-e*i,1,this.pz,fe.stepHeight);return Math.abs(a-this.pz)>fe.stepHeight||Math.abs(r-this.pz)>fe.stepHeight?0:(a-r)/(2*i)}checkPads(){const t=this.player;for(const e of this.world.pads){if((e.x-t.x)**2+(e.y-t.y)**2>Nl.radius**2||Math.abs(this.pz-e.z)>30)continue;const n=fe.gravity;this.pvz=Math.sqrt(2*n*(e.rise+Nl.overshoot));const i=this.pvz/n-Math.sqrt(2*(Nl.overshoot-15)/n),a=(t.x-e.x)*e.dx+(t.y-e.y)*e.dy,r=(e.distance-a-t.radius)/i;this.me.airVx=e.dx*r,this.me.airVy=e.dy*r,this.me.launchTime=i+.1,this.grounded=!1,this.sliding=!1,this.me.slideCarry=!1,this.me.coyote=0,this.hooks.sound("shrine");return}}endSlide(){this.sliding=!1,this.me.slideCooldown=si.cooldown}updateSlide(t,e,n,i){const a=this.player.speed;let r=Math.hypot(this.me.airVx,this.me.airVy);if(this.sliding){if(r<a*si.minSpeed){this.endSlide();return}}else{if(this.me.slideBuffer<=0||this.me.slideCooldown>0||!e)return;this.me.slideBuffer=0,this.sliding=!0,r=Math.max(r,a*si.startSpeed),this.me.airVx=n*r,this.me.airVy=i*r}let l=this.me.airVx/r,o=this.me.airVy/r,c=-700;if(e){const u=l*n+o*i;if(u<-.5)c-=si.brake;else{const f=Math.atan2(l*i-o*n,u),d=Ds(f,-2*t,si.steer*t);[l,o]=[l*Math.cos(d)-o*Math.sin(d),l*Math.sin(d)+o*Math.cos(d)]}}const h=this.slopeAlong(l,o);if(c-=h*(h<0?si.downhillAccel:si.uphillDrag),r=Math.min(a*si.maxSpeed,r+c*t),r<a*si.minSpeed){this.endSlide();return}this.me.airVx=l*r,this.me.airVy=o*r}movePlayer(t,e,n,i,a){const r=this.player,l=this.world,o=Math.sin(n),c=Math.cos(n),h=-c,u=o,f=o*e.y+h*e.x,d=c*e.y+u*e.x,p=f!==0||d!==0,x=Math.hypot(f,d)||1,m=f/x,g=d/x,M=r.speed*Math.min(1,x);if(this.me.slideCooldown=Math.max(0,this.me.slideCooldown-t),a&&(this.me.slideBuffer=si.buffer),this.grounded&&(this.updateSlide(t,p,m,g),this.me.slideBuffer-=t),this.me.jumpBuffer=i?fe.jumpBuffer:this.me.jumpBuffer-t,this.me.jumpBuffer>0&&(this.grounded||this.me.coyote>0)){if(this.pvz=fe.jumpSpeed*Math.sqrt(1+this.shrines.extra.jumpHeight),this.grounded=!1,this.me.coyote=0,this.me.jumpBuffer=0,this.sliding||this.me.slideCarry){const v=Math.hypot(this.me.airVx,this.me.airVy)||1,S=Math.max(v,Math.min(v+r.speed*si.jumpBoost,r.speed*si.jumpBoostCap));this.me.airVx*=S/v,this.me.airVy*=S/v,this.sliding=!1}else{const v=p?m:r.facingX,S=p?g:r.facingY,D=r.speed*fe.jumpForward;this.me.airVx=v*D,this.me.airVy=S*D}this.me.slideCarry=!1,this.hooks.sound("dodge")}this.grounded&&this.checkPads();let _=0,y=0;if(this.grounded&&this.sliding)_=this.me.airVx,y=this.me.airVy;else if(this.grounded)p&&(_=m*M,y=g*M),this.me.airVx=_,this.me.airVy=y;else{if(this.me.launchTime-=t,p&&this.me.launchTime<=0){const v=Math.max(Math.hypot(this.me.airVx,this.me.airVy),M),S=Math.min(1,fe.airControl*t);this.me.airVx+=(m*v-this.me.airVx)*S,this.me.airVy+=(g*v-this.me.airVy)*S}_=this.me.airVx,y=this.me.airVy}if(_!==0||y!==0){const v=r.x,S=r.y;this.moveCircle(r,r.radius,_*t,y*t,this.pz),(!this.grounded||this.sliding)&&(Math.abs(r.x-v)<Math.abs(_*t)*.5&&(this.me.airVx=0),Math.abs(r.y-S)<Math.abs(y*t)*.5&&(this.me.airVy=0));let L=Math.atan2(_,y)-this.heading;L=Math.atan2(Math.sin(L),Math.cos(L)),this.heading+=L*Math.min(1,t*14);const w=Math.hypot(_,y);r.facingX=_/w,r.facingY=y/w}const A=l.support(r.x,r.y,r.radius,this.pz,fe.stepHeight);this.grounded&&(A>=this.pz-fe.stepHeight?this.pz=A:(this.grounded=!1,this.me.coyote=fe.coyoteTime,this.pvz=0,this.me.slideCarry=this.sliding,this.sliding=!1)),this.grounded||(this.me.coyote-=t,this.pvz-=fe.gravity*(this.pvz<0?fe.fallGravityMult:1)*t,this.pz+=this.pvz*t,this.pvz<=0&&this.pz<=A&&(this.pz=A,this.pvz=0,this.grounded=!0,this.me.slideCarry=!1));const T=l.heightAt(r.x,r.y,this.pz);T>this.pz+fe.stepHeight&&(this.pz=T,this.pvz=0,this.grounded=!0)}get minutes(){return Math.max(this.time/60,this.run.stage.startMinute+this.run.time/60)}get scale(){const t=Y.spawning,e=this.minutes,n=Y.boss.escalation,i=this.threatLevel;return{hp:(xs.earlyHp+(1-xs.earlyHp)*Math.min(1,e/xs.earlyHpMinutes))*(1+t.hpGrowthPerMinute*e+t.hpGrowthQuadratic*e*e)*(1+n.hp*i)*(1+Bs.hpPerPlayer*(this.units.length-1)),speed:Math.min(xs.maxSpeed,1+t.speedGrowthPerMinute*e),damage:(1+t.damageGrowthPerMinute*e)*(1+n.damage*i)}}spawnRate(t){const e=Y.spawning,n=this.minutes,i=Math.min(e.maxRate,e.baseRate+e.rateGrowthPerMinute*n)*(1+Y.boss.escalation.spawnRate*this.threatLevel)*Math.max(0,1+Math.max(...this.units.map(a=>a.player.stats.spawnRate)))*this.crowd*Math.min(1,Ie.stageClock.ease+(1-Ie.stageClock.ease)*this.run.time/Ie.stageClock.easeTime+(this.run.stage.index===0?1:0));return t?i*e.horde.rateMult+(e.horde.extraRate+xs.hordeRatePerMinute*this.minutesPastFirstHorde)*this.crowd:i}spawnWeights(){const t=this.minutes;return Ie.spawnTable.filter(e=>t>=e.fromMinute).map(e=>({kind:this.localKind(e.kind),weight:e.weight+e.weightPerMinute*(t-e.fromMinute)}))}localKind(t){return this.run.stage.swap[t]??t}get minutesPastFirstHorde(){return Math.max(0,this.minutes-Y.spawning.horde.interval/60)}get hordeDuration(){return Y.spawning.horde.duration+xs.hordeDurationPerMinute*this.minutesPastFirstHorde}get bossScale(){const t=Math.max(0,this.minutes-Y.boss.interval/60);return{hp:(1+xs.bossHpPerMinute*t)*(1+Bs.bossHpPerPlayer*(this.units.length-1)),shotSpeed:1+xs.bossShotSpeedPerMinute*t}}spawn(t){var o,c;const e=Y.spawning;if(this.hordeLeft>0&&(this.hordeLeft-=t)<=0&&((c=(o=this.hooks).banner)==null||c.call(o,"SWARM SURVIVED",2,"#9ad25a")),this.run.update(t),this.run.stage.final)return;this.run.reaping&&this.spawnReapers(t);const n=e.horde,i=this.hordeLeft>0,a=this.spawnRate(i)*(this.run.reaping?.4:1),r=e.maxEnemies+(i?n.extraCap:0);this.spawnAcc+=a*t;const l=i&&this.hordeCount===1?n.firstHordeKinds.map(h=>({kind:this.localKind(h),weight:1})):this.spawnWeights();for(;this.spawnAcc>=1;){if(this.spawnAcc-=1,this.enemies.length>=r){this.spawnAcc=0;break}const h=Ua(l);if(!h)break;const u=be[h.kind].maxAlive;if(u&&this.enemies.filter(x=>x.kind===h.kind&&!x.dead).length>=u)continue;const f=this.ringPoint();if(!f)continue;const d=be[h.kind].group;if(!d){this.spawnEnemy(h.kind,f.x,f.y).rising=Yn.riseTime;continue}const p=d.min+Math.floor(Math.random()*(d.max-d.min+1));for(let x=0;x<p;x++){const m=Math.random()*Math.PI*2,g=Math.random()*d.spread*Ie.enemyScale,M=f.x+Math.cos(m)*g,_=f.y+Math.sin(m)*g,y=this.world.heightAt(M,_);!this.world.wall(M,_,12,y,fe.stepHeight)&&this.nav.reachable(M,_)&&(this.spawnEnemy(h.kind,M,_,y).rising=Yn.riseTime)}}}startHorde(){this.hordeLeft=this.hordeDuration,this.hordeCount++}spawnReapers(t){const e=Ie.stageClock.reapers,n=(this.run.time-e.at)/60;for(this.reaperAcc+=Math.min(e.maxRate,e.rate+e.ratePerMinute*n)*this.crowd*t;this.reaperAcc>=1;){if(this.reaperAcc-=1,this.enemies.filter(r=>r.kind==="reaper"&&!r.dead).length>=e.maxAlive)return;const i=this.ringPoint();if(!i)return;const a=this.spawnEnemy("reaper",i.x,i.y);a.rising=Yn.riseTime,a.speed*=1+e.speedPerMinute*n}}spawnBoss(t,e,n){const i=this.spawnEnemy(t,e,n),a=this.bossScale.hp;return i.hp*=a,i.maxHp*=a,i.fireTimer=2,i}clearField(){for(const t of this.enemies)t.dead||(t.dead=!0,this.spawnGem(t.x,t.y,t.z+t.r,t.xp));this.shots.length=0;for(const t of this.zones)t.hostile&&(t.age=t.delay+t.life);this.loot.magnetAll(this)}wallRadius(t){return Math.min(t.r,En(t.kind)?Ie.boss.wallRadius:Ie.map.navMargin)}inView(t,e,n){const i=t.view,a=Math.sin(i.yaw),r=Math.cos(i.yaw),l=i.distance*Math.cos(i.pitch),o=e-(t.player.x-a*l),c=n-(t.player.y-r*l),h=Math.hypot(o,c)||1;return h<Ie.spawnDistance.far&&(o*a+c*r)/h>Math.cos(Math.min(Math.PI,i.halfFov+.2))}ringPoint(){const t=this.alive;t.length>0&&(this.me=t[Math.floor(Math.random()*t.length)]);const e=this.player,{min:n,max:i,far:a}=Ie.spawnDistance,r=(o,c)=>{if(o<30||c<30||o>Hs-30||c>Gs-30)return!1;const h=this.world.heightAt(o,c);return!this.world.wall(o,c,26,h,fe.stepHeight)&&this.nav.reachable(o,c)};if(Math.hypot(this.me.runX,this.me.runY)>Ie.playerSpeed*.4&&Math.random()<Yn.share){const o=Math.atan2(this.me.runY,this.me.runX);for(let c=0;c<10;c++){const h=o+(Math.random()*2-1)*Yn.angle,u=Yn.min+Math.random()*(Yn.max-Yn.min),f=e.x+Math.cos(h)*u,d=e.y+Math.sin(h)*u;if(!t.some(p=>(p.player.x-f)**2+(p.player.y-d)**2<n*n)&&r(f,d))return{x:f,y:d}}}for(let o=0;o<16;o++){const c=Math.random()*Math.PI*2,h=n+Math.random()*(i-n),u=e.x+Math.cos(c)*h,f=e.y+Math.sin(c)*h;if(!t.some(d=>this.inView(d,u,f))&&r(u,f))return{x:u,y:f}}for(let o=0;o<16;o++){const c=Math.random()*Math.PI*2,h=e.x+Math.cos(c)*a,u=e.y+Math.sin(c)*a;if(r(h,u))return{x:h,y:u}}return null}spawnEnemy(t,e,n,i=this.world.heightAt(e,n)){const a=this.makeEnemy(t,e,n,i);return this.enemies.push(a),a}makeEnemy(t,e,n,i){const a=be[t],r=this.scale,l=a.hp*r.hp;return{id:U2++,kind:t,x:e,y:n,z:i,vz:0,kx:0,ky:0,r:a.radius*Ie.enemyScale,hp:l,maxHp:l,speed:a.speed*r.speed,damage:a.damage*r.damage,xp:a.xp,knockbackResist:a.knockbackResist,flash:0,heading:0,phase:"move",phaseTimer:0,dirX:0,dirY:0,fireTimer:a.blink||a.summon?1.5+Math.random()*2:0,slowTime:0,chill:0,poisonTime:0,poisonTick:0,poisonDps:0,poisonBy:null,step:0,volley:0,volleyTimer:0,spin:0,leapX:0,leapY:0,leaping:!1,leapTimer:Math.random()*fe.enemyLeap.cooldown,climbing:!1,climbX:0,climbY:0,climbTop:0,climbTime:0,target:-1,rising:0,lost:0,dead:!1}}targetFor(t){if(this.units.length===1)return this.units[0];let e=this.units[0],n=1/0;for(const i of this.units){if(i.down)continue;let a=(i.player.x-t.x)**2+(i.player.y-t.y)**2;i.id===t.target&&(a*=.7),(i.busy||i.player.invisTime>0)&&(a+=1e9),a<n&&(n=a,e=i)}return t.target=e.id,e}bringBack(t,e,n){if(e<Yn.lostRange||this.units.some(a=>!a.down&&this.inView(a,t.x,t.y)))return t.lost=0,!1;if(t.lost+=n,t.lost<Yn.lostTime||this.returns<1)return!1;const i=this.ringPoint();return i?(this.returns--,t.x=i.x,t.y=i.y,t.z=this.world.heightAt(t.x,t.y),t.vz=t.kx=t.ky=0,t.leaping=!1,t.climbing=!1,t.phase="move",t.lost=0,t.rising=Yn.riseTime,!0):!1}hurtMe(t){if(!this.me.targetable)return 0;const e=this.player.hurt(t);return e>0&&this.hooks.playerHurt(e),e}updateEnemies(t){this.returns=Math.min(Yn.returnsPerSecond,this.returns+Yn.returnsPerSecond*t);const e=this.world,n=Math.exp(-10*t),i=Y.feel.separation,a=this.near,r=fe.enemyStepHeight,l=this.freezeTime>0,o=this.units.filter(u=>!u.down&&u.player.stacks("bullet_time_chip")>0),c=Xe.slowAura.radius**2,h=Math.min(.8,Xe.frost.slow*Math.max(...this.units.map(u=>u.player.stacks("frost_core"))));for(const u of this.enemies){if(u.dead||u.poisonTime>0&&(u.poisonTime-=t,u.poisonTick-=t,u.poisonTick<=0&&(u.poisonTick+=.5,this.me=u.poisonBy??this.local,this.hit(u,u.poisonDps*.5,0,0,0,null,!1,!1),u.dead)))continue;if(u.slowTime>0&&(u.slowTime-=t),u.chill>0&&(u.chill-=t),l){this.moveCircle(u,this.wallRadius(u),u.kx*t,u.ky*t,u.z,r),u.kx*=n,u.ky*=n,u.flash>0&&(u.flash-=t);continue}const f=this.targetFor(u);this.me=f;const d=f.player,p=d.invisTime>0||!f.targetable,x=d.x-u.x,m=d.y-u.y,g=Math.hypot(x,m)||1;if(u.rising>0&&(u.rising-=t),this.bringBack(u,g,t))continue;const M=this.steer;this.nav.direction(u.x,u.y,u.z,d.x,d.y,M),u.heading=Math.atan2(M.x,M.y);const _=be[u.kind];let y=M.x,A=M.y,T=u.speed;if(_.attacks){const k=c2(this,u,t,!p);if(u.dead)continue;k&&(y=k.x,A=k.y,T=k.speed)}else if(_.charge){const k=_.charge,F=u.speed/_.speed;u.phase==="move"?g<k.triggerRange&&Math.abs(u.z-this.pz)<60&&this.world.lineOfSight(u.x,u.y,u.z+u.r,d.x,d.y,this.pz+20)&&(u.phase="windup",u.phaseTimer=k.windup,u.dirX=x/g,u.dirY=m/g,this.hooks.sound("chargeUp",u.x,u.y)):u.phase==="windup"?(y=0,A=0,u.heading=Math.atan2(u.dirX,u.dirY),(u.phaseTimer-=t)<=0&&(u.phase="dash",u.phaseTimer=k.dashTime)):u.phase==="dash"?(y=u.dirX,A=u.dirY,T=k.dashSpeed*F,u.heading=Math.atan2(u.dirX,u.dirY),(u.phaseTimer-=t)<=0&&(u.phase="recover",u.phaseTimer=k.recover)):(T*=.3,(u.phaseTimer-=t)<=0&&(u.phase="move"))}else if(_.explode){const k=_.explode;if(u.phase==="move"&&g<k.triggerRange*Ie.enemyScale+d.radius&&Math.abs(u.z-this.pz)<80&&(u.phase="fuse",u.phaseTimer=k.fuse,this.hooks.sound("fuse",u.x,u.y)),u.phase==="fuse"&&(T*=.35,(u.phaseTimer-=t)<=0)){this.detonate(u);continue}}else if(_.blink){if(u.phase==="blink"){T=0;const k=u.phaseTimer;if(u.phaseTimer-=t,k>.45&&u.phaseTimer<=.45&&this.blinkMark(u.dirX,u.dirY),u.phaseTimer<=0){this.blinkMark(u.x,u.y),u.x=u.dirX,u.y=u.dirY,u.z=e.heightAt(u.x,u.y),u.vz=0,u.kx=0,u.ky=0,u.phase="move",u.fireTimer=_.blink.cooldown,this.hooks.sound("blink",u.x,u.y);continue}}else if((u.fireTimer-=t)<=0&&!p&&g>_.blink.minRange&&g<_.blink.maxRange){const k=this.blinkSpot(_.blink.landDistance);k?(u.phase="blink",u.phaseTimer=_.blink.telegraph,u.dirX=k.x,u.dirY=k.y,this.blinkMark(k.x,k.y),this.hooks.sound("blink",u.x,u.y)):u.fireTimer=.5}}else if(_.summon){const k=_.summon;g<k.preferredRange*.8?(y=-x/g,A=-m/g):g<k.preferredRange*1.1&&(T=0),u.heading=Math.atan2(x,m),(u.fireTimer-=t)<=0&&(u.fireTimer=k.cooldown,g<k.preferredRange*2&&this.brood(u,k.kind,k.count))}const v=fe.enemyLeap;u.leapTimer-=t;const S=this.pz-u.z;if(!u.leaping&&!u.climbing&&u.vz===0&&this.grounded&&!p&&u.phase==="move"&&u.leapTimer<=0&&S>r&&S<=v.height&&g<v.range+u.r&&(e.wall(u.x+x/g*Math.min(g,u.r+40),u.y+m/g*Math.min(g,u.r+40),4,u.z,r)||g<u.r+40)){u.leaping=!0,u.leapTimer=v.cooldown,u.vz=Math.sqrt(2*fe.gravity*(S+30));const k=u.vz/fe.gravity;u.leapX=x/k,u.leapY=m/k}if(!u.climbing&&!u.leaping&&M.climb>0&&u.vz===0&&u.phase==="move"&&T>0&&!p){const k=this.wallRadius(u)+6,F=Math.abs(M.x)>Math.abs(M.y)?Math.sign(M.x):0,B=F===0?Math.sign(M.y):0;e.wall(u.x+F*6,u.y+B*6,k,u.z,r)&&(u.climbing=!0,u.climbX=F,u.climbY=B,u.climbTop=M.climb,u.climbTime=fe.enemyClimb.maxTime)}if(u.climbing){u.climbTime-=t,y=u.climbX,A=u.climbY,T=Math.max(T,60),u.heading=Math.atan2(y,A);const k=e.wall(u.x+y*12,u.y+A*12,this.wallRadius(u)+6,u.z,r);(u.climbTime<=0||!k&&u.z<u.climbTop-r)&&(u.climbing=!1)}u.leaping&&(y=u.leapX,A=u.leapY,T=1,u.heading=Math.atan2(x,m)),p&&u.phase!=="dash"&&(y=0,A=0),u.slowTime>0&&(T*=1-h),u.chill>0&&(T*=1-Ie.extraWeapons.ice.slow*(_.attacks?.4:1));for(const k of o)(k.player.x-u.x)**2+(k.player.y-u.y)**2<c&&(T*=Math.pow(1-Xe.slowAura.slow,k.player.stacks("bullet_time_chip")));const D=u.climbing?.35:1;let L=(y*T+u.kx*D)*t,w=(A*T+u.ky*D)*t;if(u.kx*=n,u.ky*=n,u.flash>0&&(u.flash-=t),this.grid.query(u.x,u.y,u.r+this.maxRadius,a),_.attacks)for(const k of a){if(k===u||k.dead||Math.abs(k.z-u.z)>60)continue;const F=k.x-u.x,B=k.y-u.y,X=u.r+k.r,G=F*F+B*B;if(G<X*X&&G>1e-6){const K=Math.sqrt(G),tt=(X-K)*.5;this.moveCircle(k,this.wallRadius(k),F/K*tt,B/K*tt,k.z,r)}}for(const k of a){if(k===u||k.dead||Math.abs(k.z-u.z)>40)continue;const F=u.x-k.x,B=u.y-k.y,X=u.r+k.r,G=F*F+B*B;if(G<X*X&&G>1e-6){const K=Math.sqrt(G),tt=(X-K)/K*i*(k.r/X);L+=F*tt,w+=B*tt}}this.moveCircle(u,this.wallRadius(u),L,w,u.z,r);const R=e.support(u.x,u.y,u.r,u.z,r);u.climbing?(R>=u.climbTop-r&&u.z>=u.climbTop-r?(u.z=R,u.climbing=!1):u.z=Math.min(u.climbTop+2,u.z+fe.enemyClimb.speed*t),u.vz=0):u.vz===0&&R>=u.z-r?u.z=R:(u.vz=(u.leaping?u.vz:Math.min(u.vz,-1))-fe.gravity*t,u.z+=u.vz*t,u.vz<=0&&u.z<=R&&(u.z=R,u.vz=0,u.leaping=!1));const I=e.heightAt(u.x,u.y,u.z);I>u.z+r&&(u.z=I,u.vz=0,u.leaping=!1,u.climbing=!1);const P=u.r+d.radius;if(g<P&&d.hp>0&&Math.abs(u.z-this.pz)<fe.contactHeight&&this.hurtMe(u.damage)>0){const k=d.stacks("thorn_mesh");k>0&&this.hit(u,u.damage*Xe.thorns*k,-x/g,-m/g,0,null,!1,!1)}}this.me=this.local}blinkSpot(t){const e=this.player;for(let n=0;n<10;n++){const i=Math.random()*Math.PI*2,a=e.x+Math.cos(i)*t,r=e.y+Math.sin(i)*t,l=this.world.heightAt(a,r);if(Math.abs(l-this.floorZ)<60&&!this.world.wall(a,r,22,l,fe.stepHeight))return{x:a,y:r}}return null}blinkMark(t,e){this.blasts.push({x:t,y:e,z:this.world.heightAt(t,e),r:42,age:0,kind:"blink"})}brood(t,e,n){for(let i=0;i<n&&this.enemies.length<Y.spawning.maxEnemies;i++){const a=i/n*Math.PI*2+Math.random(),r=t.x+Math.cos(a)*(t.r+12),l=t.y+Math.sin(a)*(t.r+12),o=this.world.heightAt(r,l);Math.abs(o-t.z)<40&&!this.world.wall(r,l,10,o,fe.stepHeight)&&this.spawnEnemy(e,r,l,o)}this.hooks.sound("summon",t.x,t.y)}detonate(t){const e=be[t.kind].explode;t.dead=!0;const n=e.radius*Ie.enemyScale,i=this.me;for(const a of this.units){this.me=a;const r=a.player,l=n+r.radius;(r.x-t.x)**2+(r.y-t.y)**2<l*l&&Math.abs(a.pz-t.z)<n*.7&&this.hurtMe(e.damage*this.scale.damage)}this.me=i;for(const a of this.enemiesNear(t.x,t.y,n,t.z,n*.7)){if(a===t)continue;const r=Math.hypot(a.x-t.x,a.y-t.y)||1;this.hit(a,e.enemyDamage,(a.x-t.x)/r,(a.y-t.y)/r,300,null)}this.blasts.push({x:t.x,y:t.y,z:t.z,r:n,age:0,kind:"shroom"}),this.hooks.sound("explosion",t.x,t.y)}updateShots(t){for(const e of this.shots){if(e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.life-=t,e.life<=0||this.world.solidAt(e.x,e.y,e.z,e.r)){e.dead=!0;continue}for(const n of this.units){const i=n.player,a=e.r+i.radius;if(!(!n.targetable||(e.x-i.x)**2+(e.y-i.y)**2>=a*a||e.z<=n.pz-e.r||e.z>=n.pz+56+e.r)){e.dead=!0,this.me=n,this.hurtMe(e.damage);break}}}this.me=this.local,es(this.shots)}hit(t,e,n,i,a,r,l=!1,o=!0){var u,f;if(t.dead)return;if(r&&r.owner!==this.me){this.as(r.owner,()=>this.hit(t,e,n,i,a,r,l,o));return}En(t.kind)&&(e*=1+this.shrines.extra.bossDamage);const c=Math.min(e,t.hp);r&&r.record(c,this.time),this.nuking||(f=(u=this.hooks).damage)==null||f.call(u,t,e,l,!r),t.hp-=e,t.flash=Y.feel.hitFlashTime;const h=a*Ie.knockbackMult*(1-t.knockbackResist)*Math.max(.1,1+this.player.stats.knockback);if(t.kx+=n*h,t.ky+=i*h,this.nuking||this.hooks.sound(l?"crit":"hit",t.x,t.y),r&&o&&this.onWeaponHit(t,c,r),t.hp<=0){t.dead=!0,this.kills++,r&&r.kills++,this.hooks.sound("kill",t.x,t.y),this.spawnGem(t.x,t.y,t.z+t.r,t.xp);const d=be[t.kind].splitInto;if(d&&!this.nuking)for(let p=0;p<d.count;p++){const x=p/d.count*Math.PI*2+Math.random(),m=this.spawnEnemy(d.kind,t.x+Math.cos(x)*t.r*.6,t.y+Math.sin(x)*t.r*.6,t.z);m.kx=Math.cos(x)*220,m.ky=Math.sin(x)*220}this.onKill(t)}}onWeaponHit(t,e,n){const i=this.player;i.stats.lifesteal>0&&i.heal(e*i.stats.lifesteal),i.stacks("frost_core")>0&&(t.slowTime=Xe.frost.duration*i.durationMult);const a=i.stacks("toxin_injector");a>0&&(t.poisonTime<=0&&(t.poisonTick=.5),t.poisonTime=Xe.toxin.duration*i.durationMult,t.poisonBy=this.me,t.poisonDps=Xe.toxin.dps*a*i.damageMult);const r=i.stacks("executioner_script");r>0&&!En(t.kind)&&t.hp>0&&t.hp<t.maxHp*Xe.executeBelow*r&&(t.hp=0);const l=i.stacks("twin_soul");l>0&&this.me.echoes.length<600&&this.me.echoes.push({e:t,amount:e*Xe.shadowClone.damage*l,source:n,at:this.time+Xe.shadowClone.delay})}onKill(t){const e=this.player;if(e.stats.killHeal>0&&e.heal(e.stats.killHeal),En(t.kind)&&this.run.bossDown(t),this.nuking&&!En(t.kind))return;this.loot.onKill(t,this);const n=e.stacks("chain_reaction");if(n>0&&!this.chaining&&Math.random()<Xe.chainReaction.chance*n){this.chaining=!0;const a=Xe.chainReaction;for(const r of this.enemiesNear(t.x,t.y,a.radius,t.z,90)){const l=Math.hypot(r.x-t.x,r.y-t.y)||1;this.hit(r,t.maxHp*a.damageFraction,(r.x-t.x)/l,(r.y-t.y)/l,200,null,!1,!1)}this.chaining=!1,this.blasts.push({x:t.x,y:t.y,z:t.z,r:a.radius,age:0,kind:"shroom"}),this.hooks.sound("explosion",t.x,t.y)}const i=e.stacks("infinite_loop");if(i>0&&Math.random()<Xe.infiniteLoopChance*i)for(const a of this.weapons)a.resetCooldown()}addItem(t){var e,n;if(this.player.addItem(t),t.id==="neural_overclock")for(const i of this.weapons)xp(i,"rare");(n=(e=this.hooks).banner)==null||n.call(e,t.name.toUpperCase(),1.6,Gi[t.rarity].color,!0)}applyPowerUp(t){var a,r;const e=Y.powerups,n=this.player,i=ar[t];switch((r=(a=this.hooks).banner)==null||r.call(a,i.name,1.4,i.color),this.hooks.sound(t==="nuke"?"nuke":"powerup"),t){case"nuke":this.wipeEnemies();break;case"magnet":this.loot.magnetAll(this);break;case"freeze":this.freezeTime=e.freeze.duration*n.durationMult*(1+this.shrines.extra.powerupDuration);break;case"rage":for(const l of this.units)l.player.rageTime=e.rage.duration*l.player.durationMult*(1+l.extra.powerupDuration);break;case"doubleXp":for(const l of this.units)l.player.doubleXpTime=e.doubleXp.duration*l.player.durationMult*(1+l.extra.powerupDuration);break}}wipeEnemies(){this.nuking=!0;const t=Y.powerups.nuke.bossDamageFraction;for(const e of[...this.enemies])e.dead||this.hit(e,En(e.kind)?e.maxHp*t:e.hp+1,0,0,0,null,!1,!1);this.nuking=!1,this.shots.length=0}tryRevive(){var e,n,i,a;const t=this.player;return t.revivesUsed<t.stacks("borrowed_time")?(t.revivesUsed++,t.hp=t.maxHp*Xe.reviveHp,t.invuln=2,(n=(e=this.hooks).banner)==null||n.call(e,"BORROWED TIME",2,Gi.epic.color,!0),this.hooks.sound("revive"),!0):t.stacks("phoenix_core")>0&&!t.phoenixUsed?(t.phoenixUsed=!0,t.hp=t.maxHp,t.invuln=2,this.wipeEnemies(),(a=(i=this.hooks).banner)==null||a.call(i,"PHOENIX CORE",2.5,Gi.legendary.color,!0),this.hooks.sound("revive"),!0):!1}updateItems(t){const e=this.player;if(this.me.echoes.length>0){let a=0;for(const r of this.me.echoes){if(r.at>this.time){this.me.echoes[a++]=r;continue}r.e.dead||this.hit(r.e,r.amount,0,0,0,r.source,!1,!1)}this.me.echoes.length=a}if(e.items.size===0)return;const n=e.stacks("singularity_bait");if(n>0&&(this.me.pullClock+=t,this.me.pullClock>=Xe.pullBait.every/n)){this.me.pullClock=0;const a=e.x+e.facingX*Xe.pullBait.distance,r=e.y+e.facingY*Xe.pullBait.distance,l=Y.feel.knockbackDecay;for(const o of this.enemiesNear(e.x,e.y,Xe.pullBait.radius,this.pz,150))o.kx=(a-o.x)*l*(1-o.knockbackResist*.5),o.ky=(r-o.y)*l*(1-o.knockbackResist*.5);this.blasts.push({x:a,y:r,z:this.world.heightAt(a,r),r:90,age:0,kind:"pull"}),this.hooks.sound("singularity",a,r)}const i=e.stacks("heat_death");if(i>0){this.me.heatClock+=t;const a=Xe.heatDeath;if(this.me.heatClock>=a.tick){this.me.heatClock-=a.tick;for(const r of this.enemiesNear(e.x,e.y,a.radius,this.pz,120)){const l=En(r.kind)?a.bossPercentPerSecond:a.percentPerSecond;this.hit(r,r.maxHp*l*a.tick*i,0,0,0,null,!1,!1)}}}}nearestEnemy(t,e,n,i,a=0,r=1/0){let l=null,o=n*n;this.grid.query(t,e,n,this.near);for(const c of this.near){if(c.dead||i!=null&&i.has(c.id)||Math.abs(c.z-a)>r)continue;const h=(c.x-t)**2+(c.y-e)**2;h<o&&(o=h,l=c)}return l}nearestVisible(t){const e=this.player,n=this.pz+Ti;this.grid.query(e.x,e.y,t,this.near);const i=t*t,a=this.near.filter(r=>!r.dead&&(r.x-e.x)**2+(r.y-e.y)**2<i).sort((r,l)=>(r.x-e.x)**2+(r.y-e.y)**2-((l.x-e.x)**2+(l.y-e.y)**2));for(let r=0;r<Math.min(8,a.length);r++){const l=a[r];if(this.world.lineOfSight(e.x,e.y,n,l.x,l.y,l.z+l.r))return l}return null}enemiesNear(t,e,n,i=0,a=1/0){const r=[];return this.grid.query(t,e,n+this.maxRadius,r),r.filter(l=>!l.dead&&Math.abs(l.z-i)<=a&&(l.x-t)**2+(l.y-e)**2<=(n+l.r)**2)}updateBullets(t){var n,i;const e=this.near;for(const a of this.bullets){if(a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.life-=t,a.gravity&&(a.vz-=a.gravity*t),a.rehit){if(!this.wander(a,t))continue}else if(a.life<=0||a.x<0||a.y<0||a.x>Hs||a.y>Gs||a.z<0){a.dead=!0,(n=a.burst)==null||n.call(a,a);continue}if(!a.rehit&&this.world.solidAt(a.x,a.y,a.z,Math.min(a.r,10))){a.dead=!0,(i=a.burst)==null||i.call(a,a);continue}this.grid.query(a.x,a.y,a.r+this.maxRadius,e);for(const r of e){if(r.dead||a.hit.includes(r.id)||a.z<r.z-6-(a.rehit?60:0)||a.z>r.z+r.r*2+6)continue;const l=r.r+a.r;if((r.x-a.x)**2+(r.y-a.y)**2>l*l)continue;const o=Math.hypot(a.vx,a.vy)||1;if(a.burst){a.dead=!0,a.burst(a);break}if(this.hit(r,a.damage,a.vx/o,a.vy/o,a.knockback,a.source,a.crit),a.hit.push(r.id),a.chill&&(r.chill=Math.max(r.chill,a.chill)),a.bounces&&a.bounces>0){const c=this.nearestEnemy(a.x,a.y,a.bounceRange??0,new Set(a.hit),a.z,150);if(c){const h=Math.hypot(a.vx,a.vy,a.vz),u=vr(a.x,a.y,a.z,c.x,c.y,c.z+c.r,h);a.vx=u.vx,a.vy=u.vy,a.vz=u.vz,a.bounces--,a.life=Math.max(a.life,.8);break}}if(a.pierce--<=0){a.dead=!0;break}}}es(this.bullets)}wander(t,e){const n=this.world.heightAt(t.x,t.y,t.z+60);if(t.life<=0||t.x<60||t.y<60||t.x>Hs-60||t.y>Gs-60||n>t.z+70)return t.dead=!0,!1;t.z+=(n+4-t.z)*Math.min(1,e*10);const i=Ie.extraWeapons.tornado,a=this.nearestEnemy(t.x+t.vx*.3,t.y+t.vy*.3,420,void 0,t.z,120);if(a){const r=Math.atan2(t.vy,t.vx),l=Math.atan2(a.y-t.y,a.x-t.x),o=Math.atan2(Math.sin(l-r),Math.cos(l-r)),c=r+Ds(o,-2.2*e,i.turn*e),h=Math.hypot(t.vx,t.vy);t.vx=Math.cos(c)*h,t.vy=Math.sin(c)*h}return t.rehitIn=(t.rehitIn??0)-e,t.rehitIn<=0&&(t.rehitIn=t.rehit,t.hit.length=0),!0}updateRings(t){const e=Y.weapons.pulse;for(const n of this.rings){const i=n.age;if(n.age+=t,i>=e.expandTime)continue;const a=n.maxR*Math.min(1,n.age/e.expandTime);for(const r of this.enemiesNear(n.x,n.y,a,n.z,N2)){if(n.hit.has(r.id))continue;n.hit.add(r.id);const l=Math.hypot(r.x-n.x,r.y-n.y)||1;this.hit(r,n.damage,(r.x-n.x)/l,(r.y-n.y)/l,e.knockback,n.source,n.crit)}}this.rings=this.rings.filter(n=>n.age<e.expandTime+e.fadeTime)}spawnGem(t,e,n,i){if(this.gems.length>=Y.xp.maxGemsOnField){this.gems[Math.floor(Math.random()*this.gems.length)].value+=i;return}Fl=Fl+1&65535,this.gems.push({id:Fl,x:t,y:e,z:n,vz:120,value:i,magnet:!1,speed:0,dead:!1})}nearestPicker(t,e,n,i){let a=null;for(const r of this.units){if(r.down)continue;const l=Math.hypot(r.player.x-t,r.player.y-e,r.pz+12-n);i&&l>r.player.pickupRadius||(!a||l<a.d)&&(a={u:r,d:l})}return a}updateGems(t){let e=0;for(const n of this.gems){if(!n.magnet){const c=this.world.heightAt(n.x,n.y,n.z);n.z>c||n.vz>0?(n.vz-=fe.gravity*t,n.z=Math.max(c,n.z+n.vz*t),n.z===c&&(n.vz=0)):n.z=c}const i=this.nearestPicker(n.x,n.y,n.z,!n.magnet);if(!i)continue;n.magnet||(n.magnet=!0,n.speed=Y.xp.magnetSpeed);const{u:a,d:r}=i,l=a.player;if(r<l.radius+Y.player.collectDistance+10){n.dead=!0,e+=n.value,this.me=a,this.hooks.sound("xp");continue}n.speed+=Y.xp.magnetAccel*t;const o=Math.min(r,n.speed*t);n.x+=(l.x-n.x)/r*o,n.y+=(l.y-n.y)/r*o,n.z+=(a.pz+12-n.z)/r*o}if(es(this.gems),e>0)for(const n of this.units){this.me=n;const i=n.player.addXp(e/this.crowd);if(i<=0)continue;const a=n.hero.perLevel*i;n.player.stats[n.hero.stat]+=a,n.hero.stat==="maxHp"&&n.player.heal(a);const r=n.player.stacks("street_rations");r>0&&n.player.heal(n.player.maxHp*Xe.healOnLevelUp*r*i),this.hooks.levelsGained(i)}this.me=this.local}}const O2=.16,Gd=.45,Vd=.3,Wd=.32,z2=.3;class B2 extends fi{constructor(){super(...arguments);b(this,"id","gun")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=Y.weapons.gun,a=this.stats,r=n.player,l=n.nearestVisible(a.range),o=l?{x:l.x,y:l.y,z:l.z+l.r}:null;if(!o){this.timer=0;return}this.timer=r.cooldownFor(a.cooldown),n.fired(),n.hooks.sound("gun");const c=n.pz+Ti,h=Math.hypot(o.x-r.x,o.y-r.y)||1,u=Math.atan2(o.z-c,h),f=a.speed*r.projectileSpeedMult,d=Math.cos(u)*f,p=Math.sin(u)*f,x=Math.atan2(o.y-r.y,o.x-r.x),m=a.projectiles+r.extraProjectiles;for(let g=0;g<m;g++){const M=x+(g-(m-1)/2)*i.spreadAngle;n.bullets.push({kind:"arrow",x:r.x,y:r.y,z:c,vx:Math.cos(M)*d,vy:Math.sin(M)*d,vz:p,r:(i.projectileRadius+2)*r.areaMult,size:r.areaMult,damage:r.rollDamage(a.damage),crit:r.lastCrit,pierce:a.pierce+r.extraPierce+ia(r),life:i.lifetime,knockback:i.knockback,hit:[],source:this,dead:!1})}}}class yh extends fi{constructor(){super(...arguments);b(this,"id","blade");b(this,"angle",0);b(this,"positions",[]);b(this,"cooldowns",new Map)}place(e,n){const i=this.stats,a=n.player;this.angle+=i.rotationSpeed*a.attackRateMult*e;const r=i.orbitRadius*(1+(a.areaMult-1)*.5),l=n.pz+I2;this.positions.length=0;const o=i.blades+a.extraProjectiles;for(let c=0;c<o;c++){const h=this.angle+c/o*Math.PI*2;this.positions.push({x:a.x+Math.cos(h)*r,y:a.y+Math.sin(h)*r,z:l})}}update(e,n){this.place(e,n);const i=Y.weapons.blade,a=this.stats,r=n.player;for(const{x:l,y:o}of this.positions)for(const c of n.enemiesNear(l,o,a.bladeRadius*r.areaMult,n.pz,D2*r.areaMult)){if((this.cooldowns.get(c.id)??0)>n.time)continue;this.cooldowns.set(c.id,n.time+a.hitCooldown*r.cooldownMult);const h=Math.hypot(c.x-r.x,c.y-r.y)||1;n.hit(c,r.rollDamage(a.damage),(c.x-r.x)/h,(c.y-r.y)/h,i.knockback,this,r.lastCrit)}if(this.cooldowns.size>800)for(const[l,o]of this.cooldowns)o<n.time&&this.cooldowns.delete(l)}}class H2 extends fi{constructor(){super(...arguments);b(this,"id","pulse")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=this.stats,a=n.player;this.timer=a.cooldownFor(i.cooldown),n.fired(),n.hooks.sound("pulse"),n.rings.push({x:a.x,y:a.y,z:n.pz,maxR:i.radius*a.areaMult,age:0,hit:new Set,damage:a.rollDamage(i.damage),crit:a.lastCrit,source:this})}}class G2 extends fi{constructor(){super(...arguments);b(this,"id","arc")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=this.stats,a=n.player,r=new Set,l=1+a.extraProjectiles;for(let o=0;o<l;o++){const c=n.nearestEnemy(a.x,a.y,i.range,r,n.pz,Ul)??(o>0?n.nearestEnemy(a.x,a.y,i.range,void 0,n.pz,Ul):null);if(!c)break;r.add(c.id),this.bolt(n,c,l)}if(r.size===0){this.timer=0;return}this.timer=a.cooldownFor(i.cooldown),n.fired(),n.hooks.sound("arc")}bolt(e,n,i){const a=this.stats,r=e.player,l=new Set,o=[r.x,r.y,e.pz+Ti];let c={x:r.x,y:r.y},h=n;const u=a.chains+ia(r);for(let f=0;f<=u&&h;f++){l.add(h.id),o.push(h.x,h.y,h.z+h.r);const d=Math.hypot(h.x-c.x,h.y-c.y)||1,p=h;e.hit(p,r.rollDamage(a.damage),(p.x-c.x)/d,(p.y-c.y)/d,Y.weapons.arc.knockback,this,r.lastCrit),c={x:p.x,y:p.y},h=e.nearestEnemy(p.x,p.y,a.chainRange*r.areaMult,l,p.z,Ul)}e.bolts.push({points:o,age:0,size:r.areaMult/i})}}class V2 extends fi{constructor(){super(...arguments);b(this,"id","ricochet")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=Y.weapons.ricochet,a=this.stats,r=n.player,l=n.nearestVisible(a.range);if(!l){this.timer=0;return}this.timer=r.cooldownFor(a.cooldown),n.fired(),n.hooks.sound("ricochet");const o=n.pz+Ti,c=Math.atan2(l.y-r.y,l.x-r.x),h=Math.hypot(l.x-r.x,l.y-r.y)||1,u=Math.atan2(l.z+l.r-o,h),f=a.discs+r.extraProjectiles;for(let d=0;d<f;d++){const p=c+(d-(f-1)/2)*i.spreadAngle;n.bullets.push({kind:"boomerang",x:r.x,y:r.y,z:o,vx:Math.cos(p)*Math.cos(u)*a.speed*r.projectileSpeedMult,vy:Math.sin(p)*Math.cos(u)*a.speed*r.projectileSpeedMult,vz:Math.sin(u)*a.speed*r.projectileSpeedMult,r:(i.projectileRadius+4)*r.areaMult,size:r.areaMult,damage:r.rollDamage(a.damage),crit:r.lastCrit,pierce:0,life:i.lifetime,knockback:i.knockback,hit:[],source:this,dead:!1,bounces:a.bounces+r.extraBounce+ia(r),bounceRange:i.bounceRange*r.areaMult})}}}class Na extends fi{constructor(){super(...arguments);b(this,"id","mine");b(this,"runes",[])}update(e,n){const i=Y.weapons.mine,a=this.stats,r=n.player;this.timer-=e;const l=1+r.extraProjectiles;if(this.timer<=0&&this.runes.length<a.maxMines*l){this.timer=r.cooldownFor(a.cooldown);const o=Math.random()*Math.PI*2;for(let c=0;c<l;c++){const h=o+c/Math.max(1,l-1)*Math.PI*2,u=c===0?0:i.triggerRadius*2.4*r.areaMult,f=r.x+Math.cos(h)*u,d=r.y+Math.sin(h)*u;this.runes.push({x:f,y:d,z:c===0?n.floorZ:n.world.heightAt(f,d,n.floorZ+40),t:0,dead:!1})}n.hooks.sound("mineDrop")}for(const o of this.runes){if(o.t+=e,o.t<i.armTime||!(o.t>=i.lifetime||n.enemiesNear(o.x,o.y,i.triggerRadius*r.areaMult,o.z,50).length>0))continue;o.dead=!0;const h=a.radius*r.areaMult;for(const u of n.enemiesNear(o.x,o.y,h,o.z,90)){const f=Math.hypot(u.x-o.x,u.y-o.y)||1;n.hit(u,r.rollDamage(a.damage),(u.x-o.x)/f,(u.y-o.y)/f,i.knockback,this,r.lastCrit)}n.blasts.push({x:o.x,y:o.y,z:o.z,r:h,age:0,kind:"rune"}),n.hooks.sound("explosion",o.x,o.y)}es(this.runes)}}class W2 extends fi{constructor(){super(...arguments);b(this,"id","rail")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=Y.weapons.rail,a=this.stats,r=n.player,l=n.nearestVisible(a.length);if(!l){this.timer=0;return}this.timer=r.cooldownFor(a.cooldown),n.fired(),n.hooks.sound("rail");const o=n.pz+Ti,c=a.width/2*r.areaMult**2,h=Math.atan2(l.y-r.y,l.x-r.x),u=Math.hypot(l.x-r.x,l.y-r.y)||1,f=(l.z-n.pz)/u,d=a.beams+r.extraProjectiles;for(let p=0;p<d;p++){const x=h+(p-(d-1)/2)*i.spreadAngle,m=Math.cos(x),g=Math.sin(x);let M=a.length;for(let _=20;_<=a.length;_+=16)if(n.world.solidAt(r.x+m*_,r.y+g*_,o+f*_,2)){M=_;break}for(const _ of n.enemies){if(_.dead)continue;const y=Math.max(0,Math.min(M,(_.x-r.x)*m+(_.y-r.y)*g)),A=r.x+m*y,T=r.y+g*y,v=o+f*y,S=c+_.r;(_.x-A)**2+(_.y-T)**2>S*S||v<_.z-c||v>_.z+_.r*2+c||n.hit(_,r.rollDamage(a.damage),m,g,i.knockback,this,r.lastCrit)}n.beams.push({x0:r.x,y0:r.y,z0:o,x1:r.x+m*M,y1:r.y+g*M,z1:o+f*M,width:c,age:0})}}}class bh extends fi{constructor(){super(...arguments);b(this,"id","drone");b(this,"angle",0);b(this,"positions",[]);b(this,"timers",[])}resetCooldown(){this.timers.fill(0)}place(e,n){const i=Y.weapons.drone,a=this.stats,r=n.player;this.angle=(this.angle+i.orbitSpeed*e)%(Math.PI*2),this.positions.length=0;const l=a.drones+r.extraProjectiles;for(let o=0;o<l;o++){const c=this.angle+o/l*Math.PI*2;this.positions.push({x:r.x+Math.cos(c)*i.orbitRadius*1.2,y:r.y+Math.sin(c)*i.orbitRadius*1.2,z:n.pz+62+Math.sin(n.time*3+o*2)*5})}}update(e,n){var l;this.place(e,n);const i=Y.weapons.drone,a=this.stats,r=n.player;for(let o=0;o<this.positions.length;o++){const c=this.positions[o];if((l=this.timers)[o]??(l[o]=a.cooldown*o/this.positions.length),this.timers[o]-=e,this.timers[o]>0)continue;const h=n.nearestEnemy(c.x,c.y,a.range,void 0,n.pz,200);if(!h){this.timers[o]=.1;continue}this.timers[o]=r.cooldownFor(a.cooldown);const u=vr(c.x,c.y,c.z,h.x,h.y,h.z+h.r,i.projectileSpeed*r.projectileSpeedMult);n.bullets.push({kind:"wisp",x:c.x,y:c.y,z:c.z,...u,r:(i.projectileRadius+3)*r.areaMult,size:r.areaMult,damage:r.rollDamage(a.damage),crit:r.lastCrit,pierce:0,bounces:ia(r),bounceRange:220,life:a.range/i.projectileSpeed+.3,knockback:i.knockback,hit:[],source:this,dead:!1}),n.hooks.sound("drone",c.x,c.y)}}}class Sh extends fi{constructor(){super(...arguments);b(this,"id","torch");b(this,"aim",0);b(this,"active",!1);b(this,"range",0);b(this,"half",0);b(this,"jets",1);b(this,"tick",0)}shape(e){const n=this.stats;this.range=n.range*e.player.areaMult,this.jets=1+e.player.extraProjectiles,this.half=n.cone*Math.PI/180/2}update(e,n){this.shape(n);const i=Y.weapons.torch,a=this.stats,r=n.player,l=n.nearestEnemy(r.x,r.y,this.range*1.25,void 0,n.pz,70);if(this.active=l!==null,!l)return;const o=Math.atan2(l.y-r.y,l.x-r.x),c=Math.atan2(Math.sin(o-this.aim),Math.cos(o-this.aim)),h=i.turnSpeed*e;if(this.aim+=Math.max(-h,Math.min(h,c)),this.tick-=e,this.tick>0)return;this.tick=i.tickInterval*r.cooldownMult;const u=Math.PI*2/this.jets;let f=!1;for(const d of n.enemiesNear(r.x,r.y,this.range,n.pz,70)){const p=d.x-r.x,x=d.y-r.y,m=Math.hypot(p,x)||1,g=Math.atan2(x,p)-this.aim,M=Math.asin(Math.min(1,d.r/m));Math.abs(g-Math.round(g/u)*u)>this.half+M||(n.hit(d,r.rollDamage(a.damage),p/m,x/m,i.knockback,this,r.lastCrit),f=!0)}f&&n.hooks.sound("torch",r.x,r.y)}}function Xd(s){const t=X2(s);return t.stats=Wc(s),t}function X2(s){switch(s){case"gun":return new B2;case"blade":return new yh;case"pulse":return new H2;case"arc":return new G2;case"ricochet":return new V2;case"mine":return new Na;case"rail":return new W2;case"drone":return new bh;case"torch":return new Sh;default:return L2(s)}}function $2(s,t,e,n,i,a=0,r=0){if(q2(s,t,e,n,i),r>0){const o=1-r,c=o<.35?-2.9+o/.35*.4:-2.5+(o-.35)/.65*2.6,h=Math.min(1,r*4);s.armR.rotation.x+=(c-s.armR.rotation.x)*h,s.armR.rotation.z+=(-.25-s.armR.rotation.z)*h,s.armL.rotation.x+=(-1.45-s.armL.rotation.x)*h*.8}if(a<=0)return;const l=(o,c)=>o+(c-o)*a;s.legL.rotation.x=l(s.legL.rotation.x,-.95),s.legR.rotation.x=l(s.legR.rotation.x,-.55),s.armL.rotation.x=l(s.armL.rotation.x,.9),s.armR.rotation.x=l(s.armR.rotation.x,-.7),s.armL.rotation.z=l(s.armL.rotation.z,-.6),s.armR.rotation.z=l(s.armR.rotation.z,.6),s.cape.rotation.x=l(s.cape.rotation.x,.9)}function q2(s,t,e,n,i){if(n){s.legL.rotation.x=-.7,s.legR.rotation.x=.45,s.armL.rotation.x=-2.3,s.armR.rotation.x=-2,s.armL.rotation.z=-.25,s.armR.rotation.z=.25,s.cape.rotation.x=.7;return}const a=Math.sin(t)*.75*e;s.legL.rotation.x=a,s.legR.rotation.x=-a,s.armL.rotation.x=-a*.8,s.armR.rotation.x=a*.8;const r=Math.sin(i*2.2)*.05*(1-e);s.armL.rotation.z=-.08-r,s.armR.rotation.z=.08+r,s.cape.rotation.x=.12+e*.45+Math.sin(t*2)*.06*e}function Y2(){return Se([V(At(1.6,1.6,26),"#8a5a2b",0,0,-2),V(new xn(2.4,7,4),"#d9dde2",0,0,14,Math.PI/2,0,0),V(At(.4,4.5,7),"#f4efe2",0,0,-13),V(At(4.5,.4,7),"#c8402f",0,0,-13)])}function Z2(){const s=(t,e,n,i)=>{const a=t.attributes.color;for(let r=0;r<a.count;r++)a.setXYZ(r,e,n,i);return t};return Se([s(V(At(24,1.2,5),"#ffffff",16,0,0),1.05,1.35,1.6),s(V(new xn(2.5,6,4).scale(1,1,.25),"#ffffff",31,0,0,0,0,-Math.PI/2),1.05,1.35,1.6),V(At(2.5,2.5,13),"#e2b64a",3,0,0),V(At(8,2,2.5),"#5a3a1e",-2.5,0,0),V(At(3,3,3),"#e2b64a",-7,0,0)])}function K2(){const t=[],e=[],n=[];for(let a=0;a<=18;a++){const r=(a/18-.5)*2.5,l=15*Math.cos(r/1.25*(Math.PI/2))**.8;if(t.push(Math.sin(r)*36,0,Math.cos(r)*36-20,Math.sin(r)*(36-l*.45),0,Math.cos(r)*(36-l*.45)-20,Math.sin(r)*(36-l),0,Math.cos(r)*(36-l)-20),e.push(1.5,1.3,1.4,1.5,.5,.75,0,0,0),a<18)for(const o of[0,1])n.push(a*3+o,a*3+o+1,a*3+o+3,a*3+o+1,a*3+o+4,a*3+o+3)}const i=new Be;return i.setAttribute("position",new Qt(t,3)),i.setAttribute("color",new Qt(e,3)),i.setIndex(n),i}function J2(){return Se([V(At(18,2,5),"#b9783d",7,0,3,0,.55,0),V(At(18,2,5),"#b9783d",-7,0,3,0,-.55,0),V(At(4,2.2,1.6),"#e8d6a8",11,0,.5,0,.55,0),V(At(4,2.2,1.6),"#e8d6a8",-11,0,.5,0,-.55,0)])}function Q2(){const s=new li(14,18,6);s.rotateX(-Math.PI/2);const t=e=>{const n=new Cs(22,3);return n.rotateX(-Math.PI/2),n.rotateY(e),n};return Se([V(s,"#ffffff",0,0,0),V(t(Math.PI/4),"#ffffff",0,.2,0),V(t(-Math.PI/4),"#ffffff",0,.2,0)])}function j2(){return ui(Se([V(At(44,22,28),"#7a4a24",0,11,0),V(new ve(14,14,44,8,1,!1,0,Math.PI).rotateZ(Math.PI/2),"#8a5a2e",0,22,0),V(At(46,3,30),"#e2b64a",0,22,0),V(At(3,36,30),"#e2b64a",-16,18,0),V(At(3,36,30),"#e2b64a",16,18,0),V(At(7,8,2),"#ffd86b",0,20,15)]),Kt.bark,Kt.hide)}function t_(){return ui(Se([V(At(30,30,30),"#a8773f",0,15,0),V(At(31,4,31),"#6b4a2b",0,2,0),V(At(31,4,31),"#6b4a2b",0,28,0)]),Kt.bark,Kt.hide)}function e_(){return Se([V(At(31.5,6,31.5),"#ffffff",0,15,0)])}function n_(){return Se([V(At(20,12,14),"#f4f1ea",0,6,0),V(At(12,1,4),"#d9483b",0,12.2,0),V(At(4,1,12),"#d9483b",0,12.2,0),V(At(4,8,1),"#d9483b",0,6,7.2),V(At(10,3,1),"#d9483b",0,6,7.2)])}function i_(){return ui(Se([V(new ve(46,52,10,8),"#7d7a70",0,5,0),V(new ve(34,40,10,8),"#8f8b80",0,15,0),V(At(20,58,20),"#a29d90",0,49,0),V(At(26,6,26),"#8a857a",0,22,0),V(At(28,6,28),"#8a857a",0,78,0),V(At(22,4,2),"#6b8f5a",0,40,10.5),V(At(22,4,2),"#6b8f5a",0,54,-10.5)]),Kt.brick)}function s_(){const s=t=>[V(new ve(17,17,3,8,1,!1,-.85,1.7).rotateZ(Math.PI/2).scale(1,1,t),"#c9d2dd",0,18,t*2),V(new ve(18.5,18.5,1.4,8,1,!1,-.85,1.7).rotateZ(Math.PI/2).scale(1,1,t),"#f2f7ff",0,18,t*2)];return Se([V(At(3.4,56,3.4),"#6b4320",0,-2,0),V(At(4.6,9,4.6),"#c9a35a",0,18,0),V(At(4.4,5,4.4),"#c9a35a",0,-28,0),...s(1),...s(-1).map(a_)])}function a_(s){const t=s.attributes.position;for(let e=0;e<t.count;e+=3){const[n,i,a]=[t.getX(e),t.getY(e),t.getZ(e)];t.setXYZ(e,t.getX(e+1),t.getY(e+1),t.getZ(e+1)),t.setXYZ(e+1,n,i,a)}return s}function r_(){return Se([V(new xn(3.4,18,4).scale(1,1,.3),"#e4eef8",0,0,7,Math.PI/2),V(At(6,1.8,1.8),"#c9a35a",0,0,-2.4),V(At(2.2,1.8,8),"#3a2616",0,0,-7)])}function o_(){const s=(t,e)=>{const n=t.attributes.color;for(let i=0;i<n.count;i++)n.setXYZ(i,n.getX(i)*e,n.getY(i)*e,n.getZ(i)*e);return t};return Se([s(V(new xn(4.6,22,5),"#9fe8ff",0,0,8,Math.PI/2),1.5),s(V(new xn(4.6,9,5),"#e4fbff",0,0,-7.4,-Math.PI/2),1.3)])}function l_(){return Se([V(new Fn(9,1),"#7ad63a",0,0,0),V(new ve(3,3.6,8,6),"#bfe6c8",0,11,0),V(new ve(3.4,2.8,4,6),"#8a5a2b",0,16,0)])}function c_(){const s=[];for(let t=0;t<9;t++){const e=t/8,n=9+e*e*34,i=new ve(n+6,n,11,9,1,!0,t*1.3,4.6);s.push(V(i,t%2?"#dfeee9":"#a9bfb8",Math.sin(t*1.1)*4,6+t*13.5,Math.cos(t*1.1)*4,Math.sin(t*2)*.12,0,Math.cos(t*2)*.12))}return Se(s)}function h_(){const s=(t,e)=>new xn(t,e,5);return Se([V(s(15,96),"#b59a78",0,46,0,.06,0,-.05),V(s(11,62),"#97805f",15,28,6,.12,.4,-.38),V(s(10,56),"#a58c69",-14,25,8,.2,.9,.36),V(s(9,46),"#8a7455",2,20,-16,-.42,.2,0),V(s(6,30),"#c7ad88",6,13,20,.5,0,0)])}const u_=new z(0,0,1),f_=new z,ef=1600,wn=(s,t)=>new ut(s).multiplyScalar(t),va=(s,t)=>{s.quaternion.setFromUnitVectors(u_,f_.set(t.vx,t.vz,t.vy).normalize())},fn=s=>(Math.random()-.5)*s;class d_{constructor(t,e){b(this,"dummy",new ke);b(this,"looks");b(this,"streaks");this.sparks=e;const n=new te({vertexColors:!0}),i=Es(),a=(x,m,g,M)=>{const _=new hi(x,m,g);return _.instanceMatrix.setUsage(Vi),_.frustumCulled=!1,_.count=0,t.add(_),{mesh:_,max:g,count:0,...M}},r=wn("#ff7a26",1.8),l=wn("#9fe8ff",.9),o=wn(mn.drone.color,1.2),c=wn("#ff8fb0",1.1),h=wn("#8be04a",.9),u=new ut("#8f8268");this.looks={arrow:a(Y2(),n,1200,{pose:va,streak:{length:46,width:1.7,color:wn("#ffe2a0",.55)}}),boomerang:a(J2(),i,300,{pose:(x,m,g)=>x.rotation.set(.35,g*Y.weapons.ricochet.spin*1.5+m.hit.length,0),streak:{length:40,width:8,color:wn("#ffcf8a",.28)}}),wisp:a(new Fn(4,0),new te({color:wn(mn.drone.color,2.2)}),600,{pose:x=>x.rotation.set(0,0,0),streak:{length:34,width:3,color:wn(mn.drone.color,.7)},sheds:{rate:14,make:(x,m)=>m.emit(x.x,x.y,x.z,fn(30),fn(30),fn(30),1.6,.35,o)}}),axe:a(s_(),i,120,{pose:(x,m,g,M)=>x.rotation.set(g*15+M,Math.atan2(m.vx,m.vy),0,"YXZ"),streak:{length:60,width:13,color:wn("#dfe8f2",.22)}}),knife:a(r_(),n,500,{pose:(x,m,g)=>{va(x,m),x.rotateZ(g*20)},streak:{length:44,width:2.2,color:wn("#cfe4f5",.6)}}),fireball:a(new Fn(11,1),new te({color:wn("#ffb347",2.4)}),100,{pose:(x,m,g,M)=>{x.rotation.set(g*9,g*7,0),x.scale.multiplyScalar(1+Math.sin(g*30+M)*.12)},streak:{length:70,width:11,color:wn("#ff5a1a",.8)},sheds:{rate:90,make:(x,m)=>m.emit(x.x+fn(12),x.y+fn(12),x.z+fn(12),x.vx*.15+fn(50),x.vy*.15+fn(50),40+fn(60),4.5,.4,r,-80)}}),ice:a(o_(),new te({vertexColors:!0}),400,{pose:va,streak:{length:40,width:3,color:wn("#8fe9ff",.55)},sheds:{rate:12,make:(x,m)=>m.emit(x.x,x.y,x.z,fn(40),fn(40),fn(30),1.8,.4,l,90)}}),wave:a(K2(),new te({vertexColors:!0,transparent:!0,side:Te,depthWrite:!1,blending:cn}),80,{pose:(x,m,g,M)=>{va(x,m),x.rotateZ(M%2?.3:-.3)},sheds:{rate:40,make:(x,m)=>m.emit(x.x+fn(50),x.y+fn(50),x.z,x.vx*.2,x.vy*.2,fn(40),2.2,.3,c)}}),slug:a(new Ba(2.6,8,6).scale(1,1,2.6),new te({color:wn("#ffe0a0",2)}),300,{pose:va,streak:{length:85,width:2.4,color:wn("#ffb04a",.9)}}),flask:a(l_(),i,60,{pose:(x,m,g,M)=>x.rotation.set(g*9+M,g*5,0),sheds:{rate:26,make:(x,m)=>m.emit(x.x,x.y,x.z,fn(30),fn(30),0,2.2,.45,h,300)}}),tornado:a(c_(),new te({vertexColors:!0,transparent:!0,opacity:.42,side:Te,depthWrite:!1}),40,{pose:(x,m,g,M)=>{x.rotation.set(Math.sin(g*5+M)*.1,-g*13,Math.cos(g*4+M)*.1),x.scale.y*=1+Math.sin(g*7+M)*.08},sheds:{rate:40,make:(x,m)=>{const g=Math.random()*Math.PI*2,M=(20+Math.random()*35)*(x.size??1);m.emit(x.x+Math.cos(g)*M,x.y+Math.sin(g)*M,x.z+6,x.vx-Math.sin(g)*260,x.vy+Math.cos(g)*260,120+Math.random()*160,3.4,.5,u,0,!0)}}})};const f=new xn(1,1,5,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),d=f.attributes.position,p=new Float32Array(d.count*3);for(let x=0;x<d.count;x++)p.fill(d.getZ(x)>-.5?1:0,x*3,x*3+3);f.setAttribute("color",new Rn(p,3)),this.streaks=new hi(f,new te({vertexColors:!0,transparent:!0,depthWrite:!1,blending:cn,side:Te}),ef),this.streaks.instanceMatrix.setUsage(Vi),this.streaks.setColorAt(0,new ut),this.streaks.frustumCulled=!1,this.streaks.count=0,t.add(this.streaks)}draw(t,e,n){const i=this.dummy;for(const r in this.looks)this.looks[r].count=0;let a=0;for(const r of t.bullets){const l=this.looks[r.kind];if(l.count>=l.max)continue;const o=r.size??1;i.position.set(r.x,r.z,r.y),i.scale.setScalar(o),l.pose(i,r,n,l.count),i.updateMatrix(),l.mesh.setMatrixAt(l.count++,i.matrix),l.streak&&a<ef&&(va(i,r),i.scale.set(l.streak.width*o,l.streak.width*o,l.streak.length*o),i.updateMatrix(),this.streaks.setMatrixAt(a,i.matrix),this.streaks.setColorAt(a++,l.streak.color)),l.sheds&&Math.random()<l.sheds.rate*e&&l.sheds.make(r,this.sparks)}for(const r in this.looks){const l=this.looks[r];l.mesh.count=l.count,l.mesh.instanceMatrix.needsUpdate=!0}this.streaks.count=a,this.streaks.instanceMatrix.needsUpdate=!0,this.streaks.instanceColor.needsUpdate=!0}}class nf{constructor(t,e,n,i,a){b(this,"mesh");b(this,"bits",[]);b(this,"dummy",new ke);b(this,"color",new ut);this.max=i,this.fade=a,this.mesh=new hi(e,n,i),this.mesh.instanceMatrix.setUsage(Vi),this.mesh.setColorAt(0,this.color),this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh)}add(t){this.bits.length<this.max&&this.bits.push(t)}clear(){this.bits.length=0}draw(t){const e=this.dummy;let n=0;for(const i of this.bits){if(i.age+=t,i.age>=i.life)continue;i.vz-=i.gravity*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,this.bits[n]=i;const a=1-i.age/i.life;e.position.set(i.x,i.z,i.y),e.rotation.set(i.age*9+i.x,i.age*7+i.y,0),e.scale.setScalar(i.size*(this.fade?.35+a*.65:Math.min(1,a*2.5))),e.updateMatrix(),this.mesh.setMatrixAt(n,e.matrix);const r=this.fade?a:1;this.mesh.setColorAt(n,this.color.setRGB(i.r*r,i.g*r,i.b*r)),n++}this.bits.length=n,this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}}class p_{constructor(t){b(this,"glow");b(this,"solid");this.glow=new nf(t,new cs(1,0),new te({color:16777215,transparent:!0,depthWrite:!1,blending:cn}),2600,!0),this.solid=new nf(t,new gh(1,0),new kn({color:16777215,flatShading:!0}),1100,!1)}emit(t,e,n,i,a,r,l,o,c,h=0,u=!1){(u?this.solid:this.glow).add({x:t,y:e,z:n,vx:i,vy:a,vz:r,size:l,age:0,life:o,gravity:h,r:c.r,g:c.g,b:c.b})}burst(t,e,n,i,a){for(let r=0;r<i;r++){const l=Math.random()*Math.PI*2,o=a.speed*(.3+Math.random()*.7),c=(a.spread??0)*Math.sqrt(Math.random()),h=Math.cos(l),u=Math.sin(l);this.emit(t+h*c,e+u*c,n,h*o,u*o,a.up*(.2+Math.random()*.8),a.size*(.6+Math.random()*.8),a.life*(.5+Math.random()*.6),a.color,a.gravity??0,a.solid)}}clear(){this.glow.clear(),this.solid.clear()}draw(t){this.glow.draw(t),this.solid.draw(t)}}const Ol=400,jr=(s,t)=>new ut(s).multiplyScalar(t),_a=s=>(Math.random()-.5)*s;function to(s){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");return e.translate(64,64),s(e),new Ho(t)}class m_{constructor(t,e){b(this,"dummy",new ke);b(this,"color",new ut);b(this,"pools");b(this,"glows");b(this,"swirls");b(this,"marks");b(this,"holes");b(this,"rocks");b(this,"spikes");b(this,"ember",jr("#ff7a26",1.6));b(this,"hot",jr("#ffd06a",1.8));b(this,"venom",jr("#9cf04a",.8));b(this,"void",jr("#b478ff",1.3));b(this,"stone",new ut("#9a8a72"));b(this,"broke",new WeakSet);this.scene=t,this.sparks=e;const n=()=>new Cs(2,2).rotateX(-Math.PI/2),i=(c,h)=>new te({map:c,transparent:!0,depthWrite:!1,blending:h?cn:Ta,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),a=to(c=>{c.fillStyle="rgba(255,255,255,0.55)",c.beginPath();for(let h=0;h<=40;h++){const u=h/40*Math.PI*2,f=56+Math.sin(u*5)*3.5+Math.sin(u*3+1)*4;c.lineTo(Math.cos(u)*f,Math.sin(u)*f)}c.fill(),c.strokeStyle="rgba(255,255,255,0.95)",c.lineWidth=3,c.stroke(),c.fillStyle="rgba(255,255,255,0.5)";for(const[h,u,f]of[[-20,8,9],[16,-22,7],[24,20,11],[-8,-32,5],[-30,-14,5],[2,34,6]])c.beginPath(),c.arc(h,u,f,0,7),c.fill()}),r=to(c=>{const h=c.createRadialGradient(0,0,0,0,0,62);h.addColorStop(0,"rgba(255,255,255,0.9)"),h.addColorStop(.5,"rgba(255,255,255,0.4)"),h.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=h,c.fillRect(-64,-64,128,128)}),l=to(c=>{c.lineCap="round";for(let h=0;h<5;h++)for(let u=0;u<34;u++){const f=u/34,d=h/5*Math.PI*2+f*4.2,p=6+f*54;c.fillStyle=`rgba(255,255,255,${.85*(1-f)})`,c.beginPath(),c.arc(Math.cos(d)*p,Math.sin(d)*p,5.5-f*3.5,0,7),c.fill()}}),o=to(c=>{c.fillStyle="rgba(255,255,255,0.22)",c.beginPath(),c.arc(0,0,60,0,7),c.fill(),c.strokeStyle="rgba(255,255,255,0.95)",c.lineWidth=4,c.stroke()});this.pools=this.add(n(),i(a,!1),Ol),this.glows=this.add(n(),i(r,!0),Ol),this.swirls=this.add(n(),i(l,!0),60),this.marks=this.add(n(),i(o,!1),200),this.holes=this.add(new Fn(1,2),new te({color:459279}),60),this.rocks=this.add(new Go(1,0),new kn({color:16777215,emissive:16730640,emissiveIntensity:.9,flatShading:!0}),120),this.spikes=this.add(h_(),Es(),Ol)}add(t,e,n){const i=new hi(t,e,n);return i.instanceMatrix.setUsage(Vi),i.setColorAt(0,new ut),i.frustumCulled=!1,i.count=0,this.scene.add(i),i}put(t,e,n,i,a,r,l,o){if(t.count>=t.instanceMatrix.count)return;const c=this.dummy;c.position.set(e,i,n),c.rotation.set(0,a,0),c.scale.set(r,l,r),c.updateMatrix(),t.setMatrixAt(t.count,c.matrix),t.setColorAt(t.count++,o)}draw(t,e,n){const i=[this.pools,this.glows,this.swirls,this.marks,this.holes,this.rocks,this.spikes];for(const o of i)o.count=0;const a=this.color,r=this.sparks,l=o=>Math.random()<o*e;for(const o of t.zones){const c=o.age-o.delay,h=o.life-c,u=o.x*.37+o.y,f=c<0?0:o.r*Math.min(1,c/.18+.2,h/.35);if(o.hostile&&c<0){const d=o.age/o.delay;this.put(this.marks,o.x,o.y,o.z+2,0,o.r,1,a.setRGB(1.6,.16,.1)),this.put(this.marks,o.x,o.y,o.z+2.4,0,o.r*d,1,a.setRGB(1.9,.3+d*.4,.12))}switch(o.kind){case"poison":if(f<=0)break;if(this.put(this.pools,o.x,o.y,o.z+1.6,u+Math.sin(n+u)*.1,f*1.1,1,o.hostile?a.setRGB(1.1,.12,.2):a.setRGB(.16,.46,.07)),l(16)){const d=Math.random()*Math.PI*2,p=Math.sqrt(Math.random())*f*.9;r.emit(o.x+Math.cos(d)*p,o.y+Math.sin(d)*p,o.z+3,0,0,45+Math.random()*50,3.4,.8,o.hostile?this.ember:this.venom)}break;case"fire":if(f<=0)break;this.put(this.glows,o.x,o.y,o.z+1.8,u,f*1.25,1,o.hostile?a.setRGB(1.3,.14,.05):a.setRGB(1.1,.36,.06));for(let d=0;d<2;d++){if(!l(13))continue;const p=Math.random()*Math.PI*2,x=Math.sqrt(Math.random())*f*.75;r.emit(o.x+Math.cos(p)*x,o.y+Math.sin(p)*x,o.z+4,_a(20),_a(20),70+Math.random()*80,6.5,.5,Math.random()<.35?this.hot:this.ember,-60)}break;case"rift":{if(f<=0)break;this.put(this.swirls,o.x,o.y,o.z+3,n*5,f*1.25,1,a.setRGB(.85,.42,1.5)),this.put(this.swirls,o.x,o.y,o.z+5,n*8+1,f*.7,1,a.setRGB(.5,.6,1.7));const d=f*.2*(1+Math.sin(n*16)*.08);this.put(this.holes,o.x,o.y,o.z+34,n,d,d,a.setRGB(1,1,1)),this.put(this.glows,o.x,o.y,o.z+34-d,0,d*2.6,1,this.void);for(let p=0;p<2;p++){if(!l(45))continue;const x=Math.random()*Math.PI*2,m=Math.cos(x),g=Math.sin(x),M=f/.4;r.emit(o.x+m*f,o.y+g*f,o.z+8+Math.random()*50,-m*M-g*M*.6,-g*M+m*M*.6,10,3,.4,this.void)}break}case"meteor":{if(c>=0)break;const d=o.age/o.delay;o.hostile||this.put(this.marks,o.x,o.y,o.z+2,0,o.r*(.4+.6*d),1,a.setRGB(1.3,.55,.12));const p=(1-d*d)*1e3,x=o.x+p*.42,m=o.y+p*.18;this.put(this.rocks,x,m,o.z+p,n*6,o.r*.26,o.r*.26,a.setRGB(.45,.25,.18));for(let g=0;g<3;g++)l(55)&&r.emit(x+_a(o.r*.3),m+_a(o.r*.3),o.z+p+10,60+_a(60),30+_a(60),160,11,.45,Math.random()<.4?this.hot:this.ember);break}case"spike":{if(c<0)break;this.broke.has(o)||(this.broke.add(o),r.burst(o.x,o.y,o.z+4,6,{color:this.stone,speed:130,up:260,size:4.5,life:.6,gravity:800,solid:!0,spread:o.r*.4}));const p=Math.min(1,c/.07)*(1+.25*Math.max(0,1-c/.16))*Math.min(1,h/.22);this.put(this.spikes,o.x,o.y,o.z-4,u*3,o.r/40,Math.max(.01,p)*(o.r/40)*1.15,o.hostile?a.setRGB(1.5,.5,.45):a.setRGB(1,1,1));break}}}for(const o of i)o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}}const sf=new z(0,0,1),eo=new z,af=1400,zl=16*Y.thirdPerson.coop.maxPlayers,Bl=32*Y.thirdPerson.coop.maxPlayers,Hl=3e3,rf=48*Y.thirdPerson.coop.maxPlayers,Ce=(s,t)=>new ut(s).multiplyScalar(t);function Ii(s,t,e,n){const i=new hi(s,t,e);return i.instanceMatrix.setUsage(Vi),i.frustumCulled=!1,i.count=0,n.add(i),i}function no(s,t){const e=s.attributes.position,n=new Float32Array(e.count*3);for(let i=0;i<e.count;i++){const a=t(e.getX(i),e.getY(i),e.getZ(i));n.fill(Number.isFinite(a)?Math.max(0,Math.min(1,a)):0,i*3,i*3+3)}return s.setAttribute("color",new Rn(n,3)),s}const g_={rune:{dome:Ce(mn.mine.color,1.8),spark:Ce(mn.mine.color,1.6),opacity:.6,sparks:22,chips:0},shroom:{dome:Ce("#ff8a3a",1.5),spark:Ce("#ff9a4a",1.6),opacity:.7,sparks:16,chips:8},fire:{dome:Ce("#ff6a1e",1.7),spark:Ce("#ffb04a",1.9),opacity:.75,sparks:26,chips:10},quake:{dome:Ce("#c79a62",.9),spark:Ce("#ffcf8a",1),opacity:.35,sparks:6,chips:24},pull:{dome:Ce("#c084fc",1.8),spark:Ce("#d0a0ff",1.6),opacity:.7,sparks:26,chips:0},blink:{dome:Ce("#3ad0ff",1.6),spark:Ce("#3ad0ff",1.2),opacity:.35,sparks:5,chips:0}},of={scythe:new ut(mn.scythe.color).multiplyScalar(1.9),sword:new ut(mn.sword.color).multiplyScalar(1.7),katana:new ut(mn.katana.color).multiplyScalar(2)},x_={scythe:0,sword:.16,katana:.34};class M_{constructor(t){b(this,"dummy",new ke);b(this,"sparks");b(this,"projectiles");b(this,"zones");b(this,"wispBodies");b(this,"wispHalos");b(this,"blades");b(this,"bladeTrails");b(this,"bolts");b(this,"boltHalos");b(this,"waves",[]);b(this,"slashes",[]);b(this,"up",new z);b(this,"turn",new os);b(this,"seen",new WeakSet);b(this,"bodies",new Map);b(this,"wispMote",Ce(mn.drone.color,1));b(this,"boltSpark",Ce("#bfe4ff",1.6));b(this,"dust",new ut("#9a8a6c"));b(this,"spark",Ce("#fff0b8",1.5));b(this,"shots");b(this,"runes");b(this,"flames");b(this,"telegraphs");b(this,"heatRing");b(this,"blasts",[]);b(this,"beams",[]);b(this,"flameList",[]);b(this,"flameColor",new ut);b(this,"flameHot",Ce("#ffe27a",2.4));b(this,"flameMid",Ce("#ff7a2e",1.6));b(this,"flameEnd",new ut("#3a0e04"));this.scene=t,this.heatRing=new Re(new li(.9,1,64).rotateX(-Math.PI/2),new te({color:Ce("#ff6a2a",1.6),transparent:!0,opacity:.35,depthWrite:!1,blending:cn,side:Te})),this.heatRing.visible=!1,t.add(this.heatRing),this.sparks=new p_(t),this.projectiles=new d_(t,this.sparks),this.zones=new m_(t,this.sparks);const e=(l,o)=>new te({color:l,transparent:!0,opacity:o,depthWrite:!1,blending:cn,side:Te}),n=Ce(mn.drone.color,2.2);this.wispBodies=Ii(new Fn(7,1),new te({color:n}),zl,t),this.wispHalos=Ii(new Fn(13,1),e(Ce(mn.drone.color,1),.2),zl,t),this.blades=Ii(Z2(),new te({vertexColors:!0}),Bl,t);const i=new li(.8,1.26,14,1,-1.15,1.15).rotateX(Math.PI/2);this.bladeTrails=Ii(no(i,(l,o,c)=>{const h=Math.atan2(c,l)/-1.15,u=(Math.hypot(l,c)-.8)/.46;return(1-h)**1.6*(.35+.65*u)}),Object.assign(e(Ce("#7fc8ff",.9),.75),{vertexColors:!0}),Bl,t);const a=new As(1,1,1).translate(0,0,.5);this.bolts=Ii(a,new te({color:Ce(mn.arc.color,2.4)}),Hl,t),this.boltHalos=Ii(a,e(Ce("#6ab8ff",1),.3),Hl,t),this.shots=Ii(new Fn(1,1),new te({color:new ut(3.2,.35,.3)}),600,t),this.runes=Ii(Q2(),new te({color:16777215,transparent:!0,opacity:.9,depthWrite:!1,side:Te,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),rf,t),this.runes.setColorAt(0,new ut),this.flames=Ii(new Fn(1,1),new te({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,blending:cn}),af,t),this.flames.setColorAt(0,new ut);const r=new Cs(1,1).rotateX(-Math.PI/2).translate(0,0,.5);this.telegraphs=Ii(r,new te({color:16726570,transparent:!0,opacity:.35,depthWrite:!1,side:Te,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),64,t)}clear(){this.sparks.clear(),this.bodies.clear(),this.flameList.length=0}draw(t,e,n){const i=this.dummy;this.projectiles.draw(t,e,n),this.zones.draw(t,e,n),this.drawHits(t,e),this.drawWaves(t),this.drawBolts(t),this.drawSlashes(t);let a=0;for(const p of t.shots){if(a>=600)break;i.position.set(p.x,p.z,p.y),i.rotation.set(0,0,0),i.scale.setScalar(p.r),i.updateMatrix(),this.shots.setMatrixAt(a++,i.matrix)}this.finish(this.shots,a);let r=0,l=0,o=0;const c=Y.weapons.mine,h=new ut;for(const p of t.units.flatMap(x=>x.weapons)){const x=p.owner.player;if(!(!p.owner.targetable&&!(p instanceof Na)))if(p instanceof yh){const m=x.areaMult;p.positions.forEach((g,M)=>{if(r>=Bl)return;const _=Math.atan2(g.y-x.y,g.x-x.x),y=Math.sin(n*4+M*2.1)*3,A=Math.hypot(g.x-x.x,g.y-x.y);i.position.set(g.x-Math.cos(_)*12*m,g.z+y,g.y-Math.sin(_)*12*m),i.rotation.set(.55+Math.sin(n*5+M)*.35,-_,Math.sin(n*4+M*2.1)*.12,"YXZ"),i.scale.setScalar(m*1.15),i.updateMatrix(),this.blades.setMatrixAt(r,i.matrix),i.position.set(x.x,g.z+y,x.y),i.rotation.set(0,-_,0),i.scale.set(A,1,A),i.updateMatrix(),this.bladeTrails.setMatrixAt(r++,i.matrix)})}else if(p instanceof bh)for(const m of p.positions){if(l>=zl)break;i.position.set(m.x,m.z,m.y),i.rotation.set(n*2,n*3,0),i.scale.setScalar((.85+Math.sin(n*8+l)*.15)*x.areaMult),i.updateMatrix(),this.wispBodies.setMatrixAt(l,i.matrix),i.scale.multiplyScalar(1+Math.sin(n*5+l)*.2),i.updateMatrix(),this.wispHalos.setMatrixAt(l++,i.matrix),Math.random()<e*9&&this.sparks.emit(m.x,m.y,m.z,(Math.random()-.5)*24,(Math.random()-.5)*24,-18,1.7,.6,this.wispMote)}else if(p instanceof Na)for(const m of p.runes){if(o>=rf)break;const g=m.t>=c.armTime,M=3+8*(m.t/c.lifetime),_=.5+.5*Math.sin(n*M*Math.PI);i.position.set(m.x,m.z+1.5,m.y),i.rotation.set(0,n*.8+o,0),i.scale.setScalar(c.triggerRadius*x.areaMult/18),i.updateMatrix(),this.runes.setMatrixAt(o,i.matrix),h.set(mn.mine.color).multiplyScalar(g?1+_*1.4:.5),this.runes.setColorAt(o++,h)}else p instanceof Sh&&p.active&&e>0&&this.emitFlames(p,e)}this.finish(this.blades,r),this.finish(this.bladeTrails,r),this.finish(this.wispBodies,l),this.finish(this.wispHalos,l),this.finish(this.runes,o),this.drawFlames(e);let u=0;for(const p of t.enemies){if(p.dead||p.phase!=="windup"||u>=64)continue;const x=be[p.kind].charge;if(!x)continue;const m=x.dashSpeed*(p.speed/be[p.kind].speed)*x.dashTime;i.position.set(p.x,p.z+1.5,p.y),i.rotation.set(0,Math.atan2(p.dirX,p.dirY),0),i.scale.set(p.r*1.8,1,m),i.updateMatrix(),this.telegraphs.setMatrixAt(u++,i.matrix)}this.telegraphs.material.opacity=.25+.2*(.5+.5*Math.sin(n*18)),this.finish(this.telegraphs,u);const f=t.player,d=f.stacks("heat_death")>0;this.heatRing.visible=d,d&&(this.heatRing.position.set(f.x,t.floorZ+2,f.y),this.heatRing.scale.setScalar(Y.items.effects.heatDeath.radius),this.heatRing.material.opacity=.25+Math.sin(n*5)*.08),this.drawBlasts(t),this.drawBeams(t),this.sparks.draw(e)}fresh(t){return this.seen.has(t)?!1:(this.seen.add(t),!0)}drawHits(t,e){const n=t.focusOf(t.local).player,i=new Map;let a=0,r=0;const l=o=>{const c=n.x-o.x,h=n.y-o.y,u=Math.hypot(c,h)||1;return{x:c/u,y:h/u}};if(!(e<=0)){for(const o of t.enemies)if(!o.dead&&(i.set(o.id,{x:o.x,y:o.y,z:o.z,r:o.r,color:be[o.kind].color}),o.flash>Y.feel.hitFlashTime-e*1.01&&a<14)){a++;const c=l(o);this.sparks.burst(o.x+c.x*o.r*.8,o.y+c.y*o.r*.8,o.z+o.r,3,{color:this.spark,speed:190,up:130,size:2.6,life:.22,gravity:400})}for(const[o,c]of this.bodies){if(i.has(o)||r>=16||(c.x-n.x)**2+(c.y-n.y)**2>1500**2)continue;r++;const h=new ut(c.color).multiplyScalar(.75);this.sparks.burst(c.x,c.y,c.z+c.r*.8,7,{color:h,speed:210,up:260,size:c.r*.2,life:.55,gravity:850,solid:!0,spread:c.r*.6}),this.sparks.burst(c.x,c.y,c.z+c.r*.8,3,{color:h.clone().multiplyScalar(1.5),speed:90,up:80,size:c.r*.3,life:.3,spread:c.r*.4})}this.bodies=i}}drawWaves(t){const e=Y.weapons.pulse;for(;this.waves.length<t.rings.length;){const n=new Re(no(new li(.55,1,64,1).rotateX(-Math.PI/2),(a,r,l)=>Math.hypot(a,l)>.8?1:0),new te({color:Ce("#ffb765",1.1),vertexColors:!0,transparent:!0,side:Te,depthWrite:!1,blending:cn})),i=new Re(no(new ve(1.03,.96,1,48,1,!0).translate(0,.5,0),(a,r)=>r>.5?0:1),new te({color:Ce("#d99a58",.9),vertexColors:!0,transparent:!0,side:Te,depthWrite:!1,blending:cn}));this.scene.add(n,i),this.waves.push({flat:n,wall:i})}this.waves.forEach(({flat:n,wall:i},a)=>{const r=t.rings[a];if(n.visible=i.visible=!!r,!r)return;const l=Math.min(1,r.age/e.expandTime),o=Math.max(1,r.maxR*(1-(1-l)**1.7)),c=r.age<e.expandTime?1:Math.max(0,1-(r.age-e.expandTime)/e.fadeTime);if(n.position.set(r.x,r.z+3,r.y),n.scale.set(o,1,o),n.material.opacity=c*.8,i.position.set(r.x,r.z,r.y),i.scale.set(o,12+40*Math.sin(Math.min(1,l*1.1)*Math.PI*.8),o),i.material.opacity=c*.7,this.fresh(r)){this.sparks.burst(r.x,r.y,r.z+3,26,{color:this.dust,speed:60,up:330,size:5,life:.65,gravity:950,solid:!0,spread:r.maxR*.9});for(let h=0;h<18;h++){const u=h/18*Math.PI*2,f=r.maxR/e.expandTime/1.3;this.sparks.emit(r.x+Math.cos(u)*20,r.y+Math.sin(u)*20,r.z+8,Math.cos(u)*f,Math.sin(u)*f,50,6,.4,this.dust,60,!0)}}})}drawBolts(t){const e=this.dummy;let n=0;const i=(r,l,o,c,h,u,f)=>{const d=Math.hypot(c-r,h-l,u-o);n>=Hl||d<.01||(e.position.set(r,l,o),eo.set((c-r)/d,(h-l)/d,(u-o)/d),e.quaternion.setFromUnitVectors(sf,eo),e.scale.set(f,f,d),e.updateMatrix(),this.bolts.setMatrixAt(n,e.matrix),e.scale.set(f*4.5,f*4.5,d),e.updateMatrix(),this.boltHalos.setMatrixAt(n++,e.matrix))},a=r=>(Math.random()-.5)*r;for(const r of t.bolts){const l=r.points,o=r.size*(1.25-r.age/.16*.9);if(this.fresh(r))for(let c=3;c+2<l.length;c+=3)this.sparks.burst(l[c],l[c+1],l[c+2],6,{color:this.boltSpark,speed:260,up:220,size:2.8,life:.3,gravity:500});for(let c=0;c+5<l.length;c+=3){const[h,u,f,d,p,x]=l.slice(c,c+6),m=7;let g=h,M=f,_=u;for(let y=1;y<=m;y++){const A=y/m,T=y===m?0:24,v=h+(d-h)*A+a(T),S=f+(x-f)*A+a(T),D=u+(p-u)*A+a(T);if(i(g,M,_,v,S,D,3*o),y<m&&Math.random()<.35){const[L,w,R]=[v+a(44),S+a(34),D+a(44)];i(v,S,D,L,w,R,1.6*o),i(L,w,R,L+a(30),w+a(26),R+a(30),.9*o)}g=v,M=S,_=D}}}this.finish(this.bolts,n),this.finish(this.boltHalos,n)}drawSlashes(t){for(;this.slashes.length<t.slashes.length;){const n=no(new li(.42,1,28,3,-1.9,1.9).rotateX(Math.PI/2),(a,r,l)=>{const o=Math.atan2(l,a)/-1.9;return Math.max(0,1-o)**1.5*((Math.hypot(a,l)-.42)/.58)**1.4}),i=new Re(n,new te({vertexColors:!0,transparent:!0,side:Te,depthWrite:!1,blending:cn}));this.scene.add(i),this.slashes.push(i)}this.slashes.forEach((n,i)=>{const a=t.slashes[i],r=a&&t.units.find(f=>f.id===a.unit);if(n.visible=!!r,!a||!r)return;const l=a.age/Wd,o=1-(1-Math.min(1,l/.6))**2,c=a.angle+a.dir*a.half*(o*2-1),h=x_[a.kind]*a.dir;n.position.set(r.player.x,r.pz+26+Math.abs(h)*40,r.player.y),n.quaternion.setFromAxisAngle(this.up.set(Math.cos(a.angle),0,Math.sin(a.angle)),h),n.quaternion.multiply(this.turn.setFromAxisAngle(this.up.set(0,1,0),-c)),n.scale.set(a.r*1.05,1,a.r*1.05*a.dir);const u=n.material;u.color.copy(of[a.kind]),u.opacity=Math.min(1,(1-l)*2),l<.6&&Math.random()<.8&&this.sparks.emit(r.player.x+Math.cos(c)*a.r*.9,r.player.y+Math.sin(c)*a.r*.9,r.pz+26,-Math.sin(c)*a.dir*160,Math.cos(c)*a.dir*160,30,3,.35,of[a.kind])})}finish(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}emitFlames(t,e){const n=t.owner.player,i=Math.min(10,Math.ceil(e*300))*Math.min(t.jets,4);for(let a=0;a<i&&this.flameList.length<af;a++){const r=t.aim+a%t.jets/t.jets*Math.PI*2,l=r+(Math.random()-.5)*2*t.half*.85,o=.28+Math.random()*.12,c=t.range/o*(.75+Math.random()*.3);this.flameList.push({x:n.x+Math.cos(r)*14,y:n.y+Math.sin(r)*14,z:t.owner.pz+30,vx:Math.cos(l)*c,vy:Math.sin(l)*c,vz:(Math.random()-.3)*60,age:0,life:o})}}drawFlames(t){const e=this.dummy;let n=0;for(const i of this.flameList){i.age+=t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.vz+=40*t;const a=i.age/i.life;a>=1||(this.flameList[n]=i,e.position.set(i.x,i.z,i.y),e.rotation.set(i.age*7,i.age*5,0),e.scale.setScalar((2.5+a*7)*(1-a*.4)),e.updateMatrix(),this.flames.setMatrixAt(n,e.matrix),a<.4?this.flameColor.copy(this.flameHot).lerp(this.flameMid,a/.4):this.flameColor.copy(this.flameMid).lerp(this.flameEnd,(a-.4)/.6),this.flames.setColorAt(n,this.flameColor),n++)}this.flameList.length=n,this.finish(this.flames,n)}drawBlasts(t){for(;this.blasts.length<t.blasts.length;){const e=new dv,n=new Re(new Ba(1,28,14,0,Math.PI*2,0,Math.PI/2),e),i=new Re(new li(.86,1,56).rotateX(-Math.PI/2).translate(0,.04,0),e);i.scale.set(1.25,1,1.25),n.add(i),this.scene.add(n),this.blasts.push(n)}this.blasts.forEach((e,n)=>{const i=t.blasts[n];if(e.visible=!!i,!i)return;const a=i.age/Gd,r=1-(1-Math.min(1,a*2.5))**3;e.position.set(i.x,i.z,i.y),e.scale.set(i.r*r,i.r*.55*r,i.r*r);const l=e.material.uniforms,o=g_[i.kind];if(l.uColor.value.copy(o.dome),l.uAge.value=a,l.uSize.value=i.r,l.uSeed.value=(i.x+i.y)%17,l.uFill.value=.42+o.opacity*.4,this.fresh(i)){const c=Math.min(2,i.r/110);this.sparks.burst(i.x,i.y,i.z+10,Math.round(o.sparks*c),{color:o.spark,speed:i.r*3.4,up:i.r*2.6,size:4.5,life:.5,gravity:500}),this.sparks.burst(i.x,i.y,i.z+6,Math.round(o.chips*c),{color:this.dust,speed:i.r*2,up:380,size:5,life:.7,gravity:950,solid:!0,spread:i.r*.4})}})}drawBeams(t){for(;this.beams.length<t.beams.length;){const e=new ve(1,1,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,.5),n=new Re(e,new te({color:Ce(mn.rail.color,1.9),transparent:!0,depthWrite:!1})),i=new Re(e,new te({color:Ce("#ffb53a",1),transparent:!0,opacity:.4,depthWrite:!1,blending:cn,side:Te}));i.scale.set(3.2,3.2,1),n.add(i),this.scene.add(n),this.beams.push(n)}this.beams.forEach((e,n)=>{const i=t.beams[n];if(e.visible=!!i,!i)return;const a=i.age/Vd,r=Math.hypot(i.x1-i.x0,i.y1-i.y0,i.z1-i.z0)||1;e.position.set(i.x0,i.z0,i.y0),eo.set((i.x1-i.x0)/r,(i.z1-i.z0)/r,(i.y1-i.y0)/r),e.quaternion.setFromUnitVectors(sf,eo);const l=i.width*.6*Math.min(1,i.age/.04+.3)*(1-a)**1.4+.2;if(e.scale.set(l,l,r),e.children[0].material.opacity=.45*(1-a),this.fresh(i))for(let o=0;o<r/22;o++){const c=Math.random();this.sparks.emit(i.x0+(i.x1-i.x0)*c,i.y0+(i.y1-i.y0)*c,i.z0+(i.z1-i.z0)*c,(Math.random()-.5)*110,(Math.random()-.5)*110,40+Math.random()*110,3,.55,this.spark)}e.material.opacity=Math.min(1,(1-a)*1.4)})}}const lf=Y.gold.maxOnField;function Vs(s,t,e,n){const i=new hi(s,t,e);return i.instanceMatrix.setUsage(Vi),i.frustumCulled=!1,i.count=0,n.add(i),i}class v_{constructor(t){b(this,"dummy",new ke);b(this,"chests");b(this,"beams");b(this,"coins");b(this,"crates");b(this,"crateBands");b(this,"powerups");b(this,"medkits");b(this,"color",new ut);const e=Es(),n=Y.thirdPerson.loot.chestCount;this.chests=Vs(j2(),e,n,t),this.chests.setColorAt(0,this.color.set(1,1,1));const i=new ve(9,16,520,10,1,!0).translate(0,260,0);this.beams=Vs(i,new te({color:new ut("#e0b850"),transparent:!0,opacity:.09,depthWrite:!1,blending:cn,side:Te}),n,t),this.coins=Vs(new ve(6,6,1.6,10).rotateX(Math.PI/2),new te({color:new ut("#ffcf4a").multiplyScalar(1.25)}),lf,t),this.crates=Vs(t_(),e,Y.crates.maxOnField+Y.thirdPerson.map.highGround.crates+4,t),this.crateBands=Vs(e_(),new te({vertexColors:!0}),Y.crates.maxOnField+Y.thirdPerson.map.highGround.crates+4,t),this.crateBands.setColorAt(0,this.color.set(1,1,1)),this.powerups=Vs(new Fn(11,0),new te({color:16777215}),Y.powerups.maxOnField+4,t),this.powerups.setColorAt(0,this.color.set(1,1,1)),this.medkits=Vs(n_(),e,Y.medkit.maxOnField+4,t)}draw(t,e){const n=this.dummy,i=t.loot;let a=0;for(const c of i.chests){if(c.opened)continue;const h=c===i.nearChest;n.position.set(c.x,c.z+(h?2+Math.sin(e*6)*2:0),c.y),n.rotation.set(0,c.x*.013%(Math.PI*2),0),n.scale.setScalar(1),n.updateMatrix(),this.chests.setMatrixAt(a,n.matrix),this.chests.setColorAt(a,h?this.color.setScalar(1.35+Math.sin(e*6)*.15):this.color.setScalar(1)),n.position.set(c.x,c.z,c.y),n.rotation.set(0,e*.4,0),n.updateMatrix(),this.beams.setMatrixAt(a,n.matrix),a++}this.finish(this.chests,a),this.finish(this.beams,a);let r=0;for(const c of i.coins){if(r>=lf)break;n.position.set(c.x,c.z+7,c.y),n.rotation.set(0,e*5+c.x,0),n.scale.setScalar(Math.min(1.8,1+(c.value-1)*.1)),n.updateMatrix(),this.coins.setMatrixAt(r++,n.matrix)}this.finish(this.coins,r),r=0;for(const c of i.crates)n.position.set(c.x,c.z+Math.abs(Math.sin(e*2.5))*3,c.y),n.rotation.set(0,e*.8,0),n.scale.setScalar(1),n.updateMatrix(),this.crates.setMatrixAt(r,n.matrix),this.crateBands.setMatrixAt(r,n.matrix),this.crateBands.setColorAt(r++,this.color.set(Y.rarity.colors[c.floor]).multiplyScalar(1.6));this.finish(this.crates,r),this.finish(this.crateBands,r),r=0;const l=Y.powerups.blinkTime;for(const c of i.powerups){const h=c.life<l&&Math.floor(c.life*8)%2===0;n.position.set(c.x,c.z+26+Math.sin(e*3+c.x)*5,c.y),n.rotation.set(e*1.3,e*2,0),n.scale.setScalar(h?.001:1+Math.sin(e*6)*.08),n.updateMatrix(),this.powerups.setMatrixAt(r,n.matrix),this.powerups.setColorAt(r++,this.color.set(ar[c.kind].color).multiplyScalar(2))}this.finish(this.powerups,r),r=0;const o=Y.medkit.blinkTime;for(const c of i.medkits){const h=c.life<o&&Math.floor(c.life*8)%2===0;n.position.set(c.x,c.z+4+Math.sin(e*3+c.y)*3,c.y),n.rotation.set(0,e*1.2,0),n.scale.setScalar(h?.001:1),n.updateMatrix(),this.medkits.setMatrixAt(r++,n.matrix)}this.finish(this.medkits,r)}finish(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}const Gl=Y.thirdPerson.shrines,cf=.9,hf=96;function io(s,t,e,n){const i=new hi(s,t,e);return i.instanceMatrix.setUsage(Vi),i.frustumCulled=!1,i.count=0,n.add(i),i}class __{constructor(t){b(this,"dummy",new ke);b(this,"color",new ut);b(this,"pillars");b(this,"crystals");b(this,"bubbles");b(this,"rims");b(this,"arcs",[]);b(this,"arcGeo");this.scene=t;const e=Gl.count;this.pillars=io(i_(),Es(),e,t),this.crystals=io(new cs(13,0).scale(1,1.6,1),new te({color:16777215}),e,t),this.crystals.setColorAt(0,this.color.set(1,1,1)),this.bubbles=io(new Ba(1,32,16,0,Math.PI*2,0,Math.PI/2),new te({color:16777215,transparent:!0,opacity:.08,depthWrite:!1,blending:cn,side:Te}),e,t),this.bubbles.setColorAt(0,this.color.set(1,1,1)),this.rims=io(new li(.97,1,64).rotateX(-Math.PI/2),new te({color:16777215,transparent:!0,opacity:.5,depthWrite:!1,blending:cn,side:Te}),e,t),this.rims.setColorAt(0,this.color.set(1,1,1)),this.arcGeo=new li(.9,.96,hf,1,Math.PI/2,-Math.PI*2).rotateX(-Math.PI/2)}ensureArcs(t){for(;this.arcs.length<t;){const e=new Re(this.arcGeo.clone(),new te({color:16777215,transparent:!0,opacity:.6,depthWrite:!1,blending:cn,side:Te}));e.visible=!1,this.scene.add(e),this.arcs.push(e)}}draw(t,e){const n=this.dummy,i=t.shrines.list;this.ensureArcs(i.length);let a=0;i.forEach((r,l)=>{const o=r.color;n.position.set(r.x,r.z,r.y),n.rotation.set(0,r.x*.007%6.283,0),n.scale.setScalar(1),n.updateMatrix(),this.pillars.setMatrixAt(l,n.matrix);const c=r.done?0:Math.sin(e*2+l)*4;n.position.set(r.x,r.z+106+c,r.y),n.rotation.set(0,e*(r.done?.2:1+r.charge*4),0),n.scale.setScalar(r.done?.8:1+r.charge*.25),n.updateMatrix(),this.crystals.setMatrixAt(l,n.matrix),r.done?this.color.set("#4a4a52"):this.color.set(o).multiplyScalar(1.2+r.charge*1.6+Math.sin(e*3+l)*.15),this.crystals.setColorAt(l,this.color);const h=r.done&&r.doneAge<cf?r.doneAge/cf:-1;if(!r.done||h>=0){const f=Gl.radius*(h>=0?1+h*.6:1);n.position.set(r.x,r.z,r.y),n.rotation.set(0,0,0),n.scale.set(f,f*.75,f),n.updateMatrix(),this.bubbles.setMatrixAt(a,n.matrix);const d=t.shrines.inside===r,p=h>=0?1.4*(1-h):(d?.3:.45)+r.charge*.2;this.bubbles.setColorAt(a,this.color.set(o).multiplyScalar(p)),n.position.y=r.z+1.5,n.scale.set(f,1,f),n.updateMatrix(),this.rims.setMatrixAt(a,n.matrix),this.rims.setColorAt(a,this.color.set(o).multiplyScalar(h>=0?1.5*(1-h):d?1.1:.8)),a++}const u=this.arcs[l];u.visible=!r.done&&r.charge>.002,u.visible&&(u.position.set(r.x,r.z+2,r.y),u.scale.setScalar(Gl.radius),u.material.color.set(o).multiplyScalar(.9),u.geometry.setDrawRange(0,Math.ceil(r.charge*hf)*6))});for(let r=i.length;r<this.arcs.length;r++)this.arcs[r].visible=!1;for(const r of[this.pillars,this.crystals])this.finish(r,i.length);this.finish(this.bubbles,a),this.finish(this.rims,a)}finish(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}const Qe=Y.thirdPerson.map.plateaus,It=Qe.cellSize,_e=Math.ceil(Qn/It),wo=0,ln=1,ys=2,wh=3,Ts=4,Zo=5;function wa(s,t,e){return s===0?[t,e]:s===1?[-e,t]:s===2?[-t,-e]:[e,-t]}class y_{constructor(){b(this,"kind",new Uint8Array(_e*_e));b(this,"lo",new Float32Array(_e*_e));b(this,"hi",new Float32Array(_e*_e));b(this,"stone",new Uint8Array(_e*_e));b(this,"perch",new Uint8Array(_e*_e))}place(t,e,n,i){for(const a of t){const[r,l]=wa(i,a.i+.5,a.j+.5),o=Math.floor(n+l)*_e+Math.floor(e+r);this.kind[o]=a.kind<ys?a.kind:ys+(a.kind-ys+i)%4,this.lo[o]=a.lo,this.hi[o]=a.hi,this.stone[o]=a.stone?1:0,this.perch[o]=a.perch?1:0}}index(t,e){const n=Math.floor(t/It),i=Math.floor(e/It);return n<0||i<0||n>=_e||i>=_e?-1:i*_e+n}cellHeight(t,e,n){const i=this.kind[t];if(i===wo)return 0;const a=this.lo[t];if(i===ln)return a;let r=i===ys||i===Ts?e/It-t%_e:n/It-Math.floor(t/_e);return r=r<0?0:r>1?1:r,(i===Ts||i===Zo)&&(r=1-r),a+(this.hi[t]-a)*r}at(t,e){const n=this.index(t,e);return n<0?0:this.cellHeight(n,t,e)}isPerch(t,e){const n=this.index(t,e);return n>=0&&this.perch[n]===1}ledge(t,e,n,i,a){let r=0;return this.around(t,e,n,(l,o,c)=>{l>r&&l<=i&&Math.abs(l-a(o,c))>1&&(r=l)}),r}above(t,e,n,i){let a=this.at(t,e)>i;return this.around(t,e,n,r=>{r>i&&(a=!0)}),a}around(t,e,n,i){const a=Math.max(0,Math.floor((t-n)/It)),r=Math.min(_e-1,Math.floor((t+n)/It)),l=Math.max(0,Math.floor((e-n)/It)),o=Math.min(_e-1,Math.floor((e+n)/It)),c=this.index(t,e);for(let h=l;h<=o;h++)for(let u=a;u<=r;u++){const f=h*_e+u;if(f===c||this.kind[f]===wo)continue;const d=Math.max(u*It,Math.min(t,(u+1)*It)),p=Math.max(h*It,Math.min(e,(h+1)*It));(d-t)**2+(p-e)**2>=n*n||i(this.cellHeight(f,d,p),d,p)}}extend(t,e,n,i){const a=this.index(t,e);return a<0||this.kind[a]===wo?0:this.cellHeight(a,n,i)}}const Bc=s=>Math.max(1,Math.ceil(s/(Qe.rampSlope*It)));function b_(s,t,e){const n=(p,x)=>p+Math.floor(s()*(x-p+1)),i=Qe.levelHeight,a=Qe.rampWidth,r=t?n(9,10):n(Qe.size.min,Qe.size.max),l=t?n(6,7):n(Qe.size.min,Qe.size.max),o=i*(t?Qe.levels.min:n(Qe.levels.min,Qe.levels.max)),c=new Map,h=(p,x,m,g,M=g,_=!1)=>{c.set(`${p},${x}`,{i:p,j:x,kind:m,lo:g,hi:M,perch:_})};for(let p=0;p<l;p++)for(let x=0;x<r;x++)h(x,p,ln,o);for(const[p,x,m,g]of[[0,0,1,1],[r-1,0,-1,1],[0,l-1,1,-1],[r-1,l-1,-1,-1]])s()<.25||(c.delete(`${p},${x}`),s()<.4&&c.delete(s()<.5?`${p+m},${x}`:`${p},${x+g}`));const u=Bc(o),f=Math.floor(r/2)-Math.floor(a/2);for(let p=0;p<a;p++)if(h(f+p,0,ln,o),o>i*2){for(let x=0;x<a;x++)h(f+x,-1-p,ln,o);for(let x=0;x<u;x++)h(f-u+x,-1-p,ys,o*x/u,o*(x+1)/u)}else for(let x=0;x<u;x++)h(f+p,-u+x,wh,o*x/u,o*(x+1)/u);if(t||s()<Qe.secondRampChance)for(let p=0;p<a;p++){h(f+p,l-1,ln,o);for(let x=0;x<u;x++)h(f+p,l+u-1-x,Zo,o*x/u,o*(x+1)/u)}if(t){const p=i*(Qe.levels.max-Qe.levels.min),x=o+p,m=Bc(p),g=Math.max(2,r-2-m);for(let M=1;M<l-1;M++)for(let _=1;_<=g;_++)h(_,M,ln,x);for(let M=0;M<Math.min(a,l-3);M++)for(let _=0;_<m;_++)h(g+m-_,1+M,Ts,o+p*_/m,o+p*(_+1)/m);h(1,l-2,ln,x+Qe.perchHeight,x+Qe.perchHeight,!0)}else s()<Qe.perchChance&&h(r-2,l-2,ln,o+Qe.perchHeight,o+Qe.perchHeight,!0);let d=null;if(e){const p=t?l-2:Math.floor(l/2)-(l>5?1:0);h(r-1,p,ln,o);const x=Y.thirdPerson.map.jumpPads.distance;d={x:r*It+x,y:(p+.5)*It,rise:o,distance:x}}return S_(c),{cells:[...c.values()],pad:d}}function S_(s){const t=(i,a,r)=>{if(i.kind===ln)return i.lo;const l=i.kind===ys?a:i.kind===Ts?-a:i.kind===wh?r:-r;return l>0?i.hi:l<0?i.lo:(i.lo+i.hi)/2},e=[...s.values()].filter(i=>i.kind!==ln&&i.lo===0),n=new Set(e);for(;e.length;){const i=e.pop();for(const[a,r]of[[1,0],[-1,0],[0,1],[0,-1]]){const l=s.get(`${i.i+a},${i.j+r}`);!l||n.has(l)||Math.abs(t(i,a,r)-t(l,-a,-r))>1||(n.add(l),e.push(l))}}for(const[i,a]of s)!a.perch&&!n.has(a)&&s.delete(i)}const ji=3,w_=17,E_=46,so=6;function T_(s){const t=s.cliffs,e=s.stage.colors,n=[],i=[],a=new ut(e.grass),r=new ut(e.grassLight),l=new ut(e.grassDark),o=e.cliff.map(x=>new ut(x)),c=e.stone.map(x=>new ut(x)),h=new ut,u=(x,m,g)=>{const M=Math.sin(x*12.9898+m*78.233+g*37.719)*43758.5453;return M-Math.floor(M)},f=(x,m,g,M)=>{for(const _ of[x,m,g,x,g,M])n.push(_[0],_[1],_[2]),i.push(h.r,h.g,h.b)},d=(x,m,g)=>{const M=s.patch(x/750,m/750),_=s.patch(x/160+91,m/160+37),y=Math.min(1,Math.max(0,.5+(M-.5)*1.8+(_-.5)*.6));y<.5?h.copy(l).lerp(a,y*2):h.copy(a).lerp(r,(y-.5)*2),h.offsetHSL(0,0,g*18e-5)};for(let x=0;x<_e;x++)for(let m=0;m<_e;m++){const g=x*_e+m,M=t.kind[g];if(M===wo)continue;const _=m*It,y=x*It,A=t.stone[g]===1,T=(v,S)=>t.cellHeight(g,v,S);if(A&&M!==ln){const v=M===ys||M===Ts,S=M===Ts||M===Zo;for(let D=0;D<so;D++){const L=D/so*It,w=(D+1)/so*It,R=(L+w)/2,I=v?T(_+R,y):T(_,y+R),P=(t.hi[g]-t.lo[g])/so;h.copy(c[D%2?0:2]),v?f([_+L,I,y+It],[_+w,I,y+It],[_+w,I,y],[_+L,I,y]):f([_,I,y+w],[_+It,I,y+w],[_+It,I,y+L],[_,I,y+L]),h.multiplyScalar(.8);const k=S?w:L;v&&S?f([_+k,I-P,y+It],[_+k,I-P,y],[_+k,I,y],[_+k,I,y+It]):v?f([_+k,I-P,y],[_+k,I-P,y+It],[_+k,I,y+It],[_+k,I,y]):S?f([_,I-P,y+k],[_+It,I-P,y+k],[_+It,I,y+k],[_,I,y+k]):f([_+It,I-P,y+k],[_,I-P,y+k],[_,I,y+k],[_+It,I,y+k])}}else{const v=It/ji;for(let S=0;S<ji;S++)for(let D=0;D<ji;D++){const L=_+D*v,w=y+S*v;A?h.copy(c[Math.floor(u(L,w,1)*c.length)]):(d(L+v/2,w+v/2,T(L,w)),M!==ln&&h.lerp(r,.45)),f([L,T(L,w+v),w+v],[L+v,T(L+v,w+v),w+v],[L+v,T(L+v,w),w],[L,T(L,w),w])}}for(const[v,S]of[[1,0],[-1,0],[0,1],[0,-1]]){const D=m+v,L=x+S,w=D<0||L<0||D>=_e||L>=_e?-1:L*_e+D,R=v>0?_+It:S>0?_:S<0?_+It:_,I=v>0?y+It:v<0?y:S>0?y+It:y,P=S,k=-v,F=(G,K,tt)=>[R+P*It*G+v*tt,K,I+k*It*G+S*tt],B=G=>T(R+P*It*G,I+k*It*G),X=G=>(w<0?0:t.cellHeight(w,R+P*It*G,I+k*It*G))-4;for(let G=0;G<ji;G++){const K=G/ji,tt=(G+1)/ji,bt=B(K),Ct=B(tt),Q=Math.min(bt,X(K)),ft=Math.min(Ct,X(tt));if(bt-Q<4.5&&Ct-ft<4.5)continue;const Et=Math.max(1,Math.ceil(Math.max(bt-Q,Ct-ft)/E_)),Ut=(lt,Gt,De)=>A||Gt===0||Gt===Et||lt===0||lt===ji?0:u(R+P*It*(lt/ji)+v,I+k*It*(lt/ji)+S,Math.round(De))*11-1;for(let lt=0;lt<Et;lt++){const Gt=Q+(bt-Q)*lt/Et,De=ft+(Ct-ft)*lt/Et,zt=Q+(bt-Q)*(lt+1)/Et,pe=ft+(Ct-ft)*(lt+1)/Et,me=u(R+G*7,I+lt*13,v+S*2),ee=A?c:o;h.copy(ee[A?Math.floor(me*ee.length):(lt+(me>.7?1:0))%ee.length]).offsetHSL(0,0,(me-.5)*.05),f(F(K,Gt,Ut(G,lt,Gt)),F(tt,De,Ut(G+1,lt,De)),F(tt,pe,Ut(G+1,lt+1,pe)),F(K,zt,Ut(G,lt+1,zt)))}if(!A){d(R,I,bt),h.multiplyScalar(.85);const lt=w_*(.7+u(R+G*31,I,5)*.9);f(F(K,Math.max(Q,bt-lt),3),F(tt,Math.max(ft,Ct-lt),3),F(tt,Ct,3),F(K,bt,3)),f(F(K,bt,3),F(tt,Ct,3),F(tt,Ct,0),F(K,bt,0))}}}}const p=new Be;return p.setAttribute("position",new Qt(n,3)),p.setAttribute("color",new Qt(i,3)),p.computeVertexNormals(),p}function A_(){const s=[],t=[],e=(i,a,r,l)=>{const c=(i.index?i.toNonIndexed():i).attributes.position;for(let h=0;h<c.count;h++)s.push(c.getX(h),c.getY(h),c.getZ(h)),t.push(a,r,l)};e(new ve(1.12,1.25,.12,12).translate(0,.06,0),.3,.31,.33),e(new ve(.95,.95,.04,12).translate(0,.13,0),.1,.75,1.25);for(const i of[-.45,.1]){const a=new Be;a.setAttribute("position",new Qt([.45,.17,i,-.45,.17,i,0,.17,i+.45],3)),e(a,1.6,1.6,1.3)}const n=new Be;return n.setAttribute("position",new Qt(s,3)),n.setAttribute("color",new Qt(t,3)),n}const wi=(s,t,e,n=7)=>new ve(s,t,e,n);function C_(){const s="#4f8a45",t="#66a355",e=(n,i,a,r,l)=>[V(wi(l,l,a,6),s,n*a/2,i,0,0,0,Math.PI/2),V(wi(l*.85,l,r,6),t,n*a,i+r/2-l,0),V(new Fn(l*.9,0),t,n*a,i+r-l,0)];return ui(Se([V(wi(.075,.09,.94,8),s,0,.47,0),V(new Fn(.078,1),t,0,.94,0),...[0,1,2,3].map(n=>V(At(.018,.9,.018),"#7fbb66",Math.cos(n*1.57+.4)*.08,.46,Math.sin(n*1.57+.4)*.08)),...e(1,.42,.2,.34,.05),...e(-1,.56,.17,.26,.045),V(new Fn(.035,0),"#ff6fa0",0,1,0)]),Kt.leaves)}function R_(){const s=[];for(let t=0;t<6;t++)s.push(V(wi(.034-t*.002,.042-t*.002,.16,6),t%2?"#8a6238":"#77532e",t*t*.004,.08+t*.15,0,0,0,-t*.03));for(let t=0;t<9;t++){const e=t/9*Math.PI*2,n=t%2?"#3f8a3a":"#57a546";for(const[i,a,r,l]of[[.13,.955,.24,.1],[.33,.89,.22,.55]]){const o=new xn(.07,r,4).scale(1,1,.22).rotateX(Math.PI/2).rotateZ(0);s.push(V(o.rotateX(l).translate(0,a,i).rotateY(e),n,.1,0,0))}}for(let t=0;t<3;t++)s.push(V(new Fn(.026,0),"#5b3d24",.1+Math.cos(t*2.1)*.05,.9,Math.sin(t*2.1)*.05));return ui(Se(s),Kt.bark)}function P_(){const s=[V(wi(.03,.062,.62,6),"#ffffff",0,.3,0,0,0,.05),V(wi(.012,.03,.44,5),"#ffffff",-.045,.78,.02,.1,0,.12)],t=(e,n,i,a,r)=>{const l=new z(Math.cos(n)*Math.cos(a),Math.sin(a),Math.sin(n)*Math.cos(a)),o=wi(r*.3,r,i,4).translate(0,i/2,0).applyQuaternion(new os().setFromUnitVectors(new z(0,1,0),l));s.push(V(o,"#ffffff",-.02,e,0));const c=l.clone().multiplyScalar(i*.7),h=new z(Math.cos(n+.9)*.5,.85,Math.sin(n+.9)*.5).normalize(),u=wi(r*.12,r*.45,i*.6,3).translate(0,i*.3,0).applyQuaternion(new os().setFromUnitVectors(new z(0,1,0),h));s.push(V(u,"#ffffff",c.x-.02,e+c.y,c.z))};return t(.42,.3,.34,.6,.024),t(.5,2.5,.38,.5,.026),t(.58,4.4,.32,.7,.022),t(.7,1.4,.26,.6,.017),t(.76,3.4,.24,.8,.016),t(.84,5.4,.2,.9,.013),ui(Se(s),Kt.bark)}function uf(){return ui(Se([V(new xn(.26,1,5),"#ffffff",0,.5,0,0,0,.04),V(new xn(.17,.62,5),"#e2e2e2",.19,.3,.06,.05,1,-.16),V(new xn(.15,.48,4),"#d0d0d0",-.16,.23,.1,.12,2,.2)]),Kt.rock)}function L_(){const s="#ffffff",t=V(At(1.15,.12,2.2),"#c4c4c4",0,.06,0),e=[Se([t.clone(),V(At(1,.72,1),s,0,.36,0),V(wi(.5,.5,1,10).rotateX(Math.PI/2).scale(1,.56,1),s,0,.72,0),V(At(.6,.06,1.06),"#6a6a6a",0,.62,0),V(At(.45,.05,1.06),"#6a6a6a",0,.5,0)]),Se([t.clone(),V(At(.28,1,.9),s,0,.5,0),V(At(1,.22,.9),s,0,.68,0)]),Se([t,V(At(1,.5,1),s,0,.25,0),V(At(.5,.4,1),s,-.24,.62,0,0,0,.16)])];return ui(e,Kt.rock)}function I_(){return ui(Se([V(At(1.1,.08,1.1),"#bdbdbd",0,.04,0),V(At(.9,.78,.9),"#ffffff",0,.42,0),V(At(1.08,.09,1.08),"#d6d6d6",0,.84,0),V(At(.94,.12,.94),"#a8a8a8",0,.94,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([t,e])=>V(wi(.055,.065,.76,7),"#e8e8e8",t*.47,.43,e*.47)),V(At(.4,.58,.04),"#4a4a4a",0,.36,.45),Nt(V(At(.3,.5,.04),"#3fe0c0",0,.33,.462),2.4),...[-.07,.07].map(t=>V(At(.025,.5,.04),"#222222",t,.33,.475))]),Kt.brick)}function D_(){return ui(Se([V(At(.9,.7,1),"#7a5238",0,.35,0),V(At(1,.22,1.02),"#5e3d29",.08,.86,.02,0,.16,0),V(At(.14,.06,.55),"#d8c58a",.08,1,0,0,.16,0),V(At(.5,.06,.12),"#d8c58a",.06,1,-.14,0,.16,0)]),Kt.bark)}function k_(){return Se([V(wi(1.6,2.4,84,5),"#23242c",0,42,0),V(At(20,2.4,2.4),"#23242c",8,84,0),V(At(1.2,8,1.2),"#23242c",16,79,0),Nt(V(At(11,14,11),"#7dffc4",16,69,0),4.2),V(new xn(8,5,4),"#23242c",16,77,0,0,Math.PI/4,0),V(At(9.5,1.6,9.5),"#23242c",16,63,0)])}const ff=Y.thirdPerson.map,Ws=Qn,ya=qo,ao=32,N_=120,Di=s=>new ut(s);function Ln(s,t,e){const n=new hi(s,t,Math.max(1,e));return n.count=0,n.frustumCulled=!1,n}const df=new z(-.6,.72,.42).normalize();function U_(){const s=[],t=[];for(let i=0;i<9;i++){const a=i/8,r=.24+a*.7,l=(1-a)**.75*.92+.1,o=a>.8?5:7;for(let c=0;c<o;c++){const h=(i*.37+c*.618)%1,u=(c+i%2*.5)/o*Math.PI*2+h*.35,f=l*(.68+h*.42),[d,p]=[Math.cos(u),Math.sin(u)],x=f*.33,m=.05+.05*(1-a)+h*.03,g=[d*.02,r+.045,p*.02],M=y=>[d*f*.5-p*x*y,r-m*.45,p*f*.5+d*x*y],_=[d*f,r-m*1.5,p*f];for(const y of[-1,1]){const A=y<0?[g,M(-1),_]:[g,_,M(1)];for(const v of A)s.push(...v);const T=new z(d*.6-p*.45*y,.72,p*.6+d*.45*y).normalize();for(let v=0;v<3;v++)t.push(T.x,T.y,T.z)}}}for(let i=0;i<4;i++){const[a,r]=[i/4*Math.PI*2,(i+1)/4*Math.PI*2];s.push(0,1.02,0,Math.cos(r)*.09,.88,Math.sin(r)*.09,Math.cos(a)*.09,.88,Math.sin(a)*.09);for(let l=0;l<3;l++)t.push(Math.cos(a)*.8,.6,Math.sin(a)*.8)}const n=new Be;return n.setAttribute("position",new Qt(s,3)),n.setAttribute("normal",new Qt(t,3)),n}function F_(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Ho(s)}class O_{constructor(t){b(this,"group",new Si);b(this,"dummy",new ke);b(this,"color",new ut);b(this,"C");b(this,"soil");b(this,"sun");b(this,"shadowAt",new z(1/0,0,0));this.map=t,this.C=t.stage.colors,this.soil={forest:Kt.grass,desert:Kt.sand,graveyard:Kt.dirt,throne:Kt.dirt}[t.stage.id]??Kt.grass,this.addLights(),this.addGround(),this.addCliffs(),this.addTrees(),this.addSpecials(),this.addRocksAndRuins(),this.addDecor(),this.addHorizon(),this.addShadows(),this.group.traverse(e=>{const n=e,i=n.material;!i||i.transparent||!i.isMeshLambertMaterial||(n.receiveShadow=!0,n.castShadow=!n.userData.flat)})}update(t,e,n=!1){this.sun.shadow.intensity=n?.25:1;const i=Math.hypot(t.x-this.shadowAt.x,t.z-this.shadowAt.z)>Y.thirdPerson.sunShadow.redrawAfter;return i&&(this.shadowAt.copy(t),this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(df,3e3),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld()),ko.uPlayer.value.copy(t),ko.uCam.value.copy(e),i}addLights(){const t=this.map.stage.look;this.group.add(new od(t.above,t.below,t.fill));const e=new cd(t.sun,t.sunPower);e.position.copy(df);const{reach:n,size:i}=Y.thirdPerson.sunShadow;e.castShadow=!0,e.shadow.mapSize.set(i,i),e.shadow.bias=-6e-4,e.shadow.normalBias=2;const a=e.shadow.camera;a.left=a.bottom=-n,a.right=a.top=n,a.near=200,a.far=6e3,this.sun=e,this.group.add(e,e.target)}addGround(){const t=this.map,e=Math.ceil(Ws/ao),n=Math.ceil(ya/ao),i=(e+1)*(n+1),a=new Float32Array(i*3),r=new Float32Array(i*3),l=Di(this.C.grass),o=Di(this.C.grassLight),c=Di(this.C.grassDark),h=Di(this.C.stoneFloor),u=Di(this.C.forestFloor),f=Di("#6f9a4e"),d=new ut(2.6,.55,.08),p=t.stage.map.arena,x=new ut;let m=0;for(let A=0;A<=n;A++)for(let T=0;T<=e;T++){const v=Math.min(Ws,T*ao),S=Math.min(ya,A*ao),D=t.hillHeight(v,S);a[m*3]=v,a[m*3+1]=D,a[m*3+2]=S;const L=t.patch(v/750,S/750),w=t.patch(v/160+91,S/160+37),R=Math.min(1,Math.max(0,.5+(L-.5)*1.8+(w-.5)*.6));R<.5?x.copy(c).lerp(l,R*2):x.copy(l).lerp(o,(R-.5)*2),x.offsetHSL(0,0,D/ff.hills.levelHeight*.011),Math.max(t.cliffs.at(v-34,S),t.cliffs.at(v+34,S),t.cliffs.at(v,S-34),t.cliffs.at(v,S+34))>40&&x.multiplyScalar(.72);for(const k of t.ruins){const F=Math.max(Math.abs(v-k.x)-k.hw,0),B=Math.max(Math.abs(S-k.y)-k.hd,0),X=Math.hypot(F,B);if(X<50){const G=(1-X/50)*(w>.35?.85:.45);x.lerp(h,G)}}const P=t.beyond(v,S);P>-40&&x.lerp(u,Math.min(1,(P+40)/120));for(const k of t.pools){const F=Math.hypot(v-k.x,S-k.y)-k.r;F<90&&x.lerp(f,Math.min(1,1-F/90)*.75)}if(p>0&&P<1400){const k=Math.abs(t.patch(v/420+11,S/420+5)-.5)+Math.abs(w-.5)*.05,F=.02+.035*Math.max(0,Math.min(1,(P+900)/900));k<F&&Math.hypot(v-Ws/2,S-ya/2)>260&&x.lerp(d,1-k/F)}r[m*3]=x.r,r[m*3+1]=x.g,r[m*3+2]=x.b,m++}const g=[];for(let A=0;A<n;A++)for(let T=0;T<e;T++){const v=A*(e+1)+T,S=v+1,D=v+e+1,L=D+1;g.push(v,D,S,S,D,L)}const M=new Be;M.setAttribute("position",new Rn(a,3)),M.setAttribute("color",new Rn(r,3)),M.setIndex(g),M.computeVertexNormals();const _=new Re(M,ki(new kn({vertexColors:!0}),{skin:this.soil,space:"world"}));_.userData.flat=!0,this.group.add(_);const y=new Re(new Cs(Ws*3,ya*3),ki(new kn({color:u}),{skin:Kt.dirt,space:"world"}));y.rotation.x=-Math.PI/2,y.position.set(Ws/2,-2,ya/2),y.userData.flat=!0,this.group.add(y)}addCliffs(){const t=ki(new kn({vertexColors:!0,flatShading:!0}),{skin:Kt.rock,top:this.soil,space:"world"});this.group.add(new Re(T_(this.map),t));const e=Ln(A_(),new te({vertexColors:!0}),this.map.pads.length),n=this.dummy;for(const i of this.map.pads)n.position.set(i.x,i.z,i.y),n.rotation.set(0,Math.atan2(i.dx,i.dy),0),n.scale.setScalar(ff.jumpPads.radius),n.updateMatrix(),e.setMatrixAt(e.count++,n.matrix);this.group.add(e)}fadingMaterial(t=!1,e=Kt.leaves,n=!1){const i=new kn({flatShading:!n,vertexColors:t,side:n?Te:Ss});return i.onBeforeCompile=a=>{vh(a,N_)},ki(i,{skin:e,space:"sized"})}addTrees(){const t=this.map,e=t.stage.map.flora,n=[...t.obstacles.filter(o=>o.kind==="tree").map(o=>({x:o.x,y:o.y,base:o.base,height:o.top-o.base,canopy:o.canopy,shade:o.shade,trunkR:o.r,palm:o.palm===!0,edge:!1})),...t.forest.map(o=>({x:o.x,y:o.y,base:o.base,height:o.height,canopy:o.canopy,shade:o.shade,trunkR:11,palm:!1,edge:!0}))],i=this.dummy;if(e!=="pine"){const o=e==="cactus"||t.stage.map.arena>0;[[e==="cactus"?C_():P_(),n.filter(h=>!h.palm&&!(h.edge&&o)),e!=="cactus"],[R_(),n.filter(h=>h.palm),!1],[uf(),o?n.filter(h=>h.edge):[],!0]].forEach(([h,u,f],d)=>{const p=Ln(h,this.fadingMaterial(!0,"model"),u.length),x=d===2?1.35:1;u.forEach((m,g)=>{const M=g*.618%1-.5;i.position.set(m.x,m.base-6,m.y),i.rotation.set(M*.08,g*2.4,0),i.scale.set(m.height*x,m.height*(d===2?.9+M*.5:1),m.height*x),i.updateMatrix(),p.setMatrixAt(p.count,i.matrix),f?this.color.set(d===2?this.C.pine[m.shade%this.C.pine.length]:this.C.trunk).offsetHSL(0,0,M*.05):this.color.setRGB(1,1,1).multiplyScalar(1+M*.25),p.setColorAt(p.count++,this.color)}),this.group.add(p)});return}const a=new ve(.25,1,1,6);a.translate(0,.5,0);const r=Ln(a,ki(new kn({color:Di(this.C.trunk),flatShading:!0}),{skin:Kt.bark,space:"sized",texel:2.5}),n.length),l=Ln(U_(),this.fadingMaterial(!1,Kt.leaves,!0),n.length);n.forEach((o,c)=>{i.position.set(o.x,o.base-6,o.y),i.rotation.set(0,0,0),i.scale.set(o.trunkR*.75,o.height*.97+6,o.trunkR*.75),i.updateMatrix(),r.setMatrixAt(r.count++,i.matrix);const h=c*.618%1-.5;i.position.y=o.base,i.rotation.set(h*.06,c*1.3,0),i.scale.set(o.canopy*1.05,o.height*1.08,o.canopy*1.05),i.updateMatrix(),l.setMatrixAt(l.count,i.matrix),this.color.set(this.C.pine[o.shade%this.C.pine.length]).offsetHSL(0,0,h*.05),l.setColorAt(l.count++,this.color)}),this.group.add(r,l)}addSpecials(){const t=this.map,e=this.dummy;if(t.pools.length>0){const a=Ln(new Qs(1,40).rotateX(-Math.PI/2),new kn({color:"#3fb6c4",emissive:"#0f5566",emissiveIntensity:.7}),t.pools.length*2),r=Ln(new li(.93,1.01,40).rotateX(-Math.PI/2),new te({color:"#c8f4ee",transparent:!0,opacity:.6}),t.pools.length);for(const l of t.pools)e.rotation.set(0,l.x,0),e.position.set(l.x,t.terrainHeight(l.x,l.y)+2.5,l.y),e.scale.set(l.r,1,l.r),e.updateMatrix(),a.setMatrixAt(a.count++,e.matrix),e.position.y+=.6,e.updateMatrix(),r.setMatrixAt(r.count++,e.matrix);this.group.add(a,r)}const n=(a,r,l,o)=>{if(r.length===0)return;const c=Ln(a,Es(!0,3),r.length);r.forEach((h,u)=>{const f=o&&h.hy>h.hx,d=h.kind==="grave"?(u*.618%1-.5)*.14:0;e.position.set(h.x,h.base-3,h.y),e.rotation.set(d,f?Math.PI/2:0,d*.7,"YXZ"),e.scale.set((f?h.hy:h.hx)*2,h.top-h.base+3,(f?h.hx:h.hy)*2),e.updateMatrix(),c.setMatrixAt(c.count,e.matrix),l?this.color.set(this.C.stone[h.shade%this.C.stone.length]).offsetHSL(0,0,d*.4):this.color.setRGB(1,1,1),c.setColorAt(c.count++,this.color)}),this.group.add(c)},i=t.obstacles.filter(a=>a.kind==="grave");if(L_().forEach((a,r)=>n(a,i.filter(l=>l.shade%3===r),!0,!0)),n(I_(),t.obstacles.filter(a=>a.kind==="crypt"),!0,!0),n(D_(),t.obstacles.filter(a=>a.kind==="coffin"),!1,!1),t.lamps.length>0){const a=Ln(k_(),Es(),t.lamps.length);t.lamps.forEach((r,l)=>{e.position.set(r.x,r.z-2,r.y),e.rotation.set(.05,l*2.1,0),e.scale.setScalar(1.15),e.updateMatrix(),a.setMatrixAt(a.count++,e.matrix)}),this.group.add(a)}}addRocksAndRuins(){const t=this.map,e=this.dummy,n=(m,g)=>this.color.set(this.C.stone[m%this.C.stone.length]).offsetHSL(0,0,(g-.5)*.08),i=t.obstacles.filter(m=>m.kind==="boulder"),a=new Go(1,0),r=Ln(a,ki(new kn({flatShading:!0}),{skin:Kt.rock,space:"sized"}),i.length+t.pebbles.length),l=(m,g,M,_,y,A,T)=>{e.position.set(m,g+y*.38,M),e.rotation.set(T*3,T*11,T*5),e.scale.set(_*1.08,y*.62,_),e.updateMatrix(),r.setMatrixAt(r.count,e.matrix),r.setColorAt(r.count++,n(A,T))};i.forEach((m,g)=>l(m.x,m.base,m.y,m.r,m.top-m.base,m.shade,g*.618%1)),t.pebbles.forEach((m,g)=>l(m.x,m.z-m.size*.3,m.y,m.size,m.size*1.3,m.shade,g*.377%1));const o=t.obstacles.filter(m=>m.r===0&&m.kind!=="grave"&&m.kind!=="crypt"&&m.kind!=="coffin"),c=t.obstacles.filter(m=>m.kind==="pillar"),h=new As(1,1,1);h.translate(0,.5,0);const u=ki(new kn({flatShading:!0}),{skin:Kt.brick,space:"sized",texel:3}),f=Ln(h,u,o.length);o.forEach((m,g)=>{if(m.kind==="column")return;const M=m.kind==="lintel"&&!m.raised,_=m.kind==="lintel"&&!M?0:8;e.position.set(m.x,m.base-_,m.y),e.rotation.set(0,M?.04:0,M?.05:0),e.scale.set(m.hx*2,m.top-m.base+_,m.hy*2),e.updateMatrix(),f.setMatrixAt(f.count,e.matrix),f.setColorAt(f.count++,n(m.shade,g*.618%1))});const d=new ve(1,1,1,9);d.translate(0,.5,0);const p=o.filter(m=>m.kind==="column"),x=Ln(d,u,c.length*2+p.length);c.forEach((m,g)=>{e.rotation.set(0,0,0),e.position.set(m.x,m.base-6,m.y),e.scale.set(m.r,m.top-m.base+6,m.r),e.updateMatrix(),x.setMatrixAt(x.count,e.matrix),x.setColorAt(x.count++,n(m.shade,g*.618%1)),e.scale.set(m.r*1.35,16,m.r*1.35),e.updateMatrix(),x.setMatrixAt(x.count,e.matrix),x.setColorAt(x.count++,n(m.shade+1,.4))}),p.forEach(m=>{const g=m.hx>m.hy,M=Math.max(m.hx,m.hy)*2,_=Math.min(m.hx,m.hy);e.position.set(m.x-(g?M/2:0),m.base+_*.9,m.y-(g?0:M/2)),e.rotation.set(g?0:Math.PI/2,0,g?-Math.PI/2:0),e.scale.set(_,M,_),e.updateMatrix(),x.setMatrixAt(x.count,e.matrix),x.setColorAt(x.count++,n(m.shade,.5))}),this.group.add(r,f,x)}addDecor(){const t=this.map,e=this.dummy,n=new cs(1,0),i=Ln(n,new kn({flatShading:!0}),t.flowers.length);t.flowers.forEach((h,u)=>{e.position.set(h.x,h.z+6+u%3,h.y),e.rotation.set(0,u,0),e.scale.set(h.size,h.size*.7,h.size),e.updateMatrix(),i.setMatrixAt(i.count,e.matrix),i.setColorAt(i.count++,this.color.set(this.C.flowers[h.shade%this.C.flowers.length]))});const a=[];for(let h=0;h<7;h++){const u=h/7*Math.PI*2,f=.3+h%3*.16,d=Math.cos(u)*.4,p=Math.sin(u)*.4,x=-Math.sin(u)*.1,m=Math.cos(u)*.1,g=.8+h*3%4*.24;a.push(d-x,0,p-m,d+x,0,p+m,d+Math.cos(u)*f,g,p+Math.sin(u)*f)}const r=new Be;r.setAttribute("position",new Qt(a,3)),r.setAttribute("normal",new Qt(a.map((h,u)=>u%3===1?1:0),3));const l=new kn({side:Te});l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)};const o=Ln(r,l,t.tufts.length),c=[Di(this.C.grassDark),Di(this.C.grass),Di(this.C.grassLight)];t.tufts.forEach((h,u)=>{e.position.set(h.x,h.z-1,h.y),e.rotation.set(0,u*1.7,0),e.scale.set(h.size,h.size*(.95+u*.618%1*.85),h.size),e.updateMatrix(),o.setMatrixAt(o.count,e.matrix),o.setColorAt(o.count++,this.color.copy(c[h.shade%3]).offsetHSL(.015,.1,.03))}),i.userData.flat=o.userData.flat=!0,this.group.add(i,o)}addHorizon(){const t=new ci(1,.13,4,16,Math.PI*.8).rotateZ(.12),e=new ci(1,.15,4,9,Math.PI*.42).rotateZ(.3),n=Mr(2,2,2,3.4,.14),i=uf(),a=[[t,!0],[n,!1],[i,!1],[e,!0],[n,!1]],r=40,l=()=>{const c=new kn({flatShading:!0});return c.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vHigh = (instanceMatrix * vec4(position, 1.0)).y;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <fog_fragment>",$t.fog_fragment.replace(/min\( fogFactor, [\d.]+ \)/,"mix( 0.95, 0.62, smoothstep( 250.0, 1000.0, vHigh ) )"))},ki(c,{skin:Kt.rock,space:"sized",texel:14})},o=this.dummy;a.forEach(([c,h],u)=>{const f=Ln(c,l(),r/a.length);for(let d=u;d<r;d+=a.length){const p=d/r*Math.PI*2+d%3*.05,x=d*.618%1,g=Ws/2/Math.max(Math.abs(Math.cos(p)),Math.abs(Math.sin(p)))+700+x*900,M=900+x*800;o.position.set(Ws/2+Math.cos(p)*g,h?-M*.1:-60,ya/2+Math.sin(p)*g),o.rotation.set(0,h?-p+Math.PI/2+(x-.5):d*2.1,0),h?o.scale.set(M*1.1,M*1.25,M*1.6):c===n?o.scale.set(M*.75,M*(.7+x*.6),M*.6):o.scale.set(M*.9,M*2,M*.9),o.updateMatrix(),f.setMatrixAt(f.count,o.matrix),f.setColorAt(f.count++,this.color.set(h?this.C.stone[d%4]:this.C.cliff[d%3]))}f.userData.flat=!0,this.group.add(f)})}addShadows(){const t=this.map,e=this.dummy,n=new Qs(1,20);n.rotateX(-Math.PI/2);const i=new te({color:t.stage.look.shade,alphaMap:F_(),transparent:!0,opacity:.16,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),a=Ln(n,i,t.obstacles.length),r=.25,l=.15,o=(c,h,u,f,d)=>{const p=c+r*d,x=h+l*d;e.position.set(p,t.terrainHeight(p,x)+1.5,x),e.rotation.set(0,0,0),e.scale.set(u,1,f),e.updateMatrix(),a.setMatrixAt(a.count++,e.matrix)};for(const c of t.obstacles)c.raised||(c.kind==="tree"?o(c.x,c.y,c.r*3,c.r*3,0):c.r>0?o(c.x,c.y,c.r*1.5,c.r*1.5,(c.top-c.base)*.3):o(c.x,c.y,c.hx+18,c.hy+18,(c.top-c.base)*.3));this.group.add(a)}}const Mi=Math.PI/2,Zn="#e6dac0",dn="#160404",Nn=(s,t,e=5)=>new xn(s,t,e),rt=(s,t,e,n,i,a,r,l=0,o=0,c=0,h=2.3)=>V(Mr(t,e,n,h),s,i,a,r,l,o,c),ts=(s,t,e,n,i,a,r,l=0,o=0,c=0)=>V(Mr(t,e,n,2.8,.09),s,i,a,r,l,o,c),at=(s,...t)=>V(js(t),s,0,0,0),rn=(s,...t)=>V(bs(t),s,0,0,0),ro=(s,t,e,...n)=>V(js(n.map(([i,a,r])=>[0,i,a,r]),6).scale(t,1,1),s,e,0,0),Ee=s=>[...s(-1),...s(1)];function Je(s,t,e,n,i,a,r=Zn){const l=[];for(let o=0;o<s;o++){const c=s===1?0:o/(s-1)-.5,h=i*(Math.abs(c)>.3?1.25:.85),u=(1-Math.sqrt(1-(1.7*c)**2))*t*.34;l.push(V(Nn(t/s/1.8,h),r,c*t,e+(a?-h/2:h/2),n-u,a?Math.PI:0))}return l}const ai=(s,t,e,n,i,a,r,l=Zn)=>Array.from({length:s},(o,c)=>{const h=(c-(s-1)/2)*i;return at(l,[t+h,e,n,r],[t+h*1.2,e+a*.1,n+a*.55,r*.75],[t+h*1.15,Math.max(.3,e-a*.25),n+a,.1])}),Gn=(s,t,e,n,i,a,r=2.6)=>Ee(l=>[Nt(V(Mr(n,i,Math.min(n,i)*.8,2),a,l*s,t,e,0,l*.25,l*.42),r)]),Vl=(s,t,e,n,i,a,r)=>He([at(a,[s*e*.12,n*.62,t*.8,i*.6],[s*e*.6,n*1.18,t*1.05,i*.55],[s*e*.82,n*.7,t*1.15,i*.4],[s*e*1.02,0,t*1.3,.1])],n*.6,t,.4,r),z_={runner:10,tank:20,swarm:7,charger:13,bomber:12,splitter:17,splitling:8,phantom:11,hive:22,mite:6,boss:40,mummy:10,skeleton:10,reaper:11,pharaoh:40,lich:40,hollowking:46},Hc=s=>be[s].model??s;function B_(s,t){var o;const e=Hc(s),n=Se([...(pf[e]??pf.runner)(),...((o=Wl[s])==null?void 0:o.call(Wl))??[]]),i=H_[e];i!==void 0&&ui(n,i,Kt.hide);const a=t/(z_[e]??10),r=be[s].tint;if(r){const c=n.attributes.color;for(let h=0;h<c.count;h++)Math.max(c.getX(h),c.getY(h),c.getZ(h))<=1&&c.setXYZ(h,Math.min(1,c.getX(h)*r[0]),Math.min(1,c.getY(h)*r[1]),Math.min(1,c.getZ(h)*r[2]))}n.scale(a,a,a);const l=n.attributes.limb;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*a,l.getY(c)*a);return n}const H_={tank:Kt.rock,swarm:Kt.scales,charger:Kt.fur,mite:Kt.fur,hive:Kt.fur,phantom:Kt.cloth,boss:Kt.bark,mummy:Kt.cloth,skeleton:Kt.bone,reaper:Kt.cloth,lich:Kt.cloth,hollowking:Kt.metal},Zs=(s,t,e,n,i,a=8)=>[V(new ve(e,e*.95,n*.45,a,1),i,0,s,t),...Array.from({length:a},(r,l)=>{const o=l/a*Math.PI*2;return V(Nn(e*.26,n),i,Math.cos(o)*e*.92,s+n*.6,t+Math.sin(o)*e*.92)})],Wl={goretusk:()=>[...Ee(s=>[at("#fff6de",[s*6,17,21,2],[s*13,17,24,2],[s*16,24,28,1.4],[s*14,32,29,.2]),V(Nn(3,16),"#7a1a14",s*10,33,-2,-.4,0,-s*.6)]),...[[31,6],[31,-3],[28,-11]].map(([s,t])=>Nt(V(Nn(1.6,14),"#ff3a14",0,s+5,t,-.55),1.6))],broodqueen:()=>[...Zs(33,14,6,9,"#e8c04a",7)],scarabking:()=>[...Zs(12,8,3.2,5,"#ffd24a",7),Nt(rt("#3affd0",5.2,2.6,6.2,0,12.4,-2),2)],colossus:()=>[...Zs(59,6,8,9,"#d8b04a",7),...Ee(s=>[rt("#d8b04a",24,12,22,s*19,51,-1,0,0,-s*.3),at("#d8b04a",[s*19,54,-1,3.4],[s*25,62,-2,2.4],[s*25,71,-4,.2])])],dreadwraith:()=>[...Zs(57,1,7.5,9,"#b48cff",7)],bonetyrant:()=>[...Zs(39,1,5.4,7,"#d8a83a",7),...Ee(s=>[rt("#4a4552",11,7.6,9.6,s*8.6,26.4,0,0,0,-s*.3),at("#2a2630",[s*9,29,0,1.8],[s*13,33,0,1.2],[s*14,39,-1,.1])])]},pf={runner:()=>[at("#5a1414",[0,9,-4,4.4],[0,15,-5,6.2],[0,21,-1,6.6],[0,25,3,5]),rt("#8a3a28",8,11,5,0,15,1,-.2),...[[23,-7],[17,-11],[11,-9.5]].map(([s,t])=>V(Nn(1.5,7),"#1c0808",0,s,t,-1.9)),rt("#8a1d18",16,11,14,0,28.6,4),rt("#7a1814",12,6,9,0,25,7),rt(dn,11.4,9,9,0,21,6),rt("#5a1212",11.6,4.6,11,0,17,5.8,.25),...Je(5,10.5,23.4,11,4.2,!0),...Je(4,9.4,17.4,11,3.6,!1),...Gn(3.7,28.4,9.9,5,2.8,"#ff7a10",3),...Ee(s=>[at("#3a0c0c",[s*.8,28.2,11.4,1.1],[s*4,30.6,10.6,1.6],[s*7.6,33.4,6.4,.8]),at(Zn,[s*5,32,3,2.5],[s*10,35,2,2.2],[s*12.6,41,1,1.4],[s*10.6,47,0,.2]),at("#6a1815",[s*7,28,2,2.2],[s*11,29.4,0,1.6],[s*15.4,32,-3,.2]),...He([at("#6a1815",[s*5.6,22,0,3],[s*11,17,-.4,2.7],[s*11,12.6,5,2],[s*11,13.6,11,1.8],[s*11,14,13.4,2.4]),...ai(3,s*11,14,14,1.8,6.4,.9)],20,1,.55,s>0?0:Math.PI),...He([at("#4a1010",[s*3.4,11,-3,3.8],[s*5.4,7.6,1.6,3],[s*5,4,-3,1.8],[s*5,1.6,-.6,1.9]),rt("#2a0808",5.4,3,8,s*5,1.4,1.6),...ai(3,s*5,1.6,4.6,1.6,3,.7)],10,-2,.75,s>0?Math.PI:0)]),at("#4a1010",[0,10,-6,2.4],[0,6,-12,1.7],[0,7,-18,1.1],[0,12,-21,.2])],tank:()=>[ts("#3f3b39",38,28,27,0,35,0,.12),ts("#2e2b2a",26,18,20,0,20,0),Nt(at("#ff4a0c",[-9,42,11.4,.6],[-4.4,38,13.4,1.1],[-7,32,13.4,.9],[-2,26,12.4,.3]),2.4),Nt(at("#ff4a0c",[8,42,11.8,.4],[4.6,36,13.6,1.1],[9.4,31,12.8,.8],[6,26,12.2,.3]),2.4),Nt(at("#ff4a0c",[-4.4,38,13.4,.8],[.4,40,13.2,1],[4.6,36,13.6,.8]),2.4),...Ee(s=>[ts("#4a4543",21,18,19,s*19,45,-1),at("#26221f",[s*20,50,-2,3.8],[s*24,57,-3,2.4],[s*24,63,-5,.2]),at("#26221f",[s*13,50,-6,3],[s*14,57,-9,1.8],[s*13,62,-12,.2]),...He([ts("#3a3634",13,23,14,s*24,33,3,-.15,0,s*.12),Nt(at("#ff4a0c",[s*22,39,9.4,.4],[s*25.4,34,10.2,1],[s*23,28,9.8,.4]),2.2),ts("#4d4845",20,18,19,s*26,17,6),...ai(3,s*26,15,13,4,7.4,2,"#1f1b19")],44,0,.45,s>0?0:Math.PI),...He([ts("#35312f",14,18,15,s*8.5,9,0),ts("#262220",15,7,18,s*8.5,3,2)],15,0,.5,s>0?Math.PI:0)]),ts("#383432",19,14,17,0,52.6,7),at("#1f1c1b",[-9.6,57.6,9,1.6],[-4,56.4,15,2.2],[0,54.8,16,1.8],[4,56.4,15,2.2],[9.6,57.6,9,1.6]),Nt(rt("#ff5a10",13,6,6,0,46.8,11.6),2),ts("#2a2725",16,6,14,0,42.6,9,.2),...Je(5,11.6,49.4,15.4,4.6,!0,"#1a1716"),...Je(4,10.6,43.8,15.6,3.6,!1,"#1a1716"),...Gn(4.6,53,14.8,5.2,2.8,"#ffb020",3.2)],swarm:()=>[rt("#17131f",15,10,19.5,0,7.4,-2),Nt(at("#c81e3c",[0,9.6,6,.3],[0,12,1,.7],[0,12,-5,.7],[0,9,-10.6,.3]),1.8),...[-7,-2,3].flatMap(s=>Ee(t=>[V(Nn(1.1,6),"#3a2c4a",t*4,12.4,s,-.5,0,-t*.5)])),rt("#0e0b12",9.4,7,8.6,0,6,8),...Ee(s=>[at("#7a1a24",[s*2.6,4.6,11,1.4],[s*5,4.4,15,1.2],[s*3.4,4.4,19.6,.8],[s*.6,4.4,21.4,.1]),Nt(rt("#ff2a2a",2.7,2.7,2.4,s*2.2,8,11),3),Nt(rt("#ff2a2a",1.8,1.8,1.6,s*4,7.2,10.2),3),...[-6,0,6].flatMap((t,e)=>Vl(s,t,11,8,1.4,"#0e0b12",e*Math.PI+(s>0?0:Math.PI)))])],charger:()=>[at("#3b2920",[0,16,-15,6.4],[0,17.6,-7,9],[0,20,5,11],[0,19,14,8.4],[0,17.4,21,6]),...[[30,9,11],[31,4,13],[29,-2,12],[26,-8,10],[22,-14,8]].map(([s,t,e])=>V(Nn(2.4,e,5),"#120c09",0,s+2,t,-.55)),...[2,-6].flatMap(s=>Ee(t=>[V(Nn(1.9,8,5),"#120c09",t*6.5,27,s,-.5,0,-t*.4)])),at("#5a3a30",[0,18,20,5],[0,17,25,4.2],[0,16.8,28,3.6]),rt(dn,9,5.4,9,0,13,22),rt("#2a1b15",9.4,3.6,11,0,10.4,21.6,.2),...Je(4,7,14.6,27,3,!0),Nt(rt("#ff3a1a",1.7,2,1,-1.6,17.4,31),1.5),Nt(rt("#ff3a1a",1.7,2,1,1.6,17.4,31),1.5),...Gn(4.4,21.2,22.4,4.2,2.4,"#ff2a10",3.2),...Ee(s=>[at("#120c09",[s*1,21.8,24,1],[s*4.4,23.4,21.8,1.5],[s*7.4,25,17,.6]),at(Zn,[s*4,13.6,24,2],[s*8,13,28.4,1.9],[s*9.6,18,32,1.3],[s*7.6,25,32,.2]),at("#2a1b15",[s*5,25,14,2.4],[s*8.4,28,12,1.8],[s*11,31,9,.2]),...[9,-11].flatMap((t,e)=>He([at("#2a1b15",[s*5.6,14,t,4.6],[s*6.8,8.6,t+.6,3],[s*6.5,4,t-.8,2.1],[s*6.5,2.4,t,2.4]),rt("#0c0806",5.6,3.6,6.6,s*6.5,1.6,t+1)],12,t,.7,(s>0?0:Math.PI)+e*Mi))]),at("#120c09",[0,19,-19,1.2],[0,22,-24,.8],[0,18,-28,.9],[0,15,-28,.1])],bomber:()=>[rn("#b9a98a",[1.4,7.4,7],[5,9.6,9],[11,8.4,8],[18,7,6.8],[21,7.4,7]),rt("#1a0a08",12,11,7,0,8.6,5.6),Nt(rt("#ff4a0c",7,4,3,0,7,8.2),1.7),...Je(4,9.5,13.4,9.4,3.8,!0),...Je(4,9,4.2,9.4,3.4,!1),rt("#1a0a08",6.4,5,4,-3.7,16,5.6,0,0,-.4),rt("#1a0a08",6.4,5,4,3.7,16,5.6,0,0,.4),...Gn(3.7,15.8,7.7,3.6,2.2,"#ffd21a",3),V(bs([[17,9,9],[16.4,15,15],[19,16.4,16.4],[24,14.6,14.6],[29,9.6,9.6],[31.4,3,3]]),"#6e1218",0,0,-1),...[[0,31,1,7,0,0],[-9,27.4,5,6,.4,.6],[9,27.4,4,6,.3,-.6],[4,28.4,-9,6,-.7,-.2],[-7,28,-7,5,-.5,.5],[14,23,-4,4.4,-.2,-1.1],[-14.6,22,0,4.4,0,1.1]].map(([s,t,e,n,i,a])=>Nt(rt("#ff6a14",n,n*.5,n,s,t,e,i,0,a),1.9)),...Ee(s=>[...He([at("#8d7d60",[s*7,12,1,2.3],[s*11,11,3,2],[s*10.6,9.4,9,1.7]),...ai(2,s*10.6,9.4,9.6,1.6,4.6,.9,"#2a1d12")],12,1,.6,s>0?0:Math.PI),...He([rt("#7a6a50",6.6,5.4,10,s*4.8,2.6,1.8)],6,0,.7,s>0?Math.PI:0)])],splitter:()=>[rn("#2f6b1f",[.4,19,18],[3,20,19],[9,17.6,16.6],[17,16.4,15.4],[24,12.6,11.6],[29,6,6],[30.4,1,1]),rt("#0a1606",23,13,10,0,10.6,13),Nt(rt("#8aff1a",15,4,3,0,8,17),1.2),...Je(6,19,16.4,18,6,!0),...Je(5,17,5,18.4,5.4,!1),...Gn(6,21.8,12.4,6.6,3.8,"#d8ff1a",2.8),Nt(rt("#d8ff1a",3.6,3.6,2.4,0,25.6,10.6),2.8),rt(Zn,9,9,8.4,9,26,-4),rt(dn,2.4,2.8,1.6,7.2,26.4,0),rt(dn,2.4,2.8,1.6,10.8,26.4,-.2),at(Zn,[-6,18,-6,1.2],[-10,25,-5,.9],[-13,30,-4,1.1]),rt(Zn,3.8,3,3,-14,31,-4,0,0,.6),...[[-15,9,7],[15.6,8,3],[-9,8,-14],[8,9,-13]].map(([s,t,e])=>rt("#3f8a29",9,10,9,s,t,e))],splitling:()=>[rn("#4c9a2c",[.2,8.4,8],[2,8.8,8.4],[7,7.6,7.2],[11,5,5],[13.4,1,1]),rt("#0a1606",10.6,6,5,0,5,5.8),...Je(4,8.6,7.8,8,3.2,!0),...Gn(3,10.2,5.4,3.4,2,"#d8ff1a",2.8)],phantom:()=>[rn("#191c2b",[9,11,10],[16,9.4,8.6],[26,7,6.2],[34,8.6,6.4],[39,8,6.4],[43,4,4]),...[0,1,2,3,4,5,6].map(s=>{const[t,e]=[Math.cos(s*.9),Math.sin(s*.9)];return at(s%2?"#11131e":"#23273a",[t*7,15,e*6.6,3.6],[t*9.4,8,e*9,2.6],[t*9,1+s%3*1.4,e*9-2,.2])}),rn("#11131e",[37,10,7.4,-.6],[42,8.6,7.6,-1],[48,8.2,8,-1.2],[54,6.4,7,-3],[58,3,4,-6.4],[60,.4,.5,-10.5]),rt("#0a0b12",12.4,14,6,0,46,4.4),rt("#cfc8b2",9.4,9.4,7,0,47,5.8),rt("#b0a88f",6.2,5,5,0,41,6.2),...Je(5,5.4,43.4,8.8,2.6,!0,"#efe8d2"),rt(dn,3.5,3.8,2,-2.2,46.8,8.5),rt(dn,3.5,3.8,2,2.2,46.8,8.5),...Gn(2.2,46.7,9.5,2.5,1.8,"#3ad0ff",3.6),...Ee(s=>He([at("#23273a",[s*7.6,37,0,3.4],[s*12.6,32,2.6,3.2],[s*13.6,27.6,9,4.4]),at("#cfc8b2",[s*13.6,27.4,9,1],[s*13.6,26.6,16,.9],[s*13.6,26.8,18,1.6]),ro("#aeb8c8",.35,s*13.6,[25,16,1.6],[34,20,2.8],[38,27,2.4],[35,34,1.4],[29,38,.1]),Nt(ro("#3ad0ff",.5,s*13.6,[32,21,.4],[35.4,27,.7],[32.6,33.6,.5],[28.6,37.6,.1]),1.8)],36,0,.45,s>0?0:Mi))],hive:()=>[rt("#1d1420",34,30,40,0,27,-17,.12),Nt(V(Nn(4.6,8,3),"#e0142c",0,41,-20,Math.PI+.2),1.9),Nt(V(Nn(4.6,8,3),"#e0142c",0,42.4,-13,.2),1.9),...[[-9,36,-25],[9,36,-26],[0,32,-36],[-14,27,-24],[14,26,-23],[-6,22,-35],[7,23,-35]].map(([s,t,e],n)=>rt(n%2?"#c9bf98":"#a89c70",9+n%3,11+n%3,9+n%3,s,t,e)),rt("#2b1d2e",25,19,27,0,22,4),rt("#1d1420",20,16,18,0,23,16),...Ee(s=>[at("#3a2438",[s*3.6,21,22,3],[s*5,16,25.4,3.2],[s*4.6,12.4,25.6,2.2]),at("#d8c8a0",[s*4.6,13,25.6,1.9],[s*5,7,26.4,1.3],[s*2.6,2.6,24.4,.1]),Nt(rt("#ff1e1e",4.8,4.8,4,s*3.4,26.4,23.2),3),Nt(rt("#ff1e1e",3.4,3.4,3,s*7,25.4,21),3),Nt(rt("#ff1e1e",2.6,2.6,2.4,s*2.6,30,20.6),3),...[15,6,-3,-12].flatMap((t,e)=>Vl(s,t,34,32,3.8,e%2?"#2b1d2e":"#150e18",e*Math.PI+(s>0?0:Math.PI)))])],mite:()=>[rt("#241827",10,8.6,12.4,0,6.4,-4),Nt(rt("#e0142c",2.4,1.6,5,0,10.4,-4),1.8),rt("#150e18",7.4,6.6,7.4,0,5.6,4),...Ee(s=>[Nt(rt("#ff1e1e",2.4,2.4,2,s*1.7,7.2,6.8),3),V(Nn(.9,4.6),"#d8c8a0",s*1.4,3,7.4,Math.PI),...[4,1,-2].flatMap((t,e)=>Vl(s,t,10,8,1.1,"#150e18",e*Math.PI+(s>0?0:Math.PI)))])],boss:()=>[rn("#2b1d14",[34,21,17],[46,20,17],[62,26,21],[80,34,24],[92,30,22,2],[101,15,14,6]),rt("#120806",34,38,14,0,64,17),Nt(rt("#ff3a0a",22,27,12,0,63,20),2.6),...Ee(s=>[78,68,58,49].map((t,e)=>at("#d6c9a6",[s*1,t-3,26,1.6],[s*10,t,27,2.4],[s*(20-e),t+4,19,2.6],[s*(26-e*2),t+7,8,1.6]))),...[-16,0,16].map(s=>at("#17100b",[s,86,-16,7],[s*1.2,100,-27,4.6],[s*1.5,114,-34,2.4],[s*1.4,126,-36,.3])),...Ee(s=>[rt("#23301a",46,28,38,s*30,92,-2,0,0,-s*.2),at("#17100b",[s*34,100,-4,6],[s*44,115,-5,4],[s*45,132,-8,.3]),at("#17100b",[s*22,100,-8,5],[s*25,114,-14,3],[s*22,126,-19,.3]),...He([at("#33221a",[s*32,90,0,13],[s*45,74,2,10.6],[s*50,54,7,8.4],[s*50,42,14,10],[s*50,32,21,9]),at("#21160f",[s*40,84,8,2],[s*53,64,12,3],[s*48,48,20,2.4],[s*55,38,24,1.6]),Nt(at("#ff3a0a",[s*40,82,11.4,.6],[s*45,72,12.4,1.6],[s*44,62,13.4,1.4],[s*48.4,54,15.4,.4]),2),...[-8,0,8].map(t=>at("#d6c9a6",[s*50+t,32,25,3.4],[s*50+t*1.2,27,36,2.8],[s*50+t*1.1,14,41,.3])),at("#d6c9a6",[s*42,35,24,3],[s*36,30,30,2.4],[s*34,20,33,.3])],90,0,.4,s>0?0:Math.PI),...He([at("#2b1d14",[s*14,46,0,13],[s*19,28,4,10.4],[s*18,14,0,9],[s*18,7,2,10.4]),at("#17100b",[s*24,36,4,3],[s*27,20,6,3.4],[s*30,4,6,2]),rt("#17100b",27,13,34,s*19,5.4,5),...[-8,0,8].map(t=>at("#d6c9a6",[s*19+t,6,19,3.6],[s*19+t*1.2,6,27,2.8],[s*19+t*1.3,1.4,34,.3]))],42,0,.4,s>0?Math.PI:0)]),rt("#d6c9a6",42,34,36,0,116,16),rt("#d6c9a6",30,17,20,0,106,24),...Ee(s=>[rt(dn,14,13,10,s*9.4,113,29,0,s*.2,s*.25),at("#b5a682",[s*1,117.6,35,2.4],[s*9,122,33.6,3.6],[s*19,125,24,2.4]),at("#b5a682",[s*18,114,24,3],[s*17,105,28,3.4],[s*10,102,32,2])]),...Gn(9.4,112.6,34.2,9.6,5.4,"#ff2a0a",3.6),V(Nn(3.6,8,3),dn,0,106,33.6),rt(dn,28,16,24,0,96,19),Nt(rt("#ff5a14",19,5,6,0,94.4,28),1.8),at("#b5a682",[-16,98,8,3],[-14,88.4,22,4],[0,86.6,31,4.6],[14,88.4,22,4],[16,98,8,3]),...Je(7,27,101.4,34,9,!0,"#fff3d6"),...Je(6,24,89,34,8,!1,"#fff3d6"),...Ee(s=>[at("#2a1d14",[s*14,128,12,5.4],[s*28,137,12,4.8],[s*40,152,14,3.4],[s*41,172,17,.3]),at("#2a1d14",[s*28,137,12,3.4],[s*44,138,16,2.4],[s*56,147,20,.3]),at("#2a1d14",[s*24,134,12,3],[s*25,150,8,2.2],[s*20,165,6,.3]),at("#2a1d14",[s*40,152,14,2.4],[s*51,160,12,1.6],[s*56,170,12,.3])])],mummy:()=>[rn("#b8a276",[11,5.4,3.8],[15,5.2,3.7,.2],[21,6.8,4.4,.8],[25,5.4,3.8,1.4],[28,2.6,2.6,1.8]),...[13,17,21,24].map((s,t)=>rt(t%2?"#8f7b54":"#d6c196",12+(t===2?2.4:0),2.4,8.4+(t===2?1:0),0,s,.4+t*.25,.14,0,t%2?.2:-.16)),rn("#c4ae80",[25.6,2.6,3,2.6],[28,4.6,4.8,2.4],[32,5.4,5.4,2],[36,4.4,4.6,1.6],[38,1,1,1.6]),...[29.4,35.4].map((s,t)=>rt(t%2?"#8f7b54":"#ddc99e",11,2.2,11,0,s,2,.08,0,t%2?-.24:.2)),rt("#1c120a",9,3.8,4,0,32.4,5.6),...Gn(2.4,32.4,7.4,3,2,"#5affc0",3.2),rt("#1c120a",5.6,4,3,0,27.6,6),...Je(4,5,29.2,7.4,2.4,!0,"#d8cba0"),at("#d6c196",[-4,30,-3,.9],[-7,24,-6,.8],[-6,17,-8,.2]),at("#d6c196",[4,16,-3.6,.9],[5,11,-6,.8],[6,6,-7,.2]),...Ee(s=>[...He([at("#b8a276",[s*5.8,24,1,2.5],[s*8,22.6,5,2.1],[s*7.6,24,12,1.7],[s*7.6,24.4,15,2.1]),rt("#ddc99e",4.8,4.6,2,s*7.8,23.4,8.6,.3,0,0),at("#d6c196",[s*7.6,23,12,.8],[s*8,18,12.6,.7],[s*7.4,13,11.4,.2]),...ai(3,s*7.6,24.6,15.6,1.4,5,.7,"#3a2a18")],24,1,.22,s>0?0:Math.PI),...He([at("#a8925f",[s*3,13,0,3],[s*3.8,7.4,.8,2.4],[s*3.6,2.4,0,2]),rt("#ddc99e",5.6,2.2,5.8,s*3.6,7,.4,0,0,s*.24),rt("#8f7b54",4.8,3,8.4,s*3.6,1.4,1.6)],12,0,.6,s>0?Math.PI:0)])],skeleton:()=>[at(Zn,[0,11,-.6,1.4],[0,17,-2,1.2],[0,23,-1.8,1.2],[0,29,.6,1.3]),...Ee(s=>[16,19.4,22.8].map((t,e)=>at(e%2?"#cfc2a2":Zn,[0,t+1,-2,.8],[s*(4.6+e*.5),t+.8,-.6,.9],[s*(4.4+e*.4),t-.4,2.8,.8],[s*.4,t-.8,4,.6]))),at(Zn,[-7,25.4,0,1.2],[0,24.6,2.2,1],[7,25.4,0,1.2]),rt("#cfc2a2",9.4,4,5.4,0,12.4,0),rn("#efe6cc",[30,3.6,4,3],[32.6,5,5,2.4],[36,5.7,5.9,1.4],[39.4,4,4.4,1],[40.8,.8,.8,1]),at("#cfc2a2",[-4.4,31,1.6,1.1],[-3,27.8,5,1.3],[0,27.2,7,1.5],[3,27.8,5,1.3],[4.4,31,1.6,1.1]),rt(dn,3.9,4,2.6,-2.4,34,6.6),rt(dn,3.9,4,2.6,2.4,34,6.6),...Gn(2.4,34,7.7,2.4,1.8,"#4ab4ff",3.8),V(Nn(1.2,2.4,3),dn,0,31.6,7.2),...Je(5,6,31,7.2,2.4,!0,"#fff8e4"),...Ee(s=>[...He([at(Zn,[s*7,25,0,1.7],[s*7.8,21,0,.9],[s*8,17,1.4,1.5],[s*8,16.6,7,.8],[s*8,17,11,1.4]),...s>0?[at("#4a3322",[8,17,9,.9],[8,17,15,.9]),at("#8a6a3a",[5,17,15.6,.7],[8,17,14.8,1.1],[11,17,15.6,.7]),V(new ve(.3,2.1,23,4).scale(1,1,.35),"#9a8f86",8,17.2,27,Mi)]:ai(3,-8,17,11.4,1.3,5,.6,"#fff8e4")],25,0,.6,s>0?0:Math.PI),...He([at(Zn,[s*3,12,0,1.7],[s*3.2,9,.6,.9],[s*3,6.6,.8,1.6],[s*3,4,0,.9],[s*3,1.6,0,1.4]),rt("#cfc2a2",3.4,2,7.4,s*3,1,1.8)],12,0,.75,s>0?Math.PI:0)])],reaper:()=>[rn("#0c0a12",[8,13,12],[16,10.6,10],[28,7.6,7],[37,11,7.4],[43,10,7.4],[47,4,4]),...[0,1,2,3,4,5,6,7].map(s=>{const[t,e]=[Math.cos(s*.785),Math.sin(s*.785)];return at(s%2?"#07060b":"#16121f",[t*9,14,e*8.6,4],[t*11.6,7,e*11,2.8],[t*11,.8+s%3*1.5,e*11-2,.2])}),...Ee(s=>[at("#0c0a12",[s*9,42,-1,4],[s*14.6,47,-2,2.6],[s*17,54,-4,.2])]),rn("#0c0a12",[41,11,8,-1],[47,9.6,8.6,-1.4],[54,9,9,-1.6],[60,6.8,7.8,-4],[65,3,4,-8],[67,.4,.5,-13]),rt("#040306",14,16,7,0,51,4.6),rt("#efe6cc",10.4,10.4,7.6,0,52,6),rt("#cfc2a2",7,5.4,5.6,0,45.4,6.6),...Je(6,6.2,48.2,9.6,3,!0,"#fff8e4"),rt(dn,3.9,4.2,2.2,-2.4,51.8,9),rt(dn,3.9,4.2,2.2,2.4,51.8,9),...Gn(2.4,51.7,10.1,2.8,2,"#ff1a2a",4),Nt(at("#8a2aff",[0,38,8,.3],[0,28,7.8,.7],[0,18,10.4,.3]),1.3),...He([at("#16121f",[9.6,42,0,4],[14,35,3,3.8],[14,30.4,9.6,4.6]),rt("#efe6cc",4,4,5,14,29.6,14),at("#3a281a",[14,2,9.6,1],[14.4,30,14.4,1.2],[13.8,56,15.6,1.1],[14,78,20,1]),ro("#c8ccd8",.3,14,[77,17,2.4],[80,27,4.4],[76,39,4],[66,49,2.4],[54,54,.1]),Nt(ro("#c050ff",.4,14,[75,20,.6],[76,28,.9],[72,37.6,.9],[63.6,47,.6],[54,53.4,.1]),2.2)],42,0,.5,0),...He([at("#16121f",[-9.6,42,0,4],[-14,35,3,3.8],[-13.4,30,9.6,4.6]),...ai(4,-13.4,30,11,1.8,9,.9,"#efe6cc")],42,0,.35,Math.PI)],pharaoh:()=>[rn("#241a14",[46,19,15],[58,18,14],[74,25,18],[88,31,20],[98,24,17],[108,12,12]),...[98,91,84].map((s,t)=>V(new ci(1,.13,7,20).rotateX(Mi).scale(25+t*4,26,18.4+t*1.6),t%2?"#1f4fa8":"#e8b83a",0,s,0)),Nt(rt("#3affd0",13,13,7,0,79,20),2.4),rn("#e6d8b0",[25,32,27],[32,29,24],[44,22,18],[52,20,16]),rt("#1f4fa8",15,38,7,0,36,22,-.2,0,0,4),...[24,32,40,48].map(s=>rt("#e8b83a",16.4,3,7.6,0,s,24.8-(s-24)*.21,-.2,0,0,4)),V(new ci(1,.14,7,20).rotateX(Mi).scale(21,20,17),"#e8b83a",0,52,0),rn("#1a1310",[100,9,9,0],[110,11,12,3],[121,13,14.6,3],[131,10.6,12,1],[137,3,4,0]),at("#1a1310",[0,121,10,9.4],[0,118,23,6.8],[0,115.6,36,5],[0,115.4,41,3.8]),rt("#050304",7,5,5,0,118,45),at("#2c1f18",[0,110,8,5],[0,107,22,3.6],[0,106.6,36,2.2]),rt("#4a0f0c",8,4.6,26,0,110,25,.08),...Je(6,7,112,42,6,!0),...Ee(s=>[...[20,27,34].map(t=>V(Nn(1.5,5.6),Zn,s*4.4,110.4,t,Math.PI)),at("#1a1310",[s*7,131,0,5.6],[s*10,144,-2,5.4],[s*11.6,157,-4,3],[s*12,168,-5,.3]),at("#1f4fa8",[s*11,133,-3,6],[s*16.6,122,-3,7.4],[s*18,108,1,7],[s*17,94,8,5]),...[98,106,114,122].map(t=>V(new ci(7.2,1.3,6,14),"#e8b83a",s*17.2,t,4.4-(t-98)*.33,Mi-.3)),rt("#e8b83a",36,24,30,s*34,98,0,0,0,-s*.25),at("#e8b83a",[s*40,104,-1,5],[s*49,114,-2,3.6],[s*52,127,-3,.3]),...He([at("#241a14",[s*34,96,0,9.6],[s*43,80,2,8.6],[s*45,64,8,6.8],[s*46,50,18,7],[s*46,43,27,6]),V(new ve(8.4,8,10,12),"#e8b83a",s*45.4,60,10.4,-.5),...ai(3,s*46,42,30,5,13,2.4,"#e8d9a8"),...s>0?[V(new ve(2.2,2.2,130,8),"#e8b83a",46,74,30),V(new ci(13,3,8,18,Math.PI*1.4),"#1f4fa8",46,144,38,0,Mi,0),Nt(rt("#ff8a1a",15,15,15,46,142,36),3)]:[]],94,0,.34,s>0?0:Math.PI),...He([at("#241a14",[s*13,34,0,10],[s*14.6,22,2,8.6],[s*14,8,0,6.6]),V(new ve(8.6,8,6,12),"#e8b83a",s*14,12,0),rt("#1a1310",17,10,29,s*14,4.4,5),...ai(3,s*14,4,16,5,6,2)],30,0,.42,s>0?Math.PI:0)]),...Gn(6.6,124,16,8,4.4,"#ffc21a",3.6),Nt(rt("#ff2a1a",6,8,5,0,133,12),2.6),Nt(V(new ci(31,2.6,8,36),"#ffb020",0,132,-13),1.7)],lich:()=>[rn("#1a1430",[18,40,36],[34,32,28],[52,23,20],[70,18,13],[92,20,12],[104,10,9]),...Array.from({length:11},(s,t)=>{const[e,n]=[Math.cos(t*.571),Math.sin(t*.571)];return at(t%2?"#0e0a1c":"#2a1f4a",[e*29,36,n*26,11],[e*36,18,n*33,7.6],[e*34,2+t%3*4,n*33-5,.4])}),...Ee(s=>[66,75,84,93].map(t=>at("#cfc2a2",[s*1,t-2,18,1.8],[s*11,t-1,17.4,2.4],[s*20,t+2,9,2.4],[s*22,t+4,-2,1.6]))),at("#efe6cc",[0,98,15,2.6],[0,80,17.6,2.4],[0,58,18,1.4]),Nt(rt("#3affb0",16,18,14,0,80,14),3),...Ee(s=>[rt("#2a1f4a",44,28,34,s*29,101,-2,0,0,-s*.25),...[0,1,2].map(t=>at("#cfc2a2",[s*(20+t*10),108-t*3,-4,4.6],[s*(25+t*15),122-t*6,-6,3.2],[s*(25+t*19),138-t*9,-10,.3])),...He([at("#1a1430",[s*30,100,0,11],[s*43,84,4,9.6],[s*47,70,14,10],[s*47,60,27,13]),at("#efe6cc",[s*47,62,24,3],[s*47,57,37,2.6],[s*47,56,45,5]),...ai(4,s*47,56,46,4,18,1.9,"#fff8e4"),...s>0?[at("#3a2a44",[47,0,46,2],[49,40,46,2.6],[45.6,90,46,2.6],[47,148,46,3.4]),...[0,1,2,3].map(t=>{const[e,n]=[Math.cos(t*Mi),Math.sin(t*Mi)];return at("#cfc2a2",[47+e*2,146,46+n*2,2.6],[47+e*15,158,46+n*15,2.4],[47+e*15,176,46+n*15,1.6],[47+e*6,190,46+n*6,.3])}),Nt(V(new cs(11),"#3affb0",47,170,46),3)]:[Nt(rt("#3affb0",15,15,15,-47,70,58),2.6)]],102,0,.26,s>0?0:Math.PI)]),rt("#efe6cc",36,36,36,0,133,4),rt("#efe6cc",25,15,18,0,120,13),rt(dn,22,14,18,0,112,11),at("#cfc2a2",[-14,118,2,3],[-12,107,14,3.6],[0,104.6,22,4],[12,107,14,3.6],[14,118,2,3]),...Ee(s=>[rt(dn,12.4,13,9,s*7.8,130,18,0,s*.2,s*.2),at("#cfc2a2",[s*1,135,22.4,1.8],[s*8,139.6,21,2.8],[s*16,140,11,1.6]),at("#cfc2a2",[s*15,130,13,2.4],[s*13,122,18,2.8],[s*7,119,21,1.4])]),...Gn(7.8,130,22.6,7.6,5,"#3affb0",4),V(Nn(3.4,7,3),dn,0,122.6,22),...Je(8,21,118,23,8,!0,"#fff8e4"),...Je(7,19,107.4,23,6,!1,"#fff8e4"),...Zs(147,4,18,24,"#d8a83a",9),Nt(rt("#b45aff",9,10,7,0,148,22),3)],hollowking:()=>[rn("#17131a",[54,24,19],[66,25,20],[82,33,25],[102,42,28],[115,34,24],[126,14,14]),rt("#070508",42,48,16,0,86,20),Nt(rt("#ff4a0a",28,36,14,0,86,23),3),...Ee(s=>[...[106,96,86,76,67].map((t,e)=>at("#4a4048",[s*1,t-4,32-e*.6,1.8],[s*11,t,32-e,2.8],[s*(24-e),t+5,23-e,3],[s*(33-e*2),t+8,8,1.8])),rt("#241d28",58,38,50,s*41,116,-2,0,0,-s*.3),...[0,1,2].map(t=>at("#0c0a0e",[s*(30+t*12),126-t*5,-4,6.4-t*.8],[s*(35+t*17),142-t*8,-5,4.6-t*.6],[s*(33+t*22),162-t*12,-10,.3])),Nt(at("#ff4a0a",[s*32,133.4,8,.6],[s*42,134,5,1.6],[s*54,128,4,1.4],[s*62,119,4,.4]),2.2),...[0,1,2,3,4].map(t=>V(js([[0,-40+t*5,0,2],[s*-2,-14,0,7],[0,12,0,5.4],[s*9,40-t*5,0,.3]]).scale(1,1,.3),t%2?"#2a222e":"#17131a",s*(44+t*17),128-t*13,-30,.1,0,-s*(.75+t*.22))),...He([at("#241d28",[s*42,112,0,15],[s*54,94,3,12.6],[s*58,74,8,10],[s*59,58,16,13],[s*59,42,26,12]),at("#0c0a0e",[s*60,78,0,6],[s*65,82,-12,4],[s*67,92,-21,.3]),at("#17131a",[s*58.6,68,11,13],[s*59,54,18,15],[s*59,46,24,13]),Nt(at("#ff4a0a",[s*50,102,13,.6],[s*56,91,15.6,1.8],[s*54,80,17.6,1.6],[s*58,70,24,.5]),2.4),rt("#17131a",20,18,20,s*59,38,36),...s>0?[at("#3a2a22",[60,38,22,3.4],[60,38,56,3.4]),at("#4a4048",[40,38,66,1.4],[50,38,58,4],[60,38,56,5],[70,38,58,4],[80,38,66,1.4]),V(new ve(.6,11,134,4).scale(1,1,.34),"#2e2834",60,38,124,Mi),Nt(V(new ve(.3,3,108,4).scale(1,1,1.4),"#ff5a14",60,38,116,Mi),2.4)]:ai(4,-59,36,42,6,24,3.4,"#d6c9a6")],112,0,.36,s>0?0:Math.PI),...He([at("#241d28",[s*17,58,0,15],[s*22,42,3,13],[s*21,26,0,12],[s*21,12,2,13]),rt("#17131a",24,20,18,s*22,40,9),at("#0c0a0e",[s*22,42,15,5.4],[s*22,50,22,3.6],[s*22,60,25,.3]),rt("#0c0a0e",30,15,44,s*21,6,8),...ai(3,s*21,6,26,9,13,4,"#4a4048")],56,0,.4,s>0?Math.PI:0)]),rn("#241d28",[50,33,23],[58,32,22],[66,25,20]),...[-22,-8,8,22].map((s,t)=>V(js([[0,18,0,9],[0,0,1,9],[t%2?2:-2,-20,-1,.6]]).scale(1,1,.35),"#3a0f10",s,38,19)),rn("#17131a",[118,12,13,5],[127,17,17,8],[140,20,20,8],[154,19,19,7],[164,10,11,6],[167,2,2,6]),rt("#050304",31,30,16,0,142,21,0,0,0,3),...Gn(8.2,147,28.8,11,6,"#ff2a0a",4.4),...[-9,-3,3,9].map(s=>Nt(at("#ff5a14",[s,136,28-Math.abs(s)*.25,.8],[s*.9,130,28-Math.abs(s)*.25,1.4],[s*.7,125,25,.5]),2)),at("#4a4048",[0,125,26,2.4],[0,138,30.4,3],[0,154,28.6,3.4],[0,165,17,2]),...Ee(s=>[at("#241d28",[s*1,151,31,2.6],[s*10,156,28,4],[s*20,161,17,3]),at("#0c0a0e",[s*14,158,6,8],[s*34,164,6,7],[s*46,182,9,4.6],[s*42,210,14,.4]),at("#0c0a0e",[s*9,162,2,5.6],[s*17,178,-2,4],[s*16,198,-8,.3])]),...Zs(163,6,16,26,"#8a6a2a",9),Nt(rt("#ff2a0a",10,12,8,0,164,22),3)]},oo=Y.thirdPerson;class G_{constructor(t,e,n){b(this,"group",new Si);b(this,"shadow");b(this,"body",new Si);b(this,"rig");b(this,"landSquash",0);b(this,"wasAirborne",!1);b(this,"slideAmount",0);b(this,"fallen",0);b(this,"moved",0);b(this,"pace",0);b(this,"walkPhase",0);b(this,"lastX");b(this,"lastY");b(this,"ghost",!1);this.unit=t,this.scene=e,this.shadow=n,this.rig=wd(t.hero.id),this.group.scale.setScalar(oo.heroScale),this.body.add(this.rig.root),this.group.add(this.body),this.lastX=t.player.x,this.lastY=t.player.y,e.add(this.group,n)}dispose(){var e;this.scene.remove(this.group,this.shadow),Ed(this.rig),this.shadow.geometry.dispose();const t=this.shadow.material;(e=t.alphaMap)==null||e.dispose(),t.dispose()}draw(t,e,n){const i=this.unit,a=i.player,r=!i.grounded;this.wasAirborne&&!r&&(this.landSquash=1),this.wasAirborne=r,this.landSquash=Math.max(0,this.landSquash-e/.16),this.group.position.set(a.x,i.pz,a.y);const l=Math.hypot(a.x-this.lastX,a.y-this.lastY);this.lastX=a.x,this.lastY=a.y,this.moved=l<50?l:0;const o=e>0?Math.min(1,l/e/a.speed):0;this.pace=i===t.local?o:this.pace+(o-this.pace)*(1-Math.exp(-12*e)),this.slideAmount+=((i.sliding?1:0)-this.slideAmount)*(1-Math.exp(-14*e));const c=this.slideAmount<.01?0:this.slideAmount;i.sliding||(this.walkPhase+=this.moved/(46*oo.heroScale)*Math.PI),$2(this.rig,this.walkPhase,this.pace,r,n,c,i.attack),this.group.rotation.y=i.heading,this.group.visible=!(a.invuln>0&&!i.down&&Math.floor(a.invuln*20)%2===0),this.setGhost(a.invisTime>0||i.busy);const u=1+(r?Math.max(-1,Math.min(1,i.pvz/oo.movement.jumpSpeed)):0)*.16-this.landSquash*.22-c*.12;this.body.scale.set(1/Math.sqrt(u),u,1/Math.sqrt(u)),this.fallen+=((i.down?1:0)-this.fallen)*(1-Math.exp(-8*e)),this.body.rotation.x=((r?.15:0)*(1-c)-.6*c)*(1-this.fallen)-Math.PI/2*this.fallen,this.body.position.y=-7*c+8*this.fallen;const f=t.as(i,()=>t.floorZ),d=Math.max(.45,1-Math.max(0,i.pz-f)/220);this.shadow.position.set(a.x,f+1.5,a.y),this.shadow.scale.setScalar(Y.player.radius*1.5*oo.heroScale*d),this.shadow.material.opacity=.5*d,this.shadow.visible=this.group.visible}setGhost(t){t!==this.ghost&&(this.ghost=t,this.rig.root.traverse(e=>{const n=e.material;n&&(n.transparent=t,n.opacity=t?.35:1,n.needsUpdate=!0)}))}}const on=Y.thirdPerson,Xl=Y.spawning.maxEnemies+Y.spawning.horde.extraCap,V_=[new ut("#00f0ff"),new ut("#39ff88"),new ut("#ff2bd6")],$l=new ut("#ffffff"),W_=new ut(3.2,3.2,3.2),X_={runner:19,tank:12,swarm:32,charger:20,bomber:16,splitter:0,splitling:0,phantom:3,hive:11,mite:34,boss:6,mummy:11,skeleton:18,reaper:5,pharaoh:6,lich:3,hollowking:6},$_=new ut(.75,1.05,1.7),q_=new ut(.8,1.35,.65),Y_=new ut(.85,1.05,1.35);function Z_(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.6,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Ho(s)}function mf(s){return new te({color:660486,alphaMap:Z_(),transparent:!0,opacity:s,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})}function gf(){const s=new Qs(1,20);return s.rotateX(-Math.PI/2),s}class K_{constructor(t){b(this,"renderer");b(this,"scene",new Jf);b(this,"camera");b(this,"yaw",0);b(this,"pitch",on.camera.startPitch);b(this,"composer");b(this,"bloom");b(this,"palette",new pv);b(this,"smoothRatio",1);b(this,"views",new Map);b(this,"focusView",null);b(this,"camGround",0);b(this,"lastGround",0);b(this,"lift",0);b(this,"baseFov",70);b(this,"fovKick",0);b(this,"enemyShadows");b(this,"effects");b(this,"lootRender");b(this,"shrineRender");b(this,"altarRender");b(this,"enemyMeshes",new Map);b(this,"outlines",new Map);b(this,"gemMesh");b(this,"menuShot",null);b(this,"camPos",new z);b(this,"dummy",new ke);b(this,"hasCamPos",!1);b(this,"world",null);b(this,"worldRender",null);this.renderer=new yd({antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Vn,this.renderer.info.autoReset=!1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=er,this.renderer.shadowMap.autoUpdate=!1,t.appendChild(this.renderer.domElement),this.renderer.domElement.tabIndex=0;const e=new ut(on.fog.color);this.scene.background=e,this.scene.fog=new dh(e.clone(),on.fog.near,on.fog.far),this.camera=new oi(70,1,2,14e3);const n=xv(),i=Mv(new ut(1.5,.42,.05));for(const r of $o){const l=be[r],o=B_(r,l.radius*on.enemyScale),c=En(r)?24:Xl,h=new Dc(new Float32Array(c),1);h.setUsage(Vi),o.setAttribute("gait",h);const u=new hi(o,n,c);if(u.instanceMatrix.setUsage(Vi),u.setColorAt(0,$l),u.frustumCulled=!1,u.count=0,u.receiveShadow=!0,this.scene.add(u),this.enemyMeshes.set(r,u),En(r)){const f=new hi(o,i,c);f.instanceMatrix=u.instanceMatrix,f.frustumCulled=!1,f.count=0,this.scene.add(f),this.outlines.set(r,f)}}this.effects=new M_(this.scene),this.lootRender=new v_(this.scene),this.shrineRender=new __(this.scene),this.altarRender=new l2(this.scene),this.enemyShadows=new hi(gf(),mf(.4),Xl),this.enemyShadows.instanceMatrix.setUsage(Vi),this.enemyShadows.frustumCulled=!1,this.enemyShadows.count=0,this.scene.add(this.enemyShadows),this.gemMesh=new hi(new cs(6,0),rv(.9),Y.xp.maxGemsOnField),this.gemMesh.setColorAt(0,$l),this.gemMesh.frustumCulled=!1,this.gemMesh.count=0,this.scene.add(this.gemMesh),this.composer=new n2(this.renderer,new zn(1,1,{type:On,samples:4})),this.composer.addPass(new s2(this.scene,this.camera));const a=on.bloom;this.bloom=new ka(new Ot(256,256),a.strength,a.radius,a.threshold),this.composer.addPass(this.bloom),this.composer.addPass(new i2),this.composer.addPass(this.palette)}applySettings(t){this.bloom.enabled=t.bloom,this.baseFov=t.fov,this.camera.fov=t.fov,this.smoothRatio=Math.min(t.maxPixelRatio,window.devicePixelRatio||1),this.resize()}resize(){const t=window.innerWidth,e=window.innerHeight,n=this.renderer.domElement;n.style.width=n.style.height="",this.renderer.setPixelRatio(this.smoothRatio),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}turn(t,e){this.yaw-=t,this.pitch=Math.max(on.camera.minPitch,Math.min(on.camera.maxPitch,this.pitch+e))}rightVector(){return{x:-Math.cos(this.yaw),y:Math.sin(this.yaw)}}draw(t,e,n){var u;this.renderer.info.reset();const i=this.dummy;this.syncViews(t);for(const f of this.views.values())f.draw(t,e,n);const a=t.focusOf(t.local),r=this.views.get(a.id);if(this.focusView=r,e>0){const f=(r.moved/e/a.player.speed-1.1)/(on.movement.slide.maxSpeed-1.1);this.fovKick+=(Math.max(0,Math.min(1,f))*on.camera.speedFov-this.fovKick)*(1-Math.exp(-6*e)),this.camera.fov=this.baseFov+this.fovKick,this.camera.updateProjectionMatrix()}const l=f=>{let d=1/0;for(const p of t.units)p.down||(d=Math.min(d,Math.hypot(p.player.x-f.x,p.player.y-f.y)));return d},o=new Map;let c=0;for(const f of t.enemies){if(f.dead)continue;const d=this.enemyMeshes.get(f.kind);if(!d)continue;const p=o.get(f.kind)??0;if(p>=d.instanceMatrix.count)continue;o.set(f.kind,p+1);const x=this.poseEnemy(f,this.menuShot?n*.3:n,l(f)),m=En(f.kind),g=!!this.menuShot||t.freezeTime>0||m&&f.phase==="move"&&f.fireTimer<on.boss.plantTime;d.geometry.attributes.gait.setX(p,f.id*1.7+(g?0:n*(X_[Hc(f.kind)]??10)*(m&&Hc(f.kind)!==f.kind?.5:1))),i.updateMatrix(),d.setMatrixAt(p,i.matrix),d.setColorAt(p,f.flash>0||x?W_:t.freezeTime>0?$_:f.poisonTime>0?q_:f.slowTime>0||f.chill>0?Y_:$l),c<Xl&&(i.position.set(f.x,f.z+1.2,f.y),i.rotation.set(0,0,0),i.scale.set(f.r*1.25,1,f.r*1.25),i.updateMatrix(),this.enemyShadows.setMatrixAt(c++,i.matrix))}this.enemyShadows.count=c,this.enemyShadows.instanceMatrix.needsUpdate=!0;for(const[f,d]of this.enemyMeshes){d.count=o.get(f)??0;const p=this.outlines.get(f);p&&(p.count=this.menuShot?0:d.count),d.instanceMatrix.needsUpdate=!0,d.geometry.attributes.gait.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}let h=0;for(const f of t.gems)i.position.set(f.x,f.z+10+Math.sin(n*3+f.x*.05)*3,f.y),i.rotation.set(0,n*2+f.y,0),i.scale.setScalar(f.value>=20?1.7:f.value>=5?1.3:1),i.updateMatrix(),this.gemMesh.setMatrixAt(h,i.matrix),this.gemMesh.setColorAt(h,V_[f.value>=20?2:f.value>=5?1:0]),h++;this.gemMesh.count=h,this.gemMesh.instanceMatrix.needsUpdate=!0,this.gemMesh.instanceColor&&(this.gemMesh.instanceColor.needsUpdate=!0),this.effects.draw(t,e,n),this.lootRender.draw(t,n),this.shrineRender.draw(t,n),this.altarRender.draw(t,n),this.menuShot?this.menuCamera(this.menuShot,r.group.position,n):t.as(a,()=>this.updateCamera(t,e)),(u=this.worldRender)!=null&&u.update(r.group.position,this.camera.position,!!this.menuShot)&&(this.renderer.shadowMap.needsUpdate=!0),this.composer.render()}poseEnemy(t,e,n){var p,x;const i=this.dummy,a=t.id*1.7;let r=0,l=0,o=0,c=1,h=1,u=!1;const f=t.kind==="reaper"||t.kind==="lich"||t.kind==="dreadwraith";switch(En(t.kind)?"boss":t.kind){case"reaper":r=12+Math.sin(e*3+a)*6,l=.22;break;case"mummy":o=Math.sin(e*5.5+a)*.12,r=Math.abs(Math.sin(e*5.5+a))*1.5;break;case"tank":r=Math.abs(Math.sin(e*5+a))*1.5,o=Math.sin(e*5+a)*.07;break;case"phantom":r=8+Math.sin(e*3+a)*5,l=.18,t.phase==="blink"&&(c=Math.max(.05,t.phaseTimer/(((p=be.phantom.blink)==null?void 0:p.telegraph)??1)),h=1.2-c*.2);break;case"hive":h=1+Math.sin(e*4+a)*.04;break;case"mite":case"swarm":r=Math.abs(Math.sin(e*24+a))*1.2;break;case"charger":t.phase==="windup"?(l=-.3,o=Math.sin(e*40)*.06):t.phase==="dash"?(l=.12,r=Math.abs(Math.sin(e*22+a))*4):r=Math.abs(Math.sin(e*11+a))*3;break;case"bomber":if(o=Math.sin(e*8+a)*.14,t.phase==="fuse"){const m=((x=be.bomber.explode)==null?void 0:x.fuse)??1,g=1-Math.max(0,t.phaseTimer)/m;c=1+g*.35,h=1+g*.25,u=Math.sin(e*(14+g*30))>0}break;case"splitter":case"splitling":{const m=Math.sin(e*7+a);h=1+m*.14,c=1/Math.sqrt(h),r=Math.max(0,m)*3;break}case"boss":{const m=Y.thirdPerson.boss.plantTime;if(t.phase==="blink")c=Math.max(.05,t.phaseTimer/.6),h=1.2-c*.2;else if(t.phase==="dash")l=.3;else if(t.fireTimer<m){const g=1-Math.max(0,t.fireTimer)/m;l=-.22*g,h=1+.08*g,u=Math.sin(e*(10+g*30))>.3}else r=Math.abs(Math.sin(e*3+a))*3,o=Math.sin(e*3+a)*.05;f&&(r+=14+Math.sin(e*2)*6);break}default:r=Math.abs(Math.sin(e*13+a))*5,l=.12}if(t.climbing){const m=Math.sin(e*16+a);return i.position.set(t.x+Math.sin(t.heading)*t.r*.4,t.z+t.r*.4+Math.abs(m)*3,t.y+Math.cos(t.heading)*t.r*.4),i.rotation.set(-1.25,t.heading,m*.16,"YXZ"),i.scale.set(c,h,c),u}const d=t.r+75;if(n<d&&t.phase==="move"&&!En(t.kind)&&t.kind!=="hive"){const m=Math.max(0,Math.sin(e*8+a));l+=m*.4-.12,r+=m*t.r*.25}return t.rising>0&&(r-=t.r*3*(t.rising/on.pursuit.riseTime)),i.position.set(t.x,t.z+r,t.y),i.rotation.set(l,t.heading,o,"YXZ"),i.scale.set(c,h,c),u}syncViews(t){for(const[e,n]of this.views)t.units.includes(n.unit)||(n.dispose(),this.views.delete(e));for(const e of t.units)this.views.has(e.id)||this.views.set(e.id,new G_(e,this.scene,new Re(gf(),mf(.5))))}setMenuShot(t){!t&&this.menuShot&&(this.camera.clearViewOffset(),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.resetCamera()),this.menuShot=t}menuCamera(t,e,n){const i=t.angle+Math.sin(n*.22)*.07,a=Math.min(1,Math.max(0,this.camera.aspect-.9));this.camera.position.set(e.x+Math.sin(i)*285,e.y+62+Math.sin(n*.31)*5,e.z+Math.cos(i)*285),this.camera.lookAt(e.x,e.y+74,e.z),this.camera.fov=46;const r=window.innerWidth,l=window.innerHeight;this.camera.setViewOffset(r,l,-.19*a*r,0,r,l)}updateCamera(t,e){var T,v;const n=on.camera,i=t.player;this.lift+=(this.wantedLift(t)-this.lift)*(this.hasCamPos?1-Math.exp(-6*e):1);const a=Math.min(n.maxPitch,this.pitch+this.lift),r=Math.cos(a),l=Math.sin(this.yaw)*r,o=-Math.sin(a),c=Math.cos(this.yaw)*r,h=-Math.cos(this.yaw),u=Math.sin(this.yaw),f=i.x+h*n.shoulder;(t.grounded||!this.hasCamPos)&&(this.lastGround=t.pz);const d=t.pz-this.lastGround,p=d>0?this.lastGround+Math.min(d,n.jumpBand)*n.jumpFollow+Math.max(0,d-n.jumpBand):t.pz,x=t.grounded?n.heightSharpness:n.airSharpness;this.camGround+=(p-this.camGround)*(this.hasCamPos?1-Math.exp(-x*e):1);const m=this.camGround+n.lookHeight-on.movement.slide.cameraDrop*(((T=this.focusView)==null?void 0:T.slideAmount)??0),g=i.y+u*n.shoulder,M=new z(f-l*n.distance,Math.max(12,m-o*n.distance),g-c*n.distance);let _=!1;const y=Math.max(m,t.floorZ+30);if(this.world){const S=i.x,D=y,L=i.y;let w=1;for(const R of[0,-20,n.sideClearance])w=Math.min(w,this.world.raycast(S,D,L,M.x+h*R,M.y-Math.abs(R)*.4,M.z+u*R));if(w<1){const R=Math.hypot(M.x-S,M.y-D,M.z-L)||1,I=Math.max(.05,w-on.map.cameraCollisionPadding/R);M.set(S+(M.x-S)*I,D+(M.y-D)*I,L+(M.z-L)*I),_=!0}}if(this.hasCamPos?_&&M.distanceToSquared(new z(i.x,m,i.y))<this.camPos.distanceToSquared(new z(i.x,m,i.y))?this.camPos.copy(M):this.camPos.lerp(M,1-Math.exp(-14*e)):(this.camPos.copy(M),this.hasCamPos=!0),this.world&&this.camPos.y<this.world.terrainHeight(this.camPos.x,this.camPos.z)+10){this.camPos.copy(M);const S=new z(i.x,y,i.y);for(let D=0;D<12&&this.camPos.y<this.world.terrainHeight(this.camPos.x,this.camPos.z)+10;D++)this.camPos.lerp(S,.2)}this.camera.position.copy(this.camPos),this.camera.lookAt(f+l*10,m+o*10,g+c*10);const A=(v=this.focusView)==null?void 0:v.group;A&&this.camPos.distanceTo(A.position)<75&&(A.visible=!1)}wantedLift(t){if(!this.world)return 0;const e=on.camera,n=t.player;for(let i=0;i<=e.maxLift;i+=.12){const a=Math.min(e.maxPitch,this.pitch+i),r=Math.cos(a)*e.distance;if(this.world.raycast(n.x,t.pz+18,n.y,n.x-Math.sin(this.yaw)*r,t.pz+e.lookHeight+Math.sin(a)*e.distance,n.y-Math.cos(this.yaw)*r)>=1)return i}return 0}setWorld(t){if(this.world===t)return;this.worldRender&&(this.scene.remove(this.worldRender.group),this.worldRender.group.traverse(r=>{var c;const l=r;r.isLight&&r.dispose(),(c=l.geometry)==null||c.dispose();const o=l.material;Array.isArray(o)?o.forEach(h=>h.dispose()):o==null||o.dispose()})),this.world=t;const{sky:e,near:n,far:i}=t.stage.look;this.scene.background.set(e);const a=this.scene.fog;a.color.set(e),a.near=n,a.far=i,this.worldRender=new O_(t),this.worldRender.group.add(mv(t.stage.look)),this.scene.add(this.worldRender.group)}viewInfo(){const t=R0.degToRad(this.camera.fov/2);return{yaw:this.yaw,pitch:this.pitch,halfFov:Math.atan(Math.tan(t)*this.camera.aspect),distance:on.camera.distance}}resetCamera(){this.hasCamPos=!1,this.effects.clear(),this.lift=0,this.yaw=0,this.pitch=on.camera.startPitch}stats(){return{calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles}}}const ae=Y.thirdPerson.map,Bt=ae.gridSize,de=ae.blockSize,J_=ae.hills.levelHeight,Ge=Qn,$e=qo,he=ae.edgeThickness*de;function Q_(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function xf(s){const t=(e,n)=>{let i=Math.imul(e,374761393)^Math.imul(n,668265263)^Math.imul(s,2246822519);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};return(e,n)=>{const i=Math.floor(e),a=Math.floor(n),r=e-i,l=n-a,o=r*r*(3-2*r),c=l*l*(3-2*l),h=t(i,a),u=t(i+1,a),f=t(i,a+1),d=t(i+1,a+1);return h+(u-h)*o+(f-h)*c+(h-u-f+d)*o*c}}const Mf=(s,t)=>s.raised===!0&&t<s.base,qe=It/120,lo=ae.trees.scale,ql=ae.rocks.scale,vf=s=>s*s*(3-2*s);function Xs(s,t,e){if(s.r>0)return Math.hypot(t-s.x,e-s.y)-s.r;const n=Math.max(Math.abs(t-s.x)-s.hx,0),i=Math.max(Math.abs(e-s.y)-s.hy,0);return Math.hypot(n,i)}class Gc{constructor(t,e=Ca[0]){b(this,"blocks");b(this,"obstacles",[]);b(this,"forest",[]);b(this,"pebbles",[]);b(this,"flowers",[]);b(this,"tufts",[]);b(this,"ruins",[]);b(this,"pools",[]);b(this,"lamps",[]);b(this,"cliffs",new y_);b(this,"pads",[]);b(this,"plateauCount",0);b(this,"highSpots",[]);b(this,"patch");b(this,"pruned",0);b(this,"levels");b(this,"grid",new Ef(Ge,$e,150));b(this,"maxExtent",1);b(this,"near",[]);this.seed=t,this.stage=e;const n=e.map,i=e.colors,a=Q_(t+e.index*7919),r=w=>w[Math.floor(a()*w.length)],l=w=>w.min+a()*(w.max-w.min);this.patch=xf(t^1540483477);const o=xf(t);this.blocks=[];for(let w=0;w<Bt;w++){const R=[];for(let I=0;I<Bt;I++){const P=Math.min(I,w,Bt-1-I,Bt-1-w);R.push({terrain:P<ae.edgeThickness?"forest":"grass",height:0,objects:[]})}this.blocks.push(R)}const c=(w,R,I=0)=>Math.min(w,R,Bt-1-w,Bt-1-R)>=ae.edgeThickness+I,h=[];for(let w=0;w<800&&h.length<n.mountains;w++){const R=l(ae.hills.mountains.radius),I=ae.edgeThickness+R*.8,P=I+a()*(Bt-2*I),k=I+a()*(Bt-2*I);Math.hypot(P-Bt/2,k-Bt/2)<ae.valleyRadius/de+R||h.some(F=>Math.hypot(F.x-P,F.y-k)<F.r+R+2)||h.push({x:P,y:k,r:R})}const u=Math.round(l({min:n.ruins.min,max:n.ruins.max+.99})-.49),f=[];for(let w=0;w<600&&this.ruins.length<u;w++){const R=ae.edgeThickness+2+Math.floor(a()*(Bt-2*ae.edgeThickness-5)),I=ae.edgeThickness+2+Math.floor(a()*(Bt-2*ae.edgeThickness-5)),P=(R+1)*de,k=(I+1)*de;if(!(Math.hypot(P-Ge/2,k-$e/2)<5.5*de)&&!h.some(F=>Math.hypot(F.x-R-1,F.y-I-1)<F.r+2)&&!this.ruins.some(F=>Math.hypot(F.x-P,F.y-k)<5*de)){this.ruins.push({x:P,y:k,hw:0,hd:0}),f.push([R,I]);for(const[F,B]of[[0,0],[1,0],[0,1],[1,1]])this.blocks[I+B][R+F].terrain="ruin"}}const d=new Uint8Array(Bt*Bt);for(const[w,R]of f)for(let I=R-2;I<=R+3;I++)for(let P=w-2;P<=w+3;P++)d[I*Bt+P]=1;for(let w=0;w<Bt;w++)for(let R=0;R<Bt;R++)Math.hypot((R+.5)*de-Ge/2,(w+.5)*de-$e/2)<ae.valleyRadius&&(d[w*Bt+R]=1);n.arena>0?d.fill(1):this.addPlateaus(a,d,h);for(const w of h)for(let R=0;R<Bt;R++)for(let I=0;I<Bt;I++){if(!c(I,R)||d[R*Bt+I])continue;const P=Math.hypot(I+.5-w.x,R+.5-w.y)+(o(I*.5+80,R*.5+80)-.5)*1.6;P<w.r&&(this.blocks[R][I].height=Math.max(this.blocks[R][I].height,Math.floor(w.r-P)+1))}const p=[];for(let w=0;w<n.hills;w++)p.push({r:l(ae.hills.radius),levels:a()<ae.hills.secondLevelChance?2:1});for(let w=0;w<n.bigHills;w++)p.push({r:l(ae.hills.big.radius),levels:ae.hills.big.levels});for(const w of p){const R=ae.edgeThickness+a()*(Bt-2*ae.edgeThickness),I=ae.edgeThickness+a()*(Bt-2*ae.edgeThickness),P=w.r,k=P*(.6+a()*.8);for(let F=0;F<Bt;F++)for(let B=0;B<Bt;B++){if(!c(B,F)||d[F*Bt+B])continue;const X=Math.hypot((B+.5-R)/P,(F+.5-I)/k);if(X>=1)continue;const G=Math.min(w.levels,Math.floor((1-X)*w.levels)+1),K=this.blocks[F][B];K.height=Math.max(K.height,G)}}for(let w=0,R=!0;R&&w<60;w++){R=!1;for(let I=0;I<Bt;I++)for(let P=0;P<Bt;P++){let k=1/0;for(let F=-1;F<=1;F++)for(let B=-1;B<=1;B++){const X=P+B,G=I+F;(B||F)&&X>=0&&G>=0&&X<Bt&&G<Bt&&(k=Math.min(k,this.blocks[G][X].height))}this.blocks[I][P].height>k+1&&(this.blocks[I][P].height=k+1,R=!0)}}this.levels=new Float32Array(Bt*Bt);for(let w=0;w<Bt;w++)for(let R=0;R<Bt;R++)this.levels[w*Bt+R]=this.blocks[w][R].height;for(let w=0;w<Bt;w++)for(let R=0;R<Bt;R++){const I=this.blocks[w][R];if(I.terrain!=="grass")continue;const P=o(R*.3,w*.3),k=o(R*.45+40,w*.45+40);I.terrain=k>.68?"meadow":P>.62?"lightGrass":P<.36?"darkGrass":"grass"}let x=0;for(let w=0;w<Bt;w++)for(let R=0;R<Bt;R++)c(R,w)&&x++;const m=Math.floor((1-ae.openFraction)*x),g=new Set,M=(w,R)=>Math.floor(R/de)*Bt+Math.floor(w/de),_=(w,R)=>g.has(M(w,R))||g.size<m,y=w=>{this.obstacles.push(w),g.add(M(w.x,w.y))},A=(w,R,I,P)=>{if(this.beyond(w,R)>-I-30)return!1;for(const X of this.pools)if(Math.hypot(w-X.x,R-X.y)<X.r+I+20)return!1;if(Math.hypot(w-Ge/2,R-$e/2)<ae.spawnClearRadius+I||this.blocks[Math.floor(R/de)][Math.floor(w/de)].terrain==="ruin")return!1;for(const X of this.obstacles)if(Xs(X,w,R)<I+P)return!1;for(const X of this.pads){const G=Math.max(0,Math.min(X.distance+260,(w-X.x)*X.dx+(R-X.y)*X.dy));if(Math.hypot(w-X.x-X.dx*G,R-X.y-X.dy*G)<I+110)return!1}const F=this.cliffs.index(w,R);if(this.cliffs.kind[F]>ln||this.cliffs.perch[F])return!1;const B=this.cliffs.at(w,R);for(let X=0;X<8;X++){const G=X/8*Math.PI*2;if(Math.abs(this.cliffs.at(w+Math.cos(G)*(I+65),R+Math.sin(G)*(I+65))-B)>1)return!1}return!0};for(const w of this.ruins)a()<ae.ruinTowers.chance?this.buildTowerRuin(w,a,y):this.buildRuin(w,a,y);this.findHighSpots(),this.addSpecials(a,l,A,_,y);const T=n.flora==="cactus"?.55:n.flora==="dead"?.85:1,v=n.flora==="cactus"?.5:1,S=(w,R,I)=>{const P=(230+a()*120)*I*T,k=this.terrainHeight(w,R);return{kind:"tree",x:w,y:R,r:(13+a()*5)*I,hx:0,hy:0,base:k,top:k+P,trunk:P*.22,canopy:(50+a()*22)*I*v,shade:Math.floor(a()*3)}};for(let w=0,R=0;w<n.groves&&R<900;R++){const I=he+a()*(Ge-2*he),P=he+a()*($e-2*he);if(!A(I,P,30,120)||!_(I,P))continue;w++;const k=Math.round(l(ae.trees.groveSize));for(let F=0,B=0;F<k&&B<60;B++){const X=a()*Math.PI*2,G=(60+a()*170)*1.4,K=I+Math.cos(X)*G,tt=P+Math.sin(X)*G;!A(K,tt,26,100)||!_(K,tt)||(y(S(K,tt,(.9+a()*.35)*lo)),F++)}}for(let w=0,R=0;w<n.boulders&&R<1800;R++){const I=he+a()*(Ge-2*he),P=he+a()*($e-2*he),k=(30+a()*26)*ql;if(!A(I,P,k,90)||!_(I,P))continue;const F=this.terrainHeight(I,P);y({kind:"boulder",x:I,y:P,r:k,hx:0,hy:0,base:F,top:F+50+a()*45*ql,trunk:0,canopy:0,shade:Math.floor(a()*4)}),w++}for(let w=0,R=0;w<n.trees&&R<3e3;R++){const I=he+a()*(Ge-2*he),P=he+a()*($e-2*he);!A(I,P,22,110)||!_(I,P)||(y(S(I,P,(.95+a()*.5)*lo)),w++)}this.reindex(),this.pruneUnreachable();for(const w of this.obstacles)this.blocks[Math.floor(w.y/de)][Math.floor(w.x/de)].objects.push(w);const D=(w,R)=>{this.forest.push({x:w,y:R,base:this.terrainHeight(w,R),height:(220+a()*180)*lo,canopy:(55+a()*30)*lo*.85,shade:Math.floor(a()*3)})};for(let w=0;n.arena>0&&w<620;w++){const R=a()*Math.PI*2,I=n.arena+40+(w<260?a()*90:100+a()*900);D(Ge/2+Math.cos(R)*I,$e/2+Math.sin(R)*I)}for(let w=0;n.arena===0&&w<Ge;w+=75)for(const R of[0,1,2,3]){const I=he-10-a()*50,P=w+(a()-.5)*40;R===0?D(P,I):R===1?D(P,$e-I):D(R===2?I:Ge-I,P)}for(let w=0;w<Bt;w++)for(let R=0;R<Bt;R++)if(!(this.blocks[w][R].terrain!=="forest"||n.arena>0))for(let I=0;I<ae.trees.edgeTreesPerBlock;I++)D((R+a())*de,(w+a())*de);const L=(w,R,I)=>{if(this.beyond(w,R)>0)return!1;for(const P of this.pools)if(Math.hypot(w-P.x,R-P.y)<P.r+I)return!1;this.grid.query(w,R,I+this.maxExtent,this.near);for(const P of this.near)if(Xs(P,w,R)<I)return!1;return!0};for(let w=0,R=0;w<n.smallRocks&&R<n.smallRocks*(n.arena>0?40:4);R++){const I=w%4===0&&this.ruins.length?r(this.ruins):null,P=I?I.x+(a()-.5)*560*qe:he+a()*(Ge-2*he),k=I?I.y+(a()-.5)*560*qe:he+a()*($e-2*he),F=(I?5+a()*12:4+a()*9)*ql;L(P,k,F)&&(this.pebbles.push({x:P,y:k,z:this.terrainHeight(P,k),size:F,shade:Math.floor(a()*4)}),w++)}for(let w=0;this.flowers.length<n.flowers&&w<4e3;w++){const R=he+a()*(Ge-2*he),I=he+a()*($e-2*he);if(this.blocks[Math.floor(I/de)][Math.floor(R/de)].terrain!=="meadow"&&a()<.7)continue;const k=[Math.floor(a()*i.flowers.length),Math.floor(a()*i.flowers.length)],F=14+Math.floor(a()*26);for(let B=0;B<F&&this.flowers.length<n.flowers;B++){const X=a()*Math.PI*2,G=Math.sqrt(a())*110,K=R+Math.cos(X)*G,tt=I+Math.sin(X)*G;L(K,tt,6)&&this.flowers.push({x:K,y:tt,z:this.terrainHeight(K,tt),size:3.5+a()*2.5,shade:a()<.75?k[0]:k[1]})}}for(let w=0;this.tufts.length<n.tufts&&w<n.tufts*3;w++){let R=he+a()*(Ge-2*he),I=he+a()*($e-2*he);if(a()<.5&&this.tufts.length){const k=this.tufts[Math.floor(a()*this.tufts.length)];R=k.x+(a()-.5)*90,I=k.y+(a()-.5)*90}!L(R,I,8)||this.blocks[Math.floor(I/de)][Math.floor(R/de)].terrain==="ruin"&&a()<.6||this.tufts.push({x:R,y:I,z:this.terrainHeight(R,I),size:12+a()*12,shade:Math.floor(a()*3)})}}buildRuin(t,e,n){const i=Math.floor(e()*4),a=this.terrainHeight(t.x,t.y),r=(p,x,m,g,M,_,y)=>{const[A,T]=wa(i,x*qe,m*qe),[v,S]=i%2?[M*qe,g*qe]:[g*qe,M*qe];n({kind:p,x:t.x+A,y:t.y+T,r:_*qe,hx:v,hy:S,base:a,top:a+y*qe,trunk:0,canopy:0,shade:Math.floor(e()*4)})},l=140+e()*40,o=100+e()*30,c=13;t.hw=(l+60)*qe,t.hd=(o+60)*qe;const h=[[-l,-o,l,-o,!0],[-l,o,l,o,!0],[-l,-o,-l,o,!1],[l,-o,l,o,!1]];for(const[p,x,m,g,M]of h){const _=M?m-p:g-x,y=Math.max(3,Math.round(_/62)),A=_/y,T=1+Math.floor(e()*(y-2));for(let v=0;v<y;v++){if(v===T||v===T+1||e()<.25)continue;const S=-_/2+(v+.5)*A,D=45+e()*80;M?r("wall",S,x,A/2+(v===0||v===y-1?c:0),c,0,D):r("wall",p,S,c,A/2,0,D)}}const u=o+75;for(let p=0;p<5;p++)e()<.2||r("pillar",-150+p*75,u,0,0,16,e()<.4?50+e()*30:120+e()*60);r("column",-20+e()*60,u+55,60,16,0,30);const f=-o-95,d=-60+e()*120;r("archPillar",d-60,f,20,20,0,150+e()*20),r("archPillar",d+60,f,20,20,0,55+e()*25),r("lintel",d+10,f-55,75,17,0,32)}addPlateaus(t,e,n){const i=this.stage.map,a=It*2,r=this.ruins.map(o=>({x0:o.x-620,y0:o.y-620,x1:o.x+620,y1:o.y+620}));for(const o of n){const c=o.r*.8*de;r.push({x0:o.x*de-c,y0:o.y*de-c,x1:o.x*de+c,y1:o.y*de+c})}let l=0;for(let o=0;o<6e3&&l<i.pyramids+i.plateaus;o++){const c=l-i.pyramids,{cells:h,pad:u}=c<0?{cells:j_(ae.pyramids.rings,ae.pyramids.step),pad:null}:b_(t,c<i.tiered,this.pads.length<i.pads),f=Math.floor(t()*4),d=Math.floor(t()*_e),p=Math.floor(t()*_e),x={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0},m=(y,A,T)=>{const[v,S]=wa(f,y,A);x.x0=Math.min(x.x0,d*It+v-T),x.y0=Math.min(x.y0,p*It+S-T),x.x1=Math.max(x.x1,d*It+v+T),x.y1=Math.max(x.y1,p*It+S+T)};for(const y of h)m((y.i+.5)*It,(y.j+.5)*It,It/2);u&&m(u.x,u.y,80);const g=he+It*1.5;if(x.x0<g||x.y0<g||x.x1>Ge-g||x.y1>$e-g)continue;const M=Math.max(x.x0,Math.min(Ge/2,x.x1))-Ge/2,_=Math.max(x.y0,Math.min($e/2,x.y1))-$e/2;if(!(Math.hypot(M,_)<ae.valleyRadius)&&!r.some(y=>x.x0<y.x1+a&&x.x1>y.x0-a&&x.y0<y.y1+a&&x.y1>y.y0-a)){if(r.push(x),l++,this.plateauCount++,this.cliffs.place(h,d,p,f),u){const[y,A]=wa(f,u.x,u.y),[T,v]=wa(f,-1,0);this.pads.push({x:d*It+y,y:p*It+A,z:0,dx:T,dy:v,rise:u.rise,distance:u.distance})}for(let y=Math.floor(x.y0/de-.5);y<=Math.floor(x.y1/de-.5)+1;y++)for(let A=Math.floor(x.x0/de-.5);A<=Math.floor(x.x1/de-.5)+1;A++)A>=0&&y>=0&&A<Bt&&y<Bt&&(e[y*Bt+A]=1)}}}buildTowerRuin(t,e,n){const i=Math.floor(e()*4),a=ae.ruinTowers.height,r=Math.round(t.x/It),l=Math.round(t.y/It);t.x=r*It,t.y=l*It,t.hw=t.hd=330*qe;const o=!0,c=[];for(let p=-2;p<0;p++)for(let x=-2;x<0;x++)c.push({i:x,j:p,kind:ln,lo:a,hi:a,stone:o});const h=Bc(a);for(let p=0;p<h;p++)c.push({i:h-1-p,j:-2,kind:Ts,lo:a*p/h,hi:a*(p+1)/h,stone:o});const u=a+ae.plateaus.perchHeight;c.push({i:-2,j:-2,kind:ln,lo:u,hi:u,stone:o,perch:!0}),this.cliffs.place(c,r,l,i);const f=(p,x,m,g,M,_,y,A)=>{const[T,v]=wa(i,x*qe,m*qe),[S,D]=i%2?[M*qe,g*qe]:[g*qe,M*qe];n({kind:p,x:t.x+T,y:t.y+v,r:_*qe,hx:S,hy:D,base:y,top:A,trunk:0,canopy:0,shade:Math.floor(e()*4),raised:y>0})},d=a-10;f("wall",-180,130,24,130,0,0,d),f("archPillar",-180,284,28,24,0,0,d),f("archPillar",100,284,28,24,0,0,d),f("lintel",-40,284,112,24,0,d-36,d),f("pillar",205,284,0,0,27,0,d*.66),f("pillar",300,250,0,0,27,0,d*.33);for(const[p,x,m,g]of[[230,40,45,13],[330,110,13,40],[90,120,13,34]])e()<.75&&f("wall",p,x,m,g,0,0,45+e()*45);f("column",30,190,55,15,0,0,30)}addSpecials(t,e,n,i,a){const r=this.stage.map,l=(h,u,f,d,p,x,m)=>{const g=this.terrainHeight(u,f),M={kind:h,x:u,y:f,r:x,hx:d,hy:p,base:g,top:g+m,trunk:0,canopy:0,shade:Math.floor(t()*4)};return a(M),M},o=()=>[he+t()*(Ge-2*he),he+t()*($e-2*he)],c=(h,u,f,d)=>{const p=this.terrainHeight(h,u);for(let x=0;x<8;x++){const m=x/8*Math.PI*2;if(Math.abs(this.terrainHeight(h+Math.cos(m)*f,u+Math.sin(m)*f)-p)>d)return!1}return!0};for(let h=0;this.pools.length<r.oases&&h<6e3;h++){const[u,f]=o(),d=260+t()*160;if(!c(u,f,d,1)||!c(u,f,d*.5,1)||!n(u,f,d,160))continue;const p=7+Math.floor(t()*4);for(let x=0;x<p;x++){const m=(x+t()*.6)/p*Math.PI*2,g=d+60+t()*90,M=u+Math.cos(m)*g,_=f+Math.sin(m)*g;if(!n(M,_,20,90))continue;const y=300+t()*130,A=l("tree",M,_,0,0,16,y);A.palm=!0,A.trunk=y*.8,A.canopy=120}this.pools.push({x:u,y:f,r:d})}for(let h=0,u=0;h<r.crypts&&u<4e3;u++){const[f,d]=o();if(!c(f,d,150,14)||!n(f,d,150,110)||!i(f,d))continue;const p=t()<.5;l("crypt",f,d,p?105:80,p?80:105,0,150+t()*40),this.lamps.push({x:f+(p?0:130),y:d+(p?130:0),z:this.terrainHeight(f,d),size:1,shade:0}),h++}for(let h=0,u=0;h<r.plots&&u<4e3;u++){const[f,d]=o();if(!c(f,d,300,40)||!n(f,d,60,200)||!i(f,d))continue;const p=t()<.5,x=Math.round(e({min:3,max:5})),m=Math.round(e({min:2,max:4}));for(let g=0;g<m;g++)for(let M=0;M<x;M++){if(t()<.16)continue;const _=(M-(x-1)/2)*165+(t()-.5)*16,y=(g-(m-1)/2)*215+(t()-.5)*16,A=f+(p?y:_),T=d+(p?_:y);n(A,T,30,70)&&(t()<.12?l("coffin",A,T,p?52:22,p?22:52,0,30):l("grave",A,T,p?9:30,p?30:9,0,66+t()*34))}for(const g of[-1,1]){const M=f+g*(p?m*107+30:x*83+30),_=d+g*40;this.beyond(M,_)<-100&&this.lamps.push({x:M,y:_,z:this.terrainHeight(M,_),size:1,shade:0})}h++}for(let h=0;h<r.pillars;h++){const u=(h+.5)/r.pillars*Math.PI*2,f=r.arena*(h%2?.5:.76);l("pillar",Ge/2+Math.cos(u)*f,$e/2+Math.sin(u)*f,0,0,52,h%3===2?130:330+t()*90)}}findHighSpots(){const t=this.cliffs;for(let e=0;e<_e;e++)for(let n=0;n<_e;n++){const i=e*_e+n;t.kind[i]===ln&&this.highSpots.push({x:(n+.5)*It,y:(e+.5)*It,z:t.lo[i],perch:t.perch[i]===1})}for(let e=0;e<Bt;e++)for(let n=0;n<Bt;n++){if(this.blocks[e][n].height<3)continue;const i=(n+.5)*de,a=(e+.5)*de;this.highSpots.push({x:i,y:a,z:this.terrainHeight(i,a),perch:!1})}}reindex(){this.grid.rebuild(this.obstacles),this.maxExtent=1;for(const t of this.obstacles)this.maxExtent=Math.max(this.maxExtent,t.r,Math.hypot(t.hx,t.hy))}pruneUnreachable(){for(let t=0;t<5;t++){const e=new zd(this),n=e.walkableFrom(Ge/2,$e/2),i=[];for(let r=0;r<n.length;r++){if(n[r]||e.blocked[r])continue;const l=(r%e.cols+.5)*e.cell,o=(Math.floor(r/e.cols)+.5)*e.cell;this.beyond(l,o)>0||e.height[r]>this.terrainHeight(l,o)+1||this.cliffs.isPerch(l,o)||i.push([l,o])}if(!i.length)return;const a=this.obstacles.length;if(this.obstacles=this.obstacles.filter(r=>!i.some(([l,o])=>Xs(r,l,o)<90)),this.pruned+=a-this.obstacles.length,this.reindex(),this.obstacles.length===a)return}}terrainHeight(t,e){return Math.max(this.hillHeight(t,e),this.cliffs.at(t,e))}hillHeight(t,e){const n=t/de-.5,i=e/de-.5,a=Math.floor(n),r=Math.floor(i),l=vf(n-a),o=vf(i-r),c=this.levels,h=(d,p)=>c[(p<0?0:p>=Bt?Bt-1:p)*Bt+(d<0?0:d>=Bt?Bt-1:d)],u=h(a,r)+(h(a+1,r)-h(a,r))*l,f=h(a,r+1)+(h(a+1,r+1)-h(a,r+1))*l;return(u+(f-u)*o)*J_}inForest(t,e,n){return this.beyond(t,e)>-n}beyond(t,e){const n=this.stage.map.arena;return n>0?Math.hypot(t-Ge/2,e-$e/2)-n:Math.max(he-t,he-e,t-(Ge-he),e-($e-he))}heightAt(t,e,n=Number.MAX_VALUE){let i=this.terrainHeight(t,e);this.grid.query(t,e,this.maxExtent,this.near);for(const a of this.near)a.top>i&&!Mf(a,n)&&Xs(a,t,e)<=0&&(i=a.top);return i}support(t,e,n,i,a){const r=i+a;let l=this.terrainHeight(t,e);l=Math.max(l,this.cliffs.ledge(t,e,n,r,(o,c)=>Math.max(this.cliffs.extend(t,e,o,c),this.hillHeight(o,c)))),this.grid.query(t,e,n+this.maxExtent,this.near);for(const o of this.near)o.top>l&&o.top<=r&&Xs(o,t,e)<n&&(l=o.top);return l}wall(t,e,n,i,a){if(this.inForest(t,e,n))return!0;const r=i+a;if(this.hillHeight(t,e)>r||this.cliffs.above(t,e,n,r))return!0;this.grid.query(t,e,n+this.maxExtent,this.near);for(const l of this.near)if(l.top>r&&!Mf(l,i)&&Xs(l,t,e)<n)return!0;return!1}solidAt(t,e,n,i){const a=this.terrainHeight(t,e);if(n<a)return!0;if(this.inForest(t,e,0))return n<a+ae.forestHeight;this.grid.query(t,e,i+this.maxExtent,this.near);for(const r of this.near)if(n<r.top&&n>r.base-10&&Xs(r,t,e)<i)return!0;return!1}raycast(t,e,n,i,a,r){return this.segment(t,n,e,i,r,a)}lineOfSight(t,e,n,i,a,r){return this.segment(t,e,n,i,a,r)>=.999}segment(t,e,n,i,a,r){let l=1;const o=i-t,c=a-e,h=r-n,u=Math.hypot(o,c);this.grid.query((t+i)/2,(e+a)/2,u/2+this.maxExtent,this.near);for(const d of this.near){const p=d.r>0?d.r:d.hx,x=d.r>0?d.r:d.hy;let m=0,g=l,M=!0;if(d.r>0){const _=t-d.x,y=e-d.y,A=o*o+c*c,T=_*_+y*y-d.r*d.r;if(A<1e-9)M=T<=0;else{const v=_*o+y*c,S=v*v-A*T;if(S<0)M=!1;else{const D=Math.sqrt(S);m=Math.max(m,(-v-D)/A),g=Math.min(g,(-v+D)/A),m>g&&(M=!1)}}}for(let _=d.r>0?2:0;_<3&&M;_++){const y=_===0?t:_===1?e:n,A=_===0?o:_===1?c:h,T=_===0?d.x-p:_===1?d.y-x:d.base-10,v=_===0?d.x+p:_===1?d.y+x:d.top;if(Math.abs(A)<1e-9){(y<T||y>v)&&(M=!1);continue}let S=(T-y)/A,D=(v-y)/A;S>D&&([S,D]=[D,S]),m=Math.max(m,S),g=Math.min(g,D),m>g&&(M=!1)}M&&m<l&&(l=m)}const f=Math.max(1,Math.ceil(Math.max(u,Math.abs(h))/14));for(let d=1;d<=f;d++){const p=d/f;if(p>=l)break;const x=t+o*p,m=e+c*p,g=n+h*p,M=this.terrainHeight(x,m);if(g<M-1||this.inForest(x,m,0)&&g<M+ae.forestHeight){let _=p-1/f,y=p;for(let A=0;A<5;A++){const T=(_+y)/2,v=t+o*T,S=e+c*T,D=n+h*T,L=this.terrainHeight(v,S);D<L-1||this.inForest(v,S,0)&&D<L+ae.forestHeight?y=T:_=T}l=_;break}}return l}}function _f(){return new Gc(Math.floor(Math.random()*1e9))}function j_(s,t){const e=s*2+1,n=[];for(let i=0;i<e;i++)for(let a=0;a<e;a++){const r=Math.min(a,i,e-1-a,e-1-i);if(!(r<s&&(a===s||i===s))){n.push({i:a,j:i,kind:ln,lo:t*Math.min(s,r+1),hi:t*Math.min(s,r+1),stone:!0});continue}const o=a===s?i<s?wh:Zo:a<s?ys:Ts;n.push({i:a,j:i,kind:o,lo:t*r,hi:t*(r+1),stone:!0})}return n}class $d{constructor(){b(this,"buf",new ArrayBuffer(65536));b(this,"v",new DataView(this.buf));b(this,"n",0)}room(t){if(this.n+t>this.buf.byteLength){const n=new ArrayBuffer(this.buf.byteLength*2);new Uint8Array(n).set(new Uint8Array(this.buf)),this.buf=n,this.v=new DataView(n)}const e=this.n;return this.n+=t,e}reset(){return this.n=0,this}u8(t){this.v.setUint8(this.room(1),Math.max(0,Math.min(255,Math.round(t))))}u16(t){this.v.setUint16(this.room(2),Math.max(0,Math.min(65535,Math.round(t))))}i16(t){this.v.setInt16(this.room(2),Math.max(-32768,Math.min(32767,Math.round(t))))}u32(t){this.v.setUint32(this.room(4),t)}f32(t){this.v.setFloat32(this.room(4),t)}angle(t){this.v.setUint8(this.room(1),Math.round(t/(Math.PI*2)*256)&255)}list(t,e,n){const i=Math.min(t.length,e);this.u16(i);for(let a=0;a<i;a++)n(t[a])}done(){return this.buf.slice(0,this.n)}}class qd{constructor(t){b(this,"v");b(this,"n",0);this.v=new DataView(t)}at(t){const e=this.n;return this.n+=t,e}u8(){return this.v.getUint8(this.at(1))}u16(){return this.v.getUint16(this.at(2))}i16(){return this.v.getInt16(this.at(2))}u32(){return this.v.getUint32(this.at(4))}f32(){const t=this.v.getFloat32(this.at(4));return Number.isFinite(t)?t:0}angle(){return this.v.getUint8(this.at(1))/256*Math.PI*2}list(t){const e=this.u16();for(let n=0;n<e;n++)t()}}class or{constructor(){b(this,"x0",0);b(this,"y0",0);b(this,"z0",0);b(this,"x1",0);b(this,"y1",0);b(this,"z1",0);b(this,"t",1)}to(t,e,n,i){const a=Math.abs(e-t.x)+Math.abs(n-t.y)>400;this.x0=a?e:t.x,this.y0=a?n:t.y,this.z0=a?i:t.z,this.x1=e,this.y1=n,this.z1=i,this.t=0}step(t,e,n){this.t>=1||(this.t=Math.min(1,this.t+e/n),t.x=this.x0+(this.x1-this.x0)*this.t,t.y=this.y0+(this.y1-this.y0)*this.t,t.z=this.z0+(this.z1-this.z0)*this.t)}}const Yd=(s,t)=>Math.atan2(Math.sin(t-s),Math.cos(t-s)),yf=Y.thirdPerson.coop,Zd=5,Oo=65535/Qn,Kd=8,Bi=4,Jd=["move","windup","dash","recover","fuse","blink"],Qd=["arrow","boomerang","wisp","axe","knife","fireball","ice","flask","tornado","wave","slug"],Oi={down:1,busy:2,grounded:4,sliding:8,breath:16,attack:32},qs={flash:8,poison:16,slow:32,leaping:64,rising:128,climbing:256},ty=s=>Math.atan2(Math.sin(s),Math.cos(s)),ey=new $d;function ny(s,t,e){const n=ey.reset(),i=s.focusOf(t).player,a=c=>(c.x-i.x)**2+(c.y-i.y)**2<yf.viewRange**2,r=c=>{n.u16(c.x*Oo),n.u16(c.y*Oo),n.i16(c.z*Kd)},l=c=>{n.i16(c.vx*Bi),n.i16(c.vy*Bi),n.i16(c.vz*Bi)};n.u32(e),n.f32(s.time),n.f32(s.freezeTime),n.list(s.units,yf.maxPlayers,c=>{const h=c.player,u=c.weapon("torch"),f=Oi;n.u8(c.id),n.u8((c.down?f.down:0)|(c.busy?f.busy:0)|(c.grounded?f.grounded:0)|(c.sliding?f.sliding:0)|(u!=null&&u.active?f.breath:0)|(c.attack>.5?f.attack:0)),n.f32(h.x),n.f32(h.y),n.f32(c.pz),n.i16(c.pvz*Bi),n.i16(ty(c.heading)*1e4),n.f32(h.hp),n.u8(h.invuln*50),n.u8(h.invisTime*25),n.u8(c.revive*255),n.angle((u==null?void 0:u.aim)??0)}),n.list(s.enemies.filter(c=>!c.dead&&(En(c.kind)||a(c))),65535,c=>{const h=qs;n.u16(c.id&65535),n.u8($o.indexOf(c.kind)),r(c),n.angle(c.phase==="windup"?Math.atan2(c.dirX,c.dirY):c.heading),n.u16(Jd.indexOf(c.phase)|(c.flash>0?h.flash:0)|(c.poisonTime>0?h.poison:0)|(c.slowTime>0||c.chill>0?h.slow:0)|(c.leaping?h.leaping:0)|(c.rising>0?h.rising:0)|(c.climbing?h.climbing:0)),n.u8((c.phase==="move"?c.fireTimer:c.phaseTimer)*50)}),n.list(s.bullets.filter(a),500,c=>{n.u8(Qd.indexOf(c.kind)),r(c),l(c),n.u8((c.size??1)*40)}),n.list(s.shots.filter(a),600,c=>{r(c),l(c),n.u8(c.r*4)}),n.list(s.gems.filter(a),Y.xp.maxGemsOnField,c=>{n.u16(c.id),r(c),n.u8(c.value)}),n.list(s.loot.coins.filter(a),Y.gold.maxOnField,c=>{n.u16(c.id),r(c),n.u8(c.value)});const o=s.units.flatMap(c=>c.weapons.flatMap(h=>h instanceof Na?h.runes.map(u=>({u:c,r:u})):[]));return n.list(o,192,({u:c,r:h})=>{n.u8(c.id),r(h),n.u16(h.t*100)}),n.done()}const pn=s=>Math.round(s*1e3)/1e3;function bf(s){const t=s.boss&&!s.boss.dead?s.boss:null;return{kills:s.kills,threat:s.threatLevel,hordeLeft:pn(s.hordeLeft),stageTime:pn(s.run.time),altar:s.run.altar&&[Od.indexOf(s.run.altar.phase),pn(s.run.altar.age)],boss:t&&{id:t.id&65535,hp:Math.round(t.hp),max:Math.round(t.maxHp)},units:s.units.map(e=>{const n=e.player;return{id:e.id,level:n.level,xp:pn(n.xp),xpToNext:n.xpToNext,shield:pn(n.shield),gold:pn(n.gold),stats:Object.fromEntries(Object.entries(n.stats).map(([i,a])=>[i,pn(a)])),augments:[...n.augments].map(([i,a])=>[i,a.level,pn(a.bonus)]),items:[...n.items],weapons:e.weapons.map(i=>[i.id,i.level,Math.round(i.damageDone),i.kills,Math.round(i.currentDps(s.time)),pn(i.acquiredAt),Object.values(i.stats).map(pn)]),extra:{...e.extra},taken:[...e.taken],chestsOpened:e.chestsOpened,buffs:[pn(n.rageTime),pn(n.doubleXpTime),pn(n.overdriveTime),pn(n.speedBoostTime)]}}),medkits:s.loot.medkits.map(e=>({x:e.x,y:e.y,z:e.z,life:pn(e.life),dead:!1})),crates:s.loot.crates.map(e=>({x:e.x,y:e.y,z:e.z,floor:e.floor,dead:!1})),powerups:s.loot.powerups.map(e=>({kind:e.kind,x:e.x,y:e.y,z:e.z,life:pn(e.life),dead:!1})),opened:s.loot.chests.flatMap((e,n)=>e.opened?[n]:[]),shrines:s.shrines.list.map(e=>e.done?-1:pn(e.charge))}}function iy(s,t,e){const n=s.run.altar;return{stage:s.world.stage.index,next:e,altar:n&&[n.x,n.y,n.z],seed:s.world.seed,check:jd(s.world),you:t,team:s.units.map(i=>({id:i.id,name:i.name,hero:i.hero.id})),chests:s.loot.chests.map(i=>[i.x,i.y,i.z]),shrines:s.shrines.list.map(i=>[i.x,i.y,i.z,i.color])}}function jd(s){let t=7;const e=90;for(let n=0;n<e*e;n++){const i=s.heightAt((n%e+.5)*Qn/e,(Math.floor(n/e)+.5)*Qn/e);t=Math.imul(t,31)+Math.round(i/4)|0}return t}function sy(s,t){const e=s.player;e.level=t.level,e.xp=t.xp,e.xpToNext=t.xpToNext,e.shield=t.shield,e.gold=t.gold,Object.assign(e.stats,t.stats),e.augments=new Map(t.augments.map(([n,i,a])=>[n,{level:i,bonus:a}])),e.items=new Map(t.items),[e.rageTime,e.doubleXpTime,e.overdriveTime,e.speedBoostTime]=t.buffs,s.extra={...t.extra},s.taken=new Map(t.taken),s.chestsOpened=t.chestsOpened;for(const[n,i,a,r,l,o,c]of t.weapons){let h=s.weapon(n);h||(h=Xd(n),h.owner=s,s.weapons.push(h)),h.level=i,Object.keys(h.stats).forEach((u,f)=>h.stats[u]=c[f]),h.damageDone=a,h.kills=r,h.hostDps=l,h.acquiredAt=o}}const co=Y.thirdPerson.coop,ay=.25,ry=25e3,ho=1500,oy=new Set(["horde","bossWarning","nuke","powerup","reaper","portal"]);function Sf(s,t){return String(s??"").replace(/[^\p{L}\p{N} _.'-]/gu,"").trim().slice(0,12)||t}const zo=s=>Ei.find(t=>t.id===s)??Ei[0];class Eh{constructor(t,e,n){b(this,"role","host");b(this,"phase","lobby");b(this,"guests",[]);b(this,"sim",null);b(this,"seq",0);b(this,"snapTimer",0);b(this,"stateTimer",0);b(this,"loadTimer");b(this,"shown",new WeakSet);this.room=t,this.me=e,this.on=n}static async open(t,e,n){const i=[];let a=null;const r=await kv(l=>a?a.greet(l):i.push(l));return a=new Eh(r,{id:0,name:Sf(t,"Player 1"),hero:e},n),i.forEach(l=>a.greet(l)),a}get code(){return this.room.code}get team(){return[this.me,...this.guests].map(({id:t,name:e,hero:n})=>({id:t,name:e,hero:n}))}leave(){clearTimeout(this.loadTimer),this.toAll({t:"end"}),setTimeout(()=>this.room.leave(),200),this.guests=[]}greet(t){const e=n=>{t.send({t:"refuse",why:n}),setTimeout(()=>t.close(),500)};t.onMessage=n=>{if(n.t!=="hello")return;if(n.v!==Zd)return e("You and the host have different versions of the game. Reload the page and try again.");if(this.phase!=="lobby")return e("That game has already started. Ask the host to go back to hero select.");if(this.guests.length+1>=co.maxPlayers)return e("That room is full.");let i=1;for(;this.guests.some(r=>r.id===i);)i++;const a={id:i,name:Sf(n.name,`Player ${i+1}`),hero:zo(n.hero),link:t,ready:!1,seq:0,glide:new or,at:{x:0,y:0,z:0},heading:0,events:[]};this.guests.push(a),this.guests.sort((r,l)=>r.id-l.id),t.onMessage=r=>this.message(a,r),t.onFast=r=>this.moved(a,r),t.onClose=()=>this.gone(a),this.lobby()}}gone(t){var n;const e=this.guests.indexOf(t);e<0||(this.guests.splice(e,1),(n=this.sim)==null||n.removeUnit(t.id),this.on.left(t.name),this.phase==="loading"&&this.checkReady(),this.lobby())}lobby(){const t=this.team.map(e=>({id:e.id,name:e.name,hero:e.hero.id}));for(const e of this.guests)e.link.send({t:"lobby",you:e.id,phase:this.phase,players:t});this.on.changed()}setHero(t){this.me.hero=t,this.lobby()}toLobby(){this.phase="lobby",this.sim=null,this.lobby()}begin(t,e=!1){this.sim=t,this.phase="loading",this.seq=0,this.snapTimer=0,this.stateTimer=0;for(const n of this.guests){n.ready=!1,n.seq=0,n.events=[],n.glide=new or;const i=this.unit(n);i&&(n.at={x:i.player.x,y:i.player.y,z:i.pz},n.heading=i.heading),n.link.send({t:"start",...iy(t,n.id,e)})}clearTimeout(this.loadTimer),this.loadTimer=setTimeout(()=>this.go(),ry),this.checkReady()}checkReady(){this.guests.every(t=>t.ready)&&this.go()}go(){this.phase==="loading"&&(clearTimeout(this.loadTimer),this.phase="running",this.toAll({t:"go"}),this.on.go())}over(t){!this.sim||this.phase!=="running"||(this.phase="over",this.toAll({t:"state",s:bf(this.sim)}),this.toAll({t:"over",time:this.sim.time,won:t}))}unit(t){var e;return(e=this.sim)==null?void 0:e.units.find(n=>n.id===t.id)}toAll(t){for(const e of this.guests)e.link.send(t)}message(t,e){e.t==="hero"&&this.phase==="lobby"?(t.hero=zo(e.hero),this.lobby()):e.t==="ready"&&(t.ready=!0,this.phase==="loading"&&this.checkReady());const n=this.sim,i=this.unit(t);!n||!i||this.phase!=="running"||(e.t==="use"&&n.as(i,()=>n.interact()),e.n===i.choices.serial&&(e.t==="pick"?n.as(i,()=>i.choices.pick(Number(e.i),n)):e.t==="reroll"&&n.as(i,()=>i.choices.reroll())&&this.showCards(i)))}moved(t,e){const n=this.unit(t);if(!(!n||this.phase!=="running"))try{const i=new qd(e),a=i.u32();if(a<=t.seq)return;t.seq=a;const r=Math.max(0,Math.min(Qn,i.f32())),l=Math.max(0,Math.min(Qn,i.f32())),o=Math.max(-1e3,Math.min(6e3,i.f32())),c=i.i16()/Bi,h=i.i16()/1e4,u=i.u8(),f=i.f32(),d=i.f32(),p=i.f32();if(n.down)return;t.glide.to(t.at,r,l,o),t.heading=h,n.pvz=c,n.moving=(u&1)!==0,n.grounded=(u&Oi.grounded)!==0,n.sliding=(u&Oi.sliding)!==0,n.player.facingX=Math.sin(h),n.player.facingY=Math.cos(h),n.view.yaw=f,n.view.pitch=d,n.view.halfFov=p}catch{}}beforeStep(t){for(const e of this.guests){const n=this.unit(e);n&&(e.glide.step(e.at,t,1.3/co.inputRate),n.player.x=e.at.x,n.player.y=e.at.y,n.pz=e.at.z,n.heading+=Yd(n.heading,e.heading)*Math.min(1,t*14))}}afterSteps(t){const e=this.sim;if(!(!e||this.phase!=="running")){if(this.collectEffects(e),this.snapTimer-=t,this.snapTimer<=0){this.snapTimer=Math.max(0,this.snapTimer+1/co.snapshotRate),this.seq++;for(const n of this.guests){const i=this.unit(n);i&&(n.link.sendFast(ny(e,i,this.seq)),n.events.length>0&&n.link.send({t:"ev",l:n.events}),n.events=[])}}this.stateTimer-=t,this.stateTimer<=0&&(this.stateTimer=ay,this.toAll({t:"state",s:bf(e)}))}}showCards(t){const e=this.guests.find(a=>a.id===t.id),n=t.choices;if(!e||!n.current)return;const i=n.cards.map(({title:a,tag:r,desc:l,lines:o,color:c,rarity:h,icon:u,augment:f})=>({title:a,tag:r,desc:l,lines:o,color:c,rarity:h??"",...u&&{icon:u},...f&&{augment:f}}));e.link.send({t:"cards",n:n.serial,title:n.current.title,color:n.current.color,cards:i,rerolls:n.rerolls})}cardsDone(t){var e;this.stateTimer=0,(e=this.guests.find(n=>n.id===t.id))==null||e.link.send({t:"picked"})}tellNear(t,e,n,i){for(const a of this.guests){const r=this.unit(a);if(!r||!this.sim)continue;const l=this.sim.focusOf(r).player;(l.x-t)**2+(l.y-e)**2<n*n&&a.events.push(i)}}unitAt(t){var e,n;return((n=(e=this.sim)==null?void 0:e.units.find(i=>i.id===t))==null?void 0:n.player)??{x:0,y:0}}collectEffects(t){const e=a=>a.filter(r=>this.shown.has(r)?!1:(this.shown.add(r),!0)),n=Math.round,i=co.viewRange;for(const a of e(t.rings))this.tellNear(a.x,a.y,i,["r",n(a.x),n(a.y),n(a.z),n(a.maxR)]);for(const a of e(t.bolts))this.tellNear(a.points[0],a.points[1],i,["z",a.size,...a.points.map(n)]);for(const a of e(t.blasts))this.tellNear(a.x,a.y,i,["x",n(a.x),n(a.y),n(a.z),n(a.r),a.kind]);for(const a of e(t.zones))this.tellNear(a.x,a.y,i,["q",a.kind,n(a.x),n(a.y),n(a.z),n(a.r),a.delay,a.life,a.hostile?1:0]);for(const a of e(t.slashes))this.tellNear(this.unitAt(a.unit).x,this.unitAt(a.unit).y,i,["w",a.unit,a.angle,a.half,n(a.r),a.dir,a.kind]);for(const a of e(t.beams))this.tellNear(a.x0,a.y0,i,["m",n(a.x0),n(a.y0),n(a.z0),n(a.x1),n(a.y1),n(a.z1),a.width])}route(t,e){const n=()=>e().me===e().local,i=a=>{var r;(r=this.guests.find(l=>l.id===e().me.id))==null||r.events.push(a)};return{...t,sound:(a,r,l)=>{if(r===void 0||l===void 0){const c=oy.has(a);if((c||n())&&t.sound(a),c)for(const h of this.guests)h.events.push(["s",a]);else n()||i(["s",a]);return}const o=e().focusOf(e().local).player;(o.x-r)**2+(o.y-l)**2<ho*ho&&t.sound(a,r,l);for(const c of this.guests){const h=this.unit(c);if(!h||c.events.length>150)continue;const u=e().focusOf(h).player;(u.x-r)**2+(u.y-l)**2<ho*ho&&c.events.push(["s",a,Math.round(r),Math.round(l)])}},damage:(a,r,l,o)=>{var c;n()?(c=t.damage)==null||c.call(t,a,r,l,o):i(["d",a.id&65535,Math.round(a.x),Math.round(a.y),Math.round(a.z+a.r*2+10),Math.round(r*10)/10,o?2:l?1:0])},playerHurt:a=>{n()?t.playerHurt(a):i(["h",a])},banner:(a,r,l,o)=>{var c;if((!o||n())&&((c=t.banner)==null||c.call(t,a,r,l)),o)n()||i(["b",a,r,l]);else for(const h of this.guests)h.events.push(["b",a,r,l])}}}}const tp=Y.thirdPerson,uo=1.25/tp.coop.snapshotRate;class ly{constructor(t){b(this,"seq",0);b(this,"enemies",new Map);b(this,"gems",new Map);b(this,"coins",new Map);b(this,"unitGlides",new Map);b(this,"boss",null);this.sim=t}step(t,e,n,i,a){const r=this.sim,l=r.local;r.time+=t,r.run.time+=t,r.run.altar&&(r.run.altar.age+=t),r.freezeTime=Math.max(0,r.freezeTime-t),r.moveLocal(t,e,n,i,a),r.shrines.locate(l),r.run.locate(l),r.loot.findChest(l);for(const c of r.units){const h=c.player;h.invuln=Math.max(0,h.invuln-t);const u=this.unitGlides.get(c.id);c!==l&&u&&(u.glide.step(u.at,t,uo),h.x=u.at.x,h.y=u.at.y,c.pz=u.at.z,c.heading+=Yd(c.heading,u.heading)*Math.min(1,t*14)),r.me=c;for(const f of c.weapons)if(f instanceof yh||f instanceof bh)f.place(t,r);else if(f instanceof Sh)f.shape(r);else if(f instanceof Na)for(const d of f.runes)d.t+=t}r.me=l;for(const c of this.enemies.values())c.glide.step(c,t,uo),c.fireTimer=Math.max(0,c.fireTimer-t),c.phaseTimer=Math.max(0,c.phaseTimer-t),c.flash>0&&(c.flash-=t),c.rising=Math.max(.001,c.rising-t)*+(c.rising>0);for(const c of this.gems.values())c.glide.step(c,t,uo);for(const c of this.coins.values())c.glide.step(c,t,uo);for(const c of[r.bullets,r.shots])for(const h of c)h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t;for(const c of r.rings)c.age+=t;const o=Y.weapons.pulse;r.rings=r.rings.filter(c=>c.age<o.expandTime+o.fadeTime);for(const c of r.shrines.list)c.done&&(c.doneAge+=t);for(const c of[...r.loot.medkits,...r.loot.powerups])c.life-=t;r.ageEffects(t)}input(t,e){const n=this.sim.local,i=Oi;return t.reset(),t.u32(e),t.f32(n.player.x),t.f32(n.player.y),t.f32(n.pz),t.i16(n.pvz*Bi),t.i16(Math.atan2(Math.sin(n.heading),Math.cos(n.heading))*1e4),t.u8((n.moving?1:0)|(n.grounded?i.grounded:0)|(n.sliding?i.sliding:0)),t.f32(n.view.yaw),t.f32(n.view.pitch),t.f32(n.view.halfFov),t.done()}snapshot(t){var u;const e=this.sim,n=new qd(t),i=n.u32();if(i<=this.seq)return;this.seq=i;const a=n.f32();Math.abs(a-e.time)>.25?e.time=a:e.time+=(a-e.time)*.1,e.freezeTime=n.f32();const r=()=>({x:n.u16()/Oo,y:n.u16()/Oo,z:n.i16()/Kd}),l=()=>({vx:n.i16()/Bi,vy:n.i16()/Bi,vz:n.i16()/Bi});n.list(()=>{const f=n.u8(),d=e.units.find(L=>L.id===f),p=n.u8(),x=n.f32(),m=n.f32(),g=n.f32(),M=n.i16()/Bi,_=n.i16()/1e4,y=n.f32(),A=n.u8()/50,T=n.u8()/25,v=n.u8()/255,S=n.angle();if(!d)return;d.down=(p&Oi.down)!==0,d.busy=(p&Oi.busy)!==0,d.player.hp=y,d.player.invuln=A,d.player.invisTime=T,d.revive=v,p&Oi.attack&&d.attack<.4&&(d.attack=1);const D=d.weapon("torch");D&&(D.active=(p&Oi.breath)!==0,D.aim=S),d!==e.local&&(d.grounded=(p&Oi.grounded)!==0,d.sliding=(p&Oi.sliding)!==0,d.pvz=M,this.moveUnit(d,x,m,g,_))}),n.list(()=>{const f=n.u16(),d=$o[n.u8()]??"runner",p=r(),x=n.angle(),m=n.u16(),g=n.u8()/50;let M=this.enemies.get(f);!M||M.kind!==d?(M=Object.assign(e.makeEnemy(d,p.x,p.y,p.z),{id:f,glide:new or,seen:0}),this.enemies.set(f,M)):M.glide.to(M,p.x,p.y,p.z),M.seen=i,M.phase=Jd[m&7]??"move",M.heading=x,M.dirX=Math.sin(x),M.dirY=Math.cos(x),M.fireTimer=g,M.phaseTimer=g,M.speed=be[d].speed*e.scale.speed,M.flash=m&qs.flash?Y.feel.hitFlashTime:0,M.poisonTime=m&qs.poison?1:0,M.slowTime=m&qs.slow?1:0,M.leaping=(m&qs.leaping)!==0,M.climbing=(m&qs.climbing)!==0,m&qs.rising?M.rising<=0&&(M.rising=tp.pursuit.riseTime):M.rising=0});for(const[f,d]of this.enemies)d.seen!==i&&this.enemies.delete(f);e.enemies=[...this.enemies.values()],this.findBoss(),e.bullets.length=0;const o=e.local.weapons[0];n.list(()=>{const f=Qd[n.u8()]??"arrow";e.bullets.push({kind:f,...r(),...l(),size:n.u8()/40,r:4,damage:0,crit:!1,pierce:0,life:1,knockback:0,hit:[],source:o,dead:!1})}),e.shots.length=0,n.list(()=>{e.shots.push({...r(),...l(),r:n.u8()/4,damage:0,life:1,dead:!1})});const c=(f,d)=>{n.list(()=>{const p=n.u16(),x=r(),m=n.u8(),g=f.get(p);g?(g.glide.to(g,x.x,x.y,x.z),g.seen=i):f.set(p,Object.assign(d(p,x,m),{glide:new or,seen:i}))});for(const[p,x]of f)x.seen!==i&&f.delete(p);return[...f.values()]},h=(f,d,p)=>({id:f,...d,vz:0,value:p,magnet:!1,speed:0,dead:!1});e.gems=c(this.gems,h),e.loot.coins=c(this.coins,h);for(const f of e.units)(u=f.weapon("mine"))==null||u.runes.splice(0);n.list(()=>{var m;const f=n.u8(),d=r(),p=n.u16()/100,x=(m=e.units.find(g=>g.id===f))==null?void 0:m.weapon("mine");x==null||x.runes.push({...d,t:p,dead:!1})})}moveUnit(t,e,n,i,a){let r=this.unitGlides.get(t.id);r||(r={glide:new or,at:{x:e,y:n,z:i},heading:a},this.unitGlides.set(t.id,r)),r.glide.to(r.at,e,n,i),r.heading=a}state(t){const e=this.sim;e.kills=t.kills,e.threatLevel=t.threat,e.hordeLeft=t.hordeLeft,Math.abs(e.run.time-t.stageTime)>.25&&(e.run.time=t.stageTime),t.altar&&e.run.altar&&(e.run.altar.phase=Od[t.altar[0]]??"idle",e.run.altar.age=t.altar[1]),this.boss=t.boss,this.findBoss();for(const n of t.units){const i=e.units.find(a=>a.id===n.id);i&&sy(i,n)}for(const n of[...e.units])t.units.some(i=>i.id===n.id)||e.removeUnit(n.id);e.loot.medkits=t.medkits,e.loot.crates=t.crates,e.loot.powerups=t.powerups;for(const n of t.opened)e.loot.chests[n]&&(e.loot.chests[n].opened=!0);t.shrines.forEach((n,i)=>{const a=e.shrines.list[i];a&&(a.done=n<0,a.charge=n<0?1:n)})}findBoss(){const t=this.boss,e=t?this.enemies.get(t.id):void 0;this.sim.boss=e??null,!(!t||!e)&&(e.hp=t.hp,e.maxHp=t.max)}}const cy=Y.thirdPerson.coop;class Th{constructor(t,e,n){b(this,"role","guest");b(this,"phase","lobby");b(this,"team",[]);b(this,"myId",-1);b(this,"replica",null);b(this,"sim",null);b(this,"writer",new $d);b(this,"seq",0);b(this,"inputTimer",0);b(this,"serial",-1);b(this,"done",!1);this.room=t,this.link=e,this.on=n}static async join(t,e,n,i){const{room:a,link:r}=await Nv(t),l=new Th(a,r,i);return await new Promise((o,c)=>{const h=setTimeout(()=>c(new Error("The host did not answer.")),1e4);r.onMessage=u=>{clearTimeout(h),u.t==="lobby"?(l.message(u),o()):c(new Error(typeof u.why=="string"?u.why:"The host turned you away."))},r.onClose=()=>c(new Error("The connection was lost.")),r.send({t:"hello",v:Zd,name:e,hero:n.id})}).catch(o=>{throw a.leave(),o}),r.onMessage=o=>l.message(o),r.onFast=o=>{var c;if(l.phase==="running")try{(c=l.replica)==null||c.snapshot(o)}catch(h){if(!(h instanceof RangeError))throw h}},r.onClose=()=>l.end("The connection to the host was lost."),l}get code(){return this.room.code}leave(){this.done=!0,this.link.close(),this.room.leave()}end(t){this.done||(this.leave(),this.on.lost(t))}setHero(t){this.link.send({t:"hero",hero:t.id})}ready(t){this.sim=t,this.replica=new ly(t),this.seq=0,this.link.send({t:"ready"})}step(t,e,n,i,a){var r;(r=this.replica)==null||r.step(t,e,n,i,a)}afterSteps(t){!this.replica||this.phase!=="running"||(this.inputTimer-=t,!(this.inputTimer>0)&&(this.inputTimer=Math.max(0,this.inputTimer+1/cy.inputRate),this.link.sendFast(this.replica.input(this.writer,++this.seq))))}use(){this.link.send({t:"use"})}pick(t){this.link.send({t:"pick",i:t,n:this.serial})}reroll(){this.link.send({t:"reroll",n:this.serial})}message(t){var e;switch(t.t){case"lobby":{this.myId=Number(t.you),this.team=t.players.map(i=>({id:i.id,name:String(i.name),hero:zo(i.hero)}));const n=t.phase==="lobby";n&&(this.phase="lobby"),this.on.changed(n);break}case"start":this.phase="loading",this.on.start(t);break;case"go":if(!this.replica)break;this.phase="running",this.on.go();break;case"state":(e=this.replica)==null||e.state(t.s);break;case"ev":for(const n of t.l)this.event(n);break;case"cards":this.serial=Number(t.n),this.on.cards(String(t.title),String(t.color),t.cards,Number(t.rerolls));break;case"picked":this.on.picked();break;case"over":this.phase="over",this.sim&&(this.sim.time=Number(t.time)),this.on.over(t.won===!0);break;case"end":this.end("The host closed the room.");break}}event(t){const e=this.sim;if(!e)return;const[n,...i]=t,a=i;switch(n){case"s":this.on.sound(i[0],i[1],i[2]);break;case"d":this.on.damage(a[0],a[1],a[2],a[3],a[4],a[5]===2?"dot":a[5]===1?"crit":"normal");break;case"h":this.on.hurt(a[0]);break;case"b":this.on.banner(String(i[0]),a[1],i[2]);break;case"r":e.rings.push({x:a[0],y:a[1],z:a[2],maxR:a[3],age:0,hit:new Set,damage:0,crit:!1,source:e.local.weapons[0]});break;case"z":e.bolts.push({size:a[0],points:a.slice(1),age:0});break;case"x":e.blasts.push({x:a[0],y:a[1],z:a[2],r:a[3],age:0,kind:i[4]});break;case"q":e.zones.push({kind:i[0],x:a[1],y:a[2],z:a[3],r:a[4],delay:a[5],life:a[6],hostile:a[7]===1,age:0,damage:0,every:0,tick:0,knockback:0,source:null});break;case"w":e.slashes.push({unit:a[0],angle:a[1],half:a[2],r:a[3],dir:a[4],kind:i[5],age:0});break;case"m":e.beams.push({x0:a[0],y0:a[1],z0:a[2],x1:a[3],y1:a[4],z1:a[5],width:a[6],age:0});break}}}function hy(s,t=33){const e=URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), ${t})`],{type:"text/javascript"}));let n=null;document.addEventListener("visibilitychange",()=>{document.hidden&&!n?(n=new Worker(e),n.onmessage=s):document.hidden||(n==null||n.terminate(),n=null)})}const uy=Y.thirdPerson.coop,fy={x:0,y:0};class dy{constructor(t,e){b(this,"input");b(this,"renderer");b(this,"hud");b(this,"numbers");b(this,"sfx",new pp);b(this,"sim");b(this,"hero",Sv());b(this,"map");b(this,"state","menu");b(this,"coopMode",!1);b(this,"backdrop",null);b(this,"coop",null);b(this,"connecting",!1);b(this,"travelling",!1);b(this,"dealt",null);b(this,"hurtFlash",0);b(this,"lastFrame",0);b(this,"perf",{frames:0,time:0,workMs:0,text:""});b(this,"listener",{x:0,y:0,screenW:1,screenX:()=>.5});b(this,"frame",t=>{const e=performance.now(),n=this.advance(t),i=this.running;this.renderer.draw(this.sim,i?n:0,t/1e3);const a=i&&this.state!=="choosing";this.numbers.draw(this.renderer.camera,i?n:0,Wn.damageNumbers&&a),Wn.damageNumbers||this.numbers.clear(),this.trackPerf(n,performance.now()-e),this.hud.update(this.sim,this.hurtFlash,this.perf.text),this.hud.team.update(this.sim,this.renderer.camera,a),requestAnimationFrame(this.frame)});this.renderer=new K_(t),this.input=new Kv(this.renderer.renderer.domElement),this.hud=new $v(e,this.input),this.numbers=new Yv(e),this.hud.onHero=i=>this.pickHero(i),this.hud.onHost=i=>void this.host(i),this.hud.onJoin=(i,a)=>void this.join(i,a),this.hud.onLeave=()=>this.leaveRoom(""),this.hud.onPlay=i=>{this.sound("select"),this.openHeroes(i)},this.hud.onMenu=()=>this.toMenu(),window.addEventListener("pagehide",()=>{var i;return(i=this.coop)==null?void 0:i.leave()}),hy(()=>{var i;((i=this.coop)==null?void 0:i.phase)==="running"&&this.advance(performance.now())}),window.addEventListener("resize",()=>this.renderer.resize()),bo(i=>{this.renderer.applySettings(i),this.sfx.setVolume(i.masterVolume,i.muted)}),this.input.onLockChange=i=>{!i&&this.state==="playing"&&this.setState("paused")},this.newRun(),this.hud.setLobby(null),this.toMenu();const n=kd(new URLSearchParams(location.search).get("join")??"");n.length===Ra&&(this.openHeroes(!0),this.hud.setCode(n),this.join(n,Td()))}start(){requestAnimationFrame(this.frame)}toMenu(){this.coop||this.connecting||(this.state!=="menu"&&this.state!=="start"&&this.newRun(),this.hud.setRecords(rs.load("records")),this.setState("menu"))}openHeroes(t){this.coopMode=t,this.hud.setCoopMode(t),this.setState("start")}updateBackdrop(){const t=this.state==="menu"||this.state==="start";t&&this.backdrop!==this.sim?(this.backdrop=this.sim,this.renderer.setMenuShot(Qv(this.sim,this.map))):!t&&this.backdrop&&(this.backdrop===this.sim&&jv(this.sim),this.backdrop=null,this.renderer.setMenuShot(null))}pickHero(t){var e;this.state!=="start"||t===this.hero||(this.hero=t,wv(t),this.sound("select"),this.newRun(this.map),this.updateBackdrop(),(e=this.coop)==null||e.setHero(t))}newRun(t=_f(),e,n=0){var l,o,c;this.map=t,this.travelling=!1,this.hud.curtain(null),this.hud.markHero(this.hero),this.renderer.setWorld(t),this.hud.setSeed(t.seed),(l=this.numbers)==null||l.clear();const i=!!e&&((o=this.coop)==null?void 0:o.role)==="guest",a={sound:(h,u,f)=>this.sound(h,u,f),damage:(h,u,f,d)=>this.numbers.add(h.id,h.x,h.y,h.z+h.r*2+10,u,d?"dot":f?"crit":"normal"),playerHurt:h=>{const u=this.sim.player;this.numbers.add(-1,u.x,u.y,this.sim.pz+95,h,"player"),this.hurtFlash=Y.render.hurtFlashTime,this.sound("hurt")},levelsGained:h=>{for(let u=0;u<h;u++)this.sim.me.choices.push("LEVEL UP","#9ad25a",()=>bp(this.sim));r.sound("levelUp")},banner:(h,u,f)=>this.hud.banner(h,u,this.sim.time,f),crate:h=>{const u=h===Y.crates.bossFloor;this.sim.me.choices.push(u?"BOSS CACHE":"SUPPLY CRATE",Y.rarity.colors[h],()=>Sp(this.sim,h)),r.sound("crate")},shrine:h=>{this.sim.me.choices.push("SHRINE",h,()=>wp(this.sim))},chest:()=>{this.sim.me.choices.push("ITEM CHEST","#f2c14e",()=>Ap(this.sim)),r.sound("chest")}},r=e&&((c=this.coop)==null?void 0:c.role)==="host"?this.coop.route(a,()=>this.sim):a;this.sim=new F2(r,t,this.hero,e,n,i),this.dealt=null,this.hurtFlash=0,this.hud.clearBanner(),this.renderer.resetCamera()}setState(t){this.state=t,this.updateBackdrop(),t==="paused"&&this.hud.fillBuild(this.sim),this.hud.show(t==="playing"||t==="waiting"?null:t==="paused"?"pause":t==="choosing"?"choice":t),t==="playing"?this.input.lockPointer():this.input.unlockPointer()}get running(){return this.travelling?!1:this.coop?this.coop.phase==="running"&&this.state!=="menu"&&this.state!=="start"&&this.state!=="gameover":this.state==="playing"}advance(t){const e=this.lastFrame?Math.max(0,Math.min((t-this.lastFrame)/1e3,Y.sim.maxFrameDt)):0;if(this.lastFrame=t,this.input.update(e),this.handleActions(),!this.running||e<=0)return e;const n=Math.ceil(e/Y.sim.maxStep),i=this.state==="playing";i&&this.renderer.turn(this.input.look.x,this.input.look.y);const a=i&&this.input.pressed("jump"),r=i&&Y.thirdPerson.movement.holdToHop&&this.input.down("jump"),l=i&&this.input.pressed("slide"),o=i?this.input.move:fy,c=this.coop;Object.assign(this.sim.view,this.renderer.viewInfo());for(let h=0;h<n&&this.running;h++){const u=a&&h===0||r&&this.sim.grounded;if((c==null?void 0:c.role)==="guest")c.step(e/n,o,this.renderer.yaw,u,l&&h===0);else if(c==null||c.beforeStep(e/n),this.sim.step(e/n,o,this.renderer.yaw,u,l&&h===0),this.sim.over)this.gameOver(!1);else if(this.sim.run.finished)this.gameOver(!0);else if(this.sim.run.leaving){this.nextStage();break}}return(c==null?void 0:c.role)==="host"?this.dealCards(e):!c&&this.state==="playing"&&this.openNextChoice(),this.running&&(c==null||c.afterSteps(e)),this.hurtFlash=Math.max(0,this.hurtFlash-e),e}handleActions(){var e,n,i;const t=this.input;switch(t.pressed("fullscreen")&&py(),t.pressed("mute")&&mr({muted:!Wn.muted}),t.pressed("toggleFps")&&mr({showFps:!Wn.showFps}),this.state){case"menu":this.hud.menuInput((t.pressed("down")?1:0)-(t.pressed("up")?1:0),t.pressed("confirm"),t.pressed("back"));break;case"start":if(t.pressed("back"))this.toMenu();else if(t.pressed("confirm")){if(this.connecting)break;((e=this.coop)==null?void 0:e.role)==="host"?this.startCoop(this.coop):!this.coop&&!this.coopMode&&this.setState("playing")}else if(t.pressed("prev")||t.pressed("next")){const a=Ei.length;this.pickHero(Ei[(Ei.indexOf(this.hero)+(t.pressed("next")?1:a-1))%a])}break;case"playing":t.pressed("pause")?this.setState("paused"):t.pressed("interact")&&(((n=this.coop)==null?void 0:n.role)==="guest"?this.coop.use():this.sim.interact());break;case"paused":(t.pressed("pause")||t.pressed("confirm"))&&this.setState("playing");break;case"choosing":{const a=t.pressed("choose1")?0:t.pressed("choose2")?1:t.pressed("choose3")?2:-1,r=this.coop;if((r==null?void 0:r.role)==="guest"){if(!this.dealt)break;a>=0&&a<this.dealt.cards.length?(r.pick(a),this.sound("select"),this.dealt=null,this.setState("playing")):t.pressed("reroll")&&this.dealt.rerolls>0&&r.reroll();break}const l=this.sim.local.choices;a>=0&&l.pick(a,this.sim)?(this.sound("select"),(r||!this.openNextChoice())&&this.setState("playing")):t.pressed("reroll")&&l.reroll()&&(this.sound("select"),this.showChoice());break}case"gameover":if(((i=this.coop)==null?void 0:i.role)==="guest")break;if(this.coop){t.pressed("confirm")?this.startCoop(this.coop):t.pressed("heroes")&&(this.coop.toLobby(),this.newRun(),this.setState("start"));break}t.pressed("confirm")?(this.newRun(),this.setState("playing")):t.pressed("heroes")?(this.newRun(),this.openHeroes(!1)):t.pressed("pause")&&this.toMenu();break}}showChoice(){const t=this.sim.local.choices;t.current&&this.hud.showCards(t.current.title,t.current.color,t.cards,t.rerolls)}openNextChoice(){return this.sim.local.choices.next(this.sim)?(this.setState("choosing"),this.showChoice(),!0):!1}dealCards(t){const e=this.coop;if((e==null?void 0:e.role)!=="host")return;const n=this.sim;for(const i of n.units)n.as(i,()=>{const a=i.choices,r=i===n.local;a.current&&(a.age+=t,a.age>uy.pickSeconds&&a.pick(Math.floor(Math.random()*a.cards.length),n)),!a.current&&(i.busy&&(i.busy=!1,i.player.invuln=Math.max(i.player.invuln,.7),r&&this.state==="choosing"?this.setState("playing"):r||e.cardsDone(i)),!(r&&this.state!=="playing"||!a.next(n))&&(i.busy=!0,r?(this.setState("choosing"),this.showChoice()):e.showCards(i)))})}async host(t){this.coop||this.connecting||(Uc(t.trim()),await this.connect("Opening a room...",async()=>{const e=await Eh.open(t,this.hero,{changed:()=>this.showLobby(),go:()=>{this.hud.curtain(null),this.sim.run.stage.index>0?this.hud.banner(this.sim.run.stage.name,3,this.sim.time,"#f2c14e"):this.hud.clearBanner(),this.setState("playing")},left:n=>{var i;((i=this.coop)==null?void 0:i.phase)==="running"&&this.hud.banner(`${n.toUpperCase()} LEFT`,2.5,this.sim.time,"#ffb04a")}});this.coop=e}))}async join(t,e){this.coop||this.connecting||(Uc(e.trim()),await this.connect(`Joining room ${t}...`,async()=>{this.coop=await Th.join(t,e,this.hero,{changed:n=>{n&&this.coop&&this.state!=="start"&&this.setState("start"),this.showLobby()},start:n=>{if(!n.next)return this.joinRun(n);this.hud.curtain(Ca[n.stage].name),setTimeout(()=>this.joinRun(n),450)},go:()=>{this.hud.curtain(null),this.sim.run.stage.index>0?this.hud.banner(this.sim.run.stage.name,3,this.sim.time,"#f2c14e"):this.hud.clearBanner(),this.setState("playing"),this.input.locked||this.hud.banner("CLICK TO LOOK AROUND",4,this.sim.time,"#f2c14e")},cards:(n,i,a,r)=>{this.dealt={cards:a,rerolls:r},this.setState("choosing"),this.hud.showCards(n,i,a,r)},picked:()=>{this.dealt=null,this.state==="choosing"&&this.setState("playing")},over:n=>this.gameOver(n),lost:n=>this.leaveRoom(n),sound:(n,i,a)=>this.sound(n,i,a),damage:(n,i,a,r,l,o)=>this.numbers.add(n,i,a,r,l,o),hurt:n=>this.sim.hooks.playerHurt(n),banner:(n,i,a)=>this.hud.banner(n,i,this.sim.time,a)})}))}async connect(t,e){this.connecting=!0,this.hud.setConnecting(!0),this.hud.setCoopStatus(t);try{await e(),this.showLobby()}catch(n){this.hud.setCoopStatus(n instanceof Error?n.message:"The connection failed. Try again.",!0)}finally{this.connecting=!1,this.hud.setConnecting(!1)}}showLobby(){const t=this.coop;if(!t)return;const e=t.role==="host"?0:t.myId;this.hud.setLobby({code:t.code,host:t.role==="host",players:t.team.map(n=>({id:n.id,name:n.name,hero:n.hero.name,you:n.id===e}))})}leaveRoom(t){var n;const e=t===""&&this.state!=="start";(n=this.coop)==null||n.leave(),this.coop=null,this.hud.setLobby(null),this.hud.setCoopStatus(t,t!==""),this.newRun(),this.openHeroes(!0),e&&this.toMenu()}startCoop(t){this.newRun(_f(),t.team),this.setState("waiting"),this.hud.banner("WAITING FOR PLAYERS",60,this.sim.time,"#f2c14e"),t.begin(this.sim)}joinRun(t){const e=this.coop;if((e==null?void 0:e.role)!=="guest")return;const n=new Gc(t.seed,Ca[t.stage]);if(jd(n)!==t.check){this.leaveRoom("Your browser built a different map than the host. Try the same browser as the host (Chrome or Edge).");return}t.next?this.arrive(n):this.newRun(n,t.team.map(i=>({id:i.id,name:i.name,hero:zo(i.hero)})),t.you),this.sim.run.altar=t.altar&&{x:t.altar[0],y:t.altar[1],z:t.altar[2],phase:"idle",age:0},this.sim.loot.chests=t.chests.map(([i,a,r])=>({x:i,y:a,z:r,opened:!1})),this.sim.shrines.list=t.shrines.map(([i,a,r,l])=>({x:i,y:a,z:r,color:l,charge:0,done:!1,doneAge:99})),this.setState("waiting"),t.next||this.hud.banner("WAITING FOR PLAYERS",60,this.sim.time,"#f2c14e"),e.ready(this.sim)}nextStage(){const t=Ca[this.sim.run.stage.index+1];this.travelling=!0,this.hud.clearBanner(),this.hud.curtain(t.name);const e=this.sim;setTimeout(()=>{var n;if(this.travelling=!1,this.sim!==e)return this.hud.curtain(null);this.arrive(new Gc(this.map.seed,t)),((n=this.coop)==null?void 0:n.role)==="host"?(this.state==="playing"&&this.setState("waiting"),this.coop.begin(e,!0)):this.hud.curtain(null)},450)}arrive(t){this.map=t,this.renderer.setWorld(t),this.sim.enterStage(t),this.numbers.clear(),this.renderer.resetCamera(),this.hud.banner(t.stage.name,3,this.sim.time,"#f2c14e"),this.lastFrame=0}gameOver(t){const e=this.sim,n=this.coop;if(this.dealt=null,this.hud.clearBanner(),n){n.role==="host"&&n.over(t),this.sound(t?"levelUp":"gameOver"),this.setState("gameover"),this.hud.showGameOver(e,null,!1,t);return}const i={bestTime:0,bestKills:0,bestLevel:0,runs:0,wins:0,...rs.load("records")},a=e.time>i.bestTime,r={bestTime:Math.max(i.bestTime,e.time),bestKills:Math.max(i.bestKills,e.kills),bestLevel:Math.max(i.bestLevel,e.player.level),runs:i.runs+1,wins:i.wins+(t?1:0)};rs.store("records",r),this.sound(t?"levelUp":"gameOver"),this.setState("gameover"),this.hud.showGameOver(e,r,a,t)}sound(t,e,n){const i=this.sim.focusOf(this.sim.local).player,a=this.renderer.rightVector();this.listener.x=i.x,this.listener.y=i.y,this.listener.screenX=(r,l)=>{const o=((r-i.x)*a.x+(l-i.y)*a.y)/500;return .5+.5*Math.max(-1,Math.min(1,o))},this.sfx.play(t,e,n,this.listener)}trackPerf(t,e){const n=this.perf;if(n.frames++,n.time+=t,n.workMs+=e,n.time>=.5){const i=this.renderer.stats();n.text=`${Math.round(n.frames/n.time)} fps  ${(n.workMs/n.frames).toFixed(1)} ms
${this.sim.enemies.length} enemies  ${i.calls} draws  ${(i.triangles/1e3).toFixed(0)}k tris`,n.frames=0,n.time=0,n.workMs=0}}}function py(){var s,t;document.fullscreenElement?document.exitFullscreen():(t=(s=document.documentElement).requestFullscreen)==null||t.call(s).catch(()=>{})}const my=new dy(document.getElementById("view"),document.getElementById("hud"));my.start();
