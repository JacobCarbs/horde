var ld=Object.defineProperty;var cd=(s,t,e)=>t in s?ld(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var w=(s,t,e)=>cd(s,typeof t!="symbol"?t+"":t,e);import{C as Z,R as Oi,w as Wa,n as hd,j as ud,W as Pu,k as fd,b as ul,i as Ca,d as dd,e as pd,P as md,c as Ui,f as Ka,p as gd,S as Lu,a as fs,l as xd}from"./augments-CG8PoGSp.js";const Sn={gun:{name:"Hunter's Bow",description:"Looses arrows at the nearest enemy.",color:"#e8b04a",stats:{damage:["Damage",""],cooldown:["Draw time","s"],projectiles:["Arrows",""],pierce:["Pierce",""],range:["Range",""]}},blade:{name:"Spirit Swords",description:"Enchanted swords circle you, cutting anything they touch.",color:"#9fd8ff",stats:{damage:["Damage",""],blades:["Swords",""],orbitRadius:["Orbit",""],rotationSpeed:["Spin",""]}},pulse:{name:"Earthshaker",description:"Stamp the ground: a shockwave hurts and throws back everything around you.",color:"#c98a4b",stats:{damage:["Damage",""],radius:["Radius",""],cooldown:["Interval","s"]}},arc:{name:"Storm Staff",description:"Lightning that leaps between nearby enemies.",color:"#fff08a",stats:{damage:["Damage",""],cooldown:["Interval","s"],chains:["Chains",""],chainRange:["Jump range",""]}},ricochet:{name:"Boomerang",description:"A spinning boomerang that bounces from enemy to enemy.",color:"#d9a05b",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],discs:["Boomerangs",""],bounces:["Bounces",""],range:["Range",""]}},mine:{name:"Rune Traps",description:"Leaves glowing runes where you stand. They burst when enemies step on them.",color:"#7fe3ff",stats:{damage:["Damage",""],radius:["Blast radius",""],cooldown:["Drop delay","s"],maxMines:["Max runes",""]}},rail:{name:"Sunbeam",description:"A beam of sunlight that burns through every enemy in a line.",color:"#ffe9a8",stats:{damage:["Damage",""],cooldown:["Interval","s"],beams:["Beams",""],length:["Length",""],width:["Width",""]}},drone:{name:"Wisps",description:"Little lights circle above you and shoot at nearby enemies.",color:"#b8ff8a",stats:{damage:["Damage",""],cooldown:["Fire delay","s"],drones:["Wisps",""],range:["Range",""]}},torch:{name:"Dragon's Breath",description:"A cone of fire that sweeps toward the nearest enemy.",color:"#ff7a2e",stats:{damage:["Damage",""],range:["Range",""],cone:["Cone","°"]}},singularity:{name:"Void Rift",description:"Tears open a rift that drags enemies in, grinds them down and collapses.",color:"#b478ff",stats:{damage:["Damage",""],collapseDamage:["Collapse",""],radius:["Radius",""],duration:["Duration","s"],cooldown:["Interval","s"]}},axe:{name:"War Axe",description:"Lobs a spinning axe over the front ranks. It cuts through everything it falls on.",color:"#d8dee8",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],axes:["Axes",""]}},knives:{name:"Knife Fan",description:"Throws knives out in every direction at once.",color:"#a9c3d6",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],knives:["Knives",""],pierce:["Pierce",""]}},fireball:{name:"Fireball",description:"A ball of fire that explodes on the first enemy it hits.",color:"#ff5a26",stats:{damage:["Damage",""],cooldown:["Interval","s"],balls:["Fireballs",""],radius:["Blast radius",""]}},ice:{name:"Frost Shards",description:"A close-range blast of ice that chills enemies, slowing them down.",color:"#8fe9ff",stats:{damage:["Damage",""],cooldown:["Interval","s"],shards:["Shards",""],pierce:["Pierce",""]}},meteor:{name:"Meteor",description:"Calls a burning rock down on the thickest part of the horde.",color:"#ff8a3a",stats:{damage:["Damage",""],cooldown:["Interval","s"],meteors:["Meteors",""],radius:["Blast radius",""]}},flask:{name:"Plague Flask",description:"Throws a flask that leaves a bubbling pool of poison.",color:"#8be04a",stats:{damage:["Damage",""],cooldown:["Throw delay","s"],flasks:["Flasks",""],radius:["Pool size",""],duration:["Duration","s"]}},tornado:{name:"Whirlwind",description:"A twister that hunts through the crowd and drags enemies along.",color:"#cfe6df",stats:{damage:["Damage",""],cooldown:["Interval","s"],tornadoes:["Whirlwinds",""],radius:["Size",""],duration:["Duration","s"]}},scythe:{name:"Soul Scythe",description:"A great scythe sweeps a wide arc at whatever is closest.",color:"#7dffc4",stats:{damage:["Damage",""],cooldown:["Interval","s"],sweeps:["Sweeps",""],range:["Reach",""],arc:["Arc","°"]}},spikes:{name:"Stone Spikes",description:"A line of rock spikes bursts out of the ground toward the nearest enemy.",color:"#c7a57a",stats:{damage:["Damage",""],cooldown:["Interval","s"],lines:["Lines",""],spikes:["Spikes",""]}},embers:{name:"Ember Boots",description:"The ground burns where you run.",color:"#ffb03a",stats:{damage:["Damage",""],radius:["Fire size",""],duration:["Burn time","s"]}}},eh=Z.thirdPerson.riftDamage,Iu=Z.weapons.singularity.levels.map(s=>({...s,damage:Math.round(s.damage*eh*10)/10,collapseDamage:Math.round(s.collapseDamage*eh)}));function Md(s){if(s==="singularity")return Iu;const t=Z.thirdPerson.extraWeapons;return s in t?t[s].levels:Z.weapons[s].levels}function Pa(s){return Sn[s]}function vd(s,t,e){const n=Md(s),i=n[t-1],a=n[e-1];if(t===e||!i||!a)return[];const r=[];for(const[o,[c,l]]of Object.entries(Pa(s).stats))i[o]!==a[o]&&r.push(`${c} ${i[o]}${l} → ${a[o]}${l}`);return r}const _d=new Set,fl=s=>s.toUpperCase();function yd(s){const t=[],e=Z.upgrades.ownedWeight;for(const i of s.weapons)i.level<Pu&&t.push({kind:"weapon",id:i.id,level:i.level,bonus:0,weight:e});if(s.weapons.length<Z.upgrades.maxWeapons)for(const i of Z.thirdPerson.weapons)s.weapon(i)||t.push({kind:"weapon",id:i,level:0,bonus:0,weight:1});const n=s.player.augments;for(const i of Z.augments.list){const a=n.get(i.id),r=(a==null?void 0:a.level)??0;a&&r<fd(i)?t.push({kind:"augment",id:i.id,level:r,bonus:a.bonus,weight:e}):r===0&&n.size<Z.augments.maxSlots&&t.push({kind:"augment",id:i.id,level:0,bonus:0,weight:1})}return t}function bd(s,t){const e=s.level+1,n=s.level===0?s.kind==="weapon"?"NEW WEAPON":"NEW":`LV ${s.level} → ${e}`;if(s.kind==="weapon"){const o=s.id,c=Pa(o),l=Z.rarity.weaponBonus[t],h=s.level===0?[]:vd(o,s.level,e);return l>0&&h.push(`+${Math.round(l*100)}% weapon damage`),{title:c.name,tag:n,desc:s.level===0?c.description:"",lines:h,color:Z.rarity.colors[t],rarity:fl(t),icon:o,apply:u=>{const f=u.weapon(o)??u.addWeapon(o);s.level>0&&(f.level=e),f.power+=l}}}const i=ul.get(s.id),a=i.rarityScales===!1?null:t,r=i.perLevel*(a?Z.rarity.augmentMult[a]:1);return{title:i.name,tag:s.level===0?"NEW AUGMENT":n,desc:i.desc??"",lines:s.level===0?[Ca(i,r)]:[`${Ca(i,s.bonus)} →`,Ca(i,s.bonus+r)],color:a?Z.rarity.colors[a]:i.color,rarity:a?fl(a):void 0,apply:o=>o.player.addAugmentLevel(i,r)}}function Du(s,t,e){const n=yd(s),i=[];for(;i.length<Z.upgrades.choices&&n.length>0;){const a=Wa(n);n.splice(n.indexOf(a),1),i.push(bd(a,ud(t,e)))}return i}function Sd(s){return Du(s,s.player.stats.luck,"common")}function wd(s,t){return Du(s,s.player.stats.luck+Z.crates.bonusLuck,t)}function Ed(s){return s.shrines.roll().map(t=>{const e=s.shrines.taken.get(t.id)??0;return{title:t.name,tag:e>0?`SHRINE · OWNED x${e}`:"SHRINE",desc:t.text(t.amount),lines:e>0?[`Total: ${t.text(t.amount*(e+1))}`]:[],color:t.color,apply:n=>n.shrines.grant(t,n)}})}const Td=["common","uncommon","rare","epic","legendary"];function Nu(s,t,e){const n=Oi[t].maxStacks;return hd.filter(i=>i.rarity===t&&!e.has(i.id)&&!_d.has(i.id)&&s.player.stacks(i.id)<n)}function Ad(s,t){var i;const e=s.player.stats.luck*Z.items.luckScale,n=Td.filter(a=>s.player.level>=Oi[a].minLevel&&Nu(s,a,t).length>0).map(a=>({r:a,weight:Math.max(0,Oi[a].weight+Oi[a].luckBonus*e)}));return n.length===0?null:((i=Wa(n))==null?void 0:i.r)??n[n.length-1].r}function Rd(s){const t=new Set,e=[];for(let n=0;n<Z.chests.choices;n++){const i=Ad(s,t);if(!i)break;const a=Nu(s,i,t),r=a[Math.floor(Math.random()*a.length)];t.add(r.id);const o=s.player.stacks(r.id),c=Oi[r.rarity];e.push({title:r.name,tag:o>0?`ITEM ${o+1}/${c.maxStacks}`:`ITEM · MAX ${c.maxStacks}`,desc:r.desc,lines:[],color:c.color,rarity:fl(r.rarity),apply:l=>l.addItem(r)})}return e}const oc='stroke="#140d06" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',hn=(s,t,e)=>`<path d="${s}" fill="none" stroke="#140d06" stroke-width="${e+3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${s}" fill="none" stroke="${t}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`,$t=(s,t)=>`<path d="${s}" fill="${t}" ${oc}/>`,be=(s,t)=>`<path d="${s}" fill="${t}"/>`,Ta=(s,t,e,n)=>`<circle cx="${s}" cy="${t}" r="${e}" fill="${n}" ${oc}/>`,So=(s,t,e,n)=>be(`M${s} ${t-e}L${s+e*.28} ${t-e*.28}L${s+e} ${t}L${s+e*.28} ${t+e*.28}L${s} ${t+e}L${s-e*.28} ${t+e*.28}L${s-e} ${t}L${s-e*.28} ${t-e*.28}Z`,n),ga=(s,t)=>`<g transform="rotate(${s} 24 24)">${t}</g>`,nh=(s,t)=>$t("M24 5L28 11V29H20V11Z",s)+be("M24 7.5L26.6 11.5V28H24Z",t)+$t("M15.5 29H32.5V33H15.5Z","#e2b64a")+$t("M22 33H26V40H22Z","#7a4a24")+Ta(24,41.5,2.4,"#e2b64a"),Cd={gun:ga(45,hn("M12 21C15 9 33 9 36 21","#a8672e",4)+hn("M12 21L24 34L36 21","#f4efe2",1)+hn("M24 35V10","#e9d9b0",2)+$t("M24 3L28.5 11H19.5Z","#dfe6ee")+$t("M24 33L28 37V42L24 38L20 42V37Z","#d9483b")),blade:ga(38,nh("#9fd8ff","#e6f6ff"))+ga(-38,nh("#c4e8ff","#ffffff")),pulse:ga(24,$t("M22 17H26V38H22Z","#8a5a2e")+$t("M12 6H36V18H12Z","#9aa3ae")+be("M13.5 7.5H34.5V11H13.5Z","#cfd6de")+$t("M12 10.5H16V18H12Z","#c9a35a")+$t("M32 6H36V18H32Z","#c9a35a"))+hn("M5 40L12 36L17 41L24 36.5L31 41.5L36 37L43 40","#ffb765",2.6),arc:hn("M10 42L24 20","#8a94a8",3.4)+$t("M26 6L32 13L27 21L20 15Z","#7ae4ff")+be("M26 8.5L29.4 12.8L25 15Z","#e2fbff")+$t("M36 14L28 27H34L29 41L43 23H36.5L41 14Z","#ffe14d"),ricochet:$t("M9 14C20 9 31 14 36 24C39 30 39 35 37 39L30 38C32 32 29 25 22 21.5C18 19.5 13 20 10 21Z","#c98644")+be("M11 15.6C20 12 29 16 33.6 24L31 26C27 19.4 19 16.6 11.4 18.8Z","#efc78c")+hn("M8 30C10 36 15 40 21 41","#ffe2b0",1.8)+hn("M30 7C35 8 39 11 41 15","#ffe2b0",1.8),mine:'<circle cx="24" cy="24" r="16.5" fill="#0d3040" stroke="#140d06" stroke-width="5"/><circle cx="24" cy="24" r="16.5" fill="none" stroke="#7fe3ff" stroke-width="2.6"/>'+hn("M24 12V36M24 12L33 20M24 24L15 17M24 30L32 27","#c9f5ff",2.6),rail:$t("M20 21L44 35L36 45L15 27Z","#ffd76a")+be("M20 23.5L41 36.5L38 40.5L18 26Z","#fff7d6")+[0,45,90,135,180,225,270,315].map(s=>`<g transform="rotate(${s} 16 16)">${hn("M16 5V2.8","#ffe9a8",2.2)}</g>`).join("")+Ta(16,16,8,"#ffc93a")+be("M12 13C13 11 15 10 17 10.4C14.8 11.4 13.2 13 12.8 15.4Z","#fff7d6"),drone:[[15,28,6.4],[31,32,5.2],[28,14,6]].map(([s,t,e])=>$t(`M${s-e} ${t}C${s-e} ${t-e*1.5} ${s-e*.2} ${t-e*1.4} ${s+e*.3} ${t-e*2}C${s+e*.5} ${t-e*1.2} ${s+e} ${t-e} ${s+e} ${t}A${e} ${e} 0 0 1 ${s-e} ${t}Z`,"#a8f078")+`<circle cx="${s}" cy="${t+.4}" r="${e*.52}" fill="#f4ffe6"/>`).join(""),torch:$t("M22 27C31 21 38 23 45 18C43 25 45 28 44 33C40 32 36 37 30 35C27 34 24 32 21 32Z","#ff7a2e")+be("M25 28.5C31 25 36 27 41 24C40 28 40 29 40 30C36 30 33 33 25 31Z","#ffe27a")+$t("M4 34C5 22 9 15 18 13L15 6L23 12C28 14 30 18 30 22L22 24L27 27L20 30C18 36 12 40 6 41Z","#3f9a4a")+be("M8 33C9 25 12 19 19 17C14 21 12 27 12 34Z","#7fd07a")+Ta(20,18.6,2,"#ffe14d"),singularity:`<circle cx="24" cy="24" r="17" fill="#2a1246" ${oc}/>`+hn("M24 9C34 9 40 17 38 25C36 33 27 37 20 33","#b478ff",3)+hn("M24 39C14 39 8 31 10 23C12 15 21 11 28 15","#7a9bff",3)+'<circle cx="24" cy="24" r="6.4" fill="#07020f" stroke="#e6ccff" stroke-width="1.8"/>'+So(37,9,3.6,"#e6ccff")+So(10,39,3,"#b9c8ff"),axe:ga(35,$t("M22 7H26V44H22Z","#8a5a2e")+$t("M22 10C15 5 8 8 6 12C8 17 8 20 6 25C9 29 16 30 22 25Z","#c3ccd8")+$t("M26 10C33 5 40 8 42 12C40 17 40 20 42 25C39 29 32 30 26 25Z","#c3ccd8")+be("M8 12.4C10 17 10 20 8 24.6C9 26.2 11 27 12.4 27.2C10.6 21 10.6 15 12.6 8.8C10.6 9.4 9 10.6 8 12.4Z","#ffffff")+be("M40 12.4C38 17 38 20 40 24.6C39 26.2 37 27 35.6 27.2C37.4 21 37.4 15 35.4 8.8C37.4 9.4 39 10.6 40 12.4Z","#ffffff")+$t("M20.5 14H27.5V21H20.5Z","#c9a35a")),knives:[-36,36,0].map(s=>`<g transform="rotate(${s} 24 46)">${$t("M24 4L28 12V25H20V12Z","#cfdce8")+be("M24 6.6L26.4 12.2V24H24Z","#ffffff")+$t("M18.5 25H29.5V28H18.5Z","#c9a35a")+$t("M22 28H26V37H22Z","#4a2f1a")}</g>`).join(""),fireball:$t("M43 5C36 8 34 5 28 9C30 5 27 4 25 5C20 9 9 15 8 27C7 36 13 42 22 41C33 40 36 31 38 24C39 25 41 24 41 22C39 18 42 12 43 5Z","#ff5a26")+be("M34 14C27 14 15 18 13 28C12 34 16 38 22 37.5C30 37 32 30 32 24C33 21 32 18 34 14Z","#ffa53a")+'<circle cx="21" cy="29" r="6.4" fill="#fff0a8"/>',ice:$t("M24 3L30 14L27 41H21L18 14Z","#8fe9ff")+be("M24 6L24 40H26L28.6 14.4Z","#e4fbff")+$t("M9 14L17 20L21 41H15L7 24Z","#5cc4ea")+be("M10 17L15.6 21L18.6 39.6L16.6 39.4Z","#c5f3ff")+$t("M39 14L31 20L27 41H33L41 24Z","#5cc4ea")+be("M38 17L32.4 21.4L29.4 39.6L31 39.4Z","#c5f3ff")+So(38,7,4,"#ffffff"),meteor:$t("M45 3L27 13L33 3L18 17C12 23 12 30 17 34C22 38 30 37 34 31L45 16L36 20Z","#ff8a3a")+be("M39 8L27 17L29 11.6L20 20L30 31L39 18.6L31 22.4Z","#ffe27a")+$t("M8 27L14 20L23 20L29 27L28 36L20 42L11 39Z","#6b5146")+be("M11 27.6L15 22.4L20 22.6L16 29Z","#a3806c")+Ta(21,33,2.8,"#ff6a1e")+Ta(14.4,33.4,1.8,"#ff6a1e"),flask:$t("M19 7H29V18L39 34C41 39 38 43 33 43H15C10 43 7 39 9 34L19 18Z","#cdeedd")+be("M14.4 29H33.6L37 35C38 38.6 36 41 33 41H15C12 41 10 38.6 11 35Z","#7ad63a")+be("M14.4 29C18 26.6 21 31 24.6 29C28 27 31 30.6 33.6 29L34.6 31H13.4Z","#c4ff8a")+'<circle cx="19" cy="36" r="2.4" fill="#dcffb0"/><circle cx="28" cy="35" r="3.2" fill="#dcffb0"/><circle cx="24" cy="23" r="1.8" fill="#8be04a"/>'+$t("M17 3H31V9H17Z","#8a5a2b"),tornado:$t("M6 8C16 4 34 4 42 8C44 11 40 14 36 15C37 19 34 21 31 22C32 26 29 28 27 29C28 33 27 38 22 44C24 37 21 34 19 31C15 30 15 26 17 24C12 23 11 19 13 16C8 15 4 11 6 8Z","#a9c7bf")+hn("M10 9.6C18 13 32 12.6 38 9.6","#f2fffb",2)+hn("M15 18C20 20.4 28 20 33 17.4","#f2fffb",2)+hn("M18.6 26C21.6 27.6 25.6 27.4 29 25.4","#f2fffb",2),scythe:hn("M14 44L31 11","#7a5636",3.6)+$t("M33 12C24 3 11 5 4 17C13 12 22 13 28 21Z","#7dffc4")+be("M30 11.6C23 5.6 14 6.6 8 13C16 9.4 23 10.6 28 15.6Z","#e6fff4")+$t("M27 8L36 12L32 20L24 16Z","#4a3524")+hn("M20 27L27 31","#7a5636",2.4),spikes:$t("M24 4L32 40H16Z","#c7a57a")+be("M24 8L30 39H24Z","#8f7350")+$t("M10 17L18 41H4Z","#b08f66")+be("M10 20.6L15.6 39.6H10Z","#7d6446")+$t("M38 14L45 41H29Z","#b08f66")+be("M38 18L42.6 39.6H37Z","#7d6446")+hn("M3 42H45","#6b5136",2.6),embers:$t("M8 45C1 37 10 33 8 25C14 29 13 33 17 32C16 27 20 24 19 19C27 25 24 31 29 33C32 31 31 28 34 26C35 32 44 36 40 45Z","#ff7a26")+be("M13 44C10 39 15 38 14.6 34C18 37 19 36 21 33C25 37 30 38 35 35C37 39 38 41 36.6 44Z","#ffd96a")+$t("M17 4H30V20C35 22 41 23 41 30V33H17Z","#7a4a24")+$t("M15.5 4H31.5V10H15.5Z","#c9a35a")+$t("M17 31H41V35H17Z","#3a2414")+be("M19.6 12H23V28H19.6Z","#a86c3a")};function Ja(s){const t=Sn[s].color,e=document.createElement("span");return e.className="wicon",e.style.setProperty("--ic",t),e.innerHTML=`<svg viewBox="-3 -3 54 54" aria-hidden="true"><rect x="-1.5" y="-1.5" width="51" height="51" rx="10" fill="#241a10" stroke="${t}" stroke-width="2.4"/><circle cx="24" cy="24" r="21" fill="${t}" opacity="0.16"/><circle cx="24" cy="24" r="14" fill="${t}" opacity="0.18"/>${Cd[s]}</svg>`,e}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lc="187",Pd=0,ih=1,Ld=2,Gr=1,Id=2,Aa=3,Rs=0,Ln=1,we=2,Es=0,Ts=1,an=2,sh=3,ah=4,Dd=5,Zs=100,Nd=101,kd=102,Ud=103,Fd=104,Od=200,zd=201,Bd=202,Hd=203,ku=204,Uu=205,Gd=206,Vd=207,Wd=208,Xd=209,qd=210,$d=211,Yd=212,Zd=213,Kd=214,dl=0,pl=1,ml=2,Ua=3,gl=4,xl=5,Ml=6,vl=7,cc=0,Jd=1,Qd=2,zi=0,hc=1,uc=2,fc=3,dc=4,pc=5,mc=6,gc=7,Fu=300,ia=301,Fa=302,wo=303,Eo=304,_l=1e3,Fi=1001,yl=1002,fn=1003,jd=1004,Qa=1005,Cn=1006,To=1007,ji=1008,Hn=1009,Ou=1010,zu=1011,Oa=1012,xc=1013,wi=1014,ai=1015,In=1016,Mc=1017,vc=1018,sa=1020,Bu=35902,Hu=35899,Gu=1021,Vu=1022,bi=1023,ns=1026,ts=1027,_c=1028,yc=1029,Cs=1030,bc=1031,Sc=1033,Vr=33776,Wr=33777,Xr=33778,qr=33779,bl=35840,Sl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Pl=37489,Qr=37490,Ll=37491,Il=37808,Dl=37809,Nl=37810,kl=37811,Ul=37812,Fl=37813,Ol=37814,zl=37815,Bl=37816,Hl=37817,Gl=37818,Vl=37819,Wl=37820,Xl=37821,ql=36492,$l=36494,Yl=36495,Zl=36283,Kl=36284,jr=36285,Jl=36286,tp=3200,to=0,ep=1,Qi="",Bn="srgb",eo="srgb-linear",no="linear",me="srgb",Ao=7680,np=519,ip=512,sp=513,ap=514,Wu=515,rp=516,op=517,Xu=518,qu=519,lp=35044,Si=35048,rh="300 es",ri=2e3,za=2001;function cp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function io(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hp(){const s=io("canvas");return s.style.display="block",s}const oh={};function lh(...s){const t="THREE."+s.shift();console.log(t,...s)}function $u(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Gt(...s){s=$u(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function de(...s){s=$u(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function $r(...s){const t=s.join(" ");t in oh||(oh[t]=!0,Gt(...s))}function up(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const fp={[dl]:dl,[ml]:Ml,[gl]:gl,[Ua]:xl,[pl]:pl,[Ml]:ml,[vl]:vl,[xl]:Ua};class Ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ch=1234567;const La=Math.PI/180,Ba=180/Math.PI;function ca(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function se(s,t,e){return Math.max(t,Math.min(e,s))}function wc(s,t){return(s%t+t)%t}function dp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function pp(s,t,e){return s!==t?(e-s)/(t-s):0}function Ia(s,t,e){return(1-e)*s+e*t}function mp(s,t,e,n){return Ia(s,t,1-Math.exp(-e*n))}function gp(s,t=1){return t-Math.abs(wc(s,t*2)-t)}function xp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Mp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function vp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function _p(s,t){return s+Math.random()*(t-s)}function yp(s){return s*(.5-Math.random())}function bp(s){s!==void 0&&(ch=s);let t=ch+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sp(s){return s*La}function wp(s){return s*Ba}function Ep(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Tp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ap(s,t,e,n,i){const a=Math.cos,r=Math.sin,o=a(e/2),c=r(e/2),l=a((t+n)/2),h=r((t+n)/2),u=a((t-n)/2),f=r((t-n)/2),d=a((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*p,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*p,o*l);break;case"ZYZ":s.set(c*p,c*d,o*h,o*l);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ec(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zu(s,t){if(t.constructor===Float32Array)return s;const e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ku(s,t){if(t.constructor===Float32Array)return s;const e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Rp={DEG2RAD:La,RAD2DEG:Ba,generateUUID:ca,clamp:se,euclideanModulo:wc,mapLinear:dp,inverseLerp:pp,lerp:Ia,damp:mp,pingpong:gp,smoothstep:xp,smootherstep:Mp,randInt:vp,randFloat:_p,randFloatSpread:yp,seededRandom:bp,degToRad:Sp,radToDeg:wp,isPowerOfTwo:Ep,ceilPowerOfTwo:Tp,floorPowerOfTwo:Yu,setQuaternionFromProperEuler:Ap,normalize:Ku,denormalize:Zu},Bc=class Bc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bc.prototype.isVector2=!0;let Ot=Bc;class is{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=a[r+0],d=a[r+1],p=a[r+2],x=a[r+3];if(u!==x||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+x*o}else{c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+x*o;const v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=a[r],f=a[r+1],d=a[r+2],p=a[r+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(a/2),f=c(n/2),d=c(i/2),p=c(a/2);switch(r){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(a-l)*d,this._z=(r-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(a+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(a+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+i*l-a*c,this._y=i*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-i*o,this._w=r*h-n*o-i*c-a*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Hc=class Hc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*i-o*n),h=2*(o*e-a*i),u=2*(a*n-r*e);return this.x=e+c*l+r*u-o*h,this.y=n+c*h+o*l-a*u,this.z=i+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=i*c-a*o,this.y=a*r-n*c,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ro.copy(this).projectOnVector(t),this.sub(Ro)}reflect(t){return this.sub(Ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hc.prototype.isVector3=!0;let W=Hc;const Ro=new W,hh=new is,Gc=class Gc{constructor(t,e,n,i,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,c,l)}set(t,e,n,i,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],S=i[4],b=i[7],R=i[2],T=i[5],M=i[8];return a[0]=r*x+o*v+c*R,a[3]=r*m+o*S+c*T,a[6]=r*g+o*b+c*M,a[1]=l*x+h*v+u*R,a[4]=l*m+h*S+u*T,a[7]=l*g+h*b+u*M,a[2]=f*x+d*v+p*R,a[5]=f*m+d*S+p*T,a[8]=f*g+d*b+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+i*a*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,f=o*c-h*a,d=l*a-r*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(o*n-i*r)*x,t[3]=f*x,t[4]=(h*e-i*c)*x,t[5]=(i*a-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-i*l,i*c,-i*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return $r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Co.makeScale(t,e)),this}rotate(t){return $r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return $r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gc.prototype.isMatrix3=!0;let Wt=Gc;const Co=new Wt,uh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){const s={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===me&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===me&&(i.r=ea(i.r),i.g=ea(i.g),i.b=ea(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?no:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[eo]:{primaries:t,whitePoint:n,transfer:no,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),s}const ie=Cp();function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ea(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ds;class Pp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=io("canvas")),Ds.width=t.width,Ds.height=t.height;const i=Ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=io("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Bi(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lp=0;class Tc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Po(i[r].image)):a.push(Po(i[r]))}else a=Po(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Po(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}let Ip=0;const Lo=new W;class vn extends Ls{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,n=Fi,i=Fi,a=Cn,r=ji,o=bi,c=Hn,l=vn.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ca(),this.name="",this.source=new Tc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _l:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _l:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Fu;vn.DEFAULT_ANISOTROPY=1;const Vc=class Vc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,b=(d+1)/2,R=(g+1)/2,T=(h+f)/4,M=(u+x)/4,y=(p+m)/4;return S>b&&S>R?S<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(S),i=T/n,a=M/n):b>R?b<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),n=T/i,a=y/i):R<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(R),n=M/a,i=y/a),this.set(n,i,a,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vc.prototype.isVector4=!0;let Ne=Vc;class Dp extends Ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];const i=n.count;for(let a=0;a<i;a++)this.textures[a]=new vn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Tc(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Dp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ju extends vn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Np extends vn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const fo=class fo{constructor(t,e,n,i,a,r,o,c,l,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,c,l,h,u,f,d,p,x,m)}set(t,e,n,i,a,r,o,c,l,h,u,f,d,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=a,g[5]=r,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Ns.setFromMatrixColumn(t,0).length(),a=1/Ns.setFromMatrixColumn(t,1).length(),r=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*o,e[4]=-r*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*h,e[9]=x-f*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,d=r*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=r*c,d=r*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,Up)}lookAt(t,e,n){const i=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Xi.crossVectors(n,Nn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Xi.crossVectors(n,Nn)),Xi.normalize(),ja.crossVectors(Nn,Xi),i[0]=Xi.x,i[4]=ja.x,i[8]=Nn.x,i[1]=Xi.y,i[5]=ja.y,i[9]=Nn.y,i[2]=Xi.z,i[6]=ja.z,i[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],b=n[11],R=n[15],T=i[0],M=i[4],y=i[8],N=i[12],I=i[1],E=i[5],P=i[9],k=i[13],L=i[2],U=i[6],z=i[10],H=i[14],q=i[3],V=i[7],K=i[11],et=i[15];return a[0]=r*T+o*I+c*L+l*q,a[4]=r*M+o*E+c*U+l*V,a[8]=r*y+o*P+c*z+l*K,a[12]=r*N+o*k+c*H+l*et,a[1]=h*T+u*I+f*L+d*q,a[5]=h*M+u*E+f*U+d*V,a[9]=h*y+u*P+f*z+d*K,a[13]=h*N+u*k+f*H+d*et,a[2]=p*T+x*I+m*L+g*q,a[6]=p*M+x*E+m*U+g*V,a[10]=p*y+x*P+m*z+g*K,a[14]=p*N+x*k+m*H+g*et,a[3]=v*T+S*I+b*L+R*q,a[7]=v*M+S*E+b*U+R*V,a[11]=v*y+S*P+b*z+R*K,a[15]=v*N+S*k+b*H+R*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=c*d-l*f,S=o*d-l*u,b=o*f-c*u,R=r*d-l*h,T=r*f-c*h,M=r*u-o*h;return e*(x*v-m*S+g*b)-n*(p*v-m*R+g*T)+i*(p*S-x*R+g*M)-a*(p*b-x*T+m*M)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[1],r=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(r*h-o*l)-n*(a*h-o*c)+i*(a*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*r,S=e*c-i*r,b=e*l-a*r,R=n*c-i*o,T=n*l-a*o,M=i*l-a*c,y=h*x-u*p,N=h*m-f*p,I=h*g-d*p,E=u*m-f*x,P=u*g-d*x,k=f*g-d*m,L=v*k-S*P+b*E+R*I-T*N+M*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/L;return t[0]=(o*k-c*P+l*E)*U,t[1]=(i*P-n*k-a*E)*U,t[2]=(x*M-m*T+g*R)*U,t[3]=(f*T-u*M-d*R)*U,t[4]=(c*I-r*k-l*N)*U,t[5]=(e*k-i*I+a*N)*U,t[6]=(m*b-p*M-g*S)*U,t[7]=(h*M-f*b+d*S)*U,t[8]=(r*P-o*I+l*y)*U,t[9]=(n*I-e*P-a*y)*U,t[10]=(p*T-x*b+g*v)*U,t[11]=(u*b-h*T-d*v)*U,t[12]=(o*N-r*E-c*y)*U,t[13]=(e*E-n*N+i*y)*U,t[14]=(x*S-p*R-m*v)*U,t[15]=(h*R-u*S+f*v)*U,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*r,0,l*c-i*o,h*c+i*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,f=a*l,d=a*h,p=a*u,x=r*h,m=r*u,g=o*u,v=c*l,S=c*h,b=c*u,R=n.x,T=n.y,M=n.z;return i[0]=(1-(x+g))*R,i[1]=(d+b)*R,i[2]=(p-S)*R,i[3]=0,i[4]=(d-b)*T,i[5]=(1-(f+g))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(p+S)*M,i[9]=(m-v)*M,i[10]=(1-(f+x))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=Ns.set(i[0],i[1],i[2]).length();const o=Ns.set(i[4],i[5],i[6]).length(),c=Ns.set(i[8],i[9],i[10]).length();a<0&&(r=-r),jn.copy(this);const l=1/r,h=1/o,u=1/c;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=c,this}makePerspective(t,e,n,i,a,r,o=ri,c=!1){const l=this.elements,h=2*a/(e-t),u=2*a/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,x;if(c)p=a/(r-a),x=r*a/(r-a);else if(o===ri)p=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===za)p=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=ri,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,x;if(c)p=1/(r-a),x=r/(r-a);else if(o===ri)p=-2/(r-a),x=-(r+a)/(r-a);else if(o===za)p=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fo.prototype.isMatrix4=!0;let Te=fo;const Ns=new W,jn=new Te,kp=new W(0,0,0),Up=new W(1,1,1),Xi=new W,ja=new W,Nn=new W,dh=new Te,ph=new is;class Gi{constructor(t=0,e=0,n=0,i=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ph.setFromEuler(this),this.setFromQuaternion(ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fp=0;const mh=new W,ks=new is,Ri=new Te,tr=new W,xa=new W,Op=new W,zp=new is,gh=new W(1,0,0),xh=new W(0,1,0),Mh=new W(0,0,1),vh={type:"added"},Bp={type:"removed"},Us={type:"childadded",child:null},Io={type:"childremoved",child:null};class Ce extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new W,e=new Gi,n=new is,i=new W(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new Wt}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(gh,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return mh.copy(t).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gh,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tr.copy(t):tr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(xa,tr,this.up):Ri.lookAt(tr,xa,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),ks.setFromRotationMatrix(Ri),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vh),Us.child=t,this.dispatchEvent(Us),Us.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Io.child=t,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vh),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,Op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*i,a[13]+=n-a[1]*e-a[5]*n-a[9]*i,a[14]+=i-a[2]*e-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ce.DEFAULT_UP=new W(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class oi extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hp={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},er={h:0,s:0,l:0};function No(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=wc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=No(r,a,t+1/3),this.g=No(r,a,t),this.b=No(r,a,t-1/3)}return ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Bn){function n(a){a!==void 0&&parseFloat(a)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bn){const n=ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=ea(t.r),this.g=ea(t.g),this.b=ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bn){return ie.workingToColorSpace(gn.copy(this),t),Math.round(se(gn.r*255,0,255))*65536+Math.round(se(gn.g*255,0,255))*256+Math.round(se(gn.b*255,0,255))}getHexString(t=Bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(gn.copy(this),e);const n=gn.r,i=gn.g,a=gn.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(i-a)/u+(i<a?6:0);break;case i:c=(a-n)/u+2;break;case a:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Bn){ie.workingToColorSpace(gn.copy(this),t);const e=gn.r,n=gn.g,i=gn.b;return t!==Bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(er);const n=Ia(qi.h,er.h,e),i=Ia(qi.s,er.s,e),a=Ia(qi.l,er.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new gt;gt.NAMES=ju;class Ac{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=n}clone(){return new Ac(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class tf extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ti=new W,Ci=new W,ko=new W,Pi=new W,Fs=new W,Os=new W,_h=new W,Uo=new W,Fo=new W,Oo=new W,zo=new Ne,Bo=new Ne,Ho=new Ne;class si{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ti.subVectors(t,e),i.cross(ti);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){ti.subVectors(i,e),Ci.subVectors(n,e),ko.subVectors(t,e);const r=ti.dot(ti),o=ti.dot(Ci),c=ti.dot(ko),l=Ci.dot(Ci),h=Ci.dot(ko),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,p=(r*h-o*c)*f;return a.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,a,r,o,c){return this.getBarycoord(t,e,n,i,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Pi.x),c.addScaledVector(r,Pi.y),c.addScaledVector(o,Pi.z),c)}static getInterpolatedAttribute(t,e,n,i,a,r){return zo.setScalar(0),Bo.setScalar(0),Ho.setScalar(0),zo.fromBufferAttribute(t,e),Bo.fromBufferAttribute(t,n),Ho.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(zo,a.x),r.addScaledVector(Bo,a.y),r.addScaledVector(Ho,a.z),r}static isFrontFacing(t,e,n,i){return ti.subVectors(n,e),Ci.subVectors(t,e),ti.cross(Ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ti.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return si.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Fs.subVectors(i,n),Os.subVectors(a,n),Uo.subVectors(t,n);const c=Fs.dot(Uo),l=Os.dot(Uo);if(c<=0&&l<=0)return e.copy(n);Fo.subVectors(t,i);const h=Fs.dot(Fo),u=Os.dot(Fo);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),e.copy(n).addScaledVector(Fs,r);Oo.subVectors(t,a);const d=Fs.dot(Oo),p=Os.dot(Oo);if(p>=0&&d<=p)return e.copy(a);const x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Os,o);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return _h.subVectors(a,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(_h,o);const g=1/(m+x+f);return r=x*g,o=f*g,e.copy(n).addScaledVector(Fs,r).addScaledVector(Os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Is{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ei):ei.fromBufferAttribute(a,r),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(t.matrixWorld),this.union(nr)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),ir.subVectors(this.max,Ma),zs.subVectors(t.a,Ma),Bs.subVectors(t.b,Ma),Hs.subVectors(t.c,Ma),$i.subVectors(Bs,zs),Yi.subVectors(Hs,Bs),ds.subVectors(zs,Hs);let e=[0,-$i.z,$i.y,0,-Yi.z,Yi.y,0,-ds.z,ds.y,$i.z,0,-$i.x,Yi.z,0,-Yi.x,ds.z,0,-ds.x,-$i.y,$i.x,0,-Yi.y,Yi.x,0,-ds.y,ds.x,0];return!Go(e,zs,Bs,Hs,ir)||(e=[1,0,0,0,1,0,0,0,1],!Go(e,zs,Bs,Hs,ir))?!1:(sr.crossVectors($i,Yi),e=[sr.x,sr.y,sr.z],Go(e,zs,Bs,Hs,ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Li=[new W,new W,new W,new W,new W,new W,new W,new W],ei=new W,nr=new Is,zs=new W,Bs=new W,Hs=new W,$i=new W,Yi=new W,ds=new W,Ma=new W,ir=new W,sr=new W,ps=new W;function Go(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){ps.fromArray(s,a);const o=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),c=t.dot(ps),l=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Be=new W,ar=new Ot;let Gp=0;class wn extends Ls{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lp,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?Ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zu(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ku(t,this.array)}}class ef extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nf extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Vp=new Is,va=new W,Vo=new W;class Xa{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vp.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);const e=va.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(va,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add(Vo)),this.expandByPoint(va.copy(t.center).sub(Vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Wp=0;const Yn=new Te,Wo=new Ce,Gs=new W,kn=new Is,_a=new Is,nn=new W;class Xe extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cp(t)?nf:ef)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Wt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Wo.lookAt(t),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];kn.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(kn.min,_a.min),kn.expandByPoint(nn),nn.addVectors(kn.max,_a.max),kn.expandByPoint(nn)):(kn.expandByPoint(_a.min),kn.expandByPoint(_a.max))}kn.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)nn.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(nn));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)nn.fromBufferAttribute(o,l),c&&(Gs.fromBufferAttribute(t,l),nn.add(Gs)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new W,c[N]=new W;const h=new W,u=new W,f=new W,d=new Ot,p=new Ot,x=new Ot,m=new W,g=new W;function v(N,I,E){l[N]=l[I]=l[E]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,E),d.fromBufferAttribute(a,N),p.fromBufferAttribute(a,I),x.fromBufferAttribute(a,E),u.sub(h),f.sub(h),p.sub(d),x.sub(d);const P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(P),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(P),o[N].add(m),o[I].add(m),o[E].add(m),c[N].add(g),c[I].add(g),c[E].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let N=0,I=S.length;N<I;++N){const E=S[N],P=E.start,k=E.count;for(let L=P,U=P+k;L<U;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const b=new W,R=new W,T=new W,M=new W;function y(N){T.fromBufferAttribute(i,N),M.copy(T);const I=o[N];b.copy(I),b.sub(T.multiplyScalar(T.dot(I))).normalize(),R.crossVectors(M,I);const P=R.dot(c[N])<0?-1:1;r.setXYZW(N,b.x,b.y,b.z,P)}for(let N=0,I=n.count;N<I;++N)l[N]&&y(N);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new W,a=new W,r=new W,o=new W,c=new W,l=new W,h=new W,u=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new wn(f,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xo=new W,Xp=new W,qp=new Wt;class Ji{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Xo.subVectors(n,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Xo),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qp.getNormalMatrix(t),i=this.coplanarPoint(Xo).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let $p=0;class ha extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=Ts,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ku,this.blendDst=Uu,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ji().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ii=new W,qo=new W,rr=new W,or=new W;class Yp{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){qo.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),or.copy(this.origin).sub(qo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(rr),o=or.dot(this.direction),c=-or.dot(rr),l=or.lengthSq(),h=Math.abs(1-r*r);let u,f,d,p;if(h>0)if(u=r*c-o,f=r*o-c,p=a*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+r*f+2*o)+f*(r*u+f+2*c)+l}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-a,-c),a),d=f*(f+2*c)+l):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(qo).addScaledVector(rr,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);const n=Ii.dot(this.direction),i=Ii.dot(Ii)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,i,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,p=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=n.x-r.x,v=n.y-r.y,S=n.z-r.z,b=Math.abs(c),R=Math.abs(l),T=Math.abs(h);let M,y,N,I,E,P,k,L,U,z,H,q;if(b>=R&&b>=T?(N=c,P=u,U=p,q=g,c>=0?(M=l,y=h,I=f,E=d,k=x,L=m,z=v,H=S):(M=h,y=l,I=d,E=f,k=m,L=x,z=S,H=v)):R>=T?(N=l,P=f,U=x,q=v,l>=0?(M=h,y=c,I=d,E=u,k=m,L=p,z=S,H=g):(M=c,y=h,I=u,E=d,k=p,L=m,z=g,H=S)):(N=h,P=d,U=m,q=S,h>=0?(M=c,y=l,I=u,E=f,k=p,L=x,z=g,H=v):(M=l,y=c,I=f,E=u,k=x,L=p,z=v,H=g)),N===0)return null;const V=M/N,K=y/N,et=1/N,_t=I-V*P,Tt=E-K*P,j=k-V*U,ht=L-K*U,St=z-V*q,Dt=H-K*q,ot=St*ht-Dt*j,Ht=_t*Dt-Tt*St,Ae=j*Tt-ht*_t;if(i){if(ot<0||Ht<0||Ae<0)return null}else if((ot<0||Ht<0||Ae<0)&&(ot>0||Ht>0||Ae>0))return null;const Ut=ot+Ht+Ae;if(Ut===0)return null;const he=et*(ot*P+Ht*U+Ae*q);return(Ut>0?he<0:he>0)?null:this.at(he/Ut,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt extends ha{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const yh=new Te,ms=new Yp,lr=new Xa,bh=new W,cr=new W,hr=new W,ur=new W,$o=new W,fr=new W,Sh=new W,dr=new W;class Ee extends Ce{constructor(t=new Xe,e=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){fr.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&($o.fromBufferAttribute(u,t),r?fr.addScaledVector($o,h):fr.addScaledVector($o.sub(e),h))}e.add(fr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(a),ms.copy(t.ray).recast(t.near),!(lr.containsPoint(ms.origin)===!1&&(ms.intersectSphere(lr,bh)===null||ms.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(yh.copy(a).invert(),ms.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=r[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,R=S;b<R;b+=3){const T=o.getX(b),M=o.getX(b+1),y=o.getX(b+2);i=pr(this,g,t,n,l,h,u,T,M,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=o.getX(m),S=o.getX(m+1),b=o.getX(m+2);i=pr(this,r,t,n,l,h,u,v,S,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=r[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,R=S;b<R;b+=3){const T=b,M=b+1,y=b+2;i=pr(this,g,t,n,l,h,u,T,M,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=m,S=m+1,b=m+2;i=pr(this,r,t,n,l,h,u,v,S,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Zp(s,t,e,n,i,a,r,o){let c;if(t.side===Ln?c=n.intersectTriangle(r,a,i,!0,o):c=n.intersectTriangle(i,a,r,t.side===Rs,o),c===null)return null;dr.copy(o),dr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(dr);return l<e.near||l>e.far?null:{distance:l,point:dr.clone(),object:s}}function pr(s,t,e,n,i,a,r,o,c,l){s.getVertexPosition(o,cr),s.getVertexPosition(c,hr),s.getVertexPosition(l,ur);const h=Zp(s,t,e,n,cr,hr,ur,Sh);if(h){const u=new W;si.getBarycoord(Sh,cr,hr,ur,u),i&&(h.uv=si.getInterpolatedAttribute(i,o,c,l,u,new Ot)),a&&(h.uv1=si.getInterpolatedAttribute(a,o,c,l,u,new Ot)),r&&(h.normal=si.getInterpolatedAttribute(r,o,c,l,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new W,materialIndex:0};si.getNormal(cr,hr,ur,f.normal),h.face=f,h.barycoord=u}return h}class sf extends vn{constructor(t=null,e=1,n=1,i,a,r,o,c,l=fn,h=fn,u,f){super(null,r,o,c,l,h,i,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ql extends wn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vs=new Te,wh=new Te,mr=[],Eh=new Is,Kp=new Te,ya=new Ee,ba=new Xa;class ci extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Eh.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Eh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xa),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),ba.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Vs),wh.multiplyMatrices(n,Vs),ya.matrixWorld=wh,ya.raycast(t,mr);for(let r=0,o=mr.length;r<o;r++){const c=mr[r];c.instanceId=a,c.object=this,e.push(c)}mr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sf(new Float32Array(i*this.count),i,this.count,_c,ai));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=i*t;return a[c]=o,a.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gs=new Xa,Jp=new Ot(.5,.5),gr=new W;class Ha{constructor(t=new Ji,e=new Ji,n=new Ji,i=new Ji,a=new Ji,r=new Ji){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){const i=this.planes,a=t.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],u=a[5],f=a[6],d=a[7],p=a[8],x=a[9],m=a[10],g=a[11],v=a[12],S=a[13],b=a[14],R=a[15];if(i[0].setComponents(l-r,d-h,g-p,R-v).normalize(),i[1].setComponents(l+r,d+h,g+p,R+v).normalize(),i[2].setComponents(l+o,d+u,g+x,R+S).normalize(),i[3].setComponents(l-o,d-u,g-x,R-S).normalize(),n)i[4].setComponents(c,f,m,b).normalize(),i[5].setComponents(l-c,d-f,g-m,R-b).normalize();else if(i[4].setComponents(l-c,d-f,g-m,R-b).normalize(),e===ri)i[5].setComponents(l+c,d+f,g+m,R+b).normalize();else if(e===za)i[5].setComponents(c,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);const e=Jp.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(gr.x=i.normal.x>0?t.max.x:t.min.x,gr.y=i.normal.y>0?t.max.y:t.min.y,gr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Th=new Te;class Rc{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const a=e[i];Th.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ha),n[i].setFromProjectionMatrix(Th,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ha),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Rc().copy(this)}}class af extends vn{constructor(t=[],e=ia,n,i,a,r,o,c,l,h){super(t,e,n,i,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class po extends vn{constructor(t,e,n,i,a,r,o,c,l){super(t,e,n,i,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class aa extends vn{constructor(t,e,n=wi,i,a,r,o=fn,c=fn,l,h=ns,u=1){if(h!==ns&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class rf extends aa{constructor(t,e=wi,n=ia,i,a,r=fn,o=fn,c,l=ns){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,a,r,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class of extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class rs extends Xe{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,a,4),p("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function p(x,m,g,v,S,b,R,T,M,y,N){const I=b/M,E=R/y,P=b/2,k=R/2,L=T/2,U=M+1,z=y+1;let H=0,q=0;const V=new W;for(let K=0;K<z;K++){const et=K*E-k;for(let _t=0;_t<U;_t++){const Tt=_t*I-P;V[x]=Tt*v,V[m]=et*S,V[g]=L,l.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[g]=T>0?1:-1,h.push(V.x,V.y,V.z),u.push(_t/M),u.push(1-K/y),H+=1}}for(let K=0;K<y;K++)for(let et=0;et<M;et++){const _t=f+et+U*K,Tt=f+et+U*(K+1),j=f+(et+1)+U*(K+1),ht=f+(et+1)+U*K;c.push(_t,Tt,ht),c.push(Tt,j,ht),q+=6}o.addGroup(d,q,N),d+=q,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ps extends Xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new W,h=new Ot;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qt extends Xe{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],f=[],d=[];let p=0;const x=[],m=n/2;let g=0;v(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function v(){const b=new W,R=new W;let T=0;const M=(e-t)/n;for(let y=0;y<=a;y++){const N=[],I=y/a,E=I*(e-t)+t;for(let P=0;P<=i;P++){const k=P/i,L=k*c+o,U=Math.sin(L),z=Math.cos(L);R.x=E*U,R.y=-I*n+m,R.z=E*z,u.push(R.x,R.y,R.z),b.set(U,M,z).normalize(),f.push(b.x,b.y,b.z),d.push(k,1-I),N.push(p++)}x.push(N)}for(let y=0;y<i;y++)for(let N=0;N<a;N++){const I=x[N][y],E=x[N+1][y],P=x[N+1][y+1],k=x[N][y+1];(t>0||N!==0)&&(h.push(I,E,k),T+=3),(e>0||N!==a-1)&&(h.push(E,P,k),T+=3)}l.addGroup(g,T,0),g+=T}function S(b){const R=p,T=new Ot,M=new W;let y=0;const N=b===!0?t:e,I=b===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,m*I,0),f.push(0,I,0),d.push(.5,.5),p++;const E=p;for(let P=0;P<=i;P++){const L=P/i*c+o,U=Math.cos(L),z=Math.sin(L);M.x=N*z,M.y=m*I,M.z=N*U,u.push(M.x,M.y,M.z),f.push(0,I,0),T.x=U*.5+.5,T.y=z*.5*I+.5,d.push(T.x,T.y),p++}for(let P=0;P<i;P++){const k=R+P,L=E+P;b===!0?h.push(L,L+1,k):h.push(L+1,L,k),y+=3}l.addGroup(g,y,b===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class on extends Qt{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new on(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ua extends Xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),l(n),h(),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(a.slice(),3)),this.setAttribute("uv",new ae(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new W,b=new W,R=new W;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],b),d(e[T+2],R),c(S,b,R,v)}function c(v,S,b,R){const T=R+1,M=[];for(let y=0;y<=T;y++){M[y]=[];const N=v.clone().lerp(b,y/T),I=S.clone().lerp(b,y/T),E=T-y;for(let P=0;P<=E;P++)P===0&&y===T?M[y][P]=N:M[y][P]=N.clone().lerp(I,P/E)}for(let y=0;y<T;y++)for(let N=0;N<2*(T-y)-1;N++){const I=Math.floor(N/2);N%2===0?(f(M[y][I+1]),f(M[y+1][I]),f(M[y][I])):(f(M[y][I+1]),f(M[y+1][I+1]),f(M[y+1][I]))}}function l(v){const S=new W;for(let b=0;b<a.length;b+=3)S.x=a[b+0],S.y=a[b+1],S.z=a[b+2],S.normalize().multiplyScalar(v),a[b+0]=S.x,a[b+1]=S.y,a[b+2]=S.z}function h(){const v=new W;for(let S=0;S<a.length;S+=3){v.x=a[S+0],v.y=a[S+1],v.z=a[S+2];const b=m(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;r.push(b,1-R)}p(),u()}function u(){for(let v=0;v<r.length;v+=6){const S=r[v+0],b=r[v+2],R=r[v+4],T=Math.max(S,b,R),M=Math.min(S,b,R);T>.9&&M<.1&&(S<.2&&(r[v+0]+=1),b<.2&&(r[v+2]+=1),R<.2&&(r[v+4]+=1))}}function f(v){a.push(v.x,v.y,v.z)}function d(v,S){const b=v*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function p(){const v=new W,S=new W,b=new W,R=new W,T=new Ot,M=new Ot,y=new Ot;for(let N=0,I=0;N<a.length;N+=9,I+=6){v.set(a[N+0],a[N+1],a[N+2]),S.set(a[N+3],a[N+4],a[N+5]),b.set(a[N+6],a[N+7],a[N+8]),T.set(r[I+0],r[I+1]),M.set(r[I+2],r[I+3]),y.set(r[I+4],r[I+5]),R.copy(v).add(S).add(b).divideScalar(3);const E=m(R);x(T,I+0,v,E),x(M,I+2,S,E),x(y,I+4,b,E)}}function x(v,S,b,R){R<0&&v.x===1&&(r[S]=v.x-1),b.x===0&&b.z===0&&(r[S]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.vertices,t.indices,t.radius,t.detail)}}class ss extends ua{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ss(t.radius,t.detail)}}class Oe extends ua{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oe(t.radius,t.detail)}}class os extends ua{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new os(t.radius,t.detail)}}class ls extends Xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*f-r;for(let S=0;S<l;S++){const b=S*u-a;p.push(b,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){const S=v+l*g,b=v+l*(g+1),R=v+1+l*(g+1),T=v+1+l*g;d.push(S,b,T),d.push(b,R,T)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.width,t.height,t.widthSegments,t.heightSegments)}}class Jn extends Xe{constructor(t=.5,e=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/i,d=new W,p=new Ot;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const g=a+m/n*r;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let g=0;g<n;g++){const v=g+m,S=v,b=v+n+1,R=v+n+2,T=v+1;o.push(S,b,T),o.push(b,R,T)}}this.setIndex(o),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qa extends Xe{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new W,f=new W,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],S=g/n,b=r+S*o,R=t*Math.cos(b),T=Math.sqrt(t*t-R*R);let M=0;g===0&&r===0?M=.5/e:g===n&&c===Math.PI&&(M=-.5/e);for(let y=0;y<=e;y++){const N=y/e,I=i+N*a;u.x=-T*Math.cos(I),u.y=R,u.z=T*Math.sin(I),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(N+M,1-S),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const S=h[g][v+1],b=h[g][v],R=h[g+1][v],T=h[g+1][v+1];(g!==0||r>0)&&d.push(S,b,T),(g!==n-1||c<Math.PI)&&d.push(b,R,T)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Cc extends ua{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cc(t.radius,t.detail)}}class so extends Xe{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],h=[],u=[],f=new W,d=new W,p=new W;for(let x=0;x<=n;x++){const m=r+x/n*o;for(let g=0;g<=i;g++){const v=g/i*a;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),l.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){const g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,S=(i+1)*(x-1)+m,b=(i+1)*x+m;c.push(g,v,b),c.push(v,S,b)}this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ra(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Ah(i))i.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ah(i[0])){const a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();t[e][n]=a}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(s){const t={};for(let e=0;e<s.length;e++){const n=ra(s[e]);for(const i in n)t[i]=n[i]}return t}function Ah(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Qp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function lf(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Ga={clone:ra,merge:yn};var jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends ha{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ra(t.uniforms),this.uniformsGroups=Qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class cf extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class em extends ha{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fe extends ha{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nm extends ha{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class im extends ha{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class hf extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class uf extends hf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Yo=new Te,Rh=new W,Ch=new W;class sm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yo,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=i?i.z/a.x:1,o=i?i.w/a.y:1,c=i?i.x/a.x:0,l=i?i.y/a.y:0;t.coordinateSystem===za||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const xr=new W,Mr=new is,di=new W;class ff extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xr,Mr,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,Mr,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xr,Mr,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,Mr,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new W,Ph=new Ot,Lh=new Ot;class Kn extends ff{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Ph,Lh),e.subVectors(Lh,Ph)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(La*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Pc extends ff{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class am extends sm{constructor(){super(new Pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class df extends hf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new am}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ws=-90,Xs=1;class jl extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Kn(Ws,Xs,t,e);i.layers=this.layers,this.add(i);const a=new Kn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);const r=new Kn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);const o=new Kn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);const c=new Kn(Ws,Xs,t,e);c.layers=this.layers,this.add(c);const l=new Kn(Ws,Xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class rm extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class om{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=lm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function lm(){this._document.hidden===!1&&this.reset()}function Ih(s,t,e,n){const i=cm(n);switch(e){case Gu:return s*t;case _c:return s*t/i.components*i.byteLength;case yc:return s*t/i.components*i.byteLength;case Cs:return s*t*2/i.components*i.byteLength;case bc:return s*t*2/i.components*i.byteLength;case Vu:return s*t*3/i.components*i.byteLength;case bi:return s*t*4/i.components*i.byteLength;case Sc:return s*t*4/i.components*i.byteLength;case Vr:case Wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sl:case El:return Math.max(s,16)*Math.max(t,8)/4;case bl:case wl:return Math.max(s,8)*Math.max(t,8)/2;case Tl:case Al:case Cl:case Pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Rl:case Qr:case Ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ql:case $l:case Yl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Zl:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jr:case Jl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(s){switch(s){case Hn:case Ou:return{byteLength:1,components:1};case Oa:case zu:case In:return{byteLength:2,components:1};case Mc:case vc:return{byteLength:2,components:4};case wi:case xc:case ai:return{byteLength:4,components:1};case Bu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lc}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pf(){let s=null,t=!1,e=null,n=null;function i(a,r){n=s.requestAnimationFrame(i),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function hm(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:a,update:r}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,c0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,vg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:um,alphahash_pars_fragment:fm,alphamap_fragment:dm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:xm,aomap_pars_fragment:Mm,batching_pars_vertex:vm,batching_vertex:_m,begin_vertex:ym,beginnormal_vertex:bm,bsdfs:Sm,iridescence_fragment:wm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Cm,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Im,color_vertex:Dm,common:Nm,defaultnormal_vertex:km,displacementmap_pars_vertex:Um,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:zm,colorspace_fragment:Bm,colorspace_pars_fragment:Hm,envmap_fragment:Gm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n0,envmap_vertex:qm,fog_vertex:$m,fog_pars_vertex:Ym,fog_fragment:Zm,fog_pars_fragment:Km,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:jm,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:a0,lights_phong_pars_fragment:r0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:h0,lights_fragment_end:u0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:x0,map_pars_fragment:M0,map_particle_fragment:v0,map_particle_pars_fragment:_0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:b0,morphinstance_vertex:S0,morphcolor_vertex:w0,morphnormal_vertex:E0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:I0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:z0,premultiplied_alpha_fragment:B0,project_vertex:H0,dithering_fragment:G0,dithering_pars_fragment:V0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:$0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:K0,skinning_pars_vertex:J0,skinning_vertex:Q0,skinnormal_vertex:j0,specularmap_fragment:tg,specularmap_pars_fragment:eg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:ag,uv_pars_fragment:rg,uv_pars_vertex:og,uv_vertex:lg,worldpos_vertex:cg,background_vert:hg,background_frag:ug,backgroundCube_vert:fg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distance_vert:Mg,distance_frag:vg,equirect_vert:_g,equirect_frag:yg,linedashed_vert:bg,linedashed_frag:Sg,meshbasic_vert:wg,meshbasic_frag:Eg,meshlambert_vert:Tg,meshlambert_frag:Ag,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Pg,meshnormal_frag:Lg,meshphong_vert:Ig,meshphong_frag:Dg,meshphysical_vert:Ng,meshphysical_frag:kg,meshtoon_vert:Ug,meshtoon_frag:Fg,points_vert:Og,points_frag:zg,shadow_vert:Bg,shadow_frag:Hg,sprite_vert:Gg,sprite_frag:Vg},bt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},_i={basic:{uniforms:yn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:yn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:yn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:yn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:yn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:yn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:yn([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:yn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:yn([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:yn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:yn([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:yn([bt.common,bt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:yn([bt.lights,bt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};_i.physical={uniforms:yn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const vr={r:0,b:0,g:0},Wg=new Te,mf=new Wt;mf.set(-1,0,0,0,1,0,0,0,1);function Xg(s,t,e,n,i,a){const r=new gt(0);let o=i===!0?0:1,c,l,h=null,u=0,f=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const b=v.backgroundBlurriness>0;S=t.get(S,b)}return S}function p(v){let S=!1;const b=d(v);b===null?m(r,o):b&&b.isColor&&(m(b,1),S=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,S){const b=d(S);b&&b.isCubeTexture?(l===void 0&&(l=new Ee(new rs(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:ra(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mf),l.material.toneMapped=ie.getTransfer(b.colorSpace)!==me,(h!==b||u!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ee(new ls(2,2),new Gn({name:"BackgroundMaterial",uniforms:ra(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ie.getTransfer(b.colorSpace)!==me,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,S){v.getRGB(vr,lf(s)),e.buffers.color.setClear(vr.r,vr.g,vr.b,S,a)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,S=1){r.set(v),o=S,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(r,o)},render:p,addToRenderList:x,dispose:g}}function qg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,r=!1;function o(E,P,k,L,U){let z=!1;const H=u(E,L,k,P);a!==H&&(a=H,l(a.object)),z=d(E,L,k,U),z&&p(E,L,k,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,b(E,P,k,L),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return s.createVertexArray()}function l(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function u(E,P,k,L){const U=L.wireframe===!0;let z=n[P.id];z===void 0&&(z={},n[P.id]=z);const H=E.isInstancedMesh===!0?E.id:0;let q=z[H];q===void 0&&(q={},z[H]=q);let V=q[k.id];V===void 0&&(V={},q[k.id]=V);let K=V[U];return K===void 0&&(K=f(c()),V[U]=K),K}function f(E){const P=[],k=[],L=[];for(let U=0;U<e;U++)P[U]=0,k[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:L,object:E,attributes:{},index:null}}function d(E,P,k,L){const U=a.attributes,z=P.attributes;let H=0;const q=k.getAttributes();for(const V in q)if(q[V].location>=0){const et=U[V];let _t=z[V];if(_t===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(_t=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(_t=E.instanceColor)),et===void 0||et.attribute!==_t||_t&&et.data!==_t.data)return!0;H++}return a.attributesNum!==H||a.index!==L}function p(E,P,k,L){const U={},z=P.attributes;let H=0;const q=k.getAttributes();for(const V in q)if(q[V].location>=0){let et=z[V];et===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(et=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(et=E.instanceColor));const _t={};_t.attribute=et,et&&et.data&&(_t.data=et.data),U[V]=_t,H++}a.attributes=U,a.attributesNum=H,a.index=L}function x(){const E=a.newAttributes;for(let P=0,k=E.length;P<k;P++)E[P]=0}function m(E){g(E,0)}function g(E,P){const k=a.newAttributes,L=a.enabledAttributes,U=a.attributeDivisors;k[E]=1,L[E]===0&&(s.enableVertexAttribArray(E),L[E]=1),U[E]!==P&&(s.vertexAttribDivisor(E,P),U[E]=P)}function v(){const E=a.newAttributes,P=a.enabledAttributes;for(let k=0,L=P.length;k<L;k++)P[k]!==E[k]&&(s.disableVertexAttribArray(k),P[k]=0)}function S(E,P,k,L,U,z,H){H===!0?s.vertexAttribIPointer(E,P,k,U,z):s.vertexAttribPointer(E,P,k,L,U,z)}function b(E,P,k,L){x();const U=L.attributes,z=k.getAttributes(),H=P.defaultAttributeValues;for(const q in z){const V=z[q];if(V.location>=0){let K=U[q];if(K===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(K=E.instanceColor)),K!==void 0){const et=K.normalized,_t=K.itemSize,Tt=t.get(K);if(Tt===void 0)continue;const j=Tt.buffer,ht=Tt.type,St=Tt.bytesPerElement,Dt=ht===s.INT||ht===s.UNSIGNED_INT||K.gpuType===xc;if(K.isInterleavedBufferAttribute){const ot=K.data,Ht=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Ae=K.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Ut=0;Ut<V.locationSize;Ut++)g(V.location+Ut,ot.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ut=0;Ut<V.locationSize;Ut++)m(V.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Ut=0;Ut<V.locationSize;Ut++)S(V.location+Ut,_t/V.locationSize,ht,et,Ht*St,(Ae+_t/V.locationSize*Ut)*St,Dt)}else{if(K.isInstancedBufferAttribute){for(let ot=0;ot<V.locationSize;ot++)g(V.location+ot,K.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ot=0;ot<V.locationSize;ot++)m(V.location+ot);s.bindBuffer(s.ARRAY_BUFFER,j);for(let ot=0;ot<V.locationSize;ot++)S(V.location+ot,_t/V.locationSize,ht,et,_t*St,_t/V.locationSize*ot*St,Dt)}}else if(H!==void 0){const et=H[q];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(V.location,et);break;case 3:s.vertexAttrib3fv(V.location,et);break;case 4:s.vertexAttrib4fv(V.location,et);break;default:s.vertexAttrib1fv(V.location,et)}}}}v()}function R(){N();for(const E in n){const P=n[E];for(const k in P){const L=P[k];for(const U in L){const z=L[U];for(const H in z)h(z[H].object),delete z[H];delete L[U]}}delete n[E]}}function T(E){if(n[E.id]===void 0)return;const P=n[E.id];for(const k in P){const L=P[k];for(const U in L){const z=L[U];for(const H in z)h(z[H].object),delete z[H];delete L[U]}}delete n[E.id]}function M(E){for(const P in n){const k=n[P];for(const L in k){const U=k[L];if(U[E.id]===void 0)continue;const z=U[E.id];for(const H in z)h(z[H].object),delete z[H];delete U[E.id]}}}function y(E){for(const P in n){const k=n[P],L=E.isInstancedMesh===!0?E.id:0,U=k[L];if(U!==void 0){for(const z in U){const H=U[z];for(const q in H)h(H[q].object),delete H[q];delete U[z]}delete k[L],Object.keys(k).length===0&&delete n[P]}}}function N(){I(),r=!0,a!==i&&(a=i,l(a.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function $g(s,t,e){let n;function i(c){n=c}function a(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function r(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Yg(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(M){return!(M!==bi&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const y=M===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Hn&&M!==ai&&!y&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Gt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:b,maxSamples:R,samples:T}}function Zg(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new Ji,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||a&&!m)a?h(null):l();else{const v=a?0:n,S=v*4;let b=g.clippingState||null;c.value=b,b=h(p,f,S,d);for(let R=0;R!==S;++R)b[R]=e[R];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,p!==!0||m===null){const g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,b=d;S!==x;++S,b+=4)r.copy(u[S]).applyMatrix4(v,o),r.normal.toArray(m,b),m[b+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class Lc extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new af(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rs(5,5,5),a=new Gn({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Es});a.uniforms.tEquirect.value=e;const r=new Ee(i,a),o=e.minFilter;return e.minFilter===ji&&(e.minFilter=Cn),new jl(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const Dh=256,Kg=3,Jg=20,gf=256,xf=16,Qg=3,jg=new W,tx=new gt;class ao{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jl(1,10,null),this._boxMesh=new Ee(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,a={}){const{size:r=256,position:o=jg}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(tx));const m=new jl(n,i,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dh,Yu(t))}_fromTexture(t,e){t.mapping===ia||t.mapping===Fa?this._setSize(t.image.length===0?Dh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Nh(t,!1,!1),n=Math.log2(t)-Kg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,a=this._cubeCamera;i.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ia||t.mapping===Fa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ex(),this._integrationMaterial=nx());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/xf);for(let r=0;r<=n;r++){const o=ao.lodToRoughness(r,n);if(r>n-Qg)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(gf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ix());const n=this._blurMaterial,i=n.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(a,0,n)}}function Nh(s,t,e){return new Lc(s,{minFilter:ji,generateMipmaps:t,type:In,colorSpace:eo,depthBuffer:e})}function $a(s,t,e){return new Gn({name:s,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:Ln,blending:Es,depthTest:!1,depthWrite:!1})}function ex(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gf}u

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
	`)}function nx(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xf}},`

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
	`)}function ix(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jg}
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
	`)}function kh(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uh(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?r(f):a(f)}function a(f){if(f&&f.isTexture){const d=f.mapping;if(d===wo||d===Eo)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Lc(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===wo||d===Eo,x=d===ia||d===Fa;if(p||x){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ao(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new ao(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===wo?f.mapping=ia:d===Eo&&(f.mapping=Fa),f}function c(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){const d=f.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function ax(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&$r("WebGLRenderer: "+n+" extension not supported."),i}}}function rx(s,t,e,n){const i={},a=new WeakMap,r=new FinalizationRegistry(p=>delete i[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],r.unregister(p);const x=a.get(p);x&&(t.remove(x),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,S=m.count>=65535?nf:ef,b=new S(Math.ceil(v/3)*6,1),R=b.array;if(x!==null){const M=x.array;g=x.version;for(let y=0,N=0;y<v;y+=3){const I=M[y+0],E=M[y+1],P=M[y+2];R[N++]=I,R[N++]=E,R[N++]=E,R[N++]=P,R[N++]=P,R[N++]=I}}else{g=m.version;for(let M=0,y=0;M<v;M+=3){const N=M+0,I=M+1,E=M+2;R[y++]=N,R[y++]=I,R[y++]=I,R[y++]=E,R[y++]=E,R[y++]=N}}b.version=g;const T=a.get(p);T&&t.remove(T),a.set(p,b)}function f(p){const x=a.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return a.get(p)}function d(){for(const p in i){const x=i[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function ox(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,f){s.drawElements(n,f,a,u*r),e.update(f,n,1)}function l(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,a,u*r,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function lx(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:de("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cx(s,t,e){const n=new WeakMap,i=new Ne;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let N=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let b=o.attributes.position.count*S,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const T=new Float32Array(b*R*4*u),M=new Ju(T,b,R,u);M.type=ai,M.needsUpdate=!0;const y=S*4;for(let I=0;I<u;I++){const E=m[I],P=g[I],k=v[I],L=b*R*4*I;for(let U=0;U<E.count;U++){const z=U*y;d===!0&&(i.fromBufferAttribute(E,U),T[L+z+0]=i.x,T[L+z+1]=i.y,T[L+z+2]=i.z,T[L+z+3]=0),p===!0&&(i.fromBufferAttribute(P,U),T[L+z+4]=i.x,T[L+z+5]=i.y,T[L+z+6]=i.z,T[L+z+7]=0),x===!0&&(i.fromBufferAttribute(k,U),T[L+z+8]=i.x,T[L+z+9]=i.y,T[L+z+10]=i.z,T[L+z+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:M,size:new Ot(b,R)},n.set(o,f),o.addEventListener("dispose",N)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];const p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function hx(s,t,e,n,i){let a=new WeakMap;function r(l){const h=i.render.frame,u=l.geometry,f=t.get(l,u);if(a.get(f)!==h&&(t.update(f),a.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return f}function o(){a=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const ux={[hc]:"LINEAR_TONE_MAPPING",[uc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[dc]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[pc]:"CUSTOM_TONE_MAPPING"};function fx(s,t,e,n,i,a){const r=new Dn(t,e,{type:s,depthBuffer:i,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new Xe;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));const u=new cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ee(h,u),d=new Pc(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,v=null,S=[],b=!1;this.setSize=function(R,T){r.setSize(R,T),o!==null&&o.setSize(R,T),c!==null&&c.setSize(R,T);for(let M=0;M<S.length;M++){const y=S[M];y.setSize&&y.setSize(R,T)}},this.setEffects=function(R){S=R,b=S.length>0&&S[0].isRenderPass===!0;const T=r.width,M=r.height;S.length>0&&o===null&&(o=new Dn(T,M,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(T,M,{type:In,depthBuffer:!1,stencilBuffer:!1}));const y=i===!0&&S.some(N=>N.needsDepthTexture===!0);y!==(r.depthTexture!==null)&&(y===!0&&l===null&&(l=new aa(T,M),a===!0&&(l.format=ts,l.type=sa)),r.dispose(),r.depthTexture=y?l:null,r.resolveDepthBuffer=y,r.storeMultisampledDepthBuffer=y);for(let N=0;N<S.length;N++){const I=S[N];I.setSize&&I.setSize(T,M),y&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(R,T){if(m||R.toneMapping===zi&&S.length===0)return!1;if(v=T,T!==null){const M=T.width,y=T.height;(r.width!==M||r.height!==y)&&this.setSize(M,y)}return b===!1&&R.setRenderTarget(r),g=R.toneMapping,R.toneMapping=zi,!0},this.hasRenderPass=function(){return b},this.end=function(R,T){R.toneMapping=g,m=!0;let M=r,y=o;for(let N=0;N<S.length;N++){const I=S[N];I.enabled!==!1&&(I.render(R,y,M,T),I.needsSwap!==!1&&(M=y,y=y===o?c:o))}if(p!==R.outputColorSpace||x!==R.toneMapping){p=R.outputColorSpace,x=R.toneMapping,u.defines={},ie.getTransfer(p)===me&&(u.defines.SRGB_TRANSFER="");const N=ux[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,R.setRenderTarget(v),R.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Mf=new vn,vf=new aa(1,1),_f=new rf(1),yf=new Ju,bf=new Np,Sf=new af,Fh=[],Oh=[],zh=new Float32Array(16),Bh=new Float32Array(9),Hh=new Float32Array(4);function fa(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Fh[i];if(a===void 0&&(a=new Float32Array(i),Fh[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Je(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function mo(s,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function dx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function px(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2fv(this.addr,t),Qe(e,t)}}function mx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;s.uniform3fv(this.addr,t),Qe(e,t)}}function gx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4fv(this.addr,t),Qe(e,t)}}function xx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;Hh.set(n),s.uniformMatrix2fv(this.addr,!1,Hh),Qe(e,n)}}function Mx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;Bh.set(n),s.uniformMatrix3fv(this.addr,!1,Bh),Qe(e,n)}}function vx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;zh.set(n),s.uniformMatrix4fv(this.addr,!1,zh),Qe(e,n)}}function _x(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2iv(this.addr,t),Qe(e,t)}}function bx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;s.uniform3iv(this.addr,t),Qe(e,t)}}function Sx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4iv(this.addr,t),Qe(e,t)}}function wx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ex(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2uiv(this.addr,t),Qe(e,t)}}function Tx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;s.uniform3uiv(this.addr,t),Qe(e,t)}}function Ax(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4uiv(this.addr,t),Qe(e,t)}}function go(s){return s.version===0&&(s.compareFunction=qu,s.needsUpdate=!0),s}function Rx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?a=go(vf):a=Mf,e.setTexture2D(t||a,i)}function Cx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bf,i)}function Px(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=go(_f):a=Sf,e.setTextureCube(t||a,i)}function Lx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yf,i)}function Ix(s){switch(s){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return Mx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Lx}}function Dx(s,t){s.uniform1fv(this.addr,t)}function Nx(s,t){const e=fa(t,this.size,2);s.uniform2fv(this.addr,e)}function kx(s,t){const e=fa(t,this.size,3);s.uniform3fv(this.addr,e)}function Ux(s,t){const e=fa(t,this.size,4);s.uniform4fv(this.addr,e)}function Fx(s,t){const e=fa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ox(s,t){const e=fa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function zx(s,t){const e=fa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Bx(s,t){s.uniform1iv(this.addr,t)}function Hx(s,t){s.uniform2iv(this.addr,t)}function Gx(s,t){s.uniform3iv(this.addr,t)}function Vx(s,t){s.uniform4iv(this.addr,t)}function Wx(s,t){s.uniform1uiv(this.addr,t)}function Xx(s,t){s.uniform2uiv(this.addr,t)}function qx(s,t){s.uniform3uiv(this.addr,t)}function $x(s,t){s.uniform4uiv(this.addr,t)}function Yx(s,t,e){const n=this.cache,i=t.length,a=mo(e,i);Je(n,a)||(s.uniform1iv(this.addr,a),Qe(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=go(vf):r=Mf;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||r,a[o])}function Zx(s,t,e){const n=this.cache,i=t.length,a=mo(e,i);Je(n,a)||(s.uniform1iv(this.addr,a),Qe(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||bf,a[r])}function Kx(s,t,e){const n=this.cache,i=t.length,a=mo(e,i);Je(n,a)||(s.uniform1iv(this.addr,a),Qe(n,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=go(_f):r=Sf;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||r,a[o])}function Jx(s,t,e){const n=this.cache,i=t.length,a=mo(e,i);Je(n,a)||(s.uniform1iv(this.addr,a),Qe(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||yf,a[r])}function Qx(s){switch(s){case 5126:return Dx;case 35664:return Nx;case 35665:return kx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return zx;case 5124:case 35670:return Bx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}}class jx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ix(e.type)}}class t1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qx(e.type)}}class e1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const Zo=/(\w+)(\])?(\[|\.)?/g;function Gh(s,t){s.seq.push(t),s.map[t.id]=t}function n1(s,t,e){const n=s.name,i=n.length;for(Zo.lastIndex=0;;){const a=Zo.exec(n),r=Zo.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){Gh(e,l===void 0?new jx(o,s,t):new t1(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new e1(o),Gh(e,u)),e=u}}}class Yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),c=t.getUniformLocation(e,o.name);n1(o,c,this)}const i=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Vh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const i1=37297;let s1=0;function a1(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Wh=new Wt;function r1(s){ie._getMatrix(Wh,ie.workingColorSpace,s);const t=`mat3( ${Wh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case no:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Xh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+a1(s.getShaderSource(t),o)}else return a}function o1(s,t){const e=r1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const l1={[hc]:"Linear",[uc]:"Reinhard",[fc]:"Cineon",[dc]:"ACESFilmic",[mc]:"AgX",[gc]:"Neutral",[pc]:"Custom"};function c1(s,t){const e=l1[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new W;function h1(){ie.getLuminanceCoefficients(_r);const s=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function f1(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d1(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Ra(s){return s!==""}function qh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $h(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(s){return s.replace(p1,m1)}function m1(s,t){const e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tc(e)}const g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(s){return s.replace(g1,x1)}function x1(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Zh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const M1={[Gr]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};function v1(s){return M1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _1={[Fa]:"ENVMAP_MODE_REFRACTION"};function y1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":_1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const b1={[cc]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function S1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":b1[s.combine]||"ENVMAP_BLENDING_NONE"}function w1(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=v1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y1(e),u=S1(e),f=u1(e),d=f1(a),p=i.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ra).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(x=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==zi?c1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,o1("linearToOutputTexel",e.outputColorSpace),h1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),r=tc(r),r=qh(r,e),r=$h(r,e),o=tc(o),o=qh(o,e),o=$h(o,e),r=Yh(r),o=Yh(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+r,S=g+m+o,b=Vh(i,i.VERTEX_SHADER,v),R=Vh(i,i.FRAGMENT_SHADER,S);i.attachShader(p,b),i.attachShader(p,R),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(I){if(s.debug.checkShaderErrors){const E=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(b)||"",k=i.getShaderInfoLog(R)||"",L=E.trim(),U=P.trim(),z=k.trim();let H=!0,q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,R);else{const V=Xh(i,b,"vertex"),K=Xh(i,R,"fragment");de("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+V+`
`+K)}else L!==""?Gt("WebGLProgram: Program Info Log:",L):(U===""||z==="")&&(q=!1);q&&(I.diagnostics={runnable:H,programLog:L,vertexShader:{log:U,prefix:x},fragmentShader:{log:z,prefix:m}})}i.deleteShader(b),i.deleteShader(R),M=new Yr(i,p),y=d1(i,p)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(p,i1)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=R,this}let E1=0;class T1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new A1(t),e.set(t,n)),n}}class A1{constructor(t){this.id=E1++,this.code=t,this.usedTimes=0}}function R1(s){return s===Cs||s===Qr||s===jr}function C1(s,t,e,n,i,a){const r=new Qu,o=new T1,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,y,N,I,E,P){const k=I.fog,L=E.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,H=t.get(M.envMap||U,z),q=f[M.type];let V=n.precision;M.precision!==null&&(V=n.getMaxPrecision(M.precision),V!==M.precision&&Gt("WebGLProgram.getParameters:",M.precision,"not supported, using",V,"instead."));const K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,et=K!==void 0?K.length:0;let _t=0;L.morphAttributes.position!==void 0&&(_t=1),L.morphAttributes.normal!==void 0&&(_t=2),L.morphAttributes.color!==void 0&&(_t=3);let Tt,j,ht,St;if(q){const yt=_i[q];Tt=yt.vertexShader,j=yt.fragmentShader}else{Tt=M.vertexShader,j=M.fragmentShader;const yt=o.getVertexShaderStage(M),xe=o.getFragmentShaderStage(M);o.update(M,yt,xe),ht=yt.id,St=xe.id}const Dt=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),Ht=E.isInstancedMesh===!0,Ae=E.isBatchedMesh===!0,Ut=!!M.map,he=!!M.matcap,ue=!!H,Yt=ue&&H.isPMREMTexture===!0,ln=!!M.aoMap,qe=!!M.lightMap,En=!!M.bumpMap&&M.wireframe===!1,Ie=!!M.normalMap,fi=!!M.displacementMap,je=!!M.emissiveMap,Wn=!!M.metalnessMap,Xn=!!M.roughnessMap,qn=M.anisotropy>0,G=M.clearcoat>0,$n=M.diffuseRoughness>0,Pe=M.dispersion>0,Le=M.retroreflectivity>0,vt=M.iridescence>0,$e=M.sheen>0,zt=M.transmission>0,Vt=qn&&!!M.anisotropyMap,F=G&&!!M.clearcoatMap,A=G&&!!M.clearcoatNormalMap,$=G&&!!M.clearcoatRoughnessMap,rt=$n&&!!M.diffuseRoughnessMap,at=vt&&!!M.iridescenceMap,ut=vt&&!!M.iridescenceThicknessMap,xt=$e&&!!M.sheenColorMap,nt=$e&&!!M.sheenRoughnessMap,it=!!M.specularMap,dt=!!M.specularColorMap,O=!!M.specularIntensityMap,st=zt&&!!M.transmissionMap,tt=zt&&!!M.thicknessMap,pt=!!M.gradientMap,ct=!!M.alphaMap,ft=M.alphaTest>0,It=!!M.alphaHash,Zt=!!M.extensions;let lt=zi;M.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(lt=s.toneMapping);const kt=Yt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,qt={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:Tt,fragmentShader:j,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:St,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:V,batching:Ae,batchingColor:Ae&&E._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&E.instanceColor!==null,instancingMorph:Ht&&E.morphTexture!==null,outputColorSpace:Dt===null?s.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ut,matcap:he,envMap:ue,envMapMode:ue&&H.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?kt.length-1:null,envMapSize:Yt?kt[0].width:null,aoMap:ln,lightMap:qe,bumpMap:En,normalMap:Ie,displacementMap:fi,emissiveMap:je,normalMapObjectSpace:Ie&&M.normalMapType===ep,normalMapTangentSpace:Ie&&M.normalMapType===to,packedNormalMap:Ie&&M.normalMapType===to&&R1(M.normalMap.format),metalnessMap:Wn,roughnessMap:Xn,anisotropy:qn,anisotropyMap:Vt,clearcoat:G,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:$n,diffuseRoughnessMap:rt,dispersion:Pe,retroreflection:Le,iridescence:vt,iridescenceMap:at,iridescenceThicknessMap:ut,sheen:$e,sheenColorMap:xt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:dt,specularIntensityMap:O,transmission:zt,transmissionMap:st,thicknessMap:tt,gradientMap:pt,opaque:M.transparent===!1&&M.blending===Ts&&M.alphaToCoverage===!1,alphaMap:ct,alphaTest:ft,alphaHash:It,combine:M.combine,mapUv:Ut&&d(M.map.channel),aoMapUv:ln&&d(M.aoMap.channel),lightMapUv:qe&&d(M.lightMap.channel),bumpMapUv:En&&d(M.bumpMap.channel),normalMapUv:Ie&&d(M.normalMap.channel),displacementMapUv:fi&&d(M.displacementMap.channel),emissiveMapUv:je&&d(M.emissiveMap.channel),metalnessMapUv:Wn&&d(M.metalnessMap.channel),roughnessMapUv:Xn&&d(M.roughnessMap.channel),anisotropyMapUv:Vt&&d(M.anisotropyMap.channel),clearcoatMapUv:F&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(M.sheenRoughnessMap.channel),specularMapUv:it&&d(M.specularMap.channel),specularColorMapUv:dt&&d(M.specularColorMap.channel),specularIntensityMapUv:O&&d(M.specularIntensityMap.channel),transmissionMapUv:st&&d(M.transmissionMap.channel),thicknessMapUv:tt&&d(M.thicknessMap.channel),alphaMapUv:ct&&d(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ie||qn),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!L.attributes.uv&&(Ut||ct),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&Ie===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:_t,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:P.filter(yt=>yt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ut&&M.map.isVideoTexture===!0&&ie.getTransfer(M.map.colorSpace)===me,decodeVideoTextureEmissive:je&&M.emissiveMap.isVideoTexture===!0&&ie.getTransfer(M.emissiveMap.colorSpace)===me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===we,flipSided:M.side===Ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Zt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&M.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function x(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const N in M.defines)y.push(N),y.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(m(y,M),g(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function m(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapPMREM),M.push(y.envMapMaxLod),M.push(y.envMapSize),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.diffuseRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.numSunLights),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numSunLightShadows),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.numLightProbeGrids),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function g(M,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function v(M){const y=f[M.type];let N;if(y){const I=_i[y];N=Ga.clone(I.uniforms)}else N=M.uniforms;return N}function S(M,y){let N=h.get(y);return N!==void 0?++N.usedTimes:(N=new w1(s,y,M,i),l.push(N),h.set(y,N)),N}function b(M){if(--M.usedTimes===0){const y=l.indexOf(M);l[y]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function R(M){o.remove(M)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:R,programs:l,dispose:T}}function P1(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function L1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Kh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Jh(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:r(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=r(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function c(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);const S=o(f,d,p,x,m,g);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):e.push(S)}function l(f,d,p,x,m,g){const v=o(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||L1),n.length>1&&n.sort(d||Kh),i.length>1&&i.sort(d||Kh)}function u(){for(let f=t,d=s.length;f<d;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:c,unshift:l,finish:u,sort:h}}function I1(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Jh,s.set(n,[r])):i>=a.length?(r=new Jh,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function D1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new gt};break;case"SpotLight":e={position:new W,direction:new W,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function N1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let k1=0;function U1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function F1(s){const t=new D1,e=N1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const i=new W,a=new Te,r=new Te;function o(l){let h=0,u=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,S=0,b=0,R=0,T=0,M=0,y=0,N=0,I=0;l.sort(U1);for(let P=0,k=l.length;P<k;P++){const L=l[P],U=L.color,z=L.intensity,H=L.distance;let q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Cs?q=L.shadow.map.texture:q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*z,u+=U.g*z,f+=U.b*z;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],z);I++}else if(L.isSunLight){const V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,et=e.get(L);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=q;const _t=K.getViewportCount();for(let Tt=0;Tt<_t;Tt++)n.sunShadowMatrix[x+Tt]=K.getMatrix(Tt),n.sunShadowCascade[x+Tt]=K._cascadeData[Tt];x+=_t,p++}n.sun[d]=V,d++}else if(L.isDirectionalLight){const V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,et=e.get(L);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=L.shadow.matrix,R++}n.directional[m]=V,m++}else if(L.isSpotLight){const V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(U).multiplyScalar(z),V.distance=H,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[v]=V;const K=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,K.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[v]=K.matrix,L.castShadow){const et=e.get(L);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=q,M++}v++}else if(L.isRectAreaLight){const V=t.get(L);V.color.copy(U).multiplyScalar(z),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=V,S++}else if(L.isPointLight){const V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const K=L.shadow,et=e.get(L);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,et.shadowCameraNear=K.camera.near,et.shadowCameraFar=K.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=V,g++}else if(L.isHemisphereLight){const V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(z),V.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[b]=V,b++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const E=n.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==b||E.numSunShadows!==p||E.numDirectionalShadows!==R||E.numPointShadows!==T||E.numSpotShadows!==M||E.numSpotMaps!==y||E.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+y-N,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=I,E.sunLength=d,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=b,E.numSunShadows=p,E.numDirectionalShadows=R,E.numPointShadows=T,E.numSpotShadows=M,E.numSpotMaps=y,E.numLightProbes=I,n.version=k1++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){const b=l[v];if(b.isSunLight){const R=n.sun[u];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),u++}else if(b.isDirectionalLight){const R=n.directional[f];R.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),f++}else if(b.isSpotLight){const R=n.spot[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const R=n.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),r.identity(),a.copy(b.matrixWorld),a.premultiply(g),r.extractRotation(a),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(r),R.halfHeight.applyMatrix4(r),x++}else if(b.isPointLight){const R=n.point[d];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){const R=n.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Qh(s){const t=new F1(s),e=[],n=[],i=[];function a(u){h.camera=u,e.length=0,n.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function O1(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Qh(s),t.set(i,[o])):a>=r.length?(o=new Qh(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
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
}`,H1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],G1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],jh=new Te,Sa=new W,Ko=new W;function V1(s,t,e){let n=new Ha;const i=new Ot,a=new Ot,r=new Ne,o=new nm,c=new im,l={},h=e.maxTextureSize,u={[Rs]:Ln,[Ln]:Rs,[we]:we},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:z1,fragmentShader:B1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Xe;p.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ee(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let g=this.type;this.render=function(T,M,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Id&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);const N=s.getRenderTarget(),I=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Es),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const k=g!==this.type;k&&M.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=T.length;L<U;L++){const z=T[L],H=z.shadow;if(H===void 0){Gt("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const q=H.getFrameExtents();i.multiply(q),a.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/q.x),i.x=a.x*q.x,H.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/q.y),i.y=a.y*q.y,H.mapSize.y=a.y));const V=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||k===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Aa){if(z.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Dn(i.x,i.y,{format:Cs,type:In,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new aa(i.x,i.y,ai),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=ns,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn}else z.isPointLight?(H.map=new Lc(i.x),H.map.depthTexture=new rf(i.x,wi)):(H.map=new Dn(i.x,i.y),H.map.depthTexture=new aa(i.x,i.y,wi)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=ns,this.type===Gr?(H.map.depthTexture.compareFunction=V?Xu:Wu,H.map.depthTexture.minFilter=Cn,H.map.depthTexture.magFilter=Cn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);const K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,y);const et=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let _t=0;_t<K;_t++){const Tt=H.getCamera(_t);if(z.isPointLight){const j=H.camera,ht=H.matrix,St=z.distance||j.far;St!==j.far&&(j.far=St,j.updateProjectionMatrix()),Sa.setFromMatrixPosition(z.matrixWorld),j.position.copy(Sa),Ko.copy(j.position),Ko.add(H1[_t]),j.up.copy(G1[_t]),j.lookAt(Ko),j.updateMatrixWorld(),ht.makeTranslation(-Sa.x,-Sa.y,-Sa.z),jh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(jh,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,_t),s.clear();else{_t===0&&(s.setRenderTarget(H.map),s.clear());const j=H.getViewport(_t);r.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),P.viewport(r)}n=H.getFrustum(_t),b(M,y,Tt,z,et,this.type)}H.isPointLightShadow!==!0&&this.type===Aa&&v(H,y),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(N,I,E)};function v(T,M){const y=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Dn(i.x,i.y,{format:Cs,type:In}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(M,null,y,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(M,null,y,d,x,null)}function S(T,M,y,N){let I=null;const E=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)I=E;else if(I=y.isPointLight===!0?c:o,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const P=I.uuid,k=M.uuid;let L=l[P];L===void 0&&(L={},l[P]=L);let U=L[k];U===void 0&&(U=I.clone(),L[k]=U,M.addEventListener("dispose",R)),I=U}if(I.visible=M.visible,I.wireframe=M.wireframe,N===Aa?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:u[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const P=s.properties.get(I);P.light=y}return I}function b(T,M,y,N,I,E){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Aa)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);const L=t.update(T),U=T.material;if(Array.isArray(U)){const z=L.groups;for(let H=0,q=z.length;H<q;H++){const V=z[H],K=U[V.materialIndex];if(K&&K.visible){const et=S(T,K,N,E);T.onBeforeShadow(s,T,M,y,L,et,V),s.renderBufferDirect(y,null,L,et,T,V),T.onAfterShadow(s,T,M,y,L,et,V)}}}else if(U.visible){const z=S(T,U,N,E);T.onBeforeShadow(s,T,M,y,L,z,null),s.renderBufferDirect(y,null,L,z,T,null),T.onAfterShadow(s,T,M,y,L,z,null)}}const k=T.children;for(let L=0,U=k.length;L<U;L++)b(k[L],M,y,N,I,E)}function R(T){T.target.removeEventListener("dispose",R);for(const y in l){const N=l[y],I=T.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function W1(s,t){function e(){let O=!1;const st=new Ne;let tt=null;const pt=new Ne(0,0,0,0);return{setMask:function(ct){tt!==ct&&!O&&(s.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){O=ct},setClear:function(ct,ft,It,Zt,lt){lt===!0&&(ct*=Zt,ft*=Zt,It*=Zt),st.set(ct,ft,It,Zt),pt.equals(st)===!1&&(s.clearColor(ct,ft,It,Zt),pt.copy(st))},reset:function(){O=!1,tt=null,pt.set(-1,0,0,0)}}}function n(){let O=!1,st=!1,tt=null,pt=null,ct=null;return{setReversed:function(ft){if(st!==ft){const It=t.get("EXT_clip_control");ft?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),st=ft;const Zt=ct;ct=null,this.setClear(Zt)}},getReversed:function(){return st},setTest:function(ft){ft?ot(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(ft){tt!==ft&&!O&&(s.depthMask(ft),tt=ft)},setFunc:function(ft){if(st&&(ft=fp[ft]),pt!==ft){switch(ft){case dl:s.depthFunc(s.NEVER);break;case pl:s.depthFunc(s.ALWAYS);break;case ml:s.depthFunc(s.LESS);break;case Ua:s.depthFunc(s.LEQUAL);break;case gl:s.depthFunc(s.EQUAL);break;case xl:s.depthFunc(s.GEQUAL);break;case Ml:s.depthFunc(s.GREATER);break;case vl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=ft}},setLocked:function(ft){O=ft},setClear:function(ft){ct!==ft&&(ct=ft,st&&(ft=1-ft),s.clearDepth(ft))},reset:function(){O=!1,tt=null,pt=null,ct=null,st=!1}}}function i(){let O=!1,st=null,tt=null,pt=null,ct=null,ft=null,It=null,Zt=null,lt=null;return{setTest:function(kt){O||(kt?ot(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(kt){st!==kt&&!O&&(s.stencilMask(kt),st=kt)},setFunc:function(kt,qt,yt){(tt!==kt||pt!==qt||ct!==yt)&&(s.stencilFunc(kt,qt,yt),tt=kt,pt=qt,ct=yt)},setOp:function(kt,qt,yt){(ft!==kt||It!==qt||Zt!==yt)&&(s.stencilOp(kt,qt,yt),ft=kt,It=qt,Zt=yt)},setLocked:function(kt){O=kt},setClear:function(kt){lt!==kt&&(s.clearStencil(kt),lt=kt)},reset:function(){O=!1,st=null,tt=null,pt=null,ct=null,ft=null,It=null,Zt=null,lt=null}}}const a=new e,r=new n,o=new i;let c={};const l=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,b=null,R=null,T=null,M=null,y=new gt(0,0,0),N=0,I=!1,E=null,P=null,k=null,L=null,U=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,q=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=q>=2);let K=null,et={};const _t=s.getParameter(s.SCISSOR_BOX),Tt=s.getParameter(s.VIEWPORT),j=new Ne().fromArray(_t),ht=new Ne().fromArray(Tt);function St(O,st,tt,pt){const ct=new Uint8Array(4),ft=s.createTexture();s.bindTexture(O,ft),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<tt;It++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(st+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ft}const Dt={};Dt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Dt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Dt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),r.setFunc(Ua),En(!1),Ie(ih),ot(s.CULL_FACE),ln(Es);function ot(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Ht(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ae(O,st){return f[O]!==st?(s.bindFramebuffer(O,st),f[O]=st,O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=st),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=st),!0):!1}function Ut(O,st){let tt=p,pt=!1;if(O){tt=d.get(st),tt===void 0&&(tt=[],d.set(st,tt));const ct=O.textures;if(tt.length!==ct.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,It=ct.length;ft<It;ft++)tt[ft]=s.COLOR_ATTACHMENT0+ft;tt.length=ct.length,pt=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,pt=!0);pt&&s.drawBuffers(tt)}function he(O){return x!==O?(s.useProgram(O),x=O,!0):!1}const ue={[Zs]:s.FUNC_ADD,[Nd]:s.FUNC_SUBTRACT,[kd]:s.FUNC_REVERSE_SUBTRACT};ue[Ud]=s.MIN,ue[Fd]=s.MAX;const Yt={[Od]:s.ZERO,[zd]:s.ONE,[Bd]:s.SRC_COLOR,[ku]:s.SRC_ALPHA,[qd]:s.SRC_ALPHA_SATURATE,[Wd]:s.DST_COLOR,[Gd]:s.DST_ALPHA,[Hd]:s.ONE_MINUS_SRC_COLOR,[Uu]:s.ONE_MINUS_SRC_ALPHA,[Xd]:s.ONE_MINUS_DST_COLOR,[Vd]:s.ONE_MINUS_DST_ALPHA,[$d]:s.CONSTANT_COLOR,[Yd]:s.ONE_MINUS_CONSTANT_COLOR,[Zd]:s.CONSTANT_ALPHA,[Kd]:s.ONE_MINUS_CONSTANT_ALPHA};function ln(O,st,tt,pt,ct,ft,It,Zt,lt,kt){if(O===Es){m===!0&&(Ht(s.BLEND),m=!1);return}if(m===!1&&(ot(s.BLEND),m=!0),O!==Dd){if(O!==g||kt!==I){if((v!==Zs||R!==Zs)&&(s.blendEquation(s.FUNC_ADD),v=Zs,R=Zs),kt)switch(O){case Ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case an:s.blendFunc(s.ONE,s.ONE);break;case sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ah:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:de("WebGLState: Invalid blending: ",O);break}else switch(O){case Ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case an:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sh:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",O);break}S=null,b=null,T=null,M=null,y.set(0,0,0),N=0,g=O,I=kt}return}ct=ct||st,ft=ft||tt,It=It||pt,(st!==v||ct!==R)&&(s.blendEquationSeparate(ue[st],ue[ct]),v=st,R=ct),(tt!==S||pt!==b||ft!==T||It!==M)&&(s.blendFuncSeparate(Yt[tt],Yt[pt],Yt[ft],Yt[It]),S=tt,b=pt,T=ft,M=It),(Zt.equals(y)===!1||lt!==N)&&(s.blendColor(Zt.r,Zt.g,Zt.b,lt),y.copy(Zt),N=lt),g=O,I=!1}function qe(O,st){O.side===we?Ht(s.CULL_FACE):ot(s.CULL_FACE);let tt=O.side===Ln;st&&(tt=!tt),En(tt),O.blending===Ts&&O.transparent===!1?ln(Es):ln(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);const pt=O.stencilWrite;o.setTest(pt),pt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),je(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function En(O){E!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),E=O)}function Ie(O){O!==Pd?(ot(s.CULL_FACE),O!==P&&(O===ih?s.cullFace(s.BACK):O===Ld?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),P=O}function fi(O){O!==k&&(H&&s.lineWidth(O),k=O)}function je(O,st,tt){O?(ot(s.POLYGON_OFFSET_FILL),(L!==st||U!==tt)&&(L=st,U=tt,r.getReversed()&&(st=-st,tt=-tt),s.polygonOffset(st,tt))):Ht(s.POLYGON_OFFSET_FILL)}function Wn(O){O?ot(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function Xn(O){O===void 0&&(O=s.TEXTURE0+z-1),K!==O&&(s.activeTexture(O),K=O)}function qn(O,st,tt){tt===void 0&&(K===null?tt=s.TEXTURE0+z-1:tt=K);let pt=et[tt];pt===void 0&&(pt={type:void 0,texture:void 0},et[tt]=pt),(pt.type!==O||pt.texture!==st)&&(K!==tt&&(s.activeTexture(tt),K=tt),s.bindTexture(O,st||Dt[O]),pt.type=O,pt.texture=st)}function G(){const O=et[K];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $n(){try{s.compressedTexImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function Pe(){try{s.compressedTexImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function Le(){try{s.texSubImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function vt(){try{s.texSubImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function $e(){try{s.compressedTexSubImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function zt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function Vt(){try{s.texStorage2D(...arguments)}catch(O){de("WebGLState:",O)}}function F(){try{s.texStorage3D(...arguments)}catch(O){de("WebGLState:",O)}}function A(){try{s.texImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function $(){try{s.texImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function rt(O){return u[O]!==void 0?u[O]:s.getParameter(O)}function at(O,st){u[O]!==st&&(s.pixelStorei(O,st),u[O]=st)}function ut(O){j.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function xt(O){ht.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ht.copy(O))}function nt(O,st){let tt=l.get(st);tt===void 0&&(tt=new WeakMap,l.set(st,tt));let pt=tt.get(O);pt===void 0&&(pt=s.getUniformBlockIndex(st,O.name),s.uniformBlockBinding(st,pt,pt),tt.set(O,pt))}function it(O,st,tt){const ct=l.get(st).get(O);c[ct]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ct,tt),c[ct]=tt)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,et={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,b=null,R=null,T=null,M=null,y=new gt(0,0,0),N=0,I=!1,E=null,P=null,k=null,L=null,U=null,j.set(0,0,s.canvas.width,s.canvas.height),ht.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ot,disable:Ht,bindFramebuffer:Ae,drawBuffers:Ut,useProgram:he,setBlending:ln,setMaterial:qe,setFlipSided:En,setCullFace:Ie,setLineWidth:fi,setPolygonOffset:je,setScissorTest:Wn,activeTexture:Xn,bindTexture:qn,unbindTexture:G,compressedTexImage2D:$n,compressedTexImage3D:Pe,texImage2D:A,texImage3D:$,pixelStorei:at,getParameter:rt,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:Vt,texStorage3D:F,texSubImage2D:Le,texSubImage3D:vt,compressedTexSubImage2D:$e,compressedTexSubImage3D:zt,scissor:ut,viewport:xt,reset:dt}}function X1(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ot,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(F=>p.delete(F));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,A){return m?new OffscreenCanvas(F,A):io("canvas")}function v(F,A,$){let rt=1;const at=Vt(F);if((at.width>$||at.height>$)&&(rt=$/Math.max(at.width,at.height)),rt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const ut=Math.floor(rt*at.width),xt=Math.floor(rt*at.height);f===void 0&&(f=g(ut,xt));const nt=A?g(ut,xt):f;return nt.width=ut,nt.height=xt,nt.getContext("2d").drawImage(F,0,0,ut,xt),Gt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+ut+"x"+xt+")."),nt}else return"data"in F&&Gt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),F;return F}function S(F){return F.generateMipmaps}function b(F){s.generateMipmap(F)}function R(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(F,A,$,rt,at,ut=!1){if(F!==null){if(s[F]!==void 0)return s[F];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let xt;rt&&(xt=t.get("EXT_texture_norm16"),xt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=A;if(A===s.RED&&($===s.FLOAT&&(nt=s.R32F),$===s.HALF_FLOAT&&(nt=s.R16F),$===s.UNSIGNED_BYTE&&(nt=s.R8),$===s.UNSIGNED_SHORT&&xt&&(nt=xt.R16_EXT),$===s.SHORT&&xt&&(nt=xt.R16_SNORM_EXT)),A===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(nt=s.R8UI),$===s.UNSIGNED_SHORT&&(nt=s.R16UI),$===s.UNSIGNED_INT&&(nt=s.R32UI),$===s.BYTE&&(nt=s.R8I),$===s.SHORT&&(nt=s.R16I),$===s.INT&&(nt=s.R32I)),A===s.RG&&($===s.FLOAT&&(nt=s.RG32F),$===s.HALF_FLOAT&&(nt=s.RG16F),$===s.UNSIGNED_BYTE&&(nt=s.RG8),$===s.UNSIGNED_SHORT&&xt&&(nt=xt.RG16_EXT),$===s.SHORT&&xt&&(nt=xt.RG16_SNORM_EXT)),A===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(nt=s.RG8UI),$===s.UNSIGNED_SHORT&&(nt=s.RG16UI),$===s.UNSIGNED_INT&&(nt=s.RG32UI),$===s.BYTE&&(nt=s.RG8I),$===s.SHORT&&(nt=s.RG16I),$===s.INT&&(nt=s.RG32I)),A===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),$===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),$===s.UNSIGNED_INT&&(nt=s.RGB32UI),$===s.BYTE&&(nt=s.RGB8I),$===s.SHORT&&(nt=s.RGB16I),$===s.INT&&(nt=s.RGB32I)),A===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),$===s.UNSIGNED_INT&&(nt=s.RGBA32UI),$===s.BYTE&&(nt=s.RGBA8I),$===s.SHORT&&(nt=s.RGBA16I),$===s.INT&&(nt=s.RGBA32I)),A===s.RGB&&($===s.UNSIGNED_SHORT&&xt&&(nt=xt.RGB16_EXT),$===s.SHORT&&xt&&(nt=xt.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),A===s.RGBA){const it=ut?no:ie.getTransfer(at);$===s.FLOAT&&(nt=s.RGBA32F),$===s.HALF_FLOAT&&(nt=s.RGBA16F),$===s.UNSIGNED_BYTE&&(nt=it===me?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&xt&&(nt=xt.RGBA16_EXT),$===s.SHORT&&xt&&(nt=xt.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(F,A){let $;return F?A===null||A===wi||A===sa?$=s.DEPTH24_STENCIL8:A===ai?$=s.DEPTH32F_STENCIL8:A===Oa&&($=s.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===wi||A===sa?$=s.DEPTH_COMPONENT24:A===ai?$=s.DEPTH_COMPONENT32F:A===Oa&&($=s.DEPTH_COMPONENT16),$}function y(F,A){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==fn&&F.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function N(F){const A=new WeakRef(F);n.get(F).__ref=A,p.add(A),x.register(F,A,A)}function I(F){const A=n.get(F).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function E(F){k(F.target)}function P(F){L(F.target)}function k(F){F.removeEventListener("dispose",E),I(F),z(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function L(F){F.removeEventListener("dispose",P),I(F),q(F)}function U(){for(const F of p){const A=F.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):k(A))}p.clear(),u.clear()}function z(F){const A=n.get(F);if(A.__webglInit===void 0)return;const $=F.source,rt=d.get($);if(rt){const at=rt[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&H(F),Object.keys(rt).length===0&&d.delete($)}n.remove(F)}function H(F){const A=n.get(F);s.deleteTexture(A.__webglTexture);const $=F.source,rt=d.get($);delete rt[A.__cacheKey],r.memory.textures--}function q(F){const A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();const $=F.depthTexture;if($&&$.renderTarget===F&&k($),F.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(A.__webglFramebuffer[at]))for(let ut=0;ut<A.__webglFramebuffer[at].length;ut++)s.deleteFramebuffer(A.__webglFramebuffer[at][ut]);else s.deleteFramebuffer(A.__webglFramebuffer[at]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[at])}else{if(Array.isArray(A.__webglFramebuffer))for(let at=0;at<A.__webglFramebuffer.length;at++)s.deleteFramebuffer(A.__webglFramebuffer[at]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let at=0;at<A.__webglColorRenderbuffer.length;at++)A.__webglColorRenderbuffer[at]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[at]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const rt=F.textures;for(let at=0,ut=rt.length;at<ut;at++){const xt=n.get(rt[at]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),r.memory.textures--),n.remove(rt[at])}n.remove(F)}let V=0;function K(){V=0}function et(){return V}function _t(F){V=F}function Tt(){const F=V;return F>=i.maxTextures&&Gt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,F}function j(F){const A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function ht(F,A){const $=n.get(F);if(F.isVideoTexture&&$e(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){const rt=F.image;if(rt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{qe($,F,A);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+A)}function St(F,A){const $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){qe($,F,A);return}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+A)}function Dt(F,A){const $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){qe($,F,A);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+A)}function ot(F,A){const $=n.get(F);if(F.version>0&&$.__version!==F.version){En($,F,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+A)}const Ht={[_l]:s.REPEAT,[Fi]:s.CLAMP_TO_EDGE,[yl]:s.MIRRORED_REPEAT},Ae={[fn]:s.NEAREST,[jd]:s.NEAREST_MIPMAP_NEAREST,[Qa]:s.NEAREST_MIPMAP_LINEAR,[Cn]:s.LINEAR,[To]:s.LINEAR_MIPMAP_NEAREST,[ji]:s.LINEAR_MIPMAP_LINEAR},Ut={[ip]:s.NEVER,[qu]:s.ALWAYS,[sp]:s.LESS,[Wu]:s.LEQUAL,[ap]:s.EQUAL,[Xu]:s.GEQUAL,[rp]:s.GREATER,[op]:s.NOTEQUAL};function he(F,A){if(A.type===ai&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Cn||A.magFilter===To||A.magFilter===Qa||A.magFilter===ji||A.minFilter===Cn||A.minFilter===To||A.minFilter===Qa||A.minFilter===ji)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,Ht[A.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,Ht[A.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,Ht[A.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,Ae[A.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,Ae[A.minFilter]),A.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,Ut[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fn||A.minFilter!==Qa&&A.minFilter!==ji||A.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ue(F,A){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",E),N(A));const rt=A.source;let at=d.get(rt);at===void 0&&(at={},d.set(rt,at));const ut=j(A);if(ut!==F.__cacheKey){at[ut]===void 0&&(at[ut]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,$=!0),at[ut].usedTimes++;const xt=at[F.__cacheKey];xt!==void 0&&(at[F.__cacheKey].usedTimes--,xt.usedTimes===0&&H(A)),F.__cacheKey=ut,F.__webglTexture=at[ut].texture}return $}function Yt(F,A,$){return Math.floor(Math.floor(F/$)/A)}function ln(F,A,$,rt){const ut=F.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,$,rt,A.data);else{ut.sort((O,st)=>O.start-st.start);let xt=0;for(let O=1;O<ut.length;O++){const st=ut[xt],tt=ut[O],pt=st.start+st.count,ct=Yt(tt.start,A.width,4),ft=Yt(st.start,A.width,4);tt.start<=pt+1&&ct===ft&&Yt(tt.start+tt.count-1,A.width,4)===ct?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++xt,ut[xt]=tt)}ut.length=xt+1;const nt=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let O=0,st=ut.length;O<st;O++){const tt=ut[O],pt=Math.floor(tt.start/4),ct=Math.ceil(tt.count/4),ft=pt%A.width,It=Math.floor(pt/A.width),Zt=ct,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,It),e.texSubImage2D(s.TEXTURE_2D,0,ft,It,Zt,lt,$,rt,A.data)}F.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function qe(F,A,$){let rt=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(rt=s.TEXTURE_3D);const at=ue(F,A),ut=A.source;e.bindTexture(rt,F.__webglTexture,s.TEXTURE0+$);const xt=n.get(ut);if(ut.version!==xt.__version||at===!0){if(e.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const lt=ie.getPrimaries(ie.workingColorSpace),kt=A.colorSpace===Qi?null:ie.getPrimaries(A.colorSpace),qt=A.colorSpace===Qi||lt===kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let it=v(A.image,!1,i.maxTextureSize);it=zt(A,it);const dt=a.convert(A.format,A.colorSpace),O=a.convert(A.type);let st=T(A.internalFormat,dt,O,A.normalized,A.colorSpace,A.isVideoTexture);he(rt,A);let tt;const pt=A.mipmaps,ct=A.isVideoTexture!==!0,ft=xt.__version===void 0||at===!0,It=ut.dataReady,Zt=y(A,it);if(A.isDepthTexture)st=M(A.format===ts,A.type),ft&&(ct?e.texStorage2D(s.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,st,it.width,it.height,0,dt,O,null));else if(A.isDataTexture)if(pt.length>0){ct&&ft&&e.texStorage2D(s.TEXTURE_2D,Zt,st,pt[0].width,pt[0].height);for(let lt=0,kt=pt.length;lt<kt;lt++)tt=pt[lt],ct?It&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,tt.width,tt.height,dt,O,tt.data):e.texImage2D(s.TEXTURE_2D,lt,st,tt.width,tt.height,0,dt,O,tt.data);A.generateMipmaps=!1}else ct?(ft&&e.texStorage2D(s.TEXTURE_2D,Zt,st,it.width,it.height),It&&ln(A,it,dt,O)):e.texImage2D(s.TEXTURE_2D,0,st,it.width,it.height,0,dt,O,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ct&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,st,pt[0].width,pt[0].height,it.depth);for(let lt=0,kt=pt.length;lt<kt;lt++)if(tt=pt[lt],A.format!==bi)if(dt!==null)if(ct){if(It)if(A.layerUpdates.size>0){const qt=Ih(tt.width,tt.height,A.format,A.type);for(const yt of A.layerUpdates){const xe=tt.data.subarray(yt*qt/tt.data.BYTES_PER_ELEMENT,(yt+1)*qt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,yt,tt.width,tt.height,1,dt,xe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,tt.width,tt.height,it.depth,dt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,st,tt.width,tt.height,it.depth,0,tt.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?It&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,tt.width,tt.height,it.depth,dt,O,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,st,tt.width,tt.height,it.depth,0,dt,O,tt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ct&&ft&&e.texStorage2D(s.TEXTURE_2D,Zt,st,pt[0].width,pt[0].height);for(let lt=0,kt=pt.length;lt<kt;lt++)tt=pt[lt],A.format!==bi?dt!==null?ct?It&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,tt.width,tt.height,dt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,st,tt.width,tt.height,0,tt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?It&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,tt.width,tt.height,dt,O,tt.data):e.texImage2D(s.TEXTURE_2D,lt,st,tt.width,tt.height,0,dt,O,tt.data)}else if(A.isDataArrayTexture)if(ct){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,st,it.width,it.height,it.depth),It)if(A.layerUpdates.size>0){const lt=Ih(it.width,it.height,A.format,A.type);for(const kt of A.layerUpdates){const qt=it.data.subarray(kt*lt/it.data.BYTES_PER_ELEMENT,(kt+1)*lt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,kt,it.width,it.height,1,dt,O,qt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,O,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,dt,O,it.data);else if(A.isData3DTexture)ct?(ft&&e.texStorage3D(s.TEXTURE_3D,Zt,st,it.width,it.height,it.depth),It&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,O,it.data)):e.texImage3D(s.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,dt,O,it.data);else if(A.isFramebufferTexture){if(ft)if(ct)e.texStorage2D(s.TEXTURE_2D,Zt,st,it.width,it.height);else{let lt=it.width,kt=it.height;for(let qt=0;qt<Zt;qt++)e.texImage2D(s.TEXTURE_2D,qt,st,lt,kt,0,dt,O,null),lt>>=1,kt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){const lt=s.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),it.parentNode!==lt){lt.appendChild(it),u.add(A),lt.onpaint=kt=>{const qt=kt.changedElements;for(const yt of u)qt.includes(yt.image)&&(yt.needsUpdate=!0)},lt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,it);else{const qt=s.RGBA,yt=s.RGBA,xe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,qt,yt,xe,it)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ct&&ft){const lt=Vt(pt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,st,lt.width,lt.height)}for(let lt=0,kt=pt.length;lt<kt;lt++)tt=pt[lt],ct?It&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,dt,O,tt):e.texImage2D(s.TEXTURE_2D,lt,st,dt,O,tt);A.generateMipmaps=!1}else if(ct){if(ft){const lt=Vt(it);e.texStorage2D(s.TEXTURE_2D,Zt,st,lt.width,lt.height)}It&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,O,it)}else e.texImage2D(s.TEXTURE_2D,0,st,dt,O,it);S(A)&&A.mipmapsAutoUpdate===!0&&b(rt),xt.__version=ut.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function En(F,A,$){if(A.image.length!==6)return;const rt=ue(F,A),at=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+$);const ut=n.get(at);if(at.version!==ut.__version||rt===!0){e.activeTexture(s.TEXTURE0+$);const xt=ie.getPrimaries(ie.workingColorSpace),nt=A.colorSpace===Qi?null:ie.getPrimaries(A.colorSpace),it=A.colorSpace===Qi||xt===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);const dt=A.isCompressedTexture||A.image[0].isCompressedTexture,O=A.image[0]&&A.image[0].isDataTexture,st=[];for(let yt=0;yt<6;yt++)!dt&&!O?st[yt]=v(A.image[yt],!0,i.maxCubemapSize):st[yt]=O?A.image[yt].image:A.image[yt],st[yt]=zt(A,st[yt]);const tt=st[0],pt=a.convert(A.format,A.colorSpace),ct=a.convert(A.type);let ft=T(A.internalFormat,pt,ct,A.normalized,A.colorSpace);const It=A.isVideoTexture!==!0,Zt=ut.__version===void 0||rt===!0,lt=at.dataReady;let kt=y(A,tt);he(s.TEXTURE_CUBE_MAP,A);let qt;if(A.isDepthTexture){if(ft=M(A.format===ts,A.type),Zt)if(It)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ft,tt.width,tt.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,tt.width,tt.height,0,pt,ct,null)}else if(dt){It&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,ft,tt.width,tt.height);for(let yt=0;yt<6;yt++){qt=st[yt].mipmaps;for(let xe=0;xe<qt.length;xe++){const tn=qt[xe];A.format!==bi?pt!==null?It?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe,0,0,tn.width,tn.height,pt,tn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe,ft,tn.width,tn.height,0,tn.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe,0,0,tn.width,tn.height,pt,ct,tn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe,ft,tn.width,tn.height,0,pt,ct,tn.data)}}}else{if(qt=A.mipmaps,It&&Zt){qt.length>0&&kt++;const yt=Vt(st[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,ft,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(O){It?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,st[yt].width,st[yt].height,pt,ct,st[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,st[yt].width,st[yt].height,0,pt,ct,st[yt].data);for(let xe=0;xe<qt.length;xe++){const Vi=qt[xe].image[yt].image;It?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe+1,0,0,Vi.width,Vi.height,pt,ct,Vi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe+1,ft,Vi.width,Vi.height,0,pt,ct,Vi.data)}}else{It?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,pt,ct,st[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,pt,ct,st[yt]);for(let xe=0;xe<qt.length;xe++){const tn=qt[xe];It?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe+1,0,0,pt,ct,tn.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe+1,ft,pt,ct,tn.image[yt])}}}S(A)&&A.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ut.__version=at.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Ie(F,A,$,rt,at,ut){const xt=a.convert($.format,$.colorSpace),nt=a.convert($.type),it=T($.internalFormat,xt,nt,$.normalized,$.colorSpace),dt=n.get(A),O=n.get($);if(O.__renderTarget=A,!dt.__hasExternalTextures){const st=Math.max(1,A.width>>ut),tt=Math.max(1,A.height>>ut);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,ut,it,st,tt,A.depth,0,xt,nt,null):e.texImage2D(at,ut,it,st,tt,0,xt,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,F),vt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,at,O.__webglTexture,0,Le(A)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,at,O.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function fi(F,A,$){if(s.bindRenderbuffer(s.RENDERBUFFER,F),A.depthBuffer){const rt=A.depthTexture,at=rt&&rt.isDepthTexture?rt.type:null,ut=M(A.stencilBuffer,at),xt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le(A),ut,A.width,A.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le(A),ut,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ut,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,F)}else{const rt=A.textures;for(let at=0;at<rt.length;at++){const ut=rt[at],xt=a.convert(ut.format,ut.colorSpace),nt=a.convert(ut.type),it=T(ut.internalFormat,xt,nt,ut.normalized,ut.colorSpace);vt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le(A),it,A.width,A.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le(A),it,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,it,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function je(F,A,$){const rt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const at=n.get(A.depthTexture);at.__renderTarget=A;const ut=rt?A.depthTexture.image[0]:A.depthTexture.image;(!at.__webglTexture||ut.width!==A.width||ut.height!==A.height)&&(ut.width=A.width,ut.height=A.height,A.depthTexture.needsUpdate=!0),rt?ot(A.depthTexture,0):ht(A.depthTexture,0);const xt=at.__webglTexture,nt=Le(A),it=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,dt=A.depthTexture.format===ts?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===ns)vt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,it,xt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,dt,it,xt,0);else if(A.depthTexture.format===ts)vt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,it,xt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,dt,it,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wn(F){const A=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){const rt=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),rt){const at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,rt.removeEventListener("dispose",at)};rt.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=rt}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let rt=0;rt<6;rt++)je(A.__webglFramebuffer[rt],F,rt);else F.texture.mipmaps.length>0?je(A.__webglFramebuffer[0],F,0):je(A.__webglFramebuffer,F,0);else if($){A.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[rt]),A.__webglDepthbuffer[rt]===void 0)A.__webglDepthbuffer[rt]=s.createRenderbuffer(),fi(A.__webglDepthbuffer[rt],F,!1);else{const at=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,ut)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),fi(A.__webglDepthbuffer,F,!1);else{const at=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xn(F,A,$){const rt=n.get(F);A!==void 0&&Ie(rt.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Wn(F)}function qn(F){const A=F.texture,$=n.get(F),rt=n.get(A);F.addEventListener("dispose",P),N(F);const at=F.textures,ut=F.isWebGLCubeRenderTarget===!0,xt=at.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=A.version,r.memory.textures++),ut){$.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0){$.__webglFramebuffer[nt]=[];for(let it=0;it<A.mipmaps.length;it++)$.__webglFramebuffer[nt][it]=s.createFramebuffer()}else $.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let nt=0;nt<A.mipmaps.length;nt++)$.__webglFramebuffer[nt]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(xt)for(let nt=0,it=at.length;nt<it;nt++){const dt=n.get(at[nt]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),r.memory.textures++)}if(F.samples>0&&vt(F)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){const it=at[nt];$.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[nt]);const dt=a.convert(it.format,it.colorSpace),O=a.convert(it.type),st=T(it.internalFormat,dt,O,it.normalized,it.colorSpace,F.isXRRenderTarget===!0),tt=Le(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,st,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,$.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),fi($.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),he(s.TEXTURE_CUBE_MAP,A);for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)Ie($.__webglFramebuffer[nt][it],F,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else Ie($.__webglFramebuffer[nt],F,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);S(A)?b(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let nt=0,it=at.length;nt<it;nt++){const dt=at[nt],O=n.get(dt);let st=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(st=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,O.__webglTexture),he(st,dt),Ie($.__webglFramebuffer,F,dt,s.COLOR_ATTACHMENT0+nt,st,0),S(dt)&&b(st)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(nt=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,rt.__webglTexture),he(nt,A),A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)Ie($.__webglFramebuffer[it],F,A,s.COLOR_ATTACHMENT0,nt,it);else Ie($.__webglFramebuffer,F,A,s.COLOR_ATTACHMENT0,nt,0);S(A)?b(nt):A.mipmaps.length>0&&s.texParameteri(nt,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Wn(F)}function G(F){const A=F.textures;for(let $=0,rt=A.length;$<rt;$++){const at=A[$];if(S(at)&&at.mipmapsAutoUpdate===!0){const ut=R(F),xt=n.get(at).__webglTexture;e.bindTexture(ut,xt),b(ut),e.unbindTexture()}}}const $n=[];function Pe(F){if(F.samples>0){if(vt(F)===!1){const A=F.textures,$=F.width,rt=F.height;let at=s.COLOR_BUFFER_BIT;const ut=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(F),nt=A.length>1;if(nt)for(let dt=0;dt<A.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let dt=0;dt<A.length;dt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);const O=n.get(A[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,$,rt,0,0,$,rt,at,s.NEAREST),c===!0&&($n.length=0,$n.push(s.COLOR_ATTACHMENT0+dt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&$n.push(ut),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$n))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let dt=0;dt<A.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);const O=n.get(A[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,O,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){const A=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Le(F){return Math.min(i.maxSamples,F.samples)}function vt(F){const A=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function $e(F){const A=r.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function zt(F,A){const $=F.colorSpace,rt=F.format,at=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==eo&&$!==Qi&&(ie.getTransfer($)===me?(rt!==bi||at!==Hn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",$)),A}function Vt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=Tt,this.resetTextureUnits=K,this.getTextureUnits=et,this.setTextureUnits=_t,this.setTexture2D=ht,this.setTexture2DArray=St,this.setTexture3D=Dt,this.setTextureCube=ot,this.rebindTextures=Xn,this.setupRenderTarget=qn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Wn,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=vt,this.dispose=U}function q1(s,t){function e(n,i=Qi){let a;const r=ie.getTransfer(i);if(n===Hn)return s.UNSIGNED_BYTE;if(n===Mc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Bu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ou)return s.BYTE;if(n===zu)return s.SHORT;if(n===Oa)return s.UNSIGNED_SHORT;if(n===xc)return s.INT;if(n===wi)return s.UNSIGNED_INT;if(n===ai)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===Gu)return s.ALPHA;if(n===Vu)return s.RGB;if(n===bi)return s.RGBA;if(n===ns)return s.DEPTH_COMPONENT;if(n===ts)return s.DEPTH_STENCIL;if(n===_c)return s.RED;if(n===yc)return s.RED_INTEGER;if(n===Cs)return s.RG;if(n===bc)return s.RG_INTEGER;if(n===Sc)return s.RGBA_INTEGER;if(n===Vr||n===Wr||n===Xr||n===qr)if(r===me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Vr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Vr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Sl||n===wl||n===El)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===bl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Qr||n===Ll)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Tl||n===Al)return r===me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Rl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return a.COMPRESSED_R11_EAC;if(n===Pl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Qr)return a.COMPRESSED_RG11_EAC;if(n===Ll)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Il||n===Dl||n===Nl||n===kl||n===Ul||n===Fl||n===Ol||n===zl||n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Il)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===$l||n===Yl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===ql)return r===me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Kl||n===jr||n===Jl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Zl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const $1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y1=`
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

}`;class Z1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new of(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gn({vertexShader:$1,fragmentShader:Y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K1 extends Ls{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new Z1,g={},v=e.getContextAttributes();let S=null,b=null;const R=[],T=[],M=new Ot;let y=null,N=null;const I=new Kn;I.viewport=new Ne;const E=new Kn;E.viewport=new Ne;const P=[I,E],k=new rm;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ht=R[j];return ht===void 0&&(ht=new Do,R[j]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(j){let ht=R[j];return ht===void 0&&(ht=new Do,R[j]=ht),ht.getGripSpace()},this.getHand=function(j){let ht=R[j];return ht===void 0&&(ht=new Do,R[j]=ht),ht.getHandSpace()};function z(j){const ht=T.indexOf(j.inputSource);if(ht===-1)return;const St=R[ht];St!==void 0&&(St.update(j.inputSource,j.frame,l||r),St.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",q);for(let j=0;j<R.length;j++){const ht=T[j];ht!==null&&(T[j]=null,R[j].disconnect(ht))}L=null,U=null,m.reset();for(const j in g)delete g[j];if(t.setRenderTarget(S),d=null,f=null,u=null,i=null,b=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(M.width,M.height,!1),N!==null){const j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Dt=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?ts:ns,Dt=v.stencil?sa:wi);const Ht={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(Ht),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Dn(f.textureWidth,f.textureHeight,{format:bi,type:Hn,depthTexture:new aa(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Dn(d.framebufferWidth,d.framebufferHeight,{format:bi,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(j){for(let ht=0;ht<j.removed.length;ht++){const St=j.removed[ht],Dt=T.indexOf(St);Dt>=0&&(T[Dt]=null,R[Dt].disconnect(St))}for(let ht=0;ht<j.added.length;ht++){const St=j.added[ht];let Dt=T.indexOf(St);if(Dt===-1){for(let Ht=0;Ht<R.length;Ht++)if(Ht>=T.length){T.push(St),Dt=Ht;break}else if(T[Ht]===null){T[Ht]=St,Dt=Ht;break}if(Dt===-1)break}const ot=R[Dt];ot&&ot.connect(St)}}function V(j,ht){ht===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ht.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ht=j.near,St=j.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(St=m.depthFar)),k.near=E.near=I.near=ht,k.far=E.far=I.far=St,(L!==k.near||U!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,U=k.far),k.layers.mask=j.layers.mask|6,I.layers.mask=k.layers.mask&-5,E.layers.mask=k.layers.mask&-3;const Dt=j.parent,ot=k.cameras;V(k,Dt);for(let Ht=0;Ht<ot.length;Ht++)V(ot[Ht],Dt);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),K(j,k,Dt)};function K(j,ht,St){St===null?j.matrix.copy(ht.matrixWorld):(j.matrix.copy(St.matrixWorld),j.matrix.invert(),j.matrix.multiply(ht.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ba*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(j){return g[j]};let et=null;function _t(j,ht){if(h=ht.getViewerPose(l||r),p=ht,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Dt=!1;St.length!==k.cameras.length&&(k.cameras.length=0,Dt=!0);for(let Ut=0;Ut<St.length;Ut++){const he=St[Ut];let ue=null;if(d!==null)ue=d.getViewport(he);else{const ln=u.getViewSubImage(f,he);ue=ln.viewport,Ut===0&&(t.setRenderTargetTextures(b,ln.colorTexture,ln.depthStencilTexture),t.setRenderTarget(b))}let Yt=P[Ut];Yt===void 0&&(Yt=new Kn,Yt.layers.enable(Ut),Yt.viewport=new Ne,P[Ut]=Yt),Yt.matrix.fromArray(he.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(he.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ue.x,ue.y,ue.width,ue.height),Ut===0&&(k.matrix.copy(Yt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Dt===!0&&k.cameras.push(Yt)}const ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Ut=u.getDepthInformation(St[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,i.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<St.length;Ut++){const he=St[Ut].camera;if(he){let ue=g[he];ue||(ue=new of,g[he]=ue);const Yt=u.getCameraImage(he);ue.sourceTexture=Yt}}}}for(let St=0;St<R.length;St++){const Dt=T[St],ot=R[St];Dt!==null&&ot!==void 0&&ot.update(Dt,ht,l||r)}et&&et(j,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}const Tt=new pf;Tt.setAnimationLoop(_t),this.setAnimationLoop=function(j){et=j},this.dispose=function(){}}}const J1=new Te,wf=new Wt;wf.set(-1,0,0,0,1,0,0,0,1);function Q1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lf(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,S,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),x(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=t.get(g),S=v.envMap,b=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(J1.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function j1(s,t,e,n){let i={},a={};function r(v,S){const b=S.program;n.uniformBlockBinding(v,b,i[v.id])}function o(v,S){let b=i[v.id];b===void 0&&(p(v),b=c(v),i[v.id]=b,v.addEventListener("dispose",m));const R=S.program;n.updateUBOMapping(v,R);const T=t.render.frame;a[v.id]!==T&&(l(v),a[v.id]=T)}function c(v){const S=s.createBuffer(),b=v.__size,R=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,b,R),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function l(v){const S=i[v.id],b=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,M=b.length;T<M;T++){const y=b[T];if(Array.isArray(y))for(let N=0,I=y.length;N<I;N++)h(y[N],T,N,R);else h(y,T,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,b,R){if(f(v,S,b,R)===!0){const T=v.__offset,M=v.value;if(Array.isArray(M)){let y=0;for(let N=0;N<M.length;N++){const I=M[N],E=x(I,!0);u(I,v.__data,y),y+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function u(v,S,b){typeof v=="number"||typeof v=="boolean"?S[b]=v:v.isMatrix3?(S[b]=v.elements[0],S[b+1]=v.elements[1],S[b+2]=v.elements[2],S[b+3]=0,S[b+4]=v.elements[3],S[b+5]=v.elements[4],S[b+6]=v.elements[5],S[b+7]=0,S[b+8]=v.elements[6],S[b+9]=v.elements[7],S[b+10]=v.elements[8],S[b+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-b),b):v.toArray(S,b)}function f(v,S,b,R){const T=v.value,M=S+"_"+b;if(Array.isArray(T)){R[M]===void 0&&(R[M]=[]);const y=R[M];let N=!1;for(let I=0;I<T.length;I++)d(T[I],y,I)===!0&&(N=!0);return N}return d(T,R,M)}function d(v,S,b){if(S[b]===void 0)return typeof v=="number"||typeof v=="boolean"?S[b]=v:ArrayBuffer.isView(v)?S[b]=v.slice():S[b]=v.clone(),!0;{const R=S[b];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return S[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){const S=v.uniforms;let b=0;const R=16;for(let M=0,y=S.length;M<y;M++){const N=Array.isArray(S[M])?S[M]:[S[M]];for(let I=0,E=N.length;I<E;I++){const P=N[I],k=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(S[M])||Array.isArray(P.value);let U=b;for(let H=0,q=k.length;H<q;H++){const V=k[H],K=x(V,L),et=b%R,_t=et%K.boundary,Tt=et+_t;b+=_t,Tt!==0&&R-Tt<K.storage&&(b+=R-Tt),H===0&&(U=b),b+=K.storage}const z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new z((b-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}const T=b%R;return T>0&&(b+=R-T),v.__size=b,v.__cache={},this}function x(v,S){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){const S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete a[S.id]}function g(){for(const v in i)s.deleteBuffer(i[v]);i={},a={}}return{bind:r,update:o,dispose:g}}const tM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let pi=null;function eM(){return pi===null&&(pi=new sf(tM,16,16,Cs,In),pi.name="DFG_LUT",pi.minFilter=Cn,pi.magFilter=Cn,pi.wrapS=Fi,pi.wrapT=Fi,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}class Ef{constructor(t={}){const{canvas:e=hp(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const x=d,m=new Set([Sc,bc,yc]),g=new Set([Hn,wi,Oa,sa,Mc,vc]),v=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let R=null,T=null;const M=[],y=[];let N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let E=!1,P=null,k=null,L=null,U=null;this._outputColorSpace=Bn;let z=0,H=0,q=null,V=-1,K=null;const et=new Ne,_t=new Ne;let Tt=null;const j=new gt(0);let ht=0,St=e.width,Dt=e.height,ot=1,Ht=null,Ae=null;const Ut=new Ne(0,0,St,Dt),he=new Ne(0,0,St,Dt);let ue=!1;const Yt=new Ha,ln=new Rc;let qe=!1,En=!1;const Ie=new Te,fi=new W,je=new Ne,Wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xn=!1;function qn(){return q===null?ot:1}let G=n;function $n(C,B){return e.getContext(C,B)}let Pe,Le,vt,$e,zt,Vt,F,A,$,rt,at,ut,xt,nt,it,dt,O,st,tt,pt,ct,ft,It;try{const C={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lc}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),G===null){const B="webgl2";if(G=$n(B,C),G===null)throw $n(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(C){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),de("WebGLRenderer: "+C.message),C}function Zt(){Pe=new ax(G),Pe.init(),ct=new q1(G,Pe),Le=new Yg(G,Pe,t,ct),vt=new W1(G,Pe),Le.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),k=G.createFramebuffer(),L=G.createFramebuffer(),U=G.createFramebuffer(),$e=new lx(G),zt=new P1,Vt=new X1(G,Pe,vt,zt,Le,ct,$e),F=new sx(I),A=new hm(G),ft=new qg(G,A),$=new rx(G,A,$e,ft),rt=new hx(G,$,A,ft,$e),st=new cx(G,Le,Vt),it=new Zg(zt),at=new C1(I,F,Pe,Le,ft,it),ut=new Q1(I,zt),xt=new I1,nt=new O1(Pe),O=new Xg(I,F,vt,rt,p,c),dt=new V1(I,rt,Le),It=new j1(G,$e,Le,vt),tt=new $g(G,Pe,$e),pt=new ox(G,Pe,$e),$e.programs=at.programs,I.capabilities=Le,I.extensions=Pe,I.properties=zt,I.renderLists=xt,I.shadowMap=dt,I.state=vt,I.info=$e}x!==Hn&&(N=new fx(x,e.width,e.height,o,i,a));const lt=new K1(I,G);this.xr=lt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const C=Pe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Pe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(C){C!==void 0&&(ot=C,this.setSize(St,Dt,!1))},this.getSize=function(C){return C.set(St,Dt)},this.setSize=function(C,B,J=!0){if(lt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=C,Dt=B,e.width=Math.floor(C*ot),e.height=Math.floor(B*ot),J===!0&&(e.style.width=C+"px",e.style.height=B+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(St*ot,Dt*ot).floor()},this.setDrawingBufferSize=function(C,B,J){St=C,Dt=B,ot=J,e.width=Math.floor(C*J),e.height=Math.floor(B*J),this.setViewport(0,0,C,B)},this.setEffects=function(C){if(x===Hn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let B=0;B<C.length;B++)if(C[B].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(et)},this.getViewport=function(C){return C.copy(Ut)},this.setViewport=function(C,B,J,X){C.isVector4?Ut.set(C.x,C.y,C.z,C.w):Ut.set(C,B,J,X),vt.viewport(et.copy(Ut).multiplyScalar(qn()).round())},this.getScissor=function(C){return C.copy(he)},this.setScissor=function(C,B,J,X){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,B,J,X),vt.scissor(_t.copy(he).multiplyScalar(qn()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(C){vt.setScissorTest(ue=C)},this.setOpaqueSort=function(C){Ht=C},this.setTransparentSort=function(C){Ae=C},this.getClearColor=function(C){return C.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,J=!0){let X=0;if(C){let Y=!1;if(q!==null){const Mt=q.texture.format;Y=m.has(Mt)}if(Y){const Mt=q.texture.type,At=g.has(Mt),mt=O.getClearColor(),Et=O.getClearAlpha(),Lt=mt.r,Xt=mt.g,ee=mt.b;At?(v[0]=Lt,v[1]=Xt,v[2]=ee,v[3]=Et,G.clearBufferuiv(G.COLOR,0,v)):(S[0]=Lt,S[1]=Xt,S[2]=ee,S[3]=Et,G.clearBufferiv(G.COLOR,0,S))}else X|=G.COLOR_BUFFER_BIT}B&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),O.dispose(),xt.dispose(),nt.dispose(),Vt.dispose(),zt.dispose(),F.dispose(),rt.dispose(),$.dispose(),ft.dispose(),It.dispose(),at.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Xc),lt.removeEventListener("sessionend",qc),cs.stop()};function kt(C){C.preventDefault(),lh("WebGLRenderer: Context Lost."),E=!0}function qt(){lh("WebGLRenderer: Context Restored."),E=!1;const C=$e.autoReset,B=dt.enabled,J=dt.autoUpdate,X=dt.needsUpdate,Y=dt.type;Zt(),$e.autoReset=C,dt.enabled=B,dt.autoUpdate=J,dt.needsUpdate=X,dt.type=Y}function yt(C){de("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xe(C){const B=C.target;B.removeEventListener("dispose",xe),tn(B)}function tn(C){Vi(C),zt.remove(C)}function Vi(C){const B=zt.get(C).programs;B!==void 0&&(B.forEach(function(J){at.releaseProgram(J)}),C.isShaderMaterial&&at.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,J,X,Y,Mt){B===null&&(B=Wn);const At=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,mt=ad(C,B,J,X,Y);vt.setMaterial(X,At);let Et=J.index,Lt=1;if(X.wireframe===!0){if(Et=$.getWireframeAttribute(J),Et===void 0)return;Lt=2}const Xt=J.drawRange,ee=J.attributes.position;let Rt=Xt.start*Lt,ne=(Xt.start+Xt.count)*Lt;Mt!==null&&(Rt=Math.max(Rt,Mt.start*Lt),ne=Math.min(ne,(Mt.start+Mt.count)*Lt)),Et!==null?(Rt=Math.max(Rt,0),ne=Math.min(ne,Et.count)):ee!=null&&(Rt=Math.max(Rt,0),ne=Math.min(ne,ee.count));const ze=ne-Rt;if(ze<0||ze===1/0)return;ft.setup(Y,X,mt,J,Et);let ye,_e=tt;if(Et!==null&&(ye=A.get(Et),_e=pt,_e.setIndex(ye)),Y.isMesh)X.wireframe===!0?(vt.setLineWidth(X.wireframeLinewidth*qn()),_e.setMode(G.LINES)):_e.setMode(G.TRIANGLES);else if(Y.isLine){let dn=X.linewidth;dn===void 0&&(dn=1),vt.setLineWidth(dn*qn()),Y.isLineSegments?_e.setMode(G.LINES):Y.isLineLoop?_e.setMode(G.LINE_LOOP):_e.setMode(G.LINE_STRIP)}else Y.isPoints?_e.setMode(G.POINTS):Y.isSprite&&_e.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))_e.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const dn=Y._multiDrawStarts,Ct=Y._multiDrawCounts,_n=Y._multiDrawCount,fe=Et?A.get(Et).bytesPerElement:1,hs=zt.get(X).currentProgram.getUniforms();for(let pn=0;pn<_n;pn++)hs.setValue(G,"_gl_DrawID",pn),_e.render(dn[pn]/fe,Ct[pn])}else if(Y.isInstancedMesh)_e.renderInstances(Rt,ze,Y.count);else if(J.isInstancedBufferGeometry){const dn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ct=Math.min(J.instanceCount,dn);_e.renderInstances(Rt,ze,Ct)}else _e.render(Rt,ze)};function Wc(C,B,J,X){P!==null&&C.isNodeMaterial&&P.setObject(X,C),qe===!0&&it.setState(C,J,!1),C.transparent===!0&&C.side===we&&C.forceSinglePass===!1?(C.side=Ln,C.needsUpdate=!0,ma(C,B,X),C.side=Rs,C.needsUpdate=!0,ma(C,B,X),C.side=we):ma(C,B,X)}this.compile=function(C,B,J=null){J===null&&(J=C),P!==null&&P.renderStart(C,B,J),T=nt.get(J),T.init(B),y.push(T),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),C!==J&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),En=this.localClippingEnabled,qe=it.init(this.clippingPlanes,En),qe===!0&&it.setGlobalState(this.clippingPlanes,B),P!==null&&dt.render(T.state.shadowsArray,J,B);const X=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let At=0;At<Mt.length;At++){const mt=Mt[At];Wc(mt,J,B,Y),X.add(mt)}else Wc(Mt,J,B,Y),X.add(Mt)}),T=y.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(C,B,J=null){const X=this.compile(C,B,J);return new Promise(Y=>{function Mt(){if(X.forEach(function(At){const Et=zt.get(At).currentProgram;(Et===void 0||Et.isReady())&&X.delete(At)}),X.size===0){Y(C);return}setTimeout(Mt,10)}Pe.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let yo=null;function id(C){yo&&yo(C)}function Xc(){cs.stop()}function qc(){cs.start()}const cs=new pf;cs.setAnimationLoop(id),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(C){yo=C,lt.setAnimationLoop(C),C===null?cs.stop():cs.start()},lt.addEventListener("sessionstart",Xc),lt.addEventListener("sessionend",qc),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P!==null&&P.renderStart(C,B);const J=lt.enabled===!0&&lt.isPresenting===!0,X=N!==null&&(q===null||J)&&N.begin(I,q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(B),B=lt.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,B,q),T=nt.get(C,y.length),T.init(B),T.state.textureUnits=Vt.getTextureUnits(),y.push(T),Ie.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ln.setFromArrayCamera(B):Yt.setFromProjectionMatrix(Ie,ri,B.reversedDepth),En=this.localClippingEnabled,qe=it.init(this.clippingPlanes,En),R=xt.get(C,M.length),R.init(),M.push(R),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const At=I.xr.getDepthSensingMesh();At!==null&&bo(At,B,-1/0,I.sortObjects)}bo(C,B,0,I.sortObjects),R.finish(),P!==null&&P.updateLights(T.state.lightsArray),I.sortObjects===!0&&R.sort(Ht,Ae),Xn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Xn&&O.addToRenderList(R,C),this.info.autoReset===!0&&this.info.reset(),qe===!0&&it.beginShadows();const Y=T.state.shadowsArray;if(dt.render(Y,C,B),qe===!0&&it.endShadows(),(X&&N.hasRenderPass())===!1){const At=R.opaque,mt=R.transmissive;if(T.setupLights(),B.isArrayCamera){const Et=B.cameras;if(mt.length>0)for(let Lt=0,Xt=Et.length;Lt<Xt;Lt++){const ee=Et[Lt];Yc(At,mt,C,ee)}Xn&&O.render(C);for(let Lt=0,Xt=Et.length;Lt<Xt;Lt++){const ee=Et[Lt];$c(R,C,ee,ee.viewport)}}else mt.length>0&&Yc(At,mt,C,B),Xn&&O.render(C),$c(R,C,B)}q!==null&&H===0&&(Vt.updateMultisampleRenderTarget(q),Vt.updateRenderTargetMipmap(q)),X&&N.end(I),C.isScene===!0&&C.onAfterRender(I,C,B),ft.resetDefaultState(),V=-1,K=null,y.pop(),y.length>0?(T=y[y.length-1],Vt.setTextureUnits(T.state.textureUnits),qe===!0&&it.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?R=M[M.length-1]:R=null,P!==null&&P.renderEnd()};function bo(C,B,J,X){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){const At=B.isArrayCamera?ln:Yt;if(!C.frustumCulled||C.intersectsFrustum(At)){X&&je.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ie);const mt=rt.update(C),Et=C.material;Et.visible&&R.push(C,mt,Et,J,je.z,null,B)}}else if(C.isMesh||C.isLine||C.isPoints){const At=B.isArrayCamera?ln:Yt;if(!C.frustumCulled||C.intersectsFrustum(At)){const mt=rt.update(C),Et=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),je.copy(C.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),je.copy(mt.boundingSphere.center)),je.applyMatrix4(C.matrixWorld).applyMatrix4(Ie)),Array.isArray(Et)){const Lt=mt.groups;for(let Xt=0,ee=Lt.length;Xt<ee;Xt++){const Rt=Lt[Xt],ne=Et[Rt.materialIndex];ne&&ne.visible&&R.push(C,mt,ne,J,je.z,Rt,B)}}else Et.visible&&R.push(C,mt,Et,J,je.z,null,B)}}}const Mt=C.children;for(let At=0,mt=Mt.length;At<mt;At++)bo(Mt[At],B,J,X)}function $c(C,B,J,X){const{opaque:Y,transmissive:Mt,transparent:At}=C;T.setupLightsView(J),qe===!0&&it.setGlobalState(I.clippingPlanes,J),X&&vt.viewport(et.copy(X)),Y.length>0&&Ya(Y,B,J),Mt.length>0&&Ya(Mt,B,J),At.length>0&&Ya(At,B,J),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Yc(C,B,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){const Rt=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new Dn(1,1,{generateMipmaps:!0,type:Rt?In:Hn,minFilter:ji,samples:Math.max(4,Le.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}const Mt=T.state.transmissionRenderTarget[X.id],At=X.viewport||et;Mt.setSize(At.z*I.transmissionResolutionScale,At.w*I.transmissionResolutionScale);const mt=I.getRenderTarget(),Et=I.getActiveCubeFace(),Lt=I.getActiveMipmapLevel();I.setRenderTarget(Mt),I.getClearColor(j),ht=I.getClearAlpha(),ht<1&&I.setClearColor(16777215,.5),I.clear(),Xn&&O.render(J);const Xt=I.toneMapping;I.toneMapping=zi;const ee=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),qe===!0&&it.setGlobalState(I.clippingPlanes,X),Ya(C,J,X),Vt.updateMultisampleRenderTarget(Mt),Vt.updateRenderTargetMipmap(Mt),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ne=0,ze=B.length;ne<ze;ne++){const ye=B[ne],{object:_e,geometry:dn,material:Ct,group:_n}=ye;if(Ct.side===we&&_e.layers.test(X.layers)){const fe=Ct.side;Ct.side=Ln,Ct.needsUpdate=!0,Zc(_e,J,X,dn,Ct,_n),Ct.side=fe,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(Vt.updateMultisampleRenderTarget(Mt),Vt.updateRenderTargetMipmap(Mt))}I.setRenderTarget(mt,Et,Lt),I.setClearColor(j,ht),ee!==void 0&&(X.viewport=ee),I.toneMapping=Xt}function Ya(C,B,J){const X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Mt=C.length;Y<Mt;Y++){const At=C[Y],{object:mt,geometry:Et,group:Lt}=At;let Xt=At.material;Xt.allowOverride===!0&&X!==null&&(Xt=X),mt.layers.test(J.layers)&&Zc(mt,B,J,Et,Xt,Lt)}}function Zc(C,B,J,X,Y,Mt){P!==null&&Y.isNodeMaterial&&P.setObject(C,Y),C.onBeforeRender(I,B,J,X,Y,Mt),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(I,B,J,X,C,Mt),Y.transparent===!0&&Y.side===we&&Y.forceSinglePass===!1?(Y.side=Ln,Y.needsUpdate=!0,I.renderBufferDirect(J,B,X,Y,C,Mt),Y.side=Rs,Y.needsUpdate=!0,I.renderBufferDirect(J,B,X,Y,C,Mt),Y.side=we):I.renderBufferDirect(J,B,X,Y,C,Mt),C.onAfterRender(I,B,J,X,Y,Mt)}function Kc(C){let B=0;for(const J of C)J.texture!==null&&B++;return B}function ma(C,B,J){B.isScene!==!0&&(B=Wn);const X=zt.get(C),Y=T.state.lights,Mt=T.state.shadowsArray,At=Y.state.version,mt=at.getParameters(C,Y.state,Mt,B,J,T.state.lightProbeGridArray),Et=at.getProgramCacheKey(mt);let Lt=X.programs;X.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;const Xt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;X.envMap=F.get(C.envMap||X.environment,Xt),X.envMapRotation=X.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Lt===void 0&&(C.addEventListener("dispose",xe),Lt=new Map,X.programs=Lt,X.programVariants=new Map);let ee=Lt.get(Et);if(ee!==void 0){if(X.currentProgram===ee&&X.lightsStateVersion===At)return Qc(C,mt),ee}else mt.uniforms=at.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,J,mt),C.onBeforeCompile(mt,I),ee=at.acquireProgram(mt,Et),Lt.set(Et,ee),X.uniforms=mt.uniforms;const Rt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Rt.clippingPlanes=it.uniform),Qc(C,mt),X.needsLights=od(C),X.lightsStateVersion=At,X.needsLights&&(Rt.ambientLightColor.value=Y.state.ambient,Rt.lightProbe.value=Y.state.probe,Rt.sunLights.value=Y.state.sun,Rt.sunLightShadows.value=Y.state.sunShadow,Rt.directionalLights.value=Y.state.directional,Rt.directionalLightShadows.value=Y.state.directionalShadow,Rt.spotLights.value=Y.state.spot,Rt.spotLightShadows.value=Y.state.spotShadow,Rt.rectAreaLights.value=Y.state.rectArea,Rt.ltc_1.value=Y.state.rectAreaLTC1,Rt.ltc_2.value=Y.state.rectAreaLTC2,Rt.pointLights.value=Y.state.point,Rt.pointLightShadows.value=Y.state.pointShadow,Rt.hemisphereLights.value=Y.state.hemi,Rt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Rt.sunShadowCascade.value=Y.state.sunShadowCascade,Rt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Rt.spotLightMatrix.value=Y.state.spotLightMatrix,Rt.spotLightMap.value=Y.state.spotLightMap,Rt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Kc(T.state.lightProbeGridArray),X.currentProgram=ee,X.uniformsList=null,ee}function sd(C,B,J,X,Y){const Mt=zt.get(C),At=Mt.currentProgram.id+","+X+","+Y;let mt=Mt.programVariants.get(At);return mt===void 0?(mt=ma(C,B,J),Mt.programVariants.set(At,mt)):(Mt.currentProgram=mt,Mt.uniformsList=null,Mt.outputColorSpace=X,Mt.toneMapping=Y),mt}function Jc(C){if(C.uniformsList===null){const B=C.currentProgram.getUniforms();C.uniformsList=Yr.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Qc(C,B){const J=zt.get(C);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function ad(C,B,J,X,Y){B.isScene!==!0&&(B=Wn),Vt.resetTextureUnits();const Mt=B.fog,At=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,mt=q===null?I.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ie.workingColorSpace,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Lt=F.get(X.envMap||At,Et),Xt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ee=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Rt=!!J.morphAttributes.position,ne=!!J.morphAttributes.normal,ze=!!J.morphAttributes.color;let ye=zi;X.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ye=I.toneMapping);const _e=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,dn=_e!==void 0?_e.length:0,Ct=zt.get(X),_n=T.state.lights;if(qe===!0&&(En===!0||C!==K)){const De=C===K&&X.id===V;it.setState(X,C,De)}let fe=!1,hs=!1;X.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==_n.state.version||Y.isBatchedMesh&&Ct.batching===!1||!Y.isBatchedMesh&&Ct.batching===!0||Y.isBatchedMesh&&Ct.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ct.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ct.instancing===!1||!Y.isInstancedMesh&&Ct.instancing===!0||Y.isSkinnedMesh&&Ct.skinning===!1||!Y.isSkinnedMesh&&Ct.skinning===!0||Y.isInstancedMesh&&Ct.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ct.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ct.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ct.instancingMorph===!1&&Y.morphTexture!==null||Ct.envMap!==Lt||X.fog===!0&&Ct.fog!==Mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==Xt||Ct.vertexTangents!==ee||Ct.morphTargets!==Rt||Ct.morphNormals!==ne||Ct.morphColors!==ze||Ct.morphTargetsCount!==dn||Ct.numLightProbeGrids!==Kc(T.state.lightProbeGridArray)?fe=!0:(Ct.outputColorSpace!==mt||Ct.toneMapping!==ye)&&(hs=!0):(fe=!0,Ct.__version=X.version);let pn=Ct.currentProgram;(fe===!0||hs===!0)&&(pn=hs===!0?sd(X,B,Y,mt,ye):ma(X,B,Y),P&&X.isNodeMaterial&&P.onUpdateProgram(X,pn,Ct));let Za=!1,Wi=!1,us=!1;const oe=pn.getUniforms(),cn=Ct.uniforms;if(vt.useProgram(pn.program)&&(Za=!0,Wi=!0,us=!0),X.id!==V&&(V=X.id,Wi=!0),Za||K!==C){vt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),oe.setValue(G,"projectionMatrix",C.projectionMatrix),oe.setValue(G,"viewMatrix",C.matrixWorldInverse);const en=oe.map.cameraPosition;en!==void 0&&en.setValue(G,fi.setFromMatrixPosition(C.matrixWorld)),Le.logarithmicDepthBuffer&&oe.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&oe.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,Wi=!0,us=!0)}if(Ct.needsLights&&(_n.state.sunShadowMap.length>0&&oe.setValue(G,"sunShadowMap",_n.state.sunShadowMap,Vt),_n.state.directionalShadowMap.length>0&&oe.setValue(G,"directionalShadowMap",_n.state.directionalShadowMap,Vt),_n.state.spotShadowMap.length>0&&oe.setValue(G,"spotShadowMap",_n.state.spotShadowMap,Vt),_n.state.pointShadowMap.length>0&&oe.setValue(G,"pointShadowMap",_n.state.pointShadowMap,Vt)),Y.isSkinnedMesh){oe.setOptional(G,Y,"bindMatrix"),oe.setOptional(G,Y,"bindMatrixInverse");const De=Y.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),oe.setValue(G,"boneTexture",De.boneTexture,Vt))}Y.isBatchedMesh&&(oe.setOptional(G,Y,"batchingTexture"),oe.setValue(G,"batchingTexture",Y._matricesTexture,Vt),oe.setOptional(G,Y,"batchingIdTexture"),oe.setValue(G,"batchingIdTexture",Y._indirectTexture,Vt),oe.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&oe.setValue(G,"batchingColorTexture",Y._colorsTexture,Vt));const Qn=J.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&st.update(Y,J,pn),(Wi||Ct.receiveShadow!==Y.receiveShadow)&&(Ct.receiveShadow=Y.receiveShadow,oe.setValue(G,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=eM()),Wi){if(oe.setValue(G,"toneMappingExposure",I.toneMappingExposure),Ct.needsLights&&rd(cn,us),Mt&&X.fog===!0&&ut.refreshFogUniforms(cn,Mt),ut.refreshMaterialUniforms(cn,X,ot,Dt,T.state.transmissionRenderTarget[C.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){const De=b;let en=0;for(const Ai of T.state.lightProbeGridArray)Ai.texture!==null&&(De.textures[en]=Ai.texture,De.min[en]=Ai.boundingBox.min,De.max[en]=Ai.boundingBox.max,De.resolution[en]=Ai.resolution,en++);for(const Ai in De)De[Ai].length=en;cn.probesSH.value=De.textures,cn.probesMin.value=De.min,cn.probesMax.value=De.max,cn.probesResolution.value=De.resolution}Yr.upload(G,Jc(Ct),cn,Vt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Yr.upload(G,Jc(Ct),cn,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&oe.setValue(G,"center",Y.center),oe.setValue(G,"modelViewMatrix",Y.modelViewMatrix),oe.setValue(G,"normalMatrix",Y.normalMatrix),oe.setValue(G,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const De=X.uniformsGroups;for(let en=0,Ai=De.length;en<Ai;en++){const th=De[en];It.update(th,pn),It.bind(th,pn)}}return pn}function rd(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.sunLights.needsUpdate=B,C.sunLightShadows.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function od(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(C,B,J){const X=zt.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),zt.get(C.texture).__webglTexture=B,zt.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){const J=zt.get(C);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,J=0){q=C,z=B,H=J;let X=null,Y=!1,Mt=!1;if(C){const mt=zt.get(C);if(mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(G.FRAMEBUFFER,mt.__webglFramebuffer),et.copy(C.viewport),_t.copy(C.scissor),Tt=C.scissorTest,vt.viewport(et),vt.scissor(_t),vt.setScissorTest(Tt),V=-1;return}else if(mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(C);else if(mt.__hasExternalTextures)Vt.rebindTextures(C,zt.get(C.texture).__webglTexture,zt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Xt=C.depthTexture;if(mt.__boundDepthTexture!==Xt){if(Xt!==null&&zt.has(Xt)&&(C.width!==Xt.image.width||C.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(C)}}const Et=C.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Mt=!0);const Lt=zt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Lt[B])?X=Lt[B][J]:X=Lt[B],Y=!0):C.samples>0&&Vt.useMultisampledRTT(C)===!1?X=zt.get(C).__webglMultisampledFramebuffer:Array.isArray(Lt)?X=Lt[J]:X=Lt,et.copy(C.viewport),_t.copy(C.scissor),Tt=C.scissorTest}else et.copy(Ut).multiplyScalar(ot).floor(),_t.copy(he).multiplyScalar(ot).floor(),Tt=ue;if(J!==0&&(X=k),vt.bindFramebuffer(G.FRAMEBUFFER,X)&&vt.drawBuffers(C,X),vt.viewport(et),vt.scissor(_t),vt.setScissorTest(Tt),Y){const mt=zt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,mt.__webglTexture,J)}else if(Mt){const mt=B;for(let Et=0;Et<C.textures.length;Et++){const Lt=zt.get(C.textures[Et]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Et,Lt.__webglTexture,J,mt)}}else if(C!==null&&J!==0){const mt=zt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mt.__webglTexture,J)}V=-1};function jc(C){const B=zt.get(C);return(B.__readFormat!==C.format||B.__readType!==C.type)&&(B.__readFormat=C.format,B.__readType=C.type,B.__formatReadable=Le.textureFormatReadable(C.format),B.__typeReadable=Le.textureTypeReadable(C.type)),B}this.readRenderTargetPixels=function(C,B,J,X,Y,Mt,At,mt=0){if(!(C&&C.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At],Array.isArray(Et)&&(Et=Et[0])),Et){vt.bindFramebuffer(G.FRAMEBUFFER,Et);try{const Lt=C.textures[mt],Xt=Lt.format,ee=Lt.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+mt);const Rt=jc(Lt);if(Rt.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-X&&J>=0&&J<=C.height-Y&&G.readPixels(B,J,X,Y,ct.convert(Xt),ct.convert(ee),Mt)}finally{const Lt=q!==null?zt.get(q).__webglFramebuffer:null;vt.bindFramebuffer(G.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(C,B,J,X,Y,Mt,At,mt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At],Array.isArray(Et)&&(Et=Et[0])),Et)if(B>=0&&B<=C.width-X&&J>=0&&J<=C.height-Y){vt.bindFramebuffer(G.FRAMEBUFFER,Et);const Lt=C.textures[mt],Xt=Lt.format,ee=Lt.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+mt);const Rt=jc(Lt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ne),G.bufferData(G.PIXEL_PACK_BUFFER,Mt.byteLength,G.STREAM_READ),G.readPixels(B,J,X,Y,ct.convert(Xt),ct.convert(ee),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const ze=q!==null?zt.get(q).__webglFramebuffer:null;vt.bindFramebuffer(G.FRAMEBUFFER,ze);const ye=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await up(G,ye,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ne),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Mt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ne),G.deleteSync(ye),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,J=0){const X=Math.pow(2,-J),Y=Math.floor(C.image.width*X),Mt=Math.floor(C.image.height*X),At=B!==null?B.x:0,mt=B!==null?B.y:0;Vt.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,At,mt,Y,Mt),vt.unbindTexture()},this.copyTextureToTexture=function(C,B,J=null,X=null,Y=0,Mt=0){let At,mt,Et,Lt,Xt,ee,Rt,ne,ze;const ye=C.isCompressedTexture?C.mipmaps[Mt]:C.image;if(J!==null)At=J.max.x-J.min.x,mt=J.max.y-J.min.y,Et=J.isBox3?J.max.z-J.min.z:1,Lt=J.min.x,Xt=J.min.y,ee=J.isBox3?J.min.z:0;else{const oe=Math.pow(2,-Y);At=Math.floor(ye.width*oe),mt=Math.floor(ye.height*oe),C.isDataArrayTexture?Et=ye.depth:C.isData3DTexture?Et=Math.floor(ye.depth*oe):Et=1,Lt=0,Xt=0,ee=0}X!==null?(Rt=X.x,ne=X.y,ze=X.z):(Rt=0,ne=0,ze=0);const _e=ct.convert(B.format),dn=ct.convert(B.type);let Ct;B.isData3DTexture?(Vt.setTexture3D(B,0),Ct=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Vt.setTexture2DArray(B,0),Ct=G.TEXTURE_2D_ARRAY):(Vt.setTexture2D(B,0),Ct=G.TEXTURE_2D),vt.activeTexture(G.TEXTURE0),vt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),vt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),vt.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);const _n=vt.getParameter(G.UNPACK_ROW_LENGTH),fe=vt.getParameter(G.UNPACK_IMAGE_HEIGHT),hs=vt.getParameter(G.UNPACK_SKIP_PIXELS),pn=vt.getParameter(G.UNPACK_SKIP_ROWS),Za=vt.getParameter(G.UNPACK_SKIP_IMAGES);vt.pixelStorei(G.UNPACK_ROW_LENGTH,ye.width),vt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ye.height),vt.pixelStorei(G.UNPACK_SKIP_PIXELS,Lt),vt.pixelStorei(G.UNPACK_SKIP_ROWS,Xt),vt.pixelStorei(G.UNPACK_SKIP_IMAGES,ee);const Wi=C.isDataArrayTexture||C.isData3DTexture,us=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){const oe=zt.get(C),cn=zt.get(B),Qn=zt.get(oe.__renderTarget),De=zt.get(cn.__renderTarget);vt.bindFramebuffer(G.READ_FRAMEBUFFER,Qn.__webglFramebuffer),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let en=0;en<Et;en++)Wi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.get(C).__webglTexture,Y,ee+en),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.get(B).__webglTexture,Mt,ze+en)),G.blitFramebuffer(Lt,Xt,Lt+At,Xt+mt,Rt,ne,Rt+At,ne+mt,G.DEPTH_BUFFER_BIT,G.NEAREST);vt.bindFramebuffer(G.READ_FRAMEBUFFER,null),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||zt.has(C)){const oe=zt.get(C),cn=zt.get(B);vt.bindFramebuffer(G.READ_FRAMEBUFFER,L),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let Qn=0;Qn<Et;Qn++)Wi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,oe.__webglTexture,Y,ee+Qn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,oe.__webglTexture,Y),us?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,cn.__webglTexture,Mt,ze+Qn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,cn.__webglTexture,Mt),Y!==0?G.blitFramebuffer(Lt,Xt,Lt+At,Xt+mt,Rt,ne,Rt+At,ne+mt,G.COLOR_BUFFER_BIT,G.NEAREST):us?G.copyTexSubImage3D(Ct,Mt,Rt,ne,ze+Qn,Lt,Xt,At,mt):G.copyTexSubImage2D(Ct,Mt,Rt,ne,Lt,Xt,At,mt);vt.bindFramebuffer(G.READ_FRAMEBUFFER,null),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else us?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Ct,Mt,Rt,ne,ze,At,mt,Et,_e,dn,ye.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Ct,Mt,Rt,ne,ze,At,mt,Et,_e,ye.data):G.texSubImage3D(Ct,Mt,Rt,ne,ze,At,mt,Et,_e,dn,ye):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Mt,Rt,ne,At,mt,_e,dn,ye.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Mt,Rt,ne,ye.width,ye.height,_e,ye.data):G.texSubImage2D(G.TEXTURE_2D,Mt,Rt,ne,At,mt,_e,dn,ye);vt.pixelStorei(G.UNPACK_ROW_LENGTH,_n),vt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,fe),vt.pixelStorei(G.UNPACK_SKIP_PIXELS,hs),vt.pixelStorei(G.UNPACK_SKIP_ROWS,pn),vt.pixelStorei(G.UNPACK_SKIP_IMAGES,Za),Mt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Ct),vt.unbindTexture()},this.initRenderTarget=function(C){zt.get(C).__webglFramebuffer===void 0&&Vt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Vt.setTextureCube(C,0):C.isData3DTexture?Vt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Vt.setTexture2DArray(C,0):Vt.setTexture2D(C,0),vt.unbindTexture()},this.resetState=function(){z=0,H=0,q=null,vt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}function nM(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,c=new Xe;c.morphTargetsRelative=o;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in a){const u=tu(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<r[h].length;++x)d.push(r[h][x][f]);const p=tu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function tu(s){let t,e,n,i=-1,a=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new wn(r,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else r.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function iM(s,t={}){const e=new em({color:1710618,emissive:16777215,emissiveIntensity:s,roughness:.45,metalness:.3,...t});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      #if defined( USE_INSTANCING_COLOR ) || defined( USE_COLOR )
        totalEmissiveRadiance *= vColor.rgb;
      #endif`)},e}const ro={uPlayer:{value:new W},uCam:{value:new W}};function Tf(s,t,e=0,n=.98,i=0){s.uniforms.uPlayer=ro.uPlayer,s.uniforms.uCam=ro.uCam,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
      }`)}function _(s,t,e,n,i,a=0,r=0,o=0){const c=s.index?s.toNonIndexed():s;c.rotateX(a),c.rotateY(r),c.rotateZ(o),c.translate(e,n,i);const l=new gt(t),h=c.attributes.position.count,u=new Float32Array(h*3);for(let f=0;f<h;f++)u[f*3]=l.r,u[f*3+1]=l.g,u[f*3+2]=l.b;return c.setAttribute("color",new wn(u,3)),c.setAttribute("limb",new wn(new Float32Array(h*4),4)),c.deleteAttribute("uv"),c}const D=(s,t,e)=>new rs(s,t,e);function Nt(s,t){const e=s.attributes.color;for(let n=0;n<e.count;n++)e.setXYZ(n,e.getX(n)*t,e.getY(n)*t,e.getZ(n)*t);return s}function ke(s,t,e,n,i){for(const a of s){const r=a.attributes.limb;for(let o=0;o<r.count;o++)r.setXYZW(o,t,e,n,i)}return s}function ge(s){const t=nM(s);return t.computeVertexNormals(),t}function sM(){const s=new Fe({vertexColors:!0,flatShading:!0});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 limb;
attribute float gait;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          float swing = sin(gait + limb.w) * limb.z;
          vec2 arm = transformed.yz - limb.xy;
          transformed.yz = limb.xy + vec2(arm.x * cos(swing) - arm.y * sin(swing), arm.x * sin(swing) + arm.y * cos(swing));
        }`),Tf(t,95,260,.93,.12)},s}const ni=(s,t,e=5)=>new on(s,t,e),ii=(s,t,e,n=8)=>new Qt(s,t,e,n),yr=s=>new Oe(s,0),Ks=s=>[...s(-1),...s(1)],aM={ranger:{skin:"#f0c08a",tunic:"#3f6fb8",shade:"#2f5590",trim:"#e2b64a",pants:"#6b4a2b",boots:"#3a2616",gloves:"#5a3a1e",cape:"#c8402f",bulk:1,extras:()=>[_(D(16,5,15),"#3e7a34",0,54,-.5),_(D(16.5,13,4),"#3e7a34",0,47.5,-7),...Ks(s=>[_(D(2.4,11,12),"#34682c",s*7.8,48,-1.5),_(D(5,4,1),"#8a4a20",s*0,51,0)]),_(ni(7,10,4),"#34682c",0,55,-10,-1.9),_(D(4,1.2,.8),"#f4efe2",7.6,55,4,0,0,.7),_(ii(3.6,3,19,6),"#6b4a2b",5,34,-10.5,0,0,-.35),...[-1.5,.5,2].map(s=>_(D(.8,8,.8),"#f4efe2",9+s,46,-10.5,0,0,-.35))],left:()=>[...[-1,1].flatMap(s=>[_(D(2,13,2.4),"#8a5a2b",0,s*6.5,3,s*.18),_(D(1.6,11,1.8),"#6b4320",0,s*17,-.6,-s*.5+s*.98)]),_(D(.5,40,.5),"#f4efe2",0,0,-3)]},knight:{skin:"#d9dde2",tunic:"#aab4c2",shade:"#8490a2",trim:"#e2b64a",pants:"#6d7888",boots:"#4c5563",gloves:"#8490a2",cape:"#2f4fa8",bulk:1.18,extras:()=>[_(D(16.5,16,16),"#b8c2d0",0,47,0),_(D(17.5,3,17),"#8490a2",0,54,0),_(D(12.5,2.4,1.2),"#0e1118",0,48.4,8.4),_(D(1.8,14,1.4),"#e2b64a",0,46.4,8.6),Nt(_(D(2.2,1.1,.8),"#8fd3ff",-3.4,48.4,9),1.8),Nt(_(D(2.2,1.1,.8),"#8fd3ff",3.4,48.4,9),1.8),_(D(3,9,15),"#c8402f",0,59,-2),_(D(2.6,11,5),"#a32f22",0,54,-11),_(D(11,11,2),"#2f4fa8",0,31,7),_(D(2,9,1),"#e2b64a",0,31,8.4),_(D(7,2,1),"#e2b64a",0,32.6,8.4),...Ks(s=>[_(new ss(7,0),"#8490a2",s*14,39,0),_(D(9,2,10),"#e2b64a",s*14,36,0,0,0,-s*.25)])],right:()=>[_(D(2,3,9),"#5a3a1e",0,0,0),_(D(9,2.6,2.4),"#e2b64a",0,0,5),_(D(3.8,1.3,27),"#dfe8f2",0,0,19),_(ni(1.9,6,4),"#dfe8f2",0,0,35,Math.PI/2)],left:()=>[_(D(2.6,22,17),"#2f4fa8",-4,1,2),_(D(3,24,2.4),"#e2b64a",-4.4,1,2),_(D(3,2.4,18.6),"#e2b64a",-4.4,3,2),_(yr(3),"#e2b64a",-6,3,2)]},pyromancer:{skin:"#e8b48c",tunic:"#5a1e2e",shade:"#3f1420",trim:"#ff9a2e",pants:"#3f1420",boots:"#241014",gloves:"#241014",cape:"#7d1f1a",bulk:.92,extras:()=>[_(ii(8,14,20,8),"#5a1e2e",0,15,0),_(ii(14.2,14.6,2.4,8),"#ff9a2e",0,5.4,0),_(ii(17,17,1.8,10),"#3a1420",0,53,0,-.08),_(ii(5,9,11,8),"#3a1420",0,59,-1,-.1),_(ni(5,13,8),"#3a1420",2,68,-4,-.5,0,-.35),_(ii(9.2,9.6,2.4,8),"#ff9a2e",0,55.4,-.4,-.1),...Ks(s=>[_(D(3.4,15,5),"#c2401c",s*7.4,43,2),_(D(2.8,8,4),"#ff7a2e",s*7.8,33.6,3)]),_(D(14,14,3.4),"#c2401c",0,45,-6.6),Nt(_(yr(2.4),"#ff7a1a",0,37,7.4),2)],right:()=>[_(ii(1.2,1.5,46,6),"#4a3020",0,4,2),...[0,1,2].map(s=>_(ni(1.2,9,4),"#2a1a10",Math.cos(s*2.1)*3.4,30,2+Math.sin(s*2.1)*3.4)),Nt(_(yr(4.4),"#ff6a14",0,32,2),2.4),Nt(_(ni(3,10,5),"#ffc23a",0,38,2),2.2)]},stormcaller:{skin:"#eac7a4",tunic:"#33347e",shade:"#24255c",trim:"#ffe14d",pants:"#24255c",boots:"#17183a",gloves:"#4a4ca8",cape:"#4a4ca8",bulk:.96,extras:()=>[_(ii(8.4,13.4,19,8),"#33347e",0,14.6,0),_(ii(13.6,14,2,8),"#ffe14d",0,5.4,0),_(D(15,6,15),"#e9edf5",0,53.5,-1),_(D(15.5,14,4),"#e9edf5",0,45,-7),_(D(12,5,3.4),"#e9edf5",0,40.6,7),_(ni(6.6,20,5),"#dfe4ee",0,31,8.4,Math.PI-.12),...Ks(s=>[_(D(5,2,2),"#ffffff",s*3.4,49.8,7.8,0,0,s*.35),_(ni(4.6,13,4),"#4a4ca8",s*14.4,42,-1,0,0,-s*.9)]),_(D(16,2.4,15.6),"#ffe14d",0,51.6,-.6),Nt(_(yr(2),"#8fe8ff",0,52,8),2.6)],right:()=>[_(ii(1.3,1.3,48,6),"#8a94a8",0,5,2),_(D(2,10,2),"#ffe14d",-4,31,2,0,0,.5),_(D(2,10,2),"#ffe14d",4,31,2,0,0,-.5),Nt(_(new os(4.6,0),"#7ae4ff",0,36,2),2.6)]},barbarian:{skin:"#d79a68",tunic:"#8a5a34",shade:"#d79a68",trim:"#c9a35a",pants:"#4a3524",boots:"#8b7a62",gloves:"#5a3a1e",cape:"#4b3a2c",bulk:1.3,extras:()=>[_(D(16,7,15.5),"#7e8794",0,54,0),_(D(17,2.6,16.5),"#c9a35a",0,51,0),...Ks(s=>[_(ni(3.2,11,6),"#efe3c4",s*11.4,56.4,0,0,0,-s*1.25),_(ni(2.2,11,6),"#efe3c4",s*16.6,63,0,0,0,-s*.12),_(new ss(7.6,0),"#6a5340",s*15.6,39.6,-1),_(D(3,9,3),"#c2571c",s*6,37,6.6,.1),_(D(1.6,5,.8),"#b3261e",s*3.8,43.6,7.6)]),_(D(13,9,4),"#c2571c",0,40,6.4),_(ni(5.4,11,4),"#c2571c",0,32.4,7.4,Math.PI),_(D(3.4,24,1.6),"#5a3a1e",0,30,6.8,0,0,.8)],right:()=>[_(ii(1.6,1.6,34,6),"#6b4a2b",0,0,12,Math.PI/2),_(D(12,15,12),"#6f7782",0,0,31),_(D(13,4,13),"#c9a35a",0,0,31),_(ni(4,7,4),"#4c5563",0,10.6,31)]}};function Af(s){const t=aM[s],e=t.bulk,n=new Fe({vertexColors:!0,flatShading:!0}),i=p=>new Ee(p,n),a=new oi;a.add(i(ge([_(D(20*e,12,12.5),t.tunic,0,33.5,0),_(D(16.5*e,8,11),t.shade,0,25,0),_(D(18*e,3.4,12.4),"#4a3018",0,22,0),_(D(4,3.8,1.4),t.trim,0,22,6.6),_(D(18*e,4.4,11.6),t.shade,0,18.4,0),_(D(13*e,3,12),t.trim,0,39.6,0),_(D(14,12.5,13),t.skin,0,47,.5),_(D(11,3,11),t.skin,0,40.8,1),...Ks(p=>[_(D(3,3.4,.9),"#ffffff",p*3.4,47.4,7),_(D(1.7,2.8,.9),"#23180f",p*3.1,47.2,7.4),_(D(4.4,1.2,1.2),"#3a2616",p*3.5,50,7.2,0,0,p*.22),_(D(1.8,3.4,3),t.skin,p*7.6,46.8,0)]),_(D(2,2.6,1.6),t.skin,0,45,7.6),_(D(4.4,.9,.6),"#7a3a2a",0,42.4,7.2),...t.extras()])));const r=(p,x,m)=>{const g=new oi;return g.position.set(p,x,0),g.add(i(ge(m))),a.add(g),g},o=p=>r(p*5*e,20,[_(D(7.6*e,11,8.6),t.pants,0,-5,0),_(D(8.4*e,7,9.4),t.boots,0,-13,0),_(D(8.8*e,1.8,9.8),t.trim,0,-9.8,0),_(D(8.6*e,4,13),t.boots,0,-18,1.8)]),c=(p,x)=>r(p*13*e,37,[_(D(7*e,9,7.6),t.shade,0,-3,0),_(D(6.2*e,7,6.6),t.skin,0,-9.6,0),_(D(7.4*e,5.4,7.6),t.gloves,0,-14,0),...x?x().map(m=>m.translate(0,-15,5)):[]]),l=o(-1),h=o(1),u=c(-1,t.left),f=c(1,t.right),d=new oi;return d.position.set(0,39,-7),d.add(i(ge([_(D(17*e,14,1.8),t.cape,0,-7,0),_(D(20*e,13,1.6),t.cape,0,-20,-.8,.08),_(D(17*e,2.4,3),t.trim,0,0,0)]))),a.add(d),{root:a,legL:l,legR:h,armL:u,armR:f,cape:d}}function rM(s){const t={},e=new Ef({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(280,320,!1);const n=new tf;n.add(new uf(15267071,6969914,1.8));const i=new df(16773590,2.6);i.position.set(-.5,.9,1),n.add(i);const a=new Kn(30,280/320,1,600);a.position.set(34,50,150),a.lookAt(0,38,0);for(const r of s){const o=Af(r);o.armR.rotation.x=-.35,o.armL.rotation.x=-.25,o.cape.rotation.x=.15,n.add(o.root),e.render(n,a),t[r]=e.domElement.toDataURL(),n.remove(o.root),Rf(o)}return e.dispose(),e.forceContextLoss(),t}function Rf(s){s.root.traverse(t=>{var n,i;const e=t;(n=e.geometry)==null||n.dispose(),(i=e.material)==null||i.dispose()})}const oM={read:s=>{try{return localStorage.getItem(s)}catch{return null}},write:(s,t)=>{try{localStorage.setItem(s,t)}catch{}},remove:s=>{try{localStorage.removeItem(s)}catch{}}},Jo="neon-horde-3d:",eu=1;class lM{constructor(t=oM){this.backend=t}load(t){const e=this.backend.read(Jo+t);if(!e)return null;try{const n=JSON.parse(e);return n.v===eu?n.data:null}catch{return null}}store(t,e){this.backend.write(Jo+t,JSON.stringify({v:eu,data:e}))}clear(t){this.backend.remove(Jo+t)}}const Hi=new lM,hi=Z.thirdPerson.heroes;function cM(s){return Object.entries(s.stats).map(([t,e])=>({text:`${pd(t,e)} ${dd[t].label}`,good:e>0}))}function hM(){var t;const s=(t=Hi.load("profile"))==null?void 0:t.hero;return hi.find(e=>e.id===s)??hi[0]}function uM(s){Pf({hero:s.id})}const Cf=()=>{var s;return((s=Hi.load("profile"))==null?void 0:s.name)??""};function ec(s){Pf({name:s})}function Pf(s){Hi.store("profile",{hero:hi[0].id,name:"",...Hi.load("profile"),...s})}const Lf={masterVolume:.5,muted:!1,mouseSensitivity:2.2,stickSensitivity:2.6,invertY:!1,fov:70,bloom:!0,maxPixelRatio:1.5,showFps:!1,damageFlash:!0,damageNumbers:!0},Pn={...Lf,...Hi.load("settings")},If=[];function Zr(s){If.push(s),s(Pn)}function Va(s){Object.assign(Pn,s),Hi.store("settings",{...Pn});for(const t of If)t(Pn)}function nu(){Va({...Lf})}const oo=Z.thirdPerson,ve=Object.fromEntries([...Object.keys(Z.enemies).map(s=>[s,{...Z.enemies[s],...oo.enemyStats[s]}]),...Object.entries(oo.extraEnemies).map(([s,t])=>[s,{color:"",shape:"",behavior:"chase",...t}])]),bn=s=>ve[s].rank!==void 0,xo=(()=>{const s=new Set(oo.spawnTable.map(t=>t.kind));for(const t of[...s]){const e=ve[t].splitInto;e&&s.add(e.kind);const n=ve[t].summon;n&&s.add(n.kind)}s.add("boss");for(const t of Object.keys(oo.extraEnemies))s.add(t);return[...s]})(),Js=Z.thirdPerson,Tn=Js.map,As=Js.stages.map((s,t)=>({...s,index:t,final:t===Js.stages.length-1,map:{flora:"pine",arena:0,hills:Tn.hills.count,bigHills:Tn.hills.big.count,mountains:Tn.hills.mountains.count,plateaus:Tn.plateaus.count,tiered:Tn.plateaus.tiered,pads:Tn.jumpPads.count,ruins:Tn.ruins,trees:Tn.trees.singles,groves:Tn.trees.groves,boulders:Tn.rocks.boulders,smallRocks:Tn.rocks.small,flowers:Tn.wildflowers,tufts:Tn.grassTufts,pyramids:0,oases:0,plots:0,crypts:0,pillars:0,...s.map},colors:{...Tn.colors,...s.colors},look:{sky:Js.fog.color,near:Js.fog.near,far:Js.fog.far,sun:"#fff1d6",sunPower:2.2,above:"#d8efff",below:"#5a7a34",fill:1.5,shade:"#0e1a08",...s.look}})),fM="modulepreload",dM=function(s,t){return new URL(s,t).href},iu={},pM=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));i=r(e.map(h=>{if(h=dM(h,n),h in iu)return;iu[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let x=o.length-1;x>=0;x--){const m=o[x];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":fM,u||(p.as="script"),p.crossOrigin="",p.href=h,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((x,m)=>{p.addEventListener("load",x),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return i.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})},Df="horde3d-room-",nc="ABCDEFGHJKMNPQRSTUVWXYZ23456789",na=5,mM=200,gM=96*1024,xM=2e3,MM=14e3,Nf=9e3,kf=3;class Uf{constructor(t){w(this,"fast",null);w(this,"heard",Date.now());w(this,"timer");w(this,"closed",!1);w(this,"onMessage",()=>{});w(this,"onFast",()=>{});w(this,"onClose",()=>{});this.conn=t;const e=t.peerConnection;this.fast=e.createDataChannel("fast",{negotiated:!0,id:mM,ordered:!1,maxRetransmits:0}),this.fast.binaryType="arraybuffer",this.fast.onmessage=n=>{this.heard=Date.now(),n.data instanceof ArrayBuffer&&this.onFast(n.data)},t.on("data",n=>{this.heard=Date.now();const i=n;!i||typeof i!="object"||typeof i.t!="string"||i.t==="ping"||this.onMessage(i)}),t.on("close",()=>this.lost()),t.on("error",()=>this.lost()),this.timer=setInterval(()=>{Date.now()-this.heard>MM?this.close():this.send({t:"ping"})},xM)}send(t){!this.closed&&this.conn.open&&this.conn.send(t)}sendFast(t){const e=this.fast;this.closed||!e||e.readyState!=="open"||e.bufferedAmount>gM||e.send(t)}close(){this.conn.close(),this.lost()}lost(){this.closed||(this.closed=!0,clearInterval(this.timer),this.onClose())}}const vM=()=>Array.from(crypto.getRandomValues(new Uint8Array(na)),s=>nc[s%nc.length]).join(""),Ff=s=>[...s.toUpperCase()].filter(t=>nc.includes(t)).join("").slice(0,na);async function Of(s){const{Peer:t}=await pM(async()=>{const{Peer:n}=await import("./bundler-ChNH_J0n.js");return{Peer:n}},[],import.meta.url),e=s?new t(s,{debug:0}):new t({debug:0});return await new Promise((n,i)=>{const a=setTimeout(()=>i(new Error("timeout")),Nf);e.once("open",()=>{clearTimeout(a),n()}),e.once("error",r=>{clearTimeout(a),e.destroy(),i(r)})}).catch(n=>{throw e.destroy(),n}),e}const _M=s=>(s==null?void 0:s.type)??"";async function yM(s){for(let t=0;;t++){const e=vM();let n;try{n=await Of(Df+e)}catch{if(t<kf)continue;throw new Error("Could not reach the matchmaking service. Check your internet connection and try again.")}let i=!1;return n.on("error",()=>{}),n.on("disconnected",()=>{i||setTimeout(()=>!i&&!n.destroyed&&n.reconnect(),3e3)}),n.on("connection",a=>a.once("open",()=>s(new Uf(a)))),{code:e,leave:()=>{i=!0,n.destroy()}}}}async function bM(s){let t=new Error("The connection failed. Try again.");for(let e=0;e<kf;e++){let n;try{n=await Of()}catch{t=new Error("Could not reach the matchmaking service. Check your internet connection and try again.");continue}try{const i=n.connect(Df+s,{reliable:!0});return await new Promise((a,r)=>{const o=setTimeout(()=>r(new Error("Could not connect to the host. One of your networks may be blocking direct connections.")),Nf);i.once("open",()=>{clearTimeout(o),a()}),n.on("error",c=>{clearTimeout(o),r(_M(c)==="peer-unavailable"?new su(`No room with the code ${s}.`):new Error("The connection failed. Try again."))})}),{room:{code:s,leave:()=>n.destroy()},link:new Uf(i)}}catch(i){if(n.destroy(),i instanceof su)throw i;t=i}}throw t}class su extends Error{}const Di=s=>{const t=document.createElement("div");return t.className=s,t};class SM{constructor(t){w(this,"list",Di("team"));w(this,"tags",Di("teamtags"));w(this,"rows",new Map);w(this,"shrineTag",Di("mtag altar"));w(this,"shrineNote",document.createElement("span"));w(this,"v",new W);const e=document.createElement("b");this.shrineTag.append(e,this.shrineNote),this.tags.append(this.shrineTag),t.append(this.tags,this.list)}make(t){const e=Di("mate");e.style.setProperty("--c",t.color);const n=document.createElement("span");n.className="mname",n.textContent=t.name;const i=document.createElement("span");i.className="mnote";const a=Di("mbar"),r=Di("");a.append(r),e.append(n,i,a),this.list.append(e);const o=Di("mtag");o.style.setProperty("--c",t.color);const c=document.createElement("b");c.textContent=t.name;const l=document.createElement("span"),h=Di("mbar"),u=Di("");return h.append(u),o.append(c,l,h),this.tags.append(o),{row:e,fill:r,note:i,tag:o,tagNote:l,tagFill:u}}update(t,e,n){const i=t.units.filter(c=>c!==t.local);for(const[c,l]of this.rows)i.includes(c)||(l.row.remove(),l.tag.remove(),this.rows.delete(c));this.tags.style.display=n?"":"none";const a=t.focusOf(t.local).player,r=t.run.altar,o=!!r&&(r.phase==="idle"||r.phase==="open")&&Math.hypot(r.x-a.x,r.y-a.y)>320;if(this.shrineTag.style.display=o?"":"none",r&&o&&n){const c=r.phase==="open";this.shrineTag.style.setProperty("--c",c?"#6ad8ff":"#ff6a5a"),br(this.shrineTag.firstChild,c?"PORTAL":"BOSS SHRINE"),br(this.shrineNote,`${Math.round(Math.hypot(r.x-a.x,r.y-a.y)/40)}m`),this.pin(this.shrineTag,r.x,r.z+270,r.y,e)}for(const c of i){let l=this.rows.get(c);l||this.rows.set(c,l=this.make(c));const h=c.player,u=`${Math.max(0,Math.min(1,c.down?c.revive:h.hp/h.maxHp))*100}%`;if(l.fill.style.width=u,l.tagFill.style.width=u,l.row.classList.toggle("down",c.down),l.tag.classList.toggle("down",c.down),br(l.note,c.down?"DOWN":c.busy?"choosing...":`LV ${h.level}`),!n)continue;const f=this.pin(l.tag,h.x,c.pz+105,h.y,e),d=Math.hypot(h.x-a.x,h.y-a.y),p=`${Math.round(d/40)}m`;br(l.tagNote,c.down?c.revive>.01?`reviving ${Math.round(c.revive*100)}%`:`DOWN: stand close to revive (${p})`:f||d>1200?p:"")}}pin(t,e,n,i,a){const r=this.v.set(e,n,i).applyMatrix4(a.matrixWorldInverse),o=r.z>-1;r.applyMatrix4(a.projectionMatrix);let c=r.x,l=r.y;o&&(c=-c,l=-Math.abs(l)-1);const h=Math.max(Math.abs(c)/.92,Math.abs(l)/.86),u=o||h>1;return u&&h>0&&(c/=h,l/=h),t.classList.toggle("off",u),t.style.transform=`translate(-50%, -100%) translate(${((c*.5+.5)*window.innerWidth).toFixed(1)}px, ${((-l*.5+.5)*window.innerHeight).toFixed(1)}px)`,u}}function br(s,t){s.textContent!==t&&(s.textContent=t)}function wM(s){const t=s.local;return t.down?t.revive>.01?`Being revived · ${Math.round(t.revive*100)}%`:`You are down · a teammate can revive you by standing close for ${Z.thirdPerson.coop.reviveTime} s`:""}class EM{constructor(){w(this,"queue",[]);w(this,"current",null);w(this,"cards",[]);w(this,"rerolls",0);w(this,"serial",0);w(this,"age",0)}push(t,e,n){this.queue.push({title:t,color:e,roll:n})}next(t){for(this.current=null;this.queue.length>0;){const e=this.queue.shift(),n=e.roll();if(n.length!==0)return this.current=e,this.cards=n,this.rerolls=Math.floor(t.player.stats.rerolls),this.serial++,this.age=0,!0}return!1}pick(t,e){return!this.current||!this.cards[t]?!1:(this.cards[t].apply(e),this.current=null,!0)}reroll(){return!this.current||this.rerolls<=0?!1:(this.rerolls--,this.cards=this.current.roll(),this.serial++,!0)}}const lo=["#ffd24a","#5ac8ff","#ff7ab8","#8be86a"];class TM{constructor(t,e,n){w(this,"player",new md);w(this,"pz",0);w(this,"pvz",0);w(this,"grounded",!0);w(this,"heading",0);w(this,"sliding",!1);w(this,"weapons",[]);w(this,"attack",0);w(this,"view",{yaw:0,pitch:Z.thirdPerson.camera.startPitch,halfFov:.9,distance:Z.thirdPerson.camera.distance});w(this,"nav");w(this,"runX",0);w(this,"runY",0);w(this,"lastX",0);w(this,"lastY",0);w(this,"moving",!1);w(this,"coyote",0);w(this,"jumpBuffer",0);w(this,"airVx",0);w(this,"airVy",0);w(this,"slideCooldown",0);w(this,"slideCarry",!1);w(this,"launchTime",0);w(this,"slideBuffer",0);w(this,"echoes",[]);w(this,"pullClock",0);w(this,"heatClock",0);w(this,"nearChest",null);w(this,"chestsOpened",0);w(this,"inside",null);w(this,"extra",{jumpHeight:0,shield:0,powerupDuration:0,bossDamage:0});w(this,"taken",new Map);w(this,"calm",0);w(this,"lastHp",0);w(this,"lastShield",0);w(this,"choices",new EM);w(this,"busy",!1);w(this,"down",!1);w(this,"revive",0);w(this,"color");this.id=t,this.name=e,this.hero=n,this.color=lo[t%lo.length]}get targetable(){return!this.down&&!this.busy}weapon(t){return this.weapons.find(e=>e.id===t)}}const Da={nuke:{name:"NUKE",color:"#ff6a2a"},magnet:{name:"MAGNET",color:"#3ab8ff"},freeze:{name:"FREEZE",color:"#a8ecff"},rage:{name:"RAGE",color:"#ff3048"},doubleXp:{name:"DOUBLE XP",color:"#9ad25a"}},Ni=Z.thirdPerson.loot;function zf(s){const t=[...s];for(let e=t.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}class AM{constructor(t){w(this,"coins",[]);w(this,"medkits",[]);w(this,"crates",[]);w(this,"powerups",[]);w(this,"chests",[]);w(this,"lastPowerUp",-1/0);w(this,"nextCoin",1);this.sim=t}get nearChest(){return this.sim.me.nearChest}get chestCost(){const t=Z.chests;return Math.round(t.baseCost*Math.pow(t.costGrowth,this.sim.me.chestsOpened))}placeChests(t){const e=t.world,n=t.player,i=Z.thirdPerson.map.gridSize*Z.thirdPerson.map.blockSize,a=Z.thirdPerson.map.blockSize*(Z.thirdPerson.map.edgeThickness+.5);this.chests=[];const r=t.run.altar,o=(h,u)=>r!==null&&Math.hypot(r.x-h,r.y-u)<320,c=Z.thirdPerson.map.highGround,l=zf(e.highSpots).sort((h,u)=>Number(u.perch)-Number(h.perch));this.crates=[];for(const h of l){if(this.chests.length>=Math.round(Ni.chestCount*c.chestShare))break;if(!(Math.hypot(h.x-n.x,h.y-n.y)<Ni.chestClearRadius||o(h.x,h.y))&&!e.wall(h.x,h.y,40,h.z,Z.thirdPerson.movement.stepHeight)){if(h.perch&&this.crates.length<c.crates&&Math.random()<.5){this.crates.push({x:h.x,y:h.y,z:h.z,floor:Z.crates.floor,placed:!0,dead:!1});continue}this.chests.some(u=>Math.hypot(u.x-h.x,u.y-h.y)<Ni.chestSpacing*.6)||this.chests.push({x:h.x,y:h.y,z:h.z,opened:!1})}}for(let h=0;this.chests.length<Ni.chestCount&&h<Ni.chestCount*300;h++){const u=a+Math.random()*(i-a*2),f=a+Math.random()*(i-a*2);if(Math.hypot(u-n.x,f-n.y)<Ni.chestClearRadius||o(u,f)||this.chests.some(p=>Math.hypot(p.x-u,p.y-f)<Ni.chestSpacing))continue;const d=e.heightAt(u,f);e.wall(u,f,40,d,Z.thirdPerson.movement.stepHeight)||this.chests.push({x:u,y:f,z:d,opened:!1})}}onKill(t,e){const i=e.player.dropMult,a=t.z+10,r=ve[t.kind].rank;if(r==="mini"){for(let h=0;h<6;h++)this.dropCoin(t.x+(Math.random()-.5)*80,t.y+(Math.random()-.5)*80,a,Z.gold.eliteValue/2);this.crates.push({x:t.x+40,y:t.y,z:t.z,floor:Z.crates.floor,placed:!0,dead:!1}),this.medkits.push({x:t.x-40,y:t.y,z:t.z,life:Z.medkit.lifetime,dead:!1});return}if(r){for(let u=0;u<10;u++)this.dropCoin(t.x+(Math.random()-.5)*80,t.y+(Math.random()-.5)*80,a,Z.gold.bossValue/10);this.crates.push({x:t.x+40,y:t.y,z:t.z,floor:Z.crates.bossFloor,dead:!1}),this.medkits.push({x:t.x-40,y:t.y,z:t.z,life:Z.medkit.lifetime,dead:!1});const h=Object.keys(Z.powerups.weights);this.powerups.push({kind:h[Math.floor(Math.random()*h.length)],x:t.x,y:t.y+40,z:t.z,life:Z.powerups.lifetime,dead:!1});return}Math.random()<Ni.goldDropChance*i&&this.dropCoin(t.x,t.y,a,Z.gold.value);const o=Z.medkit;this.medkits.length<o.maxOnField&&Math.random()<o.dropChance*i&&this.medkits.push({x:t.x,y:t.y,z:t.z,life:o.lifetime,dead:!1});const c=(ve[t.kind].crateChance??0)+Z.crates.anyKillChance;this.crates.filter(h=>!h.placed).length<Z.crates.maxOnField&&Math.random()<c*i&&this.crates.push({x:t.x,y:t.y,z:t.z,floor:Z.crates.floor,dead:!1});const l=Z.powerups;if(this.powerups.length<l.maxOnField&&e.time-this.lastPowerUp>=l.minGap&&Math.random()<l.dropChance*i){this.lastPowerUp=e.time;const h=Object.keys(l.weights).map(f=>({kind:f,weight:l.weights[f]})),u=Wa(h);u&&this.powerups.push({kind:u.kind,x:t.x,y:t.y,z:t.z,life:l.lifetime,dead:!1})}}dropCoin(t,e,n,i){if(this.coins.length>=Z.gold.maxOnField){this.coins[Math.floor(Math.random()*this.coins.length)].value+=i;return}this.nextCoin=this.nextCoin+1&65535,this.coins.push({id:this.nextCoin,x:t,y:e,z:n,vz:160,value:i,magnet:!1,speed:0,dead:!1})}magnetAll(t){const e=Z.xp.magnetSpeed*2;for(const n of this.coins)n.magnet=!0,n.speed=Math.max(n.speed,e);for(const n of t.gems)n.magnet=!0,n.speed=Math.max(n.speed,e)}update(t,e){var r,o;const n=e.units.filter(c=>c.targetable),i=(c,l,h)=>{for(const u of n){const f=u.player,d=f.radius+c;if(!((f.x-l.x)**2+(f.y-l.y)**2>=d*d||Math.abs(l.z-u.pz)>=70||h&&!h(f)))return e.me=u,!0}return!1};let a=0;for(const c of this.coins){if(!c.magnet){const d=e.world.heightAt(c.x,c.y,c.z);if((c.z>d||c.vz>0)&&(c.vz-=Z.thirdPerson.movement.gravity*t,c.z=Math.max(d,c.z+c.vz*t),c.z===d&&(c.vz=0)),c.vz>0)continue}const l=e.nearestPicker(c.x,c.y,c.z,!c.magnet&&!1);if(!l)continue;c.magnet||(c.magnet=!0,c.speed=Z.xp.magnetSpeed);const{u:h,d:u}=l;if(u<h.player.radius+Z.player.collectDistance+10){c.dead=!0,a+=c.value,e.me=h,e.hooks.sound("coin");continue}c.speed+=Z.xp.magnetAccel*t;const f=Math.min(u,c.speed*t);c.x+=(h.player.x-c.x)/u*f,c.y+=(h.player.y-c.y)/u*f,c.z+=(h.pz+12-c.z)/u*f}if(Ui(this.coins),a>0)for(const{player:c}of e.units)c.gold+=a/e.crowd*Math.max(0,1+c.stats.credits);for(const c of this.medkits)c.life-=t,c.life<=0?c.dead=!0:i(26,c,l=>l.hp<l.maxHp)&&(c.dead=!0,e.player.heal(Z.medkit.heal),e.hooks.sound("heal"));Ui(this.medkits);for(const c of this.crates)if(i(30,c)){c.dead=!0;for(const l of c.floor===Z.crates.bossFloor?e.units:[e.me])e.me=l,(o=(r=e.hooks).crate)==null||o.call(r,c.floor)}Ui(this.crates);for(const c of this.powerups)c.life-=t,c.life<=0?c.dead=!0:i(Z.powerups.collectRadius+8,c)&&(c.dead=!0,e.applyPowerUp(c.kind));Ui(this.powerups);for(const c of e.units)this.findChest(c);e.me=e.local}findChest(t){let e=null,n=Ni.interactRadius**2;for(const i of this.chests){if(i.opened||Math.abs(i.z-t.pz)>70)continue;const a=(i.x-t.player.x)**2+(i.y-t.player.y)**2;a<n&&(n=a,e=i)}t.nearChest=e}tryOpenChest(t){var i,a;const e=this.nearChest;if(!e||!t.me.targetable)return!1;const n=this.chestCost;if(t.player.gold<n)return t.hooks.sound("denied"),!1;t.player.gold-=n,e.opened=!0,t.me.chestsOpened++;for(const r of t.units)r.nearChest===e&&(r.nearChest=null);return(a=(i=t.hooks).chest)==null||a.call(i),!0}}const We=Z.thirdPerson.shrines,mi=s=>t=>`+${Math.round(t*100)}% ${s}`,Sr=(s,t=0)=>e=>`+${e.toFixed(t)} ${s}`,RM=[{id:"jumpHeight",name:"Jump Height",text:mi("jump height"),color:"#9fe6ff",weight:1},{id:"moveSpeed",name:"Swiftness",text:mi("move speed"),color:"#7fe0a0",weight:1},{id:"damage",name:"Might",text:mi("damage"),color:"#ff5a4a",weight:1.3},{id:"critChance",name:"Precision",text:mi("crit chance"),color:"#ffd24a",weight:1},{id:"critDamage",name:"Ruin",text:mi("crit damage"),color:"#ff9a3a",weight:1},{id:"regen",name:"Renewal",text:Sr("HP regen / s",1),color:"#6ee07a",weight:1},{id:"killHeal",name:"Hunger",text:Sr("HP per kill",1),color:"#ff6fa8",weight:1},{id:"shield",name:"Aegis",text:Sr("regenerating shield"),color:"#8fb8ff",weight:1},{id:"attackSpeed",name:"Fury",text:mi("attack speed"),color:"#ffb04a",weight:1.2},{id:"projectiles",name:"Multitude",text:s=>`+${s} projectile${s===1?"":"s"}`,color:"#c98aff",weight:.5},{id:"knockback",name:"Force",text:mi("knockback"),color:"#b0a08a",weight:.8},{id:"pickupRadius",name:"Attraction",text:mi("pickup range"),color:"#5ae0e0",weight:.9},{id:"luck",name:"Fortune",text:Sr("luck"),color:"#7cff6b",weight:.9},{id:"powerupDuration",name:"Endurance",text:mi("power-up duration"),color:"#ffe680",weight:.8},{id:"bossDamage",name:"Giantslayer",text:mi("damage to bosses"),color:"#e04aff",weight:.7}],Bf=RM.map(s=>({...s,amount:We.amounts[s.id]??0,weight:We.weights[s.id]??s.weight}));class CM{constructor(t){w(this,"list",[]);this.sim=t}get inside(){return this.sim.me.inside}get extra(){return this.sim.me.extra}get taken(){return this.sim.me.taken}place(t){const e=t.world,n=t.player,i=Z.thirdPerson.map,a=i.gridSize*i.blockSize,r=i.blockSize*(i.edgeThickness+.5);this.list=[];const o=zf(e.highSpots.filter(l=>!l.perch)),c=Math.round(We.count*i.highGround.shrineShare);for(let l=0;this.list.length<We.count&&l<We.count*400;l++){const h=this.list.length<c?o.pop():void 0,u=h?h.x:r+Math.random()*(a-r*2),f=h?h.y:r+Math.random()*(a-r*2);if(Math.hypot(u-n.x,f-n.y)<We.clearRadius||this.list.some(m=>Math.hypot(m.x-u,m.y-f)<We.spacing)||t.loot.chests.some(m=>Math.hypot(m.x-u,m.y-f)<We.radius+120))continue;const d=t.run.altar;if(d&&Math.hypot(d.x-u,d.y-f)<We.radius+420)continue;const p=e.heightAt(u,f);if(!this.openAround(t,u,f,p))continue;const x=We.colors[Math.floor(Math.random()*We.colors.length)];this.list.push({x:u,y:f,z:p,color:x,charge:0,done:!1,doneAge:0})}}openAround(t,e,n,i){const a=Z.thirdPerson.movement.stepHeight;if(t.world.wall(e,n,60,i,a))return!1;const r=We.radius*.7;for(let o=0;o<8;o++){const c=o/8*Math.PI*2,l=e+Math.cos(c)*r,h=n+Math.sin(c)*r;if(t.world.wall(l,h,30,i,a)||Math.abs(t.world.heightAt(l,h)-i)>a)return!1}return!0}update(t,e){var n,i;for(const a of e.units)this.locate(a),e.run.locate(a);for(const a of this.list){if(a.done){a.doneAge+=t;continue}const r=e.units.filter(o=>o.inside===a&&!o.down);if(r.length>0){if(a.charge=Math.min(1,a.charge+t/We.chargeTime),a.charge>=1){a.done=!0;for(const o of r)e.me=o,e.hooks.sound("shrine"),(i=(n=e.hooks).shrine)==null||i.call(n,a.color)}}else a.charge>0&&(a.charge=Math.max(0,a.charge-t/We.drainTime))}for(const a of e.units)e.me=a,this.updateShield(t,e);e.me=e.local}locate(t){const e=t.player;t.inside=null;for(const n of this.list){const i=e.x-n.x,a=e.y-n.y,r=Math.hypot(i,a),o=We.pillarRadius+e.radius;if(r<o&&t.pz<n.z+80&&t.pz>n.z-60){const c=r>.001?o/r:0;e.x=n.x+(c?i*c:o),e.y=n.y+(c?a*c:0)}!n.done&&r<We.radius&&Math.abs(t.pz-n.z)<We.maxHeight&&(t.inside=n)}}roll(){const t=Bf.filter(n=>n.weight>0),e=[];for(;e.length<We.choices&&t.length>0;){const n=Wa(t);t.splice(t.indexOf(n),1),e.push(n)}return e}grant(t,e){t.id in this.extra?this.extra[t.id]+=t.amount:e.player.stats[t.id]+=t.amount,t.id==="shield"&&(e.player.shield+=t.amount),this.taken.set(t.id,(this.taken.get(t.id)??0)+1)}updateShield(t,e){const n=e.player,i=this.extra.shield;if(i<=0)return;const a=e.me;n.hp<a.lastHp||n.shield<a.lastShield-1e-6?a.calm=0:a.calm+=t,a.calm>=We.shieldDelay&&n.shield<i&&(n.shield=Math.min(i,n.shield+i*We.shieldRegen*t)),a.lastHp=n.hp,a.lastShield=n.shield}totalText(t){return t.text(t.amount*(this.taken.get(t.id)??0))}}const PM=[["Move","W A S D","Left stick"],["Look","Mouse","Right stick"],["Jump (hold to keep hopping)","Space","A"],["Slide","C","B"],["Open chest, boss shrine, portal","E","Y"],["Pick a card","1 2 3 or click","D-pad"],["Reroll cards","R","Y"],["Pause","Esc or P","Start"],["Fullscreen","F",""],["Mute","M",""]],LM=[{key:"masterVolume",label:"Volume",range:[0,1,.05],fmt:s=>`${Math.round(s*100)}%`},{key:"muted",label:"Mute (M)"},{key:"mouseSensitivity",label:"Mouse sensitivity",range:[.4,6,.1],fmt:s=>s.toFixed(1)},{key:"stickSensitivity",label:"Stick sensitivity",range:[.5,6,.1],fmt:s=>s.toFixed(1)},{key:"invertY",label:"Invert look Y"},{key:"fov",label:"Field of view",range:[50,100,1],fmt:s=>`${s}°`},{key:"bloom",label:"Glow (bloom)"},{key:"maxPixelRatio",label:"Render resolution",range:[.5,2,.25],fmt:s=>`${s}x`},{key:"damageFlash",label:"Damage flash"},{key:"damageNumbers",label:"Damage numbers"},{key:"showFps",label:"Show FPS (F3)"}],Q=(s,t,e)=>{const n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n};class IM{constructor(t,e){w(this,"xp");w(this,"hpFill");w(this,"hpText");w(this,"level");w(this,"timer");w(this,"kills");w(this,"weapons");w(this,"augs");w(this,"weaponStats");w(this,"meters",[]);w(this,"meterTime",-1);w(this,"fps");w(this,"hurt");w(this,"bannerEl");w(this,"curtainEl",Q("div","curtain"));w(this,"bannerUntil",-1);w(this,"overlays");w(this,"cardsBox");w(this,"summary");w(this,"seedText");w(this,"shown",null);w(this,"last",{hp:"",level:"",timer:"",kills:"",weapons:"",augs:"",wave:"",boss:"",gold:"",prompt:"",buffs:""});w(this,"gold");w(this,"waveInfo");w(this,"bossBar");w(this,"bossFill");w(this,"bossName");w(this,"prompt");w(this,"buffs");w(this,"choiceTitle");w(this,"rerollHint");w(this,"choiceHint");w(this,"build");w(this,"team");w(this,"menuPages",{});w(this,"menuPage","home");w(this,"menuItems",[]);w(this,"menuIndex",0);w(this,"records",Q("p","records"));w(this,"coopMode",!1);w(this,"room",null);w(this,"startTitle");w(this,"coopBox");w(this,"startBack",Q("button","big plain","BACK"));w(this,"quitButton",Q("button","big plain"));w(this,"menuButton",Q("button","big plain","MAIN MENU"));w(this,"onPlay",null);w(this,"onMenu",null);w(this,"playButton");w(this,"joinRow",Q("div","coop"));w(this,"roomBox",Q("div","room"));w(this,"coopStatus",Q("p","coopstatus"));w(this,"nameInput",Q("input"));w(this,"codeInput",Q("input"));w(this,"pauseTitle");w(this,"overTitle");w(this,"pauseNote",Q("p",""));w(this,"leaveButton",Q("button","big plain","LEAVE GAME"));w(this,"overWait",Q("p",""));w(this,"overButtons",Q("div","row"));w(this,"onHost",null);w(this,"onJoin",null);w(this,"onLeave",null);w(this,"hudBox");w(this,"onHero",null);w(this,"heroCards",new Map);this.input=e;const n=Q("div","hud"),i=Q("div","xpbar");this.xp=Q("div"),i.append(this.xp);const a=Q("div","hp");this.hpFill=Q("div"),this.hpText=Q("span"),a.append(this.hpFill,this.hpText),this.level=Q("div","level"),this.timer=Q("div","timer"),this.waveInfo=Q("div","waveinfo"),this.bossBar=Q("div","bossbar"),this.bossFill=Q("div","fill"),this.bossName=Q("span","name"),this.bossBar.append(this.bossFill,this.bossName),this.kills=Q("div","kills"),this.weapons=Q("div","weapons"),this.fps=Q("div","fps"),this.hurt=Q("div","hurt"),this.bannerEl=Q("div","banner"),this.gold=Q("div","gold"),this.prompt=Q("div","prompt"),this.buffs=Q("div","buffs"),this.augs=Q("div","augs");const r=Q("div","leftcol");r.append(this.level,this.buffs,this.weapons,this.augs),n.append(this.bannerEl,this.hurt,i,a,r,this.timer,this.waveInfo,this.bossBar,this.kills,this.gold,this.prompt,this.fps),t.append(n,this.curtainEl),this.team=new SM(n);const o=this.mainMenu(),c=this.overlay("CHOOSE YOUR HERO","#f2c14e");this.startTitle=c.querySelector("h1"),this.startBack.addEventListener("click",()=>{var v;return(v=this.onMenu)==null?void 0:v.call(this)});const l=Q("div","row");l.append(this.startBack,this.playButton=this.button("PLAY","confirm")),c.append(Q("p","","Your weapons fire on their own. Keep moving."),this.heroPicker(),this.coopBox=this.coopPanel(),l);const h=this.overlay("PAUSED","#f2c14e");this.pauseTitle=h.querySelector("h1"),this.leaveButton.addEventListener("click",()=>{var v;return(v=this.onLeave)==null?void 0:v.call(this)}),this.leaveButton.style.display="none";const u=Q("button","big","DEFAULTS");u.style.background="linear-gradient(#6b5536, #4c3a22)",u.style.color="#f7efd9",u.style.boxShadow="0 0.2em 0 #2c2012",u.addEventListener("click",()=>nu());const f=Q("div");f.style.display="flex",f.style.gap="1em",this.quitButton.addEventListener("click",()=>{var v;this.quitButton.classList.contains("sure")?(v=this.onMenu)==null||v.call(this):this.askQuit(!0)}),f.append(this.button("RESUME","confirm"),u,this.quitButton,this.leaveButton),this.seedText=Q("p","",""),this.seedText.style.opacity="0.75",this.build=Q("div","build");const d=Q("div","pausecols");d.append(this.settingsPanel(),this.build),h.append(this.pauseNote,d,f,this.controlsText(),this.seedText);const p=this.overlay("LEVEL UP","#9ad25a");this.cardsBox=Q("div","cards"),this.choiceTitle=p.querySelector("h1"),this.rerollHint=Q("p","hint"),this.choiceHint=Q("p",""),p.append(this.cardsBox,this.choiceHint,this.rerollHint);const x=this.overlay("YOU FELL","#d9483b");this.overTitle=x.querySelector("h1"),this.summary=Q("p"),this.weaponStats=Q("table","wstats"),this.overButtons.append(this.button("RESTART","confirm"),this.button("CHANGE HERO (H)","heroes"),this.menuButton),this.menuButton.addEventListener("click",()=>{var v;return(v=this.onMenu)==null?void 0:v.call(this)});const m=Q("button","big plain","LEAVE GAME");m.addEventListener("click",()=>{var v;return(v=this.onLeave)==null?void 0:v.call(this)});const g=Q("div","waiting");g.append(this.overWait,m),x.append(this.summary,this.weaponStats,this.overButtons,g),this.overlays={menu:o,start:c,pause:h,choice:p,gameover:x};for(const v of Object.values(this.overlays))t.append(v);t.addEventListener("mousedown",v=>{v.target.closest("button")&&v.preventDefault()}),this.hudBox=n,Zr(v=>{this.fps.style.display=v.showFps?"block":"none"})}mainMenu(){const t=this.overlay("HORDE","#f2c14e");t.classList.add("mainmenu");const e=(l,...h)=>{const u=Q("div",`page p-${l}`);u.append(...h),this.menuPages[l]=u,t.append(u)},n=()=>{const l=Q("button","big plain","BACK (ESC)");return l.addEventListener("click",()=>this.showMenuPage("home")),l},i=(l,h,u)=>{const f=Q("button","item");f.append(Q("b","",l),Q("span","",h));const d=this.menuItems.push(f)-1;f.tabIndex=-1,f.addEventListener("mouseenter",()=>this.selectMenuItem(d)),f.addEventListener("click",u)};i("PLAY","Four stages. One Hollow King.",()=>{var l;return(l=this.onPlay)==null?void 0:l.call(this,!1)}),i("CO-OP","Up to 4 players online",()=>{var l;return(l=this.onPlay)==null?void 0:l.call(this,!0)}),i("SETTINGS","Sound, mouse, graphics",()=>this.showMenuPage("settings")),i("CONTROLS","Keyboard and controller",()=>this.showMenuPage("controls")),e("home",...this.menuItems,this.records);const a=Q("button","big plain","DEFAULTS");a.addEventListener("click",()=>nu());const r=Q("div","row");r.append(n(),a),e("settings",Q("h2","","Settings"),this.settingsPanel(),r);const o=Q("table","wstats keys"),c=(l,h)=>{const u=Q("tr");for(const f of h)u.append(Q(l,"",f));o.append(u)};c("th",["","Keyboard and mouse","Controller"]);for(const l of PM)c("td",l);return e("controls",Q("h2","","Controls"),o,n()),this.selectMenuItem(0),this.showMenuPage("home"),t}showMenuPage(t){this.menuPage=t;for(const[e,n]of Object.entries(this.menuPages))n.classList.toggle("on",e===t)}selectMenuItem(t){this.menuIndex=t,this.menuItems.forEach((e,n)=>e.classList.toggle("on",n===t))}menuInput(t,e,n){if(this.menuPage!=="home")return n&&this.showMenuPage("home"),n;const i=this.menuItems.length;return t&&this.selectMenuItem((this.menuIndex+t+i)%i),e&&this.menuItems[this.menuIndex].click(),t!==0||e}setRecords(t){this.records.textContent=t!=null&&t.runs?`Best time ${Ka(t.bestTime??0)}  ·  Most kills ${(t.bestKills??0).toLocaleString("en")}  ·  Runs ${t.runs}  ·  Wins ${t.wins??0}`:""}askQuit(t){this.quitButton.classList.toggle("sure",t),this.quitButton.textContent=t?"END THIS RUN?":"MAIN MENU"}setCoopMode(t){this.coopMode=t,this.layoutStart()}layoutStart(){const{room:t,coopMode:e}=this;this.startTitle.textContent=e?"CO-OP":"CHOOSE YOUR HERO",this.coopBox.style.display=e?"":"none",this.playButton.style.display=!e||t!=null&&t.host?"":"none",this.playButton.textContent=e?"START CO-OP":"PLAY",this.startBack.style.display=t?"none":""}overlay(t,e){const n=Q("div","overlay"),i=Q("h1","",t);return i.style.color=e,n.append(i),n}button(t,e){const n=Q("button","big",t);return n.addEventListener("click",()=>this.input.trigger(e)),n}heroPicker(){const t=Q("div","heroes"),e=rM(hi.map(n=>n.id));for(const n of hi){const i=Q("div","hero"),a=Pa(n.weapon);i.style.setProperty("--c",a.color);const r=Q("img");r.src=e[n.id],r.alt="";const o=Q("div","weapon");o.append(Ja(n.weapon),a.name),i.append(r,Q("h2","",n.name),o);for(const c of cM(n))i.append(Q("div",c.good?"good":"bad",c.text));i.addEventListener("click",()=>{var c;return(c=this.onHero)==null?void 0:c.call(this,n)}),this.heroCards.set(n.id,i),t.append(i)}return t}coopPanel(){const t=Q("div","cooppanel"),e=this.nameInput;e.type="text",e.placeholder="Your name",e.maxLength=12,e.value=Cf(),e.addEventListener("change",()=>ec(e.value.trim()));const n=Q("button","big plain","HOST CO-OP");n.addEventListener("click",()=>{var o;return(o=this.onHost)==null?void 0:o.call(this,e.value)});const i=this.codeInput;i.type="text",i.placeholder="Room code",i.className="code",i.maxLength=na+2,i.addEventListener("input",()=>i.value=Ff(i.value));const a=()=>{var o;i.value.length===na?(o=this.onJoin)==null||o.call(this,i.value,e.value):this.setCoopStatus(`A room code has ${na} letters and numbers. Ask the host for it.`,!0)};i.addEventListener("keydown",o=>{o.key==="Enter"&&a()});const r=Q("button","big plain","JOIN");return r.addEventListener("click",a),this.joinRow.append(e,n,Q("span","","or"),i,r),this.roomBox.style.display="none",t.append(this.joinRow,this.roomBox,this.coopStatus),t}setCoopStatus(t,e=!1){this.coopStatus.textContent=t,this.coopStatus.classList.toggle("bad",e)}setCode(t){this.codeInput.value=t}setConnecting(t){this.joinRow.classList.toggle("off",t)}setLobby(t){this.joinRow.style.display=t?"none":"",this.roomBox.style.display=t?"":"none",this.room=t,this.layoutStart(),this.leaveButton.style.display=t?"":"none",this.quitButton.style.display=this.menuButton.style.display=t?"none":"",this.pauseTitle.textContent=t?"MENU":"PAUSED",this.pauseNote.textContent=t?"The game goes on for your team: you can still be hurt.":"";const e=!!t&&!t.host;if(this.overButtons.style.display=e?"none":"",this.overWait.textContent=e?"Waiting for the host to start again...":"",this.overWait.parentElement.style.display=t?"":"none",!t)return;const n=Q("div","roomcode");n.append(Q("span","","ROOM CODE"),Q("b","",t.code));const i=["localhost","127.0.0.1","[::1]"].includes(location.hostname),a=Q("button","big plain",i?"COPY CODE":"COPY INVITE LINK");a.addEventListener("click",()=>{var l;const c=i?t.code:`${location.origin}${location.pathname}?join=${t.code}`;(l=navigator.clipboard)==null||l.writeText(c).then(()=>a.textContent="COPIED")});const r=Q("button","big plain","LEAVE");r.addEventListener("click",()=>{var c;return(c=this.onLeave)==null?void 0:c.call(this)}),n.append(a,r);const o=Q("div","roomlist");for(const c of t.players){const l=Q("div");l.style.color=lo[c.id%lo.length],l.append(Q("b","",c.name),Q("span","",` · ${c.hero}${c.you?" (you)":""}`)),o.append(l)}this.roomBox.replaceChildren(n,o),this.setCoopStatus(t.host?"Friends join with this code. Start when everyone is here.":"Pick your hero. The host starts the game.")}markHero(t){for(const[e,n]of this.heroCards)n.classList.toggle("on",e===t.id)}controlsText(){const t=Q("p");return t.innerHTML="WASD move &nbsp;·&nbsp; mouse look &nbsp;·&nbsp; Space jump &nbsp;·&nbsp; C slide &nbsp;·&nbsp; E use &nbsp;·&nbsp; Esc pause &nbsp;·&nbsp; F fullscreen &nbsp;·&nbsp; M mute<br>Controller: left stick move, right stick look, A jump, B slide, Y use / reroll, Start pause",t}settingsPanel(){const t=Q("div","settings");for(const e of LM){t.append(Q("div","",e.label));const n=Q("div","val");if(e.range){const[i,a,r]=e.range,o=Q("input");o.type="range",o.min=String(i),o.max=String(a),o.step=String(r),o.addEventListener("input",()=>Va({[e.key]:Number(o.value)})),Zr(c=>{const l=c[e.key];o.value=String(l),n.textContent=e.fmt?e.fmt(l):String(l)}),t.append(o,n)}else{const i=Q("input");i.type="checkbox",i.addEventListener("change",()=>Va({[e.key]:i.checked})),Zr(r=>{i.checked=r[e.key],n.textContent=i.checked?"ON":"OFF"});const a=Q("div");a.append(i),t.append(a,n)}}return t}setSeed(t){this.seedText.textContent="Map seed: "+t}show(t){if(this.shown!==t){this.shown=t,this.askQuit(!1),t==="menu"&&this.showMenuPage("home"),this.hudBox.classList.toggle("hidden",t==="menu"||t==="start"||t==="gameover");for(const[e,n]of Object.entries(this.overlays))n.classList.toggle("show",e===t)}}showCards(t,e,n,i){this.choiceTitle.textContent=t,this.choiceTitle.style.color=e,this.cardsBox.replaceChildren(...n.map((a,r)=>{const o=Q("div","card");o.style.setProperty("--c",a.color);const c=Q("div","top");c.append(Q("span","",`[${r+1}]`),Q("span","tag",a.tag)),o.append(c),a.icon&&o.append(Ja(a.icon)),o.append(Q("h2","",a.title)),a.rarity&&o.append(Q("div","rarity",a.rarity)),a.desc&&o.append(Q("div","desc",a.desc));for(const l of a.lines)o.append(Q("div","line",l));return o.addEventListener("click",()=>this.input.trigger(`choose${r+1}`)),o})),this.choiceHint.textContent=`Press ${n.map((a,r)=>r+1).join(" / ")}, click a card, or use the D-pad`,this.rerollHint.textContent=i>0?`R / Y: reroll (${i} left)`:"",this.show("choice")}fillBuild(t){const e=t.player,n=[Q("h3","","AUGMENTS")];e.augments.size===0&&n.push(Q("div","none","None yet"));for(const[a,r]of e.augments){const o=ul.get(a);if(!o)continue;const c=Q("div","brow"),l=Q("span","sw");l.style.background=o.color,c.append(l,Q("span","bname",`${o.name} ${r.level}`),Q("span","bval",Ca(o,r.bonus))),n.push(c)}const i=Bf.filter(a=>t.shrines.taken.has(a.id));if(i.length>0){n.push(Q("h3","","SHRINES"));for(const a of i){const r=Q("div","brow"),o=Q("span","sw");o.style.background=a.color;const c=t.shrines.taken.get(a.id);r.append(o,Q("span","bname",c>1?`${a.name} x${c}`:a.name),Q("span","bval",t.shrines.totalText(a))),n.push(r)}}n.push(Q("h3","",`ITEMS · GOLD ${Math.floor(e.gold)}`)),e.items.size===0&&n.push(Q("div","none","None yet (buy chests with gold, E)"));for(const[a,r]of e.items){const o=gd.get(a);if(!o)continue;const c=Q("div","brow"),l=Q("span","sw");l.style.background=Oi[o.rarity].color,c.append(l,Q("span","bname",r>1?`${o.name} x${r}`:o.name),Q("span","bval",o.desc)),n.push(c)}this.build.replaceChildren(...n)}showGameOver(t,e,n,i){this.overTitle.textContent=i?"VICTORY":"YOU FELL",this.overTitle.style.color=i?"#ffd24a":"#d9483b",this.summary.innerHTML=(i?`The Hollow King is dead${e&&e.wins>1?` (win number ${e.wins})`:""}<br>`:`Stage ${t.run.stage.index+1} of ${As.length}: ${t.run.stage.name}<br>`)+`${i?"Time":"Survived"} ${Ka(t.time)} &nbsp;·&nbsp; ${t.kills} kills &nbsp;·&nbsp; level ${t.player.level}<br>`+(e?n&&!i?'<b style="color:#9ad25a">NEW BEST TIME</b>':`Best: ${Ka(e.bestTime)} · ${e.bestKills} kills`:`Co-op with ${t.units.length} player${t.units.length===1?"":"s"}`),this.fillWeaponStats(t),this.show("gameover")}fillWeaponStats(t){const e=t.weapons.reduce((a,r)=>a+r.damageDone,0),n=Q("tr");for(const a of["Weapon","Level","Damage","Share","Avg DPS","Kills"])n.append(Q("th","",a));const i=[...t.weapons].sort((a,r)=>r.damageDone-a.damageDone).map((a,r)=>{const o=Pa(a.id),c=Q("tr",r===0&&a.damageDone>0?"top":""),l=Q("td");l.append(Ja(a.id),o.name);const h=e>0?a.damageDone/e:0,u=Q("td"),f=Q("div","meter"),d=Q("div");d.style.width=`${h*100}%`,d.style.background=o.color,f.append(d),u.append(f,Q("span","",`${Math.round(h*100)}%`));const p=Math.max(1,t.time-a.acquiredAt);return c.append(l,Q("td","",String(a.level)),Q("td","",wr(a.damageDone)),u,Q("td","",wr(a.damageDone/p)),Q("td","",String(a.kills))),c});this.weaponStats.replaceChildren(n,...i)}banner(t,e,n,i="#d9483b"){this.bannerEl.textContent=t,this.bannerEl.style.color=i,this.bannerUntil=n+e,this.bannerEl.classList.add("show")}curtain(t){this.curtainEl.textContent=t??"",this.curtainEl.classList.toggle("show",t!==null)}clearBanner(){this.bannerUntil=-1,this.bannerEl.classList.remove("show")}update(t,e,n){const i=t.player;this.bannerUntil>=0&&t.time>=this.bannerUntil&&(this.bannerUntil=-1,this.bannerEl.classList.remove("show")),this.xp.style.width=`${i.xp/i.xpToNext*100}%`,this.hpFill.style.width=`${Math.max(0,i.hp/i.maxHp)*100}%`,this.setText("hp",this.hpText,`HP ${Math.ceil(i.hp)} / ${i.maxHp}`),this.setText("level",this.level,`LV ${i.level}`);const a=t.run;this.setText("timer",this.timer,Ka(a.time));const r=[`${a.stage.index+1}/${As.length} ${a.stage.name}`],o=a.next;a.reaping?r.push('<span class="reapers">FINAL SWARM</span>'):t.hordeLeft>0?r.push(`<span class="horde">SWARM · ${Math.ceil(t.hordeLeft)}s</span>`):o&&o.in<=(o.kind==="reapers"?60:30)&&r.push(`<span class="threat">${o.kind==="mini"?"Mini-boss":o.kind==="swarm"?"Swarm":"Final swarm"} in ${Math.ceil(o.in)}s</span>`);const c=r.join(" &nbsp;·&nbsp; ");c!==this.last.wave&&(this.last.wave=c,this.waveInfo.innerHTML=c);const l=t.boss&&!t.boss.dead?t.boss:null,h=l?`${Math.ceil(l.hp/l.maxHp*200)}|${l.kind}`:"";h!==this.last.boss&&(this.last.boss=h,this.bossBar.classList.toggle("show",!!l),l&&(this.bossFill.style.width=`${Math.max(0,l.hp/l.maxHp*100)}%`,this.bossName.textContent=ve[l.kind].name??"")),this.setText("kills",this.kills,`KILLS ${t.kills}`),this.setText("gold",this.gold,`GOLD ${Math.floor(i.gold)}`);const u=t.loot.nearChest,f=t.loot.chestCost,d=a.usable(t.local),p=d?null:t.shrines.inside,x=wM(t),m=x?`no|${x}`:d?d.phase==="idle"?`no|E  Call ${ve[a.stage.boss].name}`:`ok|E  Enter the portal to ${As[a.stage.index+1].name}`:p?`shrine|Shrine · charging ${Math.floor(p.charge*100)}%`:u?`${i.gold>=f?"ok":"no"}|E  Open chest · ${f} gold`:"";m!==this.last.prompt&&(this.last.prompt=m,this.prompt.textContent=m.split("|")[1]??"",this.prompt.classList.toggle("show",m!==""),this.prompt.classList.toggle("poor",m.startsWith("no")),this.prompt.classList.toggle("shrine",!!p&&!x),this.prompt.style.setProperty("--sc",p?p.color:""));const g=[];i.rageTime>0&&g.push(`<span style="color:${Da.rage.color}">RAGE ${Math.ceil(i.rageTime)}</span>`),i.doubleXpTime>0&&g.push(`<span style="color:${Da.doubleXp.color}">2x XP ${Math.ceil(i.doubleXpTime)}</span>`),t.freezeTime>0&&g.push(`<span style="color:${Da.freeze.color}">FREEZE ${Math.ceil(t.freezeTime)}</span>`),i.overdriveTime>0&&g.push(`<span style="color:#ffae00">OVERDRIVE ${Math.ceil(i.overdriveTime)}</span>`),i.invisTime>0&&g.push('<span style="color:#c8d6ff">HIDDEN</span>'),i.shield>0&&g.push(`<span style="color:#ff8fa3">SHIELD ${Math.ceil(i.shield)}</span>`);const v=g.join(" &nbsp; ");v!==this.last.buffs&&(this.last.buffs=v,this.buffs.innerHTML=v);const S=t.weapons.map(R=>`${R.id}:${R.level}`).join(",");S!==this.last.weapons&&(this.last.weapons=S,this.meters=[],this.weapons.replaceChildren(...t.weapons.map(R=>{const T=Pa(R.id),M=Q("span","wname");M.append(Ja(R.id),T.name);const y=Q("span","wlv",`LV ${R.level}`),N=Q("div","meter"),I=Q("div");I.style.background=T.color,N.append(I);const E=Q("span","wdps"),P=Q("span","wtotal");return this.meters.push({fill:I,dps:E,total:P}),[M,y,N,E,P]}).flat()),this.meterTime=-1);const b=[...t.player.augments].map(([R,T])=>`${R}:${T.level}:${T.bonus}`).join(",");if(b!==this.last.augs&&(this.last.augs=b,this.augs.replaceChildren(...[...t.player.augments].flatMap(([R,T])=>{const M=ul.get(R);if(!M)return[];const y=Q("span","sw");y.style.background=M.color;const N=Q("span","aname");return N.append(y,M.name),[N,Q("span","wlv",`LV ${T.level}`),Q("span","aval",Ca(M,T.bonus))]}))),this.meterTime<0||t.time-this.meterTime>=.25||t.time<this.meterTime){this.meterTime=t.time;const R=t.weapons.reduce((T,M)=>T+M.damageDone,0);t.weapons.forEach((T,M)=>{const y=this.meters[M];y&&(y.fill.style.width=`${R>0?T.damageDone/R*100:0}%`,y.dps.textContent=`${wr(T.currentDps(t.time))} dps`,y.total.textContent=wr(T.damageDone))})}this.hurt.style.opacity=Pn.damageFlash?String(Math.min(1,e*2.5)):"0",Pn.showFps&&(this.fps.textContent=n)}setText(t,e,n){this.last[t]!==n&&(this.last[t]=n,e.textContent=n)}}function wr(s){return s<1e3?String(Math.round(s)):s<1e6?`${(s/1e3).toFixed(s<1e4?1:0)}k`:`${(s/1e6).toFixed(1)}M`}const qs=Z.thirdPerson.damageNumbers,DM={normal:{color:"#fff6e0",size:1},crit:{color:"#ffc928",size:1.45},dot:{color:"#9be86a",size:.8},player:{color:"#ff5a4a",size:1.25}};class NM{constructor(t){w(this,"canvas");w(this,"ctx");w(this,"list",[]);w(this,"v",new W);w(this,"dpr",1);this.canvas=document.createElement("canvas"),this.canvas.className="dmgnums",t.prepend(this.canvas),this.ctx=this.canvas.getContext("2d")}clear(){this.list.length=0}add(t,e,n,i,a,r){if(!(a<=0)){for(const o of this.list)if(o.key===t&&o.kind===r&&o.age<qs.mergeWindow){o.amount+=a,o.x=e,o.y=n,o.z=Math.max(o.z,i),o.age=Math.min(o.age,qs.mergeWindow*.5);return}if(this.list.length>=qs.max){const o=l=>l.kind==="normal"||l.kind==="dot";let c=-1;for(let l=0;l<this.list.length;l++){const h=this.list[l];o(h)&&(c<0||h.age>this.list[c].age)&&(c=l)}if(c<0)return;this.list.splice(c,1)}this.list.push({key:t,x:e,y:n,z:i,amount:a,kind:r,age:0,drift:(Math.random()-.5)*40})}}draw(t,e,n){const i=this.canvas,a=Math.min(window.devicePixelRatio||1,2),r=Math.round(i.clientWidth*a),o=Math.round(i.clientHeight*a);(i.width!==r||i.height!==o||a!==this.dpr)&&(i.width=r,i.height=o,this.dpr=a);const c=this.ctx;if(c.clearRect(0,0,r,o),!n)return;const l=qs.lifetime,h=Math.max(11,o*qs.fontScale);c.textAlign="center",c.textBaseline="middle",c.lineJoin="round";let u=0;for(const f of this.list){if(f.age+=e,f.age>=l||(this.list[u++]=f,this.v.set(f.x,f.z+qs.rise*Math.sqrt(f.age/l),f.y).project(t),this.v.z>1||this.v.z<-1))continue;const d=(this.v.x*.5+.5)*r+f.drift*f.age*a,p=(-this.v.y*.5+.5)*o;if(d<-50||d>r+50||p<-50||p>o+50)continue;const x=DM[f.kind],m=f.age/l,g=f.age<.08?1+(1-f.age/.08)*.5:1,v=h*x.size*g*(m>.7?1-(m-.7)*.8:1);c.globalAlpha=m>.6?1-(m-.6)/.4:1,c.font=`bold ${v.toFixed(1)}px Georgia, serif`;const S=f.kind==="player"?`-${au(f.amount)}`:au(f.amount);c.lineWidth=Math.max(2,v*.18),c.strokeStyle="rgba(20, 12, 6, 0.9)",c.strokeText(S,d,p),c.fillStyle=x.color,c.fillText(S,d,p)}this.list.length=u,c.globalAlpha=1}}function au(s){return s>=1e4?`${(s/1e3).toFixed(s>=1e5?0:1)}k`:s>=10?String(Math.round(s)):s>=1?s.toFixed(0):s.toFixed(1)}const ru={pause:["Escape","KeyP"],confirm:["Enter","Space"],jump:["Space"],slide:["KeyC"],interact:["KeyE"],reroll:["KeyR"],prev:["ArrowLeft","KeyA"],next:["ArrowRight","KeyD"],heroes:["KeyH"],up:["ArrowUp","KeyW"],down:["ArrowDown","KeyS"],back:["Escape"],choose1:["Digit1","Numpad1"],choose2:["Digit2","Numpad2"],choose3:["Digit3","Numpad3"],fullscreen:["KeyF","F11"],toggleFps:["F3"],mute:["KeyM"]},Er={up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"]},ou={pause:[9],confirm:[0],jump:[0],slide:[1],interact:[3],reroll:[3],prev:[14],next:[15],heroes:[3],up:[12],down:[13],back:[1],choose1:[14,2],choose2:[13,0],choose3:[15,1],fullscreen:[],toggleFps:[8],mute:[]},Qo=.18,kM=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","F3","F11"]);class UM{constructor(t){w(this,"move",{x:0,y:0});w(this,"look",{x:0,y:0});w(this,"lastDevice","keyboardMouse");w(this,"onLockChange",null);w(this,"held",new Set);w(this,"queued",new Set);w(this,"pressedNow",new Set);w(this,"mouseDX",0);w(this,"mouseDY",0);w(this,"padPrev",[]);w(this,"wantLock",!1);this.lockTarget=t,window.addEventListener("keydown",e=>{if(!(e.target instanceof HTMLInputElement&&e.target.type==="text")){if(kM.has(e.code)&&e.preventDefault(),this.lastDevice="keyboardMouse",!e.repeat)for(const[n,i]of Object.entries(ru))i.includes(e.code)&&this.queued.add(n);this.held.add(e.code)}}),window.addEventListener("keyup",e=>this.held.delete(e.code)),window.addEventListener("blur",()=>this.held.clear()),document.addEventListener("mousemove",e=>{this.locked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY,this.lastDevice="keyboardMouse")}),document.addEventListener("pointerlockchange",()=>{var e;return(e=this.onLockChange)==null?void 0:e.call(this,this.locked)}),t.addEventListener("click",()=>{this.wantLock&&!this.locked&&this.requestLock()})}get locked(){return document.pointerLockElement===this.lockTarget}lockPointer(){this.wantLock=!0,this.requestLock()}requestLock(){var t;if(!this.locked)try{const e=this.lockTarget.requestPointerLock();(t=e==null?void 0:e.catch)==null||t.call(e,()=>{})}catch{}}unlockPointer(){this.wantLock=!1,this.locked&&document.exitPointerLock()}trigger(t){this.queued.add(t)}pressed(t){return this.pressedNow.has(t)}down(t){return ru[t].some(e=>this.held.has(e))||ou[t].some(e=>this.padPrev[e])}update(t){var h;this.pressedNow=this.queued,this.queued=new Set;const e=u=>u.some(f=>this.held.has(f));let n=(e(Er.right)?1:0)-(e(Er.left)?1:0),i=(e(Er.up)?1:0)-(e(Er.down)?1:0);const a=Pn.mouseSensitivity/1e3;let r=this.mouseDX*a,o=this.mouseDY*a;this.mouseDX=0,this.mouseDY=0;const c=((h=navigator.getGamepads)==null?void 0:h.call(navigator).find(u=>u&&u.connected))??null;if(c){const u=g=>Math.abs(g)<Qo?0:(g-Math.sign(g)*Qo)/(1-Qo),f=u(c.axes[0]??0),d=u(c.axes[1]??0),p=u(c.axes[2]??0),x=u(c.axes[3]??0);(f||d||p||x)&&(this.lastDevice="gamepad"),n+=f,i-=d,r+=p*Pn.stickSensitivity*t,o+=x*Pn.stickSensitivity*t;const m=c.buttons.map(g=>g.pressed);for(const[g,v]of Object.entries(ou))v.some(S=>m[S]&&!this.padPrev[S])&&(this.pressedNow.add(g),this.lastDevice="gamepad");this.padPrev=m}else this.padPrev=[];const l=Math.hypot(n,i);this.move.x=l>1?n/l:n,this.move.y=l>1?i/l:i,this.look.x=r,this.look.y=Pn.invertY?-o:o}}const FM=[["boss",620,60],["tank",400,-250],["tank",430,330],["phantom",520,-400],["charger",270,-165],["charger",300,215],["runner",190,-90],["runner",230,120],["runner",330,-60],["runner",350,150],["bomber",340,-330],["hive",640,-260],["runner",470,-160],["runner",480,230],["tank",660,330]];function OM(s,t){const e=s.local,{x:n,y:i}=e.player;let a=0,r=1/0;for(let l=0;l<24;l++){const h=l/24*Math.PI*2,u=Math.sin(h),f=Math.cos(h);let d=0;for(const p of[-.45,-.2,0,.2,.45]){const x=n-(u+f*p)*650,m=i-(f-u*p)*650;d+=(1-t.raycast(n,e.pz+45,i,x,t.heightAt(x,m)+60,m))*3+Math.abs(t.heightAt(x,m)-e.pz)/150}d+=(1-t.raycast(n,e.pz+45,i,n+u*290,e.pz+70,i+f*290))*30,d<r&&(r=d,a=h)}const o=Math.sin(a),c=Math.cos(a);e.heading=a,s.enemies.length=0;for(const[l,h,u]of FM){const f=n-o*h+c*u,d=i-c*h-o*u;if(t.wall(f,d,24,t.heightAt(f,d),20))continue;const p=s.spawnEnemy(l,f,d);p.heading=Math.atan2(n-f,i-d),p.fireTimer=1e9}return{angle:a}}function zM(s){s.enemies.length=0,s.local.heading=0}const Kr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class da{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const BM=new Pc(-1,1,1,-1,0,1);class HM extends Xe{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}}const GM=new HM;class Ic{constructor(t){this._mesh=new Ee(GM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,BM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class VM extends da{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Gn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ga.clone(t.uniforms),this.material=new Gn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ic(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class lu extends da{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class WM extends da{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class XM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ot);this._width=n.width,this._height=n.height,e=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new VM(Kr),this.copyPass.material.blending=Es,this.timer=new om}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lu!==void 0&&(r instanceof lu?n=!0:r instanceof WM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Tr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class qM extends da{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ga.clone(Tr.uniforms),this.material=new cf({name:Tr.name,uniforms:this.uniforms,vertexShader:Tr.vertexShader,fragmentShader:Tr.fragmentShader}),this._fsQuad=new Ic(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $M extends da{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new gt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const YM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class oa extends da{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Ot(t.x,t.y):new Ot(256,256),this.clearColor=new gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(a,r,{type:In,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Dn(a,r,{type:In,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Dn(a,r,{type:In,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),r=Math.round(r/2)}const o=YM;this.highPassUniforms=Ga.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ot(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ga.clone(Kr.uniforms),this.blendMaterial=new Gn({uniforms:this.copyUniforms,vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader,premultipliedAlpha:!0,blending:an,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new gt,this._oldClearAlpha=1,this._basic=new Jt,this._fsQuad=new Ic(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Ot(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=oa.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=oa.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const i=[],a=[];for(let r=1;r<t;r+=2){const o=e[r],c=r+1<t?e[r+1]:0,l=o+c;i.push((r*o+(r+1)*c)/l),a.push(l)}return new Gn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ot(.5,.5)},direction:{value:new Ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Gn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}oa.BlurDirectionX=new Ot(1,0);oa.BlurDirectionY=new Ot(0,1);function ZM(){const s="#2a2530",t="#3d3744",e=(i,a)=>new on(i,a,5),n=[_(new Qt(118,132,12,10),s,0,6,0),_(new Qt(94,104,12,10),t,0,17,0),_(D(34,28,24),"#d6c9a6",0,214,6),_(D(24,12,20),"#b5a682",0,195,9),Nt(_(D(9,9,3),"#ff2a1a",-8,214,19,0,0,-.3),3),Nt(_(D(9,9,3),"#ff2a1a",8,214,19,0,0,.3),3)];for(const i of[-1,1])n.push(_(D(34,40,44),t,i*74,40,0),_(D(24,130,30),s,i*76,110,0,0,0,-i*.03),_(D(28,26,34),t,i*66,184,0,0,0,i*.5),_(D(46,20,28),s,i*34,200,0,0,0,-i*.12),_(e(13,74),"#17131a",i*96,214,0,0,0,-i*.5),_(e(8,44),"#17131a",i*28,238,-2,0,0,-i*.3),_(e(7,34),"#17131a",i*94,108,0,0,0,-i*1.3),Nt(_(D(3,74,3),"#ff3a1a",i*75,108,16,0,0,-i*.03),1.8));for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.39;n.push(_(e(7,40),"#17131a",Math.cos(a)*112,28,Math.sin(a)*112,Math.sin(a)*.25,0,-Math.cos(a)*.25))}return ge(n)}function KM(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");t.translate(128,128);const e=t.createRadialGradient(0,0,0,0,0,126);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.65)"),e.addColorStop(.9,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-128,-128,256,256),t.globalCompositeOperation="destination-out";for(let n=0;n<6;n++)for(let i=0;i<60;i++){const a=i/60,r=n/6*Math.PI*2+a*3.6;t.fillStyle="rgba(0,0,0,0.35)",t.beginPath(),t.arc(Math.cos(r)*(14+a*108),Math.sin(r)*(14+a*108),4+a*9,0,7),t.fill()}return new po(s)}class JM{constructor(t){w(this,"group",new oi);w(this,"portal");w(this,"back");w(this,"beam");w(this,"ring");const e=(i,a={})=>new Ee(i,new Jt({transparent:!0,depthWrite:!1,side:we,...a})),n=KM();this.portal=e(new Ps(1,40),{map:n}),this.back=e(new Ps(1,40),{map:n}),this.portal.position.set(0,112,3),this.back.position.set(0,112,-3),this.beam=e(new Qt(20,34,2600,10,1,!0).translate(0,1500,0),{fog:!1}),this.ring=e(new Jn(.94,1,56).rotateX(-Math.PI/2)),this.ring.position.y=26,this.group.add(new Ee(ZM(),new Fe({vertexColors:!0,flatShading:!0})),this.portal,this.back,this.beam,this.ring),this.group.visible=!1,t.add(this.group)}draw(t,e){const n=t.run.altar;if(this.group.visible=!!n,!n)return;this.group.position.set(n.x,n.z,n.y);const i=n.phase==="open"||n.phase==="leaving",a=n.phase==="calling",r=i?n.phase==="open"?Math.min(1,n.age/.8):1+n.age*.25:a?.55+Math.sin(e*30)*.05:0;this.portal.visible=this.back.visible=r>0,this.portal.scale.set(56*r,84*r,1),this.back.scale.set(-60*r,88*r,1),this.portal.rotation.z=e*.9,this.back.rotation.z=-e*.5,this.portal.material.color.setRGB(i?.35:1.5,i?1.05:.16,i?1.6:.1),this.back.material.color.setRGB(i?.35:.5,i?.12:.02,i?.85:.04);const o=n.phase==="fight";this.beam.visible=!o,this.beam.material.color.setRGB(i?.15:1,i?.65:.06,i?1:.05),this.beam.material.opacity=.32+Math.sin(e*2.5)*.08+(a?.4:0);const c=150+Math.sin(e*2)*6;this.ring.visible=!o,this.ring.scale.set(c,1,c),this.ring.position.y=3,this.ring.material.color.copy(this.beam.material.color)}}const js=Z.thirdPerson,Ss=Math.PI*2;function QM(s,t,e,n){const i=ve[t.kind],a=i.attacks;if(!a)return null;const r=s.player,o=r.x-t.x,c=r.y-t.y,l=Math.hypot(o,c)||1,h={x:0,y:0,speed:0};if(t.phase==="dash"){(t.phaseTimer-=e)<=0&&(t.phase="move"),t.heading=Math.atan2(t.dirX,t.dirY);const d=a[(t.step+a.length-1)%a.length];return{x:t.dirX,y:t.dirY,speed:d.type==="charge"?d.speed:t.speed}}if(t.phase==="blink")return(t.phaseTimer-=e)<=0&&(s.blinkMark(t.x,t.y),t.x=t.dirX,t.y=t.dirY,t.z=s.world.heightAt(t.x,t.y),t.vz=t.kx=t.ky=0,t.phase="move",s.hooks.sound("blink",t.x,t.y)),h;if(t.volley>0){for(t.volleyTimer-=e;t.volley>0&&t.volleyTimer<=0;){t.volleyTimer+=.075,t.volley-=3,t.spin+=.23;const d=a[(t.step+a.length-1)%a.length];for(let p=0;p<3;p++)ic(s,t,t.spin+p/3*Ss,330,d.type==="spiral"?d.damage:8);s.hooks.sound("enemyShot",t.x,t.y)}return h}t.fireTimer-=e;const u=a[t.step%a.length];if(t.fireTimer>0)return t.fireTimer<js.boss.plantTime?h:null;if(!n||l>js.boss.burstRange)return t.fireTimer=.5,null;t.step++;const f=js.boss.furyCooldown+(1-js.boss.furyCooldown)*(t.hp/t.maxHp);return t.fireTimer=u.cooldown*(i.rank==="mini"?1:f),jM(s,t,u,o/l,c/l),h}function ic(s,t,e,n,i){const a=n*s.bossScale.shotSpeed,r=Math.cos(e),o=Math.sin(e);s.shots.push({x:t.x+r*t.r*.8,y:t.y+o*t.r*.8,z:t.z+js.boss.shotHeight,vx:r*a,vy:o*a,vz:0,r:js.boss.shotRadius,damage:i*s.scale.damage,life:Z.hostileProjectileLifetime*1.5,dead:!1})}function jM(s,t,e,n,i){const a=s.player,r=Math.atan2(i,n),o=s.scale.damage,c=(h,u,f,d,p,x,m,g=0)=>{s.world.beyond(u,f)>0||s.zones.push({kind:h,x:u,y:f,z:s.world.heightAt(u,f),r:d,age:0,delay:p,life:x,hostile:!0,damage:m*o,every:g,tick:0,knockback:0,source:null})},l=(h,u,f)=>{for(const d of s.units)if(d.targetable)for(let p=0;p<h;p++){const x=Math.random()*Ss,m=p===0?0:90+Math.random()*u;f(d.player.x+(p===0?d.runX*.45:Math.cos(x)*m),d.player.y+(p===0?d.runY*.45:Math.sin(x)*m),p)}};switch(e.type){case"ring":{const h=Math.random()*Ss;for(let u=0;u<e.count;u++)ic(s,t,h+u/e.count*Ss,e.speed,e.damage);s.hooks.sound("enemyShot",t.x,t.y);break}case"fan":for(let h=0;h<e.count;h++)ic(s,t,r+(h/(e.count-1)-.5)*e.spread,e.speed,e.damage);s.hooks.sound("enemyShot",t.x,t.y);break;case"spiral":t.volley=e.count,t.volleyTimer=0,t.spin=r;break;case"meteors":l(e.count,420,(h,u,f)=>c("meteor",h,u,e.r,1.1+f*.12,.3,e.damage)),s.hooks.sound("chargeUp",t.x,t.y);break;case"pools":l(e.count,380,(h,u)=>c("fire",h,u,e.r,1,e.life,e.damage,.5)),s.hooks.sound("chargeUp",t.x,t.y);break;case"spikes":for(let h=0;h<e.lines;h++){const u=r+(h-(e.lines-1)/2)*.42;for(let f=0;f<11;f++){const d=t.r+40+f*78;c("spike",t.x+Math.cos(u)*d,t.y+Math.sin(u)*d,50,.55+f*.05,.7,e.damage)}}s.hooks.sound("chargeUp",t.x,t.y);break;case"quake":for(let h=0;h<e.rings;h++){const u=t.r+60+h*125,f=Math.ceil(u*Ss/105);for(let d=0;d<f;d++)c("spike",t.x+Math.cos(d/f*Ss)*u,t.y+Math.sin(d/f*Ss)*u,50,.6+h*.32,.6,e.damage)}s.hooks.sound("chargeUp",t.x,t.y);break;case"charge":t.phase="dash",t.phaseTimer=e.time,t.dirX=n,t.dirY=i,s.hooks.sound("quake",t.x,t.y);break;case"summon":s.brood(t,e.kind,e.count);break;case"blink":{const h=s.blinkSpot(e.distance);if(!h)break;t.phase="blink",t.phaseTimer=.6,t.dirX=h.x,t.dirY=h.y,s.blinkMark(h.x,h.y),s.hooks.sound("blink",a.x,a.y);break}}}const cu=Z.thirdPerson.map,Vn=cu.gridSize*cu.blockSize,Mo=Vn,Na=Z.thirdPerson,Mi=Na.stageClock,xs=Na.bossShrine,Hf=["idle","calling","fight","open","leaving"];class tv{constructor(t){w(this,"stage");w(this,"time",0);w(this,"altar",null);w(this,"won",!1);w(this,"due",[]);w(this,"boss",null);w(this,"contractClock",0);w(this,"wonAge",0);this.sim=t,this.stage=t.world.stage}begin(){const t=this.stage=this.sim.world.stage;this.time=0,this.boss=null,this.altar=null,this.contractClock=0,this.due=t.final?[]:[...Mi.minis.map((e,n)=>({at:e,kind:"mini",name:t.minis[n%t.minis.length],warned:!1})),...Mi.swarms.map(e=>({at:e,kind:"swarm",name:"",warned:!1})),{at:Mi.reapers.at,kind:"reapers",name:"",warned:!1}].sort((e,n)=>e.at-n.at)}place(){const t=this.sim;if(this.stage.final)return;const e=t.world,{x:n,y:i}=t.player;let a=null,r=0;for(let o=0;o<3e3;o++){const c=Math.random()*Vn,l=Math.random()*Vn,h=Math.hypot(c-n,l-i);if(e.beyond(c,l)>-420||a&&h<=r)continue;const u=e.heightAt(c,l);if(t.shrines.openAround(t,c,l,u)&&(a={x:c,y:l,z:u,phase:"idle",age:0},r=h,h>xs.minDistance))break}this.altar=a}get next(){const t=this.stage.final?void 0:ev().find(e=>e.at>this.time);return t?{kind:t.kind,in:t.at-this.time}:null}get reaping(){return!this.stage.final&&this.time>=Mi.reapers.at}usable(t){const e=this.altar;if(!e||e.phase!=="idle"&&e.phase!=="open")return null;const n=t.player;return Math.hypot(n.x-e.x,n.y-e.y)<xs.useRadius&&Math.abs(t.pz-e.z)<90?e:null}use(){var e,n;const t=this.usable(this.sim.me);return!t||!this.sim.me.targetable?!1:(t.phase=t.phase==="idle"?"calling":"leaving",t.age=0,t.phase==="calling"?((n=(e=this.sim.hooks).banner)==null||n.call(e,`${ve[this.stage.boss].name} AWAKENS`,xs.callTime,"#ff4a6a"),this.sim.hooks.sound("bossWarning")):this.sim.hooks.sound("portal",t.x,t.y),!0)}get leaving(){var t;return((t=this.altar)==null?void 0:t.phase)==="leaving"&&this.altar.age>=xs.leaveTime&&!this.sim.units.some(e=>e.busy)}get finished(){return this.won&&this.wonAge>3.5}update(t){var i,a,r,o,c,l;const e=this.sim,n=e.hooks;if(this.time+=t,this.won&&(this.wonAge+=t),this.altar&&(this.altar.age+=t),this.won||((i=this.altar)==null?void 0:i.phase)==="leaving")for(const h of e.units)h.player.invuln=Math.max(h.player.invuln,.3);if(this.stage.final){const h=Mi.finalBossAt;this.time>=h&&this.time-t<h?this.callBoss(e.player.x,e.player.y,900):this.time>=1&&this.time-t<1&&((a=n.banner)==null||a.call(n,`${ve[this.stage.boss].name} RISES`,h-1,"#ff4a6a"),n.sound("bossWarning"));return}((r=this.altar)==null?void 0:r.phase)==="calling"&&this.altar.age>=xs.callTime&&(this.altar.phase="fight",this.altar.age=0,this.callBoss(this.altar.x,this.altar.y,xs.bossDistance));for(const h of this.due)if(!h.warned&&this.time>=h.at-Mi.warning){h.warned=!0;const u=h.kind==="mini"?`${ve[h.name].name} IS COMING`:h.kind==="swarm"?"A SWARM IS COMING":"THE REAPERS ARE COMING";(o=n.banner)==null||o.call(n,u,Mi.warning,h.kind==="reapers"?"#c58aff":"#ff5a3a"),n.sound(h.kind==="mini"?"bossWarning":h.kind==="swarm"?"horde":"reaper")}for(;this.due.length>0&&this.time>=this.due[0].at;){const h=this.due[0];if(h.kind==="mini"&&!this.spawnBig(h.name))break;this.due.shift(),h.kind==="swarm"?(e.startHorde(),(c=n.banner)==null||c.call(n,"SWARM!",1.5,"#ff3b2a")):h.kind==="reapers"&&((l=n.banner)==null||l.call(n,"THE FINAL SWARM: GET OUT",4,"#c58aff"),n.sound("reaper"))}if(e.units.some(h=>h.player.stacks("osserys_contract")>0)&&(this.contractClock+=t,this.contractClock>=Z.items.effects.osseryBossInterval)){const h=this.stage.minis;this.spawnBig(h[Math.floor(Math.random()*h.length)])&&(this.contractClock=0,n.sound("bossWarning"))}}spawnBig(t){const e=this.sim.ringPoint();return e?(this.sim.spawnBoss(t,e.x,e.y).rising=Na.pursuit.riseTime,!0):!1}callBoss(t,e,n){const i=this.sim,a=i.world;let r={x:t,y:e};for(let o=0;o<60;o++){const c=o*2.4%(Math.PI*2),l=n*(1-o/60*.6),h=t+Math.cos(c)*l,u=e+Math.sin(c)*l;if(!(a.beyond(h,u)>-120||a.wall(h,u,60,a.heightAt(h,u),Na.movement.stepHeight))){r={x:h,y:u};break}}this.boss=i.spawnBoss(this.stage.boss,r.x,r.y),this.boss.rising=Na.pursuit.riseTime,i.blasts.push({x:r.x,y:r.y,z:this.boss.z,r:260,age:0,kind:"quake"}),i.hooks.sound("quake",r.x,r.y)}bossDown(t){var i,a,r,o,c,l;const e=this.sim;if(!bn(t.kind))return;const n=ve[t.kind].name;if(e.hooks.sound("bossDeath",t.x,t.y),e.blasts.push({x:t.x,y:t.y,z:t.z,r:t.r*3,age:0,kind:"shroom"}),t!==this.boss){(a=(i=e.hooks).banner)==null||a.call(i,`${n} IS DEAD`,2.5,"#ff9a3a");return}this.boss=null,e.threatLevel++,e.clearField();for(const h of e.units)h.down&&e.standUp(h);if(this.stage.final){this.won=!0,(o=(r=e.hooks).banner)==null||o.call(r,`${n} IS DEAD`,5,"#ffd24a");return}(l=(c=e.hooks).banner)==null||l.call(c,`${n} IS DEAD · THE PORTAL IS OPEN`,4,"#ffd24a"),e.hooks.sound("portal"),this.altar&&(this.altar.phase="open",this.altar.age=0)}locate(t){const e=this.altar;if(!e)return;const n=t.player,i=n.x-e.x,a=n.y-e.y,r=Math.hypot(i,a),o=xs.pillarRadius+n.radius;if(r>=o||t.pz>e.z+130||t.pz<e.z-60)return;const c=r>.001?o/r:0;n.x=e.x+(c?i*c:o),n.y=e.y+a*c}}function ev(){return[...Mi.minis.map(s=>({at:s,kind:"mini"})),...Mi.swarms.map(s=>({at:s,kind:"swarm"})),{at:Mi.reapers.at,kind:"reapers"}].sort((s,t)=>s.at-t.at)}const xn=Z.thirdPerson.map,nv=Vn,iv=Mo,sv=Z.thirdPerson.movement.enemyLeap.height,Ar=Z.thirdPerson.movement.enemyClimb,av=Math.SQRT2,$s=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],rv=40;class Gf{constructor(t,e){w(this,"cell",xn.navCellSize);w(this,"cols",Math.ceil(nv/xn.navCellSize));w(this,"rows",Math.ceil(iv/xn.navCellSize));w(this,"height");w(this,"blocked");w(this,"dist");w(this,"heap");w(this,"heapKey");w(this,"heapSize",0);w(this,"seedSeen",new Uint8Array(49));w(this,"seedQueue",new Int32Array(49));w(this,"timer",0);w(this,"originCell",-1);w(this,"originZ",-1);w(this,"dirty",!1);this.world=t;const n=this.cols*this.rows;this.height=(e==null?void 0:e.height)??new Float32Array(n),this.blocked=(e==null?void 0:e.blocked)??new Uint8Array(n),this.dist=new Float32Array(n).fill(1/0),this.heap=new Int32Array(n*8),this.heapKey=new Float32Array(n*8),e||this.sample()}refresh(){this.sample(),this.dirty=!0}sample(){const t=xn.navMargin,e=xn.navClimb;for(let n=0;n<this.rows;n++)for(let i=0;i<this.cols;i++){const a=(i+.5)*this.cell,r=(n+.5)*this.cell,o=n*this.cols+i,c=this.world.heightAt(a,r);this.height[o]=c,this.blocked[o]=this.world.wall(a,r,t,c,e)?1:0}}cellOf(t,e){const n=Math.min(this.cols-1,Math.max(0,Math.floor(t/this.cell)));return Math.min(this.rows-1,Math.max(0,Math.floor(e/this.cell)))*this.cols+n}update(t,e,n,i,a=!1){if(this.timer-=t,!a&&this.timer>0)return;this.timer=xn.navUpdateInterval;const r=this.cellOf(e,n);!a&&!this.dirty&&r===this.originCell&&Math.abs(i-this.originZ)<5||(this.dirty=!1,this.originCell=r,this.originZ=i,this.rebuild(e,n,i))}rebuild(t,e,n,i=!1){const{cols:a,rows:r,dist:o,blocked:c,height:l}=this,h=xn.navClimb;o.fill(1/0),this.heapSize=0;const u=Math.floor(t/this.cell),f=Math.floor(e/this.cell),d=3,p=2*d+1,x=this.seedSeen.fill(0),m=this.seedQueue;let g=0,v=0;for(m[v++]=d*p+d,x[d*p+d]=1;g<v;){const M=m[g++],y=M%p,N=(M-y)/p;for(const[I,E]of $s){if(I!==0&&E!==0)continue;const P=y+I,k=N+E;if(P<0||k<0||P>=p||k>=p)continue;const L=u+P-d,U=f+k-d,z=k*p+P;x[z]||L<0||U<0||L>=a||U>=r||c[U*a+L]||(x[z]=1,m[v++]=z)}}const S=i||v<=1,b=i?d+2:d;for(let M=-b;M<=b;M++)for(let y=-b;y<=b;y++){const N=u+y,I=f+M;if(N<0||I<0||N>=a||I>=r)continue;const E=I*a+N;if(!S&&!x[(M+d)*p+y+d]||c[E]&&!(y===0&&M===0))continue;const P=l[E];if(P>n+h+1)continue;const k=P<n-h;if(k&&n-P>sv-5)continue;const L=Math.hypot((N+.5)*this.cell-t,(I+.5)*this.cell-e)/this.cell+(k?(i?4:rv)*Math.min(1,(n-P)/160):0);L<o[E]&&(o[E]=L,this.push(E,L))}const R=this.heapKey;let T=0;for(;this.heapSize>0;){const M=R[0],y=this.pop();if(M>o[y])continue;if(T++,M>xn.navRange)break;const N=y%a,I=(y-N)/a,E=l[y],P=N>0&&!c[y-1]&&E-l[y-1]<=h,k=N<a-1&&!c[y+1]&&E-l[y+1]<=h,L=I>0&&!c[y-a]&&E-l[y-a]<=h,U=I<r-1&&!c[y+a]&&E-l[y+a]<=h,z=M+1;P&&z<o[y-1]&&(o[y-1]=z,this.push(y-1,z)),k&&z<o[y+1]&&(o[y+1]=z,this.push(y+1,z)),L&&z<o[y-a]&&(o[y-a]=z,this.push(y-a,z)),U&&z<o[y+a]&&(o[y+a]=z,this.push(y+a,z));const H=M+av;let q;P&&L&&!c[q=y-a-1]&&E-l[q]<=h&&H<o[q]&&(o[q]=H,this.push(q,H)),k&&L&&!c[q=y-a+1]&&E-l[q]<=h&&H<o[q]&&(o[q]=H,this.push(q,H)),P&&U&&!c[q=y+a-1]&&E-l[q]<=h&&H<o[q]&&(o[q]=H,this.push(q,H)),k&&U&&!c[q=y+a+1]&&E-l[q]<=h&&H<o[q]&&(o[q]=H,this.push(q,H));for(const[V,K]of $s){if(V!==0&&K!==0)continue;const et=N+V*2,_t=I+K*2;if(et<0||_t<0||et>=a||_t>=r)continue;const Tt=_t*a+et;M+2<o[Tt]&&c[y+V+K*a]&&!c[Tt]&&l[Tt]-E>h&&l[y+V+K*a]<=l[Tt]+1&&(o[Tt]=M+2,this.push(Tt,M+2));const j=y+V+K*a,ht=E-l[Tt];if(ht>h&&ht<=Ar.maxHeight&&!c[y]&&!c[Tt]&&c[j]&&l[j]<=l[Tt]+h){const St=M+2+ht*Ar.cost;St<o[Tt]&&(o[Tt]=St,this.push(Tt,St))}}}!i&&T<300&&this.rebuild(t,e,n,!0)}direction(t,e,n,i,a,r){r.climb=0;const o=i-t,c=a-e,l=Math.hypot(o,c)||1,h=this.cellOf(t,e),u=Math.abs(this.height[h]-n)<=xn.navClimb,f=u?this.dist[h]:1/0;if(Number.isFinite(f)&&f*this.cell<=l*1.1+this.cell*1.5&&this.clearAhead(t,e,n,o/l,c/l,Math.min(l,this.cell*5))){r.x=o/l,r.y=c/l;return}const d=this.cols,p=h%d,x=h/d|0,m=n;let g=f,v=0,S=0;for(const[M,y]of $s){const N=p+M,I=x+y;if(N<0||I<0||N>=d||I>=this.rows)continue;const E=I*d+N;if(this.height[E]-m>xn.navClimb)continue;if(M!==0&&y!==0){const k=h+M,L=h+y*d;if(this.blocked[k]||this.blocked[L]||this.height[k]-m>xn.navClimb||this.height[L]-m>xn.navClimb)continue}const P=this.dist[E];P<g&&(g=P,v=M,S=y)}if(u)for(const[M,y]of $s){if(M!==0&&y!==0)continue;const N=p+M*2,I=x+y*2;if(N<0||I<0||N>=d||I>=this.rows)continue;const E=I*d+N,P=h+M+y*d;!this.blocked[P]||this.height[P]>n+1||n-this.height[E]<=xn.navClimb||this.dist[E]<g&&(g=this.dist[E],v=M*2,S=y*2)}for(const[M,y]of $s)if(!(M!==0&&y!==0))for(let N=1;N<=2;N++){const I=p+M*N,E=x+y*N;if(I<0||E<0||I>=d||E>=this.rows)break;const P=E*d+I,k=this.height[P]-n;if(k<=xn.navClimb)continue;const L=N===1?h:h+M+y*d;if(this.blocked[P]||!this.blocked[L]||k>Ar.maxHeight)break;const U=this.dist[P]+k*Ar.cost;U<g&&(g=U,v=M*N,S=y*N,r.climb=this.height[P]);break}if(g===1/0||v===0&&S===0){r.x=o/l,r.y=c/l;return}const b=(p+v+.5)*this.cell-t,R=(x+S+.5)*this.cell-e,T=Math.hypot(b,R)||1;r.x=b/T,r.y=R/T}clearAhead(t,e,n,i,a,r){const o=this.cell/2;for(let c=o;c<=r;c+=o){const l=this.cellOf(t+i*c,e+a*c);if(this.blocked[l]||this.height[l]-n>xn.navClimb)return!1}return!0}walkableFrom(t,e){const{cols:n,rows:i,blocked:a,height:r}=this,o=xn.navClimb,c=new Uint8Array(n*i),l=new Int32Array(n*i);let h=0,u=0;const f=this.cellOf(t,e);for(c[f]=1,l[u++]=f;h<u;){const d=l[h++],p=d%n,x=(d-p)/n,m=r[d];for(const[g,v]of $s){if(g!==0&&v!==0)continue;const S=p+g,b=x+v;if(S<0||b<0||S>=n||b>=i)continue;const R=b*n+S;c[R]||a[R]||r[R]-m>o||(c[R]=1,l[u++]=R)}}return c}reachable(t,e){const n=this.cellOf(t,e);return!this.blocked[n]&&Number.isFinite(this.dist[n])}push(t,e){if(this.heapSize>=this.heap.length)return;let n=this.heapSize++;for(;n>0;){const i=n-1>>1;if(this.heapKey[i]<=e)break;this.heap[n]=this.heap[i],this.heapKey[n]=this.heapKey[i],n=i}this.heap[n]=t,this.heapKey[n]=e}pop(){const t=this.heap[0],e=--this.heapSize,n=this.heap[e],i=this.heapKey[e];let a=0;for(;;){let r=2*a+1;if(r>=e||(r+1<e&&this.heapKey[r+1]<this.heapKey[r]&&r++,this.heapKey[r]>=i))break;this.heap[a]=this.heap[r],this.heapKey[a]=this.heapKey[r],a=r}return this.heap[a]=n,this.heapKey[a]=i,t}}const Ei=28,Rr=.5;class ui{constructor(){w(this,"level",1);w(this,"owner");w(this,"damageDone",0);w(this,"kills",0);w(this,"acquiredAt",0);w(this,"buckets",[]);w(this,"hostDps",null);w(this,"power",1);w(this,"timer",.3)}record(t,e){this.damageDone+=t;const n=Math.floor(e/Rr),i=this.buckets[this.buckets.length-1];i&&i.idx===n?i.dmg+=t:this.buckets.push({idx:n,dmg:t});const a=n-Math.ceil(Z.damageStats.dpsWindow/Rr);for(;this.buckets.length&&this.buckets[0].idx<=a;)this.buckets.shift()}currentDps(t){if(this.hostDps!==null)return this.hostDps;const e=Z.damageStats.dpsWindow,n=Math.floor(t/Rr)-Math.ceil(e/Rr);let i=0;for(const a of this.buckets)a.idx>n&&(i+=a.dmg);return i/Math.min(e,Math.max(1,t-this.acquiredAt))}resetCooldown(){this.timer=0}}function vo(s,t,e,n,i,a,r){const o=Math.hypot(n-s,i-t,a-e)||1;return{vx:(n-s)/o*r,vy:(i-t)/o*r,vz:(a-e)/o*r}}function Vf(s,t,e,n,i,a,r,o){return{vx:(n-s)/r,vy:(i-t)/r,vz:(a-e)/r+o*r/2}}const Bt=Z.thirdPerson.extraWeapons,co=1500;function pa(s,t,e,n,i,a,r,o={}){const c=t.player;t.bullets.push({kind:e,x:c.x,y:c.y,z:t.pz+Ei,...n,r:a*c.areaMult,size:c.areaMult,damage:c.rollDamage(i*s.power),crit:c.lastCrit,pierce:0,life:r,knockback:0,hit:[],source:s,dead:!1,...o})}function Dc(s,t){return{vx:s.vx*Math.cos(t)-s.vy*Math.sin(t),vy:s.vx*Math.sin(t)+s.vy*Math.cos(t),vz:s.vz}}class Ti extends ui{update(t,e){if(this.timer-=t,!(this.timer>0)){if(!this.fire(e)){this.timer=.05;return}this.timer=e.player.cooldownFor(this.cooldown),e.fired()}}}class ov extends Ti{constructor(){super(...arguments);w(this,"id","axe")}get s(){return Bt.axe.levels[this.level-1]}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestVisible(Bt.axe.range);if(!i)return!1;const a=e.pz+Ei,r=Math.hypot(i.x-n.x,i.y-n.y)||1,o=Math.max(1.25,200/r),c=Vf(n.x,n.y,a,n.x+(i.x-n.x)*o,n.y+(i.y-n.y)*o,i.z+6,Bt.axe.flight,co),l=this.s.axes+n.extraProjectiles;for(let h=0;h<l;h++)pa(this,e,"axe",Dc(c,(h-(l-1)/2)*.32),this.s.damage,Bt.axe.projectileRadius,3,{pierce:999,gravity:co,knockback:Bt.axe.knockback});return e.hooks.sound("whoosh"),!0}}class lv extends Ti{constructor(){super(...arguments);w(this,"id","knives")}get s(){return Bt.knives.levels[this.level-1]}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=Bt.knives.speed*n.projectileSpeedMult,a=e.nearestEnemy(n.x,n.y,Bt.knives.speed*Bt.knives.lifetime,void 0,e.pz,90);if(!a)return!1;const r=this.s.knives+n.extraProjectiles*2,o=Math.atan2(a.y-n.y,a.x-n.x);for(let c=0;c<r;c++){const l=o+c/r*Math.PI*2;pa(this,e,"knife",{vx:Math.cos(l)*i,vy:Math.sin(l)*i,vz:0},this.s.damage,Bt.knives.projectileRadius,Bt.knives.lifetime,{pierce:this.s.pierce+n.extraPierce,knockback:Bt.knives.knockback})}return e.hooks.sound("blade"),!0}}class cv extends Ti{constructor(){super(...arguments);w(this,"id","fireball")}get s(){return Bt.fireball.levels[this.level-1]}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestVisible(Bt.fireball.range);if(!i)return!1;const a=vo(n.x,n.y,e.pz+Ei,i.x,i.y,i.z+i.r,Bt.fireball.speed*n.projectileSpeedMult),r=this.s.balls+n.extraProjectiles,o=this.s.damage*this.power,c=this.s.radius*n.areaMult;for(let l=0;l<r;l++)pa(this,e,"fireball",Dc(a,(l-(r-1)/2)*Bt.fireball.spreadAngle),0,Bt.fireball.projectileRadius,Bt.fireball.range/Bt.fireball.speed,{burst:h=>e.explode(h.x,h.y,h.z-12,c,o,Bt.fireball.knockback,this,"fire")});return e.hooks.sound("torch"),!0}}class hv extends Ti{constructor(){super(...arguments);w(this,"id","ice")}get s(){return Bt.ice.levels[this.level-1]}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestVisible(Bt.ice.range);if(!i)return!1;const a=Bt.ice.speed*n.projectileSpeedMult,r=vo(n.x,n.y,e.pz+Ei,i.x,i.y,i.z+i.r,a),o=this.s.shards+n.extraProjectiles;for(let c=0;c<o;c++){const l=.85+Math.random()*.3,h=Dc(r,(c-(o-1)/2)*Bt.ice.spreadAngle);pa(this,e,"ice",{vx:h.vx*l,vy:h.vy*l,vz:h.vz*l},this.s.damage,Bt.ice.projectileRadius,Bt.ice.range*1.1/a,{pierce:this.s.pierce+n.extraPierce,knockback:Bt.ice.knockback,chill:Bt.ice.chillTime*n.durationMult})}return e.hooks.sound("ice"),!0}}class uv extends Ti{constructor(){super(...arguments);w(this,"id","meteor")}get s(){return Bt.meteor.levels[this.level-1]}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.enemiesNear(n.x,n.y,Bt.meteor.range,e.pz,300);if(i.length===0)return!1;const a=this.s.radius*n.areaMult,r=this.s.meteors+n.extraProjectiles,o=[];for(let c=0;c<r;c++){let l=i[Math.floor(Math.random()*i.length)],h=-1;for(let u=0;u<8;u++){const f=i[Math.floor(Math.random()*i.length)];let d=0;for(const p of i)(p.x-f.x)**2+(p.y-f.y)**2<a*a&&(d+=p.kind==="boss"?5:1);o.some(p=>(p.x-f.x)**2+(p.y-f.y)**2<a*a)&&(d*=.2),d>h&&(h=d,l=f)}o.push(l),e.zones.push({kind:"meteor",x:l.x,y:l.y,z:e.world.heightAt(l.x,l.y,l.z+40),r:a,age:0,delay:Bt.meteor.fall+c*.12,life:.1,hostile:!1,damage:this.s.damage*this.power,every:0,tick:0,knockback:Bt.meteor.knockback,source:this})}return e.hooks.sound("whoosh"),!0}}class fv extends Ti{constructor(){super(...arguments);w(this,"id","flask")}get s(){return Bt.flask.levels[this.level-1]}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.enemiesNear(n.x,n.y,Bt.flask.range,e.pz,200);if(i.length===0)return!1;const{s:a}=this,r=a.damage*this.power,o=a.radius*n.areaMult,c=a.duration*n.durationMult;for(let l=0;l<a.flasks+n.extraProjectiles;l++){const h=i[Math.floor(Math.random()*i.length)],u=Vf(n.x,n.y,e.pz+Ei,h.x,h.y,h.z,Bt.flask.flight,co);pa(this,e,"flask",u,0,Bt.flask.projectileRadius,2,{gravity:co,burst:f=>{e.zones.push({kind:"poison",x:f.x,y:f.y,z:e.world.heightAt(f.x,f.y,f.z+20),r:o,age:0,delay:0,life:c,hostile:!1,damage:r,every:Bt.flask.tickInterval,tick:0,knockback:0,source:this}),e.hooks.sound("splash",f.x,f.y)}})}return e.hooks.sound("whoosh"),!0}}class dv extends Ti{constructor(){super(...arguments);w(this,"id","tornado")}get s(){return Bt.tornado.levels[this.level-1]}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=e.nearestEnemy(n.x,n.y,Bt.tornado.range,void 0,e.pz,200);if(!i)return!1;const a=Bt.tornado.speed*n.projectileSpeedMult,r=Math.atan2(i.y-n.y,i.x-n.x),o=this.s.tornadoes+n.extraProjectiles;for(let c=0;c<o;c++){const l=r+(c-(o-1)/2)*.7;pa(this,e,"tornado",{vx:Math.cos(l)*a,vy:Math.sin(l)*a,vz:0},this.s.damage,this.s.radius,this.s.duration*n.durationMult,{z:e.floorZ+4,size:this.s.radius*n.areaMult/46,pierce:1e9,knockback:Bt.tornado.knockback,rehit:Bt.tornado.tickInterval})}return e.hooks.sound("whoosh"),!0}}class pv extends Ti{constructor(){super(...arguments);w(this,"id","scythe");w(this,"left",0);w(this,"wait",0);w(this,"dir",1)}get s(){return Bt.scythe.levels[this.level-1]}get cooldown(){return this.s.cooldown}update(e,n){this.left>0&&(this.wait-=e)<=0&&(this.left--,this.wait=Bt.scythe.followUp,this.sweep(n)),super.update(e,n)}fire(e){const n=e.player;return e.nearestEnemy(n.x,n.y,this.s.range*n.areaMult+30,void 0,e.pz,80)?(this.left=this.s.sweeps-1,this.wait=Bt.scythe.followUp,this.sweep(e),!0):!1}sweep(e){const n=e.player,i=this.s.range*n.areaMult,a=Math.min(Math.PI,this.s.arc*Math.PI/360),r=e.nearestEnemy(n.x,n.y,i+60,void 0,e.pz,80),o=r?Math.atan2(r.y-n.y,r.x-n.x):Math.atan2(n.facingY,n.facingX);for(const c of e.enemiesNear(n.x,n.y,i,e.pz,80)){const l=c.x-n.x,h=c.y-n.y,u=Math.hypot(l,h)||1,f=Math.atan2(h,l)-o;Math.abs(Math.atan2(Math.sin(f),Math.cos(f)))>a+Math.asin(Math.min(1,c.r/u))||e.hit(c,n.rollDamage(this.s.damage*this.power),l/u,h/u,Bt.scythe.knockback,this,n.lastCrit)}this.dir=-this.dir,e.slashes.push({unit:e.me.id,angle:o,half:a,r:i,dir:this.dir,age:0}),e.fired(),e.hooks.sound("whoosh")}}class mv extends Ti{constructor(){super(...arguments);w(this,"id","spikes")}get s(){return Bt.spikes.levels[this.level-1]}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=Bt.spikes,a=e.nearestEnemy(n.x,n.y,i.range,void 0,e.pz,120);if(!a)return!1;const r=Math.atan2(a.y-n.y,a.x-n.x),o=this.s.lines+n.extraProjectiles,c=n.areaMult;for(let l=0;l<o;l++){const h=r+(l-(o-1)/2)*i.spreadAngle;for(let u=0;u<this.s.spikes;u++){const f=50+(u+.5)*i.spacing*c,d=n.x+Math.cos(h)*f+(Math.random()-.5)*14,p=n.y+Math.sin(h)*f+(Math.random()-.5)*14;e.zones.push({kind:"spike",x:d,y:p,z:e.world.heightAt(d,p,e.pz+90),r:i.radius*c*(.85+u/this.s.spikes*.4),age:0,delay:.05+u*i.ripple,life:.65,hostile:!1,damage:this.s.damage*this.power,every:0,tick:0,knockback:i.knockback,source:this})}}return!0}}class gv extends ui{constructor(){super(...arguments);w(this,"id","embers");w(this,"lastX",NaN);w(this,"lastY",NaN)}update(e,n){const i=n.player,a=Bt.embers.levels[this.level-1];Math.hypot(i.x-this.lastX,i.y-this.lastY)<Bt.embers.spacing||!n.grounded||(this.lastX=i.x,this.lastY=i.y,n.zones.push({kind:"fire",x:i.x,y:i.y,z:n.floorZ,r:a.radius*i.areaMult,age:0,delay:0,life:a.duration*i.durationMult,hostile:!1,damage:a.damage*this.power,every:Bt.embers.tickInterval*i.cooldownMult,tick:0,knockback:0,source:this}))}}class xv extends Ti{constructor(){super(...arguments);w(this,"id","singularity")}get s(){return Iu[this.level-1]}get cooldown(){return this.s.cooldown}fire(e){const n=e.player,i=Z.weapons.singularity,a=e.nearestVisible(i.range);if(!a)return!1;const{s:r}=this;return e.zones.push({kind:"rift",x:a.x,y:a.y,z:e.world.heightAt(a.x,a.y,a.z+40),r:r.radius*n.areaMult,age:0,delay:.15,life:r.duration*n.durationMult,hostile:!1,damage:r.damage*this.power,every:i.tickInterval,tick:0,knockback:i.collapseKnockback,source:this,pull:r.pull*1.6,collapse:r.collapseDamage*this.power}),e.hooks.sound("singularity",a.x,a.y),!0}}function Mv(s){switch(s){case"axe":return new ov;case"knives":return new lv;case"fireball":return new cv;case"ice":return new hv;case"meteor":return new uv;case"flask":return new fv;case"tornado":return new dv;case"scythe":return new pv;case"spikes":return new mv;case"embers":return new gv;case"singularity":return new xv;default:throw new Error(`No such weapon: ${s}`)}}const Se=Z.thirdPerson,He=Z.items.effects,le=Se.movement,Zn=le.slide,jo=Se.map.jumpPads,Ki=Se.scaling,Ms=Se.coop,Un=Se.pursuit,vs=Vn,_s=Mo,vv=20,_v=45,yv={x:0,y:0},bv=70,hu=150;let Sv=1,tl=1;class wv{constructor(t,e,n=hi[0],i=[{id:0,name:"",hero:n}],a=0,r=!1){w(this,"units");w(this,"local");w(this,"me");w(this,"time",0);w(this,"kills",0);w(this,"enemies",[]);w(this,"gems",[]);w(this,"bullets",[]);w(this,"rings",[]);w(this,"bolts",[]);w(this,"shots",[]);w(this,"blasts",[]);w(this,"beams",[]);w(this,"zones",[]);w(this,"slashes",[]);w(this,"loot",new AM(this));w(this,"shrines",new CM(this));w(this,"run");w(this,"freezeTime",0);w(this,"nuking",!1);w(this,"chaining",!1);w(this,"grid",new Lu(vs,_s,Z.world.gridCellSize));w(this,"maxRadius",Math.max(...xo.filter(t=>!bn(t)).map(t=>ve[t].radius))*Se.enemyScale);w(this,"threatLevel",0);w(this,"boss",null);w(this,"hordeLeft",0);w(this,"hordeCount",0);w(this,"spawnAcc",0);w(this,"reaperAcc",0);w(this,"returns",0);w(this,"near",[]);w(this,"steer",{x:0,y:0,climb:0});this.hooks=t,this.world=e,this.replica=r,this.units=i.map(o=>new TM(o.id,o.name,o.hero)),this.local=this.units.find(o=>o.id===a)??this.units[0],this.me=this.local,this.run=new tv(this);for(const o of this.units){this.me=o;const c=o.player;c.baseSpeed=Se.playerSpeed,c.basePickupRadius=Se.pickupRadius;for(const[l,h]of Object.entries(o.hero.stats))c.stats[l]+=h;c.hp=c.maxHp,this.addWeapon(o.hero.weapon)}this.settle()}enterStage(t){this.world=t;for(const e of[this.enemies,this.shots,this.bullets,this.gems,this.loot.coins])for(const n of e)n.dead=!0;for(const e of[this.enemies,this.shots,this.bullets,this.gems,this.rings,this.bolts,this.blasts,this.beams,this.zones,this.slashes,this.loot.coins,this.loot.medkits,this.loot.crates,this.loot.powerups,this.loot.chests,this.shrines.list])e.length=0;this.grid.rebuild(this.enemies),this.boss=null,this.hordeLeft=0,this.spawnAcc=this.reaperAcc=0,this.freezeTime=0;for(const e of this.units){const n=e.player;e.down=!1,e.revive=0,n.hp=Math.min(n.maxHp,Math.max(0,n.hp)+n.maxHp*Se.bossShrine.heal),n.invuln=2,e.echoes.length=0;for(const i of e.weapons)i instanceof la&&(i.runes.length=0)}this.settle()}settle(){const t=this.world;this.units.forEach((e,n)=>{this.me=e;const i=e.player;if(i.x=vs/2,i.y=_s/2,this.units.length>1){const a=n/this.units.length*Math.PI*2,r=i.x+Math.cos(a)*45,o=i.y+Math.sin(a)*45;t.wall(r,o,i.radius,t.heightAt(i.x,i.y),le.stepHeight)||(i.x=r,i.y=o)}e.pz=t.heightAt(i.x,i.y),e.pvz=e.airVx=e.airVy=e.runX=e.runY=0,e.grounded=!0,e.sliding=e.slideCarry=!1,e.lastX=i.x,e.lastY=i.y,e.inside=null,e.nearChest=null,this.replica||(e.nav=new Gf(t,n>0?this.units[0].nav:void 0),e.nav.update(0,i.x,i.y,e.pz,!0))}),this.me=this.local,this.run.begin(),!this.replica&&(this.run.place(),!t.stage.final&&(this.loot.placeChests(this),this.shrines.place(this)))}get player(){return this.me.player}get hero(){return this.me.hero}get nav(){return this.me.nav}get view(){return this.me.view}get pz(){return this.me.pz}set pz(t){this.me.pz=t}get pvz(){return this.me.pvz}set pvz(t){this.me.pvz=t}get grounded(){return this.me.grounded}set grounded(t){this.me.grounded=t}get heading(){return this.me.heading}set heading(t){this.me.heading=t}get sliding(){return this.me.sliding}set sliding(t){this.me.sliding=t}get weapons(){return this.me.weapons}get alive(){return this.units.filter(t=>!t.down)}get over(){return this.units.every(t=>t.down)}focusOf(t){if(!t.down)return t;let e=t,n=1/0;for(const i of this.units){if(i.down)continue;const a=(i.player.x-t.player.x)**2+(i.player.y-t.player.y)**2;a<n&&(n=a,e=i)}return e}as(t,e){const n=this.me;this.me=t;try{return e()}finally{this.me=n}}removeUnit(t){const e=this.units.findIndex(n=>n.id===t);e<0||this.units[e]===this.local||(this.units[e].down=!0,this.units.splice(e,1))}get crowd(){return 1+Ms.spawnPerPlayer*(this.units.length-1)}addWeapon(t){const e=$f(t);return e.acquiredAt=this.time,e.owner=this.me,this.weapons.push(e),e}weapon(t){return this.weapons.find(e=>e.id===t)}get floorZ(){const t=this.player;return this.grounded?this.pz:this.world.support(t.x,t.y,t.radius,this.pz,le.stepHeight)}step(t,e,n,i=!1,a=!1){this.time+=t,this.freezeTime>0&&(this.freezeTime=Math.max(0,this.freezeTime-t));for(const r of this.units){this.me=r,r===this.local&&this.moveLocal(t,e,n,i,a);const o=1-Math.exp(-t/.8);r.runX+=((r.player.x-r.lastX)/t-r.runX)*o,r.runY+=((r.player.y-r.lastY)/t-r.runY)*o,r.lastX=r.player.x,r.lastY=r.player.y,r.down||(r.player.tickTimers(t,r.moving),r.nav.update(t,r.player.x,r.player.y,this.floorZ))}this.me=this.local,this.spawn(t),this.me=this.local,this.grid.rebuild(this.enemies),this.updateEnemies(t);for(const r of this.units)if(r.targetable){this.me=r;for(const o of r.weapons)o.update(t,this)}this.me=this.local,this.updateBullets(t),this.updateRings(t),this.updateShots(t),this.updateZones(t),this.ageEffects(t);for(const r of this.units)r.down||(this.me=r,this.updateItems(t));this.me=this.local,Ui(this.enemies),this.findBoss(),this.updateGems(t),this.loot.update(t,this),this.shrines.update(t,this),this.updateDowned(t),this.me=this.local}findBoss(){this.boss=null;for(const t of this.enemies)!t.dead&&bn(t.kind)&&(!this.boss||ve[this.boss.kind].rank==="mini")&&(this.boss=t)}interact(){this.run.use()||this.loot.tryOpenChest(this)}ageEffects(t){for(const e of this.blasts)e.age+=t;this.blasts=this.blasts.filter(e=>e.age<Wf);for(const e of this.beams)e.age+=t;this.beams=this.beams.filter(e=>e.age<Xf);for(const e of this.bolts)e.age+=t;this.bolts=this.bolts.filter(e=>e.age<Ev);for(const e of this.zones)e.age+=t;this.zones=this.zones.filter(e=>e.age<e.delay+e.life);for(const e of this.slashes)e.age+=t;this.slashes=this.slashes.filter(e=>e.age<qf);for(const e of this.units)e.attack=Math.max(0,e.attack-t/Tv)}fired(){this.me.attack=1}explode(t,e,n,i,a,r,o,c,l=110){const h=o.owner.player;for(const u of this.enemiesNear(t,e,i,n,l)){const f=Math.hypot(u.x-t,u.y-e)||1;this.hit(u,h.rollDamage(a),(u.x-t)/f,(u.y-e)/f,r,o,h.lastCrit)}this.blasts.push({x:t,y:e,z:n,r:i,age:0,kind:c}),this.hooks.sound("explosion",t,e)}updateZones(t){for(const e of this.zones){if(e.age+t-e.delay<0)continue;const i=e.age<=e.delay;if(e.hostile){(i||e.every>0)&&this.zoneHurts(e,i,t);continue}const a=e.source;if(!a)continue;const r=a.owner.player;if(e.kind==="meteor"){i&&this.explode(e.x,e.y,e.z,e.r,e.damage,e.knockback,a,"fire",140);continue}if(e.pull){for(const o of this.enemiesNear(e.x,e.y,e.r*1.35,e.z,130)){const c=e.x-o.x,l=e.y-o.y,h=Math.hypot(c,l);if(h<12)continue;const u=e.pull*Z.feel.knockbackDecay*t*(1-o.knockbackResist*.8);o.kx+=c/h*u,o.ky+=l/h*u}e.collapse&&e.age+t>=e.delay+e.life&&this.explode(e.x,e.y,e.z,e.r,e.collapse,e.knockback,a,"pull",130)}if(e.tick-=t,!!(i||e.every>0&&e.tick<=0)){e.tick=e.every;for(const o of this.enemiesNear(e.x,e.y,e.r,e.z,e.kind==="spike"?90:60)){const c=Math.hypot(o.x-e.x,o.y-e.y)||1;this.hit(o,r.rollDamage(e.damage),(o.x-e.x)/c,(o.y-e.y)/c,e.pull?0:e.knockback,a,r.lastCrit)}i&&e.kind==="spike"&&this.hooks.sound("quake",e.x,e.y)}}}zoneHurts(t,e,n){if(!(!e&&(t.tick-=n,t.tick>0))){t.tick=t.every;for(const i of this.units){const a=i.player,r=i.pz-t.z;(a.x-t.x)**2+(a.y-t.y)**2>(t.r+a.radius*.5)**2||r>55||r<-60||(this.me=i,this.hurtMe(t.damage))}this.me=this.local,e&&(t.kind==="meteor"&&this.blasts.push({x:t.x,y:t.y,z:t.z,r:t.r,age:0,kind:"fire"}),this.hooks.sound(t.kind==="meteor"?"explosion":"quake",t.x,t.y))}}updateDowned(t){var e,n;for(const i of this.units){this.me=i;const a=i.player;if(!i.down){if(a.hp>0||this.tryRevive())continue;i.down=!0,i.revive=0,i.sliding=!1,this.units.length>1&&((n=(e=this.hooks).banner)==null||n.call(e,`${i.name.toUpperCase()} IS DOWN`,2.5,"#ff5a3a"));continue}const r=this.units.filter(o=>o.targetable&&(o.player.x-a.x)**2+(o.player.y-a.y)**2<Ms.reviveRadius**2&&Math.abs(o.pz-i.pz)<80).length;i.revive=fs(i.revive+(r>0?r*t/Ms.reviveTime:-t/(Ms.reviveTime*2)),0,1),i.revive>=1&&this.standUp(i)}}standUp(t){var e,n;t.down=!1,t.revive=0,t.player.hp=t.player.maxHp*Ms.reviveHp,t.player.invuln=2,(n=(e=this.hooks).banner)==null||n.call(e,`${t.name.toUpperCase()} IS BACK`,1.5,"#9ad25a"),this.hooks.sound("revive",t.player.x,t.player.y)}moveLocal(t,e,n,i,a){const r=this.me,o=r.targetable;r.moving=o&&(e.x!==0||e.y!==0),this.movePlayer(t,o?e:yv,n,i&&o,a&&o)}moveCircle(t,e,n,i,a,r=le.stepHeight){const o=this.world;if(n!==0){const c=fs(t.x+n,e,vs-e);if(!o.wall(c,t.y,e,a,r))t.x=c;else{const l=fs(t.x+n*.4,e,vs-e);o.wall(l,t.y,e,a,r)||(t.x=l)}}if(i!==0){const c=fs(t.y+i,e,_s-e);if(!o.wall(t.x,c,e,a,r))t.y=c;else{const l=fs(t.y+i*.4,e,_s-e);o.wall(t.x,l,e,a,r)||(t.y=l)}}}slopeAlong(t,e){const n=this.player,i=16,a=this.world.support(n.x+t*i,n.y+e*i,1,this.pz,le.stepHeight),r=this.world.support(n.x-t*i,n.y-e*i,1,this.pz,le.stepHeight);return Math.abs(a-this.pz)>le.stepHeight||Math.abs(r-this.pz)>le.stepHeight?0:(a-r)/(2*i)}checkPads(){const t=this.player;for(const e of this.world.pads){if((e.x-t.x)**2+(e.y-t.y)**2>jo.radius**2||Math.abs(this.pz-e.z)>30)continue;const n=le.gravity;this.pvz=Math.sqrt(2*n*(e.rise+jo.overshoot));const i=this.pvz/n-Math.sqrt(2*(jo.overshoot-15)/n),a=(t.x-e.x)*e.dx+(t.y-e.y)*e.dy,r=(e.distance-a-t.radius)/i;this.me.airVx=e.dx*r,this.me.airVy=e.dy*r,this.me.launchTime=i+.1,this.grounded=!1,this.sliding=!1,this.me.slideCarry=!1,this.me.coyote=0,this.hooks.sound("shrine");return}}endSlide(){this.sliding=!1,this.me.slideCooldown=Zn.cooldown}updateSlide(t,e,n,i){const a=this.player.speed;let r=Math.hypot(this.me.airVx,this.me.airVy);if(this.sliding){if(r<a*Zn.minSpeed){this.endSlide();return}}else{if(this.me.slideBuffer<=0||this.me.slideCooldown>0||!e)return;this.me.slideBuffer=0,this.sliding=!0,r=Math.max(r,a*Zn.startSpeed),this.me.airVx=n*r,this.me.airVy=i*r}let o=this.me.airVx/r,c=this.me.airVy/r,l=-700;if(e){const u=o*n+c*i;if(u<-.5)l-=Zn.brake;else{const f=Math.atan2(o*i-c*n,u),d=fs(f,-2*t,Zn.steer*t);[o,c]=[o*Math.cos(d)-c*Math.sin(d),o*Math.sin(d)+c*Math.cos(d)]}}const h=this.slopeAlong(o,c);if(l-=h*(h<0?Zn.downhillAccel:Zn.uphillDrag),r=Math.min(a*Zn.maxSpeed,r+l*t),r<a*Zn.minSpeed){this.endSlide();return}this.me.airVx=o*r,this.me.airVy=c*r}movePlayer(t,e,n,i,a){const r=this.player,o=this.world,c=Math.sin(n),l=Math.cos(n),h=-l,u=c,f=c*e.y+h*e.x,d=l*e.y+u*e.x,p=f!==0||d!==0,x=Math.hypot(f,d)||1,m=f/x,g=d/x,v=r.speed*Math.min(1,x);if(this.me.slideCooldown=Math.max(0,this.me.slideCooldown-t),a&&(this.me.slideBuffer=Zn.buffer),this.grounded&&(this.updateSlide(t,p,m,g),this.me.slideBuffer-=t),this.me.jumpBuffer=i?le.jumpBuffer:this.me.jumpBuffer-t,this.me.jumpBuffer>0&&(this.grounded||this.me.coyote>0)){if(this.pvz=le.jumpSpeed*Math.sqrt(1+this.shrines.extra.jumpHeight),this.grounded=!1,this.me.coyote=0,this.me.jumpBuffer=0,this.sliding||this.me.slideCarry){const M=Math.hypot(this.me.airVx,this.me.airVy)||1,y=Math.max(M,Math.min(M+r.speed*Zn.jumpBoost,r.speed*Zn.jumpBoostCap));this.me.airVx*=y/M,this.me.airVy*=y/M,this.sliding=!1}else{const M=p?m:r.facingX,y=p?g:r.facingY,N=r.speed*le.jumpForward;this.me.airVx=M*N,this.me.airVy=y*N}this.me.slideCarry=!1,this.hooks.sound("dodge")}this.grounded&&this.checkPads();let S=0,b=0;if(this.grounded&&this.sliding)S=this.me.airVx,b=this.me.airVy;else if(this.grounded)p&&(S=m*v,b=g*v),this.me.airVx=S,this.me.airVy=b;else{if(this.me.launchTime-=t,p&&this.me.launchTime<=0){const M=Math.max(Math.hypot(this.me.airVx,this.me.airVy),v),y=Math.min(1,le.airControl*t);this.me.airVx+=(m*M-this.me.airVx)*y,this.me.airVy+=(g*M-this.me.airVy)*y}S=this.me.airVx,b=this.me.airVy}if(S!==0||b!==0){const M=r.x,y=r.y;this.moveCircle(r,r.radius,S*t,b*t,this.pz),(!this.grounded||this.sliding)&&(Math.abs(r.x-M)<Math.abs(S*t)*.5&&(this.me.airVx=0),Math.abs(r.y-y)<Math.abs(b*t)*.5&&(this.me.airVy=0));let I=Math.atan2(S,b)-this.heading;I=Math.atan2(Math.sin(I),Math.cos(I)),this.heading+=I*Math.min(1,t*14);const E=Math.hypot(S,b);r.facingX=S/E,r.facingY=b/E}const R=o.support(r.x,r.y,r.radius,this.pz,le.stepHeight);this.grounded&&(R>=this.pz-le.stepHeight?this.pz=R:(this.grounded=!1,this.me.coyote=le.coyoteTime,this.pvz=0,this.me.slideCarry=this.sliding,this.sliding=!1)),this.grounded||(this.me.coyote-=t,this.pvz-=le.gravity*(this.pvz<0?le.fallGravityMult:1)*t,this.pz+=this.pvz*t,this.pvz<=0&&this.pz<=R&&(this.pz=R,this.pvz=0,this.grounded=!0,this.me.slideCarry=!1));const T=o.heightAt(r.x,r.y,this.pz);T>this.pz+le.stepHeight&&(this.pz=T,this.pvz=0,this.grounded=!0)}get minutes(){return Math.max(this.time/60,this.run.stage.startMinute+this.run.time/60)}get scale(){const t=Z.spawning,e=this.minutes,n=Z.boss.escalation,i=this.threatLevel;return{hp:(Ki.earlyHp+(1-Ki.earlyHp)*Math.min(1,e/Ki.earlyHpMinutes))*(1+t.hpGrowthPerMinute*e+t.hpGrowthQuadratic*e*e)*(1+n.hp*i)*(1+Ms.hpPerPlayer*(this.units.length-1)),speed:Math.min(Ki.maxSpeed,1+t.speedGrowthPerMinute*e),damage:(1+t.damageGrowthPerMinute*e)*(1+n.damage*i)}}spawnRate(t){const e=Z.spawning,n=this.minutes,i=Math.min(e.maxRate,e.baseRate+e.rateGrowthPerMinute*n)*(1+Z.boss.escalation.spawnRate*this.threatLevel)*Math.max(0,1+Math.max(...this.units.map(a=>a.player.stats.spawnRate)))*this.crowd*Math.min(1,Se.stageClock.ease+(1-Se.stageClock.ease)*this.run.time/Se.stageClock.easeTime+(this.run.stage.index===0?1:0));return t?i*e.horde.rateMult+(e.horde.extraRate+Ki.hordeRatePerMinute*this.minutesPastFirstHorde)*this.crowd:i}spawnWeights(){const t=this.minutes;return Se.spawnTable.filter(e=>t>=e.fromMinute).map(e=>({kind:this.localKind(e.kind),weight:e.weight+e.weightPerMinute*(t-e.fromMinute)}))}localKind(t){return this.run.stage.swap[t]??t}get minutesPastFirstHorde(){return Math.max(0,this.minutes-Z.spawning.horde.interval/60)}get hordeDuration(){return Z.spawning.horde.duration+Ki.hordeDurationPerMinute*this.minutesPastFirstHorde}get bossScale(){const t=Math.max(0,this.minutes-Z.boss.interval/60);return{hp:(1+Ki.bossHpPerMinute*t)*(1+Ms.bossHpPerPlayer*(this.units.length-1)),shotSpeed:1+Ki.bossShotSpeedPerMinute*t}}spawn(t){var c,l;const e=Z.spawning;if(this.hordeLeft>0&&(this.hordeLeft-=t)<=0&&((l=(c=this.hooks).banner)==null||l.call(c,"SWARM SURVIVED",2,"#9ad25a")),this.run.update(t),this.run.stage.final)return;this.run.reaping&&this.spawnReapers(t);const n=e.horde,i=this.hordeLeft>0,a=this.spawnRate(i)*(this.run.reaping?.4:1),r=e.maxEnemies+(i?n.extraCap:0);this.spawnAcc+=a*t;const o=i&&this.hordeCount===1?n.firstHordeKinds.map(h=>({kind:this.localKind(h),weight:1})):this.spawnWeights();for(;this.spawnAcc>=1;){if(this.spawnAcc-=1,this.enemies.length>=r){this.spawnAcc=0;break}const h=Wa(o);if(!h)break;const u=ve[h.kind].maxAlive;if(u&&this.enemies.filter(x=>x.kind===h.kind&&!x.dead).length>=u)continue;const f=this.ringPoint();if(!f)continue;const d=ve[h.kind].group;if(!d){this.spawnEnemy(h.kind,f.x,f.y).rising=Un.riseTime;continue}const p=d.min+Math.floor(Math.random()*(d.max-d.min+1));for(let x=0;x<p;x++){const m=Math.random()*Math.PI*2,g=Math.random()*d.spread*Se.enemyScale,v=f.x+Math.cos(m)*g,S=f.y+Math.sin(m)*g,b=this.world.heightAt(v,S);!this.world.wall(v,S,12,b,le.stepHeight)&&this.nav.reachable(v,S)&&(this.spawnEnemy(h.kind,v,S,b).rising=Un.riseTime)}}}startHorde(){this.hordeLeft=this.hordeDuration,this.hordeCount++}spawnReapers(t){const e=Se.stageClock.reapers,n=(this.run.time-e.at)/60;for(this.reaperAcc+=Math.min(e.maxRate,e.rate+e.ratePerMinute*n)*this.crowd*t;this.reaperAcc>=1;){if(this.reaperAcc-=1,this.enemies.filter(r=>r.kind==="reaper"&&!r.dead).length>=e.maxAlive)return;const i=this.ringPoint();if(!i)return;const a=this.spawnEnemy("reaper",i.x,i.y);a.rising=Un.riseTime,a.speed*=1+e.speedPerMinute*n}}spawnBoss(t,e,n){const i=this.spawnEnemy(t,e,n),a=this.bossScale.hp;return i.hp*=a,i.maxHp*=a,i.fireTimer=2,i}clearField(){for(const t of this.enemies)t.dead||(t.dead=!0,this.spawnGem(t.x,t.y,t.z+t.r,t.xp));this.shots.length=0;for(const t of this.zones)t.hostile&&(t.age=t.delay+t.life);this.loot.magnetAll(this)}wallRadius(t){return Math.min(t.r,bn(t.kind)?Se.boss.wallRadius:Se.map.navMargin)}inView(t,e,n){const i=t.view,a=Math.sin(i.yaw),r=Math.cos(i.yaw),o=i.distance*Math.cos(i.pitch),c=e-(t.player.x-a*o),l=n-(t.player.y-r*o),h=Math.hypot(c,l)||1;return h<Se.spawnDistance.far&&(c*a+l*r)/h>Math.cos(Math.min(Math.PI,i.halfFov+.2))}ringPoint(){const t=this.alive;t.length>0&&(this.me=t[Math.floor(Math.random()*t.length)]);const e=this.player,{min:n,max:i,far:a}=Se.spawnDistance,r=(c,l)=>{if(c<30||l<30||c>vs-30||l>_s-30)return!1;const h=this.world.heightAt(c,l);return!this.world.wall(c,l,26,h,le.stepHeight)&&this.nav.reachable(c,l)};if(Math.hypot(this.me.runX,this.me.runY)>Se.playerSpeed*.4&&Math.random()<Un.share){const c=Math.atan2(this.me.runY,this.me.runX);for(let l=0;l<10;l++){const h=c+(Math.random()*2-1)*Un.angle,u=Un.min+Math.random()*(Un.max-Un.min),f=e.x+Math.cos(h)*u,d=e.y+Math.sin(h)*u;if(!t.some(p=>(p.player.x-f)**2+(p.player.y-d)**2<n*n)&&r(f,d))return{x:f,y:d}}}for(let c=0;c<16;c++){const l=Math.random()*Math.PI*2,h=n+Math.random()*(i-n),u=e.x+Math.cos(l)*h,f=e.y+Math.sin(l)*h;if(!t.some(d=>this.inView(d,u,f))&&r(u,f))return{x:u,y:f}}for(let c=0;c<16;c++){const l=Math.random()*Math.PI*2,h=e.x+Math.cos(l)*a,u=e.y+Math.sin(l)*a;if(r(h,u))return{x:h,y:u}}return null}spawnEnemy(t,e,n,i=this.world.heightAt(e,n)){const a=this.makeEnemy(t,e,n,i);return this.enemies.push(a),a}makeEnemy(t,e,n,i){const a=ve[t],r=this.scale,o=a.hp*r.hp;return{id:Sv++,kind:t,x:e,y:n,z:i,vz:0,kx:0,ky:0,r:a.radius*Se.enemyScale,hp:o,maxHp:o,speed:a.speed*r.speed,damage:a.damage*r.damage,xp:a.xp,knockbackResist:a.knockbackResist,flash:0,heading:0,phase:"move",phaseTimer:0,dirX:0,dirY:0,fireTimer:a.blink||a.summon?1.5+Math.random()*2:0,slowTime:0,chill:0,poisonTime:0,poisonTick:0,poisonDps:0,poisonBy:null,step:0,volley:0,volleyTimer:0,spin:0,leapX:0,leapY:0,leaping:!1,leapTimer:Math.random()*le.enemyLeap.cooldown,climbing:!1,climbX:0,climbY:0,climbTop:0,climbTime:0,target:-1,rising:0,lost:0,dead:!1}}targetFor(t){if(this.units.length===1)return this.units[0];let e=this.units[0],n=1/0;for(const i of this.units){if(i.down)continue;let a=(i.player.x-t.x)**2+(i.player.y-t.y)**2;i.id===t.target&&(a*=.7),(i.busy||i.player.invisTime>0)&&(a+=1e9),a<n&&(n=a,e=i)}return t.target=e.id,e}bringBack(t,e,n){if(e<Un.lostRange||this.units.some(a=>!a.down&&this.inView(a,t.x,t.y)))return t.lost=0,!1;if(t.lost+=n,t.lost<Un.lostTime||this.returns<1)return!1;const i=this.ringPoint();return i?(this.returns--,t.x=i.x,t.y=i.y,t.z=this.world.heightAt(t.x,t.y),t.vz=t.kx=t.ky=0,t.leaping=!1,t.climbing=!1,t.phase="move",t.lost=0,t.rising=Un.riseTime,!0):!1}hurtMe(t){if(!this.me.targetable)return 0;const e=this.player.hurt(t);return e>0&&this.hooks.playerHurt(e),e}updateEnemies(t){this.returns=Math.min(Un.returnsPerSecond,this.returns+Un.returnsPerSecond*t);const e=this.world,n=Math.exp(-10*t),i=Z.feel.separation,a=this.near,r=le.enemyStepHeight,o=this.freezeTime>0,c=this.units.filter(u=>!u.down&&u.player.stacks("bullet_time_chip")>0),l=He.slowAura.radius**2,h=Math.min(.8,He.frost.slow*Math.max(...this.units.map(u=>u.player.stacks("frost_core"))));for(const u of this.enemies){if(u.dead||u.poisonTime>0&&(u.poisonTime-=t,u.poisonTick-=t,u.poisonTick<=0&&(u.poisonTick+=.5,this.me=u.poisonBy??this.local,this.hit(u,u.poisonDps*.5,0,0,0,null,!1,!1),u.dead)))continue;if(u.slowTime>0&&(u.slowTime-=t),u.chill>0&&(u.chill-=t),o){this.moveCircle(u,this.wallRadius(u),u.kx*t,u.ky*t,u.z,r),u.kx*=n,u.ky*=n,u.flash>0&&(u.flash-=t);continue}const f=this.targetFor(u);this.me=f;const d=f.player,p=d.invisTime>0||!f.targetable,x=d.x-u.x,m=d.y-u.y,g=Math.hypot(x,m)||1;if(u.rising>0&&(u.rising-=t),this.bringBack(u,g,t))continue;const v=this.steer;this.nav.direction(u.x,u.y,u.z,d.x,d.y,v),u.heading=Math.atan2(v.x,v.y);const S=ve[u.kind];let b=v.x,R=v.y,T=u.speed;if(S.attacks){const U=QM(this,u,t,!p);if(u.dead)continue;U&&(b=U.x,R=U.y,T=U.speed)}else if(S.charge){const U=S.charge,z=u.speed/S.speed;u.phase==="move"?g<U.triggerRange&&Math.abs(u.z-this.pz)<60&&this.world.lineOfSight(u.x,u.y,u.z+u.r,d.x,d.y,this.pz+20)&&(u.phase="windup",u.phaseTimer=U.windup,u.dirX=x/g,u.dirY=m/g,this.hooks.sound("chargeUp",u.x,u.y)):u.phase==="windup"?(b=0,R=0,u.heading=Math.atan2(u.dirX,u.dirY),(u.phaseTimer-=t)<=0&&(u.phase="dash",u.phaseTimer=U.dashTime)):u.phase==="dash"?(b=u.dirX,R=u.dirY,T=U.dashSpeed*z,u.heading=Math.atan2(u.dirX,u.dirY),(u.phaseTimer-=t)<=0&&(u.phase="recover",u.phaseTimer=U.recover)):(T*=.3,(u.phaseTimer-=t)<=0&&(u.phase="move"))}else if(S.explode){const U=S.explode;if(u.phase==="move"&&g<U.triggerRange*Se.enemyScale+d.radius&&Math.abs(u.z-this.pz)<80&&(u.phase="fuse",u.phaseTimer=U.fuse,this.hooks.sound("fuse",u.x,u.y)),u.phase==="fuse"&&(T*=.35,(u.phaseTimer-=t)<=0)){this.detonate(u);continue}}else if(S.blink){if(u.phase==="blink"){T=0;const U=u.phaseTimer;if(u.phaseTimer-=t,U>.45&&u.phaseTimer<=.45&&this.blinkMark(u.dirX,u.dirY),u.phaseTimer<=0){this.blinkMark(u.x,u.y),u.x=u.dirX,u.y=u.dirY,u.z=e.heightAt(u.x,u.y),u.vz=0,u.kx=0,u.ky=0,u.phase="move",u.fireTimer=S.blink.cooldown,this.hooks.sound("blink",u.x,u.y);continue}}else if((u.fireTimer-=t)<=0&&!p&&g>S.blink.minRange&&g<S.blink.maxRange){const U=this.blinkSpot(S.blink.landDistance);U?(u.phase="blink",u.phaseTimer=S.blink.telegraph,u.dirX=U.x,u.dirY=U.y,this.blinkMark(U.x,U.y),this.hooks.sound("blink",u.x,u.y)):u.fireTimer=.5}}else if(S.summon){const U=S.summon;g<U.preferredRange*.8?(b=-x/g,R=-m/g):g<U.preferredRange*1.1&&(T=0),u.heading=Math.atan2(x,m),(u.fireTimer-=t)<=0&&(u.fireTimer=U.cooldown,g<U.preferredRange*2&&this.brood(u,U.kind,U.count))}const M=le.enemyLeap;u.leapTimer-=t;const y=this.pz-u.z;if(!u.leaping&&!u.climbing&&u.vz===0&&this.grounded&&!p&&u.phase==="move"&&u.leapTimer<=0&&y>r&&y<=M.height&&g<M.range+u.r&&(e.wall(u.x+x/g*Math.min(g,u.r+40),u.y+m/g*Math.min(g,u.r+40),4,u.z,r)||g<u.r+40)){u.leaping=!0,u.leapTimer=M.cooldown,u.vz=Math.sqrt(2*le.gravity*(y+30));const U=u.vz/le.gravity;u.leapX=x/U,u.leapY=m/U}if(!u.climbing&&!u.leaping&&v.climb>0&&u.vz===0&&u.phase==="move"&&T>0&&!p){const U=this.wallRadius(u)+6,z=Math.abs(v.x)>Math.abs(v.y)?Math.sign(v.x):0,H=z===0?Math.sign(v.y):0;e.wall(u.x+z*6,u.y+H*6,U,u.z,r)&&(u.climbing=!0,u.climbX=z,u.climbY=H,u.climbTop=v.climb,u.climbTime=le.enemyClimb.maxTime)}if(u.climbing){u.climbTime-=t,b=u.climbX,R=u.climbY,T=Math.max(T,60),u.heading=Math.atan2(b,R);const U=e.wall(u.x+b*12,u.y+R*12,this.wallRadius(u)+6,u.z,r);(u.climbTime<=0||!U&&u.z<u.climbTop-r)&&(u.climbing=!1)}u.leaping&&(b=u.leapX,R=u.leapY,T=1,u.heading=Math.atan2(x,m)),p&&u.phase!=="dash"&&(b=0,R=0),u.slowTime>0&&(T*=1-h),u.chill>0&&(T*=1-Se.extraWeapons.ice.slow*(S.attacks?.4:1));for(const U of c)(U.player.x-u.x)**2+(U.player.y-u.y)**2<l&&(T*=Math.pow(1-He.slowAura.slow,U.player.stacks("bullet_time_chip")));const N=u.climbing?.35:1;let I=(b*T+u.kx*N)*t,E=(R*T+u.ky*N)*t;if(u.kx*=n,u.ky*=n,u.flash>0&&(u.flash-=t),this.grid.query(u.x,u.y,u.r+this.maxRadius,a),S.attacks)for(const U of a){if(U===u||U.dead||Math.abs(U.z-u.z)>60)continue;const z=U.x-u.x,H=U.y-u.y,q=u.r+U.r,V=z*z+H*H;if(V<q*q&&V>1e-6){const K=Math.sqrt(V),et=(q-K)*.5;this.moveCircle(U,this.wallRadius(U),z/K*et,H/K*et,U.z,r)}}for(const U of a){if(U===u||U.dead||Math.abs(U.z-u.z)>40)continue;const z=u.x-U.x,H=u.y-U.y,q=u.r+U.r,V=z*z+H*H;if(V<q*q&&V>1e-6){const K=Math.sqrt(V),et=(q-K)/K*i*(U.r/q);I+=z*et,E+=H*et}}this.moveCircle(u,this.wallRadius(u),I,E,u.z,r);const P=e.support(u.x,u.y,u.r,u.z,r);u.climbing?(P>=u.climbTop-r&&u.z>=u.climbTop-r?(u.z=P,u.climbing=!1):u.z=Math.min(u.climbTop+2,u.z+le.enemyClimb.speed*t),u.vz=0):u.vz===0&&P>=u.z-r?u.z=P:(u.vz=(u.leaping?u.vz:Math.min(u.vz,-1))-le.gravity*t,u.z+=u.vz*t,u.vz<=0&&u.z<=P&&(u.z=P,u.vz=0,u.leaping=!1));const k=e.heightAt(u.x,u.y,u.z);k>u.z+r&&(u.z=k,u.vz=0,u.leaping=!1,u.climbing=!1);const L=u.r+d.radius;if(g<L&&d.hp>0&&Math.abs(u.z-this.pz)<le.contactHeight&&this.hurtMe(u.damage)>0){const U=d.stacks("thorn_mesh");U>0&&this.hit(u,u.damage*He.thorns*U,-x/g,-m/g,0,null,!1,!1)}}this.me=this.local}blinkSpot(t){const e=this.player;for(let n=0;n<10;n++){const i=Math.random()*Math.PI*2,a=e.x+Math.cos(i)*t,r=e.y+Math.sin(i)*t,o=this.world.heightAt(a,r);if(Math.abs(o-this.floorZ)<60&&!this.world.wall(a,r,22,o,le.stepHeight))return{x:a,y:r}}return null}blinkMark(t,e){this.blasts.push({x:t,y:e,z:this.world.heightAt(t,e),r:42,age:0,kind:"blink"})}brood(t,e,n){for(let i=0;i<n&&this.enemies.length<Z.spawning.maxEnemies;i++){const a=i/n*Math.PI*2+Math.random(),r=t.x+Math.cos(a)*(t.r+12),o=t.y+Math.sin(a)*(t.r+12),c=this.world.heightAt(r,o);Math.abs(c-t.z)<40&&!this.world.wall(r,o,10,c,le.stepHeight)&&this.spawnEnemy(e,r,o,c)}this.hooks.sound("summon",t.x,t.y)}detonate(t){const e=ve[t.kind].explode;t.dead=!0;const n=e.radius*Se.enemyScale,i=this.me;for(const a of this.units){this.me=a;const r=a.player,o=n+r.radius;(r.x-t.x)**2+(r.y-t.y)**2<o*o&&Math.abs(a.pz-t.z)<n*.7&&this.hurtMe(e.damage*this.scale.damage)}this.me=i;for(const a of this.enemiesNear(t.x,t.y,n,t.z,n*.7)){if(a===t)continue;const r=Math.hypot(a.x-t.x,a.y-t.y)||1;this.hit(a,e.enemyDamage,(a.x-t.x)/r,(a.y-t.y)/r,300,null)}this.blasts.push({x:t.x,y:t.y,z:t.z,r:n,age:0,kind:"shroom"}),this.hooks.sound("explosion",t.x,t.y)}updateShots(t){for(const e of this.shots){if(e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.life-=t,e.life<=0||this.world.solidAt(e.x,e.y,e.z,e.r)){e.dead=!0;continue}for(const n of this.units){const i=n.player,a=e.r+i.radius;if(!(!n.targetable||(e.x-i.x)**2+(e.y-i.y)**2>=a*a||e.z<=n.pz-e.r||e.z>=n.pz+56+e.r)){e.dead=!0,this.me=n,this.hurtMe(e.damage);break}}}this.me=this.local,Ui(this.shots)}hit(t,e,n,i,a,r,o=!1,c=!0){var u,f;if(t.dead)return;if(r&&r.owner!==this.me){this.as(r.owner,()=>this.hit(t,e,n,i,a,r,o,c));return}bn(t.kind)&&(e*=1+this.shrines.extra.bossDamage);const l=Math.min(e,t.hp);r&&r.record(l,this.time),this.nuking||(f=(u=this.hooks).damage)==null||f.call(u,t,e,o,!r),t.hp-=e,t.flash=Z.feel.hitFlashTime;const h=a*Se.knockbackMult*(1-t.knockbackResist)*Math.max(.1,1+this.player.stats.knockback);if(t.kx+=n*h,t.ky+=i*h,this.nuking||this.hooks.sound(o?"crit":"hit",t.x,t.y),r&&c&&this.onWeaponHit(t,l,r),t.hp<=0){t.dead=!0,this.kills++,r&&r.kills++,this.hooks.sound("kill",t.x,t.y),this.spawnGem(t.x,t.y,t.z+t.r,t.xp);const d=ve[t.kind].splitInto;if(d&&!this.nuking)for(let p=0;p<d.count;p++){const x=p/d.count*Math.PI*2+Math.random(),m=this.spawnEnemy(d.kind,t.x+Math.cos(x)*t.r*.6,t.y+Math.sin(x)*t.r*.6,t.z);m.kx=Math.cos(x)*220,m.ky=Math.sin(x)*220}this.onKill(t)}}onWeaponHit(t,e,n){const i=this.player;i.stats.lifesteal>0&&i.heal(e*i.stats.lifesteal),i.stacks("frost_core")>0&&(t.slowTime=He.frost.duration*i.durationMult);const a=i.stacks("toxin_injector");a>0&&(t.poisonTime<=0&&(t.poisonTick=.5),t.poisonTime=He.toxin.duration*i.durationMult,t.poisonBy=this.me,t.poisonDps=He.toxin.dps*a*i.damageMult);const r=i.stacks("executioner_script");r>0&&!bn(t.kind)&&t.hp>0&&t.hp<t.maxHp*He.executeBelow*r&&(t.hp=0);const o=i.stacks("twin_soul");o>0&&this.me.echoes.length<600&&this.me.echoes.push({e:t,amount:e*He.shadowClone.damage*o,source:n,at:this.time+He.shadowClone.delay})}onKill(t){const e=this.player;if(e.stats.killHeal>0&&e.heal(e.stats.killHeal),bn(t.kind)&&this.run.bossDown(t),this.nuking&&!bn(t.kind))return;this.loot.onKill(t,this);const n=e.stacks("chain_reaction");if(n>0&&!this.chaining&&Math.random()<He.chainReaction.chance*n){this.chaining=!0;const a=He.chainReaction;for(const r of this.enemiesNear(t.x,t.y,a.radius,t.z,90)){const o=Math.hypot(r.x-t.x,r.y-t.y)||1;this.hit(r,t.maxHp*a.damageFraction,(r.x-t.x)/o,(r.y-t.y)/o,200,null,!1,!1)}this.chaining=!1,this.blasts.push({x:t.x,y:t.y,z:t.z,r:a.radius,age:0,kind:"shroom"}),this.hooks.sound("explosion",t.x,t.y)}const i=e.stacks("infinite_loop");if(i>0&&Math.random()<He.infiniteLoopChance*i)for(const a of this.weapons)a.resetCooldown()}addItem(t){var e,n;if(this.player.addItem(t),t.id==="neural_overclock")for(const i of this.weapons)i.level=Math.min(Pu,i.level+1);(n=(e=this.hooks).banner)==null||n.call(e,t.name.toUpperCase(),1.6,Oi[t.rarity].color,!0)}applyPowerUp(t){var a,r;const e=Z.powerups,n=this.player,i=Da[t];switch((r=(a=this.hooks).banner)==null||r.call(a,i.name,1.4,i.color),this.hooks.sound(t==="nuke"?"nuke":"powerup"),t){case"nuke":this.wipeEnemies();break;case"magnet":this.loot.magnetAll(this);break;case"freeze":this.freezeTime=e.freeze.duration*n.durationMult*(1+this.shrines.extra.powerupDuration);break;case"rage":for(const o of this.units)o.player.rageTime=e.rage.duration*o.player.durationMult*(1+o.extra.powerupDuration);break;case"doubleXp":for(const o of this.units)o.player.doubleXpTime=e.doubleXp.duration*o.player.durationMult*(1+o.extra.powerupDuration);break}}wipeEnemies(){this.nuking=!0;const t=Z.powerups.nuke.bossDamageFraction;for(const e of[...this.enemies])e.dead||this.hit(e,bn(e.kind)?e.maxHp*t:e.hp+1,0,0,0,null,!1,!1);this.nuking=!1,this.shots.length=0}tryRevive(){var e,n,i,a;const t=this.player;return t.revivesUsed<t.stacks("borrowed_time")?(t.revivesUsed++,t.hp=t.maxHp*He.reviveHp,t.invuln=2,(n=(e=this.hooks).banner)==null||n.call(e,"BORROWED TIME",2,Oi.epic.color,!0),this.hooks.sound("revive"),!0):t.stacks("phoenix_core")>0&&!t.phoenixUsed?(t.phoenixUsed=!0,t.hp=t.maxHp,t.invuln=2,this.wipeEnemies(),(a=(i=this.hooks).banner)==null||a.call(i,"PHOENIX CORE",2.5,Oi.legendary.color,!0),this.hooks.sound("revive"),!0):!1}updateItems(t){const e=this.player;if(this.me.echoes.length>0){let a=0;for(const r of this.me.echoes){if(r.at>this.time){this.me.echoes[a++]=r;continue}r.e.dead||this.hit(r.e,r.amount,0,0,0,r.source,!1,!1)}this.me.echoes.length=a}if(e.items.size===0)return;const n=e.stacks("singularity_bait");if(n>0&&(this.me.pullClock+=t,this.me.pullClock>=He.pullBait.every/n)){this.me.pullClock=0;const a=e.x+e.facingX*He.pullBait.distance,r=e.y+e.facingY*He.pullBait.distance,o=Z.feel.knockbackDecay;for(const c of this.enemiesNear(e.x,e.y,He.pullBait.radius,this.pz,150))c.kx=(a-c.x)*o*(1-c.knockbackResist*.5),c.ky=(r-c.y)*o*(1-c.knockbackResist*.5);this.blasts.push({x:a,y:r,z:this.world.heightAt(a,r),r:90,age:0,kind:"pull"}),this.hooks.sound("singularity",a,r)}const i=e.stacks("heat_death");if(i>0){this.me.heatClock+=t;const a=He.heatDeath;if(this.me.heatClock>=a.tick){this.me.heatClock-=a.tick;for(const r of this.enemiesNear(e.x,e.y,a.radius,this.pz,120)){const o=bn(r.kind)?a.bossPercentPerSecond:a.percentPerSecond;this.hit(r,r.maxHp*o*a.tick*i,0,0,0,null,!1,!1)}}}}nearestEnemy(t,e,n,i,a=0,r=1/0){let o=null,c=n*n;this.grid.query(t,e,n,this.near);for(const l of this.near){if(l.dead||i!=null&&i.has(l.id)||Math.abs(l.z-a)>r)continue;const h=(l.x-t)**2+(l.y-e)**2;h<c&&(c=h,o=l)}return o}nearestVisible(t){const e=this.player,n=this.pz+Ei;this.grid.query(e.x,e.y,t,this.near);const i=t*t,a=this.near.filter(r=>!r.dead&&(r.x-e.x)**2+(r.y-e.y)**2<i).sort((r,o)=>(r.x-e.x)**2+(r.y-e.y)**2-((o.x-e.x)**2+(o.y-e.y)**2));for(let r=0;r<Math.min(8,a.length);r++){const o=a[r];if(this.world.lineOfSight(e.x,e.y,n,o.x,o.y,o.z+o.r))return o}return null}enemiesNear(t,e,n,i=0,a=1/0){const r=[];return this.grid.query(t,e,n+this.maxRadius,r),r.filter(o=>!o.dead&&Math.abs(o.z-i)<=a&&(o.x-t)**2+(o.y-e)**2<=(n+o.r)**2)}updateBullets(t){var n,i;const e=this.near;for(const a of this.bullets){if(a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.life-=t,a.gravity&&(a.vz-=a.gravity*t),a.rehit){if(!this.wander(a,t))continue}else if(a.life<=0||a.x<0||a.y<0||a.x>vs||a.y>_s||a.z<0){a.dead=!0,(n=a.burst)==null||n.call(a,a);continue}if(!a.rehit&&this.world.solidAt(a.x,a.y,a.z,Math.min(a.r,10))){a.dead=!0,(i=a.burst)==null||i.call(a,a);continue}this.grid.query(a.x,a.y,a.r+this.maxRadius,e);for(const r of e){if(r.dead||a.hit.includes(r.id)||a.z<r.z-6-(a.rehit?60:0)||a.z>r.z+r.r*2+6)continue;const o=r.r+a.r;if((r.x-a.x)**2+(r.y-a.y)**2>o*o)continue;const c=Math.hypot(a.vx,a.vy)||1;if(a.burst){a.dead=!0,a.burst(a);break}if(this.hit(r,a.damage,a.vx/c,a.vy/c,a.knockback,a.source,a.crit),a.hit.push(r.id),a.chill&&(r.chill=Math.max(r.chill,a.chill)),a.bounces&&a.bounces>0){const l=this.nearestEnemy(a.x,a.y,a.bounceRange??0,new Set(a.hit),a.z,150);if(l){const h=Math.hypot(a.vx,a.vy,a.vz),u=vo(a.x,a.y,a.z,l.x,l.y,l.z+l.r,h);a.vx=u.vx,a.vy=u.vy,a.vz=u.vz,a.bounces--,a.life=Math.max(a.life,.8);break}}if(a.pierce--<=0){a.dead=!0;break}}}Ui(this.bullets)}wander(t,e){const n=this.world.heightAt(t.x,t.y,t.z+60);if(t.life<=0||t.x<60||t.y<60||t.x>vs-60||t.y>_s-60||n>t.z+70)return t.dead=!0,!1;t.z+=(n+4-t.z)*Math.min(1,e*10);const i=Se.extraWeapons.tornado,a=this.nearestEnemy(t.x+t.vx*.3,t.y+t.vy*.3,420,void 0,t.z,120);if(a){const r=Math.atan2(t.vy,t.vx),o=Math.atan2(a.y-t.y,a.x-t.x),c=Math.atan2(Math.sin(o-r),Math.cos(o-r)),l=r+fs(c,-2.2*e,i.turn*e),h=Math.hypot(t.vx,t.vy);t.vx=Math.cos(l)*h,t.vy=Math.sin(l)*h}return t.rehitIn=(t.rehitIn??0)-e,t.rehitIn<=0&&(t.rehitIn=t.rehit,t.hit.length=0),!0}updateRings(t){const e=Z.weapons.pulse;for(const n of this.rings){const i=n.age;if(n.age+=t,i>=e.expandTime)continue;const a=n.maxR*Math.min(1,n.age/e.expandTime);for(const r of this.enemiesNear(n.x,n.y,a,n.z,bv)){if(n.hit.has(r.id))continue;n.hit.add(r.id);const o=Math.hypot(r.x-n.x,r.y-n.y)||1;this.hit(r,n.damage,(r.x-n.x)/o,(r.y-n.y)/o,e.knockback,n.source,n.crit)}}this.rings=this.rings.filter(n=>n.age<e.expandTime+e.fadeTime)}spawnGem(t,e,n,i){if(this.gems.length>=Z.xp.maxGemsOnField){this.gems[Math.floor(Math.random()*this.gems.length)].value+=i;return}tl=tl+1&65535,this.gems.push({id:tl,x:t,y:e,z:n,vz:120,value:i,magnet:!1,speed:0,dead:!1})}nearestPicker(t,e,n,i){let a=null;for(const r of this.units){if(r.down)continue;const o=Math.hypot(r.player.x-t,r.player.y-e,r.pz+12-n);i&&o>r.player.pickupRadius||(!a||o<a.d)&&(a={u:r,d:o})}return a}updateGems(t){let e=0;for(const n of this.gems){if(!n.magnet){const l=this.world.heightAt(n.x,n.y,n.z);n.z>l||n.vz>0?(n.vz-=le.gravity*t,n.z=Math.max(l,n.z+n.vz*t),n.z===l&&(n.vz=0)):n.z=l}const i=this.nearestPicker(n.x,n.y,n.z,!n.magnet);if(!i)continue;n.magnet||(n.magnet=!0,n.speed=Z.xp.magnetSpeed);const{u:a,d:r}=i,o=a.player;if(r<o.radius+Z.player.collectDistance+10){n.dead=!0,e+=n.value,this.me=a,this.hooks.sound("xp");continue}n.speed+=Z.xp.magnetAccel*t;const c=Math.min(r,n.speed*t);n.x+=(o.x-n.x)/r*c,n.y+=(o.y-n.y)/r*c,n.z+=(a.pz+12-n.z)/r*c}if(Ui(this.gems),e>0)for(const n of this.units){this.me=n;const i=n.player.addXp(e/this.crowd);if(i<=0)continue;const a=n.player.stacks("street_rations");a>0&&n.player.heal(n.player.maxHp*He.healOnLevelUp*a*i),this.hooks.levelsGained(i)}this.me=this.local}}const Ev=.16,Wf=.45,Xf=.3,qf=.32,Tv=.3;class Av extends ui{constructor(){super(...arguments);w(this,"id","gun")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=Z.weapons.gun,a=i.levels[this.level-1],r=n.player,o=n.nearestVisible(a.range),c=o?{x:o.x,y:o.y,z:o.z+o.r}:null;if(!c){this.timer=0;return}this.timer=r.cooldownFor(a.cooldown),n.fired(),n.hooks.sound("gun");const l=n.pz+Ei,h=Math.hypot(c.x-r.x,c.y-r.y)||1,u=Math.atan2(c.z-l,h),f=a.speed*r.projectileSpeedMult,d=Math.cos(u)*f,p=Math.sin(u)*f,x=Math.atan2(c.y-r.y,c.x-r.x),m=a.projectiles+r.extraProjectiles;for(let g=0;g<m;g++){const v=x+(g-(m-1)/2)*i.spreadAngle;n.bullets.push({kind:"arrow",x:r.x,y:r.y,z:l,vx:Math.cos(v)*d,vy:Math.sin(v)*d,vz:p,r:(i.projectileRadius+2)*r.areaMult,size:r.areaMult,damage:r.rollDamage(a.damage*this.power),crit:r.lastCrit,pierce:a.pierce+r.extraPierce,life:i.lifetime,knockback:i.knockback,hit:[],source:this,dead:!1})}}}class Nc extends ui{constructor(){super(...arguments);w(this,"id","blade");w(this,"angle",0);w(this,"positions",[]);w(this,"cooldowns",new Map)}place(e,n){const i=Z.weapons.blade.levels[this.level-1],a=n.player;this.angle+=i.rotationSpeed*a.attackRateMult*e;const r=i.orbitRadius*a.areaMult,o=n.pz+vv;this.positions.length=0;for(let c=0;c<i.blades;c++){const l=this.angle+c/i.blades*Math.PI*2;this.positions.push({x:a.x+Math.cos(l)*r,y:a.y+Math.sin(l)*r,z:o})}}update(e,n){this.place(e,n);const i=Z.weapons.blade,a=i.levels[this.level-1],r=n.player;for(const{x:o,y:c}of this.positions)for(const l of n.enemiesNear(o,c,i.bladeRadius*r.areaMult,n.pz,_v*r.areaMult)){if((this.cooldowns.get(l.id)??0)>n.time)continue;this.cooldowns.set(l.id,n.time+i.hitCooldown*r.cooldownMult);const h=Math.hypot(l.x-r.x,l.y-r.y)||1;n.hit(l,r.rollDamage(a.damage*this.power),(l.x-r.x)/h,(l.y-r.y)/h,i.knockback,this,r.lastCrit)}if(this.cooldowns.size>800)for(const[o,c]of this.cooldowns)c<n.time&&this.cooldowns.delete(o)}}class Rv extends ui{constructor(){super(...arguments);w(this,"id","pulse")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=Z.weapons.pulse.levels[this.level-1],a=n.player;this.timer=a.cooldownFor(i.cooldown),n.fired(),n.hooks.sound("pulse"),n.rings.push({x:a.x,y:a.y,z:n.pz,maxR:i.radius*a.areaMult,age:0,hit:new Set,damage:a.rollDamage(i.damage*this.power),crit:a.lastCrit,source:this})}}class Cv extends ui{constructor(){super(...arguments);w(this,"id","arc")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=Z.weapons.arc,a=i.levels[this.level-1],r=n.player,o=n.nearestEnemy(r.x,r.y,a.range,void 0,n.pz,hu);if(!o){this.timer=0;return}this.timer=r.cooldownFor(a.cooldown),n.fired(),n.hooks.sound("arc");const c=new Set,l=[r.x,r.y,n.pz+Ei];let h={x:r.x,y:r.y},u=o;for(let f=0;f<=a.chains&&u;f++){c.add(u.id),l.push(u.x,u.y,u.z+u.r);const d=Math.hypot(u.x-h.x,u.y-h.y)||1,p=u;n.hit(p,r.rollDamage(a.damage*this.power),(p.x-h.x)/d,(p.y-h.y)/d,i.knockback,this,r.lastCrit),h={x:p.x,y:p.y},u=n.nearestEnemy(p.x,p.y,a.chainRange*r.areaMult,c,p.z,hu)}n.bolts.push({points:l,age:0,size:r.areaMult})}}class Pv extends ui{constructor(){super(...arguments);w(this,"id","ricochet")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=Z.weapons.ricochet,a=i.levels[this.level-1],r=n.player,o=n.nearestVisible(a.range);if(!o){this.timer=0;return}this.timer=r.cooldownFor(a.cooldown),n.fired(),n.hooks.sound("ricochet");const c=n.pz+Ei,l=Math.atan2(o.y-r.y,o.x-r.x),h=Math.hypot(o.x-r.x,o.y-r.y)||1,u=Math.atan2(o.z+o.r-c,h),f=a.discs+r.extraProjectiles;for(let d=0;d<f;d++){const p=l+(d-(f-1)/2)*i.spreadAngle;n.bullets.push({kind:"boomerang",x:r.x,y:r.y,z:c,vx:Math.cos(p)*Math.cos(u)*a.speed*r.projectileSpeedMult,vy:Math.sin(p)*Math.cos(u)*a.speed*r.projectileSpeedMult,vz:Math.sin(u)*a.speed*r.projectileSpeedMult,r:(i.projectileRadius+4)*r.areaMult,size:r.areaMult,damage:r.rollDamage(a.damage*this.power),crit:r.lastCrit,pierce:0,life:i.lifetime,knockback:i.knockback,hit:[],source:this,dead:!1,bounces:a.bounces+r.extraBounce,bounceRange:i.bounceRange*r.areaMult})}}}class la extends ui{constructor(){super(...arguments);w(this,"id","mine");w(this,"runes",[])}update(e,n){const i=Z.weapons.mine,a=i.levels[this.level-1],r=n.player;this.timer-=e,this.timer<=0&&this.runes.length<a.maxMines&&(this.timer=r.cooldownFor(a.cooldown),this.runes.push({x:r.x,y:r.y,z:n.floorZ,t:0,dead:!1}),n.hooks.sound("mineDrop"));for(const o of this.runes){if(o.t+=e,o.t<i.armTime||!(o.t>=i.lifetime||n.enemiesNear(o.x,o.y,i.triggerRadius*r.areaMult,o.z,50).length>0))continue;o.dead=!0;const l=a.radius*r.areaMult;for(const h of n.enemiesNear(o.x,o.y,l,o.z,90)){const u=Math.hypot(h.x-o.x,h.y-o.y)||1;n.hit(h,r.rollDamage(a.damage*this.power),(h.x-o.x)/u,(h.y-o.y)/u,i.knockback,this,r.lastCrit)}n.blasts.push({x:o.x,y:o.y,z:o.z,r:l,age:0,kind:"rune"}),n.hooks.sound("explosion",o.x,o.y)}Ui(this.runes)}}class Lv extends ui{constructor(){super(...arguments);w(this,"id","rail")}update(e,n){if(this.timer-=e,this.timer>0)return;const i=Z.weapons.rail,a=i.levels[this.level-1],r=n.player,o=n.nearestVisible(a.length);if(!o){this.timer=0;return}this.timer=r.cooldownFor(a.cooldown),n.fired(),n.hooks.sound("rail");const c=n.pz+Ei,l=a.width/2*r.areaMult,h=Math.atan2(o.y-r.y,o.x-r.x),u=Math.hypot(o.x-r.x,o.y-r.y)||1,f=(o.z-n.pz)/u,d=a.beams+r.extraProjectiles;for(let p=0;p<d;p++){const x=h+(p-(d-1)/2)*i.spreadAngle,m=Math.cos(x),g=Math.sin(x);let v=a.length;for(let S=20;S<=a.length;S+=16)if(n.world.solidAt(r.x+m*S,r.y+g*S,c+f*S,2)){v=S;break}for(const S of n.enemies){if(S.dead)continue;const b=Math.max(0,Math.min(v,(S.x-r.x)*m+(S.y-r.y)*g)),R=r.x+m*b,T=r.y+g*b,M=c+f*b,y=l+S.r;(S.x-R)**2+(S.y-T)**2>y*y||M<S.z-l||M>S.z+S.r*2+l||n.hit(S,r.rollDamage(a.damage*this.power),m,g,i.knockback,this,r.lastCrit)}n.beams.push({x0:r.x,y0:r.y,z0:c,x1:r.x+m*v,y1:r.y+g*v,z1:c+f*v,width:l,age:0})}}}class kc extends ui{constructor(){super(...arguments);w(this,"id","drone");w(this,"angle",0);w(this,"positions",[]);w(this,"timers",[])}resetCooldown(){this.timers.fill(0)}place(e,n){const i=Z.weapons.drone,a=i.levels[this.level-1],r=n.player;this.angle=(this.angle+i.orbitSpeed*e)%(Math.PI*2),this.positions.length=0;for(let o=0;o<a.drones;o++){const c=this.angle+o/a.drones*Math.PI*2;this.positions.push({x:r.x+Math.cos(c)*i.orbitRadius*1.2,y:r.y+Math.sin(c)*i.orbitRadius*1.2,z:n.pz+62+Math.sin(n.time*3+o*2)*5})}}update(e,n){var o;this.place(e,n);const i=Z.weapons.drone,a=i.levels[this.level-1],r=n.player;for(let c=0;c<this.positions.length;c++){const l=this.positions[c];if((o=this.timers)[c]??(o[c]=a.cooldown*c/a.drones),this.timers[c]-=e,this.timers[c]>0)continue;const h=n.nearestEnemy(l.x,l.y,a.range,void 0,n.pz,200);if(!h){this.timers[c]=.1;continue}this.timers[c]=r.cooldownFor(a.cooldown);const u=vo(l.x,l.y,l.z,h.x,h.y,h.z+h.r,i.projectileSpeed*r.projectileSpeedMult);n.bullets.push({kind:"wisp",x:l.x,y:l.y,z:l.z,...u,r:(i.projectileRadius+3)*r.areaMult,size:r.areaMult,damage:r.rollDamage(a.damage*this.power),crit:r.lastCrit,pierce:0,life:a.range/i.projectileSpeed+.3,knockback:i.knockback,hit:[],source:this,dead:!1}),n.hooks.sound("drone",l.x,l.y)}}}class Uc extends ui{constructor(){super(...arguments);w(this,"id","torch");w(this,"aim",0);w(this,"active",!1);w(this,"range",0);w(this,"half",0);w(this,"tick",0)}shape(e){const n=Z.weapons.torch.levels[this.level-1];this.range=n.range*e.player.areaMult,this.half=n.cone*Math.PI/180/2}update(e,n){this.shape(n);const i=Z.weapons.torch,a=i.levels[this.level-1],r=n.player,o=n.nearestEnemy(r.x,r.y,this.range*1.25,void 0,n.pz,70);if(this.active=o!==null,!o)return;const c=Math.atan2(o.y-r.y,o.x-r.x),l=Math.atan2(Math.sin(c-this.aim),Math.cos(c-this.aim)),h=i.turnSpeed*e;if(this.aim+=Math.max(-h,Math.min(h,l)),this.tick-=e,this.tick>0)return;this.tick=i.tickInterval*r.cooldownMult;const u=Math.cos(this.aim),f=Math.sin(this.aim);let d=!1;for(const p of n.enemiesNear(r.x,r.y,this.range,n.pz,70)){const x=p.x-r.x,m=p.y-r.y,g=Math.hypot(x,m)||1,v=(x*u+m*f)/g,S=Math.asin(Math.min(1,p.r/g));Math.acos(Math.max(-1,Math.min(1,v)))>this.half+S||(n.hit(p,r.rollDamage(a.damage*this.power),x/g,m/g,i.knockback,this,r.lastCrit),d=!0)}d&&n.hooks.sound("torch",r.x,r.y)}}function $f(s){switch(s){case"gun":return new Av;case"blade":return new Nc;case"pulse":return new Rv;case"arc":return new Cv;case"ricochet":return new Pv;case"mine":return new la;case"rail":return new Lv;case"drone":return new kc;case"torch":return new Uc;default:return Mv(s)}}function Iv(s,t,e,n,i,a=0,r=0){if(Dv(s,t,e,n,i),r>0){const c=1-r,l=c<.35?-2.9+c/.35*.4:-2.5+(c-.35)/.65*2.6,h=Math.min(1,r*4);s.armR.rotation.x+=(l-s.armR.rotation.x)*h,s.armR.rotation.z+=(-.25-s.armR.rotation.z)*h,s.armL.rotation.x+=(-1.45-s.armL.rotation.x)*h*.8}if(a<=0)return;const o=(c,l)=>c+(l-c)*a;s.legL.rotation.x=o(s.legL.rotation.x,-.95),s.legR.rotation.x=o(s.legR.rotation.x,-.55),s.armL.rotation.x=o(s.armL.rotation.x,.9),s.armR.rotation.x=o(s.armR.rotation.x,-.7),s.armL.rotation.z=o(s.armL.rotation.z,-.6),s.armR.rotation.z=o(s.armR.rotation.z,.6),s.cape.rotation.x=o(s.cape.rotation.x,.9)}function Dv(s,t,e,n,i){if(n){s.legL.rotation.x=-.7,s.legR.rotation.x=.45,s.armL.rotation.x=-2.3,s.armR.rotation.x=-2,s.armL.rotation.z=-.25,s.armR.rotation.z=.25,s.cape.rotation.x=.7;return}const a=Math.sin(t)*.75*e;s.legL.rotation.x=a,s.legR.rotation.x=-a,s.armL.rotation.x=-a*.8,s.armR.rotation.x=a*.8;const r=Math.sin(i*2.2)*.05*(1-e);s.armL.rotation.z=-.08-r,s.armR.rotation.z=.08+r,s.cape.rotation.x=.12+e*.45+Math.sin(t*2)*.06*e}function Nv(){return ge([_(D(1.6,1.6,26),"#8a5a2b",0,0,-2),_(new on(2.4,7,4),"#d9dde2",0,0,14,Math.PI/2,0,0),_(D(.4,4.5,7),"#f4efe2",0,0,-13),_(D(4.5,.4,7),"#c8402f",0,0,-13)])}function kv(){const s=(t,e,n,i)=>{const a=t.attributes.color;for(let r=0;r<a.count;r++)a.setXYZ(r,e,n,i);return t};return ge([s(_(D(24,1.2,5),"#ffffff",16,0,0),1.05,1.35,1.6),s(_(new on(2.5,6,4).scale(1,1,.25),"#ffffff",31,0,0,0,0,-Math.PI/2),1.05,1.35,1.6),_(D(2.5,2.5,13),"#e2b64a",3,0,0),_(D(8,2,2.5),"#5a3a1e",-2.5,0,0),_(D(3,3,3),"#e2b64a",-7,0,0)])}function Uv(){return ge([_(D(18,2,5),"#b9783d",7,0,3,0,.55,0),_(D(18,2,5),"#b9783d",-7,0,3,0,-.55,0),_(D(4,2.2,1.6),"#e8d6a8",11,0,.5,0,.55,0),_(D(4,2.2,1.6),"#e8d6a8",-11,0,.5,0,-.55,0)])}function Fv(){const s=new Jn(14,18,6);s.rotateX(-Math.PI/2);const t=e=>{const n=new ls(22,3);return n.rotateX(-Math.PI/2),n.rotateY(e),n};return ge([_(s,"#ffffff",0,0,0),_(t(Math.PI/4),"#ffffff",0,.2,0),_(t(-Math.PI/4),"#ffffff",0,.2,0)])}function Ov(){return ge([_(D(44,22,28),"#7a4a24",0,11,0),_(new Qt(14,14,44,8,1,!1,0,Math.PI).rotateZ(Math.PI/2),"#8a5a2e",0,22,0),_(D(46,3,30),"#e2b64a",0,22,0),_(D(3,36,30),"#e2b64a",-16,18,0),_(D(3,36,30),"#e2b64a",16,18,0),_(D(7,8,2),"#ffd86b",0,20,15)])}function zv(){return ge([_(D(30,30,30),"#a8773f",0,15,0),_(D(31,4,31),"#6b4a2b",0,2,0),_(D(31,4,31),"#6b4a2b",0,28,0)])}function Bv(){return ge([_(D(31.5,6,31.5),"#ffffff",0,15,0)])}function Hv(){return ge([_(D(20,12,14),"#f4f1ea",0,6,0),_(D(12,1,4),"#d9483b",0,12.2,0),_(D(4,1,12),"#d9483b",0,12.2,0),_(D(4,8,1),"#d9483b",0,6,7.2),_(D(10,3,1),"#d9483b",0,6,7.2)])}function Gv(){return ge([_(new Qt(46,52,10,8),"#7d7a70",0,5,0),_(new Qt(34,40,10,8),"#8f8b80",0,15,0),_(D(20,58,20),"#a29d90",0,49,0),_(D(26,6,26),"#8a857a",0,22,0),_(D(28,6,28),"#8a857a",0,78,0),_(D(22,4,2),"#6b8f5a",0,40,10.5),_(D(22,4,2),"#6b8f5a",0,54,-10.5)])}function Vv(){const s=t=>[_(new Qt(17,17,3,8,1,!1,-.85,1.7).rotateZ(Math.PI/2).scale(1,1,t),"#c9d2dd",0,18,t*2),_(new Qt(18.5,18.5,1.4,8,1,!1,-.85,1.7).rotateZ(Math.PI/2).scale(1,1,t),"#f2f7ff",0,18,t*2)];return ge([_(D(3.4,56,3.4),"#6b4320",0,-2,0),_(D(4.6,9,4.6),"#c9a35a",0,18,0),_(D(4.4,5,4.4),"#c9a35a",0,-28,0),...s(1),...s(-1).map(Wv)])}function Wv(s){const t=s.attributes.position;for(let e=0;e<t.count;e+=3){const[n,i,a]=[t.getX(e),t.getY(e),t.getZ(e)];t.setXYZ(e,t.getX(e+1),t.getY(e+1),t.getZ(e+1)),t.setXYZ(e+1,n,i,a)}return s}function Xv(){return ge([_(new on(3.4,18,4).scale(1,1,.3),"#e4eef8",0,0,7,Math.PI/2),_(D(6,1.8,1.8),"#c9a35a",0,0,-2.4),_(D(2.2,1.8,8),"#3a2616",0,0,-7)])}function qv(){const s=(t,e)=>{const n=t.attributes.color;for(let i=0;i<n.count;i++)n.setXYZ(i,n.getX(i)*e,n.getY(i)*e,n.getZ(i)*e);return t};return ge([s(_(new on(4.6,22,5),"#9fe8ff",0,0,8,Math.PI/2),1.5),s(_(new on(4.6,9,5),"#e4fbff",0,0,-7.4,-Math.PI/2),1.3)])}function $v(){return ge([_(new Oe(9,1),"#7ad63a",0,0,0),_(new Qt(3,3.6,8,6),"#bfe6c8",0,11,0),_(new Qt(3.4,2.8,4,6),"#8a5a2b",0,16,0)])}function Yv(){const s=[];for(let t=0;t<9;t++){const e=t/8,n=9+e*e*34,i=new Qt(n+6,n,11,9,1,!0,t*1.3,4.6);s.push(_(i,t%2?"#dfeee9":"#a9bfb8",Math.sin(t*1.1)*4,6+t*13.5,Math.cos(t*1.1)*4,Math.sin(t*2)*.12,0,Math.cos(t*2)*.12))}return ge(s)}function Zv(){const s=(t,e)=>new on(t,e,5);return ge([_(s(15,96),"#b59a78",0,46,0,.06,0,-.05),_(s(11,62),"#97805f",15,28,6,.12,.4,-.38),_(s(10,56),"#a58c69",-14,25,8,.2,.9,.36),_(s(9,46),"#8a7455",2,20,-16,-.42,.2,0),_(s(6,30),"#c7ad88",6,13,20,.5,0,0)])}const Kv=new W(0,0,1),Jv=new W,uu=1600,Fn=(s,t)=>new gt(s).multiplyScalar(t),Cr=(s,t)=>{s.quaternion.setFromUnitVectors(Kv,Jv.set(t.vx,t.vz,t.vy).normalize())},An=s=>(Math.random()-.5)*s;class Qv{constructor(t,e){w(this,"dummy",new Ce);w(this,"looks");w(this,"streaks");this.sparks=e;const n=new Jt({vertexColors:!0}),i=new Fe({vertexColors:!0,flatShading:!0}),a=(p,x,m,g)=>{const v=new ci(p,x,m);return v.instanceMatrix.setUsage(Si),v.frustumCulled=!1,v.count=0,t.add(v),{mesh:v,max:m,count:0,...g}},r=Fn("#ff7a26",1.8),o=Fn("#9fe8ff",.9),c=Fn(Sn.drone.color,1.2),l=Fn("#8be04a",.9),h=new gt("#8f8268");this.looks={arrow:a(Nv(),n,1200,{pose:Cr,streak:{length:46,width:1.7,color:Fn("#ffe2a0",.55)}}),boomerang:a(Uv(),i,300,{pose:(p,x,m)=>p.rotation.set(.35,m*Z.weapons.ricochet.spin*1.5+x.hit.length,0),streak:{length:40,width:8,color:Fn("#ffcf8a",.28)}}),wisp:a(new Oe(4,0),new Jt({color:Fn(Sn.drone.color,2.2)}),600,{pose:p=>p.rotation.set(0,0,0),streak:{length:34,width:3,color:Fn(Sn.drone.color,.7)},sheds:{rate:14,make:(p,x)=>x.emit(p.x,p.y,p.z,An(30),An(30),An(30),1.6,.35,c)}}),axe:a(Vv(),i,120,{pose:(p,x,m,g)=>p.rotation.set(m*15+g,Math.atan2(x.vx,x.vy),0,"YXZ"),streak:{length:60,width:13,color:Fn("#dfe8f2",.22)}}),knife:a(Xv(),n,500,{pose:(p,x,m)=>{Cr(p,x),p.rotateZ(m*20)},streak:{length:44,width:2.2,color:Fn("#cfe4f5",.6)}}),fireball:a(new Oe(11,1),new Jt({color:Fn("#ffb347",2.4)}),100,{pose:(p,x,m,g)=>{p.rotation.set(m*9,m*7,0),p.scale.multiplyScalar(1+Math.sin(m*30+g)*.12)},streak:{length:70,width:11,color:Fn("#ff5a1a",.8)},sheds:{rate:90,make:(p,x)=>x.emit(p.x+An(12),p.y+An(12),p.z+An(12),p.vx*.15+An(50),p.vy*.15+An(50),40+An(60),4.5,.4,r,-80)}}),ice:a(qv(),new Jt({vertexColors:!0}),400,{pose:Cr,streak:{length:40,width:3,color:Fn("#8fe9ff",.55)},sheds:{rate:12,make:(p,x)=>x.emit(p.x,p.y,p.z,An(40),An(40),An(30),1.8,.4,o,90)}}),flask:a($v(),i,60,{pose:(p,x,m,g)=>p.rotation.set(m*9+g,m*5,0),sheds:{rate:26,make:(p,x)=>x.emit(p.x,p.y,p.z,An(30),An(30),0,2.2,.45,l,300)}}),tornado:a(Yv(),new Jt({vertexColors:!0,transparent:!0,opacity:.42,side:we,depthWrite:!1}),40,{pose:(p,x,m,g)=>{p.rotation.set(Math.sin(m*5+g)*.1,-m*13,Math.cos(m*4+g)*.1),p.scale.y*=1+Math.sin(m*7+g)*.08},sheds:{rate:40,make:(p,x)=>{const m=Math.random()*Math.PI*2,g=(20+Math.random()*35)*(p.size??1);x.emit(p.x+Math.cos(m)*g,p.y+Math.sin(m)*g,p.z+6,p.vx-Math.sin(m)*260,p.vy+Math.cos(m)*260,120+Math.random()*160,3.4,.5,h,0,!0)}}})};const u=new on(1,1,5,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),f=u.attributes.position,d=new Float32Array(f.count*3);for(let p=0;p<f.count;p++)d.fill(f.getZ(p)>-.5?1:0,p*3,p*3+3);u.setAttribute("color",new wn(d,3)),this.streaks=new ci(u,new Jt({vertexColors:!0,transparent:!0,depthWrite:!1,blending:an,side:we}),uu),this.streaks.instanceMatrix.setUsage(Si),this.streaks.setColorAt(0,new gt),this.streaks.frustumCulled=!1,this.streaks.count=0,t.add(this.streaks)}draw(t,e,n){const i=this.dummy;for(const r in this.looks)this.looks[r].count=0;let a=0;for(const r of t.bullets){const o=this.looks[r.kind];if(o.count>=o.max)continue;const c=r.size??1;i.position.set(r.x,r.z,r.y),i.scale.setScalar(c),o.pose(i,r,n,o.count),i.updateMatrix(),o.mesh.setMatrixAt(o.count++,i.matrix),o.streak&&a<uu&&(Cr(i,r),i.scale.set(o.streak.width*c,o.streak.width*c,o.streak.length*c),i.updateMatrix(),this.streaks.setMatrixAt(a,i.matrix),this.streaks.setColorAt(a++,o.streak.color)),o.sheds&&Math.random()<o.sheds.rate*e&&o.sheds.make(r,this.sparks)}for(const r in this.looks){const o=this.looks[r];o.mesh.count=o.count,o.mesh.instanceMatrix.needsUpdate=!0}this.streaks.count=a,this.streaks.instanceMatrix.needsUpdate=!0,this.streaks.instanceColor.needsUpdate=!0}}class fu{constructor(t,e,n,i,a){w(this,"mesh");w(this,"bits",[]);w(this,"dummy",new Ce);w(this,"color",new gt);this.max=i,this.fade=a,this.mesh=new ci(e,n,i),this.mesh.instanceMatrix.setUsage(Si),this.mesh.setColorAt(0,this.color),this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh)}add(t){this.bits.length<this.max&&this.bits.push(t)}clear(){this.bits.length=0}draw(t){const e=this.dummy;let n=0;for(const i of this.bits){if(i.age+=t,i.age>=i.life)continue;i.vz-=i.gravity*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,this.bits[n]=i;const a=1-i.age/i.life;e.position.set(i.x,i.z,i.y),e.rotation.set(i.age*9+i.x,i.age*7+i.y,0),e.scale.setScalar(i.size*(this.fade?.35+a*.65:Math.min(1,a*2.5))),e.updateMatrix(),this.mesh.setMatrixAt(n,e.matrix);const r=this.fade?a:1;this.mesh.setColorAt(n,this.color.setRGB(i.r*r,i.g*r,i.b*r)),n++}this.bits.length=n,this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}}class jv{constructor(t){w(this,"glow");w(this,"solid");this.glow=new fu(t,new os(1,0),new Jt({color:16777215,transparent:!0,depthWrite:!1,blending:an}),2600,!0),this.solid=new fu(t,new Cc(1,0),new Fe({color:16777215,flatShading:!0}),1100,!1)}emit(t,e,n,i,a,r,o,c,l,h=0,u=!1){(u?this.solid:this.glow).add({x:t,y:e,z:n,vx:i,vy:a,vz:r,size:o,age:0,life:c,gravity:h,r:l.r,g:l.g,b:l.b})}burst(t,e,n,i,a){for(let r=0;r<i;r++){const o=Math.random()*Math.PI*2,c=a.speed*(.3+Math.random()*.7),l=(a.spread??0)*Math.sqrt(Math.random()),h=Math.cos(o),u=Math.sin(o);this.emit(t+h*l,e+u*l,n,h*c,u*c,a.up*(.2+Math.random()*.8),a.size*(.6+Math.random()*.8),a.life*(.5+Math.random()*.6),a.color,a.gravity??0,a.solid)}}clear(){this.glow.clear(),this.solid.clear()}draw(t){this.glow.draw(t),this.solid.draw(t)}}const el=400,Pr=(s,t)=>new gt(s).multiplyScalar(t),Ys=s=>(Math.random()-.5)*s;function Lr(s){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");return e.translate(64,64),s(e),new po(t)}class t_{constructor(t,e){w(this,"dummy",new Ce);w(this,"color",new gt);w(this,"pools");w(this,"glows");w(this,"swirls");w(this,"marks");w(this,"holes");w(this,"rocks");w(this,"spikes");w(this,"ember",Pr("#ff7a26",1.6));w(this,"hot",Pr("#ffd06a",1.8));w(this,"venom",Pr("#9cf04a",.8));w(this,"void",Pr("#b478ff",1.3));w(this,"stone",new gt("#9a8a72"));w(this,"broke",new WeakSet);this.scene=t,this.sparks=e;const n=()=>new ls(2,2).rotateX(-Math.PI/2),i=(l,h)=>new Jt({map:l,transparent:!0,depthWrite:!1,blending:h?an:Ts,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),a=Lr(l=>{l.fillStyle="rgba(255,255,255,0.55)",l.beginPath();for(let h=0;h<=40;h++){const u=h/40*Math.PI*2,f=56+Math.sin(u*5)*3.5+Math.sin(u*3+1)*4;l.lineTo(Math.cos(u)*f,Math.sin(u)*f)}l.fill(),l.strokeStyle="rgba(255,255,255,0.95)",l.lineWidth=3,l.stroke(),l.fillStyle="rgba(255,255,255,0.5)";for(const[h,u,f]of[[-20,8,9],[16,-22,7],[24,20,11],[-8,-32,5],[-30,-14,5],[2,34,6]])l.beginPath(),l.arc(h,u,f,0,7),l.fill()}),r=Lr(l=>{const h=l.createRadialGradient(0,0,0,0,0,62);h.addColorStop(0,"rgba(255,255,255,0.9)"),h.addColorStop(.5,"rgba(255,255,255,0.4)"),h.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=h,l.fillRect(-64,-64,128,128)}),o=Lr(l=>{l.lineCap="round";for(let h=0;h<5;h++)for(let u=0;u<34;u++){const f=u/34,d=h/5*Math.PI*2+f*4.2,p=6+f*54;l.fillStyle=`rgba(255,255,255,${.85*(1-f)})`,l.beginPath(),l.arc(Math.cos(d)*p,Math.sin(d)*p,5.5-f*3.5,0,7),l.fill()}}),c=Lr(l=>{l.fillStyle="rgba(255,255,255,0.22)",l.beginPath(),l.arc(0,0,60,0,7),l.fill(),l.strokeStyle="rgba(255,255,255,0.95)",l.lineWidth=4,l.stroke()});this.pools=this.add(n(),i(a,!1),el),this.glows=this.add(n(),i(r,!0),el),this.swirls=this.add(n(),i(o,!0),60),this.marks=this.add(n(),i(c,!1),200),this.holes=this.add(new Oe(1,2),new Jt({color:459279}),60),this.rocks=this.add(new ss(1,0),new Fe({color:16777215,emissive:16730640,emissiveIntensity:.9,flatShading:!0}),120),this.spikes=this.add(Zv(),new Fe({vertexColors:!0,flatShading:!0}),el)}add(t,e,n){const i=new ci(t,e,n);return i.instanceMatrix.setUsage(Si),i.setColorAt(0,new gt),i.frustumCulled=!1,i.count=0,this.scene.add(i),i}put(t,e,n,i,a,r,o,c){if(t.count>=t.instanceMatrix.count)return;const l=this.dummy;l.position.set(e,i,n),l.rotation.set(0,a,0),l.scale.set(r,o,r),l.updateMatrix(),t.setMatrixAt(t.count,l.matrix),t.setColorAt(t.count++,c)}draw(t,e,n){const i=[this.pools,this.glows,this.swirls,this.marks,this.holes,this.rocks,this.spikes];for(const c of i)c.count=0;const a=this.color,r=this.sparks,o=c=>Math.random()<c*e;for(const c of t.zones){const l=c.age-c.delay,h=c.life-l,u=c.x*.37+c.y,f=l<0?0:c.r*Math.min(1,l/.18+.2,h/.35);if(c.hostile&&l<0){const d=c.age/c.delay;this.put(this.marks,c.x,c.y,c.z+2,0,c.r,1,a.setRGB(1.6,.16,.1)),this.put(this.marks,c.x,c.y,c.z+2.4,0,c.r*d,1,a.setRGB(1.9,.3+d*.4,.12))}switch(c.kind){case"poison":if(f<=0)break;if(this.put(this.pools,c.x,c.y,c.z+1.6,u+Math.sin(n+u)*.1,f*1.1,1,c.hostile?a.setRGB(1.1,.12,.2):a.setRGB(.32,.85,.12)),o(16)){const d=Math.random()*Math.PI*2,p=Math.sqrt(Math.random())*f*.9;r.emit(c.x+Math.cos(d)*p,c.y+Math.sin(d)*p,c.z+3,0,0,45+Math.random()*50,3.4,.8,c.hostile?this.ember:this.venom)}break;case"fire":if(f<=0)break;this.put(this.glows,c.x,c.y,c.z+1.8,u,f*1.25,1,c.hostile?a.setRGB(1.3,.14,.05):a.setRGB(1.1,.36,.06));for(let d=0;d<2;d++){if(!o(13))continue;const p=Math.random()*Math.PI*2,x=Math.sqrt(Math.random())*f*.75;r.emit(c.x+Math.cos(p)*x,c.y+Math.sin(p)*x,c.z+4,Ys(20),Ys(20),70+Math.random()*80,6.5,.5,Math.random()<.35?this.hot:this.ember,-60)}break;case"rift":{if(f<=0)break;this.put(this.swirls,c.x,c.y,c.z+3,n*5,f*1.25,1,a.setRGB(.85,.42,1.5)),this.put(this.swirls,c.x,c.y,c.z+5,n*8+1,f*.7,1,a.setRGB(.5,.6,1.7));const d=f*.2*(1+Math.sin(n*16)*.08);this.put(this.holes,c.x,c.y,c.z+34,n,d,d,a.setRGB(1,1,1)),this.put(this.glows,c.x,c.y,c.z+34-d,0,d*2.6,1,this.void);for(let p=0;p<2;p++){if(!o(45))continue;const x=Math.random()*Math.PI*2,m=Math.cos(x),g=Math.sin(x),v=f/.4;r.emit(c.x+m*f,c.y+g*f,c.z+8+Math.random()*50,-m*v-g*v*.6,-g*v+m*v*.6,10,3,.4,this.void)}break}case"meteor":{if(l>=0)break;const d=c.age/c.delay;c.hostile||this.put(this.marks,c.x,c.y,c.z+2,0,c.r*(.4+.6*d),1,a.setRGB(1.3,.55,.12));const p=(1-d*d)*1e3,x=c.x+p*.42,m=c.y+p*.18;this.put(this.rocks,x,m,c.z+p,n*6,c.r*.26,c.r*.26,a.setRGB(.45,.25,.18));for(let g=0;g<3;g++)o(55)&&r.emit(x+Ys(c.r*.3),m+Ys(c.r*.3),c.z+p+10,60+Ys(60),30+Ys(60),160,11,.45,Math.random()<.4?this.hot:this.ember);break}case"spike":{if(l<0)break;this.broke.has(c)||(this.broke.add(c),r.burst(c.x,c.y,c.z+4,6,{color:this.stone,speed:130,up:260,size:4.5,life:.6,gravity:800,solid:!0,spread:c.r*.4}));const p=Math.min(1,l/.07)*(1+.25*Math.max(0,1-l/.16))*Math.min(1,h/.22);this.put(this.spikes,c.x,c.y,c.z-4,u*3,c.r/40,Math.max(.01,p)*(c.r/40)*1.15,c.hostile?a.setRGB(1.5,.5,.45):a.setRGB(1,1,1));break}}}for(const c of i)c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}}const du=new W(0,0,1),Ir=new W,pu=1400,nl=16*Z.thirdPerson.coop.maxPlayers,il=32*Z.thirdPerson.coop.maxPlayers,sl=3e3,mu=48*Z.thirdPerson.coop.maxPlayers,Me=(s,t)=>new gt(s).multiplyScalar(t);function gi(s,t,e,n){const i=new ci(s,t,e);return i.instanceMatrix.setUsage(Si),i.frustumCulled=!1,i.count=0,n.add(i),i}function Dr(s,t){const e=s.attributes.position,n=new Float32Array(e.count*3);for(let i=0;i<e.count;i++){const a=t(e.getX(i),e.getY(i),e.getZ(i));n.fill(Number.isFinite(a)?Math.max(0,Math.min(1,a)):0,i*3,i*3+3)}return s.setAttribute("color",new wn(n,3)),s}const e_={rune:{dome:Me(Sn.mine.color,1.8),spark:Me(Sn.mine.color,1.6),additive:!0,opacity:.6,sparks:22,chips:0},shroom:{dome:Me("#ff8a3a",1.5),spark:Me("#ff9a4a",1.6),additive:!1,opacity:.7,sparks:16,chips:8},fire:{dome:Me("#ff6a1e",1.7),spark:Me("#ffb04a",1.9),additive:!0,opacity:.75,sparks:26,chips:10},quake:{dome:Me("#c79a62",.9),spark:Me("#ffcf8a",1),additive:!0,opacity:.35,sparks:6,chips:24},pull:{dome:Me("#c084fc",1.8),spark:Me("#d0a0ff",1.6),additive:!0,opacity:.7,sparks:26,chips:0},blink:{dome:Me("#3ad0ff",1.6),spark:Me("#3ad0ff",1.2),additive:!0,opacity:.35,sparks:5,chips:0}};class n_{constructor(t){w(this,"dummy",new Ce);w(this,"sparks");w(this,"projectiles");w(this,"zones");w(this,"wispBodies");w(this,"wispHalos");w(this,"blades");w(this,"bladeTrails");w(this,"bolts");w(this,"boltHalos");w(this,"waves",[]);w(this,"slashes",[]);w(this,"seen",new WeakSet);w(this,"bodies",new Map);w(this,"wispMote",Me(Sn.drone.color,1));w(this,"boltSpark",Me("#bfe4ff",1.6));w(this,"soul",Me(Sn.scythe.color,1.4));w(this,"dust",new gt("#9a8a6c"));w(this,"spark",Me("#fff0b8",1.5));w(this,"shots");w(this,"runes");w(this,"flames");w(this,"telegraphs");w(this,"heatRing");w(this,"blasts",[]);w(this,"beams",[]);w(this,"flameList",[]);w(this,"flameColor",new gt);w(this,"flameHot",Me("#ffe27a",2.4));w(this,"flameMid",Me("#ff7a2e",1.6));w(this,"flameEnd",new gt("#3a0e04"));this.scene=t,this.heatRing=new Ee(new Jn(.9,1,64).rotateX(-Math.PI/2),new Jt({color:Me("#ff6a2a",1.6),transparent:!0,opacity:.35,depthWrite:!1,blending:an,side:we})),this.heatRing.visible=!1,t.add(this.heatRing),this.sparks=new jv(t),this.projectiles=new Qv(t,this.sparks),this.zones=new t_(t,this.sparks);const e=(o,c)=>new Jt({color:o,transparent:!0,opacity:c,depthWrite:!1,blending:an,side:we}),n=Me(Sn.drone.color,2.2);this.wispBodies=gi(new Oe(7,1),new Jt({color:n}),nl,t),this.wispHalos=gi(new Oe(13,1),e(Me(Sn.drone.color,1),.2),nl,t),this.blades=gi(kv(),new Jt({vertexColors:!0}),il,t);const i=new Jn(.8,1.26,14,1,-1.15,1.15).rotateX(Math.PI/2);this.bladeTrails=gi(Dr(i,(o,c,l)=>{const h=Math.atan2(l,o)/-1.15,u=(Math.hypot(o,l)-.8)/.46;return(1-h)**1.6*(.35+.65*u)}),Object.assign(e(Me("#7fc8ff",.9),.75),{vertexColors:!0}),il,t);const a=new rs(1,1,1).translate(0,0,.5);this.bolts=gi(a,new Jt({color:Me(Sn.arc.color,2.4)}),sl,t),this.boltHalos=gi(a,e(Me("#6ab8ff",1),.3),sl,t),this.shots=gi(new Oe(1,1),new Jt({color:new gt(3.2,.35,.3)}),600,t),this.runes=gi(Fv(),new Jt({color:16777215,transparent:!0,opacity:.9,depthWrite:!1,side:we,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),mu,t),this.runes.setColorAt(0,new gt),this.flames=gi(new Oe(1,1),new Jt({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,blending:an}),pu,t),this.flames.setColorAt(0,new gt);const r=new ls(1,1).rotateX(-Math.PI/2).translate(0,0,.5);this.telegraphs=gi(r,new Jt({color:16726570,transparent:!0,opacity:.35,depthWrite:!1,side:we,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),64,t)}clear(){this.sparks.clear(),this.bodies.clear(),this.flameList.length=0}draw(t,e,n){const i=this.dummy;this.projectiles.draw(t,e,n),this.zones.draw(t,e,n),this.drawHits(t,e),this.drawWaves(t),this.drawBolts(t),this.drawSlashes(t);let a=0;for(const p of t.shots){if(a>=600)break;i.position.set(p.x,p.z,p.y),i.rotation.set(0,0,0),i.scale.setScalar(p.r),i.updateMatrix(),this.shots.setMatrixAt(a++,i.matrix)}this.finish(this.shots,a);let r=0,o=0,c=0;const l=Z.weapons.mine,h=new gt;for(const p of t.units.flatMap(x=>x.weapons)){const x=p.owner.player;if(!(!p.owner.targetable&&!(p instanceof la)))if(p instanceof Nc){const m=x.areaMult;p.positions.forEach((g,v)=>{if(r>=il)return;const S=Math.atan2(g.y-x.y,g.x-x.x),b=Math.sin(n*4+v*2.1)*3,R=Math.hypot(g.x-x.x,g.y-x.y);i.position.set(g.x-Math.cos(S)*12*m,g.z+b,g.y-Math.sin(S)*12*m),i.rotation.set(.55+Math.sin(n*5+v)*.35,-S,Math.sin(n*4+v*2.1)*.12,"YXZ"),i.scale.setScalar(m*1.15),i.updateMatrix(),this.blades.setMatrixAt(r,i.matrix),i.position.set(x.x,g.z+b,x.y),i.rotation.set(0,-S,0),i.scale.set(R,1,R),i.updateMatrix(),this.bladeTrails.setMatrixAt(r++,i.matrix)})}else if(p instanceof kc)for(const m of p.positions){if(o>=nl)break;i.position.set(m.x,m.z,m.y),i.rotation.set(n*2,n*3,0),i.scale.setScalar((.85+Math.sin(n*8+o)*.15)*x.areaMult),i.updateMatrix(),this.wispBodies.setMatrixAt(o,i.matrix),i.scale.multiplyScalar(1+Math.sin(n*5+o)*.2),i.updateMatrix(),this.wispHalos.setMatrixAt(o++,i.matrix),Math.random()<e*9&&this.sparks.emit(m.x,m.y,m.z,(Math.random()-.5)*24,(Math.random()-.5)*24,-18,1.7,.6,this.wispMote)}else if(p instanceof la)for(const m of p.runes){if(c>=mu)break;const g=m.t>=l.armTime,v=3+8*(m.t/l.lifetime),S=.5+.5*Math.sin(n*v*Math.PI);i.position.set(m.x,m.z+1.5,m.y),i.rotation.set(0,n*.8+c,0),i.scale.setScalar(l.triggerRadius*x.areaMult/18),i.updateMatrix(),this.runes.setMatrixAt(c,i.matrix),h.set(Sn.mine.color).multiplyScalar(g?1+S*1.4:.5),this.runes.setColorAt(c++,h)}else p instanceof Uc&&p.active&&e>0&&this.emitFlames(p,e)}this.finish(this.blades,r),this.finish(this.bladeTrails,r),this.finish(this.wispBodies,o),this.finish(this.wispHalos,o),this.finish(this.runes,c),this.drawFlames(e);let u=0;for(const p of t.enemies){if(p.dead||p.phase!=="windup"||u>=64)continue;const x=ve[p.kind].charge;if(!x)continue;const m=x.dashSpeed*(p.speed/ve[p.kind].speed)*x.dashTime;i.position.set(p.x,p.z+1.5,p.y),i.rotation.set(0,Math.atan2(p.dirX,p.dirY),0),i.scale.set(p.r*1.8,1,m),i.updateMatrix(),this.telegraphs.setMatrixAt(u++,i.matrix)}this.telegraphs.material.opacity=.25+.2*(.5+.5*Math.sin(n*18)),this.finish(this.telegraphs,u);const f=t.player,d=f.stacks("heat_death")>0;this.heatRing.visible=d,d&&(this.heatRing.position.set(f.x,t.floorZ+2,f.y),this.heatRing.scale.setScalar(Z.items.effects.heatDeath.radius),this.heatRing.material.opacity=.25+Math.sin(n*5)*.08),this.drawBlasts(t),this.drawBeams(t),this.sparks.draw(e)}fresh(t){return this.seen.has(t)?!1:(this.seen.add(t),!0)}drawHits(t,e){const n=t.focusOf(t.local).player,i=new Map;let a=0,r=0;const o=c=>{const l=n.x-c.x,h=n.y-c.y,u=Math.hypot(l,h)||1;return{x:l/u,y:h/u}};if(!(e<=0)){for(const c of t.enemies)if(!c.dead&&(i.set(c.id,{x:c.x,y:c.y,z:c.z,r:c.r,color:ve[c.kind].color}),c.flash>Z.feel.hitFlashTime-e*1.01&&a<14)){a++;const l=o(c);this.sparks.burst(c.x+l.x*c.r*.8,c.y+l.y*c.r*.8,c.z+c.r,3,{color:this.spark,speed:190,up:130,size:2.6,life:.22,gravity:400})}for(const[c,l]of this.bodies){if(i.has(c)||r>=16||(l.x-n.x)**2+(l.y-n.y)**2>1500**2)continue;r++;const h=new gt(l.color).multiplyScalar(.75);this.sparks.burst(l.x,l.y,l.z+l.r*.8,7,{color:h,speed:210,up:260,size:l.r*.2,life:.55,gravity:850,solid:!0,spread:l.r*.6}),this.sparks.burst(l.x,l.y,l.z+l.r*.8,3,{color:h.clone().multiplyScalar(1.5),speed:90,up:80,size:l.r*.3,life:.3,spread:l.r*.4})}this.bodies=i}}drawWaves(t){const e=Z.weapons.pulse;for(;this.waves.length<t.rings.length;){const n=new Ee(Dr(new Jn(.55,1,64,1).rotateX(-Math.PI/2),(a,r,o)=>Math.hypot(a,o)>.8?1:0),new Jt({color:Me("#ffb765",1.1),vertexColors:!0,transparent:!0,side:we,depthWrite:!1,blending:an})),i=new Ee(Dr(new Qt(1.03,.96,1,48,1,!0).translate(0,.5,0),(a,r)=>r>.5?0:1),new Jt({color:Me("#d99a58",.9),vertexColors:!0,transparent:!0,side:we,depthWrite:!1,blending:an}));this.scene.add(n,i),this.waves.push({flat:n,wall:i})}this.waves.forEach(({flat:n,wall:i},a)=>{const r=t.rings[a];if(n.visible=i.visible=!!r,!r)return;const o=Math.min(1,r.age/e.expandTime),c=Math.max(1,r.maxR*(1-(1-o)**1.7)),l=r.age<e.expandTime?1:Math.max(0,1-(r.age-e.expandTime)/e.fadeTime);if(n.position.set(r.x,r.z+3,r.y),n.scale.set(c,1,c),n.material.opacity=l*.8,i.position.set(r.x,r.z,r.y),i.scale.set(c,12+40*Math.sin(Math.min(1,o*1.1)*Math.PI*.8),c),i.material.opacity=l*.7,this.fresh(r)){this.sparks.burst(r.x,r.y,r.z+3,26,{color:this.dust,speed:60,up:330,size:5,life:.65,gravity:950,solid:!0,spread:r.maxR*.9});for(let h=0;h<18;h++){const u=h/18*Math.PI*2,f=r.maxR/e.expandTime/1.3;this.sparks.emit(r.x+Math.cos(u)*20,r.y+Math.sin(u)*20,r.z+8,Math.cos(u)*f,Math.sin(u)*f,50,6,.4,this.dust,60,!0)}}})}drawBolts(t){const e=this.dummy;let n=0;const i=(r,o,c,l,h,u,f)=>{const d=Math.hypot(l-r,h-o,u-c);n>=sl||d<.01||(e.position.set(r,o,c),Ir.set((l-r)/d,(h-o)/d,(u-c)/d),e.quaternion.setFromUnitVectors(du,Ir),e.scale.set(f,f,d),e.updateMatrix(),this.bolts.setMatrixAt(n,e.matrix),e.scale.set(f*4.5,f*4.5,d),e.updateMatrix(),this.boltHalos.setMatrixAt(n++,e.matrix))},a=r=>(Math.random()-.5)*r;for(const r of t.bolts){const o=r.points,c=r.size*(1.25-r.age/.16*.9);if(this.fresh(r))for(let l=3;l+2<o.length;l+=3)this.sparks.burst(o[l],o[l+1],o[l+2],6,{color:this.boltSpark,speed:260,up:220,size:2.8,life:.3,gravity:500});for(let l=0;l+5<o.length;l+=3){const[h,u,f,d,p,x]=o.slice(l,l+6),m=7;let g=h,v=f,S=u;for(let b=1;b<=m;b++){const R=b/m,T=b===m?0:24,M=h+(d-h)*R+a(T),y=f+(x-f)*R+a(T),N=u+(p-u)*R+a(T);if(i(g,v,S,M,y,N,3*c),b<m&&Math.random()<.35){const[I,E,P]=[M+a(44),y+a(34),N+a(44)];i(M,y,N,I,E,P,1.6*c),i(I,E,P,I+a(30),E+a(26),P+a(30),.9*c)}g=M,v=y,S=N}}}this.finish(this.bolts,n),this.finish(this.boltHalos,n)}drawSlashes(t){for(;this.slashes.length<t.slashes.length;){const n=Dr(new Jn(.42,1,28,3,-1.9,1.9).rotateX(Math.PI/2),(a,r,o)=>{const c=Math.atan2(o,a)/-1.9;return Math.max(0,1-c)**1.5*((Math.hypot(a,o)-.42)/.58)**1.4}),i=new Ee(n,new Jt({color:Me(Sn.scythe.color,1.9),vertexColors:!0,transparent:!0,side:we,depthWrite:!1,blending:an}));this.scene.add(i),this.slashes.push(i)}this.slashes.forEach((n,i)=>{const a=t.slashes[i],r=a&&t.units.find(h=>h.id===a.unit);if(n.visible=!!r,!a||!r)return;const o=a.age/qf,c=1-(1-Math.min(1,o/.6))**2,l=a.angle+a.dir*a.half*(c*2-1);n.position.set(r.player.x,r.pz+26,r.player.y),n.rotation.set(0,-l,0),n.scale.set(a.r*1.05,1,a.r*1.05*a.dir),n.material.opacity=Math.min(1,(1-o)*2),o<.6&&Math.random()<.8&&this.sparks.emit(r.player.x+Math.cos(l)*a.r*.9,r.player.y+Math.sin(l)*a.r*.9,r.pz+26,-Math.sin(l)*a.dir*160,Math.cos(l)*a.dir*160,30,3,.35,this.soul)})}finish(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}emitFlames(t,e){const n=t.owner.player,i=Math.min(10,Math.ceil(e*300));for(let a=0;a<i&&this.flameList.length<pu;a++){const r=t.aim+(Math.random()-.5)*2*t.half*.85,o=.28+Math.random()*.12,c=t.range/o*(.75+Math.random()*.3);this.flameList.push({x:n.x+Math.cos(t.aim)*14,y:n.y+Math.sin(t.aim)*14,z:t.owner.pz+30,vx:Math.cos(r)*c,vy:Math.sin(r)*c,vz:(Math.random()-.3)*60,age:0,life:o})}}drawFlames(t){const e=this.dummy;let n=0;for(const i of this.flameList){i.age+=t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.vz+=40*t;const a=i.age/i.life;a>=1||(this.flameList[n]=i,e.position.set(i.x,i.z,i.y),e.rotation.set(i.age*7,i.age*5,0),e.scale.setScalar((2.5+a*7)*(1-a*.4)),e.updateMatrix(),this.flames.setMatrixAt(n,e.matrix),a<.4?this.flameColor.copy(this.flameHot).lerp(this.flameMid,a/.4):this.flameColor.copy(this.flameMid).lerp(this.flameEnd,(a-.4)/.6),this.flames.setColorAt(n,this.flameColor),n++)}this.flameList.length=n,this.finish(this.flames,n)}drawBlasts(t){for(;this.blasts.length<t.blasts.length;){const e=new Jt({transparent:!0,depthWrite:!1,side:we}),n=new Ee(new qa(1,20,10,0,Math.PI*2,0,Math.PI/2),e),i=new Ee(new Jn(.93,1,40).rotateX(-Math.PI/2).translate(0,.04,0),e);i.scale.set(1.25,1,1.25),n.add(i),this.scene.add(n),this.blasts.push(n)}this.blasts.forEach((e,n)=>{const i=t.blasts[n];if(e.visible=!!i,!i)return;const a=i.age/Wf,r=1-(1-Math.min(1,a*2.5))**3;e.position.set(i.x,i.z,i.y),e.scale.set(i.r*r,i.r*.55*r,i.r*r);const o=e.material,c=e_[i.kind];if(o.color.copy(c.dome),o.blending=c.additive?an:Ts,o.opacity=Math.max(0,1-a)*c.opacity,this.fresh(i)){const l=Math.min(2,i.r/110);this.sparks.burst(i.x,i.y,i.z+10,Math.round(c.sparks*l),{color:c.spark,speed:i.r*3.4,up:i.r*2.6,size:4.5,life:.5,gravity:500}),this.sparks.burst(i.x,i.y,i.z+6,Math.round(c.chips*l),{color:this.dust,speed:i.r*2,up:380,size:5,life:.7,gravity:950,solid:!0,spread:i.r*.4})}})}drawBeams(t){for(;this.beams.length<t.beams.length;){const e=new Qt(1,1,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,.5),n=new Ee(e,new Jt({color:Me(Sn.rail.color,1.9),transparent:!0,depthWrite:!1})),i=new Ee(e,new Jt({color:Me("#ffb53a",1),transparent:!0,opacity:.4,depthWrite:!1,blending:an,side:we}));i.scale.set(3.2,3.2,1),n.add(i),this.scene.add(n),this.beams.push(n)}this.beams.forEach((e,n)=>{const i=t.beams[n];if(e.visible=!!i,!i)return;const a=i.age/Xf,r=Math.hypot(i.x1-i.x0,i.y1-i.y0,i.z1-i.z0)||1;e.position.set(i.x0,i.z0,i.y0),Ir.set((i.x1-i.x0)/r,(i.z1-i.z0)/r,(i.y1-i.y0)/r),e.quaternion.setFromUnitVectors(du,Ir);const o=i.width*.6*Math.min(1,i.age/.04+.3)*(1-a)**1.4+.2;if(e.scale.set(o,o,r),e.children[0].material.opacity=.45*(1-a),this.fresh(i))for(let c=0;c<r/22;c++){const l=Math.random();this.sparks.emit(i.x0+(i.x1-i.x0)*l,i.y0+(i.y1-i.y0)*l,i.z0+(i.z1-i.z0)*l,(Math.random()-.5)*110,(Math.random()-.5)*110,40+Math.random()*110,3,.55,this.spark)}e.material.opacity=Math.min(1,(1-a)*1.4)})}}const gu=Z.gold.maxOnField;function ys(s,t,e,n){const i=new ci(s,t,e);return i.instanceMatrix.setUsage(Si),i.frustumCulled=!1,i.count=0,n.add(i),i}class i_{constructor(t){w(this,"dummy",new Ce);w(this,"chests");w(this,"beams");w(this,"coins");w(this,"crates");w(this,"crateBands");w(this,"powerups");w(this,"medkits");w(this,"color",new gt);const e=new Fe({vertexColors:!0,flatShading:!0}),n=Z.thirdPerson.loot.chestCount;this.chests=ys(Ov(),e,n,t),this.chests.setColorAt(0,this.color.set(1,1,1));const i=new Qt(9,16,520,10,1,!0).translate(0,260,0);this.beams=ys(i,new Jt({color:new gt("#e0b850"),transparent:!0,opacity:.09,depthWrite:!1,blending:an,side:we}),n,t),this.coins=ys(new Qt(6,6,1.6,10).rotateX(Math.PI/2),new Jt({color:new gt("#ffcf4a").multiplyScalar(1.25)}),gu,t),this.crates=ys(zv(),e,Z.crates.maxOnField+Z.thirdPerson.map.highGround.crates+4,t),this.crateBands=ys(Bv(),new Jt({vertexColors:!0}),Z.crates.maxOnField+Z.thirdPerson.map.highGround.crates+4,t),this.crateBands.setColorAt(0,this.color.set(1,1,1)),this.powerups=ys(new Oe(11,0),new Jt({color:16777215}),Z.powerups.maxOnField+4,t),this.powerups.setColorAt(0,this.color.set(1,1,1)),this.medkits=ys(Hv(),e,Z.medkit.maxOnField+4,t)}draw(t,e){const n=this.dummy,i=t.loot;let a=0;for(const l of i.chests){if(l.opened)continue;const h=l===i.nearChest;n.position.set(l.x,l.z+(h?2+Math.sin(e*6)*2:0),l.y),n.rotation.set(0,l.x*.013%(Math.PI*2),0),n.scale.setScalar(1),n.updateMatrix(),this.chests.setMatrixAt(a,n.matrix),this.chests.setColorAt(a,h?this.color.setScalar(1.35+Math.sin(e*6)*.15):this.color.setScalar(1)),n.position.set(l.x,l.z,l.y),n.rotation.set(0,e*.4,0),n.updateMatrix(),this.beams.setMatrixAt(a,n.matrix),a++}this.finish(this.chests,a),this.finish(this.beams,a);let r=0;for(const l of i.coins){if(r>=gu)break;n.position.set(l.x,l.z+7,l.y),n.rotation.set(0,e*5+l.x,0),n.scale.setScalar(Math.min(1.8,1+(l.value-1)*.1)),n.updateMatrix(),this.coins.setMatrixAt(r++,n.matrix)}this.finish(this.coins,r),r=0;for(const l of i.crates)n.position.set(l.x,l.z+Math.abs(Math.sin(e*2.5))*3,l.y),n.rotation.set(0,e*.8,0),n.scale.setScalar(1),n.updateMatrix(),this.crates.setMatrixAt(r,n.matrix),this.crateBands.setMatrixAt(r,n.matrix),this.crateBands.setColorAt(r++,this.color.set(Z.rarity.colors[l.floor]).multiplyScalar(1.6));this.finish(this.crates,r),this.finish(this.crateBands,r),r=0;const o=Z.powerups.blinkTime;for(const l of i.powerups){const h=l.life<o&&Math.floor(l.life*8)%2===0;n.position.set(l.x,l.z+26+Math.sin(e*3+l.x)*5,l.y),n.rotation.set(e*1.3,e*2,0),n.scale.setScalar(h?.001:1+Math.sin(e*6)*.08),n.updateMatrix(),this.powerups.setMatrixAt(r,n.matrix),this.powerups.setColorAt(r++,this.color.set(Da[l.kind].color).multiplyScalar(2))}this.finish(this.powerups,r),r=0;const c=Z.medkit.blinkTime;for(const l of i.medkits){const h=l.life<c&&Math.floor(l.life*8)%2===0;n.position.set(l.x,l.z+4+Math.sin(e*3+l.y)*3,l.y),n.rotation.set(0,e*1.2,0),n.scale.setScalar(h?.001:1),n.updateMatrix(),this.medkits.setMatrixAt(r++,n.matrix)}this.finish(this.medkits,r)}finish(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}const al=Z.thirdPerson.shrines,xu=.9,Mu=96;function Nr(s,t,e,n){const i=new ci(s,t,e);return i.instanceMatrix.setUsage(Si),i.frustumCulled=!1,i.count=0,n.add(i),i}class s_{constructor(t){w(this,"dummy",new Ce);w(this,"color",new gt);w(this,"pillars");w(this,"crystals");w(this,"bubbles");w(this,"rims");w(this,"arcs",[]);w(this,"arcGeo");this.scene=t;const e=al.count;this.pillars=Nr(Gv(),new Fe({vertexColors:!0,flatShading:!0}),e,t),this.crystals=Nr(new os(13,0).scale(1,1.6,1),new Jt({color:16777215}),e,t),this.crystals.setColorAt(0,this.color.set(1,1,1)),this.bubbles=Nr(new qa(1,32,16,0,Math.PI*2,0,Math.PI/2),new Jt({color:16777215,transparent:!0,opacity:.08,depthWrite:!1,blending:an,side:we}),e,t),this.bubbles.setColorAt(0,this.color.set(1,1,1)),this.rims=Nr(new Jn(.97,1,64).rotateX(-Math.PI/2),new Jt({color:16777215,transparent:!0,opacity:.5,depthWrite:!1,blending:an,side:we}),e,t),this.rims.setColorAt(0,this.color.set(1,1,1)),this.arcGeo=new Jn(.9,.96,Mu,1,Math.PI/2,-Math.PI*2).rotateX(-Math.PI/2)}ensureArcs(t){for(;this.arcs.length<t;){const e=new Ee(this.arcGeo.clone(),new Jt({color:16777215,transparent:!0,opacity:.6,depthWrite:!1,blending:an,side:we}));e.visible=!1,this.scene.add(e),this.arcs.push(e)}}draw(t,e){const n=this.dummy,i=t.shrines.list;this.ensureArcs(i.length);let a=0;i.forEach((r,o)=>{const c=r.color;n.position.set(r.x,r.z,r.y),n.rotation.set(0,r.x*.007%6.283,0),n.scale.setScalar(1),n.updateMatrix(),this.pillars.setMatrixAt(o,n.matrix);const l=r.done?0:Math.sin(e*2+o)*4;n.position.set(r.x,r.z+106+l,r.y),n.rotation.set(0,e*(r.done?.2:1+r.charge*4),0),n.scale.setScalar(r.done?.8:1+r.charge*.25),n.updateMatrix(),this.crystals.setMatrixAt(o,n.matrix),r.done?this.color.set("#4a4a52"):this.color.set(c).multiplyScalar(1.2+r.charge*1.6+Math.sin(e*3+o)*.15),this.crystals.setColorAt(o,this.color);const h=r.done&&r.doneAge<xu?r.doneAge/xu:-1;if(!r.done||h>=0){const f=al.radius*(h>=0?1+h*.6:1);n.position.set(r.x,r.z,r.y),n.rotation.set(0,0,0),n.scale.set(f,f*.75,f),n.updateMatrix(),this.bubbles.setMatrixAt(a,n.matrix);const d=t.shrines.inside===r,p=h>=0?1.4*(1-h):(d?.3:.45)+r.charge*.2;this.bubbles.setColorAt(a,this.color.set(c).multiplyScalar(p)),n.position.y=r.z+1.5,n.scale.set(f,1,f),n.updateMatrix(),this.rims.setMatrixAt(a,n.matrix),this.rims.setColorAt(a,this.color.set(c).multiplyScalar(h>=0?1.5*(1-h):d?1.1:.8)),a++}const u=this.arcs[o];u.visible=!r.done&&r.charge>.002,u.visible&&(u.position.set(r.x,r.z+2,r.y),u.scale.setScalar(al.radius),u.material.color.set(c).multiplyScalar(.9),u.geometry.setDrawRange(0,Math.ceil(r.charge*Mu)*6))});for(let r=i.length;r<this.arcs.length;r++)this.arcs[r].visible=!1;for(const r of[this.pillars,this.crystals])this.finish(r,i.length);this.finish(this.bubbles,a),this.finish(this.rims,a)}finish(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}const Ke=Z.thirdPerson.map.plateaus,Pt=Ke.cellSize,pe=Math.ceil(Vn/Pt),Jr=0,rn=1,es=2,Fc=3,as=4,_o=5;function Qs(s,t,e){return s===0?[t,e]:s===1?[-e,t]:s===2?[-t,-e]:[e,-t]}class a_{constructor(){w(this,"kind",new Uint8Array(pe*pe));w(this,"lo",new Float32Array(pe*pe));w(this,"hi",new Float32Array(pe*pe));w(this,"stone",new Uint8Array(pe*pe));w(this,"perch",new Uint8Array(pe*pe))}place(t,e,n,i){for(const a of t){const[r,o]=Qs(i,a.i+.5,a.j+.5),c=Math.floor(n+o)*pe+Math.floor(e+r);this.kind[c]=a.kind<es?a.kind:es+(a.kind-es+i)%4,this.lo[c]=a.lo,this.hi[c]=a.hi,this.stone[c]=a.stone?1:0,this.perch[c]=a.perch?1:0}}index(t,e){const n=Math.floor(t/Pt),i=Math.floor(e/Pt);return n<0||i<0||n>=pe||i>=pe?-1:i*pe+n}cellHeight(t,e,n){const i=this.kind[t];if(i===Jr)return 0;const a=this.lo[t];if(i===rn)return a;let r=i===es||i===as?e/Pt-t%pe:n/Pt-Math.floor(t/pe);return r=r<0?0:r>1?1:r,(i===as||i===_o)&&(r=1-r),a+(this.hi[t]-a)*r}at(t,e){const n=this.index(t,e);return n<0?0:this.cellHeight(n,t,e)}isPerch(t,e){const n=this.index(t,e);return n>=0&&this.perch[n]===1}ledge(t,e,n,i,a){let r=0;return this.around(t,e,n,(o,c,l)=>{o>r&&o<=i&&Math.abs(o-a(c,l))>1&&(r=o)}),r}above(t,e,n,i){let a=this.at(t,e)>i;return this.around(t,e,n,r=>{r>i&&(a=!0)}),a}around(t,e,n,i){const a=Math.max(0,Math.floor((t-n)/Pt)),r=Math.min(pe-1,Math.floor((t+n)/Pt)),o=Math.max(0,Math.floor((e-n)/Pt)),c=Math.min(pe-1,Math.floor((e+n)/Pt)),l=this.index(t,e);for(let h=o;h<=c;h++)for(let u=a;u<=r;u++){const f=h*pe+u;if(f===l||this.kind[f]===Jr)continue;const d=Math.max(u*Pt,Math.min(t,(u+1)*Pt)),p=Math.max(h*Pt,Math.min(e,(h+1)*Pt));(d-t)**2+(p-e)**2>=n*n||i(this.cellHeight(f,d,p),d,p)}}extend(t,e,n,i){const a=this.index(t,e);return a<0||this.kind[a]===Jr?0:this.cellHeight(a,n,i)}}const sc=s=>Math.max(1,Math.ceil(s/(Ke.rampSlope*Pt)));function r_(s,t,e){const n=(p,x)=>p+Math.floor(s()*(x-p+1)),i=Ke.levelHeight,a=Ke.rampWidth,r=t?n(9,10):n(Ke.size.min,Ke.size.max),o=t?n(6,7):n(Ke.size.min,Ke.size.max),c=i*(t?Ke.levels.min:n(Ke.levels.min,Ke.levels.max)),l=new Map,h=(p,x,m,g,v=g,S=!1)=>{l.set(`${p},${x}`,{i:p,j:x,kind:m,lo:g,hi:v,perch:S})};for(let p=0;p<o;p++)for(let x=0;x<r;x++)h(x,p,rn,c);for(const[p,x,m,g]of[[0,0,1,1],[r-1,0,-1,1],[0,o-1,1,-1],[r-1,o-1,-1,-1]])s()<.25||(l.delete(`${p},${x}`),s()<.4&&l.delete(s()<.5?`${p+m},${x}`:`${p},${x+g}`));const u=sc(c),f=Math.floor(r/2)-Math.floor(a/2);for(let p=0;p<a;p++)if(h(f+p,0,rn,c),c>i*2){for(let x=0;x<a;x++)h(f+x,-1-p,rn,c);for(let x=0;x<u;x++)h(f-u+x,-1-p,es,c*x/u,c*(x+1)/u)}else for(let x=0;x<u;x++)h(f+p,-u+x,Fc,c*x/u,c*(x+1)/u);if(t||s()<Ke.secondRampChance)for(let p=0;p<a;p++){h(f+p,o-1,rn,c);for(let x=0;x<u;x++)h(f+p,o+u-1-x,_o,c*x/u,c*(x+1)/u)}if(t){const p=i*(Ke.levels.max-Ke.levels.min),x=c+p,m=sc(p),g=Math.max(2,r-2-m);for(let v=1;v<o-1;v++)for(let S=1;S<=g;S++)h(S,v,rn,x);for(let v=0;v<Math.min(a,o-3);v++)for(let S=0;S<m;S++)h(g+m-S,1+v,as,c+p*S/m,c+p*(S+1)/m);h(1,o-2,rn,x+Ke.perchHeight,x+Ke.perchHeight,!0)}else s()<Ke.perchChance&&h(r-2,o-2,rn,c+Ke.perchHeight,c+Ke.perchHeight,!0);let d=null;if(e){const p=t?o-2:Math.floor(o/2)-(o>5?1:0);h(r-1,p,rn,c);const x=Z.thirdPerson.map.jumpPads.distance;d={x:r*Pt+x,y:(p+.5)*Pt,rise:c,distance:x}}return o_(l),{cells:[...l.values()],pad:d}}function o_(s){const t=(i,a,r)=>{if(i.kind===rn)return i.lo;const o=i.kind===es?a:i.kind===as?-a:i.kind===Fc?r:-r;return o>0?i.hi:o<0?i.lo:(i.lo+i.hi)/2},e=[...s.values()].filter(i=>i.kind!==rn&&i.lo===0),n=new Set(e);for(;e.length;){const i=e.pop();for(const[a,r]of[[1,0],[-1,0],[0,1],[0,-1]]){const o=s.get(`${i.i+a},${i.j+r}`);!o||n.has(o)||Math.abs(t(i,a,r)-t(o,-a,-r))>1||(n.add(o),e.push(o))}}for(const[i,a]of s)!a.perch&&!n.has(a)&&s.delete(i)}const ki=3,l_=17,c_=46,kr=6;function h_(s){const t=s.cliffs,e=s.stage.colors,n=[],i=[],a=new gt(e.grass),r=new gt(e.grassLight),o=new gt(e.grassDark),c=e.cliff.map(x=>new gt(x)),l=e.stone.map(x=>new gt(x)),h=new gt,u=(x,m,g)=>{const v=Math.sin(x*12.9898+m*78.233+g*37.719)*43758.5453;return v-Math.floor(v)},f=(x,m,g,v)=>{for(const S of[x,m,g,x,g,v])n.push(S[0],S[1],S[2]),i.push(h.r,h.g,h.b)},d=(x,m,g)=>{const v=s.patch(x/750,m/750),S=s.patch(x/160+91,m/160+37),b=Math.min(1,Math.max(0,.5+(v-.5)*1.8+(S-.5)*.6));b<.5?h.copy(o).lerp(a,b*2):h.copy(a).lerp(r,(b-.5)*2),h.offsetHSL(0,0,g*18e-5)};for(let x=0;x<pe;x++)for(let m=0;m<pe;m++){const g=x*pe+m,v=t.kind[g];if(v===Jr)continue;const S=m*Pt,b=x*Pt,R=t.stone[g]===1,T=(M,y)=>t.cellHeight(g,M,y);if(R&&v!==rn){const M=v===es||v===as,y=v===as||v===_o;for(let N=0;N<kr;N++){const I=N/kr*Pt,E=(N+1)/kr*Pt,P=(I+E)/2,k=M?T(S+P,b):T(S,b+P),L=(t.hi[g]-t.lo[g])/kr;h.copy(l[N%2?0:2]),M?f([S+I,k,b+Pt],[S+E,k,b+Pt],[S+E,k,b],[S+I,k,b]):f([S,k,b+E],[S+Pt,k,b+E],[S+Pt,k,b+I],[S,k,b+I]),h.multiplyScalar(.8);const U=y?E:I;M&&y?f([S+U,k-L,b+Pt],[S+U,k-L,b],[S+U,k,b],[S+U,k,b+Pt]):M?f([S+U,k-L,b],[S+U,k-L,b+Pt],[S+U,k,b+Pt],[S+U,k,b]):y?f([S,k-L,b+U],[S+Pt,k-L,b+U],[S+Pt,k,b+U],[S,k,b+U]):f([S+Pt,k-L,b+U],[S,k-L,b+U],[S,k,b+U],[S+Pt,k,b+U])}}else{const M=Pt/ki;for(let y=0;y<ki;y++)for(let N=0;N<ki;N++){const I=S+N*M,E=b+y*M;R?h.copy(l[Math.floor(u(I,E,1)*l.length)]):(d(I+M/2,E+M/2,T(I,E)),v!==rn&&h.lerp(r,.45)),f([I,T(I,E+M),E+M],[I+M,T(I+M,E+M),E+M],[I+M,T(I+M,E),E],[I,T(I,E),E])}}for(const[M,y]of[[1,0],[-1,0],[0,1],[0,-1]]){const N=m+M,I=x+y,E=N<0||I<0||N>=pe||I>=pe?-1:I*pe+N,P=M>0?S+Pt:y>0?S:y<0?S+Pt:S,k=M>0?b+Pt:M<0?b:y>0?b+Pt:b,L=y,U=-M,z=(V,K,et)=>[P+L*Pt*V+M*et,K,k+U*Pt*V+y*et],H=V=>T(P+L*Pt*V,k+U*Pt*V),q=V=>(E<0?0:t.cellHeight(E,P+L*Pt*V,k+U*Pt*V))-4;for(let V=0;V<ki;V++){const K=V/ki,et=(V+1)/ki,_t=H(K),Tt=H(et),j=Math.min(_t,q(K)),ht=Math.min(Tt,q(et));if(_t-j<4.5&&Tt-ht<4.5)continue;const St=Math.max(1,Math.ceil(Math.max(_t-j,Tt-ht)/c_)),Dt=(ot,Ht,Ae)=>R||Ht===0||Ht===St||ot===0||ot===ki?0:u(P+L*Pt*(ot/ki)+M,k+U*Pt*(ot/ki)+y,Math.round(Ae))*11-1;for(let ot=0;ot<St;ot++){const Ht=j+(_t-j)*ot/St,Ae=ht+(Tt-ht)*ot/St,Ut=j+(_t-j)*(ot+1)/St,he=ht+(Tt-ht)*(ot+1)/St,ue=u(P+V*7,k+ot*13,M+y*2),Yt=R?l:c;h.copy(Yt[R?Math.floor(ue*Yt.length):(ot+(ue>.7?1:0))%Yt.length]).offsetHSL(0,0,(ue-.5)*.05),f(z(K,Ht,Dt(V,ot,Ht)),z(et,Ae,Dt(V+1,ot,Ae)),z(et,he,Dt(V+1,ot+1,he)),z(K,Ut,Dt(V,ot+1,Ut)))}if(!R){d(P,k,_t),h.multiplyScalar(.85);const ot=l_*(.7+u(P+V*31,k,5)*.9);f(z(K,Math.max(j,_t-ot),3),z(et,Math.max(ht,Tt-ot),3),z(et,Tt,3),z(K,_t,3)),f(z(K,_t,3),z(et,Tt,3),z(et,Tt,0),z(K,_t,0))}}}}const p=new Xe;return p.setAttribute("position",new ae(n,3)),p.setAttribute("color",new ae(i,3)),p.computeVertexNormals(),p}function u_(){const s=[],t=[],e=(i,a,r,o)=>{const l=(i.index?i.toNonIndexed():i).attributes.position;for(let h=0;h<l.count;h++)s.push(l.getX(h),l.getY(h),l.getZ(h)),t.push(a,r,o)};e(new Qt(1.12,1.25,.12,12).translate(0,.06,0),.3,.31,.33),e(new Qt(.95,.95,.04,12).translate(0,.13,0),.1,.75,1.25);for(const i of[-.45,.1]){const a=new Xe;a.setAttribute("position",new ae([.45,.17,i,-.45,.17,i,0,.17,i+.45],3)),e(a,1.6,1.6,1.3)}const n=new Xe;return n.setAttribute("position",new ae(s,3)),n.setAttribute("color",new ae(t,3)),n}const li=(s,t,e,n=7)=>new Qt(s,t,e,n);function f_(){const s="#4f8a45",t="#66a355",e=(n,i,a,r,o)=>[_(li(o,o,a,6),s,n*a/2,i,0,0,0,Math.PI/2),_(li(o*.85,o,r,6),t,n*a,i+r/2-o,0),_(new Oe(o*.9,0),t,n*a,i+r-o,0)];return ge([_(li(.075,.09,.94,8),s,0,.47,0),_(new Oe(.078,1),t,0,.94,0),...[0,1,2,3].map(n=>_(D(.018,.9,.018),"#7fbb66",Math.cos(n*1.57+.4)*.08,.46,Math.sin(n*1.57+.4)*.08)),...e(1,.42,.2,.34,.05),...e(-1,.56,.17,.26,.045),_(new Oe(.035,0),"#ff6fa0",0,1,0)])}function d_(){const s=[];for(let t=0;t<6;t++)s.push(_(li(.034-t*.002,.042-t*.002,.16,6),t%2?"#8a6238":"#77532e",t*t*.004,.08+t*.15,0,0,0,-t*.03));for(let t=0;t<9;t++){const e=t/9*Math.PI*2,n=t%2?"#3f8a3a":"#57a546";for(const[i,a,r,o]of[[.13,.955,.24,.1],[.33,.89,.22,.55]]){const c=new on(.07,r,4).scale(1,1,.22).rotateX(Math.PI/2).rotateZ(0);s.push(_(c.rotateX(o).translate(0,a,i).rotateY(e),n,.1,0,0))}}for(let t=0;t<3;t++)s.push(_(new Oe(.026,0),"#5b3d24",.1+Math.cos(t*2.1)*.05,.9,Math.sin(t*2.1)*.05));return ge(s)}function p_(){const s=[_(li(.03,.062,.62,6),"#ffffff",0,.3,0,0,0,.05),_(li(.012,.03,.44,5),"#ffffff",-.045,.78,.02,.1,0,.12)],t=(e,n,i,a,r)=>{const o=new W(Math.cos(n)*Math.cos(a),Math.sin(a),Math.sin(n)*Math.cos(a)),c=li(r*.3,r,i,4).translate(0,i/2,0).applyQuaternion(new is().setFromUnitVectors(new W(0,1,0),o));s.push(_(c,"#ffffff",-.02,e,0));const l=o.clone().multiplyScalar(i*.7),h=new W(Math.cos(n+.9)*.5,.85,Math.sin(n+.9)*.5).normalize(),u=li(r*.12,r*.45,i*.6,3).translate(0,i*.3,0).applyQuaternion(new is().setFromUnitVectors(new W(0,1,0),h));s.push(_(u,"#ffffff",l.x-.02,e+l.y,l.z))};return t(.42,.3,.34,.6,.024),t(.5,2.5,.38,.5,.026),t(.58,4.4,.32,.7,.022),t(.7,1.4,.26,.6,.017),t(.76,3.4,.24,.8,.016),t(.84,5.4,.2,.9,.013),ge(s)}function m_(){return ge([_(new on(.26,1,5),"#ffffff",0,.5,0,0,0,.04),_(new on(.17,.62,5),"#e2e2e2",.19,.3,.06,.05,1,-.16),_(new on(.15,.48,4),"#d0d0d0",-.16,.23,.1,.12,2,.2)])}function g_(){const s="#ffffff",t=_(D(1.15,.12,2.2),"#c4c4c4",0,.06,0);return[ge([t.clone(),_(D(1,.72,1),s,0,.36,0),_(li(.5,.5,1,10).rotateX(Math.PI/2).scale(1,.56,1),s,0,.72,0),_(D(.6,.06,1.06),"#6a6a6a",0,.62,0),_(D(.45,.05,1.06),"#6a6a6a",0,.5,0)]),ge([t.clone(),_(D(.28,1,.9),s,0,.5,0),_(D(1,.22,.9),s,0,.68,0)]),ge([t,_(D(1,.5,1),s,0,.25,0),_(D(.5,.4,1),s,-.24,.62,0,0,0,.16)])]}function x_(){return ge([_(D(1.1,.08,1.1),"#bdbdbd",0,.04,0),_(D(.9,.78,.9),"#ffffff",0,.42,0),_(D(1.08,.09,1.08),"#d6d6d6",0,.84,0),_(D(.94,.12,.94),"#a8a8a8",0,.94,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([t,e])=>_(li(.055,.065,.76,7),"#e8e8e8",t*.47,.43,e*.47)),_(D(.4,.58,.04),"#4a4a4a",0,.36,.45),Nt(_(D(.3,.5,.04),"#3fe0c0",0,.33,.462),2.4),...[-.07,.07].map(t=>_(D(.025,.5,.04),"#222222",t,.33,.475))])}function M_(){return ge([_(D(.9,.7,1),"#7a5238",0,.35,0),_(D(1,.22,1.02),"#5e3d29",.08,.86,.02,0,.16,0),_(D(.14,.06,.55),"#d8c58a",.08,1,0,0,.16,0),_(D(.5,.06,.12),"#d8c58a",.06,1,-.14,0,.16,0)])}function v_(){return ge([_(li(1.6,2.4,84,5),"#23242c",0,42,0),_(D(20,2.4,2.4),"#23242c",8,84,0),_(D(1.2,8,1.2),"#23242c",16,79,0),Nt(_(D(11,14,11),"#7dffc4",16,69,0),4.2),_(new on(8,5,4),"#23242c",16,77,0,0,Math.PI/4,0),_(D(9.5,1.6,9.5),"#23242c",16,63,0)])}const vu=Z.thirdPerson.map,wa=Vn,Ea=Mo,Ur=32,__=120,xi=s=>new gt(s);function Rn(s,t,e){const n=new ci(s,t,Math.max(1,e));return n.count=0,n.frustumCulled=!1,n}function y_(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new po(s)}class b_{constructor(t){w(this,"group",new oi);w(this,"dummy",new Ce);w(this,"color",new gt);w(this,"C");this.map=t,this.C=t.stage.colors,this.addLights(),this.addGround(),this.addCliffs(),this.addTrees(),this.addSpecials(),this.addRocksAndRuins(),this.addDecor(),this.addShadows()}update(t,e){ro.uPlayer.value.copy(t),ro.uCam.value.copy(e)}addLights(){const t=this.map.stage.look;this.group.add(new uf(t.above,t.below,t.fill));const e=new df(t.sun,t.sunPower);e.position.set(-.45,1,-.3),this.group.add(e)}addGround(){const t=this.map,e=Math.ceil(wa/Ur),n=Math.ceil(Ea/Ur),i=(e+1)*(n+1),a=new Float32Array(i*3),r=new Float32Array(i*3),o=xi(this.C.grass),c=xi(this.C.grassLight),l=xi(this.C.grassDark),h=xi(this.C.stoneFloor),u=xi(this.C.forestFloor),f=xi("#6f9a4e"),d=new gt(2.6,.55,.08),p=t.stage.map.arena,x=new gt;let m=0;for(let R=0;R<=n;R++)for(let T=0;T<=e;T++){const M=Math.min(wa,T*Ur),y=Math.min(Ea,R*Ur),N=t.hillHeight(M,y);a[m*3]=M,a[m*3+1]=N,a[m*3+2]=y;const I=t.patch(M/750,y/750),E=t.patch(M/160+91,y/160+37),P=Math.min(1,Math.max(0,.5+(I-.5)*1.8+(E-.5)*.6));P<.5?x.copy(l).lerp(o,P*2):x.copy(o).lerp(c,(P-.5)*2),x.offsetHSL(0,0,N/vu.hills.levelHeight*.011),Math.max(t.cliffs.at(M-34,y),t.cliffs.at(M+34,y),t.cliffs.at(M,y-34),t.cliffs.at(M,y+34))>40&&x.multiplyScalar(.72);for(const U of t.ruins){const z=Math.max(Math.abs(M-U.x)-U.hw,0),H=Math.max(Math.abs(y-U.y)-U.hd,0),q=Math.hypot(z,H);if(q<50){const V=(1-q/50)*(E>.35?.85:.45);x.lerp(h,V)}}const L=t.beyond(M,y);L>-40&&x.lerp(u,Math.min(1,(L+40)/120));for(const U of t.pools){const z=Math.hypot(M-U.x,y-U.y)-U.r;z<90&&x.lerp(f,Math.min(1,1-z/90)*.75)}if(p>0&&L<1400){const U=Math.abs(t.patch(M/420+11,y/420+5)-.5)+Math.abs(E-.5)*.05,z=.02+.035*Math.max(0,Math.min(1,(L+900)/900));U<z&&Math.hypot(M-wa/2,y-Ea/2)>260&&x.lerp(d,1-U/z)}r[m*3]=x.r,r[m*3+1]=x.g,r[m*3+2]=x.b,m++}const g=[];for(let R=0;R<n;R++)for(let T=0;T<e;T++){const M=R*(e+1)+T,y=M+1,N=M+e+1,I=N+1;g.push(M,N,y,y,N,I)}const v=new Xe;v.setAttribute("position",new wn(a,3)),v.setAttribute("color",new wn(r,3)),v.setIndex(g),v.computeVertexNormals();const S=new Ee(v,new Fe({vertexColors:!0}));this.group.add(S);const b=new Ee(new ls(wa*3,Ea*3),new Fe({color:u}));b.rotation.x=-Math.PI/2,b.position.set(wa/2,-2,Ea/2),this.group.add(b)}addCliffs(){const t=new Fe({vertexColors:!0,flatShading:!0});this.group.add(new Ee(h_(this.map),t));const e=Rn(u_(),new Jt({vertexColors:!0}),this.map.pads.length),n=this.dummy;for(const i of this.map.pads)n.position.set(i.x,i.z,i.y),n.rotation.set(0,Math.atan2(i.dx,i.dy),0),n.scale.setScalar(vu.jumpPads.radius),n.updateMatrix(),e.setMatrixAt(e.count++,n.matrix);this.group.add(e)}fadingMaterial(t=!1){const e=new Fe({flatShading:!0,vertexColors:t});return e.onBeforeCompile=n=>{Tf(n,__)},e}addTrees(){const t=this.map,e=t.stage.map.flora,n=[...t.obstacles.filter(h=>h.kind==="tree").map(h=>({x:h.x,y:h.y,base:h.base,height:h.top-h.base,canopy:h.canopy,shade:h.shade,trunkR:h.r,palm:h.palm===!0,edge:!1})),...t.forest.map(h=>({x:h.x,y:h.y,base:h.base,height:h.height,canopy:h.canopy,shade:h.shade,trunkR:11,palm:!1,edge:!0}))],i=this.dummy;if(e!=="pine"){const h=e==="cactus"||t.stage.map.arena>0;[[e==="cactus"?f_():p_(),n.filter(f=>!f.palm&&!(f.edge&&h)),e!=="cactus"],[d_(),n.filter(f=>f.palm),!1],[m_(),h?n.filter(f=>f.edge):[],!0]].forEach(([f,d,p],x)=>{const m=Rn(f,this.fadingMaterial(!0),d.length),g=x===2?1.35:1;d.forEach((v,S)=>{const b=S*.618%1-.5;i.position.set(v.x,v.base-6,v.y),i.rotation.set(b*.08,S*2.4,0),i.scale.set(v.height*g,v.height*(x===2?.9+b*.5:1),v.height*g),i.updateMatrix(),m.setMatrixAt(m.count,i.matrix),p?this.color.set(x===2?this.C.pine[v.shade%this.C.pine.length]:this.C.trunk).offsetHSL(0,0,b*.05):this.color.setRGB(1,1,1).multiplyScalar(1+b*.25),m.setColorAt(m.count++,this.color)}),this.group.add(m)});return}const a=new Qt(.7,1,1,6);a.translate(0,.5,0);const r=Rn(a,new Fe({color:xi(this.C.trunk),flatShading:!0}),n.length),o=new on(1,1,7);o.translate(0,.5,0);const c=Rn(o,this.fadingMaterial(),n.length*4),l=[[.2,.38,1],[.38,.34,.8],[.55,.3,.6],[.72,.28,.38]];n.forEach((h,u)=>{i.position.set(h.x,h.base-6,h.y),i.rotation.set(0,0,0),i.scale.set(h.trunkR*.8,h.height*.4+6,h.trunkR*.8),i.updateMatrix(),r.setMatrixAt(r.count++,i.matrix);const f=u*.618%1-.5;for(const[d,p,x]of l)i.position.set(h.x,h.base+h.height*d,h.y),i.rotation.set(0,u*1.3+d*4,0),i.scale.set(h.canopy*x,h.height*p,h.canopy*x),i.updateMatrix(),c.setMatrixAt(c.count,i.matrix),this.color.set(this.C.pine[h.shade%this.C.pine.length]).offsetHSL(0,0,f*.05+d*.03),c.setColorAt(c.count++,this.color)}),this.group.add(r,c)}addSpecials(){const t=this.map,e=this.dummy;if(t.pools.length>0){const a=Rn(new Ps(1,40).rotateX(-Math.PI/2),new Fe({color:"#3fb6c4",emissive:"#0f5566",emissiveIntensity:.7}),t.pools.length*2),r=Rn(new Jn(.93,1.01,40).rotateX(-Math.PI/2),new Jt({color:"#c8f4ee",transparent:!0,opacity:.6}),t.pools.length);for(const o of t.pools)e.rotation.set(0,o.x,0),e.position.set(o.x,t.terrainHeight(o.x,o.y)+2.5,o.y),e.scale.set(o.r,1,o.r),e.updateMatrix(),a.setMatrixAt(a.count++,e.matrix),e.position.y+=.6,e.updateMatrix(),r.setMatrixAt(r.count++,e.matrix);this.group.add(a,r)}const n=(a,r,o,c)=>{if(r.length===0)return;const l=Rn(a,new Fe({flatShading:!0,vertexColors:!0}),r.length);r.forEach((h,u)=>{const f=c&&h.hy>h.hx,d=h.kind==="grave"?(u*.618%1-.5)*.14:0;e.position.set(h.x,h.base-3,h.y),e.rotation.set(d,f?Math.PI/2:0,d*.7,"YXZ"),e.scale.set((f?h.hy:h.hx)*2,h.top-h.base+3,(f?h.hx:h.hy)*2),e.updateMatrix(),l.setMatrixAt(l.count,e.matrix),o?this.color.set(this.C.stone[h.shade%this.C.stone.length]).offsetHSL(0,0,d*.4):this.color.setRGB(1,1,1),l.setColorAt(l.count++,this.color)}),this.group.add(l)},i=t.obstacles.filter(a=>a.kind==="grave");if(g_().forEach((a,r)=>n(a,i.filter(o=>o.shade%3===r),!0,!0)),n(x_(),t.obstacles.filter(a=>a.kind==="crypt"),!0,!0),n(M_(),t.obstacles.filter(a=>a.kind==="coffin"),!1,!1),t.lamps.length>0){const a=Rn(v_(),new Fe({vertexColors:!0,flatShading:!0}),t.lamps.length);t.lamps.forEach((r,o)=>{e.position.set(r.x,r.z-2,r.y),e.rotation.set(.05,o*2.1,0),e.scale.setScalar(1.15),e.updateMatrix(),a.setMatrixAt(a.count++,e.matrix)}),this.group.add(a)}}addRocksAndRuins(){const t=this.map,e=this.dummy,n=(m,g)=>this.color.set(this.C.stone[m%this.C.stone.length]).offsetHSL(0,0,(g-.5)*.08),i=t.obstacles.filter(m=>m.kind==="boulder"),a=new ss(1,0),r=Rn(a,new Fe({flatShading:!0}),i.length+t.pebbles.length),o=(m,g,v,S,b,R,T)=>{e.position.set(m,g+b*.38,v),e.rotation.set(T*3,T*11,T*5),e.scale.set(S*1.08,b*.62,S),e.updateMatrix(),r.setMatrixAt(r.count,e.matrix),r.setColorAt(r.count++,n(R,T))};i.forEach((m,g)=>o(m.x,m.base,m.y,m.r,m.top-m.base,m.shade,g*.618%1)),t.pebbles.forEach((m,g)=>o(m.x,m.z-m.size*.3,m.y,m.size,m.size*1.3,m.shade,g*.377%1));const c=t.obstacles.filter(m=>m.r===0&&m.kind!=="grave"&&m.kind!=="crypt"&&m.kind!=="coffin"),l=t.obstacles.filter(m=>m.kind==="pillar"),h=new rs(1,1,1);h.translate(0,.5,0);const u=new Fe({flatShading:!0}),f=Rn(h,u,c.length);c.forEach((m,g)=>{if(m.kind==="column")return;const v=m.kind==="lintel"&&!m.raised,S=m.kind==="lintel"&&!v?0:8;e.position.set(m.x,m.base-S,m.y),e.rotation.set(0,v?.04:0,v?.05:0),e.scale.set(m.hx*2,m.top-m.base+S,m.hy*2),e.updateMatrix(),f.setMatrixAt(f.count,e.matrix),f.setColorAt(f.count++,n(m.shade,g*.618%1))});const d=new Qt(1,1,1,9);d.translate(0,.5,0);const p=c.filter(m=>m.kind==="column"),x=Rn(d,u,l.length*2+p.length);l.forEach((m,g)=>{e.rotation.set(0,0,0),e.position.set(m.x,m.base-6,m.y),e.scale.set(m.r,m.top-m.base+6,m.r),e.updateMatrix(),x.setMatrixAt(x.count,e.matrix),x.setColorAt(x.count++,n(m.shade,g*.618%1)),e.scale.set(m.r*1.35,16,m.r*1.35),e.updateMatrix(),x.setMatrixAt(x.count,e.matrix),x.setColorAt(x.count++,n(m.shade+1,.4))}),p.forEach(m=>{const g=m.hx>m.hy,v=Math.max(m.hx,m.hy)*2,S=Math.min(m.hx,m.hy);e.position.set(m.x-(g?v/2:0),m.base+S*.9,m.y-(g?0:v/2)),e.rotation.set(g?0:Math.PI/2,0,g?-Math.PI/2:0),e.scale.set(S,v,S),e.updateMatrix(),x.setMatrixAt(x.count,e.matrix),x.setColorAt(x.count++,n(m.shade,.5))}),this.group.add(r,f,x)}addDecor(){const t=this.map,e=this.dummy,n=new os(1,0),i=Rn(n,new Fe({flatShading:!0}),t.flowers.length);t.flowers.forEach((l,h)=>{e.position.set(l.x,l.z+6+h%3,l.y),e.rotation.set(0,h,0),e.scale.set(l.size,l.size*.7,l.size),e.updateMatrix(),i.setMatrixAt(i.count,e.matrix),i.setColorAt(i.count++,this.color.set(this.C.flowers[l.shade%this.C.flowers.length]))});const a=[];for(let l=0;l<5;l++){const h=l/5*Math.PI*2,u=.35,f=Math.cos(h)*.25,d=Math.sin(h)*.25,p=-Math.sin(h)*.12,x=Math.cos(h)*.12,m=.8+l%2*.35;a.push(f-p,0,d-x,f+p,0,d+x,f+Math.cos(h)*u,m,d+Math.sin(h)*u)}const r=new Xe;r.setAttribute("position",new ae(a,3)),r.setAttribute("normal",new ae(a.map((l,h)=>h%3===1?1:0),3));const o=Rn(r,new Fe({side:we}),t.tufts.length),c=[xi(this.C.grassDark),xi(this.C.grass),xi(this.C.grassLight)];t.tufts.forEach((l,h)=>{e.position.set(l.x,l.z-1,l.y),e.rotation.set(0,h*1.7,0),e.scale.set(l.size,l.size*1.1,l.size),e.updateMatrix(),o.setMatrixAt(o.count,e.matrix),o.setColorAt(o.count++,this.color.copy(c[l.shade%3]).offsetHSL(.01,.05,-.04))}),this.group.add(i,o)}addShadows(){const t=this.map,e=this.dummy,n=new Ps(1,20);n.rotateX(-Math.PI/2);const i=new Jt({color:t.stage.look.shade,alphaMap:y_(),transparent:!0,opacity:.38,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),a=Rn(n,i,t.obstacles.length+t.forest.length),r=.25,o=.15,c=(l,h,u,f,d)=>{const p=l+r*d,x=h+o*d;e.position.set(p,t.terrainHeight(p,x)+1.5,x),e.rotation.set(0,0,0),e.scale.set(u,1,f),e.updateMatrix(),a.setMatrixAt(a.count++,e.matrix)};for(const l of t.obstacles)l.raised||(l.kind==="tree"?c(l.x,l.y,l.canopy*1.1,l.canopy*1.1,l.trunk):l.r>0?c(l.x,l.y,l.r*1.5,l.r*1.5,(l.top-l.base)*.3):c(l.x,l.y,l.hx+18,l.hy+18,(l.top-l.base)*.3));for(const l of t.forest)c(l.x,l.y,l.canopy,l.canopy,40);this.group.add(a)}}const un=Math.PI/2,zn="#e6dac0",Ye="#160404",wt=(s,t,e=4)=>new on(s,t,e),jt=(s,t=1,e=1,n=1)=>new Oe(s,0).scale(t,e,n),Re=s=>[...s(-1),...s(1)];function Ze(s,t,e,n,i,a,r=zn){const o=[];for(let c=0;c<s;c++){const l=s===1?0:c/(s-1)-.5,h=i*(Math.abs(l)>.3?1.25:.85);o.push(_(wt(t/s/1.7,h),r,l*t,e+(a?-h/2:h/2),n,a?Math.PI:0))}return o}const On=(s,t,e,n,i,a,r=2.6)=>Re(o=>[Nt(_(D(n,i,1.4),a,o*s,t,e,0,0,o*.42),r)]),rl=(s,t,e,n,i,a,r)=>ke([_(D(e*.62,i,i),a,s*e*.42,n*.82,t,0,0,s*.55),_(wt(i*.8,n*1.08),a,s*e*.86,n*.5,t*1.15,Math.PI,0,s*.28)],n*.6,t,.4,r),S_={runner:10,tank:20,swarm:7,charger:13,bomber:12,splitter:17,splitling:8,phantom:11,hive:22,mite:6,boss:40,mummy:10,skeleton:10,reaper:11,pharaoh:40,lich:40,hollowking:46},ac=s=>ve[s].model??s;function w_(s,t){var o;const e=ac(s),n=ge([...(_u[e]??_u.runner)(),...((o=ol[s])==null?void 0:o.call(ol))??[]]),i=t/(S_[e]??10),a=ve[s].tint;if(a){const c=n.attributes.color;for(let l=0;l<c.count;l++)Math.max(c.getX(l),c.getY(l),c.getZ(l))<=1&&c.setXYZ(l,Math.min(1,c.getX(l)*a[0]),Math.min(1,c.getY(l)*a[1]),Math.min(1,c.getZ(l)*a[2]))}n.scale(i,i,i);const r=n.attributes.limb;for(let c=0;c<r.count;c++)r.setXY(c,r.getX(c)*i,r.getY(c)*i);return n}const ta=(s,t,e,n,i,a=8)=>[_(new Qt(e,e*.95,n*.45,a,1),i,0,s,t),...Array.from({length:a},(r,o)=>{const c=o/a*Math.PI*2;return _(wt(e*.26,n),i,Math.cos(c)*e*.92,s+n*.6,t+Math.sin(c)*e*.92)})],ol={goretusk:()=>[...Re(s=>[_(wt(2.8,20,5),"#fff6de",s*10,24,32,.5,0,s*.25),_(wt(3,16),"#7a1a14",s*10,33,-2,-.4,0,-s*.6)]),...[[31,6],[31,-3],[28,-11]].map(([s,t])=>Nt(_(wt(1.6,14),"#ff3a14",0,s+5,t,-.55),1.6))],broodqueen:()=>[...ta(33,14,6,9,"#e8c04a",7)],scarabking:()=>[...ta(12,8,3.2,5,"#ffd24a",7),Nt(_(jt(2.6,1,.5,1.2),"#3affd0",0,12.4,-2),2)],colossus:()=>[...Re(s=>[_(D(4,14,3),"#d8b04a",s*12,55,10),_(D(5,5,22),"#d8b04a",s*9,60,2)]),_(D(20,4,18),"#d8b04a",0,60,8)],dreadwraith:()=>[...ta(57,1,7.5,9,"#b48cff",7)],bonetyrant:()=>[...ta(44,1,6.4,7,"#d8a83a",7),...Re(s=>[_(jt(5.4,1.2,.8,1),"#4a4552",s*10,31,0),_(wt(1.7,9),"#2a2630",s*13,36,0,0,0,-s*.6)])]},_u={runner:()=>[_(jt(8,1,1.05,.9),"#5a1414",0,14,-2,.3),...[[21,-7],[16,-10],[10,-10]].map(([s,t])=>_(wt(1.7,7),"#1c0808",0,s,t,-1.9)),_(D(14,8,11),"#8a1d18",0,26,4),_(D(15,3,4),"#3a0c0c",0,29,8.6,.25),_(D(11,6,4),Ye,0,21,7),_(D(12,2.6,10),"#5a1212",0,16.8,6.5,.32),...Ze(5,11,22.6,9.4,4,!0),...Ze(4,10,16.5,10.6,3.4,!1),...On(3.6,26.4,9.9,4.6,2.3,"#ff7a10",3),...Re(s=>[_(wt(2.7,10,5),zn,s*6.4,33,3,.1,0,-s*.7),_(wt(1.8,9,5),"#b8a888",s*9.4,39.5,1.5,-.35,0,-s*.1),...ke([_(D(3.4,9,3.4),"#6a1815",s*9.5,17,2,.5,0,s*.3),_(D(3,3,11),"#4a1010",s*11,14,8),...[-1.8,0,1.8].map(t=>_(wt(.9,6),zn,s*11+t,14,16,un))],20,1,.55,s>0?0:Math.PI),...ke([_(D(4.4,9,5),"#4a1010",s*4.2,5,-2),_(D(5,2.6,8.5),"#2a0808",s*4.2,1.3,1)],10,-2,.75,s>0?Math.PI:0)]),_(wt(1.6,12),"#4a1010",0,9,-13,-2)],tank:()=>[_(D(32,24,24),"#3f3b39",0,34,0,.12),_(D(24,12,19),"#2e2b2a",0,20,0),...[[-6,36,.5,15],[2,30,-.6,12],[8,38,.3,13],[-2,41,-1.2,11]].map(([s,t,e,n])=>Nt(_(D(1.8,n,1.4),"#ff4a0c",s,t,12.8,.12,0,e),2.4)),...Re(s=>[_(new ss(9.5,0),"#4a4543",s*19,45,-1),_(wt(3.6,14),"#26221f",s*21,55,-2,-.15,0,-s*.45),_(wt(2.8,11),"#26221f",s*13,55,-6,-.5,0,-s*.15),...ke([_(D(10,20,11),"#3a3634",s*24,33,3,-.15,0,s*.12),Nt(_(D(1.5,13,1.4),"#ff4a0c",s*24,33,9.4,0,0,s*.4),2.2),_(new ss(9,0),"#4d4845",s*26,17,6),...[-4,0,4].map(t=>_(wt(1.9,7),"#1f1b19",s*26+t,16,15,un))],44,0,.45,s>0?0:Math.PI),...ke([_(D(11.5,15,13),"#35312f",s*8.5,7.5,0),_(D(13,4,16),"#262220",s*8.5,2,2)],15,0,.5,s>0?Math.PI:0)]),_(D(17,11,14),"#383432",0,52,8),_(D(19,4,6),"#1f1c1b",0,56.5,13,.25),Nt(_(D(12,4.5,2),"#ff5a10",0,46.6,14),2),_(D(15,3.5,12),"#2a2725",0,43,10,.22),...Ze(5,12,49,15.6,4.6,!0,"#1a1716"),...Ze(4,11,43.5,16,3.6,!1,"#1a1716"),...On(4.6,53.2,15.4,5,2.4,"#ffb020",3.2)],swarm:()=>[_(jt(7.4,1,.62,1.25),"#17131f",0,7,-2),Nt(_(D(1,1,13),"#c81e3c",0,11.3,-2),1.8),...[-7,-2,3].flatMap(s=>Re(t=>[_(wt(1.1,6),"#3a2c4a",t*4,12,s,-.5,0,-t*.5)])),_(jt(4.2,1.1,.8,1),"#0e0b12",0,6,8),...Re(s=>[_(wt(1.4,9),"#7a1a24",s*3.4,4.6,14,un,s*.3,0),_(wt(1,6),zn,s*1.7,4.4,18.6,un,-s*.7,0),Nt(_(jt(1.3),"#ff2a2a",s*2.2,8.4,10.8),3),Nt(_(jt(.9),"#ff2a2a",s*3.8,7.4,9.8),3),...[-6,0,6].flatMap((t,e)=>rl(s,t,11,8,1.4,"#0e0b12",e*Math.PI+(s>0?0:Math.PI)))])],charger:()=>[_(D(18,16,24),"#2e2019",0,17,-4),_(D(21,18,13),"#3b2920",0,19,6),...[[28,9,11],[30,4,13],[29,-2,12],[27,-8,10],[24,-14,8]].map(([s,t,e])=>_(wt(2.6,e),"#120c09",0,s+2,t,-.55)),...[2,-6].flatMap(s=>Re(t=>[_(wt(1.9,8),"#120c09",t*6.5,28,s,-.5,0,-t*.4)])),_(D(15,13,12),"#3b2920",0,18,17),_(D(9,6,8),"#5a3a30",0,17,25),_(D(8,4,7),Ye,0,12.8,23),_(D(9,2.6,9),"#2a1b15",0,10,22.5,.2),...Ze(4,8,14.4,28.2,3,!0),Nt(_(D(1.6,1.8,.8),"#ff3a1a",-2,17.4,29.2),1.5),Nt(_(D(1.6,1.8,.8),"#ff3a1a",2,17.4,29.2),1.5),_(D(16,3,4),"#120c09",0,23,22,.25),...On(4.8,20.8,23.2,4.2,2,"#ff2a10",3.2),...Re(s=>[_(wt(2.3,10,5),zn,s*6.4,13,27,1.1,s*.5,0),_(wt(1.6,10,5),"#fff6de",s*8.6,20,30.6,.1,0,s*.12),_(wt(2.4,7),"#2a1b15",s*7,27,13,-.5,0,-s*.5),...[9,-11].flatMap((t,e)=>ke([_(D(5.4,11,6),"#2a1b15",s*6.5,7,t),_(D(6,3,7),"#0c0806",s*6.5,1.5,t+.8)],12,t,.7,(s>0?0:Math.PI)+e*un))]),_(wt(1.2,9),"#120c09",0,22,-19,-2.2)],bomber:()=>[_(new Qt(7,9.5,17,7),"#b9a98a",0,11,0),_(D(11,9.5,3),"#1a0a08",0,8.6,6.8),Nt(_(D(7,3.5,1),"#ff4a0c",0,7,8),1.7),...Ze(4,9.5,13.2,8.8,3.8,!0),...Ze(4,9,4,8.8,3.2,!1),_(D(6,4.6,2),"#1a0a08",-3.8,16.4,6.4,0,0,-.4),_(D(6,4.6,2),"#1a0a08",3.8,16.4,6.4,0,0,.4),...On(3.7,16,7.8,3.4,1.9,"#ffd21a",3),_(new qa(16,8,4,0,Math.PI*2,0,un).scale(1,.78,1),"#6e1218",0,18,-1,.1),_(new Qt(14.5,8,3,8),"#3a0a0e",0,17.4,-1,.1),...[[0,30.5,1,3.4],[-9,25.5,5,2.8],[9,25,4,3],[4,27.5,-9,3],[-7,26.5,-7,2.6],[12,21.5,-5,2.2],[-13,21.5,0,2.2]].map(([s,t,e,n])=>Nt(_(jt(n),"#ff6a14",s,t,e),1.9)),...Re(s=>[...ke([_(wt(2.2,11),"#8d7d60",s*10.5,11,5,1.9,0,0),_(wt(.9,5),"#2a1d12",s*10.5,9,12,un)],12,1,.6,s>0?0:Math.PI),...ke([_(D(6,5,9),"#7a6a50",s*4.8,2.5,1.5)],6,0,.7,s>0?Math.PI:0)])],splitter:()=>[_(new Oe(17,1).scale(1,.86,1),"#2f6b1f",0,14,0),_(new Oe(12,1).scale(1.5,.35,1.45),"#1e4a14",0,3.4,0),_(D(21,10,5),"#0a1606",0,10.5,13.4,-.08),Nt(_(D(15,3,1),"#8aff1a",0,8,15.8),1.2),...Ze(6,19,16,16.4,6,!0),...Ze(5,17,5.4,16.8,5,!1),...On(6.4,21.4,12.6,6.4,3.2,"#d8ff1a",2.8),Nt(_(jt(1.7),"#d8ff1a",0,25.2,9.6),2.8),_(jt(4.4,1,1,.9),zn,9,25,-4),_(D(1.8,2,1),Ye,7.4,25.4,-.2),_(D(1.8,2,1),Ye,10.6,25.4,-.2),_(D(2,13,2),zn,-10,24,-5,.3,0,.6),_(jt(2),zn,-13.6,29.4,-3),...[[-14,9,8],[15,8,3],[-9,8,-14],[8,9,-14]].map(([s,t,e])=>_(jt(4.6),"#3f8a29",s,t,e))],splitling:()=>[_(new Oe(8,1).scale(1,.85,1),"#4c9a2c",0,6.6,0),_(D(10,5,3),"#0a1606",0,5,6.2),...Ze(4,9,7.7,7.8,3.2,!0),...On(3,10.4,5.8,3.2,1.7,"#d8ff1a",2.8)],phantom:()=>[_(new Qt(6,11,26,7,1),"#191c2b",0,24,0),...[0,1,2,3,4,5,6].map(s=>_(wt(3.4,13),s%2?"#11131e":"#23273a",Math.cos(s*.9)*8,7.5,Math.sin(s*.9)*8,Math.PI)),_(D(20,7,10),"#23273a",0,37,0,.1),_(wt(9.5,20,6),"#11131e",0,50,-2.5,-.25),_(jt(7,1,1.1,.9),"#0a0b12",0,45,2),_(D(8.6,7.4,4),"#cfc8b2",0,46,6.8),_(D(6,5,3.4),"#b0a88f",0,40.6,7),...Ze(5,5.6,42.6,9.2,2.6,!0,"#efe8d2"),_(D(3.2,3.4,1),Ye,-2.2,46.6,8.8),_(D(3.2,3.4,1),Ye,2.2,46.6,8.8),...On(2.2,46.6,9.4,2.3,1.7,"#3ad0ff",3.6),...Re(s=>ke([_(D(4.4,15,4.4),"#23273a",s*12,31,4,-.7,0,s*.2),_(D(2,2,11),"#cfc8b2",s*13.6,26.5,13),_(wt(2.6,22),"#aeb8c8",s*13.6,31,23,1.05,0,0),Nt(_(D(.7,1,13),"#3ad0ff",s*13.6,32.6,23,-.5),1.8)],36,0,.45,s>0?0:un))],hive:()=>[_(new Oe(17,1).scale(1,.88,1.15),"#1d1420",0,27,-17),Nt(_(wt(4.6,8,3),"#e0142c",0,41,-20,Math.PI+.2),1.9),Nt(_(wt(4.6,8,3),"#e0142c",0,42.4,-13,.2),1.9),...[[-9,36,-25],[9,36,-26],[0,32,-36],[-14,27,-24],[14,26,-23],[-6,22,-35],[7,23,-35]].map(([s,t,e],n)=>_(jt(4.6+n%3*.6),n%2?"#c9bf98":"#a89c70",s,t,e)),_(jt(12,1,.8,1.1),"#2b1d2e",0,22,4),_(jt(9,1.05,.85,1),"#1d1420",0,23,16),...Re(s=>[_(D(4.4,9,5),"#3a2438",s*4,16.5,23,-.3),_(wt(2.1,12),"#d8c8a0",s*4,9,25.4,Math.PI-.2),Nt(_(jt(2.4),"#ff1e1e",s*3.4,26.4,23.6),3),Nt(_(jt(1.7),"#ff1e1e",s*7,25.4,21.4),3),Nt(_(jt(1.3),"#ff1e1e",s*2.6,30,21.6),3),...[15,6,-3,-12].flatMap((t,e)=>rl(s,t,34,32,3.8,e%2?"#2b1d2e":"#150e18",e*Math.PI+(s>0?0:Math.PI)))])],mite:()=>[_(jt(5,1,.85,1.2),"#241827",0,6.4,-4),Nt(_(D(2,1,4),"#e0142c",0,10.4,-4),1.8),_(jt(3.6),"#150e18",0,5.6,4),...Re(s=>[Nt(_(jt(1.2),"#ff1e1e",s*1.7,7.2,6.8),3),_(wt(.9,4.6),"#d8c8a0",s*1.4,3,7.4,Math.PI),...[4,1,-2].flatMap((t,e)=>rl(s,t,10,8,1.1,"#150e18",e*Math.PI+(s>0?0:Math.PI)))])],boss:()=>[_(new Qt(33,22,58,7),"#2b1d14",0,64,0,.1),_(D(30,30,6),"#120806",0,62,25,.1),Nt(_(jt(11,1,1.2,.5),"#ff3a0a",0,62,26),2.6),...Re(s=>[...[74,64,54].map(t=>_(D(17,3.6,4),"#d6c9a6",s*10,t,29,0,0,s*.3))]),...[-16,0,16].map(s=>_(wt(6,34),"#17100b",s,96,-20,-.75,0,-s*.02)),...Re(s=>[_(jt(19,1.2,.8,1),"#23301a",s*30,92,-2),_(wt(6,30),"#17100b",s*38,110,-4,0,0,-s*.6),_(wt(4.6,22),"#17100b",s*24,110,-8,-.3,0,-s*.2),...ke([_(D(15,44,16),"#33221a",s*45,70,6,-.2,0,s*.16),_(D(19,26,20),"#21160f",s*50,40,14,-.35),Nt(_(D(2,30,1.6),"#ff3a0a",s*45,70,15,-.2,0,s*.35),2),...[-7,0,7].map(t=>_(wt(3.4,24),"#d6c9a6",s*50+t,26,30,2.1)),_(wt(3.2,17),"#d6c9a6",s*38,32,24,1.9)],90,0,.4,s>0?0:Math.PI),...ke([_(D(20,36,21),"#2b1d14",s*18,24,0),_(D(26,10,32),"#17100b",s*19,5,5),...[-8,0,8].map(t=>_(wt(3.6,13),"#d6c9a6",s*19+t,4,25,un))],42,0,.4,s>0?Math.PI:0)]),_(D(38,24,26),"#d6c9a6",0,112,20),_(D(42,7,12),"#b5a682",0,121,30,.25),_(D(13,11,4),Ye,-10,112.6,32.4,0,0,-.25),_(D(13,11,4),Ye,10,112.6,32.4,0,0,.25),...On(10,112,34.6,9,4.4,"#ff2a0a",3.6),_(wt(4,8,3),Ye,0,105,33.6),_(D(28,10,20),Ye,0,97,20),Nt(_(D(20,4,4),"#ff5a14",0,95,26),1.8),_(D(32,7,26),"#b5a682",0,88,20,.22),...Ze(7,30,101,32.6,9,!0,"#fff3d6"),...Ze(6,27,88,33.4,8,!1,"#fff3d6"),...Re(s=>[_(wt(7,30,6),"#17100b",s*24,128,12,.1,0,-s*1),_(wt(5,30,6),"#2a1d14",s*38,147,14,.25,0,-s*.15),_(wt(2.6,20),"#17100b",s*28,146,4,-.3,0,-s*.5),_(wt(2.6,17),"#17100b",s*14,137,6,-.2,0,-s*.2)])],mummy:()=>[_(D(12,14,8),"#b8a276",0,19,0,.14),...[14,18,22].map((s,t)=>_(D(12.8,1.6,8.8),t%2?"#8f7b54":"#d6c196",0,s,.2,.14,0,t%2?.16:-.12)),_(D(4,6,1),"#2a1c10",2,20,4.6,.14),_(D(10.5,11,9.5),"#c4ae80",0,31.5,2,.08),...[28,32,35].map((s,t)=>_(D(11.2,1.7,10.2),t%2?"#8f7b54":"#ddc99e",0,s,2,.08,0,t%2?-.2:.14)),_(D(9,3,2),"#1c120a",0,32.6,6.8,.08),...On(2.5,32.6,8,3,1.8,"#5affc0",3.2),_(D(6.5,3.2,2),"#1c120a",0,27.6,6.6),...Ze(4,6,29,7.8,2.4,!0,"#d8cba0"),_(D(1.8,12,.8),"#d6c196",-6,24,-5,-.5,0,.3),_(D(1.8,9,.8),"#d6c196",5,12,-5,-.6,0,-.2),...Re(s=>[...ke([_(D(3.8,3.8,15),"#b8a276",s*7.6,24,9,-.1),_(D(4.4,1.6,4),"#ddc99e",s*7.6,24.6,10,-.1,0,s*.3),_(D(1.4,9,.8),"#d6c196",s*7.6,19,14),...[-1.4,0,1.4].map(t=>_(wt(.8,5),"#3a2a18",s*7.6+t,25,18.6,un))],24,1,.22,s>0?0:Math.PI),...ke([_(D(4.8,12,5.4),"#a8925f",s*3.6,6.4,0),_(D(5.4,2,6),"#ddc99e",s*3.6,7,0,0,0,s*.2),_(D(5,2.4,8),"#8f7b54",s*3.6,1.2,1.4)],12,0,.6,s>0?Math.PI:0)])],skeleton:()=>[_(D(2.4,15,2.4),zn,0,20,-1),...[17,20.4,23.8].map((s,t)=>_(D(10.5+t,1.7,6.5),t%2?"#cfc2a2":zn,0,s,.6)),_(D(8,11,4.6),"#141018",0,20.4,.4),_(D(9,3.2,5),"#cfc2a2",0,12.6,0),_(D(11,9,10.5),"#efe6cc",0,34.6,2),_(D(8.4,4,8),"#cfc2a2",0,28.6,3.2,.16),_(D(3.6,3.6,1),Ye,-2.7,34,7.2),_(D(3.6,3.6,1),Ye,2.7,34,7.2),...On(2.7,34,7.9,2.2,1.6,"#4ab4ff",3.8),_(wt(1.3,2.4,3),Ye,0,31.4,7.4),...Ze(5,7.4,31,7.4,2.2,!0,"#fff8e4"),_(D(.7,5,.6),"#6a5f4c",3.6,37.4,7.4,0,0,.5),...Re(s=>[...ke([_(D(2.2,10,2.2),zn,s*7.6,21,1.4,-.35),_(D(2,2,9),"#cfc2a2",s*8,17,7),...s>0?[_(D(1.4,1.6,7),"#4a3322",8,17,12.4),_(D(5.6,1.8,1.4),"#8a6a3a",8,17,15),_(D(3.2,.9,19),"#9a8f86",8,17.2,25),_(wt(1.8,5),"#9a8f86",8,17.2,36.6,un)]:[-1.2,0,1.2].map(t=>_(wt(.7,5),"#fff8e4",-8+t,16.6,13.6,un))],25,0,.6,s>0?0:Math.PI),...ke([_(D(2.4,11.5,2.4),zn,s*3,6.4,0),_(jt(1.9),"#cfc2a2",s*3,7,.6),_(D(3,1.6,7),"#cfc2a2",s*3,.9,1.8)],12,0,.75,s>0?Math.PI:0)])],reaper:()=>[_(new Qt(6.5,13,32,8,1),"#0c0a12",0,24,0),...[0,1,2,3,4,5,6,7].map(s=>_(wt(3.8,15),s%2?"#07060b":"#16121f",Math.cos(s*.785)*10,6,Math.sin(s*.785)*10,Math.PI)),_(D(24,8,12),"#16121f",0,41,0,.12),...Re(s=>[_(wt(3.2,11),"#0c0a12",s*12.5,47,-1,-.2,0,-s*.7)]),_(wt(11,25,7),"#0c0a12",0,56,-3.5,-.3),_(jt(8,1,1.1,.9),"#040306",0,50,2),_(D(9.4,8,4),"#efe6cc",0,51,7),_(D(6.8,5,3.6),"#cfc2a2",0,45,7.2),...Ze(6,6.6,47.6,9.6,3,!0,"#fff8e4"),_(D(3.6,3.8,1),Ye,-2.4,51.4,9.2),_(D(3.6,3.8,1),Ye,2.4,51.4,9.2),...On(2.4,51.4,9.9,2.6,1.9,"#ff1a2a",4),Nt(_(D(1,20,.8),"#8a2aff",0,27,10.4,.2),1.3),...ke([_(D(5,16,5),"#16121f",13,35,5,-.8,0,.2),_(D(3,3,5),"#efe6cc",13,29,13),_(D(2,74,2),"#3a281a",14,38,14,.12),_(D(3,6,30),"#c8ccd8",14,75,27,.35),_(wt(3.2,24),"#e6e9f2",14,64,45,2.35),Nt(_(D(.8,1.4,34),"#c050ff",14,71,29,.38),2.2)],42,0,.5,0),...ke([_(D(5,16,5),"#16121f",-13,35,5,-.9,0,-.2),...[-2,0,2].map(s=>_(wt(1,9),"#efe6cc",-13+s,29,15,un))],42,0,.35,Math.PI)],pharaoh:()=>[_(new Qt(30,19,52,8),"#241a14",0,72,0),...[92,84,76].map((s,t)=>_(new Qt(33-t*3,31-t*3,6,10),t%2?"#1f4fa8":"#e8b83a",0,s,0)),Nt(_(jt(6.5,1,1,.6),"#3affd0",0,80,27),2.4),_(new Qt(22,32,26,8),"#e6d8b0",0,38,0),_(D(15,34,4),"#1f4fa8",0,34,26,-.12),...[24,32,40,48].map(s=>_(D(16,2.4,4.6),"#e8b83a",0,s,26.4,-.12)),_(new Qt(23,23,5,10),"#e8b83a",0,51,0),_(D(24,25,26),"#1a1310",0,122,2),_(D(14,12,28),"#1a1310",0,116,26,.12),_(D(9,5,6),"#050304",0,120,40),_(D(12,3.6,24),"#2c1f18",0,107,25,.26),_(D(10,3,22),"#4a0f0c",0,110,25,.18),...Ze(6,13,111.5,38,6,!0),...Re(s=>[...[18,24,30].map(t=>_(wt(1.6,5),zn,s*5.6,109.4,t,Math.PI)),_(wt(6,34,4),"#1a1310",s*9,150,-4,-.08,0,-s*.16),_(wt(3.4,24,4),"#8a3a24",s*9,147,-1,-.02,0,-s*.16),_(D(9,34,10),"#1f4fa8",s*16,110,-4,0,0,s*.12),...[98,106,114,122].map(t=>_(D(9.8,3,10.8),"#e8b83a",s*16,t,-4,0,0,s*.12)),_(jt(15,1.2,.8,1),"#e8b83a",s*36,98,0),_(wt(4,20),"#e8b83a",s*44,112,-2,0,0,-s*.6),...ke([_(D(13,38,14),"#241a14",s*43,76,6,-.25,0,s*.12),_(new Qt(9.5,9.5,10,8),"#e8b83a",s*45,62,12,-.25),_(D(12,24,13),"#1a1310",s*46,50,19,-.7),...[-5,0,5].map(t=>_(wt(2.4,17),"#e8d9a8",s*46+t,40,33,2)),...s>0?[_(D(4,130,4),"#e8b83a",46,74,30),_(new so(13,3,5,10,Math.PI*1.4),"#1f4fa8",46,144,38,0,un,0),Nt(_(jt(8),"#ff8a1a",46,142,36),3)]:[]],94,0,.34,s>0?0:Math.PI),...ke([_(D(15,28,16),"#241a14",s*14,16,0),_(D(16.5,5,17.5),"#e8b83a",s*14,12,0),_(D(18,8,28),"#1a1310",s*14,4,5)],30,0,.42,s>0?Math.PI:0)]),...Re(s=>[Nt(_(D(8,4,1.6),"#ffc21a",s*7,124,15.6,0,0,s*.4),3.6)]),Nt(_(jt(3,1,1.4,.8),"#ff2a1a",0,137,15),2.6),Nt(_(new so(31,2.6,5,20),"#ffb020",0,132,-13),1.7)],lich:()=>[_(new Qt(22,40,66,9,1),"#1a1430",0,48,0),...Array.from({length:11},(s,t)=>_(wt(11,34),t%2?"#0e0a1c":"#2a1f4a",Math.cos(t*.571)*32,14,Math.sin(t*.571)*32,Math.PI)),_(D(34,40,22),"#0b0816",0,78,2),...[66,75,84,93].map(s=>_(D(40,4.4,27),"#cfc2a2",0,s,3)),_(D(5,42,6),"#efe6cc",0,78,16),Nt(_(jt(9),"#3affb0",0,80,14),3),...Re(s=>[_(jt(19,1.2,.8,1),"#2a1f4a",s*31,102,-2),...[0,1,2].map(t=>_(wt(4.6,30-t*5),"#cfc2a2",s*(24+t*12),118-t*5,-4,-.15,0,-s*(.2+t*.4))),...ke([_(D(14,40,16),"#1a1430",s*45,80,8,-.5,0,s*.16),_(new Qt(7,14,26,7),"#2a1f4a",s*47,62,22,-1.1),_(D(6,6,18),"#efe6cc",s*47,56,38),...[-6,-2,2,6].map(t=>_(wt(1.9,20),"#fff8e4",s*47+t,56,54,un-.15)),...s>0?[_(D(4,150,4),"#3a2a44",47,74,46),_(wt(9,26,5),"#cfc2a2",47,154,46,Math.PI),Nt(_(new os(12),"#3affb0",47,172,46),3)]:[Nt(_(jt(8),"#3affb0",-47,70,58),2.6)]],102,0,.26,s>0?0:Math.PI)]),_(D(32,27,30),"#efe6cc",0,130,6),_(D(34,5,12),"#cfc2a2",0,138,18,.2),_(D(25,8,22),"#cfc2a2",0,107,10,.2),_(D(24,8,18),Ye,0,114,11),_(D(11,11,3),Ye,-8,130,21,0,0,-.2),_(D(11,11,3),Ye,8,130,21,0,0,.2),...On(8,130,23,7.4,4.6,"#3affb0",4),_(wt(3.6,7,3),Ye,0,122,22),...Ze(8,25,118,21.4,8,!0,"#fff8e4"),...Ze(7,22,110,21,6,!1,"#fff8e4"),...ta(147,5,20,24,"#d8a83a",9),Nt(_(jt(4.4),"#b45aff",0,148,25),3)],hollowking:()=>[_(new Qt(38,25,60,8),"#17131a",0,84,0,.08),_(D(36,34,8),"#070508",0,86,31,.08),Nt(_(jt(14,1,1.25,.5),"#ff4a0a",0,86,32),3),...Re(s=>[...[104,94,84,74,66].map((t,e)=>_(D(20-e,4,5),"#4a4048",s*11,t,36,0,0,s*.35)),_(jt(23,1.25,.85,1.1),"#241d28",s*41,116,-2),...[0,1,2].map(t=>_(wt(6-t,38-t*6),"#0c0a0e",s*(34+t*13),140-t*7,-4,-.1,0,-s*(.15+t*.38))),Nt(_(D(2,2,34),"#ff4a0a",s*41,134,0,0,.4*s,0),2.2),...[0,1,2,3,4].map(t=>_(wt(7,78-t*9,4).scale(1,1,.3),t%2?"#2a222e":"#17131a",s*(44+t*17),128-t*13,-30,.1,0,-s*(.75+t*.22))),...ke([_(D(19,48,20),"#241d28",s*55,88,8,-.22,0,s*.14),_(wt(5,26),"#0c0a0e",s*64,84,-8,-1.2,0,0),_(D(23,34,24),"#17131a",s*59,52,18,-.4),Nt(_(D(2.4,32,1.8),"#ff4a0a",s*57,88,19,-.22,0,s*.3),2.4),...s>0?[_(D(6,6,34),"#3a2a22",60,38,40),_(D(34,7,8),"#4a4048",60,38,58),_(D(17,5,104),"#2e2834",60,38,112),_(wt(9.5,26,4).scale(1,1,.4),"#2e2834",60,38,176,un),Nt(_(D(4,6,100),"#ff5a14",60,38,112),2.4)]:[-9,-3,3,9].map(t=>_(wt(3.6,27),"#d6c9a6",-59+t,34,38,2))],112,0,.36,s>0?0:Math.PI),...ke([_(D(24,40,25),"#241d28",s*21,38,0),_(wt(5,20),"#0c0a0e",s*21,46,15,.9),_(D(28,22,28),"#17131a",s*21,14,2),_(D(30,9,42),"#0c0a0e",s*21,4.5,8),...[-9,0,9].map(t=>_(wt(3.8,15),"#4a4048",s*21+t,4,34,un))],56,0,.4,s>0?Math.PI:0)]),_(D(64,12,40),"#241d28",0,58,0),...[-22,-8,8,22].map(s=>_(wt(10,34).scale(1,1,.4),"#3a0f10",s,40,18,Math.PI)),_(D(38,40,36),"#17131a",0,143,8),_(D(30,24,4),"#050304",0,142,26.6),...On(8.5,147,29,10.5,5,"#ff2a0a",4.4),...[-9,-3,3,9].map(s=>Nt(_(D(2.2,11,1.6),"#ff5a14",s,131,28.8),2)),_(D(6,34,6),"#4a4048",0,146,28),_(D(42,7,14),"#241d28",0,158,22,.25),...Re(s=>[_(wt(8,38,6),"#0c0a0e",s*26,162,6,.1,0,-s*1.05),_(wt(5.4,44,6),"#241d28",s*43,188,8,.2,0,-s*.12),_(wt(5,32,6),"#0c0a0e",s*14,180,2,-.3,0,-s*.3)]),...ta(166,6,20,26,"#8a6a2a",9),Nt(_(jt(5),"#ff2a0a",0,168,27),3)]},Fr=Z.thirdPerson;class E_{constructor(t,e,n){w(this,"group",new oi);w(this,"shadow");w(this,"body",new oi);w(this,"rig");w(this,"landSquash",0);w(this,"wasAirborne",!1);w(this,"slideAmount",0);w(this,"fallen",0);w(this,"moved",0);w(this,"pace",0);w(this,"walkPhase",0);w(this,"lastX");w(this,"lastY");w(this,"ghost",!1);this.unit=t,this.scene=e,this.shadow=n,this.rig=Af(t.hero.id),this.group.scale.setScalar(Fr.heroScale),this.body.add(this.rig.root),this.group.add(this.body),this.lastX=t.player.x,this.lastY=t.player.y,e.add(this.group,n)}dispose(){var e;this.scene.remove(this.group,this.shadow),Rf(this.rig),this.shadow.geometry.dispose();const t=this.shadow.material;(e=t.alphaMap)==null||e.dispose(),t.dispose()}draw(t,e,n){const i=this.unit,a=i.player,r=!i.grounded;this.wasAirborne&&!r&&(this.landSquash=1),this.wasAirborne=r,this.landSquash=Math.max(0,this.landSquash-e/.16),this.group.position.set(a.x,i.pz,a.y);const o=Math.hypot(a.x-this.lastX,a.y-this.lastY);this.lastX=a.x,this.lastY=a.y,this.moved=o<50?o:0;const c=e>0?Math.min(1,o/e/a.speed):0;this.pace=i===t.local?c:this.pace+(c-this.pace)*(1-Math.exp(-12*e)),this.slideAmount+=((i.sliding?1:0)-this.slideAmount)*(1-Math.exp(-14*e));const l=this.slideAmount<.01?0:this.slideAmount;i.sliding||(this.walkPhase+=this.moved/(46*Fr.heroScale)*Math.PI),Iv(this.rig,this.walkPhase,this.pace,r,n,l,i.attack),this.group.rotation.y=i.heading,this.group.visible=!(a.invuln>0&&!i.down&&Math.floor(a.invuln*20)%2===0),this.setGhost(a.invisTime>0||i.busy);const u=1+(r?Math.max(-1,Math.min(1,i.pvz/Fr.movement.jumpSpeed)):0)*.16-this.landSquash*.22-l*.12;this.body.scale.set(1/Math.sqrt(u),u,1/Math.sqrt(u)),this.fallen+=((i.down?1:0)-this.fallen)*(1-Math.exp(-8*e)),this.body.rotation.x=((r?.15:0)*(1-l)-.6*l)*(1-this.fallen)-Math.PI/2*this.fallen,this.body.position.y=-7*l+8*this.fallen;const f=t.as(i,()=>t.floorZ),d=Math.max(.45,1-Math.max(0,i.pz-f)/220);this.shadow.position.set(a.x,f+1.5,a.y),this.shadow.scale.setScalar(Z.player.radius*1.5*Fr.heroScale*d),this.shadow.material.opacity=.5*d,this.shadow.visible=this.group.visible}setGhost(t){t!==this.ghost&&(this.ghost=t,this.rig.root.traverse(e=>{const n=e.material;n&&(n.transparent=t,n.opacity=t?.35:1,n.needsUpdate=!0)}))}}const sn=Z.thirdPerson,ll=Z.spawning.maxEnemies+Z.spawning.horde.extraCap,T_=[new gt("#00f0ff"),new gt("#39ff88"),new gt("#ff2bd6")],cl=new gt("#ffffff"),A_=new gt(3.2,3.2,3.2),R_={runner:19,tank:12,swarm:32,charger:20,bomber:16,splitter:0,splitling:0,phantom:3,hive:11,mite:34,boss:6,mummy:11,skeleton:18,reaper:5,pharaoh:6,lich:3,hollowking:6},C_=new gt(.75,1.05,1.7),P_=new gt(.8,1.35,.65),L_=new gt(.85,1.05,1.35);function I_(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.6,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new po(s)}function yu(s){return new Jt({color:660486,alphaMap:I_(),transparent:!0,opacity:s,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})}function bu(){const s=new Ps(1,20);return s.rotateX(-Math.PI/2),s}class D_{constructor(t){w(this,"renderer");w(this,"scene",new tf);w(this,"camera");w(this,"yaw",0);w(this,"pitch",sn.camera.startPitch);w(this,"composer");w(this,"bloom");w(this,"useBloom",!0);w(this,"views",new Map);w(this,"focusView",null);w(this,"camGround",0);w(this,"lastGround",0);w(this,"lift",0);w(this,"baseFov",70);w(this,"fovKick",0);w(this,"enemyShadows");w(this,"effects");w(this,"lootRender");w(this,"shrineRender");w(this,"altarRender");w(this,"enemyMeshes",new Map);w(this,"gemMesh");w(this,"menuShot",null);w(this,"camPos",new W);w(this,"dummy",new Ce);w(this,"hasCamPos",!1);w(this,"world",null);w(this,"worldRender",null);this.renderer=new Ef({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Bn,this.renderer.info.autoReset=!1,t.appendChild(this.renderer.domElement),this.renderer.domElement.tabIndex=0;const e=new gt(sn.fog.color);this.scene.background=e,this.scene.fog=new Ac(e.clone(),sn.fog.near,sn.fog.far),this.camera=new Kn(70,1,1,6e3);const n=sM();for(const a of xo){const r=ve[a],o=w_(a,r.radius*sn.enemyScale),c=bn(a)?24:ll,l=new Ql(new Float32Array(c),1);l.setUsage(Si),o.setAttribute("gait",l);const h=new ci(o,n,c);h.instanceMatrix.setUsage(Si),h.setColorAt(0,cl),h.frustumCulled=!1,h.count=0,this.scene.add(h),this.enemyMeshes.set(a,h)}this.effects=new n_(this.scene),this.lootRender=new i_(this.scene),this.shrineRender=new s_(this.scene),this.altarRender=new JM(this.scene),this.enemyShadows=new ci(bu(),yu(.4),ll),this.enemyShadows.instanceMatrix.setUsage(Si),this.enemyShadows.frustumCulled=!1,this.enemyShadows.count=0,this.scene.add(this.enemyShadows),this.gemMesh=new ci(new os(6,0),iM(.9),Z.xp.maxGemsOnField),this.gemMesh.setColorAt(0,cl),this.gemMesh.frustumCulled=!1,this.gemMesh.count=0,this.scene.add(this.gemMesh),this.composer=new XM(this.renderer),this.composer.addPass(new $M(this.scene,this.camera));const i=sn.bloom;this.bloom=new oa(new Ot(256,256),i.strength,i.radius,i.threshold),this.composer.addPass(this.bloom),this.composer.addPass(new qM)}applySettings(t){this.useBloom=t.bloom,this.baseFov=t.fov,this.camera.fov=t.fov,this.renderer.setPixelRatio(Math.min(t.maxPixelRatio,window.devicePixelRatio||1)),this.resize()}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}turn(t,e){this.yaw-=t,this.pitch=Math.max(sn.camera.minPitch,Math.min(sn.camera.maxPitch,this.pitch+e))}rightVector(){return{x:-Math.cos(this.yaw),y:Math.sin(this.yaw)}}draw(t,e,n){var u;this.renderer.info.reset();const i=this.dummy;this.syncViews(t);for(const f of this.views.values())f.draw(t,e,n);const a=t.focusOf(t.local),r=this.views.get(a.id);if(this.focusView=r,e>0){const f=(r.moved/e/a.player.speed-1.1)/(sn.movement.slide.maxSpeed-1.1);this.fovKick+=(Math.max(0,Math.min(1,f))*sn.camera.speedFov-this.fovKick)*(1-Math.exp(-6*e)),this.camera.fov=this.baseFov+this.fovKick,this.camera.updateProjectionMatrix()}const o=f=>{let d=1/0;for(const p of t.units)p.down||(d=Math.min(d,Math.hypot(p.player.x-f.x,p.player.y-f.y)));return d},c=new Map;let l=0;for(const f of t.enemies){if(f.dead)continue;const d=this.enemyMeshes.get(f.kind);if(!d)continue;const p=c.get(f.kind)??0;if(p>=d.instanceMatrix.count)continue;c.set(f.kind,p+1);const x=this.poseEnemy(f,this.menuShot?n*.3:n,o(f)),m=bn(f.kind),g=!!this.menuShot||t.freezeTime>0||m&&f.phase==="move"&&f.fireTimer<sn.boss.plantTime;d.geometry.attributes.gait.setX(p,f.id*1.7+(g?0:n*(R_[ac(f.kind)]??10)*(m&&ac(f.kind)!==f.kind?.5:1))),i.updateMatrix(),d.setMatrixAt(p,i.matrix),d.setColorAt(p,f.flash>0||x?A_:t.freezeTime>0?C_:f.poisonTime>0?P_:f.slowTime>0||f.chill>0?L_:cl),l<ll&&(i.position.set(f.x,f.z+1.2,f.y),i.rotation.set(0,0,0),i.scale.set(f.r*1.25,1,f.r*1.25),i.updateMatrix(),this.enemyShadows.setMatrixAt(l++,i.matrix))}this.enemyShadows.count=l,this.enemyShadows.instanceMatrix.needsUpdate=!0;for(const[f,d]of this.enemyMeshes)d.count=c.get(f)??0,d.instanceMatrix.needsUpdate=!0,d.geometry.attributes.gait.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);let h=0;for(const f of t.gems)i.position.set(f.x,f.z+10+Math.sin(n*3+f.x*.05)*3,f.y),i.rotation.set(0,n*2+f.y,0),i.scale.setScalar(f.value>=20?1.7:f.value>=5?1.3:1),i.updateMatrix(),this.gemMesh.setMatrixAt(h,i.matrix),this.gemMesh.setColorAt(h,T_[f.value>=20?2:f.value>=5?1:0]),h++;this.gemMesh.count=h,this.gemMesh.instanceMatrix.needsUpdate=!0,this.gemMesh.instanceColor&&(this.gemMesh.instanceColor.needsUpdate=!0),this.effects.draw(t,e,n),this.lootRender.draw(t,n),this.shrineRender.draw(t,n),this.altarRender.draw(t,n),this.menuShot?this.menuCamera(this.menuShot,r.group.position,n):t.as(a,()=>this.updateCamera(t,e)),(u=this.worldRender)==null||u.update(r.group.position,this.camera.position),this.useBloom?this.composer.render():this.renderer.render(this.scene,this.camera)}poseEnemy(t,e,n){var p,x;const i=this.dummy,a=t.id*1.7;let r=0,o=0,c=0,l=1,h=1,u=!1;const f=t.kind==="reaper"||t.kind==="lich"||t.kind==="dreadwraith";switch(bn(t.kind)?"boss":t.kind){case"reaper":r=12+Math.sin(e*3+a)*6,o=.22;break;case"mummy":c=Math.sin(e*5.5+a)*.12,r=Math.abs(Math.sin(e*5.5+a))*1.5;break;case"tank":r=Math.abs(Math.sin(e*5+a))*1.5,c=Math.sin(e*5+a)*.07;break;case"phantom":r=8+Math.sin(e*3+a)*5,o=.18,t.phase==="blink"&&(l=Math.max(.05,t.phaseTimer/(((p=ve.phantom.blink)==null?void 0:p.telegraph)??1)),h=1.2-l*.2);break;case"hive":h=1+Math.sin(e*4+a)*.04;break;case"mite":case"swarm":r=Math.abs(Math.sin(e*24+a))*1.2;break;case"charger":t.phase==="windup"?(o=-.3,c=Math.sin(e*40)*.06):t.phase==="dash"?(o=.12,r=Math.abs(Math.sin(e*22+a))*4):r=Math.abs(Math.sin(e*11+a))*3;break;case"bomber":if(c=Math.sin(e*8+a)*.14,t.phase==="fuse"){const m=((x=ve.bomber.explode)==null?void 0:x.fuse)??1,g=1-Math.max(0,t.phaseTimer)/m;l=1+g*.35,h=1+g*.25,u=Math.sin(e*(14+g*30))>0}break;case"splitter":case"splitling":{const m=Math.sin(e*7+a);h=1+m*.14,l=1/Math.sqrt(h),r=Math.max(0,m)*3;break}case"boss":{const m=Z.thirdPerson.boss.plantTime;if(t.phase==="blink")l=Math.max(.05,t.phaseTimer/.6),h=1.2-l*.2;else if(t.phase==="dash")o=.3;else if(t.fireTimer<m){const g=1-Math.max(0,t.fireTimer)/m;o=-.22*g,h=1+.08*g,u=Math.sin(e*(10+g*30))>.3}else r=Math.abs(Math.sin(e*3+a))*3,c=Math.sin(e*3+a)*.05;f&&(r+=14+Math.sin(e*2)*6);break}default:r=Math.abs(Math.sin(e*13+a))*5,o=.12}if(t.climbing){const m=Math.sin(e*16+a);return i.position.set(t.x+Math.sin(t.heading)*t.r*.4,t.z+t.r*.4+Math.abs(m)*3,t.y+Math.cos(t.heading)*t.r*.4),i.rotation.set(-1.25,t.heading,m*.16,"YXZ"),i.scale.set(l,h,l),u}const d=t.r+75;if(n<d&&t.phase==="move"&&!bn(t.kind)&&t.kind!=="hive"){const m=Math.max(0,Math.sin(e*8+a));o+=m*.4-.12,r+=m*t.r*.25}return t.rising>0&&(r-=t.r*3*(t.rising/sn.pursuit.riseTime)),i.position.set(t.x,t.z+r,t.y),i.rotation.set(o,t.heading,c,"YXZ"),i.scale.set(l,h,l),u}syncViews(t){for(const[e,n]of this.views)t.units.includes(n.unit)||(n.dispose(),this.views.delete(e));for(const e of t.units)this.views.has(e.id)||this.views.set(e.id,new E_(e,this.scene,new Ee(bu(),yu(.5))))}setMenuShot(t){!t&&this.menuShot&&(this.camera.clearViewOffset(),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.resetCamera()),this.menuShot=t}menuCamera(t,e,n){const i=t.angle+Math.sin(n*.22)*.07,a=Math.min(1,Math.max(0,this.camera.aspect-.9));this.camera.position.set(e.x+Math.sin(i)*285,e.y+62+Math.sin(n*.31)*5,e.z+Math.cos(i)*285),this.camera.lookAt(e.x,e.y+74,e.z),this.camera.fov=46;const r=window.innerWidth,o=window.innerHeight;this.camera.setViewOffset(r,o,-.19*a*r,0,r,o)}updateCamera(t,e){var T,M;const n=sn.camera,i=t.player;this.lift+=(this.wantedLift(t)-this.lift)*(this.hasCamPos?1-Math.exp(-6*e):1);const a=Math.min(n.maxPitch,this.pitch+this.lift),r=Math.cos(a),o=Math.sin(this.yaw)*r,c=-Math.sin(a),l=Math.cos(this.yaw)*r,h=-Math.cos(this.yaw),u=Math.sin(this.yaw),f=i.x+h*n.shoulder;(t.grounded||!this.hasCamPos)&&(this.lastGround=t.pz);const d=t.pz-this.lastGround,p=d>0?this.lastGround+Math.min(d,n.jumpBand)*n.jumpFollow+Math.max(0,d-n.jumpBand):t.pz,x=t.grounded?n.heightSharpness:n.airSharpness;this.camGround+=(p-this.camGround)*(this.hasCamPos?1-Math.exp(-x*e):1);const m=this.camGround+n.lookHeight-sn.movement.slide.cameraDrop*(((T=this.focusView)==null?void 0:T.slideAmount)??0),g=i.y+u*n.shoulder,v=new W(f-o*n.distance,Math.max(12,m-c*n.distance),g-l*n.distance);let S=!1;const b=Math.max(m,t.floorZ+30);if(this.world){const y=i.x,N=b,I=i.y;let E=1;for(const P of[0,-20,n.sideClearance])E=Math.min(E,this.world.raycast(y,N,I,v.x+h*P,v.y-Math.abs(P)*.4,v.z+u*P));if(E<1){const P=Math.hypot(v.x-y,v.y-N,v.z-I)||1,k=Math.max(.05,E-sn.map.cameraCollisionPadding/P);v.set(y+(v.x-y)*k,N+(v.y-N)*k,I+(v.z-I)*k),S=!0}}if(this.hasCamPos?S&&v.distanceToSquared(new W(i.x,m,i.y))<this.camPos.distanceToSquared(new W(i.x,m,i.y))?this.camPos.copy(v):this.camPos.lerp(v,1-Math.exp(-14*e)):(this.camPos.copy(v),this.hasCamPos=!0),this.world&&this.camPos.y<this.world.terrainHeight(this.camPos.x,this.camPos.z)+10){this.camPos.copy(v);const y=new W(i.x,b,i.y);for(let N=0;N<12&&this.camPos.y<this.world.terrainHeight(this.camPos.x,this.camPos.z)+10;N++)this.camPos.lerp(y,.2)}this.camera.position.copy(this.camPos),this.camera.lookAt(f+o*10,m+c*10,g+l*10);const R=(M=this.focusView)==null?void 0:M.group;R&&this.camPos.distanceTo(R.position)<75&&(R.visible=!1)}wantedLift(t){if(!this.world)return 0;const e=sn.camera,n=t.player;for(let i=0;i<=e.maxLift;i+=.12){const a=Math.min(e.maxPitch,this.pitch+i),r=Math.cos(a)*e.distance;if(this.world.raycast(n.x,t.pz+18,n.y,n.x-Math.sin(this.yaw)*r,t.pz+e.lookHeight+Math.sin(a)*e.distance,n.y-Math.cos(this.yaw)*r)>=1)return i}return 0}setWorld(t){if(this.world===t)return;this.worldRender&&(this.scene.remove(this.worldRender.group),this.worldRender.group.traverse(r=>{var l;const o=r;(l=o.geometry)==null||l.dispose();const c=o.material;Array.isArray(c)?c.forEach(h=>h.dispose()):c==null||c.dispose()})),this.world=t;const{sky:e,near:n,far:i}=t.stage.look;this.scene.background.set(e);const a=this.scene.fog;a.color.set(e),a.near=n,a.far=i,this.worldRender=new b_(t),this.scene.add(this.worldRender.group)}viewInfo(){const t=Rp.degToRad(this.camera.fov/2);return{yaw:this.yaw,pitch:this.pitch,halfFov:Math.atan(Math.tan(t)*this.camera.aspect),distance:sn.camera.distance}}resetCamera(){this.hasCamPos=!1,this.effects.clear(),this.lift=0,this.yaw=0,this.pitch=sn.camera.startPitch}stats(){return{calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles}}}const te=Z.thirdPerson.map,Ft=te.gridSize,ce=te.blockSize,N_=te.hills.levelHeight,Ue=Vn,Ge=Mo,re=te.edgeThickness*ce;function k_(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Su(s){const t=(e,n)=>{let i=Math.imul(e,374761393)^Math.imul(n,668265263)^Math.imul(s,2246822519);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};return(e,n)=>{const i=Math.floor(e),a=Math.floor(n),r=e-i,o=n-a,c=r*r*(3-2*r),l=o*o*(3-2*o),h=t(i,a),u=t(i+1,a),f=t(i,a+1),d=t(i+1,a+1);return h+(u-h)*c+(f-h)*l+(h-u-f+d)*c*l}}const wu=(s,t)=>s.raised===!0&&t<s.base,Ve=Pt/120,Or=te.trees.scale,hl=te.rocks.scale,Eu=s=>s*s*(3-2*s);function bs(s,t,e){if(s.r>0)return Math.hypot(t-s.x,e-s.y)-s.r;const n=Math.max(Math.abs(t-s.x)-s.hx,0),i=Math.max(Math.abs(e-s.y)-s.hy,0);return Math.hypot(n,i)}class rc{constructor(t,e=As[0]){w(this,"blocks");w(this,"obstacles",[]);w(this,"forest",[]);w(this,"pebbles",[]);w(this,"flowers",[]);w(this,"tufts",[]);w(this,"ruins",[]);w(this,"pools",[]);w(this,"lamps",[]);w(this,"cliffs",new a_);w(this,"pads",[]);w(this,"plateauCount",0);w(this,"highSpots",[]);w(this,"patch");w(this,"pruned",0);w(this,"levels");w(this,"grid",new Lu(Ue,Ge,150));w(this,"maxExtent",1);w(this,"near",[]);this.seed=t,this.stage=e;const n=e.map,i=e.colors,a=k_(t+e.index*7919),r=E=>E[Math.floor(a()*E.length)],o=E=>E.min+a()*(E.max-E.min);this.patch=Su(t^1540483477);const c=Su(t);this.blocks=[];for(let E=0;E<Ft;E++){const P=[];for(let k=0;k<Ft;k++){const L=Math.min(k,E,Ft-1-k,Ft-1-E);P.push({terrain:L<te.edgeThickness?"forest":"grass",height:0,objects:[]})}this.blocks.push(P)}const l=(E,P,k=0)=>Math.min(E,P,Ft-1-E,Ft-1-P)>=te.edgeThickness+k,h=[];for(let E=0;E<800&&h.length<n.mountains;E++){const P=o(te.hills.mountains.radius),k=te.edgeThickness+P*.8,L=k+a()*(Ft-2*k),U=k+a()*(Ft-2*k);Math.hypot(L-Ft/2,U-Ft/2)<te.valleyRadius/ce+P||h.some(z=>Math.hypot(z.x-L,z.y-U)<z.r+P+2)||h.push({x:L,y:U,r:P})}const u=Math.round(o({min:n.ruins.min,max:n.ruins.max+.99})-.49),f=[];for(let E=0;E<600&&this.ruins.length<u;E++){const P=te.edgeThickness+2+Math.floor(a()*(Ft-2*te.edgeThickness-5)),k=te.edgeThickness+2+Math.floor(a()*(Ft-2*te.edgeThickness-5)),L=(P+1)*ce,U=(k+1)*ce;if(!(Math.hypot(L-Ue/2,U-Ge/2)<5.5*ce)&&!h.some(z=>Math.hypot(z.x-P-1,z.y-k-1)<z.r+2)&&!this.ruins.some(z=>Math.hypot(z.x-L,z.y-U)<5*ce)){this.ruins.push({x:L,y:U,hw:0,hd:0}),f.push([P,k]);for(const[z,H]of[[0,0],[1,0],[0,1],[1,1]])this.blocks[k+H][P+z].terrain="ruin"}}const d=new Uint8Array(Ft*Ft);for(const[E,P]of f)for(let k=P-2;k<=P+3;k++)for(let L=E-2;L<=E+3;L++)d[k*Ft+L]=1;for(let E=0;E<Ft;E++)for(let P=0;P<Ft;P++)Math.hypot((P+.5)*ce-Ue/2,(E+.5)*ce-Ge/2)<te.valleyRadius&&(d[E*Ft+P]=1);n.arena>0?d.fill(1):this.addPlateaus(a,d,h);for(const E of h)for(let P=0;P<Ft;P++)for(let k=0;k<Ft;k++){if(!l(k,P)||d[P*Ft+k])continue;const L=Math.hypot(k+.5-E.x,P+.5-E.y)+(c(k*.5+80,P*.5+80)-.5)*1.6;L<E.r&&(this.blocks[P][k].height=Math.max(this.blocks[P][k].height,Math.floor(E.r-L)+1))}const p=[];for(let E=0;E<n.hills;E++)p.push({r:o(te.hills.radius),levels:a()<te.hills.secondLevelChance?2:1});for(let E=0;E<n.bigHills;E++)p.push({r:o(te.hills.big.radius),levels:te.hills.big.levels});for(const E of p){const P=te.edgeThickness+a()*(Ft-2*te.edgeThickness),k=te.edgeThickness+a()*(Ft-2*te.edgeThickness),L=E.r,U=L*(.6+a()*.8);for(let z=0;z<Ft;z++)for(let H=0;H<Ft;H++){if(!l(H,z)||d[z*Ft+H])continue;const q=Math.hypot((H+.5-P)/L,(z+.5-k)/U);if(q>=1)continue;const V=Math.min(E.levels,Math.floor((1-q)*E.levels)+1),K=this.blocks[z][H];K.height=Math.max(K.height,V)}}for(let E=0,P=!0;P&&E<60;E++){P=!1;for(let k=0;k<Ft;k++)for(let L=0;L<Ft;L++){let U=1/0;for(let z=-1;z<=1;z++)for(let H=-1;H<=1;H++){const q=L+H,V=k+z;(H||z)&&q>=0&&V>=0&&q<Ft&&V<Ft&&(U=Math.min(U,this.blocks[V][q].height))}this.blocks[k][L].height>U+1&&(this.blocks[k][L].height=U+1,P=!0)}}this.levels=new Float32Array(Ft*Ft);for(let E=0;E<Ft;E++)for(let P=0;P<Ft;P++)this.levels[E*Ft+P]=this.blocks[E][P].height;for(let E=0;E<Ft;E++)for(let P=0;P<Ft;P++){const k=this.blocks[E][P];if(k.terrain!=="grass")continue;const L=c(P*.3,E*.3),U=c(P*.45+40,E*.45+40);k.terrain=U>.68?"meadow":L>.62?"lightGrass":L<.36?"darkGrass":"grass"}let x=0;for(let E=0;E<Ft;E++)for(let P=0;P<Ft;P++)l(P,E)&&x++;const m=Math.floor((1-te.openFraction)*x),g=new Set,v=(E,P)=>Math.floor(P/ce)*Ft+Math.floor(E/ce),S=(E,P)=>g.has(v(E,P))||g.size<m,b=E=>{this.obstacles.push(E),g.add(v(E.x,E.y))},R=(E,P,k,L)=>{if(this.beyond(E,P)>-k-30)return!1;for(const q of this.pools)if(Math.hypot(E-q.x,P-q.y)<q.r+k+20)return!1;if(Math.hypot(E-Ue/2,P-Ge/2)<te.spawnClearRadius+k||this.blocks[Math.floor(P/ce)][Math.floor(E/ce)].terrain==="ruin")return!1;for(const q of this.obstacles)if(bs(q,E,P)<k+L)return!1;for(const q of this.pads){const V=Math.max(0,Math.min(q.distance+260,(E-q.x)*q.dx+(P-q.y)*q.dy));if(Math.hypot(E-q.x-q.dx*V,P-q.y-q.dy*V)<k+110)return!1}const z=this.cliffs.index(E,P);if(this.cliffs.kind[z]>rn||this.cliffs.perch[z])return!1;const H=this.cliffs.at(E,P);for(let q=0;q<8;q++){const V=q/8*Math.PI*2;if(Math.abs(this.cliffs.at(E+Math.cos(V)*(k+65),P+Math.sin(V)*(k+65))-H)>1)return!1}return!0};for(const E of this.ruins)a()<te.ruinTowers.chance?this.buildTowerRuin(E,a,b):this.buildRuin(E,a,b);this.findHighSpots(),this.addSpecials(a,o,R,S,b);const T=n.flora==="cactus"?.55:n.flora==="dead"?.85:1,M=n.flora==="cactus"?.5:1,y=(E,P,k)=>{const L=(230+a()*120)*k*T,U=this.terrainHeight(E,P);return{kind:"tree",x:E,y:P,r:(13+a()*5)*k,hx:0,hy:0,base:U,top:U+L,trunk:L*.22,canopy:(50+a()*22)*k*M,shade:Math.floor(a()*3)}};for(let E=0,P=0;E<n.groves&&P<900;P++){const k=re+a()*(Ue-2*re),L=re+a()*(Ge-2*re);if(!R(k,L,30,120)||!S(k,L))continue;E++;const U=Math.round(o(te.trees.groveSize));for(let z=0,H=0;z<U&&H<60;H++){const q=a()*Math.PI*2,V=(60+a()*170)*1.4,K=k+Math.cos(q)*V,et=L+Math.sin(q)*V;!R(K,et,26,100)||!S(K,et)||(b(y(K,et,(.9+a()*.35)*Or)),z++)}}for(let E=0,P=0;E<n.boulders&&P<1800;P++){const k=re+a()*(Ue-2*re),L=re+a()*(Ge-2*re),U=(30+a()*26)*hl;if(!R(k,L,U,90)||!S(k,L))continue;const z=this.terrainHeight(k,L);b({kind:"boulder",x:k,y:L,r:U,hx:0,hy:0,base:z,top:z+50+a()*45*hl,trunk:0,canopy:0,shade:Math.floor(a()*4)}),E++}for(let E=0,P=0;E<n.trees&&P<3e3;P++){const k=re+a()*(Ue-2*re),L=re+a()*(Ge-2*re);!R(k,L,22,110)||!S(k,L)||(b(y(k,L,(.95+a()*.5)*Or)),E++)}this.reindex(),this.pruneUnreachable();for(const E of this.obstacles)this.blocks[Math.floor(E.y/ce)][Math.floor(E.x/ce)].objects.push(E);const N=(E,P)=>{this.forest.push({x:E,y:P,base:this.terrainHeight(E,P),height:(220+a()*180)*Or,canopy:(55+a()*30)*Or*.85,shade:Math.floor(a()*3)})};for(let E=0;n.arena>0&&E<620;E++){const P=a()*Math.PI*2,k=n.arena+40+(E<260?a()*90:100+a()*900);N(Ue/2+Math.cos(P)*k,Ge/2+Math.sin(P)*k)}for(let E=0;n.arena===0&&E<Ue;E+=75)for(const P of[0,1,2,3]){const k=re-10-a()*50,L=E+(a()-.5)*40;P===0?N(L,k):P===1?N(L,Ge-k):N(P===2?k:Ue-k,L)}for(let E=0;E<Ft;E++)for(let P=0;P<Ft;P++)if(!(this.blocks[E][P].terrain!=="forest"||n.arena>0))for(let k=0;k<te.trees.edgeTreesPerBlock;k++)N((P+a())*ce,(E+a())*ce);const I=(E,P,k)=>{if(this.beyond(E,P)>0)return!1;for(const L of this.pools)if(Math.hypot(E-L.x,P-L.y)<L.r+k)return!1;this.grid.query(E,P,k+this.maxExtent,this.near);for(const L of this.near)if(bs(L,E,P)<k)return!1;return!0};for(let E=0,P=0;E<n.smallRocks&&P<n.smallRocks*(n.arena>0?40:4);P++){const k=E%4===0&&this.ruins.length?r(this.ruins):null,L=k?k.x+(a()-.5)*560*Ve:re+a()*(Ue-2*re),U=k?k.y+(a()-.5)*560*Ve:re+a()*(Ge-2*re),z=(k?5+a()*12:4+a()*9)*hl;I(L,U,z)&&(this.pebbles.push({x:L,y:U,z:this.terrainHeight(L,U),size:z,shade:Math.floor(a()*4)}),E++)}for(let E=0;this.flowers.length<n.flowers&&E<4e3;E++){const P=re+a()*(Ue-2*re),k=re+a()*(Ge-2*re);if(this.blocks[Math.floor(k/ce)][Math.floor(P/ce)].terrain!=="meadow"&&a()<.7)continue;const U=[Math.floor(a()*i.flowers.length),Math.floor(a()*i.flowers.length)],z=14+Math.floor(a()*26);for(let H=0;H<z&&this.flowers.length<n.flowers;H++){const q=a()*Math.PI*2,V=Math.sqrt(a())*110,K=P+Math.cos(q)*V,et=k+Math.sin(q)*V;I(K,et,6)&&this.flowers.push({x:K,y:et,z:this.terrainHeight(K,et),size:3.5+a()*2.5,shade:a()<.75?U[0]:U[1]})}}for(let E=0;this.tufts.length<n.tufts&&E<n.tufts*3;E++){let P=re+a()*(Ue-2*re),k=re+a()*(Ge-2*re);if(a()<.5&&this.tufts.length){const U=this.tufts[Math.floor(a()*this.tufts.length)];P=U.x+(a()-.5)*90,k=U.y+(a()-.5)*90}!I(P,k,8)||this.blocks[Math.floor(k/ce)][Math.floor(P/ce)].terrain==="ruin"&&a()<.6||this.tufts.push({x:P,y:k,z:this.terrainHeight(P,k),size:12+a()*12,shade:Math.floor(a()*3)})}}buildRuin(t,e,n){const i=Math.floor(e()*4),a=this.terrainHeight(t.x,t.y),r=(p,x,m,g,v,S,b)=>{const[R,T]=Qs(i,x*Ve,m*Ve),[M,y]=i%2?[v*Ve,g*Ve]:[g*Ve,v*Ve];n({kind:p,x:t.x+R,y:t.y+T,r:S*Ve,hx:M,hy:y,base:a,top:a+b*Ve,trunk:0,canopy:0,shade:Math.floor(e()*4)})},o=140+e()*40,c=100+e()*30,l=13;t.hw=(o+60)*Ve,t.hd=(c+60)*Ve;const h=[[-o,-c,o,-c,!0],[-o,c,o,c,!0],[-o,-c,-o,c,!1],[o,-c,o,c,!1]];for(const[p,x,m,g,v]of h){const S=v?m-p:g-x,b=Math.max(3,Math.round(S/62)),R=S/b,T=1+Math.floor(e()*(b-2));for(let M=0;M<b;M++){if(M===T||M===T+1||e()<.25)continue;const y=-S/2+(M+.5)*R,N=45+e()*80;v?r("wall",y,x,R/2+(M===0||M===b-1?l:0),l,0,N):r("wall",p,y,l,R/2,0,N)}}const u=c+75;for(let p=0;p<5;p++)e()<.2||r("pillar",-150+p*75,u,0,0,16,e()<.4?50+e()*30:120+e()*60);r("column",-20+e()*60,u+55,60,16,0,30);const f=-c-95,d=-60+e()*120;r("archPillar",d-60,f,20,20,0,150+e()*20),r("archPillar",d+60,f,20,20,0,55+e()*25),r("lintel",d+10,f-55,75,17,0,32)}addPlateaus(t,e,n){const i=this.stage.map,a=Pt*2,r=this.ruins.map(c=>({x0:c.x-620,y0:c.y-620,x1:c.x+620,y1:c.y+620}));for(const c of n){const l=c.r*.8*ce;r.push({x0:c.x*ce-l,y0:c.y*ce-l,x1:c.x*ce+l,y1:c.y*ce+l})}let o=0;for(let c=0;c<6e3&&o<i.pyramids+i.plateaus;c++){const l=o-i.pyramids,{cells:h,pad:u}=l<0?{cells:U_(te.pyramids.rings,te.pyramids.step),pad:null}:r_(t,l<i.tiered,this.pads.length<i.pads),f=Math.floor(t()*4),d=Math.floor(t()*pe),p=Math.floor(t()*pe),x={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0},m=(b,R,T)=>{const[M,y]=Qs(f,b,R);x.x0=Math.min(x.x0,d*Pt+M-T),x.y0=Math.min(x.y0,p*Pt+y-T),x.x1=Math.max(x.x1,d*Pt+M+T),x.y1=Math.max(x.y1,p*Pt+y+T)};for(const b of h)m((b.i+.5)*Pt,(b.j+.5)*Pt,Pt/2);u&&m(u.x,u.y,80);const g=re+Pt*1.5;if(x.x0<g||x.y0<g||x.x1>Ue-g||x.y1>Ge-g)continue;const v=Math.max(x.x0,Math.min(Ue/2,x.x1))-Ue/2,S=Math.max(x.y0,Math.min(Ge/2,x.y1))-Ge/2;if(!(Math.hypot(v,S)<te.valleyRadius)&&!r.some(b=>x.x0<b.x1+a&&x.x1>b.x0-a&&x.y0<b.y1+a&&x.y1>b.y0-a)){if(r.push(x),o++,this.plateauCount++,this.cliffs.place(h,d,p,f),u){const[b,R]=Qs(f,u.x,u.y),[T,M]=Qs(f,-1,0);this.pads.push({x:d*Pt+b,y:p*Pt+R,z:0,dx:T,dy:M,rise:u.rise,distance:u.distance})}for(let b=Math.floor(x.y0/ce-.5);b<=Math.floor(x.y1/ce-.5)+1;b++)for(let R=Math.floor(x.x0/ce-.5);R<=Math.floor(x.x1/ce-.5)+1;R++)R>=0&&b>=0&&R<Ft&&b<Ft&&(e[b*Ft+R]=1)}}}buildTowerRuin(t,e,n){const i=Math.floor(e()*4),a=te.ruinTowers.height,r=Math.round(t.x/Pt),o=Math.round(t.y/Pt);t.x=r*Pt,t.y=o*Pt,t.hw=t.hd=330*Ve;const c=!0,l=[];for(let p=-2;p<0;p++)for(let x=-2;x<0;x++)l.push({i:x,j:p,kind:rn,lo:a,hi:a,stone:c});const h=sc(a);for(let p=0;p<h;p++)l.push({i:h-1-p,j:-2,kind:as,lo:a*p/h,hi:a*(p+1)/h,stone:c});const u=a+te.plateaus.perchHeight;l.push({i:-2,j:-2,kind:rn,lo:u,hi:u,stone:c,perch:!0}),this.cliffs.place(l,r,o,i);const f=(p,x,m,g,v,S,b,R)=>{const[T,M]=Qs(i,x*Ve,m*Ve),[y,N]=i%2?[v*Ve,g*Ve]:[g*Ve,v*Ve];n({kind:p,x:t.x+T,y:t.y+M,r:S*Ve,hx:y,hy:N,base:b,top:R,trunk:0,canopy:0,shade:Math.floor(e()*4),raised:b>0})},d=a-10;f("wall",-180,130,24,130,0,0,d),f("archPillar",-180,284,28,24,0,0,d),f("archPillar",100,284,28,24,0,0,d),f("lintel",-40,284,112,24,0,d-36,d),f("pillar",205,284,0,0,27,0,d*.66),f("pillar",300,250,0,0,27,0,d*.33);for(const[p,x,m,g]of[[230,40,45,13],[330,110,13,40],[90,120,13,34]])e()<.75&&f("wall",p,x,m,g,0,0,45+e()*45);f("column",30,190,55,15,0,0,30)}addSpecials(t,e,n,i,a){const r=this.stage.map,o=(h,u,f,d,p,x,m)=>{const g=this.terrainHeight(u,f),v={kind:h,x:u,y:f,r:x,hx:d,hy:p,base:g,top:g+m,trunk:0,canopy:0,shade:Math.floor(t()*4)};return a(v),v},c=()=>[re+t()*(Ue-2*re),re+t()*(Ge-2*re)],l=(h,u,f,d)=>{const p=this.terrainHeight(h,u);for(let x=0;x<8;x++){const m=x/8*Math.PI*2;if(Math.abs(this.terrainHeight(h+Math.cos(m)*f,u+Math.sin(m)*f)-p)>d)return!1}return!0};for(let h=0;this.pools.length<r.oases&&h<6e3;h++){const[u,f]=c(),d=260+t()*160;if(!l(u,f,d,1)||!l(u,f,d*.5,1)||!n(u,f,d,160))continue;const p=7+Math.floor(t()*4);for(let x=0;x<p;x++){const m=(x+t()*.6)/p*Math.PI*2,g=d+60+t()*90,v=u+Math.cos(m)*g,S=f+Math.sin(m)*g;if(!n(v,S,20,90))continue;const b=300+t()*130,R=o("tree",v,S,0,0,16,b);R.palm=!0,R.trunk=b*.8,R.canopy=120}this.pools.push({x:u,y:f,r:d})}for(let h=0,u=0;h<r.crypts&&u<4e3;u++){const[f,d]=c();if(!l(f,d,150,14)||!n(f,d,150,110)||!i(f,d))continue;const p=t()<.5;o("crypt",f,d,p?105:80,p?80:105,0,150+t()*40),this.lamps.push({x:f+(p?0:130),y:d+(p?130:0),z:this.terrainHeight(f,d),size:1,shade:0}),h++}for(let h=0,u=0;h<r.plots&&u<4e3;u++){const[f,d]=c();if(!l(f,d,300,40)||!n(f,d,60,200)||!i(f,d))continue;const p=t()<.5,x=Math.round(e({min:3,max:5})),m=Math.round(e({min:2,max:4}));for(let g=0;g<m;g++)for(let v=0;v<x;v++){if(t()<.16)continue;const S=(v-(x-1)/2)*165+(t()-.5)*16,b=(g-(m-1)/2)*215+(t()-.5)*16,R=f+(p?b:S),T=d+(p?S:b);n(R,T,30,70)&&(t()<.12?o("coffin",R,T,p?52:22,p?22:52,0,30):o("grave",R,T,p?9:30,p?30:9,0,66+t()*34))}for(const g of[-1,1]){const v=f+g*(p?m*107+30:x*83+30),S=d+g*40;this.beyond(v,S)<-100&&this.lamps.push({x:v,y:S,z:this.terrainHeight(v,S),size:1,shade:0})}h++}for(let h=0;h<r.pillars;h++){const u=(h+.5)/r.pillars*Math.PI*2,f=r.arena*(h%2?.5:.76);o("pillar",Ue/2+Math.cos(u)*f,Ge/2+Math.sin(u)*f,0,0,52,h%3===2?130:330+t()*90)}}findHighSpots(){const t=this.cliffs;for(let e=0;e<pe;e++)for(let n=0;n<pe;n++){const i=e*pe+n;t.kind[i]===rn&&this.highSpots.push({x:(n+.5)*Pt,y:(e+.5)*Pt,z:t.lo[i],perch:t.perch[i]===1})}for(let e=0;e<Ft;e++)for(let n=0;n<Ft;n++){if(this.blocks[e][n].height<3)continue;const i=(n+.5)*ce,a=(e+.5)*ce;this.highSpots.push({x:i,y:a,z:this.terrainHeight(i,a),perch:!1})}}reindex(){this.grid.rebuild(this.obstacles),this.maxExtent=1;for(const t of this.obstacles)this.maxExtent=Math.max(this.maxExtent,t.r,Math.hypot(t.hx,t.hy))}pruneUnreachable(){for(let t=0;t<5;t++){const e=new Gf(this),n=e.walkableFrom(Ue/2,Ge/2),i=[];for(let r=0;r<n.length;r++){if(n[r]||e.blocked[r])continue;const o=(r%e.cols+.5)*e.cell,c=(Math.floor(r/e.cols)+.5)*e.cell;this.beyond(o,c)>0||e.height[r]>this.terrainHeight(o,c)+1||this.cliffs.isPerch(o,c)||i.push([o,c])}if(!i.length)return;const a=this.obstacles.length;if(this.obstacles=this.obstacles.filter(r=>!i.some(([o,c])=>bs(r,o,c)<90)),this.pruned+=a-this.obstacles.length,this.reindex(),this.obstacles.length===a)return}}terrainHeight(t,e){return Math.max(this.hillHeight(t,e),this.cliffs.at(t,e))}hillHeight(t,e){const n=t/ce-.5,i=e/ce-.5,a=Math.floor(n),r=Math.floor(i),o=Eu(n-a),c=Eu(i-r),l=this.levels,h=(d,p)=>l[(p<0?0:p>=Ft?Ft-1:p)*Ft+(d<0?0:d>=Ft?Ft-1:d)],u=h(a,r)+(h(a+1,r)-h(a,r))*o,f=h(a,r+1)+(h(a+1,r+1)-h(a,r+1))*o;return(u+(f-u)*c)*N_}inForest(t,e,n){return this.beyond(t,e)>-n}beyond(t,e){const n=this.stage.map.arena;return n>0?Math.hypot(t-Ue/2,e-Ge/2)-n:Math.max(re-t,re-e,t-(Ue-re),e-(Ge-re))}heightAt(t,e,n=Number.MAX_VALUE){let i=this.terrainHeight(t,e);this.grid.query(t,e,this.maxExtent,this.near);for(const a of this.near)a.top>i&&!wu(a,n)&&bs(a,t,e)<=0&&(i=a.top);return i}support(t,e,n,i,a){const r=i+a;let o=this.terrainHeight(t,e);o=Math.max(o,this.cliffs.ledge(t,e,n,r,(c,l)=>Math.max(this.cliffs.extend(t,e,c,l),this.hillHeight(c,l)))),this.grid.query(t,e,n+this.maxExtent,this.near);for(const c of this.near)c.top>o&&c.top<=r&&bs(c,t,e)<n&&(o=c.top);return o}wall(t,e,n,i,a){if(this.inForest(t,e,n))return!0;const r=i+a;if(this.hillHeight(t,e)>r||this.cliffs.above(t,e,n,r))return!0;this.grid.query(t,e,n+this.maxExtent,this.near);for(const o of this.near)if(o.top>r&&!wu(o,i)&&bs(o,t,e)<n)return!0;return!1}solidAt(t,e,n,i){const a=this.terrainHeight(t,e);if(n<a)return!0;if(this.inForest(t,e,0))return n<a+te.forestHeight;this.grid.query(t,e,i+this.maxExtent,this.near);for(const r of this.near)if(n<r.top&&n>r.base-10&&bs(r,t,e)<i)return!0;return!1}raycast(t,e,n,i,a,r){return this.segment(t,n,e,i,r,a)}lineOfSight(t,e,n,i,a,r){return this.segment(t,e,n,i,a,r)>=.999}segment(t,e,n,i,a,r){let o=1;const c=i-t,l=a-e,h=r-n,u=Math.hypot(c,l);this.grid.query((t+i)/2,(e+a)/2,u/2+this.maxExtent,this.near);for(const d of this.near){const p=d.r>0?d.r:d.hx,x=d.r>0?d.r:d.hy;let m=0,g=o,v=!0;if(d.r>0){const S=t-d.x,b=e-d.y,R=c*c+l*l,T=S*S+b*b-d.r*d.r;if(R<1e-9)v=T<=0;else{const M=S*c+b*l,y=M*M-R*T;if(y<0)v=!1;else{const N=Math.sqrt(y);m=Math.max(m,(-M-N)/R),g=Math.min(g,(-M+N)/R),m>g&&(v=!1)}}}for(let S=d.r>0?2:0;S<3&&v;S++){const b=S===0?t:S===1?e:n,R=S===0?c:S===1?l:h,T=S===0?d.x-p:S===1?d.y-x:d.base-10,M=S===0?d.x+p:S===1?d.y+x:d.top;if(Math.abs(R)<1e-9){(b<T||b>M)&&(v=!1);continue}let y=(T-b)/R,N=(M-b)/R;y>N&&([y,N]=[N,y]),m=Math.max(m,y),g=Math.min(g,N),m>g&&(v=!1)}v&&m<o&&(o=m)}const f=Math.max(1,Math.ceil(Math.max(u,Math.abs(h))/14));for(let d=1;d<=f;d++){const p=d/f;if(p>=o)break;const x=t+c*p,m=e+l*p,g=n+h*p,v=this.terrainHeight(x,m);if(g<v-1||this.inForest(x,m,0)&&g<v+te.forestHeight){let S=p-1/f,b=p;for(let R=0;R<5;R++){const T=(S+b)/2,M=t+c*T,y=e+l*T,N=n+h*T,I=this.terrainHeight(M,y);N<I-1||this.inForest(M,y,0)&&N<I+te.forestHeight?b=T:S=T}o=S;break}}return o}}function Tu(){return new rc(Math.floor(Math.random()*1e9))}function U_(s,t){const e=s*2+1,n=[];for(let i=0;i<e;i++)for(let a=0;a<e;a++){const r=Math.min(a,i,e-1-a,e-1-i);if(!(r<s&&(a===s||i===s))){n.push({i:a,j:i,kind:rn,lo:t*Math.min(s,r+1),hi:t*Math.min(s,r+1),stone:!0});continue}const c=a===s?i<s?Fc:_o:a<s?es:as;n.push({i:a,j:i,kind:c,lo:t*r,hi:t*(r+1),stone:!0})}return n}class Yf{constructor(){w(this,"buf",new ArrayBuffer(65536));w(this,"v",new DataView(this.buf));w(this,"n",0)}room(t){if(this.n+t>this.buf.byteLength){const n=new ArrayBuffer(this.buf.byteLength*2);new Uint8Array(n).set(new Uint8Array(this.buf)),this.buf=n,this.v=new DataView(n)}const e=this.n;return this.n+=t,e}reset(){return this.n=0,this}u8(t){this.v.setUint8(this.room(1),Math.max(0,Math.min(255,Math.round(t))))}u16(t){this.v.setUint16(this.room(2),Math.max(0,Math.min(65535,Math.round(t))))}i16(t){this.v.setInt16(this.room(2),Math.max(-32768,Math.min(32767,Math.round(t))))}u32(t){this.v.setUint32(this.room(4),t)}f32(t){this.v.setFloat32(this.room(4),t)}angle(t){this.v.setUint8(this.room(1),Math.round(t/(Math.PI*2)*256)&255)}list(t,e,n){const i=Math.min(t.length,e);this.u16(i);for(let a=0;a<i;a++)n(t[a])}done(){return this.buf.slice(0,this.n)}}class Zf{constructor(t){w(this,"v");w(this,"n",0);this.v=new DataView(t)}at(t){const e=this.n;return this.n+=t,e}u8(){return this.v.getUint8(this.at(1))}u16(){return this.v.getUint16(this.at(2))}i16(){return this.v.getInt16(this.at(2))}u32(){return this.v.getUint32(this.at(4))}f32(){const t=this.v.getFloat32(this.at(4));return Number.isFinite(t)?t:0}angle(){return this.v.getUint8(this.at(1))/256*Math.PI*2}list(t){const e=this.u16();for(let n=0;n<e;n++)t()}}class ka{constructor(){w(this,"x0",0);w(this,"y0",0);w(this,"z0",0);w(this,"x1",0);w(this,"y1",0);w(this,"z1",0);w(this,"t",1)}to(t,e,n,i){const a=Math.abs(e-t.x)+Math.abs(n-t.y)>400;this.x0=a?e:t.x,this.y0=a?n:t.y,this.z0=a?i:t.z,this.x1=e,this.y1=n,this.z1=i,this.t=0}step(t,e,n){this.t>=1||(this.t=Math.min(1,this.t+e/n),t.x=this.x0+(this.x1-this.x0)*this.t,t.y=this.y0+(this.y1-this.y0)*this.t,t.z=this.z0+(this.z1-this.z0)*this.t)}}const Kf=(s,t)=>Math.atan2(Math.sin(t-s),Math.cos(t-s)),Au=Z.thirdPerson.coop,Jf=4,ho=65535/Vn,Qf=8,yi=4,jf=["move","windup","dash","recover","fuse","blink"],td=["arrow","boomerang","wisp","axe","knife","fireball","ice","flask","tornado"],vi={down:1,busy:2,grounded:4,sliding:8,breath:16,attack:32},ws={flash:8,poison:16,slow:32,leaping:64,rising:128,climbing:256},F_=s=>Math.atan2(Math.sin(s),Math.cos(s)),O_=new Yf;function z_(s,t,e){const n=O_.reset(),i=s.focusOf(t).player,a=l=>(l.x-i.x)**2+(l.y-i.y)**2<Au.viewRange**2,r=l=>{n.u16(l.x*ho),n.u16(l.y*ho),n.i16(l.z*Qf)},o=l=>{n.i16(l.vx*yi),n.i16(l.vy*yi),n.i16(l.vz*yi)};n.u32(e),n.f32(s.time),n.f32(s.freezeTime),n.list(s.units,Au.maxPlayers,l=>{const h=l.player,u=l.weapon("torch"),f=vi;n.u8(l.id),n.u8((l.down?f.down:0)|(l.busy?f.busy:0)|(l.grounded?f.grounded:0)|(l.sliding?f.sliding:0)|(u!=null&&u.active?f.breath:0)|(l.attack>.5?f.attack:0)),n.f32(h.x),n.f32(h.y),n.f32(l.pz),n.i16(l.pvz*yi),n.i16(F_(l.heading)*1e4),n.f32(h.hp),n.u8(h.invuln*50),n.u8(h.invisTime*25),n.u8(l.revive*255),n.angle((u==null?void 0:u.aim)??0)}),n.list(s.enemies.filter(l=>!l.dead&&(bn(l.kind)||a(l))),65535,l=>{const h=ws;n.u16(l.id&65535),n.u8(xo.indexOf(l.kind)),r(l),n.angle(l.phase==="windup"?Math.atan2(l.dirX,l.dirY):l.heading),n.u16(jf.indexOf(l.phase)|(l.flash>0?h.flash:0)|(l.poisonTime>0?h.poison:0)|(l.slowTime>0||l.chill>0?h.slow:0)|(l.leaping?h.leaping:0)|(l.rising>0?h.rising:0)|(l.climbing?h.climbing:0)),n.u8((l.phase==="move"?l.fireTimer:l.phaseTimer)*50)}),n.list(s.bullets.filter(a),500,l=>{n.u8(td.indexOf(l.kind)),r(l),o(l),n.u8((l.size??1)*40)}),n.list(s.shots.filter(a),600,l=>{r(l),o(l),n.u8(l.r*4)}),n.list(s.gems.filter(a),Z.xp.maxGemsOnField,l=>{n.u16(l.id),r(l),n.u8(l.value)}),n.list(s.loot.coins.filter(a),Z.gold.maxOnField,l=>{n.u16(l.id),r(l),n.u8(l.value)});const c=s.units.flatMap(l=>l.weapons.flatMap(h=>h instanceof la?h.runes.map(u=>({u:l,r:u})):[]));return n.list(c,192,({u:l,r:h})=>{n.u8(l.id),r(h),n.u16(h.t*100)}),n.done()}const Mn=s=>Math.round(s*1e3)/1e3;function Ru(s){const t=s.boss&&!s.boss.dead?s.boss:null;return{kills:s.kills,threat:s.threatLevel,hordeLeft:Mn(s.hordeLeft),stageTime:Mn(s.run.time),altar:s.run.altar&&[Hf.indexOf(s.run.altar.phase),Mn(s.run.altar.age)],boss:t&&{id:t.id&65535,hp:Math.round(t.hp),max:Math.round(t.maxHp)},units:s.units.map(e=>{const n=e.player;return{id:e.id,level:n.level,xp:Mn(n.xp),xpToNext:n.xpToNext,shield:Mn(n.shield),gold:Mn(n.gold),stats:Object.fromEntries(Object.entries(n.stats).map(([i,a])=>[i,Mn(a)])),augments:[...n.augments].map(([i,a])=>[i,a.level,Mn(a.bonus)]),items:[...n.items],weapons:e.weapons.map(i=>[i.id,i.level,Math.round(i.damageDone),i.kills,Math.round(i.currentDps(s.time)),Mn(i.acquiredAt)]),extra:{...e.extra},taken:[...e.taken],chestsOpened:e.chestsOpened,buffs:[Mn(n.rageTime),Mn(n.doubleXpTime),Mn(n.overdriveTime),Mn(n.speedBoostTime)]}}),medkits:s.loot.medkits.map(e=>({x:e.x,y:e.y,z:e.z,life:Mn(e.life),dead:!1})),crates:s.loot.crates.map(e=>({x:e.x,y:e.y,z:e.z,floor:e.floor,dead:!1})),powerups:s.loot.powerups.map(e=>({kind:e.kind,x:e.x,y:e.y,z:e.z,life:Mn(e.life),dead:!1})),opened:s.loot.chests.flatMap((e,n)=>e.opened?[n]:[]),shrines:s.shrines.list.map(e=>e.done?-1:Mn(e.charge))}}function B_(s,t,e){const n=s.run.altar;return{stage:s.world.stage.index,next:e,altar:n&&[n.x,n.y,n.z],seed:s.world.seed,check:ed(s.world),you:t,team:s.units.map(i=>({id:i.id,name:i.name,hero:i.hero.id})),chests:s.loot.chests.map(i=>[i.x,i.y,i.z]),shrines:s.shrines.list.map(i=>[i.x,i.y,i.z,i.color])}}function ed(s){let t=7;const e=90;for(let n=0;n<e*e;n++){const i=s.heightAt((n%e+.5)*Vn/e,(Math.floor(n/e)+.5)*Vn/e);t=Math.imul(t,31)+Math.round(i/4)|0}return t}function H_(s,t){const e=s.player;e.level=t.level,e.xp=t.xp,e.xpToNext=t.xpToNext,e.shield=t.shield,e.gold=t.gold,Object.assign(e.stats,t.stats),e.augments=new Map(t.augments.map(([n,i,a])=>[n,{level:i,bonus:a}])),e.items=new Map(t.items),[e.rageTime,e.doubleXpTime,e.overdriveTime,e.speedBoostTime]=t.buffs,s.extra={...t.extra},s.taken=new Map(t.taken),s.chestsOpened=t.chestsOpened;for(const[n,i,a,r,o,c]of t.weapons){let l=s.weapon(n);l||(l=$f(n),l.owner=s,s.weapons.push(l)),l.level=i,l.damageDone=a,l.kills=r,l.hostDps=o,l.acquiredAt=c}}const zr=Z.thirdPerson.coop,G_=.25,V_=25e3,Br=1500,W_=new Set(["horde","bossWarning","nuke","powerup","reaper","portal"]);function Cu(s,t){return String(s??"").replace(/[^\p{L}\p{N} _.'-]/gu,"").trim().slice(0,12)||t}const uo=s=>hi.find(t=>t.id===s)??hi[0];class Oc{constructor(t,e,n){w(this,"role","host");w(this,"phase","lobby");w(this,"guests",[]);w(this,"sim",null);w(this,"seq",0);w(this,"snapTimer",0);w(this,"stateTimer",0);w(this,"loadTimer");w(this,"shown",new WeakSet);this.room=t,this.me=e,this.on=n}static async open(t,e,n){const i=[];let a=null;const r=await yM(o=>a?a.greet(o):i.push(o));return a=new Oc(r,{id:0,name:Cu(t,"Player 1"),hero:e},n),i.forEach(o=>a.greet(o)),a}get code(){return this.room.code}get team(){return[this.me,...this.guests].map(({id:t,name:e,hero:n})=>({id:t,name:e,hero:n}))}leave(){clearTimeout(this.loadTimer),this.toAll({t:"end"}),setTimeout(()=>this.room.leave(),200),this.guests=[]}greet(t){const e=n=>{t.send({t:"refuse",why:n}),setTimeout(()=>t.close(),500)};t.onMessage=n=>{if(n.t!=="hello")return;if(n.v!==Jf)return e("You and the host have different versions of the game. Reload the page and try again.");if(this.phase!=="lobby")return e("That game has already started. Ask the host to go back to hero select.");if(this.guests.length+1>=zr.maxPlayers)return e("That room is full.");let i=1;for(;this.guests.some(r=>r.id===i);)i++;const a={id:i,name:Cu(n.name,`Player ${i+1}`),hero:uo(n.hero),link:t,ready:!1,seq:0,glide:new ka,at:{x:0,y:0,z:0},heading:0,events:[]};this.guests.push(a),this.guests.sort((r,o)=>r.id-o.id),t.onMessage=r=>this.message(a,r),t.onFast=r=>this.moved(a,r),t.onClose=()=>this.gone(a),this.lobby()}}gone(t){var n;const e=this.guests.indexOf(t);e<0||(this.guests.splice(e,1),(n=this.sim)==null||n.removeUnit(t.id),this.on.left(t.name),this.phase==="loading"&&this.checkReady(),this.lobby())}lobby(){const t=this.team.map(e=>({id:e.id,name:e.name,hero:e.hero.id}));for(const e of this.guests)e.link.send({t:"lobby",you:e.id,phase:this.phase,players:t});this.on.changed()}setHero(t){this.me.hero=t,this.lobby()}toLobby(){this.phase="lobby",this.sim=null,this.lobby()}begin(t,e=!1){this.sim=t,this.phase="loading",this.seq=0,this.snapTimer=0,this.stateTimer=0;for(const n of this.guests){n.ready=!1,n.seq=0,n.events=[],n.glide=new ka;const i=this.unit(n);i&&(n.at={x:i.player.x,y:i.player.y,z:i.pz},n.heading=i.heading),n.link.send({t:"start",...B_(t,n.id,e)})}clearTimeout(this.loadTimer),this.loadTimer=setTimeout(()=>this.go(),V_),this.checkReady()}checkReady(){this.guests.every(t=>t.ready)&&this.go()}go(){this.phase==="loading"&&(clearTimeout(this.loadTimer),this.phase="running",this.toAll({t:"go"}),this.on.go())}over(t){!this.sim||this.phase!=="running"||(this.phase="over",this.toAll({t:"state",s:Ru(this.sim)}),this.toAll({t:"over",time:this.sim.time,won:t}))}unit(t){var e;return(e=this.sim)==null?void 0:e.units.find(n=>n.id===t.id)}toAll(t){for(const e of this.guests)e.link.send(t)}message(t,e){e.t==="hero"&&this.phase==="lobby"?(t.hero=uo(e.hero),this.lobby()):e.t==="ready"&&(t.ready=!0,this.phase==="loading"&&this.checkReady());const n=this.sim,i=this.unit(t);!n||!i||this.phase!=="running"||(e.t==="use"&&n.as(i,()=>n.interact()),e.n===i.choices.serial&&(e.t==="pick"?n.as(i,()=>i.choices.pick(Number(e.i),n)):e.t==="reroll"&&n.as(i,()=>i.choices.reroll())&&this.showCards(i)))}moved(t,e){const n=this.unit(t);if(!(!n||this.phase!=="running"))try{const i=new Zf(e),a=i.u32();if(a<=t.seq)return;t.seq=a;const r=Math.max(0,Math.min(Vn,i.f32())),o=Math.max(0,Math.min(Vn,i.f32())),c=Math.max(-1e3,Math.min(6e3,i.f32())),l=i.i16()/yi,h=i.i16()/1e4,u=i.u8(),f=i.f32(),d=i.f32(),p=i.f32();if(n.down)return;t.glide.to(t.at,r,o,c),t.heading=h,n.pvz=l,n.moving=(u&1)!==0,n.grounded=(u&vi.grounded)!==0,n.sliding=(u&vi.sliding)!==0,n.player.facingX=Math.sin(h),n.player.facingY=Math.cos(h),n.view.yaw=f,n.view.pitch=d,n.view.halfFov=p}catch{}}beforeStep(t){for(const e of this.guests){const n=this.unit(e);n&&(e.glide.step(e.at,t,1.3/zr.inputRate),n.player.x=e.at.x,n.player.y=e.at.y,n.pz=e.at.z,n.heading+=Kf(n.heading,e.heading)*Math.min(1,t*14))}}afterSteps(t){const e=this.sim;if(!(!e||this.phase!=="running")){if(this.collectEffects(e),this.snapTimer-=t,this.snapTimer<=0){this.snapTimer=Math.max(0,this.snapTimer+1/zr.snapshotRate),this.seq++;for(const n of this.guests){const i=this.unit(n);i&&(n.link.sendFast(z_(e,i,this.seq)),n.events.length>0&&n.link.send({t:"ev",l:n.events}),n.events=[])}}this.stateTimer-=t,this.stateTimer<=0&&(this.stateTimer=G_,this.toAll({t:"state",s:Ru(e)}))}}showCards(t){const e=this.guests.find(a=>a.id===t.id),n=t.choices;if(!e||!n.current)return;const i=n.cards.map(({title:a,tag:r,desc:o,lines:c,color:l,rarity:h,icon:u})=>({title:a,tag:r,desc:o,lines:c,color:l,rarity:h??"",...u&&{icon:u}}));e.link.send({t:"cards",n:n.serial,title:n.current.title,color:n.current.color,cards:i,rerolls:n.rerolls})}cardsDone(t){var e;this.stateTimer=0,(e=this.guests.find(n=>n.id===t.id))==null||e.link.send({t:"picked"})}tellNear(t,e,n,i){for(const a of this.guests){const r=this.unit(a);if(!r||!this.sim)continue;const o=this.sim.focusOf(r).player;(o.x-t)**2+(o.y-e)**2<n*n&&a.events.push(i)}}unitAt(t){var e,n;return((n=(e=this.sim)==null?void 0:e.units.find(i=>i.id===t))==null?void 0:n.player)??{x:0,y:0}}collectEffects(t){const e=a=>a.filter(r=>this.shown.has(r)?!1:(this.shown.add(r),!0)),n=Math.round,i=zr.viewRange;for(const a of e(t.rings))this.tellNear(a.x,a.y,i,["r",n(a.x),n(a.y),n(a.z),n(a.maxR)]);for(const a of e(t.bolts))this.tellNear(a.points[0],a.points[1],i,["z",a.size,...a.points.map(n)]);for(const a of e(t.blasts))this.tellNear(a.x,a.y,i,["x",n(a.x),n(a.y),n(a.z),n(a.r),a.kind]);for(const a of e(t.zones))this.tellNear(a.x,a.y,i,["q",a.kind,n(a.x),n(a.y),n(a.z),n(a.r),a.delay,a.life,a.hostile?1:0]);for(const a of e(t.slashes))this.tellNear(this.unitAt(a.unit).x,this.unitAt(a.unit).y,i,["w",a.unit,a.angle,a.half,n(a.r),a.dir]);for(const a of e(t.beams))this.tellNear(a.x0,a.y0,i,["m",n(a.x0),n(a.y0),n(a.z0),n(a.x1),n(a.y1),n(a.z1),a.width])}route(t,e){const n=()=>e().me===e().local,i=a=>{var r;(r=this.guests.find(o=>o.id===e().me.id))==null||r.events.push(a)};return{...t,sound:(a,r,o)=>{if(r===void 0||o===void 0){const l=W_.has(a);if((l||n())&&t.sound(a),l)for(const h of this.guests)h.events.push(["s",a]);else n()||i(["s",a]);return}const c=e().focusOf(e().local).player;(c.x-r)**2+(c.y-o)**2<Br*Br&&t.sound(a,r,o);for(const l of this.guests){const h=this.unit(l);if(!h||l.events.length>150)continue;const u=e().focusOf(h).player;(u.x-r)**2+(u.y-o)**2<Br*Br&&l.events.push(["s",a,Math.round(r),Math.round(o)])}},damage:(a,r,o,c)=>{var l;n()?(l=t.damage)==null||l.call(t,a,r,o,c):i(["d",a.id&65535,Math.round(a.x),Math.round(a.y),Math.round(a.z+a.r*2+10),Math.round(r*10)/10,c?2:o?1:0])},playerHurt:a=>{n()?t.playerHurt(a):i(["h",a])},banner:(a,r,o,c)=>{var l;if((!c||n())&&((l=t.banner)==null||l.call(t,a,r,o)),c)n()||i(["b",a,r,o]);else for(const h of this.guests)h.events.push(["b",a,r,o])}}}}const nd=Z.thirdPerson,Hr=1.25/nd.coop.snapshotRate;class X_{constructor(t){w(this,"seq",0);w(this,"enemies",new Map);w(this,"gems",new Map);w(this,"coins",new Map);w(this,"unitGlides",new Map);w(this,"boss",null);this.sim=t}step(t,e,n,i,a){const r=this.sim,o=r.local;r.time+=t,r.run.time+=t,r.run.altar&&(r.run.altar.age+=t),r.freezeTime=Math.max(0,r.freezeTime-t),r.moveLocal(t,e,n,i,a),r.shrines.locate(o),r.run.locate(o),r.loot.findChest(o);for(const l of r.units){const h=l.player;h.invuln=Math.max(0,h.invuln-t);const u=this.unitGlides.get(l.id);l!==o&&u&&(u.glide.step(u.at,t,Hr),h.x=u.at.x,h.y=u.at.y,l.pz=u.at.z,l.heading+=Kf(l.heading,u.heading)*Math.min(1,t*14)),r.me=l;for(const f of l.weapons)if(f instanceof Nc||f instanceof kc)f.place(t,r);else if(f instanceof Uc)f.shape(r);else if(f instanceof la)for(const d of f.runes)d.t+=t}r.me=o;for(const l of this.enemies.values())l.glide.step(l,t,Hr),l.fireTimer=Math.max(0,l.fireTimer-t),l.phaseTimer=Math.max(0,l.phaseTimer-t),l.flash>0&&(l.flash-=t),l.rising=Math.max(.001,l.rising-t)*+(l.rising>0);for(const l of this.gems.values())l.glide.step(l,t,Hr);for(const l of this.coins.values())l.glide.step(l,t,Hr);for(const l of[r.bullets,r.shots])for(const h of l)h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t;for(const l of r.rings)l.age+=t;const c=Z.weapons.pulse;r.rings=r.rings.filter(l=>l.age<c.expandTime+c.fadeTime);for(const l of r.shrines.list)l.done&&(l.doneAge+=t);for(const l of[...r.loot.medkits,...r.loot.powerups])l.life-=t;r.ageEffects(t)}input(t,e){const n=this.sim.local,i=vi;return t.reset(),t.u32(e),t.f32(n.player.x),t.f32(n.player.y),t.f32(n.pz),t.i16(n.pvz*yi),t.i16(Math.atan2(Math.sin(n.heading),Math.cos(n.heading))*1e4),t.u8((n.moving?1:0)|(n.grounded?i.grounded:0)|(n.sliding?i.sliding:0)),t.f32(n.view.yaw),t.f32(n.view.pitch),t.f32(n.view.halfFov),t.done()}snapshot(t){var u;const e=this.sim,n=new Zf(t),i=n.u32();if(i<=this.seq)return;this.seq=i;const a=n.f32();Math.abs(a-e.time)>.25?e.time=a:e.time+=(a-e.time)*.1,e.freezeTime=n.f32();const r=()=>({x:n.u16()/ho,y:n.u16()/ho,z:n.i16()/Qf}),o=()=>({vx:n.i16()/yi,vy:n.i16()/yi,vz:n.i16()/yi});n.list(()=>{const f=n.u8(),d=e.units.find(I=>I.id===f),p=n.u8(),x=n.f32(),m=n.f32(),g=n.f32(),v=n.i16()/yi,S=n.i16()/1e4,b=n.f32(),R=n.u8()/50,T=n.u8()/25,M=n.u8()/255,y=n.angle();if(!d)return;d.down=(p&vi.down)!==0,d.busy=(p&vi.busy)!==0,d.player.hp=b,d.player.invuln=R,d.player.invisTime=T,d.revive=M,p&vi.attack&&d.attack<.4&&(d.attack=1);const N=d.weapon("torch");N&&(N.active=(p&vi.breath)!==0,N.aim=y),d!==e.local&&(d.grounded=(p&vi.grounded)!==0,d.sliding=(p&vi.sliding)!==0,d.pvz=v,this.moveUnit(d,x,m,g,S))}),n.list(()=>{const f=n.u16(),d=xo[n.u8()]??"runner",p=r(),x=n.angle(),m=n.u16(),g=n.u8()/50;let v=this.enemies.get(f);!v||v.kind!==d?(v=Object.assign(e.makeEnemy(d,p.x,p.y,p.z),{id:f,glide:new ka,seen:0}),this.enemies.set(f,v)):v.glide.to(v,p.x,p.y,p.z),v.seen=i,v.phase=jf[m&7]??"move",v.heading=x,v.dirX=Math.sin(x),v.dirY=Math.cos(x),v.fireTimer=g,v.phaseTimer=g,v.speed=ve[d].speed*e.scale.speed,v.flash=m&ws.flash?Z.feel.hitFlashTime:0,v.poisonTime=m&ws.poison?1:0,v.slowTime=m&ws.slow?1:0,v.leaping=(m&ws.leaping)!==0,v.climbing=(m&ws.climbing)!==0,m&ws.rising?v.rising<=0&&(v.rising=nd.pursuit.riseTime):v.rising=0});for(const[f,d]of this.enemies)d.seen!==i&&this.enemies.delete(f);e.enemies=[...this.enemies.values()],this.findBoss(),e.bullets.length=0;const c=e.local.weapons[0];n.list(()=>{const f=td[n.u8()]??"arrow";e.bullets.push({kind:f,...r(),...o(),size:n.u8()/40,r:4,damage:0,crit:!1,pierce:0,life:1,knockback:0,hit:[],source:c,dead:!1})}),e.shots.length=0,n.list(()=>{e.shots.push({...r(),...o(),r:n.u8()/4,damage:0,life:1,dead:!1})});const l=(f,d)=>{n.list(()=>{const p=n.u16(),x=r(),m=n.u8(),g=f.get(p);g?(g.glide.to(g,x.x,x.y,x.z),g.seen=i):f.set(p,Object.assign(d(p,x,m),{glide:new ka,seen:i}))});for(const[p,x]of f)x.seen!==i&&f.delete(p);return[...f.values()]},h=(f,d,p)=>({id:f,...d,vz:0,value:p,magnet:!1,speed:0,dead:!1});e.gems=l(this.gems,h),e.loot.coins=l(this.coins,h);for(const f of e.units)(u=f.weapon("mine"))==null||u.runes.splice(0);n.list(()=>{var m;const f=n.u8(),d=r(),p=n.u16()/100,x=(m=e.units.find(g=>g.id===f))==null?void 0:m.weapon("mine");x==null||x.runes.push({...d,t:p,dead:!1})})}moveUnit(t,e,n,i,a){let r=this.unitGlides.get(t.id);r||(r={glide:new ka,at:{x:e,y:n,z:i},heading:a},this.unitGlides.set(t.id,r)),r.glide.to(r.at,e,n,i),r.heading=a}state(t){const e=this.sim;e.kills=t.kills,e.threatLevel=t.threat,e.hordeLeft=t.hordeLeft,Math.abs(e.run.time-t.stageTime)>.25&&(e.run.time=t.stageTime),t.altar&&e.run.altar&&(e.run.altar.phase=Hf[t.altar[0]]??"idle",e.run.altar.age=t.altar[1]),this.boss=t.boss,this.findBoss();for(const n of t.units){const i=e.units.find(a=>a.id===n.id);i&&H_(i,n)}for(const n of[...e.units])t.units.some(i=>i.id===n.id)||e.removeUnit(n.id);e.loot.medkits=t.medkits,e.loot.crates=t.crates,e.loot.powerups=t.powerups;for(const n of t.opened)e.loot.chests[n]&&(e.loot.chests[n].opened=!0);t.shrines.forEach((n,i)=>{const a=e.shrines.list[i];a&&(a.done=n<0,a.charge=n<0?1:n)})}findBoss(){const t=this.boss,e=t?this.enemies.get(t.id):void 0;this.sim.boss=e??null,!(!t||!e)&&(e.hp=t.hp,e.maxHp=t.max)}}const q_=Z.thirdPerson.coop;class zc{constructor(t,e,n){w(this,"role","guest");w(this,"phase","lobby");w(this,"team",[]);w(this,"myId",-1);w(this,"replica",null);w(this,"sim",null);w(this,"writer",new Yf);w(this,"seq",0);w(this,"inputTimer",0);w(this,"serial",-1);w(this,"done",!1);this.room=t,this.link=e,this.on=n}static async join(t,e,n,i){const{room:a,link:r}=await bM(t),o=new zc(a,r,i);return await new Promise((c,l)=>{const h=setTimeout(()=>l(new Error("The host did not answer.")),1e4);r.onMessage=u=>{clearTimeout(h),u.t==="lobby"?(o.message(u),c()):l(new Error(typeof u.why=="string"?u.why:"The host turned you away."))},r.onClose=()=>l(new Error("The connection was lost.")),r.send({t:"hello",v:Jf,name:e,hero:n.id})}).catch(c=>{throw a.leave(),c}),r.onMessage=c=>o.message(c),r.onFast=c=>{var l;if(o.phase==="running")try{(l=o.replica)==null||l.snapshot(c)}catch(h){if(!(h instanceof RangeError))throw h}},r.onClose=()=>o.end("The connection to the host was lost."),o}get code(){return this.room.code}leave(){this.done=!0,this.link.close(),this.room.leave()}end(t){this.done||(this.leave(),this.on.lost(t))}setHero(t){this.link.send({t:"hero",hero:t.id})}ready(t){this.sim=t,this.replica=new X_(t),this.seq=0,this.link.send({t:"ready"})}step(t,e,n,i,a){var r;(r=this.replica)==null||r.step(t,e,n,i,a)}afterSteps(t){!this.replica||this.phase!=="running"||(this.inputTimer-=t,!(this.inputTimer>0)&&(this.inputTimer=Math.max(0,this.inputTimer+1/q_.inputRate),this.link.sendFast(this.replica.input(this.writer,++this.seq))))}use(){this.link.send({t:"use"})}pick(t){this.link.send({t:"pick",i:t,n:this.serial})}reroll(){this.link.send({t:"reroll",n:this.serial})}message(t){var e;switch(t.t){case"lobby":{this.myId=Number(t.you),this.team=t.players.map(i=>({id:i.id,name:String(i.name),hero:uo(i.hero)}));const n=t.phase==="lobby";n&&(this.phase="lobby"),this.on.changed(n);break}case"start":this.phase="loading",this.on.start(t);break;case"go":if(!this.replica)break;this.phase="running",this.on.go();break;case"state":(e=this.replica)==null||e.state(t.s);break;case"ev":for(const n of t.l)this.event(n);break;case"cards":this.serial=Number(t.n),this.on.cards(String(t.title),String(t.color),t.cards,Number(t.rerolls));break;case"picked":this.on.picked();break;case"over":this.phase="over",this.sim&&(this.sim.time=Number(t.time)),this.on.over(t.won===!0);break;case"end":this.end("The host closed the room.");break}}event(t){const e=this.sim;if(!e)return;const[n,...i]=t,a=i;switch(n){case"s":this.on.sound(i[0],i[1],i[2]);break;case"d":this.on.damage(a[0],a[1],a[2],a[3],a[4],a[5]===2?"dot":a[5]===1?"crit":"normal");break;case"h":this.on.hurt(a[0]);break;case"b":this.on.banner(String(i[0]),a[1],i[2]);break;case"r":e.rings.push({x:a[0],y:a[1],z:a[2],maxR:a[3],age:0,hit:new Set,damage:0,crit:!1,source:e.local.weapons[0]});break;case"z":e.bolts.push({size:a[0],points:a.slice(1),age:0});break;case"x":e.blasts.push({x:a[0],y:a[1],z:a[2],r:a[3],age:0,kind:i[4]});break;case"q":e.zones.push({kind:i[0],x:a[1],y:a[2],z:a[3],r:a[4],delay:a[5],life:a[6],hostile:a[7]===1,age:0,damage:0,every:0,tick:0,knockback:0,source:null});break;case"w":e.slashes.push({unit:a[0],angle:a[1],half:a[2],r:a[3],dir:a[4],age:0});break;case"m":e.beams.push({x0:a[0],y0:a[1],z0:a[2],x1:a[3],y1:a[4],z1:a[5],width:a[6],age:0});break}}}function $_(s,t=33){const e=URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), ${t})`],{type:"text/javascript"}));let n=null;document.addEventListener("visibilitychange",()=>{document.hidden&&!n?(n=new Worker(e),n.onmessage=s):document.hidden||(n==null||n.terminate(),n=null)})}const Y_=Z.thirdPerson.coop,Z_={x:0,y:0};class K_{constructor(t,e){w(this,"input");w(this,"renderer");w(this,"hud");w(this,"numbers");w(this,"sfx",new xd);w(this,"sim");w(this,"hero",hM());w(this,"map");w(this,"state","menu");w(this,"coopMode",!1);w(this,"backdrop",null);w(this,"coop",null);w(this,"connecting",!1);w(this,"travelling",!1);w(this,"dealt",null);w(this,"hurtFlash",0);w(this,"lastFrame",0);w(this,"perf",{frames:0,time:0,workMs:0,text:""});w(this,"listener",{x:0,y:0,screenW:1,screenX:()=>.5});w(this,"frame",t=>{const e=performance.now(),n=this.advance(t),i=this.running;this.renderer.draw(this.sim,i?n:0,t/1e3);const a=i&&this.state!=="choosing";this.numbers.draw(this.renderer.camera,i?n:0,Pn.damageNumbers&&a),Pn.damageNumbers||this.numbers.clear(),this.trackPerf(n,performance.now()-e),this.hud.update(this.sim,this.hurtFlash,this.perf.text),this.hud.team.update(this.sim,this.renderer.camera,a),requestAnimationFrame(this.frame)});this.renderer=new D_(t),this.input=new UM(this.renderer.renderer.domElement),this.hud=new IM(e,this.input),this.numbers=new NM(e),this.hud.onHero=i=>this.pickHero(i),this.hud.onHost=i=>void this.host(i),this.hud.onJoin=(i,a)=>void this.join(i,a),this.hud.onLeave=()=>this.leaveRoom(""),this.hud.onPlay=i=>{this.sound("select"),this.openHeroes(i)},this.hud.onMenu=()=>this.toMenu(),window.addEventListener("pagehide",()=>{var i;return(i=this.coop)==null?void 0:i.leave()}),$_(()=>{var i;((i=this.coop)==null?void 0:i.phase)==="running"&&this.advance(performance.now())}),window.addEventListener("resize",()=>this.renderer.resize()),Zr(i=>{this.renderer.applySettings(i),this.sfx.setVolume(i.masterVolume,i.muted)}),this.input.onLockChange=i=>{!i&&this.state==="playing"&&this.setState("paused")},this.newRun(),this.hud.setLobby(null),this.toMenu();const n=Ff(new URLSearchParams(location.search).get("join")??"");n.length===na&&(this.openHeroes(!0),this.hud.setCode(n),this.join(n,Cf()))}start(){requestAnimationFrame(this.frame)}toMenu(){this.coop||this.connecting||(this.state!=="menu"&&this.state!=="start"&&this.newRun(),this.hud.setRecords(Hi.load("records")),this.setState("menu"))}openHeroes(t){this.coopMode=t,this.hud.setCoopMode(t),this.setState("start")}updateBackdrop(){const t=this.state==="menu"||this.state==="start";t&&this.backdrop!==this.sim?(this.backdrop=this.sim,this.renderer.setMenuShot(OM(this.sim,this.map))):!t&&this.backdrop&&(this.backdrop===this.sim&&zM(this.sim),this.backdrop=null,this.renderer.setMenuShot(null))}pickHero(t){var e;this.state!=="start"||t===this.hero||(this.hero=t,uM(t),this.sound("select"),this.newRun(this.map),this.updateBackdrop(),(e=this.coop)==null||e.setHero(t))}newRun(t=Tu(),e,n=0){var o,c,l;this.map=t,this.travelling=!1,this.hud.curtain(null),this.hud.markHero(this.hero),this.renderer.setWorld(t),this.hud.setSeed(t.seed),(o=this.numbers)==null||o.clear();const i=!!e&&((c=this.coop)==null?void 0:c.role)==="guest",a={sound:(h,u,f)=>this.sound(h,u,f),damage:(h,u,f,d)=>this.numbers.add(h.id,h.x,h.y,h.z+h.r*2+10,u,d?"dot":f?"crit":"normal"),playerHurt:h=>{const u=this.sim.player;this.numbers.add(-1,u.x,u.y,this.sim.pz+95,h,"player"),this.hurtFlash=Z.render.hurtFlashTime,this.sound("hurt")},levelsGained:h=>{for(let u=0;u<h;u++)this.sim.me.choices.push("LEVEL UP","#9ad25a",()=>Sd(this.sim));r.sound("levelUp")},banner:(h,u,f)=>this.hud.banner(h,u,this.sim.time,f),crate:h=>{const u=h===Z.crates.bossFloor;this.sim.me.choices.push(u?"BOSS CACHE":"SUPPLY CRATE",Z.rarity.colors[h],()=>wd(this.sim,h)),r.sound("crate")},shrine:h=>{this.sim.me.choices.push("SHRINE",h,()=>Ed(this.sim))},chest:()=>{this.sim.me.choices.push("ITEM CHEST","#f2c14e",()=>Rd(this.sim)),r.sound("chest")}},r=e&&((l=this.coop)==null?void 0:l.role)==="host"?this.coop.route(a,()=>this.sim):a;this.sim=new wv(r,t,this.hero,e,n,i),this.dealt=null,this.hurtFlash=0,this.hud.clearBanner(),this.renderer.resetCamera()}setState(t){this.state=t,this.updateBackdrop(),t==="paused"&&this.hud.fillBuild(this.sim),this.hud.show(t==="playing"||t==="waiting"?null:t==="paused"?"pause":t==="choosing"?"choice":t),t==="playing"?this.input.lockPointer():this.input.unlockPointer()}get running(){return this.travelling?!1:this.coop?this.coop.phase==="running"&&this.state!=="menu"&&this.state!=="start"&&this.state!=="gameover":this.state==="playing"}advance(t){const e=this.lastFrame?Math.max(0,Math.min((t-this.lastFrame)/1e3,Z.sim.maxFrameDt)):0;if(this.lastFrame=t,this.input.update(e),this.handleActions(),!this.running||e<=0)return e;const n=Math.ceil(e/Z.sim.maxStep),i=this.state==="playing";i&&this.renderer.turn(this.input.look.x,this.input.look.y);const a=i&&this.input.pressed("jump"),r=i&&Z.thirdPerson.movement.holdToHop&&this.input.down("jump"),o=i&&this.input.pressed("slide"),c=i?this.input.move:Z_,l=this.coop;Object.assign(this.sim.view,this.renderer.viewInfo());for(let h=0;h<n&&this.running;h++){const u=a&&h===0||r&&this.sim.grounded;if((l==null?void 0:l.role)==="guest")l.step(e/n,c,this.renderer.yaw,u,o&&h===0);else if(l==null||l.beforeStep(e/n),this.sim.step(e/n,c,this.renderer.yaw,u,o&&h===0),this.sim.over)this.gameOver(!1);else if(this.sim.run.finished)this.gameOver(!0);else if(this.sim.run.leaving){this.nextStage();break}}return(l==null?void 0:l.role)==="host"?this.dealCards(e):!l&&this.state==="playing"&&this.openNextChoice(),this.running&&(l==null||l.afterSteps(e)),this.hurtFlash=Math.max(0,this.hurtFlash-e),e}handleActions(){var e,n,i;const t=this.input;switch(t.pressed("fullscreen")&&J_(),t.pressed("mute")&&Va({muted:!Pn.muted}),t.pressed("toggleFps")&&Va({showFps:!Pn.showFps}),this.state){case"menu":this.hud.menuInput((t.pressed("down")?1:0)-(t.pressed("up")?1:0),t.pressed("confirm"),t.pressed("back"));break;case"start":if(t.pressed("back"))this.toMenu();else if(t.pressed("confirm")){if(this.connecting)break;((e=this.coop)==null?void 0:e.role)==="host"?this.startCoop(this.coop):!this.coop&&!this.coopMode&&this.setState("playing")}else if(t.pressed("prev")||t.pressed("next")){const a=hi.length;this.pickHero(hi[(hi.indexOf(this.hero)+(t.pressed("next")?1:a-1))%a])}break;case"playing":t.pressed("pause")?this.setState("paused"):t.pressed("interact")&&(((n=this.coop)==null?void 0:n.role)==="guest"?this.coop.use():this.sim.interact());break;case"paused":(t.pressed("pause")||t.pressed("confirm"))&&this.setState("playing");break;case"choosing":{const a=t.pressed("choose1")?0:t.pressed("choose2")?1:t.pressed("choose3")?2:-1,r=this.coop;if((r==null?void 0:r.role)==="guest"){if(!this.dealt)break;a>=0&&a<this.dealt.cards.length?(r.pick(a),this.sound("select"),this.dealt=null,this.setState("playing")):t.pressed("reroll")&&this.dealt.rerolls>0&&r.reroll();break}const o=this.sim.local.choices;a>=0&&o.pick(a,this.sim)?(this.sound("select"),(r||!this.openNextChoice())&&this.setState("playing")):t.pressed("reroll")&&o.reroll()&&(this.sound("select"),this.showChoice());break}case"gameover":if(((i=this.coop)==null?void 0:i.role)==="guest")break;if(this.coop){t.pressed("confirm")?this.startCoop(this.coop):t.pressed("heroes")&&(this.coop.toLobby(),this.newRun(),this.setState("start"));break}t.pressed("confirm")?(this.newRun(),this.setState("playing")):t.pressed("heroes")?(this.newRun(),this.openHeroes(!1)):t.pressed("pause")&&this.toMenu();break}}showChoice(){const t=this.sim.local.choices;t.current&&this.hud.showCards(t.current.title,t.current.color,t.cards,t.rerolls)}openNextChoice(){return this.sim.local.choices.next(this.sim)?(this.setState("choosing"),this.showChoice(),!0):!1}dealCards(t){const e=this.coop;if((e==null?void 0:e.role)!=="host")return;const n=this.sim;for(const i of n.units)n.as(i,()=>{const a=i.choices,r=i===n.local;a.current&&(a.age+=t,a.age>Y_.pickSeconds&&a.pick(Math.floor(Math.random()*a.cards.length),n)),!a.current&&(i.busy&&(i.busy=!1,i.player.invuln=Math.max(i.player.invuln,.7),r&&this.state==="choosing"?this.setState("playing"):r||e.cardsDone(i)),!(r&&this.state!=="playing"||!a.next(n))&&(i.busy=!0,r?(this.setState("choosing"),this.showChoice()):e.showCards(i)))})}async host(t){this.coop||this.connecting||(ec(t.trim()),await this.connect("Opening a room...",async()=>{const e=await Oc.open(t,this.hero,{changed:()=>this.showLobby(),go:()=>{this.hud.curtain(null),this.sim.run.stage.index>0?this.hud.banner(this.sim.run.stage.name,3,this.sim.time,"#f2c14e"):this.hud.clearBanner(),this.setState("playing")},left:n=>{var i;((i=this.coop)==null?void 0:i.phase)==="running"&&this.hud.banner(`${n.toUpperCase()} LEFT`,2.5,this.sim.time,"#ffb04a")}});this.coop=e}))}async join(t,e){this.coop||this.connecting||(ec(e.trim()),await this.connect(`Joining room ${t}...`,async()=>{this.coop=await zc.join(t,e,this.hero,{changed:n=>{n&&this.coop&&this.state!=="start"&&this.setState("start"),this.showLobby()},start:n=>{if(!n.next)return this.joinRun(n);this.hud.curtain(As[n.stage].name),setTimeout(()=>this.joinRun(n),450)},go:()=>{this.hud.curtain(null),this.sim.run.stage.index>0?this.hud.banner(this.sim.run.stage.name,3,this.sim.time,"#f2c14e"):this.hud.clearBanner(),this.setState("playing"),this.input.locked||this.hud.banner("CLICK TO LOOK AROUND",4,this.sim.time,"#f2c14e")},cards:(n,i,a,r)=>{this.dealt={cards:a,rerolls:r},this.setState("choosing"),this.hud.showCards(n,i,a,r)},picked:()=>{this.dealt=null,this.state==="choosing"&&this.setState("playing")},over:n=>this.gameOver(n),lost:n=>this.leaveRoom(n),sound:(n,i,a)=>this.sound(n,i,a),damage:(n,i,a,r,o,c)=>this.numbers.add(n,i,a,r,o,c),hurt:n=>this.sim.hooks.playerHurt(n),banner:(n,i,a)=>this.hud.banner(n,i,this.sim.time,a)})}))}async connect(t,e){this.connecting=!0,this.hud.setConnecting(!0),this.hud.setCoopStatus(t);try{await e(),this.showLobby()}catch(n){this.hud.setCoopStatus(n instanceof Error?n.message:"The connection failed. Try again.",!0)}finally{this.connecting=!1,this.hud.setConnecting(!1)}}showLobby(){const t=this.coop;if(!t)return;const e=t.role==="host"?0:t.myId;this.hud.setLobby({code:t.code,host:t.role==="host",players:t.team.map(n=>({id:n.id,name:n.name,hero:n.hero.name,you:n.id===e}))})}leaveRoom(t){var n;const e=t===""&&this.state!=="start";(n=this.coop)==null||n.leave(),this.coop=null,this.hud.setLobby(null),this.hud.setCoopStatus(t,t!==""),this.newRun(),this.openHeroes(!0),e&&this.toMenu()}startCoop(t){this.newRun(Tu(),t.team),this.setState("waiting"),this.hud.banner("WAITING FOR PLAYERS",60,this.sim.time,"#f2c14e"),t.begin(this.sim)}joinRun(t){const e=this.coop;if((e==null?void 0:e.role)!=="guest")return;const n=new rc(t.seed,As[t.stage]);if(ed(n)!==t.check){this.leaveRoom("Your browser built a different map than the host. Try the same browser as the host (Chrome or Edge).");return}t.next?this.arrive(n):this.newRun(n,t.team.map(i=>({id:i.id,name:i.name,hero:uo(i.hero)})),t.you),this.sim.run.altar=t.altar&&{x:t.altar[0],y:t.altar[1],z:t.altar[2],phase:"idle",age:0},this.sim.loot.chests=t.chests.map(([i,a,r])=>({x:i,y:a,z:r,opened:!1})),this.sim.shrines.list=t.shrines.map(([i,a,r,o])=>({x:i,y:a,z:r,color:o,charge:0,done:!1,doneAge:99})),this.setState("waiting"),t.next||this.hud.banner("WAITING FOR PLAYERS",60,this.sim.time,"#f2c14e"),e.ready(this.sim)}nextStage(){const t=As[this.sim.run.stage.index+1];this.travelling=!0,this.hud.clearBanner(),this.hud.curtain(t.name);const e=this.sim;setTimeout(()=>{var n;if(this.travelling=!1,this.sim!==e)return this.hud.curtain(null);this.arrive(new rc(this.map.seed,t)),((n=this.coop)==null?void 0:n.role)==="host"?(this.state==="playing"&&this.setState("waiting"),this.coop.begin(e,!0)):this.hud.curtain(null)},450)}arrive(t){this.map=t,this.renderer.setWorld(t),this.sim.enterStage(t),this.numbers.clear(),this.renderer.resetCamera(),this.hud.banner(t.stage.name,3,this.sim.time,"#f2c14e"),this.lastFrame=0}gameOver(t){const e=this.sim,n=this.coop;if(this.dealt=null,this.hud.clearBanner(),n){n.role==="host"&&n.over(t),this.sound(t?"levelUp":"gameOver"),this.setState("gameover"),this.hud.showGameOver(e,null,!1,t);return}const i={bestTime:0,bestKills:0,bestLevel:0,runs:0,wins:0,...Hi.load("records")},a=e.time>i.bestTime,r={bestTime:Math.max(i.bestTime,e.time),bestKills:Math.max(i.bestKills,e.kills),bestLevel:Math.max(i.bestLevel,e.player.level),runs:i.runs+1,wins:i.wins+(t?1:0)};Hi.store("records",r),this.sound(t?"levelUp":"gameOver"),this.setState("gameover"),this.hud.showGameOver(e,r,a,t)}sound(t,e,n){const i=this.sim.focusOf(this.sim.local).player,a=this.renderer.rightVector();this.listener.x=i.x,this.listener.y=i.y,this.listener.screenX=(r,o)=>{const c=((r-i.x)*a.x+(o-i.y)*a.y)/500;return .5+.5*Math.max(-1,Math.min(1,c))},this.sfx.play(t,e,n,this.listener)}trackPerf(t,e){const n=this.perf;if(n.frames++,n.time+=t,n.workMs+=e,n.time>=.5){const i=this.renderer.stats();n.text=`${Math.round(n.frames/n.time)} fps  ${(n.workMs/n.frames).toFixed(1)} ms
${this.sim.enemies.length} enemies  ${i.calls} draws  ${(i.triangles/1e3).toFixed(0)}k tris`,n.frames=0,n.time=0,n.workMs=0}}}function J_(){var s,t;document.fullscreenElement?document.exitFullscreen():(t=(s=document.documentElement).requestFullscreen)==null||t.call(s).catch(()=>{})}const Q_=new K_(document.getElementById("view"),document.getElementById("hud"));Q_.start();
