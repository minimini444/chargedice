var up=Object.defineProperty;var pp=(i,t,e)=>t in i?up(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var V=(i,t,e)=>pp(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();let ad=null;function gl(){return ad??(ad=new AudioContext),ad}function ge(i,t=.12,e="square",n=0,s=.06){const a=gl(),r=a.currentTime+n,o=a.createOscillator(),l=a.createGain();o.type=e,o.frequency.value=i,l.gain.setValueAtTime(s,r),l.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(l).connect(a.destination),o.start(r),o.stop(r+t+.02)}const vt={roll:()=>ge(660,.06,"square"),place:()=>ge(330,.05,"triangle"),success:i=>{const t=440*Math.pow(2,i/12);ge(t,.1,"square"),ge(t*1.5,.14,"square",.07)},fail:()=>{ge(160,.25,"sawtooth",0,.07),ge(110,.3,"sawtooth",.12,.07)},tick:()=>ge(1200,.02,"square",0,.02),fever:()=>{[523,659,784,1047,1319,1568].forEach((i,t)=>ge(i,.18,"square",t*.06,.07))},victory:()=>{[523,659,784,1047].forEach((i,t)=>ge(i,.16,"square",t*.11,.07)),ge(1047,.5,"triangle",.5,.08),ge(1319,.5,"triangle",.5,.06),ge(1568,.6,"triangle",.5,.05)},defeat:()=>{[392,349,311,262].forEach((i,t)=>ge(i,.28,"sawtooth",t*.2,.06)),ge(98,.9,"sine",.85,.12)},crack:()=>{ge(220,.05,"square",0,.08),ge(140,.12,"sawtooth",.04,.08)},coin:()=>{ge(1568,.06,"square",0,.05),ge(2093,.12,"square",.05,.05)},sparkle:()=>{[1047,1319,1568,2093].forEach((i,t)=>ge(i,.12,"triangle",t*.05,.05))},shatter:()=>{const i=gl(),t=Math.floor(i.sampleRate*.35),e=i.createBuffer(1,t,i.sampleRate),n=e.getChannelData(0);for(let o=0;o<t;o++)n[o]=(Math.random()*2-1)*Math.pow(1-o/t,3);const s=i.createBufferSource();s.buffer=e;const a=i.createBiquadFilter();a.type="highpass",a.frequency.value=1800;const r=i.createGain();r.gain.value=.18,s.connect(a).connect(r).connect(i.destination),s.start(),ge(90,.3,"sine",0,.14)},low:()=>{ge(330,.08,"triangle",0,.04),ge(262,.12,"triangle",.07,.04)},toss:()=>{const i=gl(),t=i.currentTime,e=i.createOscillator(),n=i.createGain();e.type="sine",e.frequency.setValueAtTime(900,t),e.frequency.exponentialRampToValueAtTime(300,t+.14),n.gain.setValueAtTime(.06,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.16),e.connect(n).connect(i.destination),e.start(t),e.stop(t+.18)},summon:()=>{ge(392,.1,"triangle"),ge(523,.16,"triangle",.08)}},en={spear:"#5b8def",shield:"#8a92b0",archer:"#4fd18b",bomber:"#e05a3a",drummer:"#e8b23a",assassin:"#3a3a4a",priest:"#f2f2f2",knight:"#c0c6d8",crossbow:"#2f9e6a",icewitch:"#7ad0ff",mage:"#a46be8",giant:"#f0954a"},rd={spear:"창",shield:"방",archer:"궁",bomber:"폭",drummer:"북",assassin:"암",priest:"사",knight:"기",crossbow:"석",icewitch:"빙",mage:"마",giant:"거"},Lo={slime:"#6fcf5a",goblin:"#9aa83a",orc:"#4f7a3a",bat:"#5a4a7a",gobarcher:"#b0a040",ironclad:"#7a8290",darkmage:"#6a2a8a",boss1:"#8a3fd1",boss2:"#3f8ad1",boss3:"#555b66",skeleton:"#d8d2c0",golem:"#8a7a66",boss4:"#7a1f3a"},mp=""+new URL("ally_archer-DoyXQi3A.png",import.meta.url).href,gp=""+new URL("ally_archer_attack-C2C-sBmL.png",import.meta.url).href,vp=""+new URL("ally_assassin-DSNSqTlw.png",import.meta.url).href,_p=""+new URL("ally_assassin_attack-BG1kh9Es.png",import.meta.url).href,xp=""+new URL("ally_bomber-D90UPxOW.png",import.meta.url).href,yp=""+new URL("ally_crossbow-Dlnyin7Y.png",import.meta.url).href,bp=""+new URL("ally_crossbow_attack-BSuEss3i.png",import.meta.url).href,Mp=""+new URL("ally_drummer-DmNE8EJh.png",import.meta.url).href,Sp=""+new URL("ally_giant-DJce6igt.png",import.meta.url).href,Ep=""+new URL("ally_giant_attack-WhvytrcH.png",import.meta.url).href,Tp=""+new URL("ally_icewitch-CLdUKxO5.png",import.meta.url).href,wp=""+new URL("ally_icewitch_attack-C-Utcs2o.png",import.meta.url).href,Ap=""+new URL("ally_knight-g4ZsJ9la.png",import.meta.url).href,Rp=""+new URL("ally_knight_attack-CnWDG23E.png",import.meta.url).href,Cp=""+new URL("ally_mage-Dnl1qey8.png",import.meta.url).href,Lp=""+new URL("ally_mage_attack-CT6woNO7.png",import.meta.url).href,Pp=""+new URL("ally_priest-Cy6X0meI.png",import.meta.url).href,Dp=""+new URL("ally_priest_attack-B06yRfMr.png",import.meta.url).href,kp=""+new URL("ally_shield-Q2aikAvL.png",import.meta.url).href,Ip=""+new URL("ally_shield_attack-Cx2jRDAt.png",import.meta.url).href,Up=""+new URL("ally_spear-DKqMpeNx.png",import.meta.url).href,Np=""+new URL("ally_spear_attack-DpqnOEGs.png",import.meta.url).href,Fp=""+new URL("bg_camp-DhsiZBHy.webp",import.meta.url).href,Op=""+new URL("ss_knight_walk-y78nftRN.png",import.meta.url).href,Bp={"ally:archer":{file:"ally_archer.png",frames:4,fps:4,foot:1,scale:.8,flip:!1,pixel:!0,v:1795756378825},"ally:archer@attack":{file:"ally_archer_attack.png",frames:4,fps:6,foot:1,scale:.8,flip:!1,pixel:!0,v:1795756407221},"ally:assassin":{file:"ally_assassin.png",frames:4,fps:8,foot:.992,scale:.8,flip:!1,pixel:!0,v:1796208042648},"ally:assassin@attack":{file:"ally_assassin_attack.png",frames:4,fps:15,foot:.992,scale:.95,flip:!1,pixel:!0,v:1796208327666},"ally:bomber":{file:"ally_bomber.png",frames:4,fps:6,foot:1,scale:.75,flip:!1,pixel:!0,v:1795759938193},"ally:crossbow":{file:"ally_crossbow.png",frames:4,fps:4,foot:.992,scale:.75,flip:!1,pixel:!0,v:1795764572464},"ally:crossbow@attack":{file:"ally_crossbow_attack.png",frames:4,fps:6,foot:.992,scale:.8,flip:!1,pixel:!0,v:1795764646245},"ally:drummer":{file:"ally_drummer.png",frames:4,fps:4,foot:.992,scale:.85,flip:!1,pixel:!0,v:1795760261505},"ally:giant":{file:"ally_giant.png",frames:4,fps:4,foot:1,scale:.9,flip:!1,pixel:!0,v:1795764899824},"ally:giant@attack":{file:"ally_giant_attack.png",frames:4,fps:3,foot:1,scale:1.3,flip:!1,pixel:!0,v:1795765229885},"ally:icewitch":{file:"ally_icewitch.png",frames:4,fps:6,foot:.992,scale:.9,flip:!1,pixel:!0,v:1796209301488},"ally:icewitch@attack":{file:"ally_icewitch_attack.png",frames:4,fps:5,foot:1,scale:1,flip:!1,pixel:!0,v:1796209325383},"ally:knight":{file:"ally_knight.png",frames:4,fps:4,foot:.992,scale:.8,flip:!1,pixel:!0,v:1795757391349},"ally:knight@attack":{file:"ally_knight_attack.png",frames:4,fps:8,foot:.992,scale:.8,flip:!1,pixel:!0,v:1795757407106},"ally:mage":{file:"ally_mage.png",frames:4,fps:4,foot:.992,scale:.95,flip:!1,pixel:!0,v:1795761083926},"ally:mage@attack":{file:"ally_mage_attack.png",frames:4,fps:4,foot:1,scale:.95,flip:!1,pixel:!0,v:1795761468735},"ally:priest":{file:"ally_priest.png",frames:4,fps:5,foot:.992,scale:.85,flip:!1,pixel:!0,v:1796208997790},"ally:priest@attack":{file:"ally_priest_attack.png",frames:4,fps:9,foot:.992,scale:1,flip:!1,pixel:!0,v:1796209021699},"ally:shield":{file:"ally_shield.png",frames:4,fps:4,foot:.992,scale:.75,flip:!1,pixel:!0,v:1795760573986},"ally:shield@attack":{file:"ally_shield_attack.png",frames:4,fps:6,foot:1,scale:.8,flip:!1,pixel:!0,v:1795760797963},"ally:spear":{file:"ally_spear.png",frames:4,fps:4,foot:1,scale:1.05,flip:!1,pixel:!0,v:1795758436380},"ally:spear@attack":{file:"ally_spear_attack.png",frames:4,fps:7,foot:1,scale:1.1,flip:!1,pixel:!0,v:1795758792430},"bg:camp":{file:"bg_camp.webp",props:!1,v:1796206500168},"layout:camp":{bg:{oracle:[.6701,.5042],wagon:[.8937,.5425],forge:[.7368,.7447],training:[.0827,.8704],relic:[.4009,.8928],tent:[.1092,.5694]},v:1796210581099}},$p=[4,6,8,12,20],zp={4:35,6:35,8:18,12:9,20:3},Hp=[{id:"mono",name:"1칸",cells:[[0,0]]},{id:"i2",name:"1x2 막대",cells:[[0,0],[1,0]]},{id:"i3",name:"1x3 막대",cells:[[0,0],[1,0],[2,0]]},{id:"l3",name:"L자(3칸)",cells:[[0,0],[0,1],[1,1]]},{id:"i4",name:"1x4 막대",cells:[[0,0],[1,0],[2,0],[3,0]]},{id:"o4",name:"2x2 정사각",cells:[[0,0],[1,0],[0,1],[1,1]]},{id:"l4",name:"L자(4칸)",cells:[[0,0],[0,1],[0,2],[1,2]]},{id:"t4",name:"T자",cells:[[0,0],[1,0],[2,0],[1,1]]},{id:"s4",name:"S자",cells:[[1,0],[2,0],[0,1],[1,1]]}],Ja={1:25,2:40,3:25,4:10},Ca={1:{success:90,destroyBoth:!1},2:{success:75,destroyBoth:!1},3:{success:60,destroyBoth:!1},4:{success:50,destroyBoth:!1}},Gp=10,sn=5,xc=1e4,Vp=30,Kr=48,La=4,Wp=0,Xp=3,Po=15,qp=8,Yp=1.25,jp=1e3,Kp=350,bi=6,Qa={w:3,h:3},pe=[{id:"spear",name:"창병",cost:5,kind:"melee",role:"싸고 빠른 물량",skill:""},{id:"shield",name:"방패병",cost:8,kind:"melee",role:"값싼 벽",skill:"받는 피해 -35%"},{id:"archer",name:"궁수",cost:9,kind:"ranged",role:"후방 원거리",skill:"비행 적 공격 가능"},{id:"bomber",name:"폭탄병",cost:10,kind:"melee",role:"돌격 자폭",skill:"처음 닿은 적 무리에 큰 범위 폭발 후 소멸"},{id:"drummer",name:"북치기",cost:12,kind:"support",role:"공격 속도 버프",skill:"주변 5m 아군 공격 속도 +40%"},{id:"assassin",name:"암살자",cost:12,kind:"melee",role:"빠른 치명타",skill:"30% 확률로 2.5배 치명타"},{id:"priest",name:"사제",cost:14,kind:"support",role:"회복",skill:"공격 대신 체력이 가장 낮은 아군 회복"},{id:"knight",name:"기사",cost:15,kind:"melee",role:"전선을 버티는 탱커",skill:"공격할 때마다 적을 밀쳐냄"},{id:"crossbow",name:"석궁병",cost:18,kind:"ranged",role:"관통 사격",skill:"일직선 적 3명 관통 · 비행 적 공격 가능"},{id:"icewitch",name:"얼음 마녀",cost:20,kind:"magic",role:"광역 둔화",skill:"맞은 적 2초간 이동 50% 감소 · 갑옷 무시"},{id:"mage",name:"마법사",cost:22,kind:"magic",role:"광역 마법",skill:"반경 2m 범위 · 갑옷 무시 · 비행 적 공격 가능"},{id:"giant",name:"거인",cost:40,kind:"melee",role:"모아서 한 방",skill:"범위 공격 + 강한 밀쳐내기"}],Mi=3,Zp=["spear","archer","knight"],Fs={spear:1,shield:1,archer:1,knight:1,mage:1,bomber:1,drummer:1,priest:4,crossbow:4,assassin:7,icewitch:7,giant:10},dh={melee:"근접",ranged:"원거리",magic:"마법",support:"지원"},Jp=1.3,Qp=1.85,fh=.6;function hh(i,t,e=1){var o;const n=Qp*i/t.roleMult,s=n*Math.sqrt(t.t)*e;let r=n/Math.sqrt(t.t)*e*t.cd*fh;return(o=t.traits)!=null&&o.bomb&&(r*=6),{hp:Math.round(s),atk:Math.round(r*10)/10,cd:t.cd,range:t.range,splash:t.splash,speed:t.speed,size:t.size,traits:{...t.traits??{}}}}const Pa={spear:{t:4,roleMult:1,cd:.8,range:1.2,splash:0,speed:2.2,size:.8},shield:{t:22,roleMult:1.25,cd:1.2,range:1.2,splash:0,speed:1.5,size:.9,traits:{block:.35}},archer:{t:2.5,roleMult:1.6,cd:1,range:6,splash:0,speed:1.8,size:.8,traits:{air:!0}},bomber:{t:1.5,roleMult:1.3,cd:1,range:1,splash:2.5,speed:2.6,size:.8,traits:{bomb:!0}},drummer:{t:6,roleMult:2.6,cd:1.2,range:1.2,splash:0,speed:1.6,size:.9,traits:{haste:.4}},assassin:{t:2,roleMult:1.25,cd:.6,range:1.1,splash:0,speed:3,size:.75,traits:{crit:.3}},priest:{t:5,roleMult:1.4,cd:1.5,range:6,splash:0,speed:1.5,size:.85,traits:{heal:!0}},knight:{t:14,roleMult:1.1,cd:1,range:1.3,splash:0,speed:1.4,size:1,traits:{knockback:1.2}},crossbow:{t:2.5,roleMult:2,cd:1.6,range:7,splash:0,speed:1.6,size:.85,traits:{air:!0,pierce:3}},icewitch:{t:3,roleMult:2.1,cd:1.4,range:5,splash:1.3,speed:1.5,size:.9,traits:{dmg:"magic",slow:.5}},mage:{t:3,roleMult:2,cd:1.4,range:5,splash:2,speed:1.5,size:.9,traits:{dmg:"magic",air:!0}},giant:{t:10,roleMult:1.3,cd:1.5,range:1.8,splash:1.5,speed:1.1,size:1.8,traits:{knockback:2.5}}},tm=1.3,em=1.5,nm=.1;function Rs(i,t=!1,e=0){const n=tm*(t?em:1)*(1+nm*e);return hh(Math.pow(i.cost,Jp),Pa[i.id],n)}const Fn={slime:{id:"slime",name:"슬라임",power:3.5,exp:8,t:3,roleMult:1,cd:1,range:1,splash:0,speed:1.2,size:.7,note:"약하지만 많다"},goblin:{id:"goblin",name:"고블린",power:7,exp:12,t:3,roleMult:1,cd:.8,range:1.1,splash:0,speed:2,size:.8,note:"빠르다"},orc:{id:"orc",name:"오크",power:28,exp:40,t:8,roleMult:1,cd:1.2,range:1.3,splash:0,speed:1,size:1.2,note:"단단하다"},bat:{id:"bat",name:"박쥐",power:6,exp:12,t:2.5,roleMult:1,cd:.7,range:1,splash:0,speed:2.4,size:.7,traits:{flying:!0},note:"비행: 원거리·마법사만 공격 가능"},gobarcher:{id:"gobarcher",name:"고블린 궁수",power:10,exp:15,t:2,roleMult:1.5,cd:1.2,range:5,splash:0,speed:1.4,size:.8,note:"멀리서 쏜다"},ironclad:{id:"ironclad",name:"철갑병",power:26,exp:40,t:10,roleMult:1,cd:1.3,range:1.3,splash:0,speed:.9,size:1.1,traits:{armor:.5},note:"갑옷: 물리 피해 -50% (마법은 그대로)"},darkmage:{id:"darkmage",name:"흑마법사",power:18,exp:28,t:2.5,roleMult:1.8,cd:1.8,range:5,splash:1.2,speed:1.2,size:.85,traits:{dmg:"magic"},note:"범위 마법: 뭉친 아군이 위험"},boss1:{id:"boss1",name:"숲의 군주",power:85,exp:60,t:25,roleMult:1,cd:1.6,range:2.2,splash:1.4,speed:0,size:2.4,boss:!0,note:"범위 공격: 근접이 뭉치면 한꺼번에 쓸려나간다"},boss2:{id:"boss2",name:"협곡 와이번",power:88,exp:60,t:18,roleMult:1,cd:1.4,range:3,splash:2,speed:0,size:2.4,boss:!0,traits:{flying:!0},note:"비행 보스: 원거리·마법사 없이는 못 잡는다"},skeleton:{id:"skeleton",name:"해골 병사",power:6,exp:14,t:2,roleMult:1,cd:.7,range:1.1,splash:0,speed:2.2,size:.8,note:"떼로 몰려온다"},golem:{id:"golem",name:"돌 골렘",power:28,exp:45,t:14,roleMult:1,cd:1.6,range:1.4,splash:.8,speed:.7,size:1.5,traits:{armor:.4},note:"아주 단단한 갑옷: 마법으로 녹여요"},boss4:{id:"boss4",name:"마왕",power:75,exp:80,t:26,roleMult:1.2,cd:1.5,range:3.5,splash:2.2,speed:0,size:2.7,boss:!0,traits:{armor:.3,dmg:"magic"},note:"최종 보스: 넓은 마법 공격 · 갑옷"},boss3:{id:"boss3",name:"마왕성 수문장",power:92,exp:60,t:28,roleMult:1,cd:1.6,range:2.2,splash:1.8,speed:0,size:2.6,boss:!0,traits:{armor:.5},note:"갑옷 보스: 마법이 잘 통한다"}},Ks=[{boss:"boss1",pool:[["slime",55],["goblin",30],["orc",15]]},{boss:"boss2",pool:[["slime",25],["goblin",25],["orc",20],["bat",18],["gobarcher",12]]},{boss:"boss3",pool:[["slime",10],["goblin",25],["orc",15],["bat",15],["gobarcher",10],["ironclad",15],["darkmage",10]]},{boss:"boss2",pool:[["skeleton",20],["goblin",20],["orc",12],["bat",14],["gobarcher",10],["ironclad",12],["darkmage",8],["golem",4]]},{boss:"boss4",pool:[["skeleton",18],["goblin",20],["orc",12],["bat",14],["gobarcher",10],["ironclad",12],["darkmage",9],["golem",5]]}],Os=3,im={1:[["slime",70],["goblin",25],["orc",5]],2:[["slime",50],["goblin",35],["orc",15]]};function uh(i){return im[i]??Ks[Gn(i)].pool}const sm=new Set(["orc","ironclad","darkmage","golem"]),yc=1.13,am=[.72,.8,1,1,1];function od(i,t){const e=Fn[i],n=e.boss?am[Gn(t)]??1:1;return hh(e.power*Math.pow(yc,t-1)*n,e)}function Gn(i){return Math.min(Ks.length-1,Math.floor((i-1)/Os))}const qe={grass:{name:"초원",icon:"🌿"},jungle:{name:"정글",icon:"🌴"},desert:{name:"사막",icon:"🏜️"},glacier:{name:"빙하",icon:"🧊"},lava:{name:"용암",icon:"🌋"},cloud:{name:"구름",icon:"☁️"},cave:{name:"동굴",icon:"💎"}},ld=["grass","grass","grass","jungle","jungle","desert","desert","glacier","glacier","glacier","lava","lava","cloud","cloud","cave"];function as(i){return ld[Math.max(0,Math.min(ld.length-1,i-1))]}function Ba(i){return qe[as(i)].name}const cd=[{id:"character",name:"캐릭터",icon:"🧙",desc:"용병·몬스터의 걷기 시트와 공격 시트. 카드 그림은 걷기 첫 프레임을 써요."},{id:"anim",name:"애니메이션",icon:"🎞️",desc:"본진 걷기, 전리품 상자, 마석 같은 반복 애니메이션."},{id:"fx",name:"이펙트",icon:"✨",desc:"한 번 재생되고 사라지는 연출. 가운데를 기준으로 그려요."},{id:"icon",name:"아이콘",icon:"🪙",desc:"화면 곳곳의 이모지 아이콘을 그림으로 바꿔요. 정사각형 PNG/SVG 권장."},{id:"ui",name:"UI",icon:"🖼️",desc:"패널·버튼 테두리(9칸 나누기)와 결과 엠블럼."},{id:"bg",name:"배경",icon:"🏞️",desc:"장소별 전투 배경과 캠프 배경."},{id:"font",name:"폰트",icon:"🔤",desc:"TTF · OTF · WOFF · WOFF2 글꼴."}],Si={frames:1,fps:8,foot:.95,scale:1,flip:!1,pixel:!0};function rm(){var t;const i=[];for(const e of pe){const n={side:"ally",id:e.id,size:((t=Pa[e.id])==null?void 0:t.size)??.9,boss:!1};i.push({key:`ally:${e.id}`,cat:"character",kind:"sheet",anchor:"foot",name:e.name,where:`${e.role} · 걷기`,unit:n,hint:"오른쪽(→)을 보는 그림",defaults:Si}),i.push({key:`ally:${e.id}@attack`,cat:"character",kind:"sheet",anchor:"foot",name:`${e.name} 공격`,where:"공격할 때 한 번 재생",unit:n,defaults:{...Si,fps:15}})}for(const e of Object.values(Fn)){const n={side:"enemy",id:e.id,size:e.size,boss:!!e.boss};i.push({key:`enemy:${e.id}`,cat:"character",kind:"sheet",anchor:"foot",name:e.name,where:`${e.note} · 걷기`,unit:n,hint:"오른쪽을 보는 그림이면 좌우 뒤집기를 켜요",defaults:{...Si,flip:!0}}),i.push({key:`enemy:${e.id}@attack`,cat:"character",kind:"sheet",anchor:"foot",name:`${e.name} 공격`,where:"공격할 때 한 번 재생",unit:n,defaults:{...Si,flip:!0,fps:15}})}return i}const Cn=(i,t,e,n)=>({key:`fx:${i}`,cat:"fx",kind:"sheet",anchor:"center",name:t,where:e,glyph:n,hint:"가운데 기준 · 한 번 재생",defaults:{...Si,fps:20,scale:1}}),te=(i,t,e,n)=>({key:`icon:${i}`,cat:"icon",kind:"image",name:t,where:n,chars:e,glyph:e[0],hint:"정사각형 · 64×64 이상"}),Ci=[...rm(),{key:"base:walk",cat:"anim",kind:"sheet",anchor:"foot",name:"본진",where:"전투 화면 왼쪽의 걷는 본진 (걸을 때 프레임이 넘어가요)",glyph:"🏰",hint:"오른쪽(→)으로 걷는 그림 · 망루 포함",defaults:{...Si,fps:6,scale:1}},{key:"anim:chest",cat:"anim",kind:"sheet",anchor:"foot",name:"전리품 상자",where:"길 위에 놓인 보상 상자 (반복 재생)",glyph:"🎁",defaults:{...Si,fps:6}},{key:"anim:stone",cat:"anim",kind:"sheet",anchor:"center",name:"마석",where:"몬스터를 잡으면 나와서 경험치 게이지로 날아가는 돌 (반복 재생)",glyph:"💠",defaults:{...Si,fps:10}},Cn("hit","맞을 때","전투에서 피해를 받을 때","💢"),Cn("kill","처치","몬스터가 쓰러질 때","💨"),Cn("explode","폭발","폭탄병·범위 공격이 터질 때","💥"),Cn("heal","회복","사제가 회복시킬 때","💚"),Cn("volley","화살비 착탄","전리품 화살비가 떨어질 때","☄️"),Cn("loot","전리품 획득","보상 상자를 열 때","🎁"),Cn("merge-ok","강화 성공","격자에서 강화가 성공했을 때","🌟"),Cn("merge-fail","강화 실패","강화가 실패해 주사위가 깨질 때","💔"),Cn("roll-great","좋은 주사위","높은 눈금이 나왔을 때","🎲"),Cn("upgrade","업그레이드","캠프에서 업그레이드를 샀을 때","⬆️"),te("coin","코인",["🪙"],"코인 표시 전체"),te("heart","목숨",["❤️","❤"],"목숨 하트"),te("heart-empty","잃은 목숨",["♡"],"잃은 목숨"),te("broken","목숨 잃음",["💔"],"결과 화면"),te("crown","보스",["👑"],"보스 표시"),te("flag","전선",["🚩"],"전진 거리"),te("sword","공격력·처치",["⚔️","⚔"],"능력치 · 처치 수"),te("hp","체력",["❤️‍🩹"],"용병 체력 (없으면 하트)"),te("time","시간",["⏱️","⏱"],"공격 간격 · 남은 시간"),te("boot","이동 속도",["👟"],"능력치"),te("healstat","회복량",["💚"],"사제 능력치"),te("boom","돌파",["💥"],"돌파당함"),te("dice","주사위",["🎲"],"주사위 · 고면체"),te("stats","능력치",["📊"],"내 능력치"),te("fire","캠프·위력",["🔥"],"캠프 제목 · 망루 위력"),te("tent","막사",["⛺"],"캠프 장소"),te("forge","대장간",["⚒️","⚒"],"캠프 장소 · 강화 성공"),te("wagon","짐수레·격자",["🧳"],"캠프 장소 · 격자"),te("target","훈련장",["🎯"],"캠프 장소"),te("relic","유물 상인",["🔮"],"캠프 장소"),te("oracle","점술사",["🌙"],"캠프 장소"),te("lock","잠김",["🔒"],"잠긴 장소 · 용병"),te("train","용병 훈련",["💪"],"업그레이드"),te("hold","보관함",["📥"],"업그레이드"),te("floor","최저 눈금",["⬆️"],"업그레이드"),te("compress","작은 칸",["🧩"],"업그레이드"),te("range","사거리",["📏"],"업그레이드"),te("volley","화살비",["🏹"],"전리품 · 연사"),te("potion","물약",["🧪"],"전리품"),te("horn","돌격 나팔",["📯"],"전리품"),te("moneybag","돈주머니",["💰"],"전리품"),...Object.keys(qe).map(i=>te(`biome-${i}`,`${qe[i].name} 표시`,[qe[i].icon],"스테이지 장소 이름 옆")),{key:"ui:panel",cat:"ui",kind:"image",name:"패널 테두리",where:"카드·팝업 창 (9칸 나누기)",glyph:"🖼️",hint:"모서리가 있는 사각 틀 그림",defaults:{slice:24,border:14}},{key:"ui:button",cat:"ui",kind:"image",name:"주 버튼",where:"노란·파란 큰 버튼 (출발, 캠프로 등)",glyph:"🔘",hint:"가로로 늘어나는 버튼 그림",defaults:{slice:16,border:10}},{key:"ui:emblem-clear",cat:"ui",kind:"image",name:"달성 엠블럼",where:"스테이지 결과 팝업 위",glyph:"🏅",hint:"정사각형 · 투명 배경"},{key:"ui:emblem-boss",cat:"ui",kind:"image",name:"보스 격파 엠블럼",where:"보스 결과 팝업 위",glyph:"👑",hint:"정사각형 · 투명 배경"},{key:"ui:emblem-fail",cat:"ui",kind:"image",name:"실패 엠블럼",where:"실패 결과 팝업 위",glyph:"🛡️",hint:"정사각형 · 투명 배경"},...Object.keys(qe).map(i=>({key:`bg:${i}`,cat:"bg",kind:"image",name:`${qe[i].name} 배경`,where:`${qe[i].name} 스테이지 전투 배경 (가로로 이어 붙여 스크롤)`,glyph:qe[i].icon,hint:"높이 기준으로 맞춰요 · 아래 38px쯤이 땅",defaults:{parallax:.5}})),{key:"bg:camp",cat:"bg",kind:"image",name:"캠프 배경",where:"스테이지 사이 캠프 화면 전체",glyph:"🏕️",hint:"세로 화면 · 화면을 꽉 채우게 맞춰요",defaults:{props:!0}},{key:"font:main",cat:"font",kind:"font",name:"본문 글꼴",where:"게임 전체 글자 (전투 화면 글자 포함)",glyph:"가"},{key:"font:title",cat:"font",kind:"font",name:"제목 글꼴",where:"제목 · 큰 숫자 · 결과 팝업 제목",glyph:"가"}],Da=new Map(Ci.map(i=>[i.key,i])),om={sheet:"image/png,image/webp,image/gif",image:"image/png,image/webp,image/gif,image/svg+xml,image/jpeg",font:".ttf,.otf,.woff,.woff2"},dd=Object.assign({"../../Assets/ally_archer.png":mp,"../../Assets/ally_archer_attack.png":gp,"../../Assets/ally_assassin.png":vp,"../../Assets/ally_assassin_attack.png":_p,"../../Assets/ally_bomber.png":xp,"../../Assets/ally_crossbow.png":yp,"../../Assets/ally_crossbow_attack.png":bp,"../../Assets/ally_drummer.png":Mp,"../../Assets/ally_giant.png":Sp,"../../Assets/ally_giant_attack.png":Ep,"../../Assets/ally_icewitch.png":Tp,"../../Assets/ally_icewitch_attack.png":wp,"../../Assets/ally_knight.png":Ap,"../../Assets/ally_knight_attack.png":Rp,"../../Assets/ally_mage.png":Cp,"../../Assets/ally_mage_attack.png":Lp,"../../Assets/ally_priest.png":Pp,"../../Assets/ally_priest_attack.png":Dp,"../../Assets/ally_shield.png":kp,"../../Assets/ally_shield_attack.png":Ip,"../../Assets/ally_spear.png":Up,"../../Assets/ally_spear_attack.png":Np,"../../Assets/bg_camp.webp":Fp,"../../Assets/ss_knight_walk.png":Op}),ph=Bp,ve={...ph};function ka(i){return ve[i]}function si(i){if(i!=null&&i.url&&/^\/_blob\/[A-Za-z0-9_-]+$/.test(i.url))return i.url;if(!(i!=null&&i.file))return null;const t=Object.keys(dd).find(n=>n.endsWith(`/${i.file}`));return t?dd[t]:null}function $a(i){return si(ve[i])}const vl=new Map;function rs(i){if(typeof Image>"u")return null;let t=vl.get(i);if(!t){const e=$a(i);if(!e)return null;t=new Image,t.src=e,vl.set(i,t)}return t.complete&&t.naturalWidth>0?t:null}function Cs(i){const t=rs(i),e=ve[i];if(!t||!e)return null;const n=Math.max(1,e.frames??1);return{img:t,frames:n,fps:e.fps??8,foot:e.foot??.95,scale:e.scale??1,flip:!!e.flip,pixel:e.pixel??!0,fw:t.naturalWidth/n,fh:t.naturalHeight}}function _l(i,t,e,n,s,a,r,o=!1){const l=a*(t.fw/t.fh),c=i.imageSmoothingEnabled;i.imageSmoothingEnabled=!t.pixel,i.save(),i.translate(Math.round(n),Math.round(r==="foot"?s-a*t.foot:s-a/2)),o!==t.flip&&i.scale(-1,1);const d=Math.max(0,Math.min(t.frames-1,e));i.drawImage(t.img,d*t.fw,0,t.fw,t.fh,-l/2,0,l,a),i.restore(),i.imageSmoothingEnabled=c}function lm(i){const t=Cs(i);return t?t.frames/Math.max(1,t.fps):0}function cm(i,t,e,n,s,a){const r=Cs(t);if(!r)return!1;const o=Math.floor(e*r.fps);return o>=r.frames?!1:(_l(i,r,o,n,s,a*r.scale,"center"),!0)}function mh(i,t){return Cs(`${i}:${t}`)}function gh(i,t,e){const n=ve[`${i}:${t}`],s=si(n);return!n||!s?null:`<span class="portrait sheet-portrait ${n.pixel===!1?"":"pixel"}" style="background-image:url('${s}'),${e};background-size:${(n.frames??1)*100}% 100%,cover"></span>`}const ts=new Map;function vh(){ts.clear();for(const i of Ci)if(i.cat==="icon"&&ve[i.key])for(const t of i.chars??[])ts.set(t,i.key)}vh();function dm(i){const t=ts.get(i)??ts.get(i.replace(/️/g,""));return t?rs(t):null}function fm(i,t,e,n,s){const a=dm(t);if(a){i.drawImage(a,e-s/2,n-s*.8,s,s);return}const r=i.textAlign;i.textAlign="center",i.font=`${s}px sans-serif`,i.fillText(t,e,n),i.textAlign=r}function hm(i){return i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}let ti=null;function _h(){if(!ts.size)return null;const i=[...ts.keys()].sort((t,e)=>e.length-t.length).map(hm);return new RegExp(`(${i.join("|")})\\uFE0F?`,"g")}const um=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","OPTION","TITLE"]);function Ur(i){if(!ti)return;const t=document.createTreeWalker(i,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const s=n.parentElement;return!s||um.has(s.tagName)||s.closest("[data-noicon]")?NodeFilter.FILTER_REJECT:(ti.lastIndex=0,ti.test(n.nodeValue??"")?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP)}}),e=[];for(;t.nextNode();)e.push(t.currentNode);for(const n of e){const s=n.nodeValue??"",a=document.createDocumentFragment();let r=0;ti.lastIndex=0;for(let o=ti.exec(s);o;o=ti.exec(s)){o.index>r&&a.appendChild(document.createTextNode(s.slice(r,o.index)));const l=ts.get(o[1]),c=document.createElement("img");c.className="rd-ico",c.dataset.icon=l,c.alt=o[0],c.draggable=!1,c.src=$a(l),a.appendChild(c),r=o.index+o[0].length}r<s.length&&a.appendChild(document.createTextNode(s.slice(r))),n.replaceWith(a)}}function fd(i){var e;const t=(e=i.split(".").pop())==null?void 0:e.toLowerCase();return t==="otf"?"opentype":t==="ttf"?"truetype":t??"woff2"}function xh(){let i="";const t=ve["font:main"],e=ve["font:title"],n=si(t),s=si(e);t&&n&&(i+=`@font-face{font-family:'RD Main';src:url('${n}') format('${fd(t.file)}');font-display:swap}
body,button,input,select{font-family:'RD Main','Pretendard','Malgun Gothic',system-ui,sans-serif}`),e&&s&&(i+=`@font-face{font-family:'RD Title';src:url('${s}') format('${fd(e.file)}');font-display:swap}
h1,h2,h3,.rc-title,.ct-title,.grid-sum,.coins b,.unlock-pop h3{font-family:'RD Title','RD Main','Pretendard',sans-serif}`);const a=(r,o)=>{const l=ve[r],c=si(l);if(!l||!c)return;const d=l.border??12;i+=`${o}{border-style:solid;border-width:${d}px;border-color:transparent;border-image:url('${c}') ${l.slice??24} fill / ${d}px stretch;background:none;box-shadow:none}`};return a("ui:panel",".card,.modal-box"),a("ui:button","button.primary"),i+=".rd-ico{height:1.15em;width:auto;vertical-align:-0.2em;display:inline-block}",i}let hd=!1;function yh(){if(hd||!ve["font:main"]||typeof CanvasRenderingContext2D>"u")return;hd=!0;const i=CanvasRenderingContext2D.prototype,t=Object.getOwnPropertyDescriptor(i,"font");!(t!=null&&t.set)||!t.get||Object.defineProperty(i,"font",{configurable:!0,get:t.get,set(e){const n=!!ve["font:main"];t.set.call(this,n&&typeof e=="string"&&!e.includes("RD Main")?e.replace(/\bsans-serif\b/,"'RD Main', sans-serif"):e)}})}let Nr=null;function pm(i=document.body){Nr=i;const t=document.createElement("style");t.id="rd-assets",t.textContent=xh(),document.head.appendChild(t),yh(),ti=_h(),Ur(i),new MutationObserver(e=>{if(ti)for(const n of e)n.type==="characterData"?Ur(n.target.parentNode??n.target):n.addedNodes.forEach(s=>Ur(s))}).observe(i,{childList:!0,subtree:!0,characterData:!0})}const xl=[];function mm(i){xl.push(i)}let ud={};function _o(i){ud={...i};for(const e of Object.keys(ve))delete ve[e];Object.assign(ve,ph);for(const[e,n]of Object.entries(ud))n?ve[e]=n:delete ve[e];vl.clear();for(const e of Object.keys(ve))e.startsWith("font:")||rs(e);vh(),ti=_h();const t=document.getElementById("rd-assets");t&&(t.textContent=xh()),yh(),Nr&&(Nr.querySelectorAll("img.rd-ico").forEach(e=>{const n=$a(e.dataset.icon??"");n?e.src=n:e.replaceWith(document.createTextNode(e.alt))}),Ur(Nr));for(const e of xl)e();setTimeout(()=>xl.forEach(e=>e()),400)}let tr=null;const es="assets/manifest";function Zs(){return tr||(tr=(async()=>{const i=window.claude;if(!(i!=null&&i.use))return null;const t=await i.use("db");if(!t)return null;const e=await i.use("assets");return t.doc(es).onSnapshot(n=>{var s;return _o((n.exists?(s=n.data())==null?void 0:s.entries:null)??{})},()=>{}),{db:t,assets:e}})().catch(()=>null),tr)}async function gm(){const i=await Zs();return!!(i!=null&&i.assets)}const vm={png:"image/png",webp:"image/webp",gif:"image/gif",svg:"image/svg+xml",jpg:"image/jpeg",jpeg:"image/jpeg",ttf:"font/ttf",otf:"font/otf",woff:"font/woff",woff2:"font/woff2"};async function _m(i,t,e){var l;const n=await Zs();if(!(n!=null&&n.assets))throw new Error("이 링크에서 파일을 올릴 권한이 없어요 (편집자만 가능)");const s=ve[i];let a;if(e){const c=await n.assets.upload(e.blob,{type:vm[e.ext]});a={...t,file:`${i.replace(/[:@]/g,"_")}.${e.ext}`,asset:c.id,url:`/_blob/${c.id}`}}else{if(!s)throw new Error("파일이 없어요");a={...t,file:s.file,asset:s.asset,url:s.url}}a.v=Date.now();const r=await n.db.doc(es).get(),o={...(r.exists?(l=r.data())==null?void 0:l.entries:null)??{},[i]:a};await n.db.doc(es).set({entries:o}),_o(o)}async function xm(i,t){var a;const e=await Zs();if(!(e!=null&&e.assets))throw new Error("이 링크에서 저장할 권한이 없어요 (편집자만 가능)");const n=await e.db.doc(es).get(),s={...(n.exists?(a=n.data())==null?void 0:a.entries:null)??{},[i]:t?{...t,v:Date.now()}:null};await e.db.doc(es).set({entries:s}),_o(s)}async function ym(i){var s;const t=await Zs();if(!t)throw new Error("저장소에 연결하지 못했어요");const e=await t.db.doc(es).get(),n={...(e.exists?(s=e.data())==null?void 0:s.entries:null)??{},[i]:null};await t.db.doc(es).set({entries:n}),_o(n)}function bc(i,t,e,n=120){const s=ve[i],a=si(s),r=rs(i);if(!s||!a||!r)return!1;const o=Math.max(1,s.frames??1),l=n*(s.scale??1),c=l*(r.naturalWidth/o/r.naturalHeight),d=o/Math.max(1,s.fps??20)*1e3,f=document.createElement("div");return f.className=`rd-fx ${s.pixel===!1?"":"pixel"}`,Object.assign(f.style,{left:`${t}px`,top:`${e}px`,width:`${c}px`,height:`${l}px`,backgroundImage:`url('${a}')`,backgroundSize:`${o*100}% 100%`}),document.body.appendChild(f),o>1&&f.animate([{backgroundPositionX:"0%"},{backgroundPositionX:"100%"}],{duration:d,easing:`steps(${o}, jump-none)`,fill:"forwards"}),setTimeout(()=>f.remove(),d+30),!0}for(const i of Object.keys(ve))i.startsWith("font:")||rs(i);const bm="#f6d7b8",On="#2a2433",pd={melee:["#3b4766","#26304a"],ranged:["#2f5a48","#1e3a30"],magic:["#4f3a73","#2f2450"],support:["#6a5326","#43341a"]};function nn(i=32,t=30,e=13,n=bm,s=!0){return`<circle cx="${i}" cy="${t}" r="${e}" fill="${n}"/>
  ${s?`<ellipse cx="${i-4.5}" cy="${t+1}" rx="1.8" ry="2.3" fill="${On}"/><ellipse cx="${i+4.5}" cy="${t+1}" rx="1.8" ry="2.3" fill="${On}"/>
  <circle cx="${i-4}" cy="${t+.2}" r="0.6" fill="#fff"/><circle cx="${i+5}" cy="${t+.2}" r="0.6" fill="#fff"/>`:""}
  <circle cx="${i-8}" cy="${t+5}" r="2.3" fill="#ff9aa2" opacity="0.55"/><circle cx="${i+8}" cy="${t+5}" r="2.3" fill="#ff9aa2" opacity="0.55"/>
  <path d="M${i-2} ${t+6} q2 2 4 0" stroke="${On}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`}function dn(i,t=22){return`<rect x="${32-t/2}" y="40" width="${t}" height="20" rx="8" fill="${i}"/>
  <rect x="${32-t/2}" y="54" width="${t}" height="6" fill="rgba(0,0,0,0.18)"/>`}const bh={spear:()=>`<line x1="50" y1="8" x2="46" y2="60" stroke="#b8865a" stroke-width="2.5"/><path d="M50 3 l3 8 h-6z" fill="#dfe6f0"/>
    ${dn(en.spear)}${nn()}<path d="M19 28 a13 13 0 0 1 26 0 z" fill="#9aa6bd"/><rect x="30.5" y="13" width="3" height="6" rx="1" fill="#e05a3a"/>`,shield:()=>`${dn(en.shield)}${nn()}<path d="M19 28 a13 13 0 0 1 26 0 z" fill="#6f7894"/>
    <path d="M8 40 h16 v8 q0 9 -8 12 q-8 -3 -8 -12z" fill="#c0c6d8" stroke="#6f7894" stroke-width="2"/><circle cx="16" cy="48" r="3" fill="#ffd34d"/>`,archer:()=>`<path d="M50 14 q12 18 0 36" stroke="#b8865a" stroke-width="2.5" fill="none"/><line x1="50" y1="14" x2="50" y2="50" stroke="#eee" stroke-width="0.8"/>
    ${dn(en.archer)}${nn()}<path d="M17 32 q0 -20 15 -20 q15 0 15 20 q-4 -9 -15 -9 q-11 0 -15 9z" fill="#2f9e6a"/>`,bomber:()=>`${dn(en.bomber)}${nn()}<path d="M19 24 h26 v4 h-26z" fill="#c0392b"/><path d="M45 24 l7 -3 l-2 6z" fill="#c0392b"/>
    <circle cx="50" cy="50" r="8" fill="#2b2b33"/><circle cx="47" cy="47" r="2" fill="#5a5a66"/><path d="M53 43 q3 -4 6 -3" stroke="#b8865a" stroke-width="1.5" fill="none"/>
    <circle cx="59.5" cy="39.5" r="2.4" fill="#ffd34d"/><circle cx="59.5" cy="39.5" r="1.2" fill="#ff6a3c"/>`,drummer:()=>`${dn(en.drummer)}${nn()}<path d="M19 27 a13 11 0 0 1 26 0z" fill="#c0392b"/><path d="M40 18 q8 -10 12 -6 q-6 1 -10 8z" fill="#fff"/>
    <rect x="20" y="46" width="24" height="12" rx="3" fill="#e8b23a" stroke="#8a5a2b" stroke-width="2"/><path d="M22 47 l20 10 M42 47 l-20 10" stroke="#8a5a2b" stroke-width="1"/>
    <line x1="14" y1="38" x2="24" y2="47" stroke="#b8865a" stroke-width="2"/><line x1="50" y1="38" x2="40" y2="47" stroke="#b8865a" stroke-width="2"/>`,assassin:()=>`${dn(en.assassin)}${nn()}<path d="M16 34 q0 -22 16 -22 q16 0 16 22 l-4 -6 q-12 -10 -24 0z" fill="#3a3a4a"/>
    <rect x="20" y="33" width="24" height="9" rx="4" fill="#3a3a4a"/><path d="M48 44 l9 -9 l2 2 l-9 9z" fill="#dfe6f0"/><rect x="46" y="45" width="4" height="4" fill="#8a5a2b" transform="rotate(45 48 47)"/>`,priest:()=>`<line x1="12" y1="14" x2="14" y2="60" stroke="#e8c36a" stroke-width="2.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="#ffd34d" stroke-width="2"/>
    ${dn(en.priest)}<rect x="30" y="44" width="4" height="12" fill="#ffd34d"/><rect x="27" y="47" width="10" height="3.5" fill="#ffd34d"/>
    ${nn()}<path d="M17 33 q0 -21 15 -21 q15 0 15 21 q-3 -10 -15 -10 q-12 0 -15 10z" fill="#ffffff"/>`,knight:()=>`<line x1="50" y1="20" x2="50" y2="52" stroke="#dfe6f0" stroke-width="3"/><rect x="45" y="48" width="10" height="3" fill="#8a5a2b"/>
    ${dn(en.knight,24)}${nn()}<path d="M18 30 a14 14 0 0 1 28 0 v-2 h-28z" fill="#a8b0c4"/><path d="M19 29 a13 13 0 0 1 26 0z" fill="#a8b0c4"/>
    <path d="M32 10 q10 -6 12 4 q-6 -3 -12 2z" fill="#e05a3a"/>`,crossbow:()=>`${dn(en.crossbow)}${nn()}<path d="M19 27 a13 11 0 0 1 26 0z" fill="#5a3d24"/><rect x="17" y="25" width="30" height="3" rx="1" fill="#5a3d24"/>
    <rect x="34" y="44" width="24" height="4" rx="1" fill="#8a5a2b"/><path d="M54 36 q5 10 0 20" stroke="#5a3d24" stroke-width="2.5" fill="none"/><line x1="54" y1="36" x2="54" y2="56" stroke="#eee" stroke-width="0.8"/>`,icewitch:()=>`${dn(en.icewitch)}${nn(32,31)}<path d="M14 26 h36 l-6 -2 l-9 -20 l-6 9 l-9 11z" fill="#3a7fd0"/><rect x="14" y="24" width="36" height="3" rx="1.5" fill="#bfe8ff"/>
    <g stroke="#e6f7ff" stroke-width="1.6" stroke-linecap="round"><line x1="52" y1="42" x2="52" y2="56"/><line x1="45" y1="49" x2="59" y2="49"/><line x1="47" y1="44" x2="57" y2="54"/><line x1="57" y1="44" x2="47" y2="54"/></g>`,mage:()=>`<line x1="52" y1="18" x2="50" y2="60" stroke="#8a5a2b" stroke-width="2.5"/><circle cx="52" cy="15" r="5" fill="#c79bff"/><circle cx="51" cy="13.5" r="1.6" fill="#fff"/>
    ${dn(en.mage)}${nn(32,31)}<path d="M14 26 h36 l-10 -3 l-6 -20 l-12 18z" fill="#6b3fb0"/><rect x="14" y="24" width="36" height="3" rx="1.5" fill="#ffd34d"/><path d="M33 13 l1 2.4 l2.5 .3 l-1.9 1.6 l.6 2.5 l-2.2 -1.3 l-2.2 1.3 l.6 -2.5 l-1.9 -1.6 l2.5 -.3z" fill="#ffd34d"/>`,giant:()=>`<rect x="47" y="22" width="7" height="34" rx="3" fill="#8a5a2b" transform="rotate(14 50 40)"/><circle cx="54" cy="22" r="6" fill="#8a5a2b"/>
    <rect x="16" y="40" width="32" height="22" rx="10" fill="${en.giant}"/>${nn(32,27,15,"#e0a77a")}
    <path d="M22 21 q4 -3 8 0 M34 21 q4 -3 8 0" stroke="${On}" stroke-width="2" fill="none"/><path d="M20 15 l-4 -7 l7 4z M44 15 l4 -7 l-7 4z" fill="#f2ead8"/>`};function Es(i,t,e,n,s=On){return`<circle cx="${i}" cy="${t}" r="${e}" fill="${n}"/>
  <path d="M${i-8} ${t-3} l6 2.5 M${i+8} ${t-3} l-6 2.5" stroke="${On}" stroke-width="1.8" stroke-linecap="round"/>
  <ellipse cx="${i-4.5}" cy="${t+1.5}" rx="1.8" ry="2" fill="${s}"/><ellipse cx="${i+4.5}" cy="${t+1.5}" rx="1.8" ry="2" fill="${s}"/>
  <path d="M${i-3} ${t+7} q3 -2 6 0" stroke="${On}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`}const Bs={slime:()=>`<path d="M10 58 q0 -30 22 -30 q22 0 22 30z" fill="#6fcf5a"/><ellipse cx="24" cy="36" rx="5" ry="3" fill="#b5f0a6" opacity="0.7"/>
    <ellipse cx="26" cy="46" rx="2.2" ry="3" fill="${On}"/><ellipse cx="38" cy="46" rx="2.2" ry="3" fill="${On}"/><path d="M29 52 q3 2 6 0" stroke="${On}" stroke-width="1.3" fill="none"/>`,goblin:()=>`<rect x="22" y="42" width="20" height="18" rx="7" fill="#7a5a32"/>
    <path d="M18 30 l-12 -6 l10 12z M46 30 l12 -6 l-10 12z" fill="#9aa83a"/>${Es(32,32,12,"#9aa83a","#ffde59")}
    <path d="M46 46 l8 -8 l2 2 l-8 8z" fill="#cfd6e0"/>`,gobarcher:()=>`<path d="M50 18 q11 16 0 32" stroke="#8a5a2b" stroke-width="2.5" fill="none"/><line x1="50" y1="18" x2="50" y2="50" stroke="#ddd" stroke-width="0.8"/>
    <rect x="22" y="42" width="20" height="18" rx="7" fill="#5a6a2a"/>
    <path d="M18 30 l-12 -6 l10 12z M46 30 l12 -6 l-10 12z" fill="#b0a040"/>${Es(32,32,12,"#b0a040","#ffde59")}
    <path d="M19 28 q0 -14 13 -14 q13 0 13 14 q-6 -6 -13 -6 q-7 0 -13 6z" fill="#5a6a2a"/>`,orc:()=>`<rect x="12" y="38" width="40" height="24" rx="11" fill="#4f6a32"/><rect x="12" y="50" width="40" height="5" fill="#6b4a2c"/>
    ${Es(32,27,15,"#4f7a3a","#ff5a3c")}<path d="M24 36 l2 -6 l2 6z M36 36 l2 -6 l2 6z" fill="#f2ead8"/>
    <rect x="50" y="20" width="7" height="34" rx="3" fill="#6b4a2c" transform="rotate(-12 53 37)"/>`,bat:()=>`<path d="M30 34 q-14 -16 -28 -6 q8 2 8 10 q6 -4 10 2 q4 -6 10 -6z M34 34 q14 -16 28 -6 q-8 2 -8 10 q-6 -4 -10 2 q-4 -6 -10 -6z" fill="#5a4a7a"/>
    <circle cx="32" cy="36" r="11" fill="#6b5a8e"/><path d="M24 28 l-2 -8 l6 5z M40 28 l2 -8 l-6 5z" fill="#6b5a8e"/>
    <circle cx="28" cy="35" r="2" fill="#ff5a5a"/><circle cx="36" cy="35" r="2" fill="#ff5a5a"/><path d="M29 41 l1.5 3 l1.5 -3 M32 41 l1.5 3 l1.5 -3" fill="#fff"/>`,ironclad:()=>`<rect x="14" y="38" width="36" height="24" rx="8" fill="#7a8290"/><rect x="14" y="44" width="36" height="4" fill="#5a606c"/>
    <circle cx="32" cy="28" r="14" fill="#8e96a4"/><rect x="20" y="26" width="24" height="5" rx="2" fill="#2a2433"/><circle cx="27" cy="28.5" r="1.4" fill="#ffde59"/><circle cx="37" cy="28.5" r="1.4" fill="#ffde59"/>
    <path d="M32 13 v-6" stroke="#c0392b" stroke-width="3"/><path d="M6 40 h14 v10 q0 8 -7 10 q-7 -2 -7 -10z" fill="#5a606c"/>`,darkmage:()=>`<line x1="52" y1="16" x2="50" y2="60" stroke="#3a2a4a" stroke-width="2.5"/><circle cx="52" cy="14" r="5" fill="#c060ff"/>
    <path d="M14 62 q2 -24 18 -24 q16 0 18 24z" fill="#4a1f63"/>
    <path d="M14 36 q0 -26 18 -26 q18 0 18 26 q-4 -6 -18 -6 q-14 0 -18 6z" fill="#6a2a8a"/><circle cx="32" cy="34" r="10" fill="#1d1426"/>
    <ellipse cx="28" cy="34" rx="2" ry="1.4" fill="#e9a0ff"/><ellipse cx="36" cy="34" rx="2" ry="1.4" fill="#e9a0ff"/>`,boss1:()=>`<path d="M8 62 q0 -26 24 -26 q24 0 24 26z" fill="#6b3fb0"/><path d="M14 46 q-10 -4 -10 -16 M50 46 q10 -4 10 -16" stroke="#5a3d24" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${Es(32,28,15,"#8a3fd1","#ffde59")}<path d="M18 16 l4 -10 l5 7 l5 -9 l5 9 l5 -7 l4 10z" fill="#ffd34d"/><circle cx="32" cy="9" r="2" fill="#ef5a5a"/>
    <circle cx="14" cy="22" r="4" fill="#4fd18b"/><circle cx="50" cy="22" r="4" fill="#4fd18b"/>`,boss2:()=>`<path d="M26 34 q-16 -22 -24 -12 q8 4 4 12 q8 -2 10 6z M38 34 q16 -22 24 -12 q-8 4 -4 12 q-8 -2 -10 6z" fill="#2f6fae"/>
    <ellipse cx="32" cy="48" rx="15" ry="13" fill="#3f8ad1"/><ellipse cx="32" cy="52" rx="9" ry="8" fill="#a8d4ff"/>
    ${Es(32,26,12,"#3f8ad1","#ffde59")}<path d="M24 16 l-3 -8 l6 5z M40 16 l3 -8 l-6 5z" fill="#f2ead8"/>`,boss3:()=>`<rect x="10" y="36" width="44" height="26" rx="10" fill="#555b66"/><rect x="10" y="44" width="44" height="5" fill="#3d424b"/>
    <circle cx="32" cy="26" r="15" fill="#6a717e"/><rect x="18" y="24" width="28" height="6" rx="2" fill="#1d1426"/><circle cx="26" cy="27" r="1.6" fill="#ff5a3c"/><circle cx="38" cy="27" r="1.6" fill="#ff5a3c"/>
    <path d="M18 14 l4 -9 l5 6 l5 -8 l5 8 l5 -6 l4 9z" fill="#ffd34d"/>`};Bs.skeleton=()=>`<rect x="24" y="42" width="16" height="16" rx="5" fill="#d8d2c0"/><path d="M26 46 h12 M26 50 h12 M26 54 h12" stroke="#8a8270" stroke-width="1.5"/>
    <circle cx="32" cy="30" r="12" fill="#ece6d2"/><rect x="26" y="38" width="12" height="5" rx="1.5" fill="#ece6d2"/><path d="M28 39 v3 M31 39 v3 M34 39 v3 M37 39 v3" stroke="#8a8270" stroke-width="1"/>
    <circle cx="27.5" cy="30" r="3.2" fill="#2a2433"/><circle cx="36.5" cy="30" r="3.2" fill="#2a2433"/><circle cx="27.5" cy="30" r="1" fill="#ff5a3c"/><circle cx="36.5" cy="30" r="1" fill="#ff5a3c"/>
    <path d="M31 34 l1 2 l1 -2z" fill="#2a2433"/><path d="M44 44 l10 -12 l2 2 l-10 12z" fill="#cfd6e0"/>`;Bs.golem=()=>`<rect x="8" y="34" width="48" height="28" rx="9" fill="#8a7a66"/><rect x="2" y="38" width="12" height="18" rx="5" fill="#7a6a56"/><rect x="50" y="38" width="12" height="18" rx="5" fill="#7a6a56"/>
    <path d="M14 44 l8 4 l-4 6 M44 40 l6 6 M30 52 l6 -4" stroke="#5e5040" stroke-width="2" fill="none"/>
    <rect x="18" y="12" width="28" height="24" rx="7" fill="#9a8a74"/><rect x="22" y="22" width="20" height="5" rx="2" fill="#2a2433"/>
    <circle cx="27" cy="24.5" r="1.8" fill="#7fd8ff"/><circle cx="37" cy="24.5" r="1.8" fill="#7fd8ff"/><circle cx="24" cy="44" r="2" fill="#4fd18b" opacity="0.7"/>`;Bs.boss4=()=>`<path d="M6 62 q4 -28 26 -28 q22 0 26 28z" fill="#3a1028"/><path d="M6 62 q8 -20 14 -18 l-4 18z M58 62 q-8 -20 -14 -18 l4 18z" fill="#7a1f3a"/>
    ${Es(32,28,14,"#b54a6a","#ffde59")}<path d="M19 22 q-8 -10 -6 -18 q4 8 10 12z M45 22 q8 -10 6 -18 q-4 8 -10 12z" fill="#2a2433"/>
    <path d="M22 15 l3 -7 l4 5 l3 -7 l3 7 l4 -5 l3 7z" fill="#ffd34d"/><circle cx="32" cy="11" r="1.8" fill="#c060ff"/>
    <circle cx="54" cy="30" r="5" fill="#c060ff" opacity="0.85"/><circle cx="54" cy="30" r="2" fill="#fff"/>`;const Zr=new Map;function ci(i,t){const e=`${i}:${t}`,[n,s]=pd[t]??pd.melee,a=gh("ally",i,`radial-gradient(circle at 50% 35%, ${n}, ${s})`);if(a)return a;const r=Zr.get(e);if(r)return r;const o=`<svg class="portrait" viewBox="0 0 64 64" aria-hidden="true">
    <defs><radialGradient id="pg-${i}" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="${n}"/><stop offset="1" stop-color="${s}"/></radialGradient></defs>
    <rect width="64" height="64" fill="url(#pg-${i})"/>
    <ellipse cx="32" cy="61" rx="18" ry="3" fill="rgba(0,0,0,0.3)"/>
    ${(bh[i]??(()=>dn("#888")+nn()))()}
  </svg>`;return Zr.set(e,o),o}function Jr(i){const t=`enemy:${i}`,e=gh("enemy",i,"linear-gradient(#3a2430, #3a2430)");if(e)return e;const n=Zr.get(t);if(n)return n;const s=`<svg class="portrait" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#3a2430"/>
    ${(Bs[i]??Bs.slime)()}</svg>`;return Zr.set(t,s),s}const md=new Map;function Ls(i,t){if(typeof Image>"u")return null;const e=`${i}:${t}`;let n=md.get(e);if(!n){const s=i==="ally"?bh[t]:Bs[t];if(!s)return null;const a=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128">${s()}</svg>`;n=new Image,n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(a)}`,md.set(e,n)}return n.complete&&n.naturalWidth>0?n:null}function Re(i,t,e,n){const s=(i.camPx*e%t+t)%t,a=Math.floor(i.camPx*e/t);for(let r=-1;r*t<i.w+t*2;r++)n(r*t-s,a+r)}function ee(i){const t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function Ui(i,t,e){const n=i.ctx.createLinearGradient(0,0,0,i.ground);n.addColorStop(0,t),n.addColorStop(1,e),i.ctx.fillStyle=n,i.ctx.fillRect(0,0,i.w,i.h)}function oa(i,t,e,n,s,a,r){const{ctx:o}=i;o.fillStyle=t,o.beginPath(),o.moveTo(0,i.ground);const l=i.camPx*a;for(let c=0;c<=i.w+8;c+=8){const d=(c+l)/s,f=e-n*(.6*Math.sin(d+r)+.4*Math.sin(d*2.3+r*2));o.lineTo(c,f)}o.lineTo(i.w,i.ground),o.closePath(),o.fill()}function Ni(i,t,e,n=4){i.ctx.fillStyle=t,i.ctx.fillRect(0,i.ground,i.w,i.h-i.ground),i.ctx.fillStyle=e,i.ctx.fillRect(0,i.ground,i.w,n)}function er(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,Math.PI*2),i.arc(t+n*.9,e+n*.2,n*.75,0,Math.PI*2),i.arc(t-n*.9,e+n*.25,n*.7,0,Math.PI*2),i.arc(t+n*.2,e-n*.45,n*.7,0,Math.PI*2),i.fill()}function la(i,t,e,n,s,a,r=0){const{ctx:o}=i;o.fillStyle=e;for(let l=0;l<t;l++){const c=ee(l)*(i.w+40),d=ee(l+99)*i.ground,f=((c+s*i.time*(.6+ee(l+7)*.8)-i.camPx*.5)%(i.w+40)+i.w+40)%(i.w+40)-20,u=((d+a*i.time*(.6+ee(l+3)*.8))%i.ground+i.ground)%i.ground+Math.sin(i.time*2+l)*r,h=n*(.6+ee(l+5)*.8);o.globalAlpha=.5+ee(l+11)*.5,o.beginPath(),o.arc(f,u,h,0,Math.PI*2),o.fill()}o.globalAlpha=1}const Mm={grass(i){const{ctx:t,ground:e}=i;Ui(i,"#6fb7f0","#cfeeff"),t.fillStyle="rgba(255,248,200,0.9)",t.beginPath(),t.arc(i.w*.82,26,14,0,Math.PI*2),t.fill(),Re(i,220,.1,(n,s)=>er(t,n+ee(s)*80,22+ee(s+1)*26,9+ee(s+2)*6,"rgba(255,255,255,0.85)")),oa(i,"#8fcf7a",e-34,14,70,.2,1),oa(i,"#6db85a",e-14,9,45,.45,4),Ni(i,"#4f8f3e","#7fcf5a"),Re(i,26,1,(n,s)=>{t.fillStyle="#9be37a",t.fillRect(n,e-3,2,3),t.fillRect(n+4,e-4,2,4),ee(s)>.6&&(t.fillStyle=ee(s+4)>.5?"#ffe36e":"#ff9ac8",t.beginPath(),t.arc(n+12,e-3,2,0,Math.PI*2),t.fill())})},jungle(i){const{ctx:t,ground:e}=i;Ui(i,"#3f8f7a","#a8dcb0"),t.fillStyle="#2a6450",t.fillRect(0,e-34,i.w,34),Re(i,34,.15,(n,s)=>{const a=14+ee(s)*12;t.fillStyle=ee(s+3)>.5?"#2f6e55":"#2a6450",t.beginPath(),t.arc(n,e-34-ee(s+1)*12,a,0,Math.PI*2),t.fill()}),Re(i,130,.45,(n,s)=>{const a=46+ee(s)*20;t.strokeStyle="#6b4a2c",t.lineWidth=4,t.beginPath(),t.moveTo(n,e),t.quadraticCurveTo(n+6,e-a/2,n+2,e-a),t.stroke(),t.fillStyle="#2f8f4a";for(let r=0;r<5;r++){const o=-Math.PI/2+(r-2)*.7+Math.sin(i.time*1.5+s)*.05;t.beginPath(),t.ellipse(n+2+Math.cos(o)*12,e-a+Math.sin(o)*8+4,14,4,o,0,Math.PI*2),t.fill()}}),Re(i,70,.7,(n,s)=>{t.strokeStyle="#3c7a3a",t.lineWidth=2;const a=14+ee(s)*30;t.beginPath(),t.moveTo(n,0),t.quadraticCurveTo(n+Math.sin(i.time+s)*4,a/2,n+2,a),t.stroke(),t.fillStyle="#4fae4a",t.beginPath(),t.ellipse(n+2,a,3,2,.5,0,Math.PI*2),t.fill()}),Ni(i,"#3b4a26","#5a8a2e"),Re(i,34,1,(n,s)=>{t.fillStyle="#4f9a3a",t.beginPath(),t.moveTo(n,e),t.quadraticCurveTo(n-6,e-8-ee(s)*4,n-9,e-2),t.moveTo(n,e),t.quadraticCurveTo(n+6,e-9-ee(s)*4,n+10,e-2),t.fill()})},desert(i){const{ctx:t,ground:e}=i;Ui(i,"#f6b36b","#ffe7b0"),t.fillStyle="rgba(255,250,220,0.95)",t.beginPath(),t.arc(i.w*.75,30,20,0,Math.PI*2),t.fill(),oa(i,"#e8b26a",e-30,16,90,.15,2),Re(i,150,.4,(n,s)=>{if(ee(s)<.35)return;const a=22+ee(s+1)*14;t.fillStyle="#5f9a4a",t.fillRect(n-3,e-14-a,6,a+14),t.fillRect(n-11,e-6-a*.7,4,12),t.fillRect(n-11,e-6-a*.7+8,10,4),t.fillRect(n+7,e-2-a*.5,4,10),t.fillRect(n+1,e-2-a*.5+6,10,4)}),oa(i,"#f0c47a",e-10,7,55,.6,5),Ni(i,"#d9a65a","#f2cd86"),t.strokeStyle="rgba(160,110,50,0.35)",t.lineWidth=1,Re(i,40,1,n=>{t.beginPath(),t.moveTo(n,e+12),t.quadraticCurveTo(n+10,e+9,n+20,e+12),t.stroke()}),la(i,14,"rgba(255,230,180,0.8)",1.2,-30,4)},glacier(i){const{ctx:t,ground:e}=i;Ui(i,"#8fc8ef","#eaf7ff"),t.strokeStyle="rgba(140,255,210,0.25)",t.lineWidth=8,t.beginPath();for(let n=0;n<=i.w;n+=10)t.lineTo(n,20+Math.sin(n/50+i.time*.6)*8);t.stroke(),Re(i,110,.18,(n,s)=>{const a=50+ee(s)*40;t.fillStyle="#b8dcf2",t.beginPath(),t.moveTo(n-50,e),t.lineTo(n-8,e-a),t.lineTo(n+50,e),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(n-8,e-a),t.lineTo(n-18,e-a+16),t.lineTo(n-8,e-a+11),t.lineTo(n+4,e-a+18),t.fill()}),Re(i,95,.5,(n,s)=>{const a=16+ee(s)*18;t.fillStyle="rgba(160,220,255,0.85)",t.beginPath(),t.moveTo(n-7,e),t.lineTo(n,e-a),t.lineTo(n+7,e),t.fill(),t.fillStyle="rgba(255,255,255,0.7)",t.fillRect(n-1,e-a+4,2,a-6)}),Ni(i,"#cfe6f5","#ffffff",5),la(i,40,"#ffffff",1.6,-8,22,3)},lava(i){const{ctx:t,ground:e}=i;Ui(i,"#2a0f14","#7a2a1a"),Re(i,240,.12,(n,s)=>{const a=70+ee(s)*20;t.fillStyle="#3a1a1a",t.beginPath(),t.moveTo(n-90,e),t.lineTo(n-14,e-a),t.lineTo(n+14,e-a),t.lineTo(n+90,e),t.fill(),t.strokeStyle=`rgba(255,${120+Math.sin(i.time*3+s)*30},40,0.9)`,t.lineWidth=3,t.beginPath(),t.moveTo(n-4,e-a),t.quadraticCurveTo(n-14,e-a/2,n-26,e-6),t.stroke(),t.fillStyle="rgba(255,140,60,0.35)",t.beginPath(),t.arc(n,e-a-4,10+Math.sin(i.time*4+s)*2,0,Math.PI*2),t.fill()}),oa(i,"#241010",e-10,8,40,.5,3),Ni(i,"#1e1212","#4a2416",3),Re(i,60,1,(n,s)=>{t.strokeStyle=`rgba(255,${110+ee(s)*60},30,${.6+Math.sin(i.time*3+s)*.25})`,t.lineWidth=2,t.beginPath(),t.moveTo(n,e+4),t.lineTo(n+8,e+10),t.lineTo(n+4,e+18),t.lineTo(n+14,e+26),t.stroke()}),la(i,26,"#ffae4a",1.4,6,-26,2)},cloud(i){const{ctx:t,ground:e}=i;Ui(i,"#a9b8ff","#ffd6ec"),Re(i,260,.1,(n,s)=>{const a=30+ee(s)*20;t.fillStyle="#c9b0e8",t.beginPath(),t.moveTo(n-26,a),t.lineTo(n+26,a),t.lineTo(n+6,a+18),t.lineTo(n-6,a+16),t.fill(),t.fillStyle="#9fd99a",t.fillRect(n-26,a-3,52,4),er(t,n+30,a+6,6,"rgba(255,255,255,0.7)")}),Re(i,150,.3,(n,s)=>er(t,n,e-22-ee(s)*30,14+ee(s+1)*8,"rgba(255,255,255,0.75)")),Ni(i,"#f4f0ff","#ffffff",2),Re(i,34,1,(n,s)=>er(t,n,e+2,9+ee(s)*4,"#ffffff")),la(i,12,"rgba(255,255,255,0.9)",1.5,10,0,6)},cave(i){const{ctx:t,ground:e}=i;Ui(i,"#15121f","#2e2638"),Re(i,70,.2,(n,s)=>{const a=30+ee(s)*40;t.fillStyle="#2a2236",t.beginPath(),t.moveTo(n-14,e),t.lineTo(n,e-a),t.lineTo(n+14,e),t.fill()}),Re(i,120,.45,(n,s)=>{const a=.5+Math.sin(i.time*2+s)*.25;t.fillStyle=`rgba(120,200,255,${a*.3})`,t.beginPath(),t.arc(n,e-10,16,0,Math.PI*2),t.fill(),t.fillStyle=ee(s)>.5?"#7fd8ff":"#c79bff",t.beginPath(),t.moveTo(n-5,e),t.lineTo(n-2,e-18),t.lineTo(n+2,e-22),t.lineTo(n+5,e),t.fill()}),Re(i,40,.6,(n,s)=>{const a=10+ee(s)*26;t.fillStyle="#3a3048",t.beginPath(),t.moveTo(n-9,0),t.lineTo(n,a),t.lineTo(n+9,0),t.fill()}),t.fillStyle="#3a3048",t.fillRect(0,0,i.w,4),Ni(i,"#2a2230","#4a3e52",3),Re(i,46,1,(n,s)=>{t.fillStyle="#3d3346",t.beginPath(),t.ellipse(n,e+2,6+ee(s)*4,3,0,0,Math.PI*2),t.fill()}),la(i,10,"rgba(160,220,255,0.8)",1,4,-6,4)}};function Sm(i,t,e,n,s,a,r){Mm[t]({ctx:i,w:e,h:n,ground:s,camPx:a,time:r})}const Em={grass:"rgba(255,255,255,0.6)",jungle:"rgba(255,255,255,0.55)",desert:"rgba(80,50,20,0.7)",glacier:"rgba(40,70,100,0.7)",lava:"rgba(255,210,180,0.6)",cloud:"rgba(90,80,140,0.7)",cave:"rgba(220,210,255,0.5)"};function Mh(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Tm(i,t,e){return t+Math.floor(i()*(e-t+1))}function Qr(i,t){const e=t.reduce((s,[,a])=>s+Math.max(0,a),0);let n=i()*e;for(const[s,a]of t)if(!(a<=0)&&(n-=a,n<0))return s;return t[t.length-1][0]}const wm=6.5,Am=24,Rm=.25,Cm=3,Do={atk:6*fh,cd:1,range:9},nr={power:1,range:2.5,speed:.4,move:.12};function Ts(i,t=1){return{atk:Do.atk*(1+nr.power*i.power)*Math.pow(yc,t-1),range:Do.range+nr.range*i.range,cd:Do.cd/(1+nr.speed*i.speed),creep:Lm+nr.move*(i.move??0),lv:{...i}}}const Lm=.3,Pm=1.6,Dm=4,Ia={volley:{name:"화살 다발",icon:"🏹",desc:"본진이 전장의 모든 적에게 일제 사격",w:30},heal:{name:"회복 물약",icon:"🧪",desc:"아군 전원 체력 회복",w:20},rush:{name:"진군 나팔",icon:"📯",desc:"8초 동안 전군 돌격 (공격·이동 2배)",w:20},dice:{name:"주사위 꾸러미",icon:"🎲",desc:"주사위 +2 (바로 굴릴 수 있어요)",w:20},coin:{name:"금화 주머니",icon:"💰",desc:"코인 +5",w:10}},km=[.45,.85],Im=[.5],Um=8,Nm=5,Fm=5,Om=2;class Bm{constructor(t,e,n){V(this,"units",[]);V(this,"progress",0);V(this,"time",0);V(this,"kills",0);V(this,"breaches",0);V(this,"events",[]);V(this,"boss",null);V(this,"invincible",!1);V(this,"rush",!1);V(this,"base");V(this,"loot",[]);V(this,"baseX",0);V(this,"rushT",0);V(this,"spawnT",2);V(this,"commanderCd",0);V(this,"baseHalted",!1);V(this,"nextId",1);this.day=t,this.rng=e,this.opts=n,this.base=Ts(n.base??{power:0,range:0,speed:0},t);const s=Object.entries(Ia).map(([a,r])=>[a,r.w]);if(this.loot=(n.bossDay?Im:km).map(a=>({x:Math.round(n.target*a+(e()-.5)*3),kind:Qr(e,s),taken:!1})),n.bossDay){const a=this.spawnEnemy(Ks[Gn(t)].boss,n.target);n.bossHp!=null&&(a.hp=n.bossHp),this.boss=a}}get rear(){return this.baseX}get bossDead(){return!!this.boss&&this.boss.hp<=0}makeUnit(t,e,n,s,a,r={}){const o={...s,id:this.nextId++,side:t,kind:e,name:n,x:a,maxHp:s.hp,cdLeft:.3,golden:!1,exp:0,boss:!1,hitT:0,atkT:0,slowT:0,hasteNow:0,blocked:!1,dashing:!1,...r};return this.units.push(o),o}spawnAlly(t,e=!1,n=0){return this.makeUnit("ally",t.id,t.name,Rs(t,e,n),this.rear,{golden:e})}spawnEnemy(t,e){const n=Fn[t];return this.makeUnit("enemy",t,n.name,od(t,this.day),e,{exp:n.exp,boss:!!n.boss})}wave(){if(this.opts.waves===!1)return{on:!0,left:1/0,n:1};const t=Po+qp,e=this.time%t,n=Math.floor(this.time/t)+1;return e<Po?{on:!0,left:Po-e,n}:{on:!1,left:t-e,n}}spawnRate(){return Rm*(1+.08*(this.day-1))*(this.opts.bossDay?.6:1)}enemyKind(){const t=Math.min(1,this.time/30),e=uh(this.day).map(([n,s])=>[n,sm.has(n)?s*t:s]);return Qr(this.rng,e)}canHit(t,e){return!e.traits.flying||!!t.traits.air}opponents(t){return this.units.filter(e=>e.side!==t.side&&e.hp>0&&this.canHit(t,e))}nearestAhead(t){let e;for(const n of this.opponents(t))(t.side==="ally"?n.x<t.x-1:n.x>t.x+1)||(!e||Math.abs(n.x-t.x)<Math.abs(e.x-t.x))&&(e=n);return e}reach(t,e){return t.range+(t.size+e.size)*.3}damage(t,e,n,s=!1){if(t.hp<=0)return;let a=e;n==="phys"&&t.traits.armor&&(a*=1-t.traits.armor),t.traits.block&&(a*=1-t.traits.block),t.hp-=a,t.hitT=.15,this.events.push({type:"hit",x:t.x,dmg:Math.round(a),victim:t.side,crit:s}),!(t.hp>0)&&(t.side==="enemy"?(this.kills++,this.events.push({type:"kill",unit:t,exp:t.exp}),t.boss&&this.events.push({type:"boss-down",x:t.x})):this.events.push({type:"ally-down",unit:t}))}onHit(t,e){e.hp<=0||(t.traits.slow&&(e.slowT=Om),t.traits.knockback&&!e.boss&&(e.x+=(t.side==="ally"?1:-1)*t.traits.knockback))}attack(t,e){t.cdLeft=t.cd,t.atkT=.2;const n=t.traits.dmg??"phys",s=!!t.traits.crit&&this.rng()<t.traits.crit,a=s?t.atk*2.5:t.atk;if(t.traits.bomb){this.events.push({type:"boom",x:e.x,radius:t.splash});for(const o of this.opponents(t))Math.abs(o.x-e.x)<=t.splash&&this.damage(o,a,n);t.hp=0;return}t.range>2&&this.events.push({type:"shot",from:t.x,to:e.x,side:t.side,splash:t.splash,kind:t.kind});let r;if(t.traits.pierce){const o=t.side==="ally"?1:-1;r=this.opponents(t).filter(l=>(l.x-t.x)*o>=-.5&&Math.abs(l.x-t.x)<=t.range+3).sort((l,c)=>Math.abs(l.x-t.x)-Math.abs(c.x-t.x)).slice(0,t.traits.pierce)}else t.splash>0?r=this.opponents(t).filter(o=>Math.abs(o.x-e.x)<=t.splash):r=[e];for(const o of r)this.damage(o,a,n,s),this.onHit(t,o)}tryHeal(t){const e=this.units.filter(n=>n.side===t.side&&n.hp>0&&n.hp<n.maxHp&&Math.abs(n.x-t.x)<=t.range).sort((n,s)=>n.hp/n.maxHp-s.hp/s.maxHp)[0];if(!e)return!1;if(t.cdLeft<=0){t.cdLeft=t.cd,t.atkT=.2;const n=Math.min(t.atk*1.5,e.maxHp-e.hp);e.hp+=n,this.events.push({type:"heal",x:e.x,amount:Math.round(n)})}return!0}tick(t){this.time+=t,this.rushT=Math.max(0,this.rushT-t);const e=this.wave();if(this.spawnT-=t*(e.on?this.opts.waves===!1?1:Yp:0),this.spawnT<=0){let r=this.progress+Am+this.rng()*3;this.boss&&this.boss.hp>0&&(r=Math.min(r,this.boss.x-.5)),this.spawnEnemy(this.enemyKind(),r),this.spawnT=(.6+this.rng()*.8)/this.spawnRate()}const n=this.units.filter(r=>r.hp>0&&r.traits.haste);for(const r of this.units){r.hasteNow=0;for(const o of n)o.side===r.side&&o!==r&&Math.abs(o.x-r.x)<=Fm&&(r.hasteNow=Math.max(r.hasteNow,o.traits.haste))}for(const r of this.units){if(r.hp<=0)continue;r.hitT=Math.max(0,r.hitT-t),r.atkT=Math.max(0,r.atkT-t),r.slowT=Math.max(0,r.slowT-t);const o=(this.rush||this.rushT>0)&&r.side==="ally";r.cdLeft-=t*(1+r.hasteNow+(o?1:0));const l=this.nearestAhead(r),c=!!l&&Math.abs(l.x-r.x)<=this.reach(r,l);let d=c;if(r.traits.heal){const u=this.tryHeal(r);d=c||u&&!!l&&Math.abs(l.x-r.x)<=r.range+2}else c&&r.cdLeft<=0&&this.attack(r,l);if(r.dashing=!1,!d&&r.hp>0){const u=r.speed*(r.slowT>0?.5:1)*(o?2:1);r.x+=(r.side==="ally"?1:-1)*u*t}r.blocked=!1;const f=this.boss;if(r.side==="ally"&&f&&f.hp>0){const u=f.x-(r.size+f.size)*.3-.2;r.x>=u&&(r.x=u,r.blocked=!this.canHit(r,f))}}this.commanderCd-=t;const s=this.units.filter(r=>r.side==="enemy"&&r.hp>0&&r.x-this.rear<=this.base.range).sort((r,o)=>r.x-o.x);if(this.baseHalted=s.length>0,this.commanderCd<=0&&this.baseHalted){const r=this.rear,o=s[0];o&&(this.commanderCd=this.base.cd,this.events.push({type:"shot",from:r,to:o.x,side:"ally",splash:0,kind:"commander"}),this.damage(o,this.base.atk,"phys"))}const a=this.rear;for(const r of this.units)if(r.side==="enemy"&&r.hp>0&&!r.boss&&r.x<=a){if(r.hp=0,this.invincible){this.events.push({type:"guard",x:a});continue}this.breaches++,this.progress=Math.max(0,this.progress-Cm),this.events.push({type:"breach",x:a})}this.units=this.units.filter(r=>r.hp>0);for(const r of this.units)r.side==="ally"&&r.x>this.progress&&(this.progress=r.x);if(this.baseHalted||(this.progress+=this.base.creep*t),this.boss&&this.boss.hp>0&&(this.progress=Math.min(this.progress,this.boss.x)),!this.baseHalted){const r=Math.max(this.baseX+this.base.creep*t,this.progress-wm);this.baseX=Math.min(r,this.baseX+Pm*t)}this.baseX=Math.min(this.baseX,Math.max(0,this.progress-Dm));for(const r of this.loot)!r.taken&&this.progress>=r.x&&this.pickLoot(r)}pickLoot(t){t.taken=!0;let e=[];if(t.kind==="volley"){const n=od("goblin",this.day).hp*2.2,s=this.units.filter(a=>a.side==="enemy"&&a.hp>0);e=s.map(a=>a.x);for(const a of s)this.damage(a,n,"phys");this.units=this.units.filter(a=>a.hp>0)}else if(t.kind==="heal")for(const n of this.units)n.side==="ally"&&(n.hp=n.maxHp);else t.kind==="rush"&&(this.rushT=Um);this.events.push({type:"loot",x:t.x,kind:t.kind,xs:e})}strike(t){const e=this.units.filter(n=>n.side==="enemy"&&n.hp>0);this.events.push({type:"strike",xs:e.map(n=>n.x),dmg:Math.round(t)});for(const n of e)this.damage(n,t,"magic");this.units=this.units.filter(n=>n.hp>0)}drainEvents(){const t=this.events;return this.events=[],t}}const ca=28,$m={icewitch:"#7ad0ff",mage:"#c79bff",crossbow:"#d8ffd0",darkmage:"#c060ff"};class zm{constructor(t){V(this,"ctx");V(this,"fx",[]);V(this,"dxOf",new Map);V(this,"w",0);V(this,"h",0);V(this,"camX",0);V(this,"camReady",!1);V(this,"rush",!1);V(this,"towerTop",40);V(this,"baseLastRear",NaN);V(this,"baseWalk",0);V(this,"baseStep",0);V(this,"lastDt",1/60);this.canvas=t,this.ctx=t.getContext("2d")}sprite(t,e,n,s=0){const a=lm(t);a>0&&this.fx.push({kind:"sprite",key:t,t:s,life:a,x:e,size:n})}resize(){const t=window.devicePixelRatio||1,e=this.canvas.clientWidth,n=this.canvas.clientHeight;(e!==this.w||n!==this.h)&&(this.w=e,this.h=n,this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(n*t),this.ctx.setTransform(t,0,0,t,0,0))}toScreen(t){const e=this.w/ca;return{x:(t-this.camX)*e,y:this.h-38-10}}push(t){for(const e of t){if(e.type==="shot"&&e.kind==="commander")this.fx.push({kind:"shot",t:0,life:.32,x:e.from,to:e.to,color:"#ffe9a8",y0:this.towerTop});else if(e.type==="shot")this.fx.push({kind:"shot",t:0,life:.18,x:e.from,to:e.to,color:$m[e.kind]??(e.side==="ally"?"#fff3a8":"#ff8a8a"),splash:e.splash});else if(e.type==="hit"&&e.dmg>=1)this.fx.push({kind:"num",t:0,life:e.crit?1:.75,x:e.x+(Math.random()-.5)*.5,text:e.crit?`${e.dmg}!`:String(e.dmg),color:e.crit?"#ffd34d":e.victim==="enemy"?"#ffffff":"#ff6b6b",crit:e.crit,drift:(Math.random()-.5)*2});else if(e.type==="heal")this.fx.push({kind:"num",t:0,life:.7,x:e.x,text:`+${e.amount}`,color:"#6fff9a"});else if(e.type==="boom")this.fx.push({kind:"boom",t:0,life:.45,x:e.x,splash:e.radius});else if(e.type==="strike")this.fx.push({kind:"flash",t:0,life:.5,x:0}),e.xs.forEach((n,s)=>this.fx.push({kind:"meteor",t:-s*.05,life:.55,x:n,text:String(e.dmg)}));else if(e.type==="breach")this.fx.push({kind:"breach",t:0,life:.6,x:e.x});else if(e.type==="guard")this.fx.push({kind:"guard",t:0,life:.5,x:e.x});else if(e.type==="loot"){const n=Ia[e.kind];this.fx.push({kind:"burst",t:0,life:.5,x:e.x,color:"#ffd34d"}),this.fx.push({kind:"num",t:0,life:1.4,x:e.x,text:`${n.icon} ${n.name}!`,color:"#ffe9a8"}),e.xs.forEach((s,a)=>this.fx.push({kind:"shot",t:-a*.04,life:.45,x:this.camX+4.6,to:s,color:"#ffe9a8",y0:this.towerTop}))}else e.type==="kill"&&this.fx.push({kind:"burst",t:0,life:.35,x:e.unit.x,color:Lo[e.unit.kind]});e.type==="hit"&&e.dmg>=1?this.sprite("fx:hit",e.x,44):e.type==="kill"&&this.sprite("fx:kill",e.unit.x,60),e.type==="kill"&&e.reward?this.fx.push({kind:"num",t:0,life:1.1,x:e.unit.x,text:e.reward==="dice"?"+🎲":"+🪙",color:e.reward==="dice"?"#9fd8ff":"#ffd34d"}):e.type==="boom"?this.sprite("fx:explode",e.x,Math.max(60,e.radius*(this.w/ca)*2)):e.type==="heal"?this.sprite("fx:heal",e.x,50):e.type==="loot"&&(this.sprite("fx:loot",e.x,70),e.xs.forEach((n,s)=>this.sprite("fx:volley",n,80,-.3-s*.04)))}}draw(t,e,n){var _;this.resize(),this.lastDt=n;const{ctx:s,w:a,h:r}=this,o=a/ca,l=t.units.filter(T=>T.side==="ally"&&T.hp>0),c=l.length?Math.max(...l.map(T=>T.x)):null,d=c!=null?Math.max(c-ca*.55,-2):t.rear-4.6;(Math.abs(d-this.camX)>20||!this.camReady)&&(this.camX=d),this.camReady=!0,this.camX+=(d-this.camX)*Math.min(1,n*4);const f=this.camX,u=T=>(T-f)*o,h=r-38,g=as(t.day),v=rs(`bg:${g}`);if(v){const T=v.naturalWidth*(r/v.naturalHeight),A=(f*o*(((_=ka(`bg:${g}`))==null?void 0:_.parallax)??.5)%T+T)%T;for(let C=-A;C<a;C+=T)s.drawImage(v,C,0,T+1,r)}else Sm(s,g,a,r,h,f*o,t.time);s.fillStyle=Em[g],s.font="10px sans-serif";for(let T=Math.floor(f/10)*10;T<f+ca+10;T+=10)T<0||(s.fillRect(u(T),h+6,1,6),s.fillText(`${T}m`,u(T)+3,h+22));const m=u(e);m<a-10&&(s.fillStyle="#ddd",s.fillRect(m,h-60,2,60),s.fillStyle="#ffd34d",s.beginPath(),s.moveTo(m+2,h-60),s.lineTo(m+24,h-52),s.lineTo(m+2,h-44),s.fill(),s.fillStyle="#ffd34d",s.fillText("목표",m+4,h-64)),t.progress>=e&&!t.boss?(s.fillStyle="#4fd18b",s.font="bold 12px sans-serif",s.fillText(`목표 통과! +${Math.floor(t.progress-e)}m`,a-120,18)):m>=a-10&&(s.font="bold 12px sans-serif",s.lineWidth=3,s.strokeStyle="rgba(20,16,30,0.75)",s.strokeText(`목표까지 ${Math.ceil(e-t.progress)}m ▶`,a-110,18),s.fillStyle="#ffd34d",s.fillText(`목표까지 ${Math.ceil(e-t.progress)}m ▶`,a-110,18));const p=u(t.progress);s.strokeStyle="rgba(122,162,255,0.6)",s.setLineDash([4,4]),s.beginPath(),s.moveTo(p,8),s.lineTo(p,h),s.stroke(),s.setLineDash([]),this.drawBase(t,u(t.rear),h,o,t.time);for(const T of t.loot)T.taken||this.drawLoot(T.kind,u(T.x),h,t.time,o,T.x);const S=this.layoutSpread(t.units,o),x=[...t.units].sort((T,A)=>A.size-T.size);this.rush=t.rush||t.rushT>0;for(const T of x)this.drawUnit(T,u(T.x)+(S.get(T.id)??0),h,o,t.time);for(const T of this.fx){if(T.t+=n,T.t<0||T.t>=T.life)continue;const A=Math.min(1,T.t/T.life);if(T.kind==="shot"&&T.to!=null&&T.y0!=null){const C=u(T.x),L=u(T.to),M=Math.min(1,A*1.3),y=h-T.y0,P=h-14,H=et=>[C+(L-C)*et,y+(P-y)*et-Math.sin(et*Math.PI)*26],[D,z]=H(M),[K,W]=H(Math.max(0,M-.12));s.strokeStyle=T.color,s.lineWidth=2,s.beginPath(),s.moveTo(K,W),s.lineTo(D,z),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.arc(D,z,1.8,0,Math.PI*2),s.fill()}else if(T.kind==="shot"&&T.to!=null){const C=u(T.x),L=u(T.to),M=Math.min(1,A*1.6);s.strokeStyle=T.color,s.lineWidth=2,s.beginPath(),s.moveTo(C+(L-C)*Math.max(0,M-.3),h-22),s.lineTo(C+(L-C)*M,h-22),s.stroke(),T.splash&&M>=1&&(s.fillStyle="rgba(164,107,232,0.35)",s.beginPath(),s.ellipse(L,h-6,T.splash*o,8,0,0,Math.PI*2),s.fill())}else if(T.kind==="num"){const C=Math.max(16,o*(T.crit?.62:.45)),L=A<.15?1+(1-A/.15)*(T.crit?.9:.6):1,M=Math.round(C*L),y=(1-Math.pow(1-A,2))*o*.8,P=u(T.x)+(T.drift??0)*o*.35*A,H=Math.max(M+4,h-o*1.7-y),D=T.crit&&A<.25?Math.sin(T.t*80)*2:0;if(s.globalAlpha=A>.7?(1-A)/.3:1,s.font=`900 ${M}px sans-serif`,s.textAlign="center",s.lineJoin="round",s.lineWidth=Math.max(3,M*.18),s.strokeStyle=T.crit?"rgba(120,40,0,0.95)":"rgba(20,16,30,0.9)",s.strokeText(T.text,P+D,H),T.crit){const z=s.createLinearGradient(0,H-M,0,H);z.addColorStop(0,"#fff6c8"),z.addColorStop(1,"#ffb52e"),s.fillStyle=z}else s.fillStyle=T.color;s.fillText(T.text,P+D,H),s.textAlign="left",s.globalAlpha=1}else if(T.kind==="guard"){const C=u(T.x)+10;s.strokeStyle=`rgba(255,211,77,${.85*(1-A)})`,s.lineWidth=3,s.beginPath(),s.arc(C,h-20,18+A*30,-Math.PI/2,Math.PI/2),s.stroke()}else if(T.kind==="breach")s.fillStyle=`rgba(239,90,90,${.45*(1-A)})`,s.fillRect(0,0,60,r);else if(T.kind==="flash")s.fillStyle=`rgba(255,240,200,${.7*(1-A)})`,s.fillRect(0,0,a,r);else if(T.kind==="meteor"){if(T.t<0)continue;const C=Math.min(1,A*2.2),L=u(T.x),M=-20+(h+20)*C;if(C<1)s.strokeStyle="rgba(255,180,80,0.8)",s.lineWidth=6,s.beginPath(),s.moveTo(L-40*(1-C)-30,M-50),s.lineTo(L,M),s.stroke(),s.fillStyle="#fff3a8",s.beginPath(),s.arc(L,M,8,0,Math.PI*2),s.fill();else{const y=(A-.45)/.55;s.fillStyle=`rgba(255,120,40,${.7*(1-y)})`,s.beginPath(),s.ellipse(L,h-8,40*(.5+y),26*(.5+y),0,0,Math.PI*2),s.fill(),s.fillStyle="#ffd34d",s.font="bold 16px sans-serif",s.fillText(`${T.text}!`,L-14,h-50-y*20)}}else T.kind==="boom"?(s.fillStyle=`rgba(255,140,60,${.6*(1-A)})`,s.beginPath(),s.ellipse(u(T.x),h-10,(T.splash??2)*o*(.5+A),30*(.5+A),0,0,Math.PI*2),s.fill()):T.kind==="sprite"&&T.key?cm(s,T.key,T.t,u(T.x),h-(T.size??48)*.45,T.size??48):T.kind==="burst"&&(s.strokeStyle=T.color,s.globalAlpha=1-A,s.lineWidth=2,s.beginPath(),s.arc(u(T.x),h-12,6+A*18,0,Math.PI*2),s.stroke(),s.globalAlpha=1)}if(this.fx=this.fx.filter(T=>T.t<T.life),t.time<2.6){const T=t.time,A=Math.min(1,T*3,(2.6-T)*2.5),C=qe[g];s.globalAlpha=A,s.fillStyle="rgba(10,10,20,0.55)",s.fillRect(0,r*.36,a,34),s.fillStyle="#ffe9a8",s.font="bold 15px sans-serif",s.textAlign="center",s.fillText(`${C.icon} 스테이지 ${t.day} · ${C.name}${t.boss?" · 보스":""}`,a/2+(1-Math.min(1,T*2.5))*30,r*.36+22),s.textAlign="left",s.globalAlpha=1}}drawLoot(t,e,n,s,a,r){const o=Math.max(22,a*.95);if(e<-o*2||e>this.w+o*2)return;const{ctx:l}=this,c=o*.7,d=c*4.2,f=l.createLinearGradient(0,n-d,0,n);f.addColorStop(0,"rgba(255,211,77,0)"),f.addColorStop(1,`rgba(255,211,77,${.26+Math.sin(s*1.2+r)*.06})`),l.fillStyle=f,l.fillRect(e-o*.55,n-d,o*1.1,d);const u=Cs("anim:chest");u?_l(l,u,Math.floor(s*u.fps)%u.frames,e,n,o*1.4*u.scale,"foot"):(l.fillStyle="rgba(0,0,0,0.25)",l.beginPath(),l.ellipse(e,n+1,o*.6,o*.1,0,0,Math.PI*2),l.fill(),l.fillStyle="#8a5a2b",l.fillRect(e-o/2,n-c,o,c),l.fillStyle="#6a4220",l.fillRect(e-o/2,n-c*.55,o,c*.1),l.fillStyle="#a8703a",l.fillRect(e-o*.56,n-c*1.22,o*1.12,c*.42),l.fillStyle="#ffd34d",l.fillRect(e-o*.08,n-c*1.05,o*.16,c*.42),l.strokeStyle="rgba(0,0,0,0.35)",l.lineWidth=1,l.strokeRect(e-o/2+.5,n-c+.5,o-1,c-1));const h=Math.max(18,o*.75),g=Math.sin(s*1.6+r*.7)*o*.08;fm(l,Ia[t].icon,e,n-c*1.35-h*.35+g,h)}drawBase(t,e,n,s,a){const{ctx:r}=this,o=t.base.lv;if(t.invincible){const D=Math.max(34,s*1.6),z=n-D*.35,K=.5+.5*Math.sin(a*4),W=r.createRadialGradient(e+8,z,D*.3,e+8,z,D);W.addColorStop(0,"rgba(255,211,77,0)"),W.addColorStop(.8,`rgba(255,211,77,${.1+.06*K})`),W.addColorStop(1,`rgba(255,225,120,${.35+.2*K})`),r.fillStyle=W,r.beginPath(),r.arc(e+8,z,D,Math.PI,0),r.lineTo(e+8+D,n),r.lineTo(e+8-D,n),r.closePath(),r.fill(),r.font=`bold ${Math.round(Math.max(11,s*.45))}px sans-serif`,r.textAlign="center",r.fillStyle=`rgba(255,230,140,${.75+.25*K})`,r.fillText("🛡 무적",e+8,z-D-4),r.textAlign="left"}const l=e+7+t.base.range*s;r.strokeStyle="rgba(255,233,168,0.28)",r.setLineDash([2,5]),r.lineWidth=2,r.beginPath(),r.moveTo(e+18,n+2),r.lineTo(l,n+2),r.stroke(),r.setLineDash([]),r.fillStyle="rgba(255,233,168,0.55)",r.beginPath(),r.moveTo(l,n-3),r.lineTo(l+4,n+2),r.lineTo(l,n+7),r.lineTo(l-4,n+2),r.fill(),r.fillStyle="rgba(0,0,0,0.25)",r.beginPath(),r.ellipse(e-12,n+1,38,5,0,0,Math.PI*2),r.fill();const c=this.baseLastRear;this.baseLastRear=t.rear;const d=Number.isNaN(c)||Math.abs(t.rear-c)>5?0:t.rear-c,f=Math.max(.001,this.lastDt),u=Math.abs(d)/f>.05?1:0;this.baseWalk+=(u-this.baseWalk)*Math.min(1,f*5),this.baseStep+=Math.abs(d)*2.2+f*6*this.baseWalk;const h=this.baseWalk,g=this.baseStep,v=Cs("base:walk");if(v){const D=96*v.scale,z=h>.3?Math.floor(g*v.fps*.25)%v.frames:0;_l(r,v,z,e-15,n+2,D,"foot"),this.towerTop=D*v.foot*.85,r.font="bold 10px sans-serif",r.fillStyle="rgba(0,0,0,0.45)",r.fillRect(e-38,n+8,28,14),r.fillStyle="#ffe9a8",r.fillText("본진",e-34,n+19);return}const p=n-19-Math.abs(Math.sin(g))*2.2*h+Math.sin(a*2)*.6*(1-h);[e-42,e-24,e-6,e+12].forEach((D,z)=>{const K=g+(z%2?Math.PI:0)+(z>1?Math.PI/2:0),W=D+Math.sin(K)*5*h,et=Math.max(0,Math.cos(K))*4*h,G=n-et,rt=(D+W)/2-6,ut=(p+4+G)/2-1,St=z%2===1;r.strokeStyle=St?"#4a3220":"#6b4a2c",r.lineWidth=5,r.lineCap="round",r.beginPath(),r.moveTo(D,p+3),r.lineTo(rt,ut),r.lineTo(W,G-2),r.stroke(),r.fillStyle=St?"#7d7a70":"#a8a497",r.beginPath(),r.arc(rt,ut,2.8,0,Math.PI*2),r.fill(),r.fillStyle=St?"#3a2818":"#54391f",r.beginPath(),r.ellipse(W+1.5,G-1.5,6,3,0,0,Math.PI*2),r.fill(),h>.5&&et<.4&&(r.fillStyle="rgba(210,190,150,0.35)",r.beginPath(),r.arc(W-5,n-2,2.5+Math.sin(K*3)*.8,0,Math.PI*2),r.fill())}),r.lineCap="butt",r.fillStyle="#5a3d24",r.fillRect(e-50,p,72,6),r.fillStyle="#7d5733",r.fillRect(e-50,p,72,2),r.fillStyle="#a8a497";for(let D=0;D<6;D++)r.fillRect(e-46+D*13,p+3,2,2);for(let D=0;D<5;D++){const z=e-47+D*7,K=20+D*7%5;r.fillStyle=D%2?"#6b4a2c":"#7d5733",r.fillRect(z,p-K,6,K),r.beginPath(),r.moveTo(z,p-K),r.lineTo(z+3,p-K-5),r.lineTo(z+6,p-K),r.fill()}r.fillStyle="#4e3520",r.fillRect(e-48,p-13,37,3);const x=e-40,_=e-6,T=p-30,A=(x+_)/2;r.save(),r.beginPath(),r.moveTo(x,p),r.lineTo(A,T),r.lineTo(_,p),r.closePath(),r.clip();for(let D=0;D<6;D++)r.fillStyle=D%2?"#f2ead8":"#d9573f",r.fillRect(x+D*((_-x)/6),T,(_-x)/6+.5,32);r.restore(),r.fillStyle="#3a2418",r.beginPath(),r.moveTo(A-5,p),r.lineTo(A,p-12),r.lineTo(A+5,p),r.fill(),r.fillStyle="#c9c2b0",r.fillRect(A-1,T-16,2,16),r.fillStyle="#5b8def",r.beginPath(),r.moveTo(A+1,T-16);for(let D=0;D<=6;D++)r.lineTo(A+1+D*3,T-16+Math.sin(a*6-D*.9)*1.6);for(let D=6;D>=0;D--)r.lineTo(A+1+D*3,T-8+Math.sin(a*6-D*.9)*1.6);r.fill();const C=18+o.range*3,L=e-2,M=18;r.strokeStyle="#5a3d24",r.lineWidth=3,r.beginPath(),r.moveTo(L,p),r.lineTo(L+3,p-C),r.moveTo(L+M,p),r.lineTo(L+M-3,p-C),r.stroke(),r.lineWidth=1.5,r.beginPath();for(let D=p;D>p-C+6;D-=10)r.moveTo(L+1,D),r.lineTo(L+M-1,D-8),r.moveTo(L+M-1,D),r.lineTo(L+1,D-8);r.stroke(),r.fillStyle="#7d5733",r.fillRect(L-3,p-C-4,M+6,5),r.fillStyle="#6b4a2c",r.fillRect(L-3,p-C-10,3,6),r.fillRect(L+M,p-C-10,3,6);const y=L+M/2,P=p-C-4,H=this.fx.some(D=>D.y0!=null&&D.t<.12);r.fillStyle="#ffd34d",r.fillRect(y-4,P-12,8,12),r.fillStyle="#f3d2b0",r.fillRect(y-3.5,P-19,7,7),r.fillStyle="#c0392b",r.fillRect(y-4.5,P-21,9,3),r.strokeStyle="#d9b07a",r.lineWidth=1.5,r.beginPath(),r.arc(y+5-(H?1.5:0),P-10,6,-Math.PI/2,Math.PI/2),r.stroke(),r.fillStyle="#7a4a2a",r.fillRect(y-9,P-14,4,8),r.strokeStyle="#eee",r.lineWidth=1;for(let D=0;D<=o.speed;D++){const z=y-9+D%4;r.beginPath(),r.moveTo(z,P-14),r.lineTo(z,P-18-D%2*2),r.stroke()}if(o.power>0){const D=.25+.1*o.power+Math.sin(a*4)*.08;r.fillStyle=`rgba(255,170,60,${D})`,r.beginPath(),r.arc(y+8,P-10,3+o.power*.6,0,Math.PI*2),r.fill()}this.towerTop=C+14+(n-p),r.font="bold 10px sans-serif",r.fillStyle="rgba(0,0,0,0.45)",r.fillRect(e-38,n+8,28,14),r.fillStyle="#ffe9a8",r.fillText("본진",e-34,n+19)}layoutSpread(t,e){const s=new Map,a=new Set;for(const r of["ally","enemy"]){const o=r==="ally"?1:-1,l=t.filter(d=>d.side===r&&!d.boss).sort((d,f)=>o*(f.x-d.x));let c=null;for(const d of l){a.add(d.id);const f=d.size;let u=d.x;if(c){const m=(c.w+f)*.32,p=c.x-o*m;o*(u-p)>0&&(u=p),Math.abs(u-d.x)>2.4&&(u=d.x-o*2.4)}c={x:u,w:f};const h=u-d.x,g=this.dxOf.get(d.id)??h,v=g+(h-g)*.2;this.dxOf.set(d.id,v),s.set(d.id,v*e)}}if(this.dxOf.size>a.size+40)for(const r of[...this.dxOf.keys()])a.has(r)||this.dxOf.delete(r);return s}drawUnit(t,e,n,s,a){const{ctx:r}=this,o=Math.max(16,t.size*s*1.25),l=t.atkT<=0,c=l?Math.abs(Math.sin(a*8+t.id))*2:0,d=t.atkT>0?t.side==="ally"?3:-3:0,f=e+d,u=t.traits.flying?46+Math.sin(a*6+t.id)*4:0;n-=u;const h=n-o-c,g=t.hitT>0;if(t.side==="ally"&&(this.rush||t.dashing)){r.strokeStyle=this.rush?"rgba(255,211,77,0.55)":"rgba(255,255,255,0.45)",r.lineWidth=2;for(let x=0;x<3;x++){const _=h+o*(.3+x*.25);r.beginPath(),r.moveTo(f-o*.5,_),r.lineTo(f-o*.5-12-x*6,_),r.stroke()}}let v=h-9;const m=t.atkT>0?Cs(`${t.side}:${t.kind}@attack`):null,p=m??mh(t.side,t.kind),S=p?null:Ls(t.side,t.kind);if(p){const x=o*1.7*p.scale;t.golden&&(r.fillStyle="rgba(255,211,77,0.35)",r.beginPath(),r.arc(f,h+o/2,o*.9,0,Math.PI*2),r.fill());const _=this.rush?2:1,T=m?Math.min(p.frames-1,Math.floor((1-t.atkT/.2)*p.frames)):l?Math.floor((a+t.id*.37)*p.fps*_)%p.frames:0,A=r.imageSmoothingEnabled;r.imageSmoothingEnabled=!p.pixel,g&&(r.filter="brightness(2.2) saturate(0.3)");const C=x*(p.fw/p.fh);r.save(),v=n-x*p.foot+x*.04-8,r.translate(Math.round(f),Math.round(n-x*p.foot)),p.flip&&r.scale(-1,1),r.drawImage(p.img,T*p.fw,0,p.fw,p.fh,-C/2,0,C,x),r.restore(),r.filter="none",r.imageSmoothingEnabled=A}else if(S){const x=o*(t.boss?1.5:1.75);t.golden&&(r.fillStyle="rgba(255,211,77,0.35)",r.beginPath(),r.arc(f,h+o/2,o*.9,0,Math.PI*2),r.fill()),t.traits.flying&&t.side==="enemy"&&(n+=Math.sin(a*14+t.id)*2),g&&(r.filter="brightness(2.2) saturate(0.3)"),r.drawImage(S,f-x/2,n-c-x*.95,x,x),v=n-c-x*.95+x*.1-8,r.filter="none"}else{if(t.side==="ally"){const x=g?"#ffffff":t.golden?"#ffd34d":en[t.kind];t.golden&&(r.fillStyle="rgba(255,211,77,0.35)",r.beginPath(),r.arc(f,h+o/2,o*.9,0,Math.PI*2),r.fill()),r.fillStyle=x,r.fillRect(f-o*.3,h+o*.35,o*.6,o*.65),r.fillStyle=g?"#fff":"#f3d2b0",r.fillRect(f-o*.22,h,o*.44,o*.38),r.fillStyle="#ddd",t.kind==="spear"&&r.fillRect(f+o*.3,h+o*.2,o*.6,2),t.kind==="archer"&&r.fillRect(f+o*.32,h+o*.2,2,o*.6),t.kind==="knight"&&(r.fillStyle="#8a92b0",r.fillRect(f+o*.25,h+o*.35,o*.2,o*.5)),t.kind==="mage"&&(r.fillStyle="#a46be8",r.fillRect(f-o*.28,h-o*.18,o*.56,o*.2))}else{const x=g?"#ffffff":Lo[t.kind];r.fillStyle=x,t.kind==="slime"?(r.beginPath(),r.ellipse(f,n-o*.35,o*.5,o*.35+c*.5,0,0,Math.PI*2),r.fill()):(r.fillRect(f-o*.32,h+o*.3,o*.64,o*.7),r.fillRect(f-o*.25,h,o*.5,o*.36)),r.fillStyle="#111",r.fillRect(f-o*.18,h+o*(t.kind==="slime"?.55:.12),3,3),t.boss&&(r.fillStyle="#ffd34d",r.beginPath(),r.moveTo(f-o*.25,h),r.lineTo(f-o*.15,h-o*.2),r.lineTo(f,h-2),r.lineTo(f+o*.15,h-o*.2),r.lineTo(f+o*.25,h),r.fill())}!S&&t.side==="ally"&&rd[t.kind]&&(r.fillStyle="#111",r.font=`bold ${Math.max(9,o*.32)}px sans-serif`,r.fillText(rd[t.kind],f-o*.17,h+o*.78))}if(t.slowT>0&&(r.strokeStyle="#7ad0ff",r.lineWidth=2,r.strokeRect(f-o*.4,h-2,o*.8,o+4)),!S&&t.traits.flying&&t.side==="enemy"){r.fillStyle=Lo[t.kind],r.beginPath();const x=Math.sin(a*14+t.id)*o*.25;r.moveTo(f-o*.2,h+o*.5),r.lineTo(f-o*.8,h+o*.3+x),r.lineTo(f-o*.2,h+o*.75),r.moveTo(f+o*.2,h+o*.5),r.lineTo(f+o*.8,h+o*.3+x),r.lineTo(f+o*.2,h+o*.75),r.fill()}if(t.side==="ally"&&t.blocked&&(r.font="bold 11px sans-serif",r.fillStyle="#ff8a8a",r.fillText("공격 불가",f-22,Math.max(12,v-4))),t.hp<t.maxHp||t.boss){const x=Math.max(16,o),_=Math.max(2,v);r.fillStyle="rgba(0,0,0,0.6)",r.fillRect(f-x/2,_,x,4),r.fillStyle=t.side==="ally"?"#4fd18b":"#ef5a5a",r.fillRect(f-x/2,_,x*Math.max(0,t.hp)/t.maxHp,4)}}}const De={tent:{x:.2,y:.56},forge:{x:.7,y:.8},wagon:{x:.8,y:.6},training:{x:.13,y:.86},relic:{x:.4,y:.92},oracle:{x:.6,y:.47}},Ea={iw:2e3,ih:1125,spots:{tent:[245,650],forge:[1590,905],wagon:[1660,690],training:[235,880],relic:[805,920],oracle:[1405,575]},fire:[995,805],furnace:[1580,910],lamps:[[104,622],[386,620],[648,944],[1306,948],[1636,577],[1513,646]],door:[292,705]};function Mc(){var i;return!!$a("bg:camp")&&((i=ka("bg:camp"))==null?void 0:i.props)===!1}let Sh=null;function Sc(i){Sh=i}function Eh(){return ka("layout:camp")??{}}function Ec(){return Mc()?"bg":"screen"}function Tc(i,t){var l,c;const e=Sh??Eh();if(!Mc()){const d=(l=e.screen)==null?void 0:l[i];return d?{x:d[0],y:d[1]}:De[i]}const{iw:n,ih:s}=Ea,a=(c=e.bg)==null?void 0:c[i],r=a?a[0]:Ea.spots[i][0]/n,o=a?a[1]:Ea.spots[i][1]/s;return{x:r,y:1-(1-o)*(s/n)*t}}function Hm(i,t,e){const n=r=>Math.round(Math.max(0,Math.min(1,r))*1e4)/1e4;if(!Mc())return[n(i),n(t)];const{iw:s,ih:a}=Ea;return[n(i),n(1-(1-t)/(a/s*e))]}const gd=[{sky:["#0a1233","#23306b","#5a4a8a"],aurora:"120,240,200",moon:"255,246,214",far:["#2c3a72","#1c2752"],mid:"#18244a",pine:"#0f1a33",ground:["#22402e","#132519"],grass:"#2f5a3c",path:"#4a4030"},{sky:["#0c1a2a","#1f4a5a","#7a6a5a"],aurora:"160,255,170",moon:"255,240,200",far:["#2a4a52","#1a333c"],mid:"#15303a",pine:"#0d2228",ground:["#3a4a2a","#1f2a17"],grass:"#4a6a32",path:"#5a4a32"},{sky:["#101236","#3a2a6a","#a05a7a"],aurora:"200,160,255",moon:"255,230,240",far:["#4a3a72","#2c2450"],mid:"#241c44",pine:"#17122e",ground:["#3a3048","#211b2c"],grass:"#4a3e60",path:"#5a4a50"},{sky:["#14040c","#3e0f22","#8a2a2a"],aurora:"255,120,140",moon:"255,130,120",far:["#3a1424","#240a16"],mid:"#1e0812",pine:"#14050c",ground:["#2c1c20","#170e11"],grass:"#3e262a",path:"#4a3028"}];class Gm{constructor(t){V(this,"ctx");V(this,"w",0);V(this,"h",0);V(this,"cw",0);V(this,"ch",0);V(this,"sparks",[]);V(this,"smoke",[]);V(this,"stars",[]);V(this,"tufts",[]);V(this,"flowers",[]);V(this,"stones",[]);V(this,"flies",[]);V(this,"hammerHit",0);this.canvas=t,this.ctx=t.getContext("2d");let e=7;const n=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<110;s++)this.stars.push({x:n(),y:n()*.55,k:n()<.12?2:n()<.4?1.4:1,p:n()*Math.PI*2});for(let s=0;s<70;s++)this.tufts.push({x:n(),y:.63+n()*.37,k:.6+n()*.8,p:n()});for(let s=0;s<26;s++)this.flowers.push({x:n(),y:.65+n()*.35,k:Math.floor(n()*3),p:n()});for(let s=0;s<12;s++)this.stones.push({x:n(),y:.66+n()*.34,k:.6+n()*.8,p:n()});for(let s=0;s<14;s++)this.flies.push({x:n(),y:.45+n()*.5,k:.5+n(),p:n()*Math.PI*2})}resize(){const t=Math.min(2,window.devicePixelRatio||1),e=this.canvas.clientWidth,n=this.canvas.clientHeight;if(e&&n&&(e!==this.cw||n!==this.ch)){this.cw=e,this.ch=n;const s=Math.max(1,Math.min(e/820,n/520));this.w=e/s,this.h=n/s,this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(n*t),this.ctx.setTransform(t*s,0,0,t*s,0,0)}}draw(t,e,n,s){var S,x;this.resize();const{ctx:a,w:r,h:o}=this;if(!r||!o)return;const l=gd[Math.max(0,Math.min(gd.length-1,n))],c=o*.62,d=r*.5,f=o*.74,u=.85+.15*Math.sin(t*9)*Math.sin(t*5.3),h=rs("bg:camp");if(h&&((S=ka("bg:camp"))==null?void 0:S.props)===!1){this.drawBgLayout(h,t,e,u,s);return}if(h){const _=Math.max(r/h.naturalWidth,o/h.naturalHeight),T=h.naturalWidth*_,A=h.naturalHeight*_;if(a.drawImage(h,(r-T)/2,(o-A)/2,T,A),((x=ka("bg:camp"))==null?void 0:x.props)===!1)return}else this.sky(l,t,c),this.mountains(l,c,n),this.groundLayer(l,c,d,f);const g=a.createRadialGradient(d,f,4,d,f,Math.min(r,o)*.6*u);g.addColorStop(0,"rgba(255,170,70,0.42)"),g.addColorStop(.45,"rgba(255,120,40,0.13)"),g.addColorStop(1,"rgba(255,120,40,0)"),a.fillStyle=g,a.fillRect(0,0,r,o),this.oracle(De.oracle.x*r,De.oracle.y*o,t),this.tent(De.tent.x*r,De.tent.y*o,t,u),this.wagon(De.wagon.x*r,De.wagon.y*o);const v=s.length,m=s.map((_,T)=>{const A=Math.PI+Math.PI*(.08+T/Math.max(1,v-1)*.84);return{id:_,x:d+Math.cos(A)*r*.19,y:f+Math.sin(A)*o*.075+6,i:T}});this.logSeat(d-r*.19,f+4),this.logSeat(d+r*.19,f+4);for(const _ of m)this.merc(_.id,_.x,_.y,t,_.i,_.x>d);this.fire(d,f,t,e,u),this.forge(De.forge.x*r,De.forge.y*o,t,e),this.training(De.training.x*r,De.training.y*o),this.stall(De.relic.x*r,De.relic.y*o,t),this.fireflies(t);const p=a.createRadialGradient(d,o*.62,Math.min(r,o)*.35,d,o*.62,Math.max(r,o)*.8);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(1,"rgba(0,0,0,0.45)"),a.fillStyle=p,a.fillRect(0,0,r,o)}sky(t,e,n){const{ctx:s,w:a,h:r}=this,o=s.createLinearGradient(0,0,0,n);o.addColorStop(0,t.sky[0]),o.addColorStop(.6,t.sky[1]),o.addColorStop(1,t.sky[2]),s.fillStyle=o,s.fillRect(0,0,a,r);for(let h=0;h<2;h++){const g=r*(.18+h*.1);s.beginPath(),s.moveTo(0,g);for(let m=0;m<=a;m+=12)s.lineTo(m,g+Math.sin(m/a*5+e*.4+h*2)*r*.03);for(let m=a;m>=0;m-=12)s.lineTo(m,g+r*.09+Math.sin(m/a*4+e*.3+h)*r*.02);s.closePath();const v=s.createLinearGradient(0,g-r*.03,0,g+r*.11);v.addColorStop(0,`rgba(${t.aurora},0)`),v.addColorStop(.4,`rgba(${t.aurora},${(.1+.05*Math.sin(e*.7+h)).toFixed(3)})`),v.addColorStop(1,`rgba(${t.aurora},0)`),s.fillStyle=v,s.fill()}for(const h of this.stars){const g=.3+.7*(.5+.5*Math.sin(e*1.6+h.p*3)),v=Math.round(h.x*a),m=Math.round(h.y*r);s.fillStyle=`rgba(255,255,240,${g.toFixed(2)})`,h.k>=2?(s.fillRect(v-3,m,7,1),s.fillRect(v,m-3,1,7),s.fillRect(v-1,m-1,3,3)):s.fillRect(v,m,h.k,h.k)}const l=e%9/.9;if(l<1){const h=a*(.15+.5*l),g=r*(.06+.14*l),v=s.createLinearGradient(h-50,g-14,h,g);v.addColorStop(0,"rgba(255,255,255,0)"),v.addColorStop(1,`rgba(255,255,255,${(.9*(1-l)).toFixed(2)})`),s.strokeStyle=v,s.lineWidth=2,s.beginPath(),s.moveTo(h-50,g-14),s.lineTo(h,g),s.stroke()}const c=a*.84,d=r*.13,f=Math.min(a,r)*.055,u=s.createRadialGradient(c,d,f*.6,c,d,f*3.4);u.addColorStop(0,`rgba(${t.moon},0.35)`),u.addColorStop(1,`rgba(${t.moon},0)`),s.fillStyle=u,s.fillRect(c-f*4,d-f*4,f*8,f*8),s.fillStyle=`rgb(${t.moon})`,s.beginPath(),s.arc(c,d,f,0,Math.PI*2),s.fill(),s.fillStyle="rgba(0,0,0,0.08)";for(const[h,g,v]of[[-.3,-.2,.22],[.3,.25,.16],[.05,.45,.1],[.35,-.35,.09]])s.beginPath(),s.arc(c+h*f,d+g*f,v*f,0,Math.PI*2),s.fill()}mountains(t,e,n){const{ctx:s,w:a,h:r}=this,o=[[-.05,.5],[.12,.33],[.3,.45],[.46,.3],[.66,.42],[.82,.32],[1.05,.46]],l=s.createLinearGradient(0,r*.3,0,e);l.addColorStop(0,t.far[0]),l.addColorStop(1,t.far[1]),s.fillStyle=l,s.beginPath(),s.moveTo(0,e);for(const[f,u]of o)s.lineTo(f*a,u*r);s.lineTo(a,e),s.closePath(),s.fill(),s.fillStyle="rgba(0,0,0,0.18)";for(let f=1;f<o.length-1;f++){const[u,h]=o[f],[g,v]=o[f+1];v<=h||(s.beginPath(),s.moveTo(u*a,h*r),s.lineTo((u+g)/2*a,(h+v)/2*r),s.lineTo(u*a+6,e),s.lineTo(u*a,e),s.closePath(),s.fill())}s.fillStyle=n===3?"rgba(255,110,70,0.55)":"rgba(235,240,255,0.75)";for(const[f,u]of o){if(u>.36)continue;const h=f*a,g=u*r;s.beginPath(),s.moveTo(h,g),s.lineTo(h+a*.035,g+r*.035),s.lineTo(h+a*.015,g+r*.03),s.lineTo(h,g+r*.04),s.lineTo(h-a*.02,g+r*.028),s.lineTo(h-a*.035,g+r*.035),s.closePath(),s.fill()}const c=s.createLinearGradient(0,e-r*.12,0,e);c.addColorStop(0,"rgba(200,210,255,0)"),c.addColorStop(1,"rgba(200,210,255,0.12)"),s.fillStyle=c,s.fillRect(0,e-r*.12,a,r*.12),s.fillStyle=t.mid,s.beginPath(),s.moveTo(0,e),s.quadraticCurveTo(a*.15,e-r*.07,a*.32,e-r*.03),s.quadraticCurveTo(a*.6,e-r*.2,a*.86,e-r*.04),s.quadraticCurveTo(a*.95,e-r*.07,a,e-r*.05),s.lineTo(a,e+2),s.lineTo(0,e+2),s.closePath(),s.fill();const d=[[.02,1.2],[.07,.9],[.32,.7],[.36,.95],[.41,.6],[.92,1.1],[.97,1.3],[.88,.75],[.77,.6]];for(const[f,u]of d)this.pine(f*a,e+3,Math.min(a,r)*.12*u,t.pine)}pine(t,e,n,s){const{ctx:a}=this;a.fillStyle=s,a.fillRect(t-n*.04,e-n*.2,n*.08,n*.22);for(let r=0;r<3;r++){const o=e-n*(.55+r*.22),l=n*(.3-r*.07);a.beginPath(),a.moveTo(t,o-n*.18),a.lineTo(t+l,o+n*.3),a.lineTo(t-l,o+n*.3),a.closePath(),a.fill()}}groundLayer(t,e,n,s){const{ctx:a,w:r,h:o}=this,l=a.createLinearGradient(0,e,0,o);l.addColorStop(0,t.ground[0]),l.addColorStop(1,t.ground[1]),a.fillStyle=l,a.fillRect(0,e,r,o-e),a.fillStyle=t.path,a.globalAlpha=.75,a.beginPath(),a.ellipse(n,s+4,r*.28,o*.1,0,0,Math.PI*2),a.fill(),a.beginPath(),a.moveTo(n-r*.06,s+o*.06),a.quadraticCurveTo(n-r*.02,o*.9,n-r*.12,o),a.lineTo(n+r*.06,o),a.quadraticCurveTo(n+r*.1,o*.9,n+r*.06,s+o*.06),a.closePath(),a.fill(),a.lineCap="round",a.strokeStyle=t.path,a.lineWidth=Math.max(8,r*.025),a.beginPath(),a.moveTo(n-r*.2,s-o*.02),a.quadraticCurveTo(r*.25,o*.66,De.tent.x*r+r*.03,De.tent.y*o+o*.06),a.moveTo(n+r*.2,s-o*.02),a.quadraticCurveTo(r*.75,o*.67,De.wagon.x*r-r*.04,De.wagon.y*o+o*.06),a.stroke(),a.globalAlpha=1;for(const d of this.stones){const f=d.x*r,u=d.y*o;if(Math.abs(f-n)<r*.3&&Math.abs(u-s)<o*.1)continue;const h=4*d.k;a.fillStyle="rgba(0,0,0,0.25)",a.beginPath(),a.ellipse(f+1,u+h*.5,h*1.2,h*.45,0,0,Math.PI*2),a.fill(),a.fillStyle="#5a5c6a",a.beginPath(),a.ellipse(f,u,h*1.1,h*.75,0,Math.PI,0),a.fill(),a.fillStyle="rgba(255,255,255,0.15)",a.fillRect(f-h*.5,u-h*.55,h*.6,1.5)}for(const d of this.tufts){const f=d.x*r,u=d.y*o;if(Math.abs(f-n)<r*.27&&Math.abs(u-s-4)<o*.09)continue;const h=d.k*5;a.strokeStyle=d.p>.5?t.grass:"rgba(0,0,0,0.25)",a.lineWidth=1.4,a.beginPath(),a.moveTo(f-h*.6,u-h),a.lineTo(f,u),a.lineTo(f,u-h*1.3),a.moveTo(f,u),a.lineTo(f+h*.6,u-h),a.stroke()}const c=["#ffd34d","#ff9ec7","#9fd8ff"];for(const d of this.flowers){const f=d.x*r,u=d.y*o;Math.abs(f-n)<r*.28&&Math.abs(u-s)<o*.1||(a.fillStyle=c[d.k],a.fillRect(f-1,u-1,3,3),a.fillStyle="rgba(255,255,255,0.6)",a.fillRect(f,u,1,1))}}fireflies(t){const{ctx:e,w:n,h:s}=this;for(const a of this.flies){const r=a.x*n+Math.sin(t*.6*a.k+a.p)*24,o=a.y*s+Math.cos(t*.8*a.k+a.p*2)*12,l=.5+.5*Math.sin(t*3*a.k+a.p);if(l<.15)continue;const c=e.createRadialGradient(r,o,0,r,o,7);c.addColorStop(0,`rgba(230,255,150,${(l*.7).toFixed(2)})`),c.addColorStop(1,"rgba(230,255,150,0)"),e.fillStyle=c,e.fillRect(r-7,o-7,14,14),e.fillStyle=`rgba(255,255,210,${l.toFixed(2)})`,e.fillRect(r-1,o-1,2,2)}}shadow(t,e,n,s){const{ctx:a}=this;a.fillStyle="rgba(0,0,0,0.35)",a.beginPath(),a.ellipse(t,e,n,s,0,0,Math.PI*2),a.fill()}logSeat(t,e){const{ctx:n}=this,s=Math.min(this.w*.09,46);this.shadow(t,e+7,s*.6,4),n.fillStyle="#6a4a2c",n.fillRect(t-s/2,e-3,s,9),n.fillStyle="#82603a",n.fillRect(t-s/2,e-3,s,3),n.fillStyle="#c9a26a",n.beginPath(),n.ellipse(t+s/2,e+1.5,3,4.5,0,0,Math.PI*2),n.fill()}fire(t,e,n,s,a){const{ctx:r}=this;for(let o=0;o<10;o++){const l=o/10*Math.PI*2,c=t+Math.cos(l)*22,d=e+8+Math.sin(l)*7;r.fillStyle=Math.sin(l)<0?"#3e3f4a":"#5a5c6a",r.beginPath(),r.ellipse(c,d,6,4,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(255,170,90,0.35)",r.fillRect(c-3,d-3,5,1.5)}r.save(),r.translate(t,e+6);for(const o of[.38,-.38])r.save(),r.rotate(o),r.fillStyle="#5a3a22",r.fillRect(-18,-3.5,36,7),r.fillStyle="#c98a4a",r.fillRect(16,-3.5,3,7),r.restore();r.restore(),this.flames(t,e,n,s,a,1)}flames(t,e,n,s,a,r){const{ctx:o}=this;o.save(),o.translate(t,e),o.scale(r,r),this.flameShape(0,0,n,a),o.restore(),Math.random()<s*16&&this.sparks.push({x:t+(Math.random()-.5)*16*r,y:e-12*r,vx:(Math.random()-.5)*14*r,vy:(-32-Math.random()*34)*r,life:1+Math.random(),t:0}),this.sparks=this.sparks.filter(c=>(c.t+=s)<c.life);const l=Math.max(1.5,2*r);for(const c of this.sparks)c.x+=c.vx*s+Math.sin(n*3+c.y*.1)*.3,c.y+=c.vy*s,o.fillStyle=`rgba(255,${200-Math.floor(c.t*90)},90,${(1-c.t/c.life).toFixed(2)})`,o.fillRect(c.x,c.y,l,l)}flameShape(t,e,n,s){const{ctx:a}=this,r=a.createRadialGradient(t,e+5,1,t,e+5,16);r.addColorStop(0,"rgba(255,220,120,0.9)"),r.addColorStop(1,"rgba(255,90,30,0)"),a.fillStyle=r,a.fillRect(t-16,e-10,32,30),[["#ff4a1a",1],["#ff9a2a",.72],["#ffe68a",.45]].forEach(([l,c],d)=>{a.fillStyle=l;for(let f=-1;f<=1;f++){const u=15*c*(f===0?1:.7),h=u*2.6*(.8+.3*Math.sin(n*(8+d*3+f*2)+d+f))*s,g=t+f*8*c;a.beginPath(),a.moveTo(g-u*.75,e+5),a.quadraticCurveTo(g-u*.7,e-h*.45,g+Math.sin(n*6+d+f)*3,e-h),a.quadraticCurveTo(g+u*.7,e-h*.45,g+u*.75,e+5),a.closePath(),a.fill()}})}glow(t,e,n,s,a){const{ctx:r}=this,o=r.createRadialGradient(t,e,0,t,e,n);o.addColorStop(0,`rgba(${s},${a.toFixed(3)})`),o.addColorStop(.35,`rgba(${s},${(a*.35).toFixed(3)})`),o.addColorStop(1,`rgba(${s},0)`),r.fillStyle=o,r.fillRect(t-n,e-n,n*2,n*2)}drawBgLayout(t,e,n,s,a){const{ctx:r,w:o,h:l}=this,c=Ea,d=o/c.iw,f=c.ih*d,u=l-f,h=C=>[C[0]*d,u+C[1]*d],g=r.imageSmoothingEnabled;r.imageSmoothingEnabled=!0,r.drawImage(t,0,0,t.naturalWidth,t.naturalHeight,0,u,o,f),u>0&&r.drawImage(t,0,0,t.naturalWidth,2,0,0,o,u+1),r.imageSmoothingEnabled=g;const[v,m]=h(c.fire),p=d*2.3;r.save(),r.globalCompositeOperation="lighter",this.glow(v,m,430*d*s,"255,140,50",.34),this.glow(v,m-20*d,150*d*s,"255,190,90",.35);const[S,x]=h(c.door);this.glow(S,x,55*d,"255,170,80",.3+.08*Math.sin(e*2.1)),c.lamps.forEach((C,L)=>{const[M,y]=h(C),P=.82+.12*Math.sin(e*(6+L)+L*1.7)*Math.sin(e*(3.3+L*.4)+L);this.glow(M,y+30*d,120*d*P,"255,150,60",.16*P),this.glow(M,y,46*d*P,"255,205,120",.55*P),this.glow(M,y,12*d,"255,245,210",.9*P)}),r.restore();const _=a.length,T=a.map((C,L)=>{const M=Math.PI+Math.PI*(.12+L/Math.max(1,_-1)*.76);return{id:C,x:v+Math.cos(M)*215*d,y:m+Math.sin(M)*55*d-6*d,i:L}});for(const C of T)this.merc(C.id,C.x,C.y,e,C.i,C.x>v);this.flames(v,m,e,n,s,p);{const[C,L]=h(c.furnace),M=.85+.15*Math.sin(e*7.3)*Math.sin(e*2.9+1);r.save(),r.globalCompositeOperation="lighter",this.glow(C,L+20*d,150*d*M,"255,120,40",.22*M),this.glow(C,L,45*d*M,"255,180,90",.5*M),r.restore(),this.flames(C,L+14*d,e,n,M,p*.35)}this.fireflies(e);const A=r.createRadialGradient(v,m,Math.min(o,l)*.4,v,m,Math.max(o,l)*.85);A.addColorStop(0,"rgba(0,0,0,0)"),A.addColorStop(1,"rgba(0,0,0,0.3)"),r.fillStyle=A,r.fillRect(0,0,o,l)}merc(t,e,n,s,a,r){const{ctx:o}=this,l=Math.min(this.w*.1,52),c=Math.sin(s*2+a*1.3)*1.2;this.shadow(e,n+2,l*.32,4);const d=mh("ally",t),f=d?null:Ls("ally",t);if(o.save(),o.translate(e,n+c),r!==!!(d!=null&&d.flip)&&o.scale(-1,1),d){const u=o.imageSmoothingEnabled;o.imageSmoothingEnabled=!d.pixel;const h=l*d.scale,g=h*(d.fw/d.fh);o.drawImage(d.img,0,0,d.fw,d.fh,-g/2,-h*d.foot,g,h),o.imageSmoothingEnabled=u}else f?o.drawImage(f,-l/2,-l*.95,l,l):(o.fillStyle="#8a92b0",o.fillRect(-8,-18,16,18));o.restore()}tent(t,e,n,s){const{ctx:a}=this,r=Math.min(this.w*.15,78),o=e+r*.55,l=e-r*.6;this.shadow(t+r*.1,o+2,r*1.15,r*.14),a.save(),a.beginPath(),a.moveTo(t-r,o),a.quadraticCurveTo(t-r*.45,e-r*.05,t,l),a.quadraticCurveTo(t+r*.45,e-r*.05,t+r,o),a.closePath(),a.clip();const c=8;for(let v=0;v<c;v++)a.fillStyle=v%2?"#f3e6c8":"#d8423a",a.beginPath(),a.moveTo(t,l),a.lineTo(t-r+v/c*2*r,o+2),a.lineTo(t-r+(v+1)/c*2*r,o+2),a.closePath(),a.fill();a.fillStyle="rgba(20,10,30,0.35)",a.fillRect(t,l,r,r*1.3),a.fillStyle=`rgba(255,170,80,${(.12*s).toFixed(2)})`,a.fillRect(t-r,l,r,r*1.3),a.restore(),a.fillStyle="#ffd34d";for(let v=0;v<8;v++){const m=t-r+(v+.5)*(r/4);a.beginPath(),a.arc(m,o-1,r/9,0,Math.PI),a.fill()}const d=r*.3,f=a.createLinearGradient(0,e,0,o);f.addColorStop(0,`rgba(255,200,110,${(.75*s).toFixed(2)})`),f.addColorStop(1,`rgba(255,140,60,${(.9*s).toFixed(2)})`),a.fillStyle="#2a1414",a.beginPath(),a.moveTo(t-d,o),a.lineTo(t,e-r*.08),a.lineTo(t+d,o),a.closePath(),a.fill(),a.fillStyle=f,a.beginPath(),a.moveTo(t-d*.7,o),a.lineTo(t,e+r*.08),a.lineTo(t+d*.7,o),a.closePath(),a.fill(),a.fillStyle="#b8322c",a.beginPath(),a.moveTo(t,e-r*.08),a.lineTo(t-d*1.1,o-r*.15),a.lineTo(t-d*.8,o),a.closePath(),a.fill(),a.fillStyle="#e8e0d0",a.fillRect(t-1.5,l-r*.38,3,r*.4),a.fillStyle="#ffd34d",a.beginPath(),a.arc(t,l-r*.39,3,0,Math.PI*2),a.fill(),a.fillStyle="#4a8aef",a.beginPath(),a.moveTo(t+1.5,l-r*.36);for(let v=0;v<=6;v++)a.lineTo(t+1.5+v*4,l-r*.36+Math.sin(n*5-v*.8)*2);for(let v=6;v>=0;v--)a.lineTo(t+1.5+v*4,l-r*.36+12+Math.sin(n*5-v*.8)*2-(v===6?3:0));a.closePath(),a.fill(),a.strokeStyle="rgba(230,220,200,0.55)",a.lineWidth=1,a.beginPath(),a.moveTo(t-r*.55,e+r*.05),a.lineTo(t-r*1.3,o+2),a.moveTo(t+r*.55,e+r*.05),a.lineTo(t+r*1.3,o+2),a.stroke(),a.fillStyle="#6a4a2c",a.fillRect(t-r*1.3-2,o-3,4,6),a.fillRect(t+r*1.3-2,o-3,4,6);const u=t+r*.62,h=e+r*.05,g=a.createRadialGradient(u,h,1,u,h,22*s);g.addColorStop(0,"rgba(255,220,130,0.6)"),g.addColorStop(1,"rgba(255,200,100,0)"),a.fillStyle=g,a.fillRect(u-24,h-24,48,48),a.fillStyle="#3a2a1a",a.fillRect(u-4,h-7,8,2),a.fillStyle="#ffe08a",a.fillRect(u-3,h-5,6,8)}wagon(t,e){const{ctx:n}=this,s=Math.min(this.w*.12,60);this.shadow(t,e+s*.52,s*1.1,s*.12),n.strokeStyle="#5a3a22",n.lineWidth=3,n.beginPath(),n.moveTo(t-s*.8,e+s*.15),n.lineTo(t-s*1.25,e+s*.35),n.stroke();const a=n.createLinearGradient(0,e-s*.7,0,e-s*.1);a.addColorStop(0,"#f4ead2"),a.addColorStop(1,"#c8b892"),n.fillStyle=a,n.beginPath(),n.moveTo(t-s*.78,e-s*.15),n.bezierCurveTo(t-s*.8,e-s*.8,t+s*.8,e-s*.8,t+s*.78,e-s*.15),n.closePath(),n.fill(),n.strokeStyle="rgba(120,96,60,0.6)",n.lineWidth=1.5;for(const l of[-.4,0,.4])n.beginPath(),n.moveTo(t+l*s,e-s*.15),n.quadraticCurveTo(t+l*s*1.1,e-s*.55,t+l*s*.9,e-s*.62),n.stroke();n.fillStyle="rgba(30,20,40,0.25)",n.beginPath(),n.moveTo(t+s*.2,e-s*.15),n.bezierCurveTo(t+s*.4,e-s*.7,t+s*.8,e-s*.7,t+s*.78,e-s*.15),n.closePath(),n.fill(),n.fillStyle="#7a5434",n.fillRect(t-s*.85,e-s*.18,s*1.7,s*.42),n.fillStyle="#5e3e24";for(let l=1;l<3;l++)n.fillRect(t-s*.85,e-s*.18+l*s*.14,s*1.7,1.5);n.fillStyle="#9a7048",n.fillRect(t-s*.85,e-s*.18,s*1.7,3);for(const l of[-.5,.5]){const c=t+l*s,d=e+s*.3,f=s*.24;n.strokeStyle="#3a2618",n.lineWidth=3,n.beginPath(),n.arc(c,d,f,0,Math.PI*2),n.stroke(),n.lineWidth=1.5;for(let u=0;u<8;u++){const h=u/8*Math.PI*2;n.beginPath(),n.moveTo(c,d),n.lineTo(c+Math.cos(h)*f,d+Math.sin(h)*f),n.stroke()}n.fillStyle="#b08a58",n.beginPath(),n.arc(c,d,3,0,Math.PI*2),n.fill()}const r=t+s*1.05,o=e+s*.5;this.crate(r,o,s*.34),this.crate(r+s*.06,o-s*.34,s*.26),n.fillStyle="#8a5a30",n.fillRect(r+s*.25,o-s*.36,s*.26,s*.36),n.fillStyle="#4a4a55",n.fillRect(r+s*.25,o-s*.3,s*.26,2),n.fillRect(r+s*.25,o-s*.1,s*.26,2)}crate(t,e,n){const{ctx:s}=this;s.fillStyle="#b08850",s.fillRect(t-n/2,e-n,n,n),s.strokeStyle="#7a5a30",s.lineWidth=1.5,s.strokeRect(t-n/2+.75,e-n+.75,n-1.5,n-1.5),s.beginPath(),s.moveTo(t-n/2,e-n),s.lineTo(t+n/2,e),s.stroke()}training(t,e){const{ctx:n}=this,s=Math.min(this.w*.09,46);this.shadow(t+s*.4,e+s*.42,s*.9,s*.1),n.fillStyle="#6a4a2c",n.fillRect(t-2,e-s*.95,4,s*1.35),n.fillRect(t-s*.55,e-s*.55,s*1.1,4),n.fillStyle="#d8b46a",n.beginPath(),n.ellipse(t,e-s*.25,s*.28,s*.36,0,0,Math.PI*2),n.fill(),n.strokeStyle="#a8843e",n.lineWidth=1;for(let l=-2;l<=2;l++)n.beginPath(),n.moveTo(t+l*s*.08,e-s*.55),n.lineTo(t+l*s*.1,e+s*.08),n.stroke();n.fillStyle="#8a3a2a",n.fillRect(t-s*.28,e-s*.32,s*.56,3),n.fillStyle="#e8d2a0",n.beginPath(),n.arc(t,e-s*.78,s*.19,0,Math.PI*2),n.fill(),n.fillStyle="#3a2a1a",n.fillRect(t-s*.08,e-s*.8,2,2),n.fillRect(t+s*.05,e-s*.8,2,2);const a=t+s*.9,r=e-s*.1;n.fillStyle="#5a3a22",n.fillRect(a-s*.25,r,3,s*.5),n.fillRect(a+s*.22,r,3,s*.5),["#f3ead8","#d8423a","#f3ead8","#d8423a","#ffd34d"].forEach((l,c)=>{n.fillStyle=l,n.beginPath(),n.ellipse(a,r,s*.32*(1-c*.19),s*.36*(1-c*.19),0,0,Math.PI*2),n.fill()}),n.strokeStyle="#6a4a2c",n.lineWidth=1.5;for(const[l,c]of[[.05,-.05],[-.12,.1]])n.beginPath(),n.moveTo(a+l*s,r+c*s),n.lineTo(a+l*s-s*.3,r+c*s-s*.1),n.stroke(),n.fillStyle="#ef5a5a",n.fillRect(a+l*s-s*.32,r+c*s-s*.13,4,3)}forge(t,e,n,s){const{ctx:a}=this,r=Math.min(this.w*.1,50),o=t+r*.55;this.shadow(t,e+r*.4,r*1.2,r*.12);const l=o-r*.05,c=e-r*.75;a.fillStyle="#4a4650",a.fillRect(l,c,r*.7,r*1.15),a.fillStyle="#5e5a66";for(let x=0;x<5;x++)for(let _=0;_<3;_++){const T=x%2?r*.12:0;a.fillRect(l+_*r*.24+T-r*.05,c+x*r*.23+1,r*.2,r*.19)}a.fillStyle="#3e3a44",a.fillRect(l+r*.4,c-r*.45,r*.2,r*.45);const d=.7+.3*Math.sin(n*4)*Math.sin(n*2.3);a.fillStyle="#1a0e0a",a.beginPath(),a.arc(l+r*.35,e-r*.05,r*.2,Math.PI,0),a.lineTo(l+r*.55,e+r*.12),a.lineTo(l+r*.15,e+r*.12),a.closePath(),a.fill();const f=a.createRadialGradient(l+r*.35,e+r*.05,1,l+r*.35,e+r*.05,r*.5);f.addColorStop(0,`rgba(255,200,90,${d.toFixed(2)})`),f.addColorStop(.4,`rgba(255,110,40,${(d*.5).toFixed(2)})`),f.addColorStop(1,"rgba(255,90,30,0)"),a.fillStyle=f,a.fillRect(l-r*.2,e-r*.45,r*1.1,r*.9),Math.random()<s*3&&this.smoke.push({x:l+r*.5,y:c-r*.45,r:4,t:0,life:2.4}),this.smoke=this.smoke.filter(x=>(x.t+=s)<x.life);for(const x of this.smoke){const _=x.t/x.life;a.fillStyle=`rgba(170,170,190,${(.28*(1-_)).toFixed(2)})`,a.beginPath(),a.arc(x.x+Math.sin(n+x.life*3)*4+_*10,x.y-_*40,x.r+_*8,0,Math.PI*2),a.fill()}const u=t-r*.25;a.fillStyle="#2e3038",a.fillRect(u-r*.12,e-r*.1,r*.24,r*.35),a.fillRect(u-r*.32,e+r*.22,r*.64,r*.1),a.fillStyle="#5a5e70",a.beginPath(),a.moveTo(u-r*.6,e-r*.28),a.lineTo(u+r*.42,e-r*.28),a.lineTo(u+r*.3,e-r*.1),a.lineTo(u-r*.42,e-r*.1),a.closePath(),a.fill(),a.fillStyle="rgba(255,255,255,0.2)",a.fillRect(u-r*.55,e-r*.28,r*.95,2);const h=.6+.4*Math.sin(n*3);a.fillStyle=`rgb(255,${120+Math.floor(h*70)},60)`,a.fillRect(u-r*.1,e-r*.33,r*.32,4);const g=n%1.3/1.3,v=g<.75?-1.1*(g/.75):-1.1+1.1*((g-.75)/.25),m=u+r*.42,p=e-r*.62;a.save(),a.translate(m,p),a.rotate(v),a.fillStyle="#7a5434",a.fillRect(-r*.36,-1.5,r*.36,3),a.fillStyle="#8a8e9e",a.fillRect(-r*.42,-r*.09,r*.12,r*.18),a.restore(),g>.97&&n-this.hammerHit>1&&(this.hammerHit=n);const S=n-this.hammerHit;if(S<.25){a.fillStyle=`rgba(255,224,138,${(1-S/.25).toFixed(2)})`;for(let x=0;x<6;x++){const _=-Math.PI*(.15+x/5*.7),T=6+S*60;a.fillRect(u+r*.05+Math.cos(_)*T,e-r*.35+Math.sin(_)*T,2,2)}}}stall(t,e,n){const{ctx:s}=this,a=Math.min(this.w*.1,50);s.globalAlpha=.7,this.shadow(t,e+a*.22,a*.8,a*.08),s.fillStyle="#4a3428",s.fillRect(t-a*.62,e-a*.6,3,a*.8),s.fillRect(t+a*.6,e-a*.6,3,a*.8),s.fillStyle="#5a3e30",s.fillRect(t-a*.65,e-a*.1,a*1.3,a*.3),s.fillStyle="#7a5640",s.fillRect(t-a*.7,e-a*.12,a*1.4,3),["#b48aff","#5ad1ff","#ffd34d"].forEach((o,l)=>{const c=t-a*.35+l*a*.35;s.fillStyle=o,s.beginPath(),s.moveTo(c,e-a*.28),s.lineTo(c+5,e-a*.2),s.lineTo(c,e-a*.12),s.lineTo(c-5,e-a*.2),s.closePath(),s.fill(),Math.sin(n*2+l*2)>.85&&(s.fillStyle="#fff",s.fillRect(c-1,e-a*.3,2,2))});for(let o=0;o<6;o++)s.fillStyle=o%2?"#e8d8a8":"#6a4a9a",s.fillRect(t-a*.75+o*a*.25,e-a*.72,a*.25,a*.16),s.beginPath(),s.arc(t-a*.625+o*a*.25,e-a*.56,a*.125,0,Math.PI),s.fill();s.fillStyle="#c9a26a",s.fillRect(t-a*.22,e+a*.02,a*.44,a*.14),s.fillStyle="#5a3e24",s.fillRect(t-a*.14,e+a*.08,a*.28,2),s.globalAlpha=1}oracle(t,e,n){const{ctx:s}=this,a=Math.min(this.w*.08,40);s.globalAlpha=.75,this.shadow(t,e+a*.42,a*.8,a*.08),s.fillStyle="#3e2a6a",s.beginPath(),s.moveTo(t-a*.75,e+a*.42),s.quadraticCurveTo(t-a*.2,e-a*.1,t,e-a*.7),s.quadraticCurveTo(t+a*.2,e-a*.1,t+a*.75,e+a*.42),s.closePath(),s.fill(),s.fillStyle="rgba(0,0,0,0.25)",s.beginPath(),s.moveTo(t,e-a*.7),s.quadraticCurveTo(t+a*.2,e-a*.1,t+a*.75,e+a*.42),s.lineTo(t,e+a*.42),s.closePath(),s.fill(),s.fillStyle="#ffd34d",s.beginPath(),s.arc(t,e-a*.05,a*.14,0,Math.PI*2),s.fill(),s.fillStyle="#3e2a6a",s.beginPath(),s.arc(t+a*.06,e-a*.08,a*.12,0,Math.PI*2),s.fill();const r=.5+.5*Math.sin(n*2),o=s.createRadialGradient(t,e-a*.78,1,t,e-a*.78,a*.5);o.addColorStop(0,`rgba(190,150,255,${(.5+r*.3).toFixed(2)})`),o.addColorStop(1,"rgba(190,150,255,0)"),s.fillStyle=o,s.fillRect(t-a*.5,e-a*1.28,a,a),s.fillStyle="#d8c2ff",s.beginPath(),s.arc(t,e-a*.78,4,0,Math.PI*2),s.fill(),s.globalAlpha=1}}let Vm=1;const vd={4:0,6:0,8:1,12:2,20:3};function wc(i){return $p.filter(t=>i>=vd[t]).map(t=>{const e=t>=8?1+.5*(i-vd[t]):1;return[t,zp[t]*e]})}function Ac(i){return[[1,Ja[1]+10*i],[2,Ja[2]],[3,Math.max(5,Ja[3]-5*i)],[4,Math.max(0,Ja[4]-5*i)]]}function Th(i){const t=Math.min(...i.map(n=>n[0])),e=Math.min(...i.map(n=>n[1]));return i.map(([n,s])=>[n-t,s-e]).sort((n,s)=>n[1]-s[1]||n[0]-s[0])}function Rc(i){return Th(i.map(([t,e])=>[-e,t]))}function Wm(i){const t=i.length;return{x:i.reduce((e,n)=>e+n[0]+.5,0)/t,y:i.reduce((e,n)=>e+n[1]+.5,0)/t}}function Xm(i,t=1){const e=Math.min(t,i.faces);if(i.pips>=i.faces)return"max";if(i.faces<=e)return"normal";const n=(i.pips-e)/(i.faces-e);return n>=.75?"great":n<=.25?"low":"normal"}function qm(i,t){const e=Qr(i,wc(t.faceLv)),n=Qr(i,Ac(t.compressLv)),s=Hp.filter(d=>d.cells.length===n),a=s[Math.floor(i()*s.length)];let r=Th(a.cells);const o=Math.floor(i()*4);for(let d=0;d<o;d++)r=Rc(r);const l=Math.min(t.minPips,e),c=t.maxRoll?e:Tm(i,l,e);return{id:Vm++,faces:e,pips:c,cells:r,shapeId:a.id,merges:0}}function Ym(i){const t=wc(i.faceLv),e=t.reduce((o,[,l])=>o+l,0),n=t.reduce((o,[l,c])=>{const d=Math.min(i.minPips,l);return o+c/e*(i.maxRoll?l:(d+l)/2)},0),s=Ac(i.compressLv),a=s.reduce((o,[,l])=>o+l,0),r=s.reduce((o,[l,c])=>o+c/a*l,0);return{pips:n,cells:r}}function jm(i){const t=(f,u)=>i.some(h=>h[0]===f&&h[1]===u),e=i.map(f=>f[0]),n=i.map(f=>f[1]),s=Math.max(...e)-Math.min(...e)+1,a=Math.max(...n)-Math.min(...n)+1;if(s*a===i.length)return{x:Math.min(...e)+s/2,y:Math.min(...n)+a/2};const r=i.map(([f,u])=>[t(f-1,u),t(f+1,u),t(f,u-1),t(f,u+1)].filter(Boolean).length),o=Math.max(...r),l=i.filter((f,u)=>r[u]===o);if(l.length===2&&Math.abs(l[0][0]-l[1][0])+Math.abs(l[0][1]-l[1][1])===1)return{x:(l[0][0]+l[1][0])/2+.5,y:(l[0][1]+l[1][1])/2+.5};const c=Wm(i),d=[...l].sort((f,u)=>Math.hypot(f[0]+.5-c.x,f[1]+.5-c.y)-Math.hypot(u[0]+.5-c.x,u[1]+.5-c.y))[0];return{x:d[0]+.5,y:d[1]+.5}}const yl={dice:{name:"주사위",color:"#5b8def"},grid:{name:"격자",color:"#7fae8a"},forge:{name:"강화",color:"#e8a04f"},summon:{name:"출격",color:"#ef5a5a"},base:{name:"본진",color:"#a46be8"},fever:{name:"피버",color:"#ffd34d"}},to={common:{name:"일반",weight:70},rare:{name:"희귀",weight:25},legend:{name:"전설",weight:5}},wh=[{id:"luck",name:"행운의 손",icon:"🍀",family:"dice",rarity:"common",shop:"floor",desc:"굴림 최저 눈금 +1"},{id:"poly",name:"고면체 수집가",icon:"🎲",family:"dice",rarity:"common",shop:"face",desc:"더 큰 주사위가 열려요 (d8 → d12 → d20)"},{id:"supply",name:"보급 행렬",icon:"📦",family:"dice",rarity:"common",shop:"prepdice",desc:"스테이지마다 준비 시간 주사위 +1"},{id:"wide",name:"넓은 짐칸",icon:"🧳",family:"grid",rarity:"common",shop:"grid",desc:"격자에 한 줄 추가"},{id:"pack",name:"공간 압축",icon:"🧩",family:"grid",rarity:"common",shop:"compress",desc:"작은 주사위가 더 자주 나와요"},{id:"smith",name:"대장장이",icon:"⚒️",family:"forge",rarity:"common",shop:"forge",desc:"강화 성공률 +5%p"},{id:"drill",name:"훈련 교관",icon:"💪",family:"summon",rarity:"common",shop:"train",desc:"모든 용병 능력치 +10%"},{id:"twin",name:"쌍둥이 굴림",icon:"👯",family:"dice",rarity:"rare",desc:"굴릴 때 15% 확률로 주사위 하나를 더 (합치면 25 · 35%)"},{id:"full",name:"꽉 찬 짐수레",icon:"📦",family:"grid",rarity:"rare",desc:"격자가 꽉 찬 채로 출격하면 그 용병들 공격력 +30% (합치면 45 · 60%)"},{id:"carry",name:"남김없이",icon:"♻️",family:"summon",rarity:"rare",maxLv:1,desc:"출격하고 남는 눈금이 사라지지 않고 다음 출격에 더해져요"},{id:"vanguard",name:"선두 돌격",icon:"🛡️",family:"summon",rarity:"rare",desc:"스테이지마다 처음 출격하는 용병 3명이 체력 2배 (합치면 2.5 · 3배)"},{id:"march",name:"대열 행진",icon:"🥁",family:"summon",rarity:"rare",desc:"전투 중 용병이 5명째 출격할 때마다 아군 전체가 3초간 돌격 (합치면 5 · 7초)"},{id:"fusion",name:"합체 장인",icon:"🔗",family:"forge",rarity:"rare",desc:"강화에 성공하면 눈금 +2 더 (합치면 +3 · +4)"},{id:"phalanx",name:"철벽 대열",icon:"🧱",family:"summon",rarity:"rare",desc:"준비 시간에 대기시킨 용병이 체력 +40%로 출격 (합치면 60 · 80%)"},{id:"hunter",name:"전리품 사냥꾼",icon:"🏹",family:"grid",rarity:"rare",desc:"보너스 시간 처치 주사위 확률 +20%p, 최대 +2개 (합치면 더 많이)"},{id:"legion",name:"군단",icon:"🚩",family:"summon",rarity:"legend",desc:"같은 용병을 4번째 뽑을 때마다 1명 더, 눈금 없이 (합치면 3번째 · 2번째마다)"},{id:"warcry",name:"개전 함성",icon:"📯",family:"summon",rarity:"legend",desc:"출격하면 8초 동안 아군 전체 돌격 (합치면 11 · 14초)"},{id:"rain",name:"주사위 비",icon:"🌧️",family:"dice",rarity:"legend",desc:"스테이지 시작마다 주사위 5개를 더 (합치면 7 · 9개)"}],Bn=new Map(wh.map(i=>[i.id,i])),Km=new Set([]);function Zm(i,t,e=3,n=!1){const s=wh.filter(o=>!Km.has(o.id)&&t(o)),a=[],r=o=>{const l=o.filter(f=>!a.includes(f));if(!l.length)return null;const c=l.reduce((f,u)=>f+to[u.rarity].weight,0);let d=i()*c;for(const f of l)if(d-=to[f.rarity].weight,d<=0)return f;return l[l.length-1]};if(n){const o=r(s.filter(l=>l.rarity==="legend"));o&&a.push(o)}for(;a.length<e;){const o=r(s);if(!o)break;a.push(o)}return a.map(o=>o.id)}class Jm{constructor(t,e){V(this,"items",[]);this.w=t,this.h=e}cellsOf(t){return t.die.cells.map(([e,n])=>[t.x+e,t.y+n])}occupant(t,e){return this.items.find(n=>this.cellsOf(n).some(([s,a])=>s===t&&a===e))}canPlace(t,e,n){return t.every(([s,a])=>{const r=e+s,o=n+a;return r>=0&&o>=0&&r<this.w&&o<this.h&&!this.occupant(r,o)})}place(t,e,n){return this.canPlace(t.cells,e,n)?(this.items.push({die:t,x:e,y:n}),!0):!1}get(t){return this.items.find(e=>e.die.id===t)}remove(t){const e=this.items.findIndex(n=>n.die.id===t);return e<0?void 0:this.items.splice(e,1)[0]}sum(){return this.items.reduce((t,e)=>t+e.die.pips,0)}usedCells(){return this.items.reduce((t,e)=>t+e.die.cells.length,0)}clear(){this.items=[]}findSpot(t){for(let e=0;e<this.h;e++)for(let n=0;n<this.w;n++)if(this.canPlace(t,n,e))return{x:n,y:e};return null}}const Qm="one",Ah=12;class t0{constructor(t=Date.now()){V(this,"rng");V(this,"grid",new Jm(Qa.w,Qa.h));V(this,"unconfirmed",3);V(this,"exp",0);V(this,"pending",null);V(this,"rolling",null);V(this,"held",[]);V(this,"holdSlots",Wp);V(this,"minPips",1);V(this,"faceLv",0);V(this,"compressLv",0);V(this,"mergeBonus",0);V(this,"quickLv",0);V(this,"streak",0);V(this,"streakMax",sn);V(this,"bonusPips",0);V(this,"carry",!1);V(this,"twinChance",0);V(this,"feverMs",xc);V(this,"burstMax",Ah);V(this,"legion",!1);V(this,"mergeExtra",0);V(this,"pity",0);V(this,"protectNext",!1);V(this,"feverUntil",0);V(this,"feverKind",null);V(this,"feverGain",0);V(this,"feverLocked",!1);V(this,"log",[]);V(this,"army",[]);V(this,"stats",{rolled:0,discarded:0,merges:0,mergeSuccess:0,destroyed:0});V(this,"clock",()=>Date.now());this.rng=Mh(t)}isFever(t=this.clock()){return t<this.feverUntil}hasBoost(t,e=this.clock()){return this.isFever(e)&&this.feverKind===t}feverLeft(t=this.clock()){return Math.max(0,this.feverUntil-t)}addDice(t){this.unconfirmed=Math.min(Vp,this.unconfirmed+t)}addExp(t){for(this.exp+=t;this.exp>=Kr;)this.exp-=Kr,this.addDice(1)}mods(t=this.clock()){return{minPips:this.minPips,faceLv:this.faceLv,compressLv:this.compressLv,maxRoll:this.hasBoost("maxroll",t)}}needFor(t){const e=Math.max(0,t-this.sum());if(e===0)return{left:e,dice:0,tight:!1};const n=Ym(this.mods()),s=Math.ceil(e/n.pips),a=this.grid.w*this.grid.h-this.grid.usedCells();return{left:e,dice:s,tight:s*n.cells>a}}roll(t=this.clock()){if(this.pending||this.rolling||this.unconfirmed<=0)return null;this.unconfirmed--,this.twinChance>0&&this.rng()<this.twinChance&&this.unconfirmed++;const e=qm(this.rng,this.mods(t)),n=this.hasBoost("maxroll",t)?Kp:jp*Math.pow(.85,this.quickLv);return this.rolling={die:e,startAt:t,readyAt:t+n},this.stats.rolled++,e}finishRoll(t=this.clock()){return!this.rolling||t<this.rolling.readyAt?!1:(this.pending=this.rolling.die,this.rolling=null,!0)}rollProgress(t=this.clock()){if(!this.rolling)return 0;const e=this.rolling;return Math.min(1,(t-e.startAt)/Math.max(1,e.readyAt-e.startAt))}rotatePending(){this.pending&&(this.pending={...this.pending,cells:Rc(this.pending.cells)})}placePending(t,e){return!this.pending||!this.grid.place(this.pending,t,e)?!1:(this.pending=null,!0)}holdPending(){return!this.pending||this.held.length>=this.holdSlots?!1:(this.held.push(this.pending),this.pending=null,!0)}takeHeld(t=0){return this.pending||this.rolling||!this.held[t]?!1:(this.pending=this.held.splice(t,1)[0],!0)}discardPending(){return this.pending?(this.pending=null,this.stats.discarded++,this.addExp(La),La):0}clearGrid(){const t=this.grid.items.length;return this.stats.discarded+=t,this.grid.clear(),t}discardPlaced(t){this.grid.remove(t)&&this.stats.discarded++}sum(){return this.grid.sum()+this.bonusPips}canSummon(t){return(this.grid.items.length>0||this.bonusPips>0)&&this.sum()>=t.cost}pickBlocks(t){const e=t-this.bonusPips;if(e<=0)return{ids:[],pips:0};const n=this.grid.items.map(o=>({id:o.die.id,pips:o.die.pips})),s=e+Math.max(0,...n.map(o=>o.pips));let a=new Map([[0,[]]]);for(const o of n){const l=new Map(a);for(const[c,d]of a){if(c>=e)continue;const f=Math.min(s,c+o.pips),u=l.get(f);(!u||u.length>d.length+1)&&l.set(f,[...d,o.id])}a=l}let r=null;for(const[o,l]of a)o<e||(!r||o<r.pips||o===r.pips&&l.length<r.ids.length)&&(r={ids:l,pips:o});return r}summonOne(t){const e=pe.find(r=>r.id===t);if(!e||!this.canSummon(e))return null;const s=this.sum()-e.cost;this.grid.clear(),this.bonusPips=this.carry?s:0;const a={merc:e,golden:!1,spent:e.cost,wasted:this.carry?0:s};return this.army.push(a),a}summon(t,e=this.clock()){const n=pe.find(r=>r.id===t);if(!n||!this.canSummon(n))return null;const s=this.sum(),a={merc:n,golden:!1,spent:s,wasted:s-n.cost};return this.grid.clear(),this.bonusPips=0,this.army.push(a),a}planBurst(t,e,n=this.sum()){const s=pe.find(l=>l.id===t),a=[];if(!s||n<s.cost)return{list:a,wasted:n};let r=n;for(;r>=s.cost&&a.length<this.burstMax;)a.push(s),r-=s.cost;const o=[...e].sort((l,c)=>c.cost-l.cost);for(let l=0;l<64&&a.length<this.burstMax;l++){const c=o.find(d=>d.cost<=r);if(!c)break;a.push(c),r-=c.cost}return this.legion&&a.filter(l=>l.id===s.id).length>=4&&a.push(s),{list:a,wasted:r}}summonBurst(t,e,n=this.clock()){const s=pe.find(o=>o.id===t);if(!s||!this.canSummon(s))return[];const a=this.planBurst(t,e),r=a.list.map(o=>({merc:o,golden:!1,spent:o.cost,wasted:0}));return r.length&&(r[r.length-1].wasted=this.carry?0:a.wasted),this.grid.clear(),this.bonusPips=this.carry?a.wasted:0,this.army.push(...r),r}mergeChance(t,e=this.clock()){if(this.hasBoost("sure",e))return 100;const n=Ca[Math.min(4,t)];return Math.min(100,n.success+this.mergeBonus+this.pity)}canMerge(t,e,n=this.clock()){if(t===e)return"같은 주사위예요";const s=this.grid.get(t),a=this.grid.get(e);return!s||!a?"격자에 있는 주사위끼리만 합칠 수 있어요":s.die.cells.length!==a.die.cells.length?"칸 수가 같아야 해요":null}merge(t,e,n=this.clock()){const s=this.canMerge(t,e,n);if(s)return{ok:!1,reason:s};const a=this.grid.get(t).die,r=this.grid.get(e).die,o=this.isFever(n),l=Math.min(4,r.cells.length),c=this.mergeChance(l,n),d=this.rng()*100,f=d<c,u=this.protectNext;this.protectNext=!1,this.stats.merges++;let h,g=0,v=!1;f?(r.pips+=a.pips+this.mergeExtra,r.merges++,o&&(this.feverGain+=a.pips),this.grid.remove(t),this.stats.mergeSuccess++,h="success",o||(this.pity=0,g=l,this.streak+=l,this.streak>=this.streakMax&&(this.streak=0,v=!0))):(this.pity+=Gp,this.streak=0,u?h="fail-protected":Ca[l].destroyBoth?(this.grid.remove(t),this.grid.remove(e),this.stats.destroyed+=2,h="fail-both",this.protectNext=!0):(this.grid.remove(t),this.stats.destroyed+=1,h="fail-material",this.protectNext=!0));const m={ok:!0,chance:c,roll:d,success:f,outcome:h,cells:l,gained:g,fever:o,feverTriggered:v,targetId:e,materialId:t,newPips:r.pips};return this.log.unshift(m),this.log.length>20&&this.log.pop(),m}expandGrid(){const t=this.grid;if(t.w<=t.h&&t.w<bi)t.w++;else if(t.h<bi)t.h++;else return!1;return!0}shrinkGrid(){const t=this.grid;if(t.h>=t.w&&t.h>Qa.h)t.h--;else if(t.w>Qa.w)t.w--;else return 0;const e=t.items.filter(n=>t.cellsOf(n).some(([s,a])=>s>=t.w||a>=t.h));for(const n of e)t.remove(n.die.id);return e.length}chainMerge(){const t=[];if(this.grid.items.length===0)return t;const[e,...n]=[...this.grid.items].sort((s,a)=>a.die.pips-s.die.pips);for(const s of n){const a=s.die.pips+1;e.die.pips+=a,e.die.merges++,this.feverGain+=s.die.pips,this.grid.remove(s.die.id),this.stats.merges++,this.stats.mergeSuccess++,t.push({targetId:e.die.id,materialId:s.die.id,gained:a})}return e.x=0,e.y=0,e.die.cells=[[0,0]],t}startFever(t="sure",e=this.clock()){this.streak=0,this.feverKind=t,this.feverUntil=e+this.feverMs}}const $s=90,Ps=15,xo=3,e0=5,n0=["숲길","협곡","마왕성 외곽","폐허","마왕령"],$n={sure:{name:"확정 강화",icon:"⚒",desc:"10초 동안 강화 성공률 100%",timed:!0},maxroll:{name:"최대 눈금",icon:"🎯",desc:"10초 동안 굴리면 무조건 최대 눈금",timed:!0},rush:{name:"전군 돌격",icon:"⚔️",desc:"10초 동안 아군 공격·이동 속도 2배",timed:!0},chain:{name:"연쇄 폭발",icon:"💥",desc:"격자의 모든 주사위가 하나로 합쳐져요",timed:!1},rain:{name:"주사위 비",icon:"🎲",desc:"미확정 주사위 5개가 바로 쏟아져요",timed:!1},strike:{name:"운명의 일격",icon:"☄️",desc:"격자 눈금 합만큼 전장 전체를 바로 폭격",timed:!1}},i0=5,s0=6,a0=25,r0=10,_d=[0,1,2,3,4],Rh=30,Ch=40;function Ge(i){return i%Os===0}function o0(i){return Ge(i)?36+8*Gn(i):Math.min(d0,l0+c0*(i-1))}const l0=62,c0=5,d0=100,Lh=.3,f0=4,h0=2,u0=2,In=[{id:"grid",name:"격자 확장",desc:"격자에 한 줄 추가",baseCost:20,step:10,max:6},{id:"train",name:"용병 훈련",desc:"모든 용병 능력치 +10%",baseCost:15,step:8,max:18},{id:"floor",name:"바닥 다지기",desc:"굴림 최저 눈금 +1",baseCost:15,step:10,max:5},{id:"face",name:"고면체",desc:"더 큰 주사위가 열려요 (Lv1 d8 · Lv2 d12 · Lv3 d20, 그 뒤엔 더 자주)",baseCost:12,step:6,max:5},{id:"compress",name:"공간 압축",desc:"작은 형태 등장 확률 증가",baseCost:12,step:6,max:4},{id:"forge",name:"강화 숙련",desc:"합치기 성공률 +5%p",baseCost:12,step:6,max:4},{id:"quick",name:"빠른 손",desc:"주사위 굴림 시간 -15%",baseCost:12,step:8,max:4},{id:"hold",name:"보관함 확장",desc:"보관함 +1칸 (최대 3칸)",baseCost:10,step:10,max:2},{id:"bpower",name:"망루 화살촉",desc:"본진 사격 위력 +100%",baseCost:10,step:7,max:8},{id:"brange",name:"망루 높이기",desc:"본진 사격 사거리 +2.5m",baseCost:10,step:7,max:6},{id:"prepdice",name:"보급 상자",desc:"스테이지마다 준비 시간 주사위 +1",baseCost:15,step:10,max:5},{id:"lives",name:"강인함",desc:"원정을 시작할 때 목숨 +1",baseCost:30,step:30,max:2},{id:"bounty",name:"전리품 감각",desc:"보너스 시간 처치에서 주사위가 나올 확률 +10%p",baseCost:12,step:8,max:3},{id:"bmove",name:"본진 다리",desc:"본진 걷는 속도 +0.12m/초 (용병이 없을 때 더 빨리 전진)",baseCost:10,step:7,max:6},{id:"bspeed",name:"연발 장치",desc:"본진 사격 속도 +40%",baseCost:10,step:7,max:8}];function Ph(i){return i.stages*1e3+i.kills*10+i.coins*5}const Ji=6,p0=3;function Ua(i){const t=typeof i=="string"?Bn.get(i):i;return(t==null?void 0:t.maxLv)??p0}const xd=new Set(["grid","hold","quick"]),yd=2;class m0{constructor(t=Date.now(),e){V(this,"rng");V(this,"game");V(this,"battle");V(this,"day",1);V(this,"flags",xo);V(this,"coins",0);V(this,"phase","deck");V(this,"deck",[...Zp]);V(this,"deckFromCamp",!1);V(this,"time",0);V(this,"clockMs",0);V(this,"trainLv",0);V(this,"bought",{});V(this,"cardLv",{});V(this,"bossHp",null);V(this,"lastResult",null);V(this,"history",[]);V(this,"summoned",0);V(this,"feverEffect",null);V(this,"deferKillExp",!1);V(this,"pendingExp",0);V(this,"feverEnded",!1);V(this,"seenUnlocks",pe.filter(t=>(Fs[t.id]??1)<=1).map(t=>t.id));V(this,"opening",!1);V(this,"prep",!1);V(this,"prepLeft",0);V(this,"bankedDice",0);V(this,"bonusCoins",0);V(this,"totalTime",0);V(this,"stageBonusDice",0);V(this,"cards",[]);V(this,"cardOffer",null);V(this,"blessLv",{});V(this,"lastBankUsed",0);V(this,"summonMode",Qm);V(this,"stageSummons",0);V(this,"stageSummonsBy",{});V(this,"zoneReset",!1);V(this,"partRetry",!1);V(this,"partHistoryFrom",0);if(this.rng=Mh(t^2654435769),this.game=new t0(t),this.game.unconfirmed=0,this.game.clock=()=>this.clockMs,e){this.coins=Math.max(0,Math.floor(e.coins||0));for(const[n,s]of Object.entries(e.levels??{})){const a=In.find(o=>o.id===n);if(!a||xd.has(n))continue;const r=Math.max(0,Math.min(a.max,Math.floor(s)));this.bought[n]=r;for(let o=0;o<r;o++)this.applyEffect(n)}}this.battle=this.makeBattle()}makeBattle(){return new Bm(this.day,this.rng,{bossDay:Ge(this.day),bossHp:Ge(this.day)?this.bossHp:null,target:this.target,base:this.baseLevels})}get baseLevels(){return{power:this.permLevel("bpower"),range:this.permLevel("brange"),speed:this.permLevel("bspeed"),move:this.permLevel("bmove")}}isUnlocked(t){return(Fs[t]??1)<=this.upcomingDay}takeNewUnlocks(){const t=pe.filter(e=>this.isUnlocked(e.id)&&!this.seenUnlocks.includes(e.id)).map(e=>e.id);return this.seenUnlocks.push(...t),t}isValidDeck(t){return t.length===Mi&&new Set(t).size===t.length&&t.every(e=>pe.some(n=>n.id===e)&&this.isUnlocked(e))}setDeck(t){return this.phase!=="deck"||!this.isValidDeck(t)?!1:(this.deck=[...t],!0)}beginAtCamp(){this.phase!=="deck"||this.lastResult||this.history.length||(this.phase="camp",this.opening=!0)}openStartDeck(){!this.opening||this.phase!=="camp"||(this.deckFromCamp=!1,this.phase="deck")}get deckOverCamp(){return this.phase==="deck"&&(this.opening||this.deckFromCamp)}cancelDeck(){this.deckOverCamp&&(this.deckFromCamp=!1,this.phase="camp")}confirmDeck(){return this.phase!=="deck"||!this.isValidDeck(this.deck)?!1:(this.deckFromCamp?(this.deckFromCamp=!1,this.phase="camp"):(this.opening=!1,this.startDay()),!0)}get canEditDeck(){const t=this.lastResult;return this.phase==="camp"&&(this.opening||!!t&&(!t.success||t.boss))}get deckEditReason(){return!this.canEditDeck||this.opening?null:this.lastResult.success?"chapter":"fail"}openDeck(){this.canEditDeck&&(this.deckFromCamp=!0,this.phase="deck")}get gridLocked(){return this.phase!=="march"}partStart(t=this.day){return t-(t-1)%Os}get upcomingDay(){return!this.lastResult||this.phase==="march"?this.day:this.lastResult.retry?this.partStart(this.day):this.day+1}get target(){return o0(this.day)}get startDice(){return e0+_d[Math.min(_d.length-1,Gn(this.day))]}get chapter(){return n0[Gn(this.day)]}record(){const t=this.history,e={victory:this.phase==="victory",stages:t.filter(n=>n.success).length,reached:this.day,kills:t.reduce((n,s)=>n+s.kills,0),summoned:this.summoned,merges:this.game.stats.mergeSuccess,coins:t.reduce((n,s)=>n+s.coins,0),breaches:t.reduce((n,s)=>n+s.breaches,0),time:Math.round(this.totalTime),cards:this.cards.length};return{...e,score:Ph(e)}}cardLevelOf(t){return this.cards.includes(t)?Math.max(1,this.blessLv[t]??1):0}hasCard(t){return this.cards.includes(t)}canOfferCard(t){if(this.cards.includes(t.id)&&this.cardLevelOf(t.id)>=Ua(t))return!1;if(t.shop){const e=In.find(n=>n.id===t.shop);return t.shop==="grid"&&this.game.grid.w>=bi&&this.game.grid.h>=bi?!1:!!e&&this.itemLevel(e.id)<e.max+yd}return!0}get blessFull(){return this.cards.length>=Ji}pickCard(t,e){var s;if(!((s=this.cardOffer)!=null&&s.includes(t)))return!1;const n=Bn.get(t);if(!n)return!1;if(this.cards.includes(t))return this.cardLevelOf(t)>=Ua(n)?!1:(this.blessLv[t]=this.cardLevelOf(t)+1,this.cardOffer=null,this.applyBless(t),!0);if(this.blessFull){if(e==null||e<0||e>=this.cards.length)return!1;this.removeCardAt(e)}return this.cards.push(t),this.blessLv[t]=1,this.cardOffer=null,this.applyBless(t),!0}applyBless(t){const e=Bn.get(t);if(!e)return;const n=this.game,s=this.cardLevelOf(t);switch(e.shop&&this.applyItem(e.shop),t){case"twin":n.twinChance=.05+.1*s;break;case"carry":n.carry=!0;break;case"legion":n.burstMax=15+5*s,n.legion=!0;break;case"fusion":n.mergeExtra=1+s;break}}skipCard(){this.cardOffer=null}removeCardAt(t){const e=this.cards[t];if(!e)return null;const n=this.cardLevelOf(e);this.cards.splice(t,1),delete this.blessLv[e];const s=Bn.get(e),a=this.game;for(let r=0;r<n;r++)s!=null&&s.shop&&this.cardLevel(s.shop)>0&&(this.cardLv[s.shop]=this.cardLevel(s.shop)-1,this.revertEffect(s.shop));if(!this.cards.includes(e))switch(e){case"twin":a.twinChance=0;break;case"carry":a.carry=!1;break;case"legion":a.burstMax=Ah,a.legion=!1;break;case"combo":a.streakMax=a.streakMax+1;break;case"longfever":a.feverMs=xc;break;case"fusion":a.mergeExtra=0;break;case"twin":a.twinChance=0;break}return e}startDay(){this.stageSummons=0,this.stageSummonsBy={},this.battle=this.makeBattle(),this.time=0,this.phase="march",this.prep=!0,this.prepLeft=Ge(this.day)?Ch:Rh;const t=this.cardLevelOf("rain");this.game.addDice(this.startDice+(t?3+2*t:0)+this.bankedDice+this.itemLevel("prepdice")),this.lastBankUsed=this.bankedDice,this.bankedDice=0,this.bonusCoins=0,this.stageBonusDice=0}get waitingCount(){return this.prep?this.battle.units.filter(t=>t.side==="ally").length:0}prepClock(t){return this.phase!=="march"||!this.prep||(this.prepLeft=Math.max(0,this.prepLeft-t),this.prepLeft>0)?!1:(this.launch(),!0)}launch(){if(this.phase==="march"&&this.prep){this.prep=!1,this.game.feverLocked=!1;const t=this.battle.units.filter(e=>e.side==="ally");if(this.hasCard("march")&&t.length>=5&&(this.battle.rushT=Math.max(this.battle.rushT,1+2*this.cardLevelOf("march"))),this.hasCard("phalanx")){const e=1.2+.2*this.cardLevelOf("phalanx");for(const n of t)n.hp*=e,n.maxHp*=e}this.hasCard("warcry")&&(this.battle.rushT=Math.max(this.battle.rushT,5+3*this.cardLevelOf("warcry")))}}get goalReached(){return this.phase==="march"&&!Ge(this.day)&&this.battle.progress>=this.target}canSummon(t){const e=pe.find(n=>n.id===t);return this.phase==="march"&&!this.goalReached&&!!e&&this.deck.includes(t)&&this.game.canSummon(e)}summon(t){if(!this.canSummon(t))return null;const e=this.game.summon(t);return e&&(this.battle.spawnAlly(e.merc,e.golden,this.trainLv),this.summoned++),e}deckDefs(){return this.deck.map(t=>pe.find(e=>e.id===t)).filter(Boolean)}summonAll(t){if(this.summonMode==="single"){const r=this.summon(t);return r?[r]:[]}if(!this.canSummon(t))return[];if(this.summonMode==="one")return this.summonOneMerc(t);const e=this.prep?this.battle.units.filter(r=>r.side==="ally").length:0,n=this.game.grid.findSpot([[0,0]])===null,s=this.hasCard("festival")&&this.game.isFever(),a=this.game.summonBurst(t,this.deckDefs());return a.forEach((r,o)=>{s&&(r.golden=!0);const l=this.battle.spawnAlly(r.merc,r.golden,this.trainLv);if(this.prep){const c=e+o;l.x=this.battle.rear+1.2+c%12*.65+Math.floor(c/12)*.3}else l.x-=o*.9;if(o===0&&this.hasCard("vanguard")){const c=1.5+.5*this.cardLevelOf("vanguard");l.hp*=c,l.maxHp*=c}n&&this.hasCard("full")&&(l.atk*=1+.15+.15*this.cardLevelOf("full")),this.summoned++}),!this.prep&&a.length>=5&&this.hasCard("march")&&(this.battle.rushT=Math.max(this.battle.rushT,1+2*this.cardLevelOf("march"))),a}summonOneMerc(t){const e=this.prep?this.battle.units.filter(o=>o.side==="ally").length:0,n=this.game.grid.findSpot([[0,0]])===null,s=this.game.summonOne(t);if(!s)return[];const a=[s];this.stageSummonsBy[t]=(this.stageSummonsBy[t]??0)+1;const r=this.cardLevelOf("legion");if(r&&this.stageSummonsBy[t]%(5-r)===0){const o={merc:s.merc,golden:!1,spent:0,wasted:0};this.game.army.push(o),a.push(o)}return a.forEach((o,l)=>{const c=this.battle.spawnAlly(o.merc,o.golden,this.trainLv);if(this.prep){const d=e+l;c.x=this.battle.rear+1.2+d%12*.65+Math.floor(d/12)*.3}else c.x-=l*.9;if(this.stageSummons<3&&this.hasCard("vanguard")){const d=1.5+.5*this.cardLevelOf("vanguard");c.hp*=d,c.maxHp*=d}n&&this.hasCard("full")&&(c.atk*=1+.15+.15*this.cardLevelOf("full")),this.stageSummons++,this.summoned++,!this.prep&&this.stageSummons%5===0&&this.hasCard("march")&&(this.battle.rushT=Math.max(this.battle.rushT,1+2*this.cardLevelOf("march")))}),a}previewSummon(t){if(this.summonMode==="one"){const e=pe.find(s=>s.id===t),n=this.game.sum();return e&&n>=e.cost?{list:[e],wasted:this.game.carry?0:n-e.cost}:{list:[],wasted:0}}if(this.summonMode==="single"){const e=pe.find(s=>s.id===t),n=this.game.sum();return e&&n>=e.cost?{list:[e],wasted:n-e.cost}:{list:[],wasted:n}}return this.game.planBurst(t,this.deckDefs())}pickFeverEffect(){const t=Object.keys($n);return t[Math.floor(this.rng()*t.length)]}applyFeverEffect(t){return this.game.feverGain=0,t==="sure"||t==="maxroll"||t==="rush"?(this.feverEffect=t,this.game.startFever(t),[]):(this.feverEffect=null,t==="rain"&&(this.game.unconfirmed+=i0),t==="strike"&&this.phase==="march"&&this.battle.strike(this.strikeDamage()),t==="chain"?this.game.chainMerge():[])}get overshootBonus(){return Ge(this.day)?0:Math.max(0,Math.floor((this.battle.progress-this.target)/5))}strikeDamage(){return(60+this.game.sum()*3)*Math.pow(yc,this.day-1)}tick(t){if(this.clockMs+=t*1e3,this.game.finishRoll(),this.feverEffect&&!this.game.isFever()&&(this.feverEffect=null,this.game.feverKind=null,this.feverEnded=!0),this.phase!=="march")return[];if(this.prep)return this.game.feverLocked=!0,[];this.battle.rush=this.feverEffect==="rush",this.game.feverLocked=this.goalReached,this.battle.invincible=this.goalReached,this.time+=t,this.battle.tick(t);const e=this.battle.drainEvents(),n=this.goalReached;for(const s of e){if(s.type==="kill"&&n){const a=this.cardLevelOf("hunter"),r=Lh+.1*this.itemLevel("bounty")+(a?.1+.1*a:0);this.stageBonusDice<f0+(a?1+a:0)&&this.rng()<r?(this.bankedDice++,this.stageBonusDice++,s.reward="dice"):(this.bonusCoins+=h0,s.reward="coin")}s.type==="loot"&&s.kind==="dice"&&this.game.addDice(u0),s.type==="loot"&&s.kind==="coin"&&(this.coins+=Nm)}return(this.battle.bossDead||this.time>=$s)&&this.endDay(),e}collectExp(t){const e=Math.min(t,this.pendingExp);e<=0||(this.pendingExp-=e,this.game.addExp(e))}endDay(){this.game.feverLocked=!1,this.totalTime+=this.time,this.collectExp(this.pendingExp);const t=this.battle,e=Ge(this.day),n=e?t.bossDead:t.progress>=this.target,s=e&&n?Math.max(0,Math.floor($s-this.time)):0,a={base:r0,boss:e&&n?a0:0,overshoot:n&&!e?this.overshootBonus:0,time:Math.ceil(s/s0),bonus:this.bonusCoins};this.bonusCoins=0;const r=a.base+a.boss+a.overshoot+a.time+a.bonus;this.coins+=r,n||this.flags--,e&&(this.bossHp=null);const o={day:this.day,boss:e,success:n,progress:t.progress,target:this.target,kills:t.kills,breaches:t.breaches,coins:r,flagLost:!n,retry:!n,coinParts:a,timeLeft:s,bankedDice:this.bankedDice,time:Math.round(this.time)};this.lastResult=o,this.history.push(o),this.cardOffer=Zm(this.rng,l=>this.canOfferCard(l),3,e&&n),this.cardOffer.length||(this.cardOffer=null),this.flags<=0?this.phase="over":n&&this.day>=Ps?this.phase="victory":this.phase="dusk"}toCamp(){this.phase==="dusk"&&(this.phase="camp")}nextDay(){if(!(this.phase!=="camp"&&this.phase!=="dusk")){if(this.opening)return this.openStartDeck();this.advanceDay()}}advanceDay(){const t=this.lastResult;if(this.partRetry=!!(t!=null&&t.retry),this.day=t!=null&&t.retry?this.partStart(this.day):this.day+1,this.zoneReset=!!t&&(t.boss&&t.success||this.partRetry),this.zoneReset){this.partHistoryFrom=this.history.length;const e=this.game;e.grid.clear(),e.unconfirmed=0,e.pending=null,e.rolling=null,e.held=[],e.bonusPips=0,e.streak=0,this.bankedDice=0}this.startDay()}zoneRecord(t=this.day){const e=t-(t-1)%Os,n=this.history.slice(this.partHistoryFrom).filter(s=>s.day>=e&&s.day<=t);return{from:e,to:t,stages:new Set(n.filter(s=>s.success).map(s=>s.day)).size,kills:n.reduce((s,a)=>s+a.kills,0),coins:n.reduce((s,a)=>s+a.coins,0),breaches:n.reduce((s,a)=>s+a.breaches,0),time:n.reduce((s,a)=>s+(a.time??0),0),bonusDice:n.reduce((s,a)=>s+(a.bankedDice??0),0)}}itemLevel(t){return this.permLevel(t)+this.cardLevel(t)}permLevel(t){return this.bought[t]??0}cardLevel(t){return this.cardLv[t]??0}meta(){return{coins:this.coins,levels:{...this.bought}}}itemCost(t){return t.baseCost+t.step*this.permLevel(t.id)}canBuy(t){return xd.has(t.id)||this.permLevel(t.id)>=t.max||this.coins<this.itemCost(t)?!1:t.id==="grid"?this.game.grid.w<bi||this.game.grid.h<bi:!0}buy(t){const e=In.find(n=>n.id===t);return!e||!this.canBuy(e)?!1:(this.coins-=this.itemCost(e),this.bought[t]=this.permLevel(t)+1,this.applyEffect(t),!0)}applyItem(t){const e=In.find(n=>n.id===t);!e||this.itemLevel(t)>=e.max+yd||(this.cardLv[t]=this.cardLevel(t)+1,this.applyEffect(t))}revertEffect(t){const e=this.game;switch(t){case"grid":e.shrinkGrid();break;case"train":this.trainLv=Math.max(0,this.trainLv-1);break;case"floor":e.minPips=Math.max(1,e.minPips-1);break;case"face":e.faceLv=Math.max(0,e.faceLv-1);break;case"compress":e.compressLv=Math.max(0,e.compressLv-1);break;case"forge":e.mergeBonus-=5;break;case"quick":e.quickLv=Math.max(0,e.quickLv-1);break;case"hold":e.holdSlots=Math.max(0,e.holdSlots-1);break;case"lives":this.flags=Math.max(1,this.flags-1);break}}applyEffect(t){const e=this.game;switch(t){case"grid":e.expandGrid();break;case"train":this.trainLv++;break;case"floor":e.minPips++;break;case"face":e.faceLv++;break;case"compress":e.compressLv++;break;case"forge":e.mergeBonus+=5;break;case"quick":e.quickLv++;break;case"hold":e.holdSlots++;break;case"lives":this.flags++;break}}}function Cc(i){const t=i.game;if(!t.pending)return!0;let e=t.pending.cells;for(let n=0;n<4;n++){if(t.grid.findSpot(e))return!0;e=Rc(e)}return!1}function Dh(i){const t=i.game;for(let e=0;e<4;e++){const n=t.grid.findSpot(t.pending.cells);if(n)return t.placePending(n.x,n.y);t.rotatePending()}return!1}function bd(i){const t=i.game;let e=null,n=-1/0;for(const s of t.grid.items)for(const a of t.grid.items){if(s===a||t.canMerge(s.die.id,a.die.id)!==null||s.die.pips>a.die.pips)continue;const r=t.mergeChance(a.die.cells.length)*10+s.die.cells.length*5-s.die.pips;r>n&&(n=r,e=[s.die.id,a.die.id])}return e}function eo(i,t){const e=pe.find(c=>c.id===t),n=Pa[t].traits??{},s=i.battle,a=s.units.filter(c=>c.side==="enemy"),r=s.units.filter(c=>c.side==="ally").length;let o=Math.pow(e.cost,1.3);const l=s.boss&&s.boss.hp>0?s.boss:null;return l&&(l.traits.flying&&!n.air?o*=.35:e.kind==="melee"&&!n.block&&(o*=.6),l.traits.armor&&n.dmg==="magic"&&(o*=1.4)),a.some(c=>c.traits.flying)&&n.air&&(o*=1.2),a.some(c=>c.traits.armor)&&n.dmg==="magic"&&(o*=1.3),e.kind==="support"&&r<2&&(o*=.4),n.bomb&&a.length<3&&(o*=.5),o}function Md(i){var S,x;const t=i.game,e=t.sum(),n=i.deck.map(_=>pe.find(T=>T.id===_)).sort((_,T)=>_.cost-T.cost),s=n.filter(_=>e>=_.cost&&i.canSummon(_.id));if(s.length===0)return null;const a=[...s].sort((_,T)=>eo(i,T.id)-eo(i,_.id))[0],r=i.battle,o=r.units.filter(_=>_.side==="ally").length,l=r.units.filter(_=>_.side==="enemy"&&_.x-r.rear<7).length,c=t.grid.findSpot([[0,0]])===null,d=$s-i.time,f=n[n.length-1],u=n[Math.min(1,n.length-1)].cost;if(l>=2&&o===0||c||d<12||e>=f.cost)return a.id;if(e<u)return null;const h=r.units.filter(_=>_.side==="enemy"),g=_=>n.find(T=>_(T.id)),v=[[h.some(_=>_.traits.armor)||!!((S=r.boss)!=null&&S.traits.armor),g(_=>{var T;return((T=Pa[_].traits)==null?void 0:T.dmg)==="magic"})],[h.some(_=>_.traits.flying)||!!((x=r.boss)!=null&&x.traits.flying),g(_=>{var T;return!!((T=Pa[_].traits)!=null&&T.air)})]],m=o>=2&&l<2;for(const[_,T]of v)if(!(!_||!T)){if(e>=T.cost&&i.canSummon(T.id))return T.id;if(m)return null}if(o<4||l>=2)return a.id;const p=n[Math.min(2,n.length-1)].cost;return e>=p?a.id:null}function g0(i,t={}){var s;if(i.phase!=="march")return{type:"idle"};const e=i.game;if(e.pending){if(Dh(i))return{type:"place"};const a=bd(i);if(a){if(t.merge)return t.merge(a[0],a[1]),{type:"merge-ui",materialId:a[0],targetId:a[1]};const r=e.merge(a[0],a[1]);if(r.ok)return r.feverTriggered&&i.applyFeverEffect("chain"),{type:"merge",result:r}}return e.discardPending(),{type:"discard"}}if(i.prep){if(e.held.length&&e.takeHeld(0))return{type:"take"};if(e.unconfirmed>0&&e.roll())return{type:"roll"};if(e.rolling)return{type:"idle"};const a=i.deck.map(o=>pe.find(l=>l.id===o)).filter(o=>i.canSummon(o.id)),r=Md(i)??((s=[...a].sort((o,l)=>eo(i,l.id)-eo(i,o.id))[0])==null?void 0:s.id);if(r){const o=i.summonAll(r);if(o.length)return{type:"summon",summoned:o[0],all:o}}return i.launch(),{type:"launch"}}const n=Md(i);if(n){const a=i.summonAll(n);if(a.length)return{type:"summon",summoned:a[0],all:a}}if(i.goalReached){const a=bd(i);if(a){if(t.merge)return t.merge(a[0],a[1]),{type:"merge-ui",materialId:a[0],targetId:a[1]};const r=e.merge(a[0],a[1]);if(r.ok)return r.feverTriggered&&i.applyFeverEffect("chain"),{type:"merge",result:r}}}return e.held.length&&e.takeHeld(0)?{type:"take"}:e.unconfirmed>0&&e.roll()?{type:"roll"}:{type:"idle"}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lc="170",v0=0,Sd=1,_0=2,kh=1,x0=2,Jn=3,Li=0,Ke=1,ei=2,wi=0,Ds=1,Ed=2,Td=3,wd=4,y0=5,qi=100,b0=101,M0=102,S0=103,E0=104,T0=200,w0=201,A0=202,R0=203,bl=204,Ml=205,C0=206,L0=207,P0=208,D0=209,k0=210,I0=211,U0=212,N0=213,F0=214,Sl=0,El=1,Tl=2,zs=3,wl=4,Al=5,Rl=6,Cl=7,Ih=0,O0=1,B0=2,Ai=0,$0=1,z0=2,H0=3,G0=4,V0=5,W0=6,X0=7,Uh=300,Hs=301,Gs=302,Ll=303,Pl=304,yo=306,Dl=1e3,ji=1001,kl=1002,Tn=1003,q0=1004,ir=1005,Un=1006,ko=1007,Ki=1008,di=1009,Nh=1010,Fh=1011,Na=1012,Pc=1013,ns=1014,ni=1015,za=1016,Dc=1017,kc=1018,Vs=1020,Oh=35902,Bh=1021,$h=1022,Sn=1023,zh=1024,Hh=1025,ks=1026,Ws=1027,Gh=1028,Ic=1029,Vh=1030,Uc=1031,Nc=1033,Fr=33776,Or=33777,Br=33778,$r=33779,Il=35840,Ul=35841,Nl=35842,Fl=35843,Ol=36196,Bl=37492,$l=37496,zl=37808,Hl=37809,Gl=37810,Vl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,jl=37816,Kl=37817,Zl=37818,Jl=37819,Ql=37820,tc=37821,zr=36492,ec=36494,nc=36495,Wh=36283,ic=36284,sc=36285,ac=36286,Y0=3200,j0=3201,Xh=0,K0=1,yi="",fn="srgb",Js="srgb-linear",bo="linear",re="srgb",ls=7680,Ad=519,Z0=512,J0=513,Q0=514,qh=515,tg=516,eg=517,ng=518,ig=519,Rd=35044,Cd="300 es",ii=2e3,no=2001;class Qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hr=Math.PI/180,rc=180/Math.PI;function Ha(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function sg(i,t){return(i%t+t)%t}function Io(i,t,e){return(1-e)*i+e*t}function da(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Jt{constructor(t=0,e=0){Jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,s,a,r,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],f=n[7],u=n[2],h=n[5],g=n[8],v=s[0],m=s[3],p=s[6],S=s[1],x=s[4],_=s[7],T=s[2],A=s[5],C=s[8];return a[0]=r*v+o*S+l*T,a[3]=r*m+o*x+l*A,a[6]=r*p+o*_+l*C,a[1]=c*v+d*S+f*T,a[4]=c*m+d*x+f*A,a[7]=c*p+d*_+f*C,a[2]=u*v+h*S+g*T,a[5]=u*m+h*x+g*A,a[8]=u*p+h*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-n*a*d+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=d*r-o*c,u=o*l-d*a,h=c*a-r*l,g=e*f+n*u+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(s*c-d*n)*v,t[2]=(o*n-s*r)*v,t[3]=u*v,t[4]=(d*e-s*l)*v,t[5]=(s*a-o*e)*v,t[6]=h*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Uo.makeScale(t,e)),this}rotate(t){return this.premultiply(Uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Uo=new Ft;function Yh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ag(){const i=io("canvas");return i.style.display="block",i}const Ld={};function _a(i){i in Ld||(Ld[i]=!0,console.warn(i))}function rg(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function og(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lg(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kt={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?bo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Pd=[.64,.33,.3,.6,.15,.06],Dd=[.2126,.7152,.0722],kd=[.3127,.329],Id=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Js]:{primaries:Pd,whitePoint:kd,transfer:bo,toXYZ:Id,fromXYZ:Ud,luminanceCoefficients:Dd,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:Pd,whitePoint:kd,transfer:re,toXYZ:Id,fromXYZ:Ud,luminanceCoefficients:Dd,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});let cs;class cg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cs===void 0&&(cs=io("canvas")),cs.width=t.width,cs.height=t.height;const n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=io("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ai(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dg=0;class jh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Ha(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(No(s[r].image)):a.push(No(s[r]))}else a=No(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function No(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fg=0;class Ve extends Qs{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=ji,s=ji,a=Un,r=Ki,o=Sn,l=di,c=Ve.DEFAULT_ANISOTROPY,d=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Ha(),this.name="",this.source=new jh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dl:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dl:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Uh;Ve.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],d=l[4],f=l[8],u=l[1],h=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,_=(h+1)/2,T=(p+1)/2,A=(d+u)/4,C=(f+v)/4,L=(g+m)/4;return x>_&&x>T?x<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(x),s=A/n,a=C/n):_>T?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=A/s,a=L/s):T<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),n=C/a,s=L/a),this.set(n,s,a,e),this}let S=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(f-v)/S,this.z=(u-d)/S,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hg extends Qs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Ve(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new jh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class is extends hg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Kh extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ug extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3];const u=a[r+0],h=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(f!==v||l!==u||c!==h||d!==g){let m=1-o;const p=l*u+c*h+d*g+f*v,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),A=Math.atan2(T,p*S);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const _=o*S;if(l=l*m+u*_,c=c*m+h*_,d=d*m+g*_,f=f*m+v*_,m===1-o){const T=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=T,c*=T,d*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=a[r],u=a[r+1],h=a[r+2],g=a[r+3];return t[e]=o*g+d*f+l*h-c*u,t[e+1]=l*g+d*u+c*f-o*h,t[e+2]=c*g+d*h+o*u-l*f,t[e+3]=d*g-o*f-l*u-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),f=o(a/2),u=l(n/2),h=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=u*d*f+c*h*g,this._y=c*h*f-u*d*g,this._z=c*d*g+u*h*f,this._w=c*d*f-u*h*g;break;case"YXZ":this._x=u*d*f+c*h*g,this._y=c*h*f-u*d*g,this._z=c*d*g-u*h*f,this._w=c*d*f+u*h*g;break;case"ZXY":this._x=u*d*f-c*h*g,this._y=c*h*f+u*d*g,this._z=c*d*g+u*h*f,this._w=c*d*f-u*h*g;break;case"ZYX":this._x=u*d*f-c*h*g,this._y=c*h*f+u*d*g,this._z=c*d*g-u*h*f,this._w=c*d*f+u*h*g;break;case"YZX":this._x=u*d*f+c*h*g,this._y=c*h*f+u*d*g,this._z=c*d*g-u*h*f,this._w=c*d*f-u*h*g;break;case"XZY":this._x=u*d*f-c*h*g,this._y=c*h*f-u*d*g,this._z=c*d*g+u*h*f,this._w=c*d*f+u*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],f=e[10],u=n+o+f;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-l)*h,this._y=(a-c)*h,this._z=(r-s)*h}else if(n>o&&n>f){const h=2*Math.sqrt(1+n-o-f);this._w=(d-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(a+c)/h}else if(o>f){const h=2*Math.sqrt(1+o-n-f);this._w=(a-c)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+f-n-o);this._w=(r-s)/h,this._x=(a+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-s*o,this._w=r*d-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const h=1-e;return this._w=h*r+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),f=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=a*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),d=2*(o*e-a*s),f=2*(a*n-r*e);return this.x=e+l*c+r*f-o*d,this.y=n+l*d+o*c-a*f,this.z=s+l*f+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fo=new F,Nd=new zn;class Ga{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,vn):vn.fromBufferAttribute(a,r),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),ar.subVectors(this.max,fa),ds.subVectors(t.a,fa),fs.subVectors(t.b,fa),hs.subVectors(t.c,fa),ui.subVectors(fs,ds),pi.subVectors(hs,fs),Fi.subVectors(ds,hs);let e=[0,-ui.z,ui.y,0,-pi.z,pi.y,0,-Fi.z,Fi.y,ui.z,0,-ui.x,pi.z,0,-pi.x,Fi.z,0,-Fi.x,-ui.y,ui.x,0,-pi.y,pi.x,0,-Fi.y,Fi.x,0];return!Oo(e,ds,fs,hs,ar)||(e=[1,0,0,0,1,0,0,0,1],!Oo(e,ds,fs,hs,ar))?!1:(rr.crossVectors(ui,pi),e=[rr.x,rr.y,rr.z],Oo(e,ds,fs,hs,ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const qn=[new F,new F,new F,new F,new F,new F,new F,new F],vn=new F,sr=new Ga,ds=new F,fs=new F,hs=new F,ui=new F,pi=new F,Fi=new F,fa=new F,ar=new F,rr=new F,Oi=new F;function Oo(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Oi.fromArray(i,a);const o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),d=n.dot(Oi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const pg=new Ga,ha=new F,Bo=new F;class Mo{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):pg.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ha.subVectors(t,this.center);const e=ha.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ha,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ha.copy(t.center).add(Bo)),this.expandByPoint(ha.copy(t.center).sub(Bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new F,$o=new F,or=new F,mi=new F,zo=new F,lr=new F,Ho=new F;class Zh{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$o.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),mi.copy(this.origin).sub($o);const a=t.distanceTo(e)*.5,r=-this.direction.dot(or),o=mi.dot(this.direction),l=-mi.dot(or),c=mi.lengthSq(),d=Math.abs(1-r*r);let f,u,h,g;if(d>0)if(f=r*l-o,u=r*o-l,g=a*d,f>=0)if(u>=-g)if(u<=g){const v=1/d;f*=v,u*=v,h=f*(f+r*u+2*o)+u*(r*f+u+2*l)+c}else u=a,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-r*a+o)),u=f>0?-a:Math.min(Math.max(-a,-l),a),h=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-a,-l),a),h=u*(u+2*l)+c):(f=Math.max(0,-(r*a+o)),u=f>0?a:Math.min(Math.max(-a,-l),a),h=-f*f+u*(u+2*l)+c);else u=r>0?-a:a,f=Math.max(0,-(r*u+o)),h=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($o).addScaledVector(or,u),h}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(a=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,a){zo.subVectors(e,t),lr.subVectors(n,t),Ho.crossVectors(zo,lr);let r=this.direction.dot(Ho),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;mi.subVectors(this.origin,t);const l=o*this.direction.dot(lr.crossVectors(mi,lr));if(l<0)return null;const c=o*this.direction.dot(zo.cross(mi));if(c<0||l+c>r)return null;const d=-o*mi.dot(Ho);return d<0?null:this.at(d/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,n,s,a,r,o,l,c,d,f,u,h,g,v,m){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,d,f,u,h,g,v,m)}set(t,e,n,s,a,r,o,l,c,d,f,u,h,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=f,p[14]=u,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),a=1/us.setFromMatrixColumn(t,1).length(),r=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const u=r*d,h=r*f,g=o*d,v=o*f;e[0]=l*d,e[4]=-l*f,e[8]=c,e[1]=h+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+h*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,h=l*f,g=c*d,v=c*f;e[0]=u+v*o,e[4]=g*o-h,e[8]=r*c,e[1]=r*f,e[5]=r*d,e[9]=-o,e[2]=h*o-g,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,h=l*f,g=c*d,v=c*f;e[0]=u-v*o,e[4]=-r*f,e[8]=g+h*o,e[1]=h+g*o,e[5]=r*d,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,h=r*f,g=o*d,v=o*f;e[0]=l*d,e[4]=g*c-h,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=h*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,h=r*c,g=o*l,v=o*c;e[0]=l*d,e[4]=v-u*f,e[8]=g*f+h,e[1]=f,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=h*f+g,e[10]=u-v*f}else if(t.order==="XZY"){const u=r*l,h=r*c,g=o*l,v=o*c;e[0]=l*d,e[4]=-f,e[8]=c*d,e[1]=u*f+v,e[5]=r*d,e[9]=h*f-g,e[2]=g*f-h,e[6]=o*d,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mg,t,gg)}lookAt(t,e,n){const s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),gi.crossVectors(n,Qe),gi.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),gi.crossVectors(n,Qe)),gi.normalize(),cr.crossVectors(Qe,gi),s[0]=gi.x,s[4]=cr.x,s[8]=Qe.x,s[1]=gi.y,s[5]=cr.y,s[9]=Qe.y,s[2]=gi.z,s[6]=cr.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],f=n[5],u=n[9],h=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],x=n[7],_=n[11],T=n[15],A=s[0],C=s[4],L=s[8],M=s[12],y=s[1],P=s[5],H=s[9],D=s[13],z=s[2],K=s[6],W=s[10],et=s[14],G=s[3],rt=s[7],ut=s[11],St=s[15];return a[0]=r*A+o*y+l*z+c*G,a[4]=r*C+o*P+l*K+c*rt,a[8]=r*L+o*H+l*W+c*ut,a[12]=r*M+o*D+l*et+c*St,a[1]=d*A+f*y+u*z+h*G,a[5]=d*C+f*P+u*K+h*rt,a[9]=d*L+f*H+u*W+h*ut,a[13]=d*M+f*D+u*et+h*St,a[2]=g*A+v*y+m*z+p*G,a[6]=g*C+v*P+m*K+p*rt,a[10]=g*L+v*H+m*W+p*ut,a[14]=g*M+v*D+m*et+p*St,a[3]=S*A+x*y+_*z+T*G,a[7]=S*C+x*P+_*K+T*rt,a[11]=S*L+x*H+_*W+T*ut,a[15]=S*M+x*D+_*et+T*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],f=t[6],u=t[10],h=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+a*l*f-s*c*f-a*o*u+n*c*u+s*o*h-n*l*h)+v*(+e*l*h-e*c*u+a*r*u-s*r*h+s*c*d-a*l*d)+m*(+e*c*f-e*o*h-a*r*f+n*r*h+a*o*d-n*c*d)+p*(-s*o*d-e*l*f+e*o*u+s*r*f-n*r*u+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=t[9],u=t[10],h=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=f*m*c-v*u*c+v*l*h-o*m*h-f*l*p+o*u*p,x=g*u*c-d*m*c-g*l*h+r*m*h+d*l*p-r*u*p,_=d*v*c-g*f*c+g*o*h-r*v*h-d*o*p+r*f*p,T=g*f*l-d*v*l-g*o*u+r*v*u+d*o*m-r*f*m,A=e*S+n*x+s*_+a*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=S*C,t[1]=(v*u*a-f*m*a-v*s*h+n*m*h+f*s*p-n*u*p)*C,t[2]=(o*m*a-v*l*a+v*s*c-n*m*c-o*s*p+n*l*p)*C,t[3]=(f*l*a-o*u*a-f*s*c+n*u*c+o*s*h-n*l*h)*C,t[4]=x*C,t[5]=(d*m*a-g*u*a+g*s*h-e*m*h-d*s*p+e*u*p)*C,t[6]=(g*l*a-r*m*a-g*s*c+e*m*c+r*s*p-e*l*p)*C,t[7]=(r*u*a-d*l*a+d*s*c-e*u*c-r*s*h+e*l*h)*C,t[8]=_*C,t[9]=(g*f*a-d*v*a-g*n*h+e*v*h+d*n*p-e*f*p)*C,t[10]=(r*v*a-g*o*a+g*n*c-e*v*c-r*n*p+e*o*p)*C,t[11]=(d*o*a-r*f*a-d*n*c+e*f*c+r*n*h-e*o*h)*C,t[12]=T*C,t[13]=(d*v*s-g*f*s+g*n*u-e*v*u-d*n*m+e*f*m)*C,t[14]=(g*o*s-r*v*s-g*n*l+e*v*l+r*n*m-e*o*m)*C,t[15]=(r*f*s-d*o*s+d*n*l-e*f*l-r*n*u+e*o*u)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,f=o+o,u=a*c,h=a*d,g=a*f,v=r*d,m=r*f,p=o*f,S=l*c,x=l*d,_=l*f,T=n.x,A=n.y,C=n.z;return s[0]=(1-(v+p))*T,s[1]=(h+_)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(h-_)*A,s[5]=(1-(u+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+x)*C,s[9]=(m-S)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=us.set(s[0],s[1],s[2]).length();const r=us.set(s[4],s[5],s[6]).length(),o=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const c=1/a,d=1/r,f=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=d,_n.elements[5]*=d,_n.elements[6]*=d,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,e.setFromRotationMatrix(_n),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=ii){const l=this.elements,c=2*a/(e-t),d=2*a/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let h,g;if(o===ii)h=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===no)h=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=ii){const l=this.elements,c=1/(e-t),d=1/(n-s),f=1/(r-a),u=(e+t)*c,h=(n+s)*d;let g,v;if(o===ii)g=(r+a)*f,v=-2*f;else if(o===no)g=a*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const us=new F,_n=new Me,mg=new F(0,0,0),gg=new F(1,1,1),gi=new F,cr=new F,Qe=new F,Fd=new Me,Od=new zn;class An{constructor(t=0,e=0,n=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Od.setFromEuler(this),this.setFromQuaternion(Od,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Jh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vg=0;const Bd=new F,ps=new zn,jn=new Me,dr=new F,ua=new F,_g=new F,xg=new zn,$d=new F(1,0,0),zd=new F(0,1,0),Hd=new F(0,0,1),Gd={type:"added"},yg={type:"removed"},ms={type:"childadded",child:null},Go={type:"childremoved",child:null};class Ie extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new F,e=new An,n=new zn,s=new F(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ft}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis($d,t)}rotateY(t){return this.rotateOnAxis(zd,t)}rotateZ(t){return this.rotateOnAxis(Hd,t)}translateOnAxis(t,e){return Bd.copy(t).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($d,t)}translateY(t){return this.translateOnAxis(zd,t)}translateZ(t){return this.translateOnAxis(Hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(ua,dr,this.up):jn.lookAt(dr,ua,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(jn),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gd),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yg),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gd),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),f=r(t.shapes),u=r(t.skeletons),h=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ie.DEFAULT_UP=new F(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new F,Kn=new F,Vo=new F,Zn=new F,gs=new F,vs=new F,Vd=new F,Wo=new F,Xo=new F,qo=new F,Yo=new Ee,jo=new Ee,Ko=new Ee;class un{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){xn.subVectors(s,e),Kn.subVectors(n,e),Vo.subVectors(t,e);const r=xn.dot(xn),o=xn.dot(Kn),l=xn.dot(Vo),c=Kn.dot(Kn),d=Kn.dot(Vo),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const u=1/f,h=(c*l-o*d)*u,g=(r*d-o*l)*u;return a.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Zn.x),l.addScaledVector(r,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return Yo.setScalar(0),jo.setScalar(0),Ko.setScalar(0),Yo.fromBufferAttribute(t,e),jo.fromBufferAttribute(t,n),Ko.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Yo,a.x),r.addScaledVector(jo,a.y),r.addScaledVector(Ko,a.z),r}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Kn.subVectors(t,e),xn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),xn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;gs.subVectors(s,n),vs.subVectors(a,n),Wo.subVectors(t,n);const l=gs.dot(Wo),c=vs.dot(Wo);if(l<=0&&c<=0)return e.copy(n);Xo.subVectors(t,s);const d=gs.dot(Xo),f=vs.dot(Xo);if(d>=0&&f<=d)return e.copy(s);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(gs,r);qo.subVectors(t,a);const h=gs.dot(qo),g=vs.dot(qo);if(g>=0&&h<=g)return e.copy(a);const v=h*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(vs,o);const m=d*g-h*f;if(m<=0&&f-d>=0&&h-g>=0)return Vd.subVectors(a,s),o=(f-d)/(f-d+(h-g)),e.copy(s).addScaledVector(Vd,o);const p=1/(m+v+u);return r=v*p,o=u*p,e.copy(n).addScaledVector(gs,r).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=sg(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Zo(r,a,t+1/3),this.g=Zo(r,a,t),this.b=Zo(r,a,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=fn){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){const n=Qh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Kt.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Ye(Fe.r*255,0,255))*65536+Math.round(Ye(Fe.g*255,0,255))*256+Math.round(Ye(Fe.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,a=Fe.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=d<=.5?f/(r+o):f/(2-r-o),r){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=fn){Kt.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(fr);const n=Io(vi.h,fr.h,e),s=Io(vi.s,fr.s,e),a=Io(vi.l,fr.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new ne;ne.NAMES=Qh;let bg=0;class ta extends Qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Ha(),this.name="",this.blending=Ds,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Ml,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ml&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ad&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fc extends ta{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new F,hr=new Jt;class Hn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rd,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hr.fromBufferAttribute(this,e),hr.applyMatrix3(t),this.setXY(e,hr.x,hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=da(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=da(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=da(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=da(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=da(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array),a=Xe(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rd&&(t.usage=this.usage),t}}class tu extends Hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class eu extends Hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class rn extends Hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Mg=0;const cn=new Me,Jo=new Ie,_s=new F,tn=new Ga,pa=new Ga,Pe=new F;class Vn extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?eu:tu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ft().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return Jo.lookAt(t),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new rn(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ga);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(tn.min,pa.min),tn.expandByPoint(Pe),Pe.addVectors(tn.max,pa.max),tn.expandByPoint(Pe)):(tn.expandByPoint(pa.min),tn.expandByPoint(pa.max))}tn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Pe.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Pe.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(t,c),Pe.add(_s)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new F,l[L]=new F;const c=new F,d=new F,f=new F,u=new Jt,h=new Jt,g=new Jt,v=new F,m=new F;function p(L,M,y){c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,M),f.fromBufferAttribute(n,y),u.fromBufferAttribute(a,L),h.fromBufferAttribute(a,M),g.fromBufferAttribute(a,y),d.sub(c),f.sub(c),h.sub(u),g.sub(u);const P=1/(h.x*g.y-g.x*h.y);isFinite(P)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(P),m.copy(f).multiplyScalar(h.x).addScaledVector(d,-g.x).multiplyScalar(P),o[L].add(v),o[M].add(v),o[y].add(v),l[L].add(m),l[M].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,M=S.length;L<M;++L){const y=S[L],P=y.start,H=y.count;for(let D=P,z=P+H;D<z;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const x=new F,_=new F,T=new F,A=new F;function C(L){T.fromBufferAttribute(s,L),A.copy(T);const M=o[L];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(A,M);const P=_.dot(l[L])<0?-1:1;r.setXYZW(L,x.x,x.y,x.z,P)}for(let L=0,M=S.length;L<M;++L){const y=S[L],P=y.start,H=y.count;for(let D=P,z=P+H;D<z;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);const s=new F,a=new F,r=new F,o=new F,l=new F,c=new F,d=new F,f=new F;if(t)for(let u=0,h=t.count;u<h;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),d.subVectors(r,a),f.subVectors(s,a),d.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,h=e.count;u<h;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,a),f.subVectors(s,a),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,f=o.normalized,u=new c.constructor(l.length*d);let h=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*d;for(let p=0;p<d;p++)u[g++]=c[h++]}return new Hn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Vn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,f=c.length;d<f;d++){const u=c[d],h=t(u,n);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const h=c[f];d.push(h.toJSON(t.data))}d.length>0&&(s[l]=d,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],f=a[c];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wd=new Me,Bi=new Zh,ur=new Mo,Xd=new F,pr=new F,mr=new F,gr=new F,Qo=new F,vr=new F,qd=new F,_r=new F;class En extends Ie{constructor(t=new Vn,e=new Fc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){vr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],f=a[l];d!==0&&(Qo.fromBufferAttribute(f,t),r?vr.addScaledVector(Qo,d):vr.addScaledVector(Qo.sub(e),d))}e.add(vr)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(a),Bi.copy(t.ray).recast(t.near),!(ur.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(ur,Xd)===null||Bi.origin.distanceToSquared(Xd)>(t.far-t.near)**2))&&(Wd.copy(a).invert(),Bi.copy(t.ray).applyMatrix4(Wd),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,u=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],S=Math.max(m.start,h.start),x=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let _=S,T=x;_<T;_+=3){const A=o.getX(_),C=o.getX(_+1),L=o.getX(_+2);s=xr(this,p,t,n,c,d,f,A,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const S=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);s=xr(this,r,t,n,c,d,f,S,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],S=Math.max(m.start,h.start),x=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let _=S,T=x;_<T;_+=3){const A=_,C=_+1,L=_+2;s=xr(this,p,t,n,c,d,f,A,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const S=m,x=m+1,_=m+2;s=xr(this,r,t,n,c,d,f,S,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Sg(i,t,e,n,s,a,r,o){let l;if(t.side===Ke?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Li,o),l===null)return null;_r.copy(o),_r.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:i}}function xr(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,pr),i.getVertexPosition(l,mr),i.getVertexPosition(c,gr);const d=Sg(i,t,e,n,pr,mr,gr,qd);if(d){const f=new F;un.getBarycoord(qd,pr,mr,gr,f),s&&(d.uv=un.getInterpolatedAttribute(s,o,l,c,f,new Jt)),a&&(d.uv1=un.getInterpolatedAttribute(a,o,l,c,f,new Jt)),r&&(d.normal=un.getInterpolatedAttribute(r,o,l,c,f,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new F,materialIndex:0};un.getNormal(pr,mr,gr,u.normal),d.face=u,d.barycoord=f}return d}class ea extends Vn{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],f=[];let u=0,h=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,a,4),g("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new rn(c,3)),this.setAttribute("normal",new rn(d,3)),this.setAttribute("uv",new rn(f,2));function g(v,m,p,S,x,_,T,A,C,L,M){const y=_/C,P=T/L,H=_/2,D=T/2,z=A/2,K=C+1,W=L+1;let et=0,G=0;const rt=new F;for(let ut=0;ut<W;ut++){const St=ut*P-D;for(let zt=0;zt<K;zt++){const oe=zt*y-H;rt[v]=oe*S,rt[m]=St*x,rt[p]=z,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[m]=0,rt[p]=A>0?1:-1,d.push(rt.x,rt.y,rt.z),f.push(zt/C),f.push(1-ut/L),et+=1}}for(let ut=0;ut<L;ut++)for(let St=0;St<C;St++){const zt=u+St+K*ut,oe=u+St+K*(ut+1),j=u+(St+1)+K*(ut+1),st=u+(St+1)+K*ut;l.push(zt,oe,st),l.push(oe,j,st),G+=6}o.addGroup(h,G,M),h+=G,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=Xs(i[e]);for(const s in n)t[s]=n[s]}return t}function Eg(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Tg={clone:Xs,merge:$e};var wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pi extends ta{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class iu extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new F,Yd=new Jt,jd=new Jt;class hn extends iu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=rc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rc*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Yd,jd),e.subVectors(jd,Yd)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xs=-90,ys=1;class Rg extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(xs,ys,t,e);s.layers=this.layers,this.add(s);const a=new hn(xs,ys,t,e);a.layers=this.layers,this.add(a);const r=new hn(xs,ys,t,e);r.layers=this.layers,this.add(r);const o=new hn(xs,ys,t,e);o.layers=this.layers,this.add(o);const l=new hn(xs,ys,t,e);l.layers=this.layers,this.add(l);const c=new hn(xs,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(f,u,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class su extends Ve{constructor(t,e,n,s,a,r,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,n,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cg extends is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new su(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ea(5,5,5),a=new Pi({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:wi});a.uniforms.tEquirect.value=e;const r=new En(s,a),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Un),new Rg(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const tl=new F,Lg=new F,Pg=new Ft;class Gi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=tl.subVectors(n,e).cross(Lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pg.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new Mo,yr=new F;class Oc{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,a=new Gi,r=new Gi){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){const n=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],d=s[5],f=s[6],u=s[7],h=s[8],g=s[9],v=s[10],m=s[11],p=s[12],S=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-a,u-c,m-h,_-p).normalize(),n[1].setComponents(l+a,u+c,m+h,_+p).normalize(),n[2].setComponents(l+r,u+d,m+g,_+S).normalize(),n[3].setComponents(l-r,u-d,m-g,_-S).normalize(),n[4].setComponents(l-o,u-f,m-v,_-x).normalize(),e===ii)n[5].setComponents(l+o,u+f,m+v,_+x).normalize();else if(e===no)n[5].setComponents(o,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(yr.x=s.normal.x>0?t.max.x:t.min.x,yr.y=s.normal.y>0?t.max.y:t.min.y,yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function au(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Dg(i){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const d=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,d);else{f.sort((h,g)=>h.start-g.start);let u=0;for(let h=1;h<f.length;h++){const g=f[u],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let h=0,g=f.length;h<g;h++){const v=f[h];i.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}class Va extends Vn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,f=t/o,u=e/l,h=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const S=p*u-r;for(let x=0;x<c;x++){const _=x*f-a;g.push(_,-S,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const x=S+c*p,_=S+c*(p+1),T=S+1+c*(p+1),A=S+1+c*p;h.push(x,_,A),h.push(_,T,A)}this.setIndex(h),this.setAttribute("position",new rn(g,3)),this.setAttribute("normal",new rn(v,3)),this.setAttribute("uv",new rn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.width,t.height,t.widthSegments,t.heightSegments)}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xg=`#ifdef USE_IRIDESCENCE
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
#endif`,qg=`#ifdef USE_BUMPMAP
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,nv=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,iv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,sv=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ov=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yv=`#ifdef USE_GRADIENTMAP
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
}`,bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ev=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Tv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Pv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hv=`#if defined( USE_POINTS_UV )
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
#endif`,Gv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`#ifdef USE_MORPHTARGETS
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
#endif`,jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,n_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,g_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,v_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,__=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,M_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$_=`#define DISTANCE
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
}`,z_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#define LAMBERT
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
}`,j_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,K_=`#define MATCAP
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
}`,Z_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,Q_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tx=`#define PHONG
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
}`,ex=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,sx=`#define TOON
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
}`,ax=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rx=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dx=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:kg,alphahash_pars_fragment:Ig,alphamap_fragment:Ug,alphamap_pars_fragment:Ng,alphatest_fragment:Fg,alphatest_pars_fragment:Og,aomap_fragment:Bg,aomap_pars_fragment:$g,batching_pars_vertex:zg,batching_vertex:Hg,begin_vertex:Gg,beginnormal_vertex:Vg,bsdfs:Wg,iridescence_fragment:Xg,bumpmap_pars_fragment:qg,clipping_planes_fragment:Yg,clipping_planes_pars_fragment:jg,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:Zg,color_fragment:Jg,color_pars_fragment:Qg,color_pars_vertex:tv,color_vertex:ev,common:nv,cube_uv_reflection_fragment:iv,defaultnormal_vertex:sv,displacementmap_pars_vertex:av,displacementmap_vertex:rv,emissivemap_fragment:ov,emissivemap_pars_fragment:lv,colorspace_fragment:cv,colorspace_pars_fragment:dv,envmap_fragment:fv,envmap_common_pars_fragment:hv,envmap_pars_fragment:uv,envmap_pars_vertex:pv,envmap_physical_pars_fragment:Tv,envmap_vertex:mv,fog_vertex:gv,fog_pars_vertex:vv,fog_fragment:_v,fog_pars_fragment:xv,gradientmap_pars_fragment:yv,lightmap_pars_fragment:bv,lights_lambert_fragment:Mv,lights_lambert_pars_fragment:Sv,lights_pars_begin:Ev,lights_toon_fragment:wv,lights_toon_pars_fragment:Av,lights_phong_fragment:Rv,lights_phong_pars_fragment:Cv,lights_physical_fragment:Lv,lights_physical_pars_fragment:Pv,lights_fragment_begin:Dv,lights_fragment_maps:kv,lights_fragment_end:Iv,logdepthbuf_fragment:Uv,logdepthbuf_pars_fragment:Nv,logdepthbuf_pars_vertex:Fv,logdepthbuf_vertex:Ov,map_fragment:Bv,map_pars_fragment:$v,map_particle_fragment:zv,map_particle_pars_fragment:Hv,metalnessmap_fragment:Gv,metalnessmap_pars_fragment:Vv,morphinstance_vertex:Wv,morphcolor_vertex:Xv,morphnormal_vertex:qv,morphtarget_pars_vertex:Yv,morphtarget_vertex:jv,normal_fragment_begin:Kv,normal_fragment_maps:Zv,normal_pars_fragment:Jv,normal_pars_vertex:Qv,normal_vertex:t_,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:n_,clearcoat_normal_fragment_maps:i_,clearcoat_pars_fragment:s_,iridescence_pars_fragment:a_,opaque_fragment:r_,packing:o_,premultiplied_alpha_fragment:l_,project_vertex:c_,dithering_fragment:d_,dithering_pars_fragment:f_,roughnessmap_fragment:h_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:p_,shadowmap_pars_vertex:m_,shadowmap_vertex:g_,shadowmask_pars_fragment:v_,skinbase_vertex:__,skinning_pars_vertex:x_,skinning_vertex:y_,skinnormal_vertex:b_,specularmap_fragment:M_,specularmap_pars_fragment:S_,tonemapping_fragment:E_,tonemapping_pars_fragment:T_,transmission_fragment:w_,transmission_pars_fragment:A_,uv_pars_fragment:R_,uv_pars_vertex:C_,uv_vertex:L_,worldpos_vertex:P_,background_vert:D_,background_frag:k_,backgroundCube_vert:I_,backgroundCube_frag:U_,cube_vert:N_,cube_frag:F_,depth_vert:O_,depth_frag:B_,distanceRGBA_vert:$_,distanceRGBA_frag:z_,equirect_vert:H_,equirect_frag:G_,linedashed_vert:V_,linedashed_frag:W_,meshbasic_vert:X_,meshbasic_frag:q_,meshlambert_vert:Y_,meshlambert_frag:j_,meshmatcap_vert:K_,meshmatcap_frag:Z_,meshnormal_vert:J_,meshnormal_frag:Q_,meshphong_vert:tx,meshphong_frag:ex,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:ax,points_vert:rx,points_frag:ox,shadow_vert:lx,shadow_frag:cx,sprite_vert:dx,sprite_frag:fx},at={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Dn={basic:{uniforms:$e([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:$e([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ne(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:$e([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:$e([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:$e([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new ne(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:$e([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:$e([at.points,at.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:$e([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:$e([at.common,at.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:$e([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:$e([at.sprite,at.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:$e([at.common,at.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:$e([at.lights,at.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Dn.physical={uniforms:$e([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const br={r:0,b:0,g:0},zi=new An,hx=new Me;function ux(i,t,e,n,s,a,r){const o=new ne(0);let l=a===!0?0:1,c,d,f=null,u=0,h=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function v(S){let x=!1;const _=g(S);_===null?p(o,l):_&&_.isColor&&(p(_,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===yo)?(d===void 0&&(d=new En(new ea(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Xs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),zi.copy(x.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(zi)),d.material.toneMapped=Kt.getTransfer(_.colorSpace)!==re,(f!==_||u!==_.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,f=_,u=_.version,h=i.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new En(new Va(2,2),new Pi({name:"BackgroundMaterial",uniforms:Xs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(_.colorSpace)!==re,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,x){S.getRGB(br,nu(i)),n.buffers.color.setClear(br.r,br.g,br.b,x,r)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:v,addToRenderList:m}}function px(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(y,P,H,D,z){let K=!1;const W=f(D,H,P);a!==W&&(a=W,c(a.object)),K=h(y,D,H,z),K&&g(y,D,H,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,_(y,P,H,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function f(y,P,H){const D=H.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let K=z[P.id];K===void 0&&(K={},z[P.id]=K);let W=K[D];return W===void 0&&(W=u(l()),K[D]=W),W}function u(y){const P=[],H=[],D=[];for(let z=0;z<e;z++)P[z]=0,H[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:D,object:y,attributes:{},index:null}}function h(y,P,H,D){const z=a.attributes,K=P.attributes;let W=0;const et=H.getAttributes();for(const G in et)if(et[G].location>=0){const ut=z[G];let St=K[G];if(St===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),ut===void 0||ut.attribute!==St||St&&ut.data!==St.data)return!0;W++}return a.attributesNum!==W||a.index!==D}function g(y,P,H,D){const z={},K=P.attributes;let W=0;const et=H.getAttributes();for(const G in et)if(et[G].location>=0){let ut=K[G];ut===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor));const St={};St.attribute=ut,ut&&ut.data&&(St.data=ut.data),z[G]=St,W++}a.attributes=z,a.attributesNum=W,a.index=D}function v(){const y=a.newAttributes;for(let P=0,H=y.length;P<H;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){const H=a.newAttributes,D=a.enabledAttributes,z=a.attributeDivisors;H[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),z[y]!==P&&(i.vertexAttribDivisor(y,P),z[y]=P)}function S(){const y=a.newAttributes,P=a.enabledAttributes;for(let H=0,D=P.length;H<D;H++)P[H]!==y[H]&&(i.disableVertexAttribArray(H),P[H]=0)}function x(y,P,H,D,z,K,W){W===!0?i.vertexAttribIPointer(y,P,H,z,K):i.vertexAttribPointer(y,P,H,D,z,K)}function _(y,P,H,D){v();const z=D.attributes,K=H.getAttributes(),W=P.defaultAttributeValues;for(const et in K){const G=K[et];if(G.location>=0){let rt=z[et];if(rt===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){const ut=rt.normalized,St=rt.itemSize,zt=t.get(rt);if(zt===void 0)continue;const oe=zt.buffer,j=zt.type,st=zt.bytesPerElement,Et=j===i.INT||j===i.UNSIGNED_INT||rt.gpuType===Pc;if(rt.isInterleavedBufferAttribute){const lt=rt.data,Pt=lt.stride,It=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<G.locationSize;Ht++)p(G.location+Ht,lt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ht=0;Ht<G.locationSize;Ht++)m(G.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ht=0;Ht<G.locationSize;Ht++)x(G.location+Ht,St/G.locationSize,j,ut,Pt*st,(It+St/G.locationSize*Ht)*st,Et)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<G.locationSize;lt++)m(G.location+lt);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let lt=0;lt<G.locationSize;lt++)x(G.location+lt,St/G.locationSize,j,ut,St*st,St/G.locationSize*lt*st,Et)}}else if(W!==void 0){const ut=W[et];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(G.location,ut);break;case 3:i.vertexAttrib3fv(G.location,ut);break;case 4:i.vertexAttrib4fv(G.location,ut);break;default:i.vertexAttrib1fv(G.location,ut)}}}}S()}function T(){L();for(const y in n){const P=n[y];for(const H in P){const D=P[H];for(const z in D)d(D[z].object),delete D[z];delete P[H]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const H in P){const D=P[H];for(const z in D)d(D[z].object),delete D[z];delete P[H]}delete n[y.id]}function C(y){for(const P in n){const H=n[P];if(H[y.id]===void 0)continue;const D=H[y.id];for(const z in D)d(D[z].object),delete D[z];delete H[y.id]}}function L(){M(),r=!0,a!==s&&(a=s,c(a.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function mx(i,t,e){let n;function s(c){n=c}function a(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function r(c,d,f){f!==0&&(i.drawArraysInstanced(n,c,d,f),e.update(d,n,f))}function o(c,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,f);let h=0;for(let g=0;g<f;g++)h+=d[g];e.update(h,n,1)}function l(c,d,f,u){if(f===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)r(c[g],d[g],u[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v]*u[v];e.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function gx(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Sn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===za&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==di&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ni&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function vx(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Gi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const h=f.length!==0||u||n!==0||s;return s=u,n=f.length,h},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){e=d(f,u,0)},this.setState=function(f,u,h){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||a&&!m)a?d(null):c();else{const S=a?0:n,x=S*4;let _=p.clippingState||null;l.value=_,_=d(g,u,x,h);for(let T=0;T!==x;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,u,h,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=h+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=h;x!==v;++x,_+=4)r.copy(f[x]).applyMatrix4(S,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function _x(i){let t=new WeakMap;function e(r,o){return o===Ll?r.mapping=Hs:o===Pl&&(r.mapping=Gs),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ll||o===Pl)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Cg(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class ru extends iu{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ws=4,Kd=[.125,.215,.35,.446,.526,.582],Yi=20,el=new ru,Zd=new ne;let nl=null,il=0,sl=0,al=!1;const Vi=(1+Math.sqrt(5))/2,bs=1/Vi,Jd=[new F(-Vi,bs,0),new F(Vi,bs,0),new F(-bs,0,Vi),new F(bs,0,Vi),new F(0,Vi,-bs),new F(0,Vi,bs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Qd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=al,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:za,format:Sn,colorSpace:Js,depthBuffer:!1},s=tf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tf(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xx(a)),this._blurMaterial=yx(a,t,e)}return s}_compileMaterial(t){const e=new En(this._lodPlanes[0],t);this._renderer.compile(e,el)}_sceneToCubeUV(t,e,n,s){const o=new hn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Zd),d.toneMapping=Ai,d.autoClear=!1;const h=new Fc({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new En(new ea,h);let v=!1;const m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,v=!0):(h.color.copy(Zd),v=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const x=this._cubeSize;Mr(s,S*x,p>2?x:0,x,x),d.setRenderTarget(s),v&&d.render(g,o),d.render(t,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Hs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new En(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Mr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,el)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Jd[(s-a-1)%Jd.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new En(this._lodPlanes[s],c),u=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*Yi-1),v=a/g,m=isFinite(a)?1+Math.floor(d*v):Yi;m>Yi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const p=[];let S=0;for(let C=0;C<Yi;++C){const L=C/v,M=Math.exp(-L*L/2);p.push(M),C===0?S+=M:C<m&&(S+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const _=this._sizeLods[s],T=3*_*(s>x-ws?s-x+ws:0),A=4*(this._cubeSize-_);Mr(e,T,A,3*_,2*_),l.setRenderTarget(e),l.render(f,el)}}function xx(i){const t=[],e=[],n=[];let s=i;const a=i-ws+1+Kd.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>i-ws?l=Kd[r-i+ws-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],h=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*h),x=new Float32Array(m*g*h),_=new Float32Array(p*g*h);for(let A=0;A<h;A++){const C=A%3*2/3-1,L=A>2?0:-1,M=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];S.set(M,v*g*A),x.set(u,m*g*A);const y=[A,A,A,A,A,A];_.set(y,p*g*A)}const T=new Vn;T.setAttribute("position",new Hn(S,v)),T.setAttribute("uv",new Hn(x,m)),T.setAttribute("faceIndex",new Hn(_,p)),t.push(T),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tf(i,t,e){const n=new is(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function yx(i,t,e){const n=new Float32Array(Yi),s=new F(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function ef(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function nf(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Bc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ll||l===Pl,d=l===Hs||l===Gs;if(c||d){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Qd(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const h=o.image;return c&&h&&h.height>0||d&&h&&s(h)?(e===null&&(e=new Qd(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Mx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&_a("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,t,e,n){const s={},a=new WeakMap;function r(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",r),delete s[u.id];const h=a.get(u);h&&(t.remove(h),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const h=f.morphAttributes;for(const g in h){const v=h[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(f){const u=[],h=f.index,g=f.attributes.position;let v=0;if(h!==null){const S=h.array;v=h.version;for(let x=0,_=S.length;x<_;x+=3){const T=S[x+0],A=S[x+1],C=S[x+2];u.push(T,A,A,C,C,T)}}else if(g!==void 0){const S=g.array;v=g.version;for(let x=0,_=S.length/3-1;x<_;x+=3){const T=x+0,A=x+1,C=x+2;u.push(T,A,A,C,C,T)}}else return;const m=new(Yh(u)?eu:tu)(u,1);m.version=v;const p=a.get(f);p&&t.remove(p),a.set(f,m)}function d(f){const u=a.get(f);if(u){const h=f.index;h!==null&&u.version<h.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function Ex(i,t,e){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,h){i.drawElements(n,h,a,u*r),e.update(h,n,1)}function c(u,h,g){g!==0&&(i.drawElementsInstanced(n,h,a,u*r,g),e.update(h,n,g))}function d(u,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,u,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,n,1)}function f(u,h,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/r,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,a,u,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=h[S]*v[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function Tx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wx(i,t,e){const n=new WeakMap,s=new Ee;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;h===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const A=new Float32Array(_*T*4*f),C=new Kh(A,_,T,f);C.type=ni,C.needsUpdate=!0;const L=x*4;for(let y=0;y<f;y++){const P=m[y],H=p[y],D=S[y],z=_*T*4*y;for(let K=0;K<P.count;K++){const W=K*L;h===!0&&(s.fromBufferAttribute(P,K),A[z+W+0]=s.x,A[z+W+1]=s.y,A[z+W+2]=s.z,A[z+W+3]=0),g===!0&&(s.fromBufferAttribute(H,K),A[z+W+4]=s.x,A[z+W+5]=s.y,A[z+W+6]=s.z,A[z+W+7]=0),v===!0&&(s.fromBufferAttribute(D,K),A[z+W+8]=s.x,A[z+W+9]=s.y,A[z+W+10]=s.z,A[z+W+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new Jt(_,T)},n.set(o,u),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Ax(i,t,e,n){let s=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,f=t.get(l,d);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class ou extends Ve{constructor(t,e,n,s,a,r,o,l,c,d=ks){if(d!==ks&&d!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===ks&&(n=ns),n===void 0&&d===Ws&&(n=Vs),super(null,s,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const lu=new Ve,sf=new ou(1,1),cu=new Kh,du=new ug,fu=new su,af=[],rf=[],of=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function na(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=af[s];if(a===void 0&&(a=new Float32Array(s),af[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function So(i,t){let e=rf[t];e===void 0&&(e=new Int32Array(t),rf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function Lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function Px(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Dx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ce(e,n))return;cf.set(n),i.uniformMatrix2fv(this.addr,!1,cf),Le(e,n)}}function kx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ce(e,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),Le(e,n)}}function Ix(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ce(e,n))return;of.set(n),i.uniformMatrix4fv(this.addr,!1,of),Le(e,n)}}function Ux(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function Fx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Ox(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function Bx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function zx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Hx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Gx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(sf.compareFunction=qh,a=sf):a=lu,e.setTexture2D(t||a,s)}function Vx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||du,s)}function Wx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fu,s)}function Xx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cu,s)}function qx(i){switch(i){case 5126:return Rx;case 35664:return Cx;case 35665:return Lx;case 35666:return Px;case 35674:return Dx;case 35675:return kx;case 35676:return Ix;case 5124:case 35670:return Ux;case 35667:case 35671:return Nx;case 35668:case 35672:return Fx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return $x;case 36295:return zx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}function Yx(i,t){i.uniform1fv(this.addr,t)}function jx(i,t){const e=na(t,this.size,2);i.uniform2fv(this.addr,e)}function Kx(i,t){const e=na(t,this.size,3);i.uniform3fv(this.addr,e)}function Zx(i,t){const e=na(t,this.size,4);i.uniform4fv(this.addr,e)}function Jx(i,t){const e=na(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qx(i,t){const e=na(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ty(i,t){const e=na(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ey(i,t){i.uniform1iv(this.addr,t)}function ny(i,t){i.uniform2iv(this.addr,t)}function iy(i,t){i.uniform3iv(this.addr,t)}function sy(i,t){i.uniform4iv(this.addr,t)}function ay(i,t){i.uniform1uiv(this.addr,t)}function ry(i,t){i.uniform2uiv(this.addr,t)}function oy(i,t){i.uniform3uiv(this.addr,t)}function ly(i,t){i.uniform4uiv(this.addr,t)}function cy(i,t,e){const n=this.cache,s=t.length,a=So(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Le(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||lu,a[r])}function dy(i,t,e){const n=this.cache,s=t.length,a=So(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Le(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||du,a[r])}function fy(i,t,e){const n=this.cache,s=t.length,a=So(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Le(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||fu,a[r])}function hy(i,t,e){const n=this.cache,s=t.length,a=So(e,s);Ce(n,a)||(i.uniform1iv(this.addr,a),Le(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||cu,a[r])}function uy(i){switch(i){case 5126:return Yx;case 35664:return jx;case 35665:return Kx;case 35666:return Zx;case 35674:return Jx;case 35675:return Qx;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ay;case 36294:return ry;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return hy}}class py{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qx(e.type)}}class my{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uy(e.type)}}class gy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const rl=/(\w+)(\])?(\[|\.)?/g;function df(i,t){i.seq.push(t),i.map[t.id]=t}function vy(i,t,e){const n=i.name,s=n.length;for(rl.lastIndex=0;;){const a=rl.exec(n),r=rl.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){df(e,c===void 0?new py(o,i,t):new my(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new gy(o),df(e,f)),e=f}}}class Gr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);vy(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function ff(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const _y=37297;let xy=0;function yy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const hf=new Ft;function by(i){Kt._getMatrix(hf,Kt.workingColorSpace,i);const t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case bo:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+yy(i.getShaderSource(t),r)}else return s}function My(i,t){const e=by(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sy(i,t){let e;switch(t){case $0:e="Linear";break;case z0:e="Reinhard";break;case H0:e="Cineon";break;case G0:e="ACESFilmic";break;case W0:e="AgX";break;case X0:e="Neutral";break;case V0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sr=new F;function Ey(){Kt.getLuminanceCoefficients(Sr);const i=Sr.x.toFixed(4),t=Sr.y.toFixed(4),e=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function wy(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ay(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function xa(i){return i!==""}function pf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(Ry,Ly)}const Cy=new Map;function Ly(i,t){let e=Bt[t];if(e===void 0){const n=Cy.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oc(e)}const Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(i){return i.replace(Py,Dy)}function Dy(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function vf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ky(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===x0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Iy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Gs:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Uy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gs:t="ENVMAP_MODE_REFRACTION";break}return t}function Ny(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ih:t="ENVMAP_BLENDING_MULTIPLY";break;case O0:t="ENVMAP_BLENDING_MIX";break;case B0:t="ENVMAP_BLENDING_ADD";break}return t}function Fy(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Oy(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=ky(e),c=Iy(e),d=Uy(e),f=Ny(e),u=Fy(e),h=Ty(e),g=wy(a),v=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(m=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,My("linearToOutputTexel",e.outputColorSpace),Ey(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),r=oc(r),r=pf(r,e),r=mf(r,e),o=oc(o),o=pf(o,e),o=mf(o,e),r=gf(r),o=gf(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=S+m+r,_=S+p+o,T=ff(s,s.VERTEX_SHADER,x),A=ff(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(T).trim(),z=s.getShaderInfoLog(A).trim();let K=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,A);else{const et=uf(s,T,"vertex"),G=uf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+et+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(D===""||z==="")&&(W=!1);W&&(P.diagnostics={runnable:K,programLog:H,vertexShader:{log:D,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(T),s.deleteShader(A),L=new Gr(s,v),M=Ay(s,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,_y)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let By=0;class $y{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new zy(t),e.set(t,n)),n}}class zy{constructor(t){this.id=By++,this.code=t,this.usedTimes=0}}function Hy(i,t,e,n,s,a,r){const o=new Jh,l=new $y,c=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let h=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,H,D){const z=H.fog,K=D.geometry,W=M.isMeshStandardMaterial?H.environment:null,et=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),G=et&&et.mapping===yo?et.image.height:null,rt=g[M.type];M.precision!==null&&(h=s.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));const ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,St=ut!==void 0?ut.length:0;let zt=0;K.morphAttributes.position!==void 0&&(zt=1),K.morphAttributes.normal!==void 0&&(zt=2),K.morphAttributes.color!==void 0&&(zt=3);let oe,j,st,Et;if(rt){const ae=Dn[rt];oe=ae.vertexShader,j=ae.fragmentShader}else oe=M.vertexShader,j=M.fragmentShader,l.update(M),st=l.getVertexShaderID(M),Et=l.getFragmentShaderID(M);const lt=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),It=D.isInstancedMesh===!0,Ht=D.isBatchedMesh===!0,_e=!!M.map,Yt=!!M.matcap,Te=!!et,N=!!M.aoMap,on=!!M.lightMap,Vt=!!M.bumpMap,Wt=!!M.normalMap,Ct=!!M.displacementMap,de=!!M.emissiveMap,Rt=!!M.metalnessMap,R=!!M.roughnessMap,b=M.anisotropy>0,O=M.clearcoat>0,Z=M.dispersion>0,tt=M.iridescence>0,Y=M.sheen>0,Tt=M.transmission>0,ct=b&&!!M.anisotropyMap,pt=O&&!!M.clearcoatMap,jt=O&&!!M.clearcoatNormalMap,nt=O&&!!M.clearcoatRoughnessMap,mt=tt&&!!M.iridescenceMap,Lt=tt&&!!M.iridescenceThicknessMap,Dt=Y&&!!M.sheenColorMap,gt=Y&&!!M.sheenRoughnessMap,Xt=!!M.specularMap,Ot=!!M.specularColorMap,le=!!M.specularIntensityMap,k=Tt&&!!M.transmissionMap,ot=Tt&&!!M.thicknessMap,X=!!M.gradientMap,J=!!M.alphaMap,ht=M.alphaTest>0,dt=!!M.alphaHash,Ut=!!M.extensions;let Se=Ai;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Se=i.toneMapping);const Ue={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:oe,fragmentShader:j,defines:M.defines,customVertexShaderID:st,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Ht,batchingColor:Ht&&D._colorsTexture!==null,instancing:It,instancingColor:It&&D.instanceColor!==null,instancingMorph:It&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Js,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:Yt,envMap:Te,envMapMode:Te&&et.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:on,bumpMap:Vt,normalMap:Wt,displacementMap:u&&Ct,emissiveMap:de,normalMapObjectSpace:Wt&&M.normalMapType===K0,normalMapTangentSpace:Wt&&M.normalMapType===Xh,metalnessMap:Rt,roughnessMap:R,anisotropy:b,anisotropyMap:ct,clearcoat:O,clearcoatMap:pt,clearcoatNormalMap:jt,clearcoatRoughnessMap:nt,dispersion:Z,iridescence:tt,iridescenceMap:mt,iridescenceThicknessMap:Lt,sheen:Y,sheenColorMap:Dt,sheenRoughnessMap:gt,specularMap:Xt,specularColorMap:Ot,specularIntensityMap:le,transmission:Tt,transmissionMap:k,thicknessMap:ot,gradientMap:X,opaque:M.transparent===!1&&M.blending===Ds&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:ht,alphaHash:dt,combine:M.combine,mapUv:_e&&v(M.map.channel),aoMapUv:N&&v(M.aoMap.channel),lightMapUv:on&&v(M.lightMap.channel),bumpMapUv:Vt&&v(M.bumpMap.channel),normalMapUv:Wt&&v(M.normalMap.channel),displacementMapUv:Ct&&v(M.displacementMap.channel),emissiveMapUv:de&&v(M.emissiveMap.channel),metalnessMapUv:Rt&&v(M.metalnessMap.channel),roughnessMapUv:R&&v(M.roughnessMap.channel),anisotropyMapUv:ct&&v(M.anisotropyMap.channel),clearcoatMapUv:pt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:gt&&v(M.sheenRoughnessMap.channel),specularMapUv:Xt&&v(M.specularMap.channel),specularColorMapUv:Ot&&v(M.specularColorMap.channel),specularIntensityMapUv:le&&v(M.specularIntensityMap.channel),transmissionMapUv:k&&v(M.transmissionMap.channel),thicknessMapUv:ot&&v(M.thicknessMap.channel),alphaMapUv:J&&v(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Wt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!K.attributes.uv&&(_e||J),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Pt,skinning:D.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&Kt.getTransfer(M.map.colorSpace)===re,decodeVideoTextureEmissive:de&&M.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(M.emissiveMap.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ei,flipSided:M.side===Ke,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(S(y,M),x(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function S(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const y=g[M.type];let P;if(y){const H=Dn[y];P=Tg.clone(H.uniforms)}else P=M.uniforms;return P}function T(M,y){let P;for(let H=0,D=d.length;H<D;H++){const z=d[H];if(z.cacheKey===y){P=z,++P.usedTimes;break}}return P===void 0&&(P=new Oy(i,y,M,a),d.push(P)),P}function A(M){if(--M.usedTimes===0){const y=d.indexOf(M);d[y]=d[d.length-1],d.pop(),M.destroy()}}function C(M){l.remove(M)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:d,dispose:L}}function Gy(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Vy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xf(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(f,u,h,g,v,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function o(f,u,h,g,v,m){const p=r(f,u,h,g,v,m);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):e.push(p)}function l(f,u,h,g,v,m){const p=r(f,u,h,g,v,m);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||Vy),n.length>1&&n.sort(u||_f),s.length>1&&s.sort(u||_f)}function d(){for(let f=t,u=i.length;f<u;f++){const h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:l,finish:d,sort:c}}function Wy(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new xf,i.set(n,[r])):s>=a.length?(r=new xf,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ne};break;case"SpotLight":e={position:new F,direction:new F,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function qy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Yy=0;function jy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ky(i){const t=new Xy,e=qy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,a=new Me,r=new Me;function o(c){let d=0,f=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,S=0,x=0,_=0,T=0,A=0,C=0;c.sort(jy);for(let M=0,y=c.length;M<y;M++){const P=c[M],H=P.color,D=P.intensity,z=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=H.r*D,f+=H.g*D,u+=H.b*D;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],D);C++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const et=P.shadow,G=e.get(P);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,n.directionalShadow[h]=G,n.directionalShadowMap[h]=K,n.directionalShadowMatrix[h]=P.shadow.matrix,S++}n.directional[h]=W,h++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(H).multiplyScalar(D),W.distance=z,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[v]=W;const et=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,et.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=et.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=K,_++}v++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(H).multiplyScalar(D),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=W,m++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const et=P.shadow,G=e.get(P);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,G.shadowCameraNear=et.camera.near,G.shadowCameraFar=et.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=W,g++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(D),W.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==h||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==x||L.numSpotShadows!==_||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=h,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=x,L.numSpotShadows=_,L.numSpotMaps=T,L.numLightProbes=C,n.version=Yy++)}function l(c,d){let f=0,u=0,h=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const x=c[p];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isSpotLight){const _=n.spot[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),r.identity(),a.copy(x.matrixWorld),a.premultiply(m),r.extractRotation(a),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function yf(i){const t=new Ky(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function a(d){e.push(d)}function r(d){n.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Zy(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new yf(i),t.set(s,[o])):a>=r.length?(o=new yf(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Jy extends ta{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qy extends ta{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function nb(i,t,e){let n=new Oc;const s=new Jt,a=new Jt,r=new Ee,o=new Jy({depthPacking:j0}),l=new Qy,c={},d=e.maxTextureSize,f={[Li]:Ke,[Ke]:Li,[ei]:ei},u=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:tb,fragmentShader:eb}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const g=new Vn;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new En(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let p=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),H=i.state;H.setBlending(wi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const D=p!==Jn&&this.type===Jn,z=p===Jn&&this.type!==Jn;for(let K=0,W=A.length;K<W;K++){const et=A[K],G=et.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const rt=G.getFrameExtents();if(s.multiply(rt),a.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/rt.x),s.x=a.x*rt.x,G.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/rt.y),s.y=a.y*rt.y,G.mapSize.y=a.y)),G.map===null||D===!0||z===!0){const St=this.type!==Jn?{minFilter:Tn,magFilter:Tn}:{};G.map!==null&&G.map.dispose(),G.map=new is(s.x,s.y,St),G.map.texture.name=et.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ut=G.getViewportCount();for(let St=0;St<ut;St++){const zt=G.getViewport(St);r.set(a.x*zt.x,a.y*zt.y,a.x*zt.z,a.y*zt.w),H.viewport(r),G.updateMatrices(et,St),n=G.getFrustum(),_(C,L,G.camera,et,this.type)}G.isPointLightShadow!==!0&&this.type===Jn&&S(G,L),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,P)};function S(A,C){const L=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new is(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,L,u,v,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,L,h,v,null)}function x(A,C,L,M){let y=null;const P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)y=P;else if(y=L.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const H=y.uuid,D=C.uuid;let z=c[H];z===void 0&&(z={},c[H]=z);let K=z[D];K===void 0&&(K=y.clone(),z[D]=K,C.addEventListener("dispose",T)),y=K}if(y.visible=C.visible,y.wireframe=C.wireframe,M===Jn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:f[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const H=i.properties.get(y);H.light=L}return y}function _(A,C,L,M,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const D=t.update(A),z=A.material;if(Array.isArray(z)){const K=D.groups;for(let W=0,et=K.length;W<et;W++){const G=K[W],rt=z[G.materialIndex];if(rt&&rt.visible){const ut=x(A,rt,M,y);A.onBeforeShadow(i,A,C,L,D,ut,G),i.renderBufferDirect(L,null,D,ut,A,G),A.onAfterShadow(i,A,C,L,D,ut,G)}}}else if(z.visible){const K=x(A,z,M,y);A.onBeforeShadow(i,A,C,L,D,K,null),i.renderBufferDirect(L,null,D,K,A,null),A.onAfterShadow(i,A,C,L,D,K,null)}}const H=A.children;for(let D=0,z=H.length;D<z;D++)_(H[D],C,L,M,y)}function T(A){A.target.removeEventListener("dispose",T);for(const L in c){const M=c[L],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const ib={[Sl]:El,[Tl]:Rl,[wl]:Cl,[zs]:Al,[El]:Sl,[Rl]:Tl,[Cl]:wl,[Al]:zs};function sb(i,t){function e(){let k=!1;const ot=new Ee;let X=null;const J=new Ee(0,0,0,0);return{setMask:function(ht){X!==ht&&!k&&(i.colorMask(ht,ht,ht,ht),X=ht)},setLocked:function(ht){k=ht},setClear:function(ht,dt,Ut,Se,Ue){Ue===!0&&(ht*=Se,dt*=Se,Ut*=Se),ot.set(ht,dt,Ut,Se),J.equals(ot)===!1&&(i.clearColor(ht,dt,Ut,Se),J.copy(ot))},reset:function(){k=!1,X=null,J.set(-1,0,0,0)}}}function n(){let k=!1,ot=!1,X=null,J=null,ht=null;return{setReversed:function(dt){if(ot!==dt){const Ut=t.get("EXT_clip_control");ot?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const Se=ht;ht=null,this.setClear(Se)}ot=dt},getReversed:function(){return ot},setTest:function(dt){dt?lt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(dt){X!==dt&&!k&&(i.depthMask(dt),X=dt)},setFunc:function(dt){if(ot&&(dt=ib[dt]),J!==dt){switch(dt){case Sl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case Rl:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=dt}},setLocked:function(dt){k=dt},setClear:function(dt){ht!==dt&&(ot&&(dt=1-dt),i.clearDepth(dt),ht=dt)},reset:function(){k=!1,X=null,J=null,ht=null,ot=!1}}}function s(){let k=!1,ot=null,X=null,J=null,ht=null,dt=null,Ut=null,Se=null,Ue=null;return{setTest:function(ae){k||(ae?lt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(ae){ot!==ae&&!k&&(i.stencilMask(ae),ot=ae)},setFunc:function(ae,mn,Wn){(X!==ae||J!==mn||ht!==Wn)&&(i.stencilFunc(ae,mn,Wn),X=ae,J=mn,ht=Wn)},setOp:function(ae,mn,Wn){(dt!==ae||Ut!==mn||Se!==Wn)&&(i.stencilOp(ae,mn,Wn),dt=ae,Ut=mn,Se=Wn)},setLocked:function(ae){k=ae},setClear:function(ae){Ue!==ae&&(i.clearStencil(ae),Ue=ae)},reset:function(){k=!1,ot=null,X=null,J=null,ht=null,dt=null,Ut=null,Se=null,Ue=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let d={},f={},u=new WeakMap,h=[],g=null,v=!1,m=null,p=null,S=null,x=null,_=null,T=null,A=null,C=new ne(0,0,0),L=0,M=!1,y=null,P=null,H=null,D=null,z=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,et=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=et>=1):G.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=et>=2);let rt=null,ut={};const St=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),oe=new Ee().fromArray(St),j=new Ee().fromArray(zt);function st(k,ot,X,J){const ht=new Uint8Array(4),dt=i.createTexture();i.bindTexture(k,dt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<X;Ut++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(ot+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return dt}const Et={};Et[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),r.setFunc(zs),Vt(!1),Wt(Sd),lt(i.CULL_FACE),N(wi);function lt(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function Pt(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function It(k,ot){return f[k]!==ot?(i.bindFramebuffer(k,ot),f[k]=ot,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ot),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Ht(k,ot){let X=h,J=!1;if(k){X=u.get(ot),X===void 0&&(X=[],u.set(ot,X));const ht=k.textures;if(X.length!==ht.length||X[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ut=ht.length;dt<Ut;dt++)X[dt]=i.COLOR_ATTACHMENT0+dt;X.length=ht.length,J=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,J=!0);J&&i.drawBuffers(X)}function _e(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const Yt={[qi]:i.FUNC_ADD,[b0]:i.FUNC_SUBTRACT,[M0]:i.FUNC_REVERSE_SUBTRACT};Yt[S0]=i.MIN,Yt[E0]=i.MAX;const Te={[T0]:i.ZERO,[w0]:i.ONE,[A0]:i.SRC_COLOR,[bl]:i.SRC_ALPHA,[k0]:i.SRC_ALPHA_SATURATE,[P0]:i.DST_COLOR,[C0]:i.DST_ALPHA,[R0]:i.ONE_MINUS_SRC_COLOR,[Ml]:i.ONE_MINUS_SRC_ALPHA,[D0]:i.ONE_MINUS_DST_COLOR,[L0]:i.ONE_MINUS_DST_ALPHA,[I0]:i.CONSTANT_COLOR,[U0]:i.ONE_MINUS_CONSTANT_COLOR,[N0]:i.CONSTANT_ALPHA,[F0]:i.ONE_MINUS_CONSTANT_ALPHA};function N(k,ot,X,J,ht,dt,Ut,Se,Ue,ae){if(k===wi){v===!0&&(Pt(i.BLEND),v=!1);return}if(v===!1&&(lt(i.BLEND),v=!0),k!==y0){if(k!==m||ae!==M){if((p!==qi||_!==qi)&&(i.blendEquation(i.FUNC_ADD),p=qi,_=qi),ae)switch(k){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ed:i.blendFunc(i.ONE,i.ONE);break;case Td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ed:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,x=null,T=null,A=null,C.set(0,0,0),L=0,m=k,M=ae}return}ht=ht||ot,dt=dt||X,Ut=Ut||J,(ot!==p||ht!==_)&&(i.blendEquationSeparate(Yt[ot],Yt[ht]),p=ot,_=ht),(X!==S||J!==x||dt!==T||Ut!==A)&&(i.blendFuncSeparate(Te[X],Te[J],Te[dt],Te[Ut]),S=X,x=J,T=dt,A=Ut),(Se.equals(C)===!1||Ue!==L)&&(i.blendColor(Se.r,Se.g,Se.b,Ue),C.copy(Se),L=Ue),m=k,M=!1}function on(k,ot){k.side===ei?Pt(i.CULL_FACE):lt(i.CULL_FACE);let X=k.side===Ke;ot&&(X=!X),Vt(X),k.blending===Ds&&k.transparent===!1?N(wi):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),a.setMask(k.colorWrite);const J=k.stencilWrite;o.setTest(J),J&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),de(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(k){y!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),y=k)}function Wt(k){k!==v0?(lt(i.CULL_FACE),k!==P&&(k===Sd?i.cullFace(i.BACK):k===_0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),P=k}function Ct(k){k!==H&&(W&&i.lineWidth(k),H=k)}function de(k,ot,X){k?(lt(i.POLYGON_OFFSET_FILL),(D!==ot||z!==X)&&(i.polygonOffset(ot,X),D=ot,z=X)):Pt(i.POLYGON_OFFSET_FILL)}function Rt(k){k?lt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function R(k){k===void 0&&(k=i.TEXTURE0+K-1),rt!==k&&(i.activeTexture(k),rt=k)}function b(k,ot,X){X===void 0&&(rt===null?X=i.TEXTURE0+K-1:X=rt);let J=ut[X];J===void 0&&(J={type:void 0,texture:void 0},ut[X]=J),(J.type!==k||J.texture!==ot)&&(rt!==X&&(i.activeTexture(X),rt=X),i.bindTexture(k,ot||Et[k]),J.type=k,J.texture=ot)}function O(){const k=ut[rt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(k){oe.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),oe.copy(k))}function gt(k){j.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function Xt(k,ot){let X=c.get(ot);X===void 0&&(X=new WeakMap,c.set(ot,X));let J=X.get(k);J===void 0&&(J=i.getUniformBlockIndex(ot,k.name),X.set(k,J))}function Ot(k,ot){const J=c.get(ot).get(k);l.get(ot)!==J&&(i.uniformBlockBinding(ot,J,k.__bindingPointIndex),l.set(ot,J))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},rt=null,ut={},f={},u=new WeakMap,h=[],g=null,v=!1,m=null,p=null,S=null,x=null,_=null,T=null,A=null,C=new ne(0,0,0),L=0,M=!1,y=null,P=null,H=null,D=null,z=null,oe.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:Pt,bindFramebuffer:It,drawBuffers:Ht,useProgram:_e,setBlending:N,setMaterial:on,setFlipSided:Vt,setCullFace:Wt,setLineWidth:Ct,setPolygonOffset:de,setScissorTest:Rt,activeTexture:R,bindTexture:b,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:tt,texImage2D:mt,texImage3D:Lt,updateUBOMapping:Xt,uniformBlockBinding:Ot,texStorage2D:jt,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:Tt,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:Dt,viewport:gt,reset:le}}function bf(i,t,e,n){const s=ab(n);switch(e){case Bh:return i*t;case zh:return i*t;case Hh:return i*t*2;case Gh:return i*t/s.components*s.byteLength;case Ic:return i*t/s.components*s.byteLength;case Vh:return i*t*2/s.components*s.byteLength;case Uc:return i*t*2/s.components*s.byteLength;case $h:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Fl:return Math.max(i,16)*Math.max(t,8)/4;case Il:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zr:case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wh:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ab(i){switch(i){case di:case Nh:return{byteLength:1,components:1};case Na:case Fh:case za:return{byteLength:2,components:1};case Dc:case kc:return{byteLength:2,components:4};case ns:case Pc:case ni:return{byteLength:4,components:1};case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function rb(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,d=new WeakMap;let f;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return h?new OffscreenCanvas(R,b):io("canvas")}function v(R,b,O){let Z=1;const tt=Rt(R);if((tt.width>O||tt.height>O)&&(Z=O/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(Z*tt.width),Tt=Math.floor(Z*tt.height);f===void 0&&(f=g(Y,Tt));const ct=b?g(Y,Tt):f;return ct.width=Y,ct.height=Tt,ct.getContext("2d").drawImage(R,0,0,Y,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+Tt+")."),ct}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,b,O,Z,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=b;if(b===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),b===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),b===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),b===i.RGBA){const Tt=tt?bo:Kt.getTransfer(Z);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Tt===re?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(R,b){let O;return R?b===null||b===ns||b===Vs?O=i.DEPTH24_STENCIL8:b===ni?O=i.DEPTH32F_STENCIL8:b===Na&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ns||b===Vs?O=i.DEPTH_COMPONENT24:b===ni?O=i.DEPTH_COMPONENT32F:b===Na&&(O=i.DEPTH_COMPONENT16),O}function T(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tn&&R.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){const b=R.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&d.delete(b)}function C(R){const b=R.target;b.removeEventListener("dispose",C),y(b)}function L(R){const b=n.get(R);if(b.__webglInit===void 0)return;const O=R.source,Z=u.get(O);if(Z){const tt=Z[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(R),Object.keys(Z).length===0&&u.delete(O)}n.remove(R)}function M(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const O=R.source,Z=u.get(O);delete Z[b.__cacheKey],r.memory.textures--}function y(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let tt=0;tt<b.__webglFramebuffer[Z].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[Z][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[Z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=R.textures;for(let Z=0,tt=O.length;Z<tt;Z++){const Y=n.get(O[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(O[Z])}n.remove(R)}let P=0;function H(){P=0}function D(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function z(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function K(R,b){const O=n.get(R);if(R.isVideoTexture&&Ct(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,R,b);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function W(R,b){const O=n.get(R);if(R.version>0&&O.__version!==R.version){j(O,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function et(R,b){const O=n.get(R);if(R.version>0&&O.__version!==R.version){j(O,R,b);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function G(R,b){const O=n.get(R);if(R.version>0&&O.__version!==R.version){st(O,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}const rt={[Dl]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[kl]:i.MIRRORED_REPEAT},ut={[Tn]:i.NEAREST,[q0]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},St={[Z0]:i.NEVER,[ig]:i.ALWAYS,[J0]:i.LESS,[qh]:i.LEQUAL,[Q0]:i.EQUAL,[ng]:i.GEQUAL,[tg]:i.GREATER,[eg]:i.NOTEQUAL};function zt(R,b){if(b.type===ni&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===ko||b.magFilter===ir||b.magFilter===Ki||b.minFilter===Un||b.minFilter===ko||b.minFilter===ir||b.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,rt[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,rt[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,rt[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ut[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ut[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,St[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Tn||b.minFilter!==ir&&b.minFilter!==Ki||b.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function oe(R,b){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));const Z=b.source;let tt=u.get(Z);tt===void 0&&(tt={},u.set(Z,tt));const Y=z(b);if(Y!==R.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),tt[Y].usedTimes++;const Tt=tt[R.__cacheKey];Tt!==void 0&&(tt[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(b)),R.__cacheKey=Y,R.__webglTexture=tt[Y].texture}return O}function j(R,b,O){let Z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=i.TEXTURE_3D);const tt=oe(R,b),Y=b.source;e.bindTexture(Z,R.__webglTexture,i.TEXTURE0+O);const Tt=n.get(Y);if(Y.version!==Tt.__version||tt===!0){e.activeTexture(i.TEXTURE0+O);const ct=Kt.getPrimaries(Kt.workingColorSpace),pt=b.colorSpace===yi?null:Kt.getPrimaries(b.colorSpace),jt=b.colorSpace===yi||ct===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let nt=v(b.image,!1,s.maxTextureSize);nt=de(b,nt);const mt=a.convert(b.format,b.colorSpace),Lt=a.convert(b.type);let Dt=x(b.internalFormat,mt,Lt,b.colorSpace,b.isVideoTexture);zt(Z,b);let gt;const Xt=b.mipmaps,Ot=b.isVideoTexture!==!0,le=Tt.__version===void 0||tt===!0,k=Y.dataReady,ot=T(b,nt);if(b.isDepthTexture)Dt=_(b.format===Ws,b.type),le&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,Dt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,mt,Lt,null));else if(b.isDataTexture)if(Xt.length>0){Ot&&le&&e.texStorage2D(i.TEXTURE_2D,ot,Dt,Xt[0].width,Xt[0].height);for(let X=0,J=Xt.length;X<J;X++)gt=Xt[X],Ot?k&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,Lt,gt.data):e.texImage2D(i.TEXTURE_2D,X,Dt,gt.width,gt.height,0,mt,Lt,gt.data);b.generateMipmaps=!1}else Ot?(le&&e.texStorage2D(i.TEXTURE_2D,ot,Dt,nt.width,nt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,mt,Lt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,mt,Lt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ot&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Dt,Xt[0].width,Xt[0].height,nt.depth);for(let X=0,J=Xt.length;X<J;X++)if(gt=Xt[X],b.format!==Sn)if(mt!==null)if(Ot){if(k)if(b.layerUpdates.size>0){const ht=bf(gt.width,gt.height,b.format,b.type);for(const dt of b.layerUpdates){const Ut=gt.data.subarray(dt*ht/gt.data.BYTES_PER_ELEMENT,(dt+1)*ht/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,dt,gt.width,gt.height,1,mt,Ut)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,nt.depth,mt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Dt,gt.width,gt.height,nt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,nt.depth,mt,Lt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Dt,gt.width,gt.height,nt.depth,0,mt,Lt,gt.data)}else{Ot&&le&&e.texStorage2D(i.TEXTURE_2D,ot,Dt,Xt[0].width,Xt[0].height);for(let X=0,J=Xt.length;X<J;X++)gt=Xt[X],b.format!==Sn?mt!==null?Ot?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Dt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?k&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,Lt,gt.data):e.texImage2D(i.TEXTURE_2D,X,Dt,gt.width,gt.height,0,mt,Lt,gt.data)}else if(b.isDataArrayTexture)if(Ot){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Dt,nt.width,nt.height,nt.depth),k)if(b.layerUpdates.size>0){const X=bf(nt.width,nt.height,b.format,b.type);for(const J of b.layerUpdates){const ht=nt.data.subarray(J*X/nt.data.BYTES_PER_ELEMENT,(J+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,mt,Lt,ht)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Lt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,nt.width,nt.height,nt.depth,0,mt,Lt,nt.data);else if(b.isData3DTexture)Ot?(le&&e.texStorage3D(i.TEXTURE_3D,ot,Dt,nt.width,nt.height,nt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Lt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,nt.width,nt.height,nt.depth,0,mt,Lt,nt.data);else if(b.isFramebufferTexture){if(le)if(Ot)e.texStorage2D(i.TEXTURE_2D,ot,Dt,nt.width,nt.height);else{let X=nt.width,J=nt.height;for(let ht=0;ht<ot;ht++)e.texImage2D(i.TEXTURE_2D,ht,Dt,X,J,0,mt,Lt,null),X>>=1,J>>=1}}else if(Xt.length>0){if(Ot&&le){const X=Rt(Xt[0]);e.texStorage2D(i.TEXTURE_2D,ot,Dt,X.width,X.height)}for(let X=0,J=Xt.length;X<J;X++)gt=Xt[X],Ot?k&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,mt,Lt,gt):e.texImage2D(i.TEXTURE_2D,X,Dt,mt,Lt,gt);b.generateMipmaps=!1}else if(Ot){if(le){const X=Rt(nt);e.texStorage2D(i.TEXTURE_2D,ot,Dt,X.width,X.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Lt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,mt,Lt,nt);m(b)&&p(Z),Tt.__version=Y.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function st(R,b,O){if(b.image.length!==6)return;const Z=oe(R,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);const Y=n.get(tt);if(tt.version!==Y.__version||Z===!0){e.activeTexture(i.TEXTURE0+O);const Tt=Kt.getPrimaries(Kt.workingColorSpace),ct=b.colorSpace===yi?null:Kt.getPrimaries(b.colorSpace),pt=b.colorSpace===yi||Tt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const jt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let J=0;J<6;J++)!jt&&!nt?mt[J]=v(b.image[J],!0,s.maxCubemapSize):mt[J]=nt?b.image[J].image:b.image[J],mt[J]=de(b,mt[J]);const Lt=mt[0],Dt=a.convert(b.format,b.colorSpace),gt=a.convert(b.type),Xt=x(b.internalFormat,Dt,gt,b.colorSpace),Ot=b.isVideoTexture!==!0,le=Y.__version===void 0||Z===!0,k=tt.dataReady;let ot=T(b,Lt);zt(i.TEXTURE_CUBE_MAP,b);let X;if(jt){Ot&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Xt,Lt.width,Lt.height);for(let J=0;J<6;J++){X=mt[J].mipmaps;for(let ht=0;ht<X.length;ht++){const dt=X[ht];b.format!==Sn?Dt!==null?Ot?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht,0,0,dt.width,dt.height,Dt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht,Xt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht,0,0,dt.width,dt.height,Dt,gt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht,Xt,dt.width,dt.height,0,Dt,gt,dt.data)}}}else{if(X=b.mipmaps,Ot&&le){X.length>0&&ot++;const J=Rt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Xt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){Ot?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,mt[J].width,mt[J].height,Dt,gt,mt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,mt[J].width,mt[J].height,0,Dt,gt,mt[J].data);for(let ht=0;ht<X.length;ht++){const Ut=X[ht].image[J].image;Ot?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht+1,0,0,Ut.width,Ut.height,Dt,gt,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht+1,Xt,Ut.width,Ut.height,0,Dt,gt,Ut.data)}}else{Ot?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Dt,gt,mt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,Dt,gt,mt[J]);for(let ht=0;ht<X.length;ht++){const dt=X[ht];Ot?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht+1,0,0,Dt,gt,dt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht+1,Xt,Dt,gt,dt.image[J])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Y.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Et(R,b,O,Z,tt,Y){const Tt=a.convert(O.format,O.colorSpace),ct=a.convert(O.type),pt=x(O.internalFormat,Tt,ct,O.colorSpace),jt=n.get(b),nt=n.get(O);if(nt.__renderTarget=b,!jt.__hasExternalTextures){const mt=Math.max(1,b.width>>Y),Lt=Math.max(1,b.height>>Y);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,pt,mt,Lt,b.depth,0,Tt,ct,null):e.texImage2D(tt,Y,pt,mt,Lt,0,Tt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Wt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,tt,nt.__webglTexture,0,Vt(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,tt,nt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(R,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const Z=b.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,Y=_(b.stencilBuffer,tt),Tt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=Vt(b);Wt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Y,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Y,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Y,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,R)}else{const Z=b.textures;for(let tt=0;tt<Z.length;tt++){const Y=Z[tt],Tt=a.convert(Y.format,Y.colorSpace),ct=a.convert(Y.type),pt=x(Y.internalFormat,Tt,ct,Y.colorSpace),jt=Vt(b);O&&Wt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,pt,b.width,b.height):Wt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);const tt=Z.__webglTexture,Y=Vt(b);if(b.depthTexture.format===ks)Wt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Ws)Wt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function It(R){const b=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pt(b.__webglFramebuffer,R)}else if(O){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=i.createRenderbuffer(),lt(b.__webglDepthbuffer[Z],R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),lt(b.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(R,b,O){const Z=n.get(R);b!==void 0&&Et(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&It(R)}function _e(R){const b=R.texture,O=n.get(R),Z=n.get(b);R.addEventListener("dispose",C);const tt=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=b.version,r.memory.textures++),Y){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let pt=0;pt<b.mipmaps.length;pt++)O.__webglFramebuffer[ct][pt]=i.createFramebuffer()}else O.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)O.__webglFramebuffer[ct]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ct=0,pt=tt.length;ct<pt;ct++){const jt=n.get(tt[ct]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&Wt(R)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const pt=tt[ct];O.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);const jt=a.convert(pt.format,pt.colorSpace),nt=a.convert(pt.type),mt=x(pt.internalFormat,jt,nt,pt.colorSpace,R.isXRRenderTarget===!0),Lt=Vt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,mt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),zt(i.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)Et(O.__webglFramebuffer[ct][pt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else Et(O.__webglFramebuffer[ct],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ct=0,pt=tt.length;ct<pt;ct++){const jt=tt[ct],nt=n.get(jt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),zt(i.TEXTURE_2D,jt),Et(O.__webglFramebuffer,R,jt,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ct=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,Z.__webglTexture),zt(ct,b),b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)Et(O.__webglFramebuffer[pt],R,b,i.COLOR_ATTACHMENT0,ct,pt);else Et(O.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,ct,0);m(b)&&p(ct),e.unbindTexture()}R.depthBuffer&&It(R)}function Yt(R){const b=R.textures;for(let O=0,Z=b.length;O<Z;O++){const tt=b[O];if(m(tt)){const Y=S(R),Tt=n.get(tt).__webglTexture;e.bindTexture(Y,Tt),p(Y),e.unbindTexture()}}}const Te=[],N=[];function on(R){if(R.samples>0){if(Wt(R)===!1){const b=R.textures,O=R.width,Z=R.height;let tt=i.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(R),ct=b.length>1;if(ct)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[pt]);const jt=n.get(b[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,O,Z,0,0,O,Z,tt,i.NEAREST),l===!0&&(Te.length=0,N.length=0,Te.push(i.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Te.push(Y),N.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[pt]);const jt=n.get(b[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Vt(R){return Math.min(s.maxSamples,R.samples)}function Wt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(R){const b=r.render.frame;d.get(R)!==b&&(d.set(R,b),R.update())}function de(R,b){const O=R.colorSpace,Z=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Js&&O!==yi&&(Kt.getTransfer(O)===re?(Z!==Sn||tt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=et,this.setTextureCube=G,this.rebindTextures=Ht,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Wt}function ob(i,t){function e(n,s=yi){let a;const r=Kt.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===Na)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===za)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===$h)return i.RGB;if(n===Sn)return i.RGBA;if(n===zh)return i.LUMINANCE;if(n===Hh)return i.LUMINANCE_ALPHA;if(n===ks)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===Gh)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===Vh)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===$r)if(r===re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Fr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Fr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Ul||n===Nl||n===Fl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Il)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===$l)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ol||n===Bl)return r===re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===$l)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===jl||n===Kl||n===Zl||n===Jl||n===Ql||n===tc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===zl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return r===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zr||n===ec||n===nc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===zr)return r===re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wh||n===ic||n===sc||n===ac)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===zr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class lb extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ya extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cb={type:"move"};class ol{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&u>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ya;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fb=`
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

}`;class hb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ve,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pi({vertexShader:db,fragmentShader:fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new En(new Va(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ub extends Qs{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,f=null,u=null,h=null,g=null;const v=new hb,m=e.getContextAttributes();let p=null,S=null;const x=[],_=[],T=new Jt;let A=null;const C=new hn;C.viewport=new Ee;const L=new hn;L.viewport=new Ee;const M=[C,L],y=new lb;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=x[j];return st===void 0&&(st=new ol,x[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=x[j];return st===void 0&&(st=new ol,x[j]=st),st.getGripSpace()},this.getHand=function(j){let st=x[j];return st===void 0&&(st=new ol,x[j]=st),st.getHandSpace()};function D(j){const st=_.indexOf(j.inputSource);if(st===-1)return;const Et=x[st];Et!==void 0&&(Et.update(j.inputSource,j.frame,c||r),Et.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let j=0;j<x.length;j++){const st=_[j];st!==null&&(_[j]=null,x[j].disconnect(st))}P=null,H=null,v.reset(),t.setRenderTarget(p),h=null,u=null,f=null,s=null,S=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new is(h.framebufferWidth,h.framebufferHeight,{format:Sn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,Et=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Ws:ks,Et=m.stencil?Vs:ns);const Pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:a};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new is(u.textureWidth,u.textureHeight,{format:Sn,type:di,depthTexture:new ou(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(j){for(let st=0;st<j.removed.length;st++){const Et=j.removed[st],lt=_.indexOf(Et);lt>=0&&(_[lt]=null,x[lt].disconnect(Et))}for(let st=0;st<j.added.length;st++){const Et=j.added[st];let lt=_.indexOf(Et);if(lt===-1){for(let It=0;It<x.length;It++)if(It>=_.length){_.push(Et),lt=It;break}else if(_[It]===null){_[It]=Et,lt=It;break}if(lt===-1)break}const Pt=x[lt];Pt&&Pt.connect(Et)}}const W=new F,et=new F;function G(j,st,Et){W.setFromMatrixPosition(st.matrixWorld),et.setFromMatrixPosition(Et.matrixWorld);const lt=W.distanceTo(et),Pt=st.projectionMatrix.elements,It=Et.projectionMatrix.elements,Ht=Pt[14]/(Pt[10]-1),_e=Pt[14]/(Pt[10]+1),Yt=(Pt[9]+1)/Pt[5],Te=(Pt[9]-1)/Pt[5],N=(Pt[8]-1)/Pt[0],on=(It[8]+1)/It[0],Vt=Ht*N,Wt=Ht*on,Ct=lt/(-N+on),de=Ct*-N;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(de),j.translateZ(Ct),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Pt[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Rt=Ht+Ct,R=_e+Ct,b=Vt-de,O=Wt+(lt-de),Z=Yt*_e/R*Rt,tt=Te*_e/R*Rt;j.projectionMatrix.makePerspective(b,O,Z,tt,Rt,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function rt(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let st=j.near,Et=j.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),y.near=L.near=C.near=st,y.far=L.far=C.far=Et,(P!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,H=y.far),C.layers.mask=j.layers.mask|2,L.layers.mask=j.layers.mask|4,y.layers.mask=C.layers.mask|L.layers.mask;const lt=j.parent,Pt=y.cameras;rt(y,lt);for(let It=0;It<Pt.length;It++)rt(Pt[It],lt);Pt.length===2?G(y,C,L):y.projectionMatrix.copy(C.projectionMatrix),ut(j,y,lt)};function ut(j,st,Et){Et===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=rc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let St=null;function zt(j,st){if(d=st.getViewerPose(c||r),g=st,d!==null){const Et=d.views;h!==null&&(t.setRenderTargetFramebuffer(S,h.framebuffer),t.setRenderTarget(S));let lt=!1;Et.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let It=0;It<Et.length;It++){const Ht=Et[It];let _e=null;if(h!==null)_e=h.getViewport(Ht);else{const Te=f.getViewSubImage(u,Ht);_e=Te.viewport,It===0&&(t.setRenderTargetTextures(S,Te.colorTexture,u.ignoreDepthValues?void 0:Te.depthStencilTexture),t.setRenderTarget(S))}let Yt=M[It];Yt===void 0&&(Yt=new hn,Yt.layers.enable(It),Yt.viewport=new Ee,M[It]=Yt),Yt.matrix.fromArray(Ht.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ht.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(_e.x,_e.y,_e.width,_e.height),It===0&&(y.matrix.copy(Yt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(Yt)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const It=f.getDepthInformation(Et[0]);It&&It.isValid&&It.texture&&v.init(t,It,s.renderState)}}for(let Et=0;Et<x.length;Et++){const lt=_[Et],Pt=x[Et];lt!==null&&Pt!==void 0&&Pt.update(lt,st,c||r)}St&&St(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const oe=new au;oe.setAnimationLoop(zt),this.setAnimationLoop=function(j){St=j},this.dispose=function(){}}}const Hi=new An,pb=new Me;function mb(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,nu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),f(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&h(m,p,_)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),x=S.envMap,_=S.envMapRotation;x&&(m.envMap.value=x,Hi.copy(_),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(pb.makeRotationFromEuler(Hi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gb(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const _=x.program;n.uniformBlockBinding(S,_)}function c(S,x){let _=s[S.id];_===void 0&&(g(S),_=d(S),s[S.id]=_,S.addEventListener("dispose",m));const T=x.program;n.updateUBOMapping(S,T);const A=t.render.frame;a[S.id]!==A&&(u(S),a[S.id]=A)}function d(S){const x=f();S.__bindingPointIndex=x;const _=i.createBuffer(),T=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let S=0;S<o;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const x=s[S.id],_=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,C=_.length;A<C;A++){const L=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,y=L.length;M<y;M++){const P=L[M];if(h(P,A,M,T)===!0){const H=P.__offset,D=Array.isArray(P.value)?P.value:[P.value];let z=0;for(let K=0;K<D.length;K++){const W=D[K],et=v(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,H+z,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,z),z+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,x,_,T){const A=S.value,C=x+"_"+_;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const L=T[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return T[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(S){const x=S.uniforms;let _=0;const T=16;for(let C=0,L=x.length;C<L;C++){const M=Array.isArray(x[C])?x[C]:[x[C]];for(let y=0,P=M.length;y<P;y++){const H=M[y],D=Array.isArray(H.value)?H.value:[H.value];for(let z=0,K=D.length;z<K;z++){const W=D[z],et=v(W),G=_%T,rt=G%et.boundary,ut=G+rt;_+=rt,ut!==0&&T-ut<et.storage&&(_+=T-ut),H.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=et.storage}}}const A=_%T;return A>0&&(_+=T-A),S.__size=_,S.__cache={},this}function v(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function m(S){const x=S.target;x.removeEventListener("dispose",m);const _=r.indexOf(x.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);r=[],s={},a={}}return{bind:l,update:c,dispose:p}}class vb{constructor(t={}){const{canvas:e=ag(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=Ai,this.toneMappingExposure=1;const _=this;let T=!1,A=0,C=0,L=null,M=-1,y=null;const P=new Ee,H=new Ee;let D=null;const z=new ne(0);let K=0,W=e.width,et=e.height,G=1,rt=null,ut=null;const St=new Ee(0,0,W,et),zt=new Ee(0,0,W,et);let oe=!1;const j=new Oc;let st=!1,Et=!1;const lt=new Me,Pt=new Me,It=new F,Ht=new Ee,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Te(){return L===null?G:1}let N=n;function on(E,I){return e.getContext(E,I)}try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",dt,!1),N===null){const I="webgl2";if(N=on(I,E),N===null)throw on(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Vt,Wt,Ct,de,Rt,R,b,O,Z,tt,Y,Tt,ct,pt,jt,nt,mt,Lt,Dt,gt,Xt,Ot,le,k;function ot(){Vt=new Mx(N),Vt.init(),Ot=new ob(N,Vt),Wt=new gx(N,Vt,t,Ot),Ct=new sb(N,Vt),Wt.reverseDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),de=new Tx(N),Rt=new Gy,R=new rb(N,Vt,Ct,Rt,Wt,Ot,de),b=new _x(_),O=new bx(_),Z=new Dg(N),le=new px(N,Z),tt=new Sx(N,Z,de,le),Y=new Ax(N,tt,Z,de),Dt=new wx(N,Wt,R),nt=new vx(Rt),Tt=new Hy(_,b,O,Vt,Wt,le,nt),ct=new mb(_,Rt),pt=new Wy,jt=new Zy(Vt),Lt=new ux(_,b,O,Ct,Y,h,l),mt=new nb(_,Y,Wt),k=new gb(N,de,Wt,Ct),gt=new mx(N,Vt,de),Xt=new Ex(N,Vt,de),de.programs=Tt.programs,_.capabilities=Wt,_.extensions=Vt,_.properties=Rt,_.renderLists=pt,_.shadowMap=mt,_.state=Ct,_.info=de}ot();const X=new ub(_,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=Vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(W,et,!1))},this.getSize=function(E){return E.set(W,et)},this.setSize=function(E,I,B=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,et=I,e.width=Math.floor(E*G),e.height=Math.floor(I*G),B===!0&&(e.style.width=E+"px",e.style.height=I+"px"),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(W*G,et*G).floor()},this.setDrawingBufferSize=function(E,I,B){W=E,et=I,G=B,e.width=Math.floor(E*B),e.height=Math.floor(I*B),this.setViewport(0,0,E,I)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,I,B,$){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,I,B,$),Ct.viewport(P.copy(St).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(zt)},this.setScissor=function(E,I,B,$){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,I,B,$),Ct.scissor(H.copy(zt).multiplyScalar(G).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){Ct.setScissorTest(oe=E)},this.setOpaqueSort=function(E){rt=E},this.setTransparentSort=function(E){ut=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(E=!0,I=!0,B=!0){let $=0;if(E){let U=!1;if(L!==null){const it=L.texture.format;U=it===Nc||it===Uc||it===Ic}if(U){const it=L.texture.type,ft=it===di||it===ns||it===Na||it===Vs||it===Dc||it===kc,xt=Lt.getClearColor(),yt=Lt.getClearAlpha(),kt=xt.r,Nt=xt.g,bt=xt.b;ft?(g[0]=kt,g[1]=Nt,g[2]=bt,g[3]=yt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=kt,v[1]=Nt,v[2]=bt,v[3]=yt,N.clearBufferiv(N.COLOR,0,v))}else $|=N.COLOR_BUFFER_BIT}I&&($|=N.DEPTH_BUFFER_BIT),B&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),pt.dispose(),jt.dispose(),Rt.dispose(),b.dispose(),O.dispose(),Y.dispose(),le.dispose(),k.dispose(),Tt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Zc),X.removeEventListener("sessionend",Jc),Ii.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=de.autoReset,I=mt.enabled,B=mt.autoUpdate,$=mt.needsUpdate,U=mt.type;ot(),de.autoReset=E,mt.enabled=I,mt.autoUpdate=B,mt.needsUpdate=$,mt.type=U}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ut(E){const I=E.target;I.removeEventListener("dispose",Ut),Se(I)}function Se(E){Ue(E),Rt.remove(E)}function Ue(E){const I=Rt.get(E).programs;I!==void 0&&(I.forEach(function(B){Tt.releaseProgram(B)}),E.isShaderMaterial&&Tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,B,$,U,it){I===null&&(I=_e);const ft=U.isMesh&&U.matrixWorld.determinant()<0,xt=dp(E,I,B,$,U);Ct.setMaterial($,ft);let yt=B.index,kt=1;if($.wireframe===!0){if(yt=tt.getWireframeAttribute(B),yt===void 0)return;kt=2}const Nt=B.drawRange,bt=B.attributes.position;let Qt=Nt.start*kt,ce=(Nt.start+Nt.count)*kt;it!==null&&(Qt=Math.max(Qt,it.start*kt),ce=Math.min(ce,(it.start+it.count)*kt)),yt!==null?(Qt=Math.max(Qt,0),ce=Math.min(ce,yt.count)):bt!=null&&(Qt=Math.max(Qt,0),ce=Math.min(ce,bt.count));const fe=ce-Qt;if(fe<0||fe===1/0)return;le.setup(U,$,xt,B,yt);let We,ie=gt;if(yt!==null&&(We=Z.get(yt),ie=Xt,ie.setIndex(We)),U.isMesh)$.wireframe===!0?(Ct.setLineWidth($.wireframeLinewidth*Te()),ie.setMode(N.LINES)):ie.setMode(N.TRIANGLES);else if(U.isLine){let wt=$.linewidth;wt===void 0&&(wt=1),Ct.setLineWidth(wt*Te()),U.isLineSegments?ie.setMode(N.LINES):U.isLineLoop?ie.setMode(N.LINE_LOOP):ie.setMode(N.LINE_STRIP)}else U.isPoints?ie.setMode(N.POINTS):U.isSprite&&ie.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ie.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))ie.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const wt=U._multiDrawStarts,Xn=U._multiDrawCounts,se=U._multiDrawCount,gn=yt?Z.get(yt).bytesPerElement:1,os=Rt.get($).currentProgram.getUniforms();for(let Je=0;Je<se;Je++)os.setValue(N,"_gl_DrawID",Je),ie.render(wt[Je]/gn,Xn[Je])}else if(U.isInstancedMesh)ie.renderInstances(Qt,fe,U.count);else if(B.isInstancedBufferGeometry){const wt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Xn=Math.min(B.instanceCount,wt);ie.renderInstances(Qt,fe,Xn)}else ie.render(Qt,fe)};function ae(E,I,B){E.transparent===!0&&E.side===ei&&E.forceSinglePass===!1?(E.side=Ke,E.needsUpdate=!0,Za(E,I,B),E.side=Li,E.needsUpdate=!0,Za(E,I,B),E.side=ei):Za(E,I,B)}this.compile=function(E,I,B=null){B===null&&(B=E),p=jt.get(B),p.init(I),x.push(p),B.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),E!==B&&E.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const $=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const it=U.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){const xt=it[ft];ae(xt,B,U),$.add(xt)}else ae(it,B,U),$.add(it)}),x.pop(),p=null,$},this.compileAsync=function(E,I,B=null){const $=this.compile(E,I,B);return new Promise(U=>{function it(){if($.forEach(function(ft){Rt.get(ft).currentProgram.isReady()&&$.delete(ft)}),$.size===0){U(E);return}setTimeout(it,10)}Vt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let mn=null;function Wn(E){mn&&mn(E)}function Zc(){Ii.stop()}function Jc(){Ii.start()}const Ii=new au;Ii.setAnimationLoop(Wn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(E){mn=E,X.setAnimationLoop(E),E===null?Ii.stop():Ii.start()},X.addEventListener("sessionstart",Zc),X.addEventListener("sessionend",Jc),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(I),I=X.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,I,L),p=jt.get(E,x.length),p.init(I),x.push(p),Pt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),j.setFromProjectionMatrix(Pt),Et=this.localClippingEnabled,st=nt.init(this.clippingPlanes,Et),m=pt.get(E,S.length),m.init(),S.push(m),X.enabled===!0&&X.isPresenting===!0){const it=_.xr.getDepthSensingMesh();it!==null&&Co(it,I,-1/0,_.sortObjects)}Co(E,I,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,ut),Yt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Yt&&Lt.addToRenderList(m,E),this.info.render.frame++,st===!0&&nt.beginShadows();const B=p.state.shadowsArray;mt.render(B,E,I),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,U=m.transmissive;if(p.setupLights(),I.isArrayCamera){const it=I.cameras;if(U.length>0)for(let ft=0,xt=it.length;ft<xt;ft++){const yt=it[ft];td($,U,E,yt)}Yt&&Lt.render(E);for(let ft=0,xt=it.length;ft<xt;ft++){const yt=it[ft];Qc(m,E,yt,yt.viewport)}}else U.length>0&&td($,U,E,I),Yt&&Lt.render(E),Qc(m,E,I);L!==null&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(_,E,I),le.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],st===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Co(E,I,B,$){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){$&&Ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pt);const ft=Y.update(E),xt=E.material;xt.visible&&m.push(E,ft,xt,B,Ht.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const ft=Y.update(E),xt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ht.copy(E.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ht.copy(ft.boundingSphere.center)),Ht.applyMatrix4(E.matrixWorld).applyMatrix4(Pt)),Array.isArray(xt)){const yt=ft.groups;for(let kt=0,Nt=yt.length;kt<Nt;kt++){const bt=yt[kt],Qt=xt[bt.materialIndex];Qt&&Qt.visible&&m.push(E,ft,Qt,B,Ht.z,bt)}}else xt.visible&&m.push(E,ft,xt,B,Ht.z,null)}}const it=E.children;for(let ft=0,xt=it.length;ft<xt;ft++)Co(it[ft],I,B,$)}function Qc(E,I,B,$){const U=E.opaque,it=E.transmissive,ft=E.transparent;p.setupLightsView(B),st===!0&&nt.setGlobalState(_.clippingPlanes,B),$&&Ct.viewport(P.copy($)),U.length>0&&Ka(U,I,B),it.length>0&&Ka(it,I,B),ft.length>0&&Ka(ft,I,B),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function td(E,I,B,$){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new is(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?za:di,minFilter:Ki,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const it=p.state.transmissionRenderTarget[$.id],ft=$.viewport||P;it.setSize(ft.z,ft.w);const xt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(z),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Yt&&Lt.render(B);const yt=_.toneMapping;_.toneMapping=Ai;const kt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),st===!0&&nt.setGlobalState(_.clippingPlanes,$),Ka(E,B,$),R.updateMultisampleRenderTarget(it),R.updateRenderTargetMipmap(it),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let bt=0,Qt=I.length;bt<Qt;bt++){const ce=I[bt],fe=ce.object,We=ce.geometry,ie=ce.material,wt=ce.group;if(ie.side===ei&&fe.layers.test($.layers)){const Xn=ie.side;ie.side=Ke,ie.needsUpdate=!0,ed(fe,B,$,We,ie,wt),ie.side=Xn,ie.needsUpdate=!0,Nt=!0}}Nt===!0&&(R.updateMultisampleRenderTarget(it),R.updateRenderTargetMipmap(it))}_.setRenderTarget(xt),_.setClearColor(z,K),kt!==void 0&&($.viewport=kt),_.toneMapping=yt}function Ka(E,I,B){const $=I.isScene===!0?I.overrideMaterial:null;for(let U=0,it=E.length;U<it;U++){const ft=E[U],xt=ft.object,yt=ft.geometry,kt=$===null?ft.material:$,Nt=ft.group;xt.layers.test(B.layers)&&ed(xt,I,B,yt,kt,Nt)}}function ed(E,I,B,$,U,it){E.onBeforeRender(_,I,B,$,U,it),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(_,I,B,$,E,it),U.transparent===!0&&U.side===ei&&U.forceSinglePass===!1?(U.side=Ke,U.needsUpdate=!0,_.renderBufferDirect(B,I,$,U,E,it),U.side=Li,U.needsUpdate=!0,_.renderBufferDirect(B,I,$,U,E,it),U.side=ei):_.renderBufferDirect(B,I,$,U,E,it),E.onAfterRender(_,I,B,$,U,it)}function Za(E,I,B){I.isScene!==!0&&(I=_e);const $=Rt.get(E),U=p.state.lights,it=p.state.shadowsArray,ft=U.state.version,xt=Tt.getParameters(E,U.state,it,I,B),yt=Tt.getProgramCacheKey(xt);let kt=$.programs;$.environment=E.isMeshStandardMaterial?I.environment:null,$.fog=I.fog,$.envMap=(E.isMeshStandardMaterial?O:b).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",Ut),kt=new Map,$.programs=kt);let Nt=kt.get(yt);if(Nt!==void 0){if($.currentProgram===Nt&&$.lightsStateVersion===ft)return id(E,xt),Nt}else xt.uniforms=Tt.getUniforms(E),E.onBeforeCompile(xt,_),Nt=Tt.acquireProgram(xt,yt),kt.set(yt,Nt),$.uniforms=xt.uniforms;const bt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(bt.clippingPlanes=nt.uniform),id(E,xt),$.needsLights=hp(E),$.lightsStateVersion=ft,$.needsLights&&(bt.ambientLightColor.value=U.state.ambient,bt.lightProbe.value=U.state.probe,bt.directionalLights.value=U.state.directional,bt.directionalLightShadows.value=U.state.directionalShadow,bt.spotLights.value=U.state.spot,bt.spotLightShadows.value=U.state.spotShadow,bt.rectAreaLights.value=U.state.rectArea,bt.ltc_1.value=U.state.rectAreaLTC1,bt.ltc_2.value=U.state.rectAreaLTC2,bt.pointLights.value=U.state.point,bt.pointLightShadows.value=U.state.pointShadow,bt.hemisphereLights.value=U.state.hemi,bt.directionalShadowMap.value=U.state.directionalShadowMap,bt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,bt.spotShadowMap.value=U.state.spotShadowMap,bt.spotLightMatrix.value=U.state.spotLightMatrix,bt.spotLightMap.value=U.state.spotLightMap,bt.pointShadowMap.value=U.state.pointShadowMap,bt.pointShadowMatrix.value=U.state.pointShadowMatrix),$.currentProgram=Nt,$.uniformsList=null,Nt}function nd(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=Gr.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function id(E,I){const B=Rt.get(E);B.outputColorSpace=I.outputColorSpace,B.batching=I.batching,B.batchingColor=I.batchingColor,B.instancing=I.instancing,B.instancingColor=I.instancingColor,B.instancingMorph=I.instancingMorph,B.skinning=I.skinning,B.morphTargets=I.morphTargets,B.morphNormals=I.morphNormals,B.morphColors=I.morphColors,B.morphTargetsCount=I.morphTargetsCount,B.numClippingPlanes=I.numClippingPlanes,B.numIntersection=I.numClipIntersection,B.vertexAlphas=I.vertexAlphas,B.vertexTangents=I.vertexTangents,B.toneMapping=I.toneMapping}function dp(E,I,B,$,U){I.isScene!==!0&&(I=_e),R.resetTextureUnits();const it=I.fog,ft=$.isMeshStandardMaterial?I.environment:null,xt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Js,yt=($.isMeshStandardMaterial?O:b).get($.envMap||ft),kt=$.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Nt=!!B.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),bt=!!B.morphAttributes.position,Qt=!!B.morphAttributes.normal,ce=!!B.morphAttributes.color;let fe=Ai;$.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(fe=_.toneMapping);const We=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=We!==void 0?We.length:0,wt=Rt.get($),Xn=p.state.lights;if(st===!0&&(Et===!0||E!==y)){const ln=E===y&&$.id===M;nt.setState($,E,ln)}let se=!1;$.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Xn.state.version||wt.outputColorSpace!==xt||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==yt||$.fog===!0&&wt.fog!==it||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==nt.numPlanes||wt.numIntersection!==nt.numIntersection)||wt.vertexAlphas!==kt||wt.vertexTangents!==Nt||wt.morphTargets!==bt||wt.morphNormals!==Qt||wt.morphColors!==ce||wt.toneMapping!==fe||wt.morphTargetsCount!==ie)&&(se=!0):(se=!0,wt.__version=$.version);let gn=wt.currentProgram;se===!0&&(gn=Za($,I,U));let os=!1,Je=!1,aa=!1;const he=gn.getUniforms(),Rn=wt.uniforms;if(Ct.useProgram(gn.program)&&(os=!0,Je=!0,aa=!0),$.id!==M&&(M=$.id,Je=!0),os||y!==E){Ct.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),og(lt),lg(lt),he.setValue(N,"projectionMatrix",lt)):he.setValue(N,"projectionMatrix",E.projectionMatrix),he.setValue(N,"viewMatrix",E.matrixWorldInverse);const fi=he.map.cameraPosition;fi!==void 0&&fi.setValue(N,It.setFromMatrixPosition(E.matrixWorld)),Wt.logarithmicDepthBuffer&&he.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&he.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Je=!0,aa=!0)}if(U.isSkinnedMesh){he.setOptional(N,U,"bindMatrix"),he.setOptional(N,U,"bindMatrixInverse");const ln=U.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),he.setValue(N,"boneTexture",ln.boneTexture,R))}U.isBatchedMesh&&(he.setOptional(N,U,"batchingTexture"),he.setValue(N,"batchingTexture",U._matricesTexture,R),he.setOptional(N,U,"batchingIdTexture"),he.setValue(N,"batchingIdTexture",U._indirectTexture,R),he.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&he.setValue(N,"batchingColorTexture",U._colorsTexture,R));const ra=B.morphAttributes;if((ra.position!==void 0||ra.normal!==void 0||ra.color!==void 0)&&Dt.update(U,B,gn),(Je||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,he.setValue(N,"receiveShadow",U.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Rn.envMap.value=yt,Rn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&I.environment!==null&&(Rn.envMapIntensity.value=I.environmentIntensity),Je&&(he.setValue(N,"toneMappingExposure",_.toneMappingExposure),wt.needsLights&&fp(Rn,aa),it&&$.fog===!0&&ct.refreshFogUniforms(Rn,it),ct.refreshMaterialUniforms(Rn,$,G,et,p.state.transmissionRenderTarget[E.id]),Gr.upload(N,nd(wt),Rn,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Gr.upload(N,nd(wt),Rn,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&he.setValue(N,"center",U.center),he.setValue(N,"modelViewMatrix",U.modelViewMatrix),he.setValue(N,"normalMatrix",U.normalMatrix),he.setValue(N,"modelMatrix",U.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const ln=$.uniformsGroups;for(let fi=0,hi=ln.length;fi<hi;fi++){const sd=ln[fi];k.update(sd,gn),k.bind(sd,gn)}}return gn}function fp(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function hp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,I,B){Rt.get(E.texture).__webglTexture=I,Rt.get(E.depthTexture).__webglTexture=B;const $=Rt.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=B===void 0,$.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,I){const B=Rt.get(E);B.__webglFramebuffer=I,B.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(E,I=0,B=0){L=E,A=I,C=B;let $=!0,U=null,it=!1,ft=!1;if(E){const yt=Rt.get(E);if(yt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(yt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(yt.__hasExternalTextures)R.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const bt=E.depthTexture;if(yt.__boundDepthTexture!==bt){if(bt!==null&&Rt.has(bt)&&(E.width!==bt.image.width||E.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(ft=!0);const Nt=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[I])?U=Nt[I][B]:U=Nt[I],it=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?U=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?U=Nt[B]:U=Nt,P.copy(E.viewport),H.copy(E.scissor),D=E.scissorTest}else P.copy(St).multiplyScalar(G).floor(),H.copy(zt).multiplyScalar(G).floor(),D=oe;if(Ct.bindFramebuffer(N.FRAMEBUFFER,U)&&$&&Ct.drawBuffers(E,U),Ct.viewport(P),Ct.scissor(H),Ct.setScissorTest(D),it){const yt=Rt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,yt.__webglTexture,B)}else if(ft){const yt=Rt.get(E.texture),kt=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.__webglTexture,B||0,kt)}M=-1},this.readRenderTargetPixels=function(E,I,B,$,U,it,ft){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ft!==void 0&&(xt=xt[ft]),xt){Ct.bindFramebuffer(N.FRAMEBUFFER,xt);try{const yt=E.texture,kt=yt.format,Nt=yt.type;if(!Wt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-$&&B>=0&&B<=E.height-U&&N.readPixels(I,B,$,U,Ot.convert(kt),Ot.convert(Nt),it)}finally{const yt=L!==null?Rt.get(L).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(E,I,B,$,U,it,ft){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ft!==void 0&&(xt=xt[ft]),xt){const yt=E.texture,kt=yt.format,Nt=yt.type;if(!Wt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=E.width-$&&B>=0&&B<=E.height-U){Ct.bindFramebuffer(N.FRAMEBUFFER,xt);const bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.bufferData(N.PIXEL_PACK_BUFFER,it.byteLength,N.STREAM_READ),N.readPixels(I,B,$,U,Ot.convert(kt),Ot.convert(Nt),0);const Qt=L!==null?Rt.get(L).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Qt);const ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await rg(N,ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,it),N.deleteBuffer(bt),N.deleteSync(ce),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,I=null,B=0){E.isTexture!==!0&&(_a("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,E=arguments[1]);const $=Math.pow(2,-B),U=Math.floor(E.image.width*$),it=Math.floor(E.image.height*$),ft=I!==null?I.x:0,xt=I!==null?I.y:0;R.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,B,0,0,ft,xt,U,it),Ct.unbindTexture()},this.copyTextureToTexture=function(E,I,B=null,$=null,U=0){E.isTexture!==!0&&(_a("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],I=arguments[2],U=arguments[3]||0,B=null);let it,ft,xt,yt,kt,Nt,bt,Qt,ce;const fe=E.isCompressedTexture?E.mipmaps[U]:E.image;B!==null?(it=B.max.x-B.min.x,ft=B.max.y-B.min.y,xt=B.isBox3?B.max.z-B.min.z:1,yt=B.min.x,kt=B.min.y,Nt=B.isBox3?B.min.z:0):(it=fe.width,ft=fe.height,xt=fe.depth||1,yt=0,kt=0,Nt=0),$!==null?(bt=$.x,Qt=$.y,ce=$.z):(bt=0,Qt=0,ce=0);const We=Ot.convert(I.format),ie=Ot.convert(I.type);let wt;I.isData3DTexture?(R.setTexture3D(I,0),wt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(R.setTexture2DArray(I,0),wt=N.TEXTURE_2D_ARRAY):(R.setTexture2D(I,0),wt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const Xn=N.getParameter(N.UNPACK_ROW_LENGTH),se=N.getParameter(N.UNPACK_IMAGE_HEIGHT),gn=N.getParameter(N.UNPACK_SKIP_PIXELS),os=N.getParameter(N.UNPACK_SKIP_ROWS),Je=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,fe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,yt),N.pixelStorei(N.UNPACK_SKIP_ROWS,kt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Nt);const aa=E.isDataArrayTexture||E.isData3DTexture,he=I.isDataArrayTexture||I.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Rn=Rt.get(E),ra=Rt.get(I),ln=Rt.get(Rn.__renderTarget),fi=Rt.get(ra.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,ln.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let hi=0;hi<xt;hi++)aa&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(E).__webglTexture,U,Nt+hi),E.isDepthTexture?(he&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(I).__webglTexture,U,ce+hi),N.blitFramebuffer(yt,kt,it,ft,bt,Qt,it,ft,N.DEPTH_BUFFER_BIT,N.NEAREST)):he?N.copyTexSubImage3D(wt,U,bt,Qt,ce+hi,yt,kt,it,ft):N.copyTexSubImage2D(wt,U,bt,Qt,ce+hi,yt,kt,it,ft);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else he?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(wt,U,bt,Qt,ce,it,ft,xt,We,ie,fe.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(wt,U,bt,Qt,ce,it,ft,xt,We,fe.data):N.texSubImage3D(wt,U,bt,Qt,ce,it,ft,xt,We,ie,fe):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,bt,Qt,it,ft,We,ie,fe.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,bt,Qt,fe.width,fe.height,We,fe.data):N.texSubImage2D(N.TEXTURE_2D,U,bt,Qt,it,ft,We,ie,fe);N.pixelStorei(N.UNPACK_ROW_LENGTH,Xn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,se),N.pixelStorei(N.UNPACK_SKIP_PIXELS,gn),N.pixelStorei(N.UNPACK_SKIP_ROWS,os),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Je),U===0&&I.generateMipmaps&&N.generateMipmap(wt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(E,I,B=null,$=null,U=0){return E.isTexture!==!0&&(_a("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,$=arguments[1]||null,E=arguments[2],I=arguments[3],U=arguments[4]||0),_a('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,I,B,$,U)},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,Ct.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class _b extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class hu extends ta{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const so=new F,ao=new F,Mf=new Me,ma=new Zh,Er=new Mo,ll=new F,Sf=new F;class xb extends Ie{constructor(t=new Vn,e=new hu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)so.fromBufferAttribute(e,s-1),ao.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=so.distanceTo(ao);t.setAttribute("lineDistance",new rn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),Er.radius+=a,t.ray.intersectsSphere(Er)===!1)return;Mf.copy(s).invert(),ma.copy(t.ray).applyMatrix4(Mf);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const h=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=c){const p=d.getX(v),S=d.getX(v+1),x=Tr(this,t,ma,l,p,S);x&&e.push(x)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(h),p=Tr(this,t,ma,l,v,m);p&&e.push(p)}}else{const h=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=c){const p=Tr(this,t,ma,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Tr(this,t,ma,l,g-1,h);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Tr(i,t,e,n,s,a){const r=i.geometry.attributes.position;if(so.fromBufferAttribute(r,s),ao.fromBufferAttribute(r,a),e.distanceSqToSegment(so,ao,ll,Sf)>n)return;ll.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ll);if(!(l<t.near||l>t.far))return{distance:l,point:Sf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ef=new F,Tf=new F;class yb extends xb{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)Ef.fromBufferAttribute(e,s),Tf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ef.distanceTo(Tf);t.setAttribute("lineDistance",new rn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bb extends Ve{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ia extends Vn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),c(n),d(),this.setAttribute("position",new rn(a,3)),this.setAttribute("normal",new rn(a.slice(),3)),this.setAttribute("uv",new rn(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const x=new F,_=new F,T=new F;for(let A=0;A<e.length;A+=3)h(e[A+0],x),h(e[A+1],_),h(e[A+2],T),l(x,_,T,S)}function l(S,x,_,T){const A=T+1,C=[];for(let L=0;L<=A;L++){C[L]=[];const M=S.clone().lerp(_,L/A),y=x.clone().lerp(_,L/A),P=A-L;for(let H=0;H<=P;H++)H===0&&L===A?C[L][H]=M:C[L][H]=M.clone().lerp(y,H/P)}for(let L=0;L<A;L++)for(let M=0;M<2*(A-L)-1;M++){const y=Math.floor(M/2);M%2===0?(u(C[L][y+1]),u(C[L+1][y]),u(C[L][y])):(u(C[L][y+1]),u(C[L+1][y+1]),u(C[L+1][y]))}}function c(S){const x=new F;for(let _=0;_<a.length;_+=3)x.x=a[_+0],x.y=a[_+1],x.z=a[_+2],x.normalize().multiplyScalar(S),a[_+0]=x.x,a[_+1]=x.y,a[_+2]=x.z}function d(){const S=new F;for(let x=0;x<a.length;x+=3){S.x=a[x+0],S.y=a[x+1],S.z=a[x+2];const _=m(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;r.push(_,1-T)}g(),f()}function f(){for(let S=0;S<r.length;S+=6){const x=r[S+0],_=r[S+2],T=r[S+4],A=Math.max(x,_,T),C=Math.min(x,_,T);A>.9&&C<.1&&(x<.2&&(r[S+0]+=1),_<.2&&(r[S+2]+=1),T<.2&&(r[S+4]+=1))}}function u(S){a.push(S.x,S.y,S.z)}function h(S,x){const _=S*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){const S=new F,x=new F,_=new F,T=new F,A=new Jt,C=new Jt,L=new Jt;for(let M=0,y=0;M<a.length;M+=9,y+=6){S.set(a[M+0],a[M+1],a[M+2]),x.set(a[M+3],a[M+4],a[M+5]),_.set(a[M+6],a[M+7],a[M+8]),A.set(r[y+0],r[y+1]),C.set(r[y+2],r[y+3]),L.set(r[y+4],r[y+5]),T.copy(S).add(x).add(_).divideScalar(3);const P=m(T);v(A,y+0,S,P),v(C,y+2,x,P),v(L,y+4,_,P)}}function v(S,x,_,T){T<0&&S.x===1&&(r[x]=S.x-1),_.x===0&&_.z===0&&(r[x]=T/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.vertices,t.indices,t.radius,t.details)}}class $c extends ia{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $c(t.radius,t.detail)}}const wr=new F,Ar=new F,cl=new F,Rr=new un;class Mb extends Vn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),a=Math.cos(Hr*e),r=t.getIndex(),o=t.getAttribute("position"),l=r?r.count:o.count,c=[0,0,0],d=["a","b","c"],f=new Array(3),u={},h=[];for(let g=0;g<l;g+=3){r?(c[0]=r.getX(g),c[1]=r.getX(g+1),c[2]=r.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:p}=Rr;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Rr.getNormal(cl),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let S=0;S<3;S++){const x=(S+1)%3,_=f[S],T=f[x],A=Rr[d[S]],C=Rr[d[x]],L=`${_}_${T}`,M=`${T}_${_}`;M in u&&u[M]?(cl.dot(u[M].normal)<=a&&(h.push(A.x,A.y,A.z),h.push(C.x,C.y,C.z)),u[M]=null):L in u||(u[L]={index0:c[S],index1:c[x],normal:cl.clone()})}}for(const g in u)if(u[g]){const{index0:v,index1:m}=u[g];wr.fromBufferAttribute(o,v),Ar.fromBufferAttribute(o,m),h.push(wr.x,wr.y,wr.z),h.push(Ar.x,Ar.y,Ar.z)}this.setAttribute("position",new rn(h,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class zc extends ia{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zc(t.radius,t.detail)}}class Hc extends ia{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hc(t.radius,t.detail)}}class Gc extends ia{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gc(t.radius,t.detail)}}class Sb extends ta{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uu extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const dl=new Me,wf=new F,Af=new F;class Eb{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oc,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Af),e.updateMatrixWorld(),dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Tb extends Eb{constructor(){super(new ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rf extends uu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Tb}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class wb extends uu{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);const Cf={4:8367754,6:6000111,8:10775528,12:15766858,20:15253818};function Ab(i){switch(i){case 4:return new Gc(1.15);case 6:return new ea(1.25,1.25,1.25);case 8:return new Hc(1.1);case 12:return new $c(1.05);default:return new zc(1.08)}}function Rb(i){const e=(i.index?i.toNonIndexed():i).getAttribute("position"),n=[],s=new F,a=new F,r=new F;for(let o=0;o<e.count;o+=3){s.fromBufferAttribute(e,o),a.fromBufferAttribute(e,o+1),r.fromBufferAttribute(e,o+2);const l=new F().subVectors(r,a).cross(new F().subVectors(s,a)).normalize();let c=n.find(d=>d.normal.dot(l)>.995);c||(c={normal:l,verts:[]},n.push(c)),c.verts.push(s.clone(),a.clone(),r.clone())}return n.map(o=>{const l=[];for(const u of o.verts)l.some(h=>h.distanceToSquared(u)<1e-6)||l.push(u);const c=l.reduce((u,h)=>u.add(h),new F).divideScalar(l.length),d=Math.min(...l.map(u=>u.distanceTo(c)));return{normal:o.normal.dot(c)<0?o.normal.clone().negate():o.normal,center:c,size:d}})}function Cb(i,t){const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d");n.fillStyle="#ffffff",n.font=`900 ${t>=12?60:72}px sans-serif`,n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(0,0,0,0.55)",n.shadowBlur=6,n.fillText(String(i),64,66),(i===6||i===9)&&n.fillRect(44,100,40,6);const s=new bb(e);return s.anisotropy=4,s}function Lb(i,t){const e=Ab(i),n=new ya,s=new Sb({color:t,flatShading:!0,roughness:.45,metalness:.1});n.add(new En(e,s)),n.add(new yb(new Mb(e),new hu({color:16777215,transparent:!0,opacity:.55})));const a=Rb(e).slice(0,i),r=[];return a.forEach((o,l)=>{const c=new En(new Va(o.size*1.25,o.size*1.25),new Fc({map:Cb(l+1,i),transparent:!0,depthWrite:!1}));c.position.copy(o.center).addScaledVector(o.normal,.01);const d=Math.abs(o.normal.y)>.9?new F(0,0,1):new F(0,1,0),f=d.clone().sub(o.normal.clone().multiplyScalar(d.dot(o.normal))).normalize();c.up.copy(f),c.lookAt(c.position.clone().add(o.normal)),n.add(c),r.push({normal:o.normal.clone(),up:f})}),{group:n,faces:r}}function Pb(i){const t=new F(0,0,1),e=new zn().setFromUnitVectors(i.normal,t),n=i.up.clone().applyQuaternion(e),s=Math.atan2(n.x,n.y),a=new zn().setFromAxisAngle(t,s);return new zn().setFromEuler(new An(-.38,.32,0)).multiply(a.multiply(e))}const Db=i=>1-Math.pow(1-i,3);class kb{constructor(t=96){V(this,"canvas");V(this,"renderer",null);V(this,"scene",new _b);V(this,"camera",new hn(32,1,.1,50));V(this,"model",null);V(this,"modelKey","");V(this,"snaps",new Map);V(this,"target",new zn);V(this,"spinAxis",new F(1,0,0));V(this,"spinTotal",0);V(this,"rollKey",-1);this.canvas=document.createElement("canvas"),this.canvas.className="die3d",this.canvas.width=this.canvas.height=t*Math.min(2,window.devicePixelRatio||1),this.canvas.style.width=this.canvas.style.height=`${t}px`;try{this.renderer=new vb({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(1)}catch{this.renderer=null}this.camera.position.set(0,0,5),this.scene.add(new wb(16777215,.75));const e=new Rf(16777215,1.6);e.position.set(2,3,4),this.scene.add(e);const n=new Rf(16769184,.6);n.position.set(-3,-1,2),this.scene.add(n)}get ok(){return!!this.renderer}ensureModel(t,e){const n=`${t}:${e}`;this.modelKey===n&&this.model||(this.model&&this.scene.remove(this.model.group),this.model=Lb(t,e),this.modelKey=n,this.scene.add(this.model.group))}prepare(t,e,n,s){this.ensureModel(t,s);const a=this.model.faces[Math.max(0,Math.min(t-1,e-1))];this.target=Pb(a),this.spinAxis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),this.spinTotal=Math.PI*(5+Math.random()*3),this.rollKey=n}drawRolling(t,e,n,s,a=Cf[t]){if(!this.renderer)return;n!==this.rollKey&&this.prepare(t,e,n,a);const r=Db(Math.min(1,s)),o=new zn().setFromAxisAngle(this.spinAxis,this.spinTotal*(1-r)),l=this.model.group;l.quaternion.copy(this.target).multiply(o);const c=Math.abs(Math.sin(s*Math.PI*3.2))*(1-s)*.9;l.position.set(0,c-.1,0);const d=1+(1-r)*.08;l.scale.setScalar(d),this.renderer.render(this.scene,this.camera)}drawResult(t,e,n,s=Cf[t]){if(!this.renderer)return;n!==this.rollKey&&this.prepare(t,e,n,s);const a=this.model.group;a.quaternion.copy(this.target),a.position.set(0,-.1,0),a.scale.setScalar(1),this.renderer.render(this.scene,this.camera)}snapshot(t,e,n){const s=Math.max(1,Math.min(t,e)),a=`${t}:${s}:${n}`,r=this.snaps.get(a);if(r)return r;if(!this.renderer)return"";this.rollKey=-1,this.drawResult(t,s,-2-this.snaps.size,n);const o=this.canvas.toDataURL("image/png");return this.snaps.set(a,o),this.rollKey=-1,o}}const Ib=28,Ub=520,Nb=decodeURIComponent(location.hash.slice(1));let Q=Da.get(Nb)??Ci[0],ri=Q.cat,ro="",_t=ss(Q),Wa=!1,Vc=!1,pu=!0,Us=null;const lc=()=>Wa||Vc;let qs="",Wc=!1,Fb=0,Oe;function ba(i){return!!ve[i]}function Ma(i){return i.key.replace(/@attack$/,"")}function Lf(i){return{file:"",...i.defaults??{}}}function ss(i){const t=ve[i.key],e={meta:t?{...Lf(i),...t}:Lf(i),img:null,font:null,src:null,upload:null,dirty:!1},n=si(t);if(n)if(e.src=n,i.kind==="font")mu(e,n);else{const s=new Image;s.onload=()=>{e.img=s,_t===e&&ke()},s.src=n}return e}function mu(i,t){const e=`RDPreview${++Fb}`;new FontFace(e,`url(${t})`).load().then(s=>{document.fonts.add(s),i.font=e,_t===i&&ke()}).catch(()=>an("글꼴을 읽지 못했어요. 파일이 깨졌는지 확인해 주세요",!0))}function gu(i,t){const e=Math.floor(i.naturalWidth/t),n=i.naturalHeight,s=document.createElement("canvas");s.width=e,s.height=n;const a=s.getContext("2d");a.drawImage(i,0,0);const r=a.getImageData(0,0,e,n).data;for(let o=n-1;o>=0;o--)for(let l=0;l<e;l++)if(r[(o*e+l)*4+3]>24)return Math.min(1,(o+1)/n);return .95}function Ob(i){const t=i.naturalWidth,e=i.naturalHeight;return t>e&&t%e===0?t/e:Math.max(1,Math.round(t/e))}function Pf(i){const t=(i.name.split(".").pop()??"").toLowerCase(),e=Q.kind==="font"?["ttf","otf","woff","woff2"]:Q.kind==="sheet"?["png","webp","gif"]:["png","webp","gif","svg","jpg","jpeg"];if(!e.includes(t)){an(`이 칸에는 ${e.join(" · ").toUpperCase()} 파일만 넣을 수 있어요`,!0);return}const n=new FileReader;n.onload=()=>{const s=String(n.result);if(_t.upload={data:s.split(",")[1],ext:t,name:i.name},_t.src=s,_t.dirty=!0,Q.kind==="font"){mu(_t,s),an(`${i.name} 글꼴을 불러왔어요`),ke();return}const a=new Image;a.onload=()=>{if(_t.img=a,Q.kind==="sheet"){const r=Ob(a);_t.meta={..._t.meta,frames:r},Q.anchor==="foot"&&(_t.meta.foot=gu(a,r)),an(`${i.name} · ${a.naturalWidth}×${a.naturalHeight} · 프레임 ${r}장으로 나눴어요`)}else an(`${i.name} · ${a.naturalWidth}×${a.naturalHeight}`);ke()},a.src=s},n.readAsDataURL(i)}async function vu(i,t){const e=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),n=await e.json().catch(()=>({}));if(!e.ok)throw new Error(n.error??e.statusText)}async function Bb(){if(_t.src){if(!Wa){const i=Oe.querySelector('[data-act="save"]');i&&(i.disabled=!0,i.textContent="올리는 중…");try{const{file:t,v:e,url:n,asset:s,...a}=_t.meta,r=_t.upload,o=r?await(await fetch(`data:application/octet-stream;base64,${r.data}`)).blob():null;await _m(Q.key,a,r&&o?{blob:o,ext:r.ext,name:r.name}:null),an(`${Q.name} 저장했어요. 이 링크의 게임에 바로 반영돼요`),_t=ss(Q),ke()}catch(t){an(`저장하지 못했어요: ${_u(t)}`,!0),ke()}return}try{const{file:i,v:t,url:e,asset:n,...s}=_t.meta;await vu("/__assets/save",{slot:Q.key,meta:s,image:_t.upload?{data:_t.upload.data,ext:_t.upload.ext}:null}),sessionStorage.setItem("asset-tool-toast",`${Q.name} 저장했어요. 게임에 바로 반영돼요`),setTimeout(()=>location.reload(),500)}catch(i){an(`저장하지 못했어요: ${i instanceof Error?i.message:i}`,!0)}}}async function $b(){if(confirm(`${Q.name}: 교체한 것을 빼고 기본으로 돌릴까요?`)){if(!Wa){try{await ym(Q.key),an(`${Q.name} 기본으로 돌렸어요`),_t=ss(Q),ke()}catch(i){an(`되돌리지 못했어요: ${_u(i)}`,!0)}return}try{await vu("/__assets/reset",{slot:Q.key}),sessionStorage.setItem("asset-tool-toast",`${Q.name} 기본으로 돌렸어요`),setTimeout(()=>location.reload(),500)}catch(i){an(`되돌리지 못했어요: ${i instanceof Error?i.message:i}`,!0)}}}function zb(){const i=Q.unit,t=i?Ls(i.side,i.id):null;if(!t){an("기본 그림을 아직 못 불러왔어요. 잠시 뒤 다시 눌러 주세요",!0);return}const e=document.createElement("canvas");e.width=128,e.height=128,e.getContext("2d").drawImage(t,0,0,128,128);const n=document.createElement("a");n.href=e.toDataURL("image/png"),n.download=`${Q.key.replace(/[:@]/g,"_")}_template.png`,n.click()}function _u(i){return i instanceof Error?i.message:i&&typeof i=="object"&&"message"in i?String(i.message):String(i)}let Df=0;function an(i,t=!1){qs=i,Wc=t,clearTimeout(Df),Df=window.setTimeout(()=>{qs="",kf()},3800),kf()}function kf(){const i=document.getElementById("toast");i&&(i.textContent=qs,i.classList.toggle("show",!!qs),i.classList.toggle("bad",Wc))}function If(i){if(i.unit){const n=i.unit;return n.side==="ally"?ci(n.id,pe.find(s=>s.id===n.id).kind):Jr(n.id)}const t=ve[i.key],e=si(t);return t&&e?i.kind==="font"?`<span class="at-glyph font" style="font-family:'RDList-${i.key.replace(/\W/g,"")}'">가A</span>`:i.kind==="sheet"?`<span class="at-sheetthumb" style="background-image:url('${e}');background-size:${(t.frames??1)*100}% 100%"></span>`:`<img class="at-imgthumb ${i.cat==="bg"?"cover":""}" src="${e}" alt="">`:`<span class="at-glyph">${i.glyph??"·"}</span>`}function Hb(){const i=ro.trim();return Ci.filter(t=>t.cat===ri&&!t.key.endsWith("@attack")&&(!i||t.name.includes(i)||t.key.includes(i)||t.where.includes(i)))}function Gb(i){const t=Ci.filter(e=>e.cat===i);return`${t.filter(e=>ba(e.key)).length}/${t.length}`}function ke(){if(!Oe)return;const i=cd.find(r=>r.id===ri),t=Hb(),e=ba(Q.key),n=!!_t.src,s=(r,o)=>`${o?`<div class="at-list-h">${o}</div>`:""}${r.map(l=>{const c=Da.get(`${l.key}@attack`),d=(ba(l.key)?1:0)+(c&&ba(c.key)?1:0);return`<button class="at-slot ${Ma(Q)===l.key?"on":""}" data-slot="${l.key}">
          <span class="at-thumb">${If(l)}</span>
          <span class="at-sn"><b>${l.name}</b><small>${l.where}</small></span>
          ${d?`<em class="at-badge custom">교체${c?` ${d}/2`:"됨"}</em>`:'<em class="at-badge">기본</em>'}
        </button>`}).join("")}`,a=ri==="character"?s(t.filter(r=>{var o;return((o=r.unit)==null?void 0:o.side)==="ally"}),"⚔️ 용병")+s(t.filter(r=>{var o;return((o=r.unit)==null?void 0:o.side)==="enemy"}),"👾 몬스터"):s(t);Oe.innerHTML=`
  <header class="at-head">
    <div class="at-title">🎨 에셋 교체 <span>RoopDice</span></div>
    <nav class="at-cats">${cd.map(r=>`<button class="${r.id===ri?"on":""}" data-cat="${r.id}"><span>${r.icon}</span>${r.name}<i>${Gb(r.id)}</i></button>`).join("")}</nav>
    ${Us?'<button class="at-link" data-act="close">← 게임으로</button>':'<a class="at-link" href="/" target="_blank">게임 열기 ↗</a>'}
  </header>
  ${pu||lc()?"":'<div class="at-warn">이 화면에서는 미리보기만 돼요. 저장은 공유 링크의 편집자이거나 내 컴퓨터의 개발 서버(npm run tool)에서 할 수 있어요.</div>'}
  ${!Wa&&Vc?'<div class="at-note">🌐 웹 모드: 저장한 파일은 이 공유 링크에 보관되고, 링크로 게임을 여는 모두에게 바로 반영돼요. 내 컴퓨터 프로젝트 폴더에는 들어가지 않아요.</div>':""}
  <div class="at-body">
    <aside class="at-side">
      <p class="at-catdesc">${i.icon} ${i.desc}</p>
      <input class="at-search" id="search" placeholder="이름으로 찾기" value="${ro.replace(/"/g,"&quot;")}" />
      <div class="at-list">${a||'<p class="muted">찾는 칸이 없어요</p>'}</div>
    </aside>
    <main class="at-main">
      <div class="at-slot-head">
        <span class="at-thumb big">${If(Da.get(Ma(Q)))}</span>
        <div class="at-sh-txt">
          <h2>${Q.name} <small>${Q.key}</small></h2>
          <p>${Q.where}${Q.hint?` · <span class="hint">${Q.hint}</span>`:""}</p>
        </div>
        <span class="at-state ${e?"custom":""}">${e?`교체됨 · ${ve[Q.key].file}`:"기본 사용 중"}</span>
      </div>
      ${Q.unit?`<div class="at-seg">${[Q.unit?Ma(Q):Q.key,`${Ma(Q)}@attack`].map((r,o)=>`<button class="${Q.key===r?"on":""}" data-slot="${r}">${o===0?"🚶 걷기":"⚔️ 공격"}${ba(r)?" ✓":""}</button>`).join("")}</div>`:""}

      <label class="at-drop" id="drop">
        <input type="file" accept="${om[Q.kind]}" id="file" hidden />
        <span class="at-drop-ico">⬆️</span>
        <b>${n?"다른 파일로 바꾸기":Vb()}</b>
        <small>${Wb()}</small>
        ${_t.upload?`<span class="at-file">📄 ${_t.upload.name} <i>저장 전</i></span>`:""}
      </label>

      ${n?qb():Xb()}

      <div class="at-actions">
        ${e?'<button class="ghost danger" data-act="reset">기본으로 되돌리기</button>':""}
        ${Q.unit?'<button class="ghost" data-act="template">기본 그림 틀 받기</button>':""}
        ${_t.dirty?'<button class="ghost" data-act="cancel">바꾼 것 취소</button>':""}
        <button class="primary" data-act="save" ${_t.dirty&&n&&lc()?"":"disabled"}>${_t.dirty?"💾 저장하고 게임에 반영":e?"저장됨":"파일을 넣어 주세요"}</button>
      </div>
    </main>
  </div>
  <div class="at-toast ${qs?"show":""} ${Wc?"bad":""}" id="toast">${qs}</div>`,i1(),xu()}function Vb(){return Q.kind==="font"?"글꼴 파일을 끌어다 놓거나 눌러서 고르기":Q.kind==="sheet"?"스프라이트 시트를 끌어다 놓거나 눌러서 고르기":"그림을 끌어다 놓거나 눌러서 고르기"}function Wb(){return Q.kind==="font"?"TTF · OTF · WOFF · WOFF2":Q.kind==="sheet"?"PNG · WEBP · GIF · 프레임을 가로로 나란히 (예: 128×128 네 장 → 512×128) · 프레임 1장이면 그냥 그림 한 장":Q.cat==="icon"?"PNG · SVG · WEBP · 정사각형 · 투명 배경":"PNG · SVG · WEBP · JPG"}function Xb(){return`<section class="at-card at-empty">${Q.unit?"<p>지금은 기본 그림을 쓰고 있어요. 크기를 맞추려면 아래 <b>기본 그림 틀 받기</b>로 128×128 틀을 받아 그 위에 그려 보세요.</p>":"<p>지금은 기본 모습을 쓰고 있어요. 파일을 넣으면 여기서 미리 보고 저장할 수 있어요.</p>"}</section>`}function qb(){return Q.kind==="font"?t1():Q.kind==="sheet"?Yb():Q.cat==="icon"?Kb():Q.key==="ui:panel"||Q.key==="ui:button"?Zb():Q.key.startsWith("ui:emblem")?Jb():Q.cat==="bg"?Qb():""}function Yb(){const i=_t.meta,t=Q.unit?Q.unit.side==="ally"?"용병은 오른쪽(→)으로 걸어요":"몬스터는 왼쪽(←)으로 걸어요":"",e=Q.cat==="fx";return`
  <section class="at-card">
    <h3>프레임 나누기 <small>${Q.anchor==="foot"?"빨간 선이 땅(발바닥)이에요":"노란 십자가 가운데(기준점)예요"}</small></h3>
    <canvas id="frames" class="at-frames"></canvas>
    <div class="at-controls">
      ${e1("frames","프레임 수",i.frames??1,1,64,"장")}
      ${Ns("fps",e?"재생 속도":"움직임 속도",i.fps??8,1,30,1,"프레임/초")}
      ${Q.anchor==="foot"?Ns("foot","발 위치",Math.round((i.foot??.95)*100),5,100,1,"%",'<button class="mini" data-act="auto-foot">자동</button>'):""}
      ${Ns("scale","크기",Math.round((i.scale??1)*100),10,300,5,"%")}
      ${e?"":`<label class="at-check"><input type="checkbox" data-k="flip" ${i.flip?"checked":""}/> 좌우 뒤집기 <small>${t}</small></label>`}
      <label class="at-check"><input type="checkbox" data-k="pixel" ${i.pixel!==!1?"checked":""}/> 픽셀아트 (확대해도 선명하게)</label>
    </div>
  </section>
  <div class="at-previews ${Q.unit&&!Q.key.endsWith("@attack")?"":"one"}">
    <section class="at-card grow">
      <h3>${jb()}</h3>
      <canvas id="stage" class="at-stage ${Q.cat==="fx"&&/merge|roll|upgrade/.test(Q.key)?"ui":""}"></canvas>
    </section>
    ${Q.unit&&!Q.key.endsWith("@attack")?`<section class="at-card"><h3>카드 미리보기</h3><div class="at-cardprev"><span class="at-thumb card" id="cardprev"></span><b>${Q.unit?Da.get(Ma(Q)).name:""}</b></div></section>`:""}
  </div>`}function jb(){return Q.unit?Q.key.endsWith("@attack")?"전투 미리보기 <small>공격 → 잠깐 쉼 → 공격을 반복해요</small>":"전투 미리보기 <small>왼쪽 흐린 그림이 기본 그림 크기예요</small>":Q.key==="base:walk"?"전투 미리보기 <small>본진은 걸을 때만 프레임이 넘어가요</small>":Q.cat==="fx"?"재생 미리보기 <small>한 번 재생하고 잠깐 쉬었다 다시 보여 줘요</small>":"반복 재생 미리보기"}function Kb(){const i=_t.src,t=(Q.chars??[]).join(" "),e=`<img class="ico" src="${i}" alt="">`;return`
  <section class="at-card">
    <h3>화면 미리보기 <small>게임에서 ${t} 이모지가 모두 이 그림으로 바뀌어요</small></h3>
    <div class="at-icon-rows">
      <div class="at-icon-row dark"><span style="font-size:12px">${e} 작은 글씨 120</span><span style="font-size:16px">${e} 보통 글씨 120</span><span style="font-size:24px">${e} 큰 글씨</span><span style="font-size:40px">${e}</span></div>
      <div class="at-icon-row light"><span style="font-size:12px">${e} 작은 글씨 120</span><span style="font-size:16px">${e} 보통 글씨 120</span><span style="font-size:24px">${e} 큰 글씨</span><span style="font-size:40px">${e}</span></div>
    </div>
  </section>`}function Zb(){const i=_t.meta;return`
  <section class="at-card">
    <h3>9칸 나누기 <small>모서리는 그대로, 가운데·변만 늘어나요. 점선이 자르는 선이에요</small></h3>
    <canvas id="slice" class="at-frames"></canvas>
    <div class="at-controls">
      ${Ns("slice","모서리 자르기",i.slice??24,1,200,1,"px")}
      ${Ns("border","화면 테두리 두께",i.border??12,1,64,1,"px")}
    </div>
  </section>
  <section class="at-card">
    <h3>화면 미리보기</h3>
    <div class="at-ui-prev" id="uiprev">
      ${Q.key==="ui:panel"?'<div class="rd-sample panel"><b>목표 달성!</b><p>목표보다 12m 더 나아갔어요</p><div class="rd-sample-row"><span>기본 보상</span><b>+10</b></div></div><div class="rd-sample panel small"><b>스테이지 3</b><p>초원</p></div>':'<button class="rd-sample btn">캠프로 →</button><button class="rd-sample btn wide">스테이지 2 · 초원으로 이동 →</button>'}
    </div>
  </section>`}function Jb(){return`
  <section class="at-card">
    <h3>결과 팝업 미리보기</h3>
    <div class="at-result"><img src="${_t.src}" alt=""><b>${Q.key.endsWith("fail")?"목표 미달":Q.key.endsWith("boss")?"보스 격파!":"목표 달성!"}</b><p>스테이지 3 · 초원</p></div>
  </section>`}function Qb(){const i=_t.meta;return Q.key==="bg:camp"?`
  <section class="at-card">
    <h3>캠프 미리보기 <small>화면을 꽉 채우게 가운데 기준으로 잘려요</small></h3>
    <div class="at-camp-prev"><img src="${_t.src}" alt="">${i.props!==!1?'<span class="cp-fire">🔥</span><span class="cp-tag" style="left:20%;top:52%">⛺ 막사</span><span class="cp-tag" style="left:70%;top:76%">⚒ 대장간</span><span class="cp-tag" style="left:80%;top:56%">🧳 짐수레</span>':""}</div>
    <div class="at-controls one"><label class="at-check"><input type="checkbox" data-k="props" ${i.props!==!1?"checked":""}/> 그 위에 모닥불·용병·장소 그림도 그리기 <small>끄면 배경 그림만 보여요 (장소 이름표는 그대로)</small></label></div>
  </section>`:`
  <section class="at-card">
    <h3>전투 미리보기 <small>높이에 맞춰 가로로 이어 붙여요 · 점선이 땅 높이(아래 38px)</small></h3>
    <canvas id="stage" class="at-stage bg"></canvas>
    <div class="at-controls">${Ns("parallax","흐르는 속도",Math.round((i.parallax??.5)*100),0,100,5,"%")}</div>
  </section>`}function t1(){const i=_t.font?`'${_t.font}'`:"inherit";return`
  <section class="at-card">
    <h3>글꼴 미리보기 ${_t.font?"":"<small>불러오는 중…</small>"}</h3>
    <div class="at-font" style="font-family:${i}">
      <p style="font-size:34px">RoopDice 원정대</p>
      <p style="font-size:22px">목표 달성! 🪙 +24 · 스테이지 7</p>
      <p style="font-size:15px">주사위를 굴려 격자에 놓고, 용병을 불러 원정을 떠나요. 0123456789</p>
      <p style="font-size:12px">작은 글씨: 공격 간격 1.20초 · 이동 속도 2.2 · 사거리 6m</p>
    </div>
  </section>`}function e1(i,t,e,n,s,a){return`<label class="at-ctl"><span>${t}</span><span class="at-num"><button class="mini" data-step="${i}" data-d="-1">−</button><input type="number" data-k="${i}" value="${e}" min="${n}" max="${s}" step="1"/><button class="mini" data-step="${i}" data-d="1">+</button></span><i>${a}</i></label>`}function Ns(i,t,e,n,s,a,r,o=""){return`<label class="at-ctl"><span>${t}</span><input type="range" data-k="${i}" data-unit="${r}" value="${e}" min="${n}" max="${s}" step="${a}"/><b id="v-${i}">${e}${r}</b>${o}</label>`}const n1=new Set(["foot","scale","parallax"]);function Uf(i,t){const e=_t.meta;typeof t=="boolean"?e[i]=t:i==="frames"?e[i]=Math.max(1,Math.min(64,Math.round(t)||1)):e[i]=n1.has(i)?t/100:t,_t.dirty=!0}function Nf(i){i!==Q.key&&(_t.dirty&&!confirm("저장하지 않은 변경이 있어요. 버리고 넘어갈까요?")||(Q=Da.get(i),ri=Q.cat,history.replaceState(null,"",`#${encodeURIComponent(Q.key)}`),_t=ss(Q),ke()))}function i1(){Oe.querySelectorAll("[data-cat]").forEach(n=>n.addEventListener("click",()=>{const s=n.dataset.cat;if(s===ri)return;const a=Ci.find(r=>r.cat===s);ri=s,ro="",Nf(a.key),Q.cat!==s&&(ri=Q.cat,ke())})),Oe.querySelectorAll("[data-slot]").forEach(n=>n.addEventListener("click",()=>Nf(n.dataset.slot)));const i=Oe.querySelector("#search");i.addEventListener("input",()=>{ro=i.value;const n=i.selectionStart;ke();const s=Oe.querySelector("#search");s.focus(),s.setSelectionRange(n,n)});const t=Oe.querySelector("#file");t.addEventListener("change",()=>{var n;return((n=t.files)==null?void 0:n[0])&&Pf(t.files[0])});const e=Oe.querySelector("#drop");e.addEventListener("dragover",n=>{n.preventDefault(),e.classList.add("over")}),e.addEventListener("dragleave",()=>e.classList.remove("over")),e.addEventListener("drop",n=>{var a,r;n.preventDefault(),e.classList.remove("over");const s=(r=(a=n.dataTransfer)==null?void 0:a.files)==null?void 0:r[0];s&&Pf(s)}),Oe.querySelectorAll("input[data-k]").forEach(n=>{const s=n.dataset.k;n.addEventListener(n.type==="range"?"input":"change",()=>{if(Uf(s,n.type==="checkbox"?n.checked:Number(n.value)),n.type==="range"){const a=document.getElementById(`v-${s}`);a&&(a.textContent=`${n.value}${n.dataset.unit??""}`),s1(),xu()}else ke()})}),Oe.querySelectorAll("[data-step]").forEach(n=>n.addEventListener("click",s=>{s.preventDefault(),Uf(n.dataset.step,(_t.meta.frames??1)+Number(n.dataset.d)),ke()})),Oe.querySelectorAll("[data-act]").forEach(n=>n.addEventListener("click",s=>{s.preventDefault();const a=n.dataset.act;a==="close"&&(Us==null||Us()),a==="save"&&Bb(),a==="reset"&&$b(),a==="template"&&zb(),a==="cancel"&&(_t=ss(Q),ke()),a==="auto-foot"&&_t.img&&(_t.meta.foot=gu(_t.img,_t.meta.frames??1),_t.dirty=!0,ke())}))}function s1(){const i=Oe.querySelector('[data-act="save"]');i&&lc()&&_t.src&&(i.disabled=!1,i.textContent="💾 저장하고 게임에 반영")}function xu(){const i=_t.meta,t=document.getElementById("cardprev");if(t&&_t.src&&Q.unit){const n=Q.unit.side==="ally"?pe.find(r=>r.id===Q.unit.id).kind:"",s={melee:"#3b4766,#26304a",ranged:"#2f5a48,#1e3a30",magic:"#4f3a73,#2f2450",support:"#6a5326,#43341a"},a=Q.unit.side==="ally"?`radial-gradient(circle at 50% 35%, ${s[n]??s.melee})`:"linear-gradient(#3a2430,#3a2430)";t.innerHTML=`<span class="portrait sheet-portrait ${i.pixel!==!1?"pixel":""}" style="background-image:url('${_t.src}'),${a};background-size:${(i.frames??1)*100}% 100%,cover"></span>`}const e=document.getElementById("uiprev");e&&_t.src&&e.querySelectorAll(".rd-sample").forEach(n=>{n.style.borderStyle="solid",n.style.borderColor="transparent",n.style.borderWidth=`${i.border??12}px`,n.style.borderImage=`url('${_t.src}') ${i.slice??24} fill / ${i.border??12}px stretch`,n.style.background="none"})}function Xc(i){const t=Math.min(2,devicePixelRatio||1),e=i.clientWidth,n=i.clientHeight;(i.width!==Math.round(e*t)||i.height!==Math.round(n*t))&&(i.width=Math.round(e*t),i.height=Math.round(n*t));const s=i.getContext("2d");return s.setTransform(t,0,0,t,0,0),s}function yu(i,t,e,n,s){for(let a=0;a<s;a+=10)for(let r=0;r<n;r+=10)i.fillStyle=(r+a)/10%2?"#2a2c3e":"#33364a",i.fillRect(t+r,e+a,Math.min(10,n-r),Math.min(10,s-a))}function bu(i){const t=_t.meta,e=Math.max(1,t.frames??1),n=t.fps??8;if(Q.cat==="fx"||Q.key.endsWith("@attack")){const s=e/n,a=s+.6,r=i%a;return r<s?Math.floor(r*n):-1}return Math.floor(i*n)%e}function a1(i){const t=document.getElementById("frames"),e=_t.img;if(!t||!e)return;const n=_t.meta,s=Math.max(1,n.frames??1);t.style.height=`${Math.min(220,Math.max(90,t.clientWidth*(e.naturalHeight/e.naturalWidth)))}px`;const a=Xc(t),r=t.clientWidth,o=t.clientHeight;a.clearRect(0,0,r,o);const l=Math.min(r/e.naturalWidth,o/e.naturalHeight),c=e.naturalWidth*l,d=e.naturalHeight*l,f=(r-c)/2,u=(o-d)/2;yu(a,f,u,c,d),a.imageSmoothingEnabled=n.pixel===!1,a.drawImage(e,f,u,c,d);const h=c/s,g=bu(i);a.font="bold 11px sans-serif";for(let v=0;v<s;v++){const m=v===g;a.strokeStyle=m?"#ffd34d":"rgba(255,255,255,0.35)",a.lineWidth=m?2:1,a.strokeRect(f+v*h+.5,u+.5,h-1,d-1),s<=24&&(a.fillStyle=m?"#ffd34d":"rgba(255,255,255,0.6)",a.fillText(String(v+1),f+v*h+4,u+12))}if(Q.anchor==="foot")a.strokeStyle="#ff5a5a",a.setLineDash([5,4]),a.beginPath(),a.moveTo(f,u+d*(n.foot??.95)),a.lineTo(f+c,u+d*(n.foot??.95)),a.stroke(),a.setLineDash([]);else{a.strokeStyle="#ffd34d";for(let v=0;v<s;v++){const m=f+v*h+h/2,p=u+d/2;a.beginPath(),a.moveTo(m-6,p),a.lineTo(m+6,p),a.moveTo(m,p-6),a.lineTo(m,p+6),a.stroke()}}}function r1(){const i=document.getElementById("slice"),t=_t.img;if(!i||!t)return;const e=_t.meta,n=Xc(i),s=i.clientWidth,a=i.clientHeight;n.clearRect(0,0,s,a);const r=Math.min(s/t.naturalWidth,a/t.naturalHeight,4),o=t.naturalWidth*r,l=t.naturalHeight*r,c=(s-o)/2,d=(a-l)/2;yu(n,c,d,o,l),n.drawImage(t,c,d,o,l);const f=(e.slice??24)*r;n.strokeStyle="#ffd34d",n.setLineDash([4,3]),n.beginPath();for(const u of[c+f,c+o-f])n.moveTo(u,d),n.lineTo(u,d+l);for(const u of[d+f,d+l-f])n.moveTo(c,u),n.lineTo(c+o,u);n.stroke(),n.setLineDash([])}function o1(i,t,e,n){const s=i.createLinearGradient(0,0,0,e);s.addColorStop(0,"#7ec8ff"),s.addColorStop(1,"#cfeaff"),i.fillStyle=s,i.fillRect(0,0,t,e),i.fillStyle="#6cc46a",i.fillRect(0,n,t,e-n),i.fillStyle="#4ea24e",i.fillRect(0,n,t,4)}function l1(i){const t=document.getElementById("stage"),e=_t.img;if(!t||!e)return;const n=_t.meta,s=Xc(t),a=t.clientWidth,r=t.clientHeight;if(s.imageSmoothingEnabled=!0,Q.cat==="bg"){const m=e.naturalWidth*(r/e.naturalHeight),p=(i*60*(n.parallax??.5)%m+m)%m;for(let x=-p;x<a;x+=m)s.drawImage(e,x,0,m+1,r);s.strokeStyle="rgba(255,255,255,0.8)",s.setLineDash([6,5]),s.beginPath(),s.moveTo(0,r-38),s.lineTo(a,r-38),s.stroke(),s.setLineDash([]);const S=Ls("ally","knight");S&&s.drawImage(S,a*.3-30,r-38-57,60,60);return}const o=t.classList.contains("ui"),l=r-34;if(o){s.fillStyle="#1d1f30",s.fillRect(0,0,a,r),s.fillStyle="#2b2e45";for(let m=0;m<4;m++)s.fillRect(a/2-110+m*56,r/2-24,50,50)}else Q.key==="anim:stone"?(s.fillStyle="#1d1f30",s.fillRect(0,0,a,r)):o1(s,a,r,l);const c=Math.max(1,n.frames??1),d=e.naturalWidth/c,f=e.naturalHeight,u=bu(i),h=(m,p,S,x,_=!1)=>{if(u<0)return;const T=S*(d/f);s.imageSmoothingEnabled=n.pixel===!1,s.save(),s.translate(m,x==="foot"?p-S*(n.foot??.95):p-S/2),_!==!!n.flip&&s.scale(-1,1),s.drawImage(e,u*d,0,d,f,-T/2,0,T,S),s.restore(),s.imageSmoothingEnabled=!0},g=(m,p)=>{s.fillStyle=o||Q.key==="anim:stone"?"rgba(255,255,255,0.6)":"rgba(0,0,0,0.55)",s.font="bold 11px sans-serif",s.textAlign="center",s.fillText(m,p,r-10),s.textAlign="left"};if(Q.unit){const p=Ub/Ib*2,S=Math.max(16*2,Q.unit.size*p*1.25),x=Q.unit.side==="ally"?1:-1;s.fillStyle="rgba(0,0,0,0.12)";for(let T=-40;T<a+40;T+=40){const A=((T-x*i*40)%(a+80)+a+80)%(a+80)-40;s.fillRect(A,l+12,14,3)}const _=Ls(Q.unit.side,Q.unit.id);if(_){const T=S*(Q.unit.boss?1.5:1.75);s.globalAlpha=.35,s.drawImage(_,a*.28-T/2,l-T*.95,T,T),s.globalAlpha=1,g("기본",a*.28)}h(a*.64,l,S*1.7*(n.scale??1),"foot"),g(`새 그림  ${x>0?"→":"←"} 진행 방향`,a*.64);return}if(Q.key==="base:walk"){h(a*.45,l+2,96*2*(n.scale??1),"foot"),g("본진 (2배 확대) →",a*.45);return}if(Q.key==="anim:chest"){h(a*.5,l,26*3*(n.scale??1),"foot"),g("전리품 상자 (3배 확대)",a*.5);return}if(Q.key==="anim:stone"){h(a*.5,r/2,22*4*(n.scale??1),"center"),g("마석 (4배 확대)",a*.5);return}const v={"fx:hit":44,"fx:kill":60,"fx:explode":110,"fx:heal":50,"fx:volley":80,"fx:loot":70};if(o)h(a/2,r/2,130*(n.scale??1),"center");else{const m=Ls("enemy","slime");m&&s.drawImage(m,a/2-25,l-47,50,50);const p=v[Q.key]??60;h(a/2,l-p*.45,p*(n.scale??1),"center")}g(o?"화면 연출 (실제 크기)":"전투 화면 (실제 크기) · 슬라임 옆",a/2)}function c1(i){const t=i/1e3;a1(t),l1(t),r1(),cc&&requestAnimationFrame(cc)}function d1(i,t={}){Oe=i,Oe.classList.add("at-root"),Us=t.onClose??null,Us&&(Q=Ci[0],ri=Q.cat,_t=ss(Q));for(const a of Ci){if(a.kind!=="font")continue;const r=si(ve[a.key]);if(!r)continue;new FontFace(`RDList-${a.key.replace(/\W/g,"")}`,`url(${r})`).load().then(l=>document.fonts.add(l)).catch(()=>{})}ke(),fetch("/__assets").then(a=>a.ok&&(a.headers.get("content-type")??"").includes("json")).catch(()=>!1).then(async a=>{Wa=a,a||(Zs(),Vc=await gm()),pu=!1,_t.dirty||(_t=ss(Q)),ke()});const n=sessionStorage.getItem("asset-tool-toast");n&&(sessionStorage.removeItem("asset-tool-toast"),setTimeout(()=>an(n),50)),setTimeout(()=>{_t.dirty||ke()},400);const s=a=>{Oe.isConnected&&c1(a)};requestAnimationFrame(s),cc=s}let cc=null;const Mu="roopdice.tutSeen";function f1(){try{return new Set(JSON.parse(localStorage.getItem(Mu)??"[]"))}catch{return new Set}}const Fa=f1();function Su(){try{localStorage.setItem(Mu,JSON.stringify([...Fa]))}catch{}}function Ms(i){return Fa.has(i)}function h1(){Fa.clear(),Su()}let Vr=null;function oo(){return Vr!==null}function u1(i){if(!i)return null;for(const t of Array.isArray(i)?i:[i])for(const e of document.querySelectorAll(t)){const n=e.getBoundingClientRect();if(n.width>0&&n.height>0)return e}return null}function Wi(i,t,e,n=!1){if(!n&&Fa.has(i)||Vr||!t.length)return!1;Vr=i,Fa.add(i),Su();const s=document.createElement("div");s.className="tut-root",s.innerHTML='<div class="tut-hole"></div><div class="tut-bubble" role="dialog" aria-live="polite"></div>',document.body.appendChild(s);const a=s.querySelector(".tut-hole"),r=s.querySelector(".tut-bubble");let o=0;const l=()=>{var x;const h=t[o],g=((x=h.rect)==null?void 0:x.call(h))??null,v=g?null:u1(h.target),m=window.innerWidth,p=window.innerHeight,S=6;if(g||v){const _=g??v.getBoundingClientRect(),T=Math.max(4,_.left-S),A=Math.max(4,_.top-S),C=Math.min(m-8,_.right+S)-T,L=Math.min(p-8,_.bottom+S)-A;Object.assign(a.style,{left:`${T}px`,top:`${A}px`,width:`${C}px`,height:`${L}px`,opacity:"1"}),a.classList.remove("none");const M=Math.min(360,m-24);r.style.width=`${M}px`;const y=r.offsetHeight||160;let P=Math.min(m-M-12,Math.max(12,_.left+_.width/2-M/2)),H;_.bottom+S+12+y<p?H=_.bottom+S+12:_.top-S-12-y>0?H=_.top-S-12-y:_.right+S+12+M<m?(P=_.right+S+12,H=Math.min(p-y-12,Math.max(12,_.top+_.height/2-y/2))):_.left-S-12-M>0?(P=_.left-S-12-M,H=Math.min(p-y-12,Math.max(12,_.top+_.height/2-y/2))):H=Math.max(12,p-y-16),Object.assign(r.style,{left:`${P}px`,top:`${H}px`})}else{Object.assign(a.style,{left:`${m/2}px`,top:`${p/2}px`,width:"0px",height:"0px"}),a.classList.add("none");const _=Math.min(420,m-24);r.style.width=`${_}px`;const T=r.offsetHeight||160;Object.assign(r.style,{left:`${(m-_)/2}px`,top:`${Math.max(12,(p-T)/2)}px`})}},c=()=>{const h=t[o],g=o===t.length-1,v=t.map((m,p)=>`<i class="${p===o?"on":p<o?"done":""}"></i>`).join("");r.innerHTML=`
      <div class="tut-title">${h.title}</div>
      <div class="tut-body">${h.body}</div>
      <div class="tut-foot">
        <span class="tut-dots">${v}</span>
        ${g?"":'<button class="tut-skip" data-tut="skip">건너뛰기</button>'}
        ${o>0?'<button class="tut-prev" data-tut="prev">← 이전</button>':""}
        <button class="tut-next primary" data-tut="next">${g?"알겠어요!":"다음 →"}</button>
      </div>`,l(),requestAnimationFrame(l)},d=()=>{s.remove(),window.removeEventListener("resize",l),window.removeEventListener("keydown",u,!0),Vr=null},f=h=>{if(o+h>=t.length)return d();o=Math.max(0,o+h),c()},u=h=>{h.stopImmediatePropagation(),h.preventDefault(),h.key==="Enter"||h.key==="ArrowRight"||h.key===" "?f(1):h.key==="ArrowLeft"?f(-1):h.key==="Escape"&&d()};return s.addEventListener("click",h=>{h.stopPropagation();const g=h.target.closest("[data-tut]");if(!g)return;const v=g.dataset.tut;v==="next"?f(1):v==="prev"?f(-1):v==="skip"&&d()}),s.addEventListener("contextmenu",h=>{h.preventDefault(),h.stopPropagation()}),window.addEventListener("resize",l),window.addEventListener("keydown",u,!0),c(),!0}let ue=56;const be=4;let qt=ue+be;const p1=()=>window.innerHeight<=760?150:200;function Eu(i,t=q.grid.h){const e=document.getElementById("grid-panel"),n=((e==null?void 0:e.clientWidth)??400)-28,s=e==null?void 0:e.querySelector(".grid-wrap");if(window.innerWidth>=700&&e&&s&&s.clientHeight>0){const c=getComputedStyle(s),d=s.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom),f=Math.floor((d-(t-1)*be)/t),u=s.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),h=Math.floor((u-(i-1)*be)/i);ue=Math.max(22,Math.min(72,h,f)),qt=ue+be;return}let a=Math.min(56,Math.floor((n-(i-1)*be)/i));const r=document.querySelector(".layout"),o=document.querySelector(".battle-panel"),l=document.querySelector(".grid-holder");if(r&&o&&l&&r.clientHeight>0&&!o.querySelector(".stage-overlay.show")){const c=r.scrollHeight-o.offsetHeight-l.offsetHeight,d=r.clientHeight-c-p1();a=Math.min(a,Math.floor((d-(t-1)*be)/t))}ue=Math.max(34,a),qt=ue+be}const Tu="roopdice.lastDeck";function m1(){try{const i=JSON.parse(localStorage.getItem(Tu)??"null");return Array.isArray(i)?i:null}catch{return null}}function g1(i){try{localStorage.setItem(Tu,JSON.stringify(i))}catch{}}const lo="roopdice.meta",v1="roopdice.keepMeta";function Ys(){return!0}function _1(){if(Ys())try{const i=localStorage.getItem(lo);return i?JSON.parse(i):void 0}catch{return}}let co="";function wu(){if(!w||!Ys())return;const i=JSON.stringify(w.meta());if(i!==co){co=i;try{localStorage.setItem(lo,i)}catch{}}}function Au(){const i=new m0(Date.now(),_1());i.deferKillExp=!0;const t=m1();return t&&i.isValidDeck(t)&&(i.deck=t),i.beginAtCamp(),i}let w=Au(),q=w.game,$t=null,Gt=null,me=null,Pn=null,Xa="mouse",we=null;function qa(i){const t=i.reduce((a,r)=>a+r[0],0)/i.length,e=i.reduce((a,r)=>a+r[1],0)/i.length;let n=i[0],s=1/0;for(const a of i){const r=(a[0]-t)**2+(a[1]-e)**2;r<s-1e-9&&(s=r,n=a)}return n}let ye=!1,oi=1,fo=!1,Ru=1,Be=!1,li=!1,ho=-1,Cr=0,Ff=0,Of=0,Bf=-1,Wr=0,Xr=0,Lr=!1,uo=0,$f=0,Ei=!1,qr=0;const x1=!1,Cu="roopdice.assist",Mn=(()=>{const i={roll:!0,place:!1};try{return x1?{...i,...JSON.parse(localStorage.getItem(Cu)??"{}"),place:!1}:{roll:!1,place:!1}}catch{return i}})();let fl=0,Pr=0;function Lu(){try{localStorage.setItem(Cu,JSON.stringify(Mn))}catch{}}let dc=null,Zi=!1,Xi=!1;const y1={1:6000111,2:5230987,3:15766858,4:10775528},po=i=>y1[Math.min(4,Math.max(1,i))],pn=i=>`#${po(i).toString(16).padStart(6,"0")}`,qc=document.getElementById("app");pm(document.body);let Pu=!1;Zs();mm(()=>{typeof At=="function"&&At()});qc.innerHTML=`
  <header class="topbar"><div class="topbar-info" id="topbar"></div><button id="asset-btn" class="asset-btn" data-act="asset-tool" hidden data-tip="에셋 교체 툴 (편집 권한이 있을 때만)">🎨</button><button id="give-up" class="give-up" data-act="give-up" data-tip="원정 포기 · 3초 안에 한 번 더 누르면 새 원정">🏳</button></header>
  <main class="layout">
    <div class="panel battle-panel">
      <div class="battle-head" id="battle-head"></div>
      <div class="stage">
        <canvas id="battle" class="battle-canvas"></canvas>
        <div id="wave-slot" class="wave-slot"></div>
        <div id="prep-banner" class="prep-banner"></div>
      </div>
      <div class="battle-ctrl">
        <button data-speed="pause" id="pause-btn" data-tip="일시정지 / 계속 (Space)">⏸</button>
        <button data-act="speed-cycle" id="speed-btn" data-tip="게임 속도: 누를 때마다 1 → 2 → 4배속">⏩ ×1</button>
      </div>
    </div>
    <div class="panel grid-panel" id="grid-panel">
      <div class="dice-sec" id="dice-panel"></div>
      <h3>격자 <span id="grid-used" class="muted small"></span><span id="streak-mini" class="streak-mini"></span><span class="h3-btns"><button class="icon-btn" data-act="merge-info" title="강화 확률과 규칙">?</button><button id="clear-grid" class="clear-grid" data-act="clear-grid" data-tip="격자 비우기 · 3초 안에 한 번 더 누르면 놓인 주사위를 모두 버려요">🗑</button></span></h3>
      <div id="grid-sum" class="grid-sum"></div>
      <div id="fever-hud" class="fever-hud"></div>
      <div class="grid-wrap"><div class="grid-holder"><div id="grid" class="grid"></div><div id="grid-fx" class="grid-fx"></div></div></div>
      <div id="grid-actions" class="grid-actions"></div>
    </div>
    <div class="panel" id="merc-panel"></div>
  </main>
  <div id="stage-overlay" class="stage-overlay"></div>
  <button id="fs-btn" class="fs-btn" aria-label="전체화면" data-tip="전체화면 (F11 또는 다시 눌러 나가기)"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path class="fs-in" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path class="fs-out" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  
  <div id="merge-modal" class="modal">
    <div class="modal-box">
      <h3>강화 정보 <button class="icon-btn close" data-act="close-modal">✕</button></h3>
      <div class="merge-row">
        <div class="dial-wrap">
          <div class="dial" id="dial"><div class="needle" id="needle"></div><div class="dial-hub"></div></div>
          <div class="cast-track" id="cast-track"><i id="cast-fill"></i><span id="cast-label">강화 대기</span></div>
          <div id="dial-caption" class="dial-caption">최근 판정이 여기 보여요</div>
        </div>
        <div class="merge-side" id="merge-side"></div>
      </div>
      <div class="size-legend">색 = 칸 수 (같은 색끼리 합쳐요)
        <span><i style="background:${pn(1)}"></i>1칸</span><span><i style="background:${pn(2)}"></i>2칸</span><span><i style="background:${pn(3)}"></i>3칸</span><span><i style="background:${pn(4)}"></i>4칸</span></div>
      <p class="small muted how">① 강화할 주사위(대상)를 누르고 → ② 반짝이는 재료를 누르고 → ③ 재료 위 <b>⚒ 강화</b>(또는 재료를 한 번 더). 대상은 모양·위치를 유지하고 눈금이 더해져요.</p>
      <div id="log"></div>
    </div>
  </div>
  <div id="debug-modal" class="modal">
    <div class="modal-box">
      <h3>디버그 <span class="muted small">수치 테스트용</span> <button class="icon-btn close" data-act="close-modal">✕</button></h3>
      <div id="debug"></div>
    </div>
  </div>
  <div id="camp" class="camp-screen">
    <div class="camp-top" id="camp-top"></div>
    <div class="camp-stage"><canvas id="camp-canvas" class="camp-canvas"></canvas><div id="camp-stats" class="camp-stats"></div><div id="camp-spots" class="camp-spots"></div></div>
    <div class="camp-bottom" id="camp-bottom"></div>
  </div>
  <div id="camp-sheet" class="modal"><div class="modal-box" id="camp-sheet-box"></div></div>
  <button class="pause-pill" data-speed="pause">⏸ 일시정지 중 · <b>▶ 계속</b></button>
  <div id="fullscreen" class="fullscreen"></div>
  <button id="tut-help" class="tut-help" data-tip="이 화면 도움말 (튜토리얼 다시 보기)" aria-label="도움말">?</button>
  <div id="toast" class="toast"></div>
  <div id="fever-fx" class="fever-fx">피버 룰렛!</div>
  <div id="roulette" class="roulette"></div>
  <div id="dayfx" class="dayfx"></div>
`;const Mt=i=>document.getElementById(i);{const i=document.getElementById("fs-btn"),t=document.documentElement,e=document,n=()=>!!(document.fullscreenElement??e.webkitFullscreenElement),s=!!(t.requestFullscreen??t.webkitRequestFullscreen)&&(document.fullscreenEnabled??!0);i&&!s&&i.remove();const a=()=>i==null?void 0:i.classList.toggle("on",n());document.addEventListener("fullscreenchange",a),document.addEventListener("webkitfullscreenchange",a),i==null||i.addEventListener("click",async r=>{var o,l,c,d;r.stopPropagation();try{n()?await(((o=document.exitFullscreen)==null?void 0:o.call(document))??((l=e.webkitExitFullscreen)==null?void 0:l.call(e))):await(((c=t.requestFullscreen)==null?void 0:c.call(t))??((d=t.webkitRequestFullscreen)==null?void 0:d.call(t)))}catch{Zt("이 화면에서는 전체화면을 쓸 수 없어요 (브라우저에서 F11을 눌러 보세요)","info")}a(),setTimeout(()=>At(),200)})}var ch;(ch=document.getElementById("tut-help"))==null||ch.addEventListener("click",i=>{i.stopPropagation();const t=$u();t&&Wi(t.id,t.steps,void 0,!0),zu()});const zf=new zm(Mt("battle")),xi=new kb(88);function b1(){const i=document.getElementById("give-up");if(!i)return;const t=w.phase!=="deck"&&w.phase!=="over"&&w.phase!=="victory",e=performance.now()<Wr;i.style.display=t?"":"none",i.classList.toggle("armed",e),i.textContent=e?"한 번 더 누르면 포기":"🏳 포기"}function Eo(){b1();const i=w.battle;Math.max(0,$s-w.time);const t=Ge(w.day);t||Math.min(100,i.progress/w.target*100);const e=Array.from({length:xo},(s,a)=>`<span class="flag ${a<w.flags?"on":""} ${a===ho?"breaking":""}">${a<w.flags||a===ho?"❤":"♡"}</span>`).join(""),n=q.feverLeft();document.body.classList.toggle("fever",n>0),Mt("topbar").innerHTML=`
    <div class="day">스테이지 ${w.day} <span class="muted">· ${qe[as(w.day)].icon} ${Ba(w.day)}${t?' · <b class="badc">보스</b>':""}</span></div>
    <div class="flags" title="목숨: 목표를 못 채우면 하나씩 잃어요">${e}</div>
    <div class="coins" data-tip="코인: 원정이 끝나도 남아요 · 캠프에서 영구 업그레이드에 써요">🪙 <b>${w.coins}</b>${w.phase==="march"&&w.overshootBonus>0?` <span class="pending-coins">+${w.overshootBonus}</span>`:""}</div>
    ${rp({mark:vc})}
  `,fc(),E1(n)}const M1={melee:"⚔️",ranged:"🏹",magic:"✨",support:"💚"},Qn=document.createElement("div");Qn.className="rd-tip";document.body.appendChild(Qn);let mo=null,Yr=null;function Du(i){const t=(i==null?void 0:i.closest("[data-tip],[data-tip-html],[title]"))??null;return!t||t.classList.contains("st-ico")||t.closest(".at-root")?null:(t.hasAttribute("title")&&(!t.dataset.tip&&!t.dataset.tipHtml&&(t.dataset.tip=t.getAttribute("title")??""),t.removeAttribute("title")),t.dataset.tip||t.dataset.tipHtml?t:null)}function To(i){if(mo=i,!i){Qn.classList.remove("show");return}i.dataset.tipHtml?Qn.innerHTML=i.dataset.tipHtml:Qn.textContent=i.dataset.tip??"",Qn.classList.add("show");const t=i.getBoundingClientRect(),e=Qn.offsetWidth,n=Qn.offsetHeight;let s=t.left+t.width/2-e/2;s=Math.max(6,Math.min(window.innerWidth-e-6,s));let a=t.top-n-8;a<6&&(a=t.bottom+8),Qn.style.transform=`translate(${Math.round(s)}px, ${Math.round(a)}px)`}document.addEventListener("mouseover",i=>{const t=Du(i.target);t!==mo&&To(t)});document.addEventListener("mousemove",i=>{Yr={x:i.clientX,y:i.clientY}});document.addEventListener("mouseleave",()=>To(null));document.addEventListener("pointerdown",()=>To(null));function S1(){if(!mo||mo.isConnected)return;const i=Yr?document.elementFromPoint(Yr.x,Yr.y):null;To(Du(i))}let Dr="",Ta=0;function fc(){const i=document.getElementById("prep-banner");if(!i)return;const t=w.phase==="march"&&w.prep;if(i.classList.toggle("show",t),!t){Dr&&(Dr="",i.innerHTML="");return}const e=q.unconfirmed+(q.pending?1:0)+(q.rolling?1:0),n=w.waitingCount,s=w.day,a=Ge(s),r=a?Fn[Ks[Gn(s)].boss]:null,l=[...uh(s)].sort((u,h)=>h[1]-u[1]).slice(0,5).map(([u])=>`<span class="pp-foe" title="${Fn[u].note}"><span class="pp-foe-art">${Jr(u)}</span><b>${Fn[u].name}</b></span>`).join(""),c=new Map;for(const u of w.battle.units)u.side==="ally"&&c.set(u.kind,(c.get(u.kind)??0)+1);const d=[...c.entries()].map(([u,h])=>{const g=pe.find(v=>v.id===u);return`<span class="pp-merc"><span class="pp-merc-art">${ci(g.id,g.kind)}</span>×${h}</span>`}).join(""),f=`<div class="pp-box">
    <div class="pp-head"><span class="pp-tag">⏸ 준비 시간</span><b>스테이지 ${s} · ${qe[as(s)].icon} ${Ba(s)}</b>${a?'<span class="pp-boss">👑 보스</span>':""}</div>
    ${w.zoneReset?w.partRetry?`<div class="pp-reset fail">💔 파트 다시 도전 · <b>스테이지 ${w.day}부터</b> · 격자와 남은 주사위를 비웠어요 · ✨ 가호 ${w.cards.length}개는 그대로</div>`:`<div class="pp-reset">👑 보스 격파 · <b>새 파트 시작!</b> 격자와 남은 주사위를 비웠어요 · ✨ 가호 ${w.cards.length}개는 그대로</div>`:""}
    <div class="pp-row">
      <div class="pp-cell goal"><small>목표</small><b>${a&&r?`👑 ${r.name}`:`🚩 ${w.target}m`}</b></div>
      <div class="pp-cell"><small>남은 주사위</small><b>🎲 ${e}</b></div>
      <div class="pp-cell"><small>대기 용병</small><b>${n?`🛡 ${n}명`:"-"}</b>${d?`<span class="pp-mercs">${d}</span>`:""}</div>
      ${performance.now()<Ta?'<button class="pp-go armed" data-act="launch">⚠ 대기 용병 0명<small>그래도 출격하려면 한 번 더</small></button>':'<button class="pp-go" data-act="launch">⚔ 출격!<small id="pp-timer">⏳ 자동 출격까지</small></button>'}
    </div>
    ${a?'<div class="pp-boss-tip">👑 <b>보스전</b> · 남은 주사위는 다음 파트로 넘어가지 않아요 · <b>모든 주사위를 쏟아부어</b> 쓰러뜨려요!</div>':""}
    <div class="pp-time"><i id="pp-time-bar"></i></div>
    <div class="pp-foes"><small>나오는 적</small>${r?`<span class="pp-foe boss"><span class="pp-foe-art">${Jr(r.id)}</span><b>${r.name}</b></span>`:""}${l}</div>
  </div>`;Dr!==f&&(Dr=f,i.innerHTML=f,Sa=-1),ku()}let Sa=-1;function ku(){var r,o;if(w.phase!=="march"||!w.prep)return;const i=document.getElementById("pp-timer"),t=document.getElementById("pp-time-bar"),e=Ge(w.day)?Ch:Rh,n=w.prepLeft,s=n<=5;t&&(t.style.width=`${n/e*100}%`,(r=t.parentElement)==null||r.classList.toggle("urgent",s));const a=Math.ceil(n);a!==Sa&&(Sa>0&&s&&a<Sa&&vt.tick(),Sa=a,i&&(i.textContent=`⏳ ${a}초 뒤 자동 출격`),(o=i==null?void 0:i.closest(".pp-go"))==null||o.classList.toggle("urgent",s))}let hc=0;function E1(i){const t=Mt("fever-hud"),e=w.feverEffect;if(i<=0||!e){t.classList.contains("on")&&(t.className="fever-hud");return}const n=$n[e],s=Math.ceil(i/1e3);s<=3&&s!==hc&&(hc=s,vt.tick()),t.className=`fever-hud on fx-${e} ${s<=3?"ending":""}`,t.innerHTML=`<span class="fh-icon">${n.icon}</span><div class="fh-text"><b>${n.name}</b><span>${n.desc}</span></div>
    <div class="fh-time"><b>${s}</b><small>초 남음</small></div><div class="fh-bar"><i style="width:${i/xc*100}%"></i></div>`}function Iu(){const i=w.battle,t=i.units.filter(f=>f.side==="ally"),e=Math.max(0,$s-w.time),n=Math.min(100,w.time/$s*100),s=e<=10?"danger":e<=20?"warn":"",a=Ge(w.day);let r,o,l;if(a&&i.boss){const f=Math.max(0,i.boss.hp);r=Math.min(100,(i.boss.maxHp-f)/i.boss.maxHp*100),l=f<=0,o=l?'<span class="g-done">👑 함락!</span>':`👑 ${i.boss.name} 남은 체력 <span class="g-num">${Math.ceil(f)}</span>`}else{const f=Math.floor(i.progress);r=Math.min(100,i.progress/w.target*100),l=i.progress>=w.target,w.goalReached&&Bf!==w.history.length&&(Bf=w.history.length,fo||(Ru=oi,fo=!0,oi=4,wn()),Zt("🚩 목표 도착! 보너스 시간 ⏩ 4배속 · 🛡 본진 무적 · 잡으면 🎲 주사위나 🪙 골드 (출격은 끝)","ok"),vt.sparkle(),js(),vo());const u=w.overshootBonus,h=5-(f-w.target)%5;o=l?`<span class="g-done">🚩 도착! +${f-w.target}m</span> · 보너스 <span class="g-coin">🪙 +${u}</span> 적립 중 <span class="muted small">(${h}m 더 가면 +1)</span>`:`🚩 전선 ${f}m · 목표까지 <span class="g-num">${w.target-f}m</span>`}Of!==w.history.length&&(Of=w.history.length,Cr=0);const c=w.phase==="march"?w.overshootBonus:Cr,d=c-Cr;Cr=c,Mt("battle-head").innerHTML=`

    <div class="race ${s} ${l?"reached":""}">
      <div class="race-labels">
        <div class="race-go">${o}</div>
        <div class="race-sun">⏱ 남은 시간 <span class="g-num">${Math.ceil(e)}초</span>${e<=10&&w.phase==="march"&&!l?' <b class="badc">서둘러요!</b>':""}</div>
      </div>
      <div class="race-track">
        <div class="race-half go"><i style="width:${r}%"></i>${i.loot.map(f=>`<span class="race-loot ${f.taken?"taken":""}" style="left:${Math.min(100,f.x/w.target*100)}%">${Ia[f.kind].icon}</span>`).join("")}<span class="race-runner" style="left:${r}%">${a?"⚔️":"🚩"}</span></div>
        <div class="race-goal" id="race-goal">${a?"👑":"🏁"}<small>목표</small>${!a&&l?`<span class="goal-coins ${performance.now()-Ff<350?"bump":""}">🪙+${w.overshootBonus}</span>`:""}</div>
        <div class="race-half sun"><i style="width:${n}%"></i><span class="race-runner" style="right:${n}%">⏳</span></div>
      </div>
    </div>`,Mt("wave-slot").innerHTML=`${T1()}<span class="stage-stat">아군 ${t.length} · 처치 ${i.kills}${i.breaches?` · 돌파 ${i.breaches}`:""}</span>`,d>0&&(Ff=performance.now(),A1(d))}function T1(){if(w.phase!=="march")return"";const i=w.battle.wave();return i.on?`<span class="wave-chip on">⚔ ${i.n}번째 파도 · <b>${Math.ceil(i.left)}초</b></span>`:`<span class="wave-chip off">☕ 소강 · <b>${Math.ceil(i.left)}초</b> 뒤 다음 파도</span>`}let w1=0;function A1(i){var n,s;const t=(n=document.getElementById("race-goal"))==null?void 0:n.getBoundingClientRect(),e=(s=document.querySelector("#topbar .coins"))==null?void 0:s.getBoundingClientRect();if(!(!t||!e)){for(let a=0;a<Math.min(i,5);a++){const r=document.createElement("div");r.className="coin-fly",r.textContent="🪙";const o=t.left+t.width/2,l=t.top+t.height/2;r.style.left=`${o}px`,r.style.top=`${l}px`,r.style.setProperty("--dx",`${e.left+e.width/2-o}px`),r.style.setProperty("--dy",`${e.top+e.height/2-l}px`),r.style.setProperty("--hop",`${-40-Math.random()*30}px`),r.style.animationDelay=`${a*.08}s`,document.body.appendChild(r),setTimeout(()=>r.remove(),1100+a*80)}vt.coin()}}function R1(){var n;const i=Mt("stage-overlay"),t=w.lastResult;if(li){i.className="stage-overlay",Mt("fullscreen").className="fullscreen";return}w.phase==="dusk"&&t?(i.className="stage-overlay show",i.innerHTML=`
      ${yM(t)}`):(i.className="stage-overlay",i.innerHTML="");const e=Mt("fullscreen");if(w.phase!=="deck"&&delete e.dataset.deckHtml,w.phase==="deck"){e.className="fullscreen show";const s=V1();if(e.dataset.deckHtml!==s){const a=((n=e.querySelector(".dex-scroll"))==null?void 0:n.scrollTop)??0;e.innerHTML=s,e.dataset.deckHtml=s;const r=e.querySelector(".dex-scroll");if(r){r.scrollTop=a;const o=r.querySelector(".mc-card.sel");if(o){const l=o.offsetTop;l<r.scrollTop?r.scrollTop=l-4:l+o.offsetHeight>r.scrollTop+r.clientHeight&&(r.scrollTop=l+o.offsetHeight-r.clientHeight+4)}}}}else if(w.phase==="camp"&&Xi&&t&&!t.success){const s=w.upcomingDay,a=Ks[Gn(s)],r=[...a.pool.map(([o])=>o),...Ge(s)?[a.boss]:[]];e.className="fullscreen show",e.innerHTML=`
      <div class="card bad deck-prompt">
        <h2>💔 목숨을 하나 잃었어요</h2>
        <p>${t.boss?`거점 보스를 쓰러뜨리지 못했어요. 남은 체력 ${Math.ceil(w.bossHp??0)} 그대로 다시 도전해요.`:`전선 ${Math.floor(t.progress)}m / 목표 ${t.target}m · 돌파당함 ${t.breaches}번`}</p>
        <p class="small">덱을 바꿔서 다시 도전해볼까요? 지금 덱: <b>${w.deck.map(o=>pe.find(l=>l.id===o).name).join(", ")}</b></p>
        <div class="deck-enemies"><span class="small muted">스테이지 ${s}에 나오는 적</span><div>${r.map(o=>`<span class="enemy-chip ${Fn[o].boss?"boss":""}"><b>${Fn[o].name}</b> ${Fn[o].note}</span>`).join("")}</div></div>
        <div class="btn-row center">
          <button data-act="open-deck" class="primary">덱 바꾸기 →</button>
          <button data-act="dismiss-prompt">이대로 갈게요</button>
        </div>
      </div>`}else if(w.phase==="over"||w.phase==="victory"){const s=w.phase==="victory";e.className="fullscreen show";const a=xM(s),r=`${ip}:${w.history.length}`;(e.dataset.end!==r||!e.innerHTML)&&(e.dataset.end=r,e.innerHTML=a),s?`${Ps}`:`${w.day}`,`${w.summoned}${q.stats.mergeSuccess}${q.stats.merges}${w.history.reduce((o,l)=>o+l.kills,0)}${w.coins}${Object.values(w.bought).reduce((o,l)=>o+l,0)}${w.cards.length}`}else e.className="fullscreen"}function kr(i){return()=>{const t=document.querySelector(`.camp-spot[data-spot="${i}"]`),e=document.querySelector("#camp .camp-stage");if(!t||!e)return null;const n=t.getBoundingClientRect(),s=e.getBoundingClientRect(),a=Math.max(130,Math.min(300,s.width*.17)),r=a*.95,o=n.left+n.width/2,l=n.top+n.height/2;return new DOMRect(o-a/2,l-r*.42,a,r)}}const Uu=[{title:"🔥 캠프",body:"코인으로 시설을 올리고 원정을 떠나요."},{target:"#camp-top .coins",title:"🪙 코인",body:"스테이지를 깨면 모여요."},{rect:kr("training"),title:"🎯 훈련장",body:"용병 능력치 · <b>편성</b> · 훈련"},{rect:kr("tent"),title:"⛺ 막사",body:"본진 화살 강화"},{rect:kr("forge"),title:"⚒ 대장간",body:"강화 확률 · 주사위 눈금"},{rect:kr("wagon"),title:"🧳 짐수레",body:"주사위 개수 · 보너스 주사위"},{target:"#camp-stats",title:"📋 내 능력치",body:"올린 능력치가 여기 모여요."},{target:".camp-bottom .depart",title:"⚔ 출발",body:"용병 3종을 골라 떠나요!"}],Nu=[{target:".deck-slots",title:"⚔ 내 덱",body:"함께 갈 용병 <b>3종</b>"},{target:".deck-roster",title:"📖 도감",body:"카드를 눌러 비교하고 넣거나 바꿔요."},{target:".deck-go",title:"🚩 출발",body:"3종이 차면 출발!"}],uc=[{target:"#prep-banner .pp-box",title:"⏳ 준비 시간",body:"전장은 멈춰 있지만 <b>제한시간</b>이 있어요. 시간 안에 용병을 뽑아 두고 <b>출격!</b> 시간이 다 되면 자동으로 출격해요."},{target:"#dice-panel",title:"🎲 굴리기",body:"<b>격자 빈칸 클릭</b>이나 <b>우클릭</b>으로 굴리고, 블럭은 우클릭으로 돌려요."},{target:"#grid-panel .grid-wrap",title:"🧩 격자",body:"블럭을 놓아 눈금을 모아요. <b>같은 색</b>끼리 강화!"},{target:"#merc-panel",title:"🛡 용병",body:"모은 눈금으로 뽑아요. <b>남는 눈금은 사라져요.</b>"},{target:"#prep-banner .pp-go",title:"💡 아껴 쓰기",body:"남은 주사위는 <b>다음 스테이지</b>로 이어져요."}],Fu=[{target:"#battle-head",title:"⚔ 목표",body:"시간 안에 <b>🚩까지</b> 밀면 클리어!"},{target:"#merc-panel",title:"🆘 위기엔",body:"주사위를 굴려 <b>바로 투입</b>해요."},{target:"#streak-mini",title:"⛓ 강화 연쇄",body:"5칸 채우면 주사위 <b>전부 압축</b>"},{target:".battle-ctrl",title:"⏸ 속도",body:"Space 일시정지 · ⏩ 배속"}],Ou=[{target:"#battle-head",title:"🚩 보너스 시간",body:"이미 성공! ⏩ 4배속 · 🛡 본진 무적"},{target:".battle-panel .stage",title:"🎁 보상",body:"적을 잡으면 🎲 주사위나 🪙 골드"},{target:"#merc-panel",title:"🚫 출격 마감",body:"용병은 못 뽑아요. 강화는 돼요."}],Bu=[{target:"#prep-banner .pp-box",title:"👑 보스전",body:"시간 안에 보스를 쓰러뜨려요."},{target:["#prep-banner .pp-boss-tip","#dice-panel"],title:"🎲 다 쏟아부어요",body:"보스 뒤엔 주사위가 비워져요. <b>아끼지 마세요!</b>"}],C1=[{target:[".rc-cards",".rc-go"],title:"✨ 가호",body:"하나 골라요. 이번 원정 동안 효과, <b>같은 가호는 합쳐져</b> 강해져요."}];function $u(){return w.phase==="camp"?{id:"camp",steps:Uu}:w.phase==="deck"?{id:"deck",steps:Nu}:w.phase==="dusk"?{id:"result",steps:C1}:w.phase!=="march"?null:w.prep?Ge(w.day)?{id:"boss",steps:[...uc,...Bu]}:{id:"prep",steps:uc}:w.goalReached?{id:"bonus",steps:Ou}:{id:"battle",steps:Fu}}function zu(){const i=document.getElementById("tut-help");if(!i)return;const t=!!$u()&&!oo()&&!li&&!document.querySelector(".modal.show, #unlock-pop.show, .at-root");i.classList.toggle("show",t)}function L1(){if(zu(),oo()||li||ye||we||document.querySelector(".modal.show, #unlock-pop.show, .at-root"))return;const i=document.getElementById("fullscreen");if(w.phase==="camp"){w.opening&&!je&&!(i!=null&&i.classList.contains("show"))&&!Ms("camp")&&Wi("camp",Uu);return}if(w.phase==="deck"){!Ms("deck")&&document.querySelector(".deck-go")&&Wi("deck",Nu);return}if(!(w.phase!=="march"||i!=null&&i.classList.contains("show")))if(w.prep){if(!document.querySelector("#prep-banner .pp-go"))return;Ms("prep")?Ge(w.day)&&!Ms("boss")&&Wi("boss",Bu):Wi("prep",uc)}else w.goalReached?Ms("bonus")||Wi("bonus",Ou):w.time>1&&!Ms("battle")&&Wi("battle",Fu)}const go={tent:{name:"막사",icon:"⛺",desc:"본진 망루",items:["bpower","brange","bspeed","bmove"]},forge:{name:"대장간",icon:"⚒",desc:"주사위와 강화를 손질해요",items:["forge","floor","face"]},wagon:{name:"짐수레",icon:"🧳",desc:"주사위 보급 (격자 줄 수는 가호로)",items:["prepdice","compress","bounty"]},training:{name:"훈련장",icon:"🎯",desc:"용병 능력치 · 편성 · 단련",items:["train","lives"]},relic:{name:"유물 상인",icon:"🔮",desc:"원정을 바꾸는 유물",items:[],soon:"원정 동안 효과가 이어지는 유물을 사고팔 수 있는 노점이에요. 준비 중이에요."},oracle:{name:"점술사",icon:"🌙",desc:"다음 장소 엿보기",items:[],soon:"다음 스테이지에 나올 적이나 날씨를 미리 보고 대비할 수 있는 천막이에요. 준비 중이에요."}},P1=new Gm(document.getElementById("camp-canvas"));let je=null,xe=null,yn=null,As=!1,Ti=null;function D1(i){return i.items.filter(t=>w.canBuy(In.find(e=>e.id===t))).length}function k1(){var l;const i=Mt("camp"),t=w.phase==="camp"||w.deckOverCamp;if(i.classList.toggle("show",t),w.phase==="deck"&&(je=null),!t){je=null,Mt("camp-sheet").classList.remove("show");return}const e=w.lastResult,n=w.upcomingDay,s=Array.from({length:xo},(c,d)=>`<span class="flag ${d<w.flags?"on":""}">${d<w.flags?"❤":"♡"}</span>`).join("");Mt("camp-top").innerHTML=`
    <div class="ct-title">🔥 캠프 <span class="muted">· ${w.opening?"원정 준비":`스테이지 ${w.day}${(l=w.lastResult)!=null&&l.success?" ✓":""}`}</span></div>
    <div class="flags">${s}</div>
    ${I1()}
    <div class="coins">🪙 <b>${w.coins}</b></div>
    ${Pu?`<button class="asset-btn camp-asset ${xe?"on":""}" data-act="camp-layout" data-tip="시설 이름표 배치 편집 (끌어서 옮기기)">📐</button><button class="asset-btn camp-asset" data-act="asset-tool" data-tip="에셋 교체 툴 (스프라이트 바꾸기)">🎨</button>`:""}`;const a=document.getElementById("camp-canvas"),r=a&&a.clientWidth&&a.clientHeight?a.clientWidth/a.clientHeight:16/9;Mt("camp-spots").innerHTML=Object.keys(go).map(c=>{const d=go[c],f=Tc(c,r),u=d.soon?0:D1(d),h=c==="training"&&w.canEditDeck&&!w.opening;return`<button class="camp-spot ${d.soon?"soon":""}" data-act="camp-spot" data-spot="${c}" style="left:${f.x*100}%;top:${f.y*100}%">
        <span class="cs-icon">${d.soon?"🔒":d.icon}</span><span class="cs-name">${d.name}</span>${u||h?`<i class="cs-badge">${h?"!":u}</i>`:""}</button>`}).join("")+(xe?`<div class="layout-bar"><b>📐 이름표 배치</b><span class="muted small">끌어서 옮겨요 · 지금 배경(${Ec()==="bg"?"캠프 그림":"기본 장면"})에만 적용</span>
          <button data-act="layout-reset">기본 위치로</button><button data-act="layout-cancel">취소</button><button class="primary" data-act="layout-save" ${As?"disabled":""}>${As?"저장 중…":"저장"}</button></div>`:""),Mt("camp").classList.toggle("layout-edit",!!xe);const o=w.opening?"시설을 눌러 영구 능력치를 올려요. 준비가 되면 출발해서 용병 3종을 골라요.":w.deckEditReason==="chapter"?"보스를 넘어 새 파트로 가요. 훈련장에서 편성을 바꿀 수 있어요.":w.deckEditReason==="fail"?"목표를 못 채운 날이라 훈련장에서 편성을 바꿀 수 있어요.":"장소를 눌러 업그레이드를 살펴봐요. 격자와 주사위는 다음 스테이지로 이어져요.";Mt("camp-bottom").innerHTML=`
    <p class="small">${o}</p>
    ${w.opening?'<button data-act="next-day" class="primary depart">⚔ 원정 출발 · 용병 편성 →</button>':`<button data-act="next-day" class="primary depart">스테이지 ${n} · ${qe[as(n)].icon} ${wo(Ba(n),"으로","로")} ${e!=null&&e.retry?"파트 다시 도전":"이동"}${Ge(n)?" · 보스":""} →</button>`}`,O1(),Hu()}function I1(){const i=Array.from({length:Ji},(t,e)=>{const n=w.cards[e];if(!n)return'<span class="cb-item empty" data-tip="빈 가호 칸 · 스테이지를 마치면 하나 골라 채워요"></span>';const s=Bn.get(n),a=w.cardLevelOf(s.id);return`<span class="cb-item r-${s.rarity}" data-tip-html="${ap(s.id,"")}"><span class="cb-ico">${s.icon}</span><span class="cb-name">${s.name}</span>${a>1?`<i class="bs-lv">${a}</i>`:""}</span>`}).join("");return`<div class="camp-bless"><span class="cb-label" data-tip="가호: 이번 원정에만 효과 · 파트를 다시 해도 유지 · ${Ji}칸">✨ 가호 <b>${w.cards.length}/${Ji}</b></span>${i}</div>`}function Hu(){const i=Mt("camp-sheet-box"),t=Mt("camp-sheet");if(!je){t.classList.remove("show");return}const e=go[je];let n="";if(e.soon)n=`<div class="soon-note">🔒 <b>곧 열려요</b><p class="small">${e.soon}</p></div>`;else if(je==="tent"){const s=Ts(w.baseLevels);n=`<h4 class="tent-sub">🏹 본진 망루 <span class="muted small">원정대장이 본진에서 쏘는 화살</span></h4>
      <div class="base-now small">위력 <b>${s.atk.toFixed(1)}</b> · 사거리 <b>${s.range.toFixed(1)}m</b> · 초당 <b>${(1/s.cd).toFixed(2)}발</b> <span class="muted">(스테이지 1 기준)</span></div>
      ${hl(e.items)}`}else if(je==="training"){const s=w.deck.map(o=>Di(o)),a=In.find(o=>o.id==="train"),r=w.permLevel("train")<a.max;n=`<h4 class="tent-sub">🎯 단련 <span class="muted small">올리면 아래 용병 능력치가 바로 바뀌어요</span></h4>
      ${hl(e.items)}
      <h4 class="tent-sub">⚔ 내 용병 <span class="muted small">훈련 Lv${w.trainLv} 반영${r?' · <em class="td-next-legend">→ 다음 훈련 시</em>':" · 훈련 최대"}</span></h4>
      <div class="train-deck">${s.map(o=>`<div class="td-card">
            <div class="td-top"><span class="mc-art">${ci(o.id,o.kind)}${Ya(o.cost)}</span>
              <div class="td-head"><b>${o.name}</b><span class="mc-tags">${Ao(o)}</span><span class="mc-role">${o.role}</span></div></div>
            <p class="mc-skill">${o.skill?`✦ ${o.skill}`:"✦ 기본 공격만"}</p>
            <div class="mc-stats">${U1(o)}</div>
          </div>`).join("")}</div>
      ${w.canEditDeck?'<button data-act="open-deck" class="primary train-edit">⚔ 용병 편성 바꾸기 →</button>':'<p class="small muted">편성은 원정을 시작할 때, 보스를 잡고 새 파트에 들어갈 때, 목표를 못 채운 스테이지 뒤에 바꿀 수 있어요.</p>'}`}else n=hl(e.items);i.innerHTML=`<h3>${e.soon?"🔒":e.icon} ${e.name} <span class="muted small">${e.desc}</span><span class="coins small">🪙 ${w.coins}</span><button class="icon-btn close" data-act="close-modal">✕</button></h3>${e.soon?"":Ys()?'<p class="perm-note">🏕 <b>영구 업그레이드</b> · 원정에 실패해도 다음 원정까지 남아요</p>':'<p class="perm-note dev">🧪 <b>개발 모드</b> · 지금은 새 원정마다 처음 상태로 돌아가요 (🛠 디버그에서 영구 기록 유지를 켜면 남아요)</p>'}${n}`,t.classList.add("show")}function U1(i){const t=w.trainLv,e=In.find(f=>f.id==="train"),n=w.permLevel("train")<e.max,s=Rs(i,!1,t),a=Rs(i,!1,t+1),r=t>0?Rs(i,!1,t-1):s,o=(Ti==null?void 0:Ti.id)==="train"&&performance.now()-Ti.at<2500,l=!!s.traits.heal,c=f=>l?f.atk*1.5:f.atk;return pc(i).map(f=>{let u="",h=f.text;if(f.key==="hp"||f.key==="atk"){const g=f.key==="hp"?a.hp:c(a),v=f.key==="hp"?r.hp:c(r),m=f.key==="hp"?s.hp:c(s),p=S=>m<30?S.toFixed(1):`${Math.round(S)}`;h=p(m),o&&m>v&&(u+=`<em class="td-up">+${p(m-v)}</em>`),n&&(u+=`<em class="td-next">→ ${p(g)}</em>`)}return`<div class="mc-stat ${o&&u.includes("td-up")?"td-fresh":""}"><span class="st-ico" data-tip="${f.tip}" tabindex="0" aria-label="${f.tip}">${f.icon}</span><span class="st-bar"><i style="width:${Math.round(Math.max(.04,Math.min(1,f.bar))*100)}%"></i></span><b class="st-val">${h}${u}</b></div>`}).join("")}function Ri(i,t){var n;const e=q.grid;switch(i){case"grid":{let s=e.w,a=e.h;const r=t-w.itemLevel("grid");for(let o=0;o<r;o++)s<=a&&s<bi?s++:a<bi&&a++;return`${s}×${a}칸`}case"train":return`+${t*10}%`;case"floor":return`최저 ${1+t}`;case"face":{const s=wc(t),a=s[s.length-1][0];if(t<=3)return`d${a}까지`;const r=s.reduce((o,[,l])=>o+l,0);return`d12·20 ${Math.round(s.filter(([o])=>o>=12).reduce((o,[,l])=>o+l,0)/r*100)}%`}case"compress":{const s=Ac(t),a=s.reduce((r,[,o])=>r+o,0);return`${Math.round((((n=s.find(([r])=>r===1))==null?void 0:n[1])??0)/a*100)}%`}case"forge":return`+${t*5}%p`;case"quick":return`${(1*Math.pow(.85,t)).toFixed(2)}초`;case"hold":return`${1+t}칸`;case"bpower":return`${Ts({...w.baseLevels,power:t}).atk.toFixed(1)}`;case"brange":return`${Ts({...w.baseLevels,range:t}).range.toFixed(1)}m`;case"bspeed":return`${(1/Ts({...w.baseLevels,speed:t}).cd).toFixed(1)}발/초`;case"prepdice":return`+${t}개`;case"lives":return`❤ ${xo+t}`;case"bounty":return`${Math.round((Lh+.1*t)*100)}%`;case"bmove":return`${Ts({...w.baseLevels,move:t}).creep.toFixed(2)}m/초`}return`Lv${t}`}const N1={grid:"격자",hold:"보관함",floor:"최저 눈금",face:"고면체",compress:"작은 칸",quick:"굴림 시간",forge:"강화 성공",train:"용병 훈련",bpower:"위력",brange:"사거리",bspeed:"연사",bmove:"걸음",prepdice:"준비 주사위",lives:"시작 목숨",bounty:"보너스 주사위"},F1=[["forge","wagon"],["tent","training"]];function O1(){const i=document.getElementById("camp-stats");if(!i)return;const t=Ti&&performance.now()-Ti.at<1500?Ti.id:null,e=s=>{const a=In.find(d=>d.id===s),r=w.itemLevel(s),o=w.permLevel(s),l=w.cardLevel(s),c=o>=a.max;return`<div class="cs-row ${t===s?"just":""} ${o>0?"has":""} ${c?"maxed":""}" data-stat="${s}" title="${a.name} · ${a.desc} · 영구 Lv${o}${l?` + 이번 원정 가호 +${l}`:""}">
      <span class="cs-nm">${N1[s]}${l?`<i class="cs-card">+${l}✨</i>`:""}</span>
      <span class="cs-lv">${c?"MAX":`Lv${o}`}</span>
      <span class="cs-now">${Ri(s,r)}</span>
      <span class="cs-arr">${c?"":"›"}</span>
      <span class="cs-next">${c?"":Ri(s,r+1)}</span>
    </div>`},n=s=>{const a=go[s],r=s==="tent"?"막사 · 본진":a.name;return`<div class="cs-group"><div class="cs-gh"><span>${a.icon}</span>${r}</div>${a.items.map(e).join("")}</div>`};i.innerHTML=`<div class="cs-head"><span>📊 내 능력치</span><span class="cs-legend">지금 <i>›</i> <b>다음 레벨</b></span></div>
    <div class="cs-cols">${[0,1].flatMap(s=>F1.map(a=>n(a[s]))).join("")}</div>`}function B1(i,t){const e=In.find(l=>l.id===i),n=w.itemLevel(i),s=t.left+t.width/2,a=t.top+t.height/2;Nn("roll-rays",s,a,"",900,{"--rc":"#ffd34d"}),bc("fx:upgrade",s,a,140);for(let l=0;l<12;l++){const c=l/12*Math.PI*2+Math.random()*.3,d=46+Math.random()*26;Nn("roll-spark",s,a,l%3===0?"★":"",800,{"--dx":`${Math.cos(c)*d}px`,"--dy":`${Math.sin(c)*d}px`,"--sc":l%2?"#ffd34d":"#9ff0c0"})}Nn("up-pop",s,a-6,`<b>▲ Lv${n}</b><small>${e.name} · ${Ri(i,n)}</small>`,1300);const r=document.querySelector("#camp-sheet .coins")??document.querySelector("#camp-top .coins"),o=r==null?void 0:r.getBoundingClientRect();o&&Nn("up-cost",o.left+o.width/2,o.top+o.height/2,`-🪙${w.itemCost(e)-e.step}`,900),vt.coin(),setTimeout(()=>vt.sparkle(),120),setTimeout(()=>{var l,c;(l=document.querySelector(`[data-buy="${i}"]`))==null||l.classList.add("just-up"),(c=document.querySelector(`[data-stat="${i}"]`))==null||c.classList.add("just")},0)}function hl(i){return`<div class="shop">${i.map(t=>{const e=In.find(r=>r.id===t),n=w.itemLevel(e.id),s=w.canBuy(e),a=w.permLevel(e.id)>=e.max;return`<button class="shop-item ${s?"on":""}" data-buy="${e.id}" ${s?"":"disabled"}>
          <span class="s-name">${e.name} <span class="muted">Lv${w.permLevel(e.id)}/${e.max}</span>${w.cardLevel(e.id)?` <span class="s-card" title="가호로 이번 원정에만 +${w.cardLevel(e.id)}">+${w.cardLevel(e.id)}✨</span>`:""}</span>
          <span class="s-cost">${a?"MAX":`🪙${w.itemCost(e)}`}</span>
          <span class="s-desc">${e.desc}</span>
          <span class="s-now">${a?`현재 <b>${Ri(e.id,n)}</b> · 최대`:`<b>${Ri(e.id,n)}</b> → <b class="s-next">${Ri(e.id,n+1)}</b>`}</span>
        </button>`}).join("")}</div>`}let ze=null,He=null;function $1(i){const t=[];for(let e=i;e<i+5&&e<=Ps;e++){const n=`${qe[as(e)].icon} ${Ba(e)}`;t[t.length-1]!==n&&t.push(n)}return t.join(" → ")}function wo(i,t,e){const n=i.charCodeAt(i.length-1),s=n>=44032&&n<=55203&&(n-44032)%28!==0;return i+(s?t:e)}function Di(i){return pe.find(t=>t.id===i)}function Ao(i){const t=Rs(i,!1,w.trainLv);return[`<span class="kind k-${i.kind}">${dh[i.kind]}</span>`,t.traits.air?'<span class="kind k-air">대공</span>':"",t.traits.dmg==="magic"?'<span class="kind k-magic">갑옷 무시</span>':""].join("")}function z1(i,t){return`<button class="mc-mini ${ze===i.id?"sel":""}" data-deck-sel="${i.id}">
    <span class="slot-no">${t+1}</span>
    <span class="mc-art">${ci(i.id,i.kind)}${Ya(i.cost)}</span>
    <span class="mc-name">${i.name}</span>
  </button>`}function H1(i){return w.isUnlocked(i.id)?`<button class="mc-card ${He===i.id?"sel":""}" data-dex-sel="${i.id}">
    <span class="mc-art">${ci(i.id,i.kind)}${Ya(i.cost)}</span>
    <span class="mc-name">${i.name}</span>
    <span class="mc-tags">${Ao(i)}</span>
    <span class="mc-role">${i.role}</span>
  </button>`:`<div class="mc-card locked" title="스테이지 ${Fs[i.id]}부터 쓸 수 있어요">
    <span class="mc-art">${ci(i.id,i.kind)}<span class="mc-lock">🔒</span></span>
    <span class="mc-name">${i.name}</span>
    <span class="mc-unlock">스테이지 ${Fs[i.id]} 해금</span>
  </div>`}function Ya(i){return`<span class="mc-cost" title="출격 비용: 눈금 ${i}"><svg class="die-ico" viewBox="0 0 12 12" aria-hidden="true"><rect x="0.6" y="0.6" width="10.8" height="10.8" rx="2.6" fill="#fff"/><circle cx="3.4" cy="3.4" r="1.1" fill="#2a2433"/><circle cx="6" cy="6" r="1.1" fill="#e05a3a"/><circle cx="8.6" cy="8.6" r="1.1" fill="#2a2433"/></svg>×${i}</span>`}function Hf(i){const t=Rs(i,!1,w.trainLv),e=!!t.traits.heal;return{s:t,heal:e,power:e?t.atk*1.5:t.atk}}function pc(i){const{s:t,heal:e,power:n}=Hf(i),s=pe.map(Hf),a=o=>Math.max(...s.map(o)),r=Math.min(...s.map(o=>o.s.cd));return[{key:"hp",icon:"❤️",tip:"체력 · 버틸 수 있는 피해",val:t.hp,text:`${Math.round(t.hp)}`,up:!0,bar:t.hp/a(o=>o.s.hp)},{key:"atk",icon:e?"💚":"⚔️",tip:e?"회복량 · 한 번에 회복하는 체력":"공격력 · 한 번 때릴 때 피해",val:n,text:`${Math.round(n)}`,up:!0,bar:n/a(o=>o.power)},{key:"cd",icon:"⏱️",tip:"공격 간격 · 짧을수록 자주 때려요",val:t.cd,text:`${t.cd}초`,up:!1,bar:r/t.cd},{key:"speed",icon:"👟",tip:"이동 속도 · 초당 몇 m 걷나",val:t.speed,text:`${t.speed}m/초`,up:!0,bar:t.speed/a(o=>o.s.speed)}]}function Gf(i,t,e){const n=pc(i),s=e?pc(e):null,a=w.deck.length>=Mi;let r="";return t==="deck"?r='<button class="mc-act out" data-act="deck-remove">덱에서 빼기</button>':a?e?r=`<button class="mc-act primary" data-act="dex-swap">⇄ ${wo(e.name,"과","와")} 바꾸기</button>`:r='<button class="mc-act" disabled>덱이 가득 찼어요 · 위에서 바꿀 카드를 골라요</button>':r='<button class="mc-act primary" data-act="dex-add">＋ 덱에 넣기</button>',`<div class="mc-detail ${t}">
    <button class="icon-btn mc-close" data-act="${t}-close" aria-label="닫기">✕</button>
    <div class="mc-d-top">
      <span class="mc-art big">${ci(i.id,i.kind)}${Ya(i.cost)}</span>
      <div class="mc-d-head">
        <span class="mc-d-from">${t==="deck"?"내 덱":"용병 도감"}</span>
        <b class="mc-d-name">${i.name}</b>
        <span class="mc-tags">${Ao(i)}</span>
        <span class="mc-role">${i.role}</span>
      </div>
    </div>
    <p class="mc-skill">${i.skill?`✦ ${i.skill}`:"✦ 특수 능력 없음 · 기본 공격만"}</p>
    <div class="mc-stats">${n.map((o,l)=>{const c=s==null?void 0:s[l],d=c&&o.val!==c.val?o.up?o.val>c.val:o.val<c.val:null;return`<div class="mc-stat ${d===!0?"better":d===!1?"worse":""}">
          <span class="st-ico" data-tip="${o.tip}" tabindex="0" aria-label="${o.tip}">${o.icon}</span>
          <span class="st-bar"><i style="width:${Math.round(Math.max(.04,Math.min(1,o.bar))*100)}%"></i></span>
          <b class="st-val">${o.text}${d===!0?"<em>▲</em>":""}</b>
        </div>`}).join("")}</div>
    ${r}
  </div>`}function G1(i){const t=ze&&w.deck.includes(ze)?Di(ze):null,e=He&&!w.deck.includes(He)?Di(He):null;if(!t&&!e)return`<div class="mc-row">${i.map((a,r)=>z1(a,r)).join("")}${Array.from({length:Mi-i.length},()=>'<div class="mc-empty">빈 칸<small>도감에서 골라요</small></div>').join("")}</div>`;const n=t?Gf(t,"deck",e):`<div class="mc-detail pick"><span class="mc-d-from">내 덱에서 비교할 카드</span><div class="mc-pick">${i.map(a=>`<button class="mc-pick-btn" data-deck-sel="${a.id}">${ci(a.id,a.kind)}<span>${a.name}</span></button>`).join("")}</div></div>`,s=e?Gf(e,"dex",t):'<div class="mc-detail hint"><span class="mc-d-from">용병 도감</span><p>아래 도감에서 카드를 고르면<br/>나란히 비교할 수 있어요</p></div>';return`<div class="mc-compare">${n}${s}</div>`}function V1(){const i=w.upcomingDay,t=Ks[Gn(i)],e=[...t.pool.map(([a])=>a),t.boss],n=w.deck.map(a=>Di(a));return`
    <div class="card deck-screen">
      <h1>${w.day===1&&!w.lastResult?"⚔ 용병 편성":"새 파트 준비"} <span class="muted small">스테이지 ${i}~${i+Os-1} · ${$1(i)}</span>${w.deckOverCamp?'<button class="icon-btn close deck-x" data-act="deck-cancel" title="캠프로 돌아가기 (ESC)">✕</button>':""}</h1>
      <div class="deck-enemies">
        <b>이번 파트에 나오는 적</b>
        <div class="enemy-strip">${e.map(a=>{var o,l;const r=Fn[a];return`<span class="enemy-chip ${r.boss?"boss":""} ${(o=r.traits)!=null&&o.flying||(l=r.traits)!=null&&l.armor||r.range>2?"warn":""}"><span class="ec-art">${Jr(a)}</span><b>${r.name}</b> ${r.note}</span>`}).join("")}</div>
      </div>
      <div class="deck-slots">
        <div class="deck-sec-head"><b>내 덱 (${w.deck.length}/${Mi})</b> <span class="muted small">카드를 누르면 자세히 · 도감 카드와 비교</span></div>
        ${G1(n)}
      </div>
      <div class="deck-roster">
        <div class="deck-sec-head"><b>용병 도감</b> <span class="muted small">${pe.filter(a=>w.isUnlocked(a.id)).length}/${pe.length}종 해금</span></div>
        <div class="dex-scroll"><div class="dex-grid">${pe.filter(a=>!w.deck.includes(a.id)).sort((a,r)=>+!w.isUnlocked(a.id)-+!w.isUnlocked(r.id)||(Fs[a.id]??1)-(Fs[r.id]??1)).map(a=>H1(a)).join("")}</div></div>
      </div>
      <button data-act="confirm-deck" class="primary deck-go" ${w.deck.length===Mi?"":"disabled"}>${w.deck.length===Mi?"이 덱으로 출발 →":`${Mi-w.deck.length}종 더 골라요`}</button>
    </div>`}function W1(i,t=22){const e=Math.max(...i.cells.map(a=>a[0]))+1,n=Math.max(...i.cells.map(a=>a[1]))+1,s=i.cells.map(([a,r])=>`<div class="mini-cell" style="left:${a*t}px;top:${r*t}px;width:${t}px;height:${t}px;background:${pn(i.cells.length)}"></div>`).join("");return`<div class="mini" style="width:${e*t}px;height:${n*t}px">${s}</div>`}function X1(i,t=18){const e=Math.max(...i.cells.map(o=>o[0]))+1,n=Math.max(...i.cells.map(o=>o[1]))+1,[s,a]=qa(i.cells),r=i.cells.map(([o,l])=>`<i style="left:${o*t}px;top:${l*t}px;width:${t}px;height:${t}px"></i>`).join("");return`<div class="hs" style="width:${e*t}px;height:${n*t}px;--c:${pn(i.cells.length)}">${r}<b style="left:${s*t}px;top:${a*t}px;width:${t}px;height:${t}px">${i.pips}</b></div>`}function Gu(i){return`<div class="die-shape" style="position:relative;--c:${pn(i.cells.length)}">${Wu(i.cells)}</div>`}function Ro(i){return Xm(i,q.minPips)}function q1(i){return Ro(i)==="low"||!Cc(w)}function Y1(i){const t=Ro(i),e=Cc(w);return t==="max"?'<div class="grade-badge g-max">🌟 최대 눈금!</div>':t==="great"?'<div class="grade-badge g-great">✨ 높은 눈금!</div>':e?t==="low"?'<div class="grade-badge g-low">💤 낮은 눈금 · 버려도 괜찮아요</div>':"":'<div class="grade-badge g-nofit">자리 없음 · 합치거나 버려요</div>'}function Nn(i,t,e,n="",s=900,a={}){const r=document.createElement("div");r.className=`sfx-layer ${i}`,r.style.left=`${t}px`,r.style.top=`${e}px`;for(const[o,l]of Object.entries(a))r.style.setProperty(o,l);return r.innerHTML=n,document.body.appendChild(r),setTimeout(()=>r.remove(),s),r}function Vf(i){var r;const t=Ro(i),e=document.querySelector(".hand-die");if(!e)return;const n=e.getBoundingClientRect(),s=n.left+Math.min(n.width,120)/2,a=n.top+n.height/2;if(t==="max"||t==="great"){const o=t==="max";Nn("roll-rays",s,a,"",o?1100:800,{"--rc":o?"#ffd34d":"#7ee8a8"}),bc("fx:roll-great",s,a,o?150:110);const l=o?16:9;for(let c=0;c<l;c++){const d=c/l*Math.PI*2+Math.random()*.3,f=(o?70:48)+Math.random()*24;Nn("roll-spark",s,a,o&&c%3===0?"★":"",800,{"--dx":`${Math.cos(d)*f}px`,"--dy":`${Math.sin(d)*f}px`,"--sc":o?"#ffd34d":"#9ff0c0"})}Nn(`roll-pop ${o?"max":"great"}`,s,n.top-6,o?`MAX ${i.pips}!`:`${i.pips}! 좋아요`,1200),(r=document.getElementById("dice-panel"))==null||r.classList.add(o?"flash-max":"flash-great"),setTimeout(()=>{var c;return(c=document.getElementById("dice-panel"))==null?void 0:c.classList.remove("flash-max","flash-great")},700),vt.sparkle(),o&&setTimeout(()=>vt.coin(),160)}else t==="low"&&vt.low()}function Vu(i){const t=document.querySelector(".hand-die");if(vt.toss(),!t)return;const e=t.getBoundingClientRect();Nn("toss-die",e.left+30,e.top+e.height/2,`<b>${i.pips}</b>`,600,{"--c":pn(i.cells.length)});const n=document.querySelector(".exp-mini"),s=n==null?void 0:n.getBoundingClientRect();Nn("toss-exp",e.left+40,e.top,`♻ +${La}`,900,{"--tx":s?`${s.left+s.width/2-(e.left+40)}px`:"0px","--ty":s?`${s.top-e.top}px`:"-30px"})}let mc=null,ul=!1;function wa(){const i=q.pending;return!!i&&i.id===mc&&$t!=null}function Ze(){return wa()?null:q.pending}function Aa(){const i=Ze(),t=wa();Array.from({length:Xp},(s,a)=>{if(a>=q.holdSlots)return'<span class="hold-slot locked" title="캠프에서 보관함 확장으로 열 수 있어요">🔒</span>';const r=q.held[a];if(!r)return'<span class="hold-slot empty" title="보관함: 손의 주사위를 넣어 둘 수 있어요"></span>';const o=!q.pending&&!q.rolling&&!w.gridLocked;return`<button class="hold-slot" data-act="take-held" data-i="${a}" ${o?"":"disabled"} title="${o?"꺼내서 손에 들기":"손이 비어야 꺼낼 수 있어요"}">${W1(r,6)}<b>${r.pips}</b></button>`}).join("");const e=w.gridLocked;Mt("dice-panel").innerHTML=`
    <h3>주사위 </h3>
    <div class="stack-row">
      <div class="roll-col">
        <button id="roll-btn" class="stack-btn ${q.rolling?"busy":""}" ${q.pending||q.rolling||q.unconfirmed===0||e?"disabled":""} title="눌러서 굴리기">
          <span class="q">?</span><span class="count">x${q.unconfirmed}</span>
        </button>
        <div class="exp-mini ${performance.now()-w1<350?"gain":""}" title="경험치 ${q.exp}/${Kr} · 다 차면 주사위 +1"><i style="width:${q.exp/Kr*100}%"></i></div>
      </div>
      <div class="hand">
        ${q.rolling?`<div class="rolling">
                 ${xi.ok?'<div class="die3d-slot" id="die3d-slot"></div>':'<div class="rolling-die" id="rolling-die">?</div>'}
                 <div class="rolling-info"><b>데굴데굴…</b>
                   <div class="roll-track"><i id="roll-bar" style="width:${q.rollProgress()*100}%"></i></div>
                   ${q.hasBoost("maxroll")?'<div class="muted small">🎯 최대 눈금!</div>':""}</div>
               </div>`:i?`<div class="hand-die grade-${Ro(i)} ${performance.now()<uo?"landed":""}">${xi.ok?'<div class="die3d-slot" id="die3d-slot"></div>':""}
                 <div class="hand-shape" id="hand-shape" title="끌어서 격자에 놓기 · 누르면 회전">${X1(i)}</div>
                 <div class="hand-info"><div><b class="big">${i.pips}</b> <span class="tag">d${i.faces}</span> ${i.cells.length}칸</div>
                   ${Y1(i)}
                   ${e?'<div class="lock-note small">🔒 행군이 시작되면 놓을 수 있어요</div>':'<div class="hand-btns"><button data-act="rotate" title="회전 (R) · 도형을 눌러도 돌아가요">↻</button></div>'}</div>
                 ${e?"":'<p class="roll-hint rot"><span class="rh-mouse" aria-hidden="true"><i></i></span><span><b>마우스 오른쪽 클릭</b>으로 돌려요<small>또는 R · 도형 클릭 · 끌어서 격자에 놓기</small></span></p>'}
               </div>`:t?'<div class="hand-hidden"><span class="hh-die">?</span><div><b>🔨 강화 중</b><div class="muted small">굴린 주사위는 강화를 마치거나 대상 선택을 풀면 나와요</div></div></div>':e?'<p class="muted small">🔒 행군 중에만 굴릴 수 있어요</p>':q.unconfirmed>0?'<p class="roll-hint"><span class="rh-mouse" aria-hidden="true"><i></i></span><span><b>격자 빈칸 클릭</b> 또는 <b>오른쪽 클릭</b>으로 굴려요<small>또는 ? 를 눌러요</small></span></p>':'<p class="muted small">주사위를 다 썼어요 · 보너스 시간에 잡으면 다음 스테이지 주사위가 모여요</p>'}
      </div>
    </div>
  `;const n=document.getElementById("die3d-slot");if(n&&xi.ok)if(n.appendChild(xi.canvas),q.rolling){const s=q.rolling.die;xi.drawRolling(s.faces,s.pips,s.id,q.rollProgress(),po(s.cells.length))}else i&&xi.drawResult(i.faces,i.pips,i.id,po(i.cells.length))}let gc="";function Wf(i,t){t!==gc&&(gc=t,i.innerHTML=t)}function sa(){var u,h;const i=q.grid,t=Mt("grid");Eu(i.w),Mt("grid-used").textContent=`${i.usedCells()}/${i.w*i.h}`,j1(),t.style.setProperty("--cell",`${ue}px`),t.style.width=`${i.w*qt-be}px`,t.style.height=`${i.h*qt-be}px`;const e=w.gridLocked;Mt("grid-panel").classList.toggle("locked",e);const n=Mt("clear-grid"),s=performance.now()<Xr;n.disabled=e||i.items.length===0,n.classList.toggle("armed",s&&!n.disabled),n.textContent=s&&!n.disabled?`정말 비울까요? (${i.items.length}개 사라짐)`:"🗑 비우기",e&&($t=null,Gt=null);const a=$t!=null?i.get($t):void 0;let r="";for(let g=0;g<i.h;g++)for(let v=0;v<i.w;v++)r+=`<div class="cell" style="left:${v*qt}px;top:${g*qt}px"></div>`;Gt!=null&&(!a||q.canMerge(Gt,a.die.id)!==null)&&(Gt=null);const o=me&&!Ze()?i.occupant(me.x,me.y):void 0;let l=Gt!=null?(u=i.get(Gt))==null?void 0:u.die:void 0;for(const g of i.items){const v=g.die,m=v.id===$t,p=!!a&&!m&&q.canMerge(v.id,a.die.id)===null,S=v.id===Gt,x=p&&!S&&(o==null?void 0:o.die.id)===v.id;x&&!l&&(l=v);const _=!!a&&!m&&!p,T=`die-shape${m?" target":""}${p&&!S?" can-merge":""}${S?" mat-picked":""}${x?" mat-hover":""}${_?" dim":""}`,A=jm(v.cells),C=(g.x+A.x)*qt-be/2,L=(g.y+A.y)*qt-be/2;r+=`<div class="${T}" data-die="${v.id}" style="transform-origin:${C}px ${L}px;--c:${pn(v.cells.length)}">${Wu(i.cellsOf(g))}</div>`;const M=C-(ue-14)/2,y=L-(ue-14)/2,P=m?'<em class="badge t">대상</em>':S?'<em class="badge m picked">재료 ✓</em>':p?'<em class="badge m">재료</em>':"";r+=`<div class="die-label flat${m?" target":""}${S?" mat-picked":""}${x?" mat-hover":""}${_?" dim":""}" data-die="${v.id}" title="d${v.faces} · 눈금 ${v.pips}" style="left:${M}px;top:${y}px;width:${ue-14}px;height:${ue-14}px;--c:${pn(v.cells.length)}">
      ${P}<b class="pip">${v.pips}</b>${v.merges?`<small class="merges">+${v.merges}</small>`:""}</div>`}const c=Gt!=null?i.get(Gt):void 0;if(a&&c){const g=i.cellsOf(c),v=g.map(A=>A[0]),m=g.map(A=>A[1]),p=(Math.min(...v)+Math.max(...v)+1)/2*qt-be/2,S=(Math.max(...m)+1)*qt-be,x=q.mergeChance(a.die.cells.length),_=Ca[Math.min(4,a.die.cells.length)].destroyBoth,T=x>=100?"실패 없음":q.protectNext?"실패해도 파괴 방지":_?"실패하면 대상도 깨짐!":"실패하면 재료만 깨짐";r+=`<button class="grid-merge-btn ${_&&x<100&&!q.protectNext?"risky":""}" data-act="do-merge" style="left:${p}px;top:${S}px">⚒ 강화 ${x}%<small>${T}</small></button>`}const d=Ze();if(d&&me){const[g,v]=qa(d.cells),m=me.x-g,p=me.y-v,S=i.canPlace(d.cells,m,p);for(const[x,_]of d.cells){const T=m+x,A=p+_;T<0||A<0||T>=i.w||A>=i.h||(r+=`<div class="place-ghost ${S?"ok":"bad"}" style="left:${T*qt}px;top:${A*qt}px"></div>`)}}t.innerHTML=r;const f=Mt("grid-actions");if(a){const g=a.die,v=i.items.filter(A=>A.die.id!==g.id&&q.canMerge(A.die.id,g.id)===null),m=q.mergeChance(g.cells.length),p=Math.min(4,g.cells.length),S=q.protectNext?"실패해도 파괴 방지 (이번 1회)":Ca[p].destroyBoth?'실패 시 대상과 재료 <b class="badc">둘 다 파괴</b>':'실패 시 <b class="badc">재료만 파괴</b>',x=Gt!=null?(h=i.get(Gt))==null?void 0:h.die:void 0,_=x?"done":v.length?"now":"stuck",T=x?"now":"";gc="\0merge",f.innerHTML=`
      <div class="merge-guide">
        <div class="mg-title">⚒ 강화 중 <small>${p}칸 블럭 · 눈금 ${g.pips}</small></div>
        <ol class="mg-steps">
          <li class="done"><b>강화할 블럭</b> 골랐어요</li>
          <li class="${_}">${_==="stuck"?"같은 칸 수(<b>"+p+"칸</b>) 블럭이 없어요 · 주사위를 더 놓거나 선택을 풀어요":x?"재료 골랐어요 (눈금 "+x.pips+")":"<b>반짝이는 블럭</b>을 클릭해 재료로 고르기 <small>같은 "+p+"칸 블럭 "+v.length+"개</small>"}</li>
          <li class="${T}">재료 위 <b>⚒ 강화</b> 버튼을 누르거나 재료를 <b>한 번 더 클릭</b></li>
        </ol>
        <div class="mg-rate">성공 <b>${m}%</b>${l?` → 눈금 <b class="okc">${g.pips+l.pips}</b>`:""}<br>${S}</div>
        <div class="btn-row">
          <button data-act="deselect" class="ghost">선택 취소 <small>ESC</small></button>
          <button data-act="discard-sel" class="ghost danger">대상 버리기</button>
        </div>
      </div>`}else if(e)Wf(f,'<div class="lock-note small">🔒 행군이 시작되면 다시 만질 수 있어요</div>');else{const g=Ze();Wf(f,g?`<div class="side-discard"><button data-act="discard-pending" class="discard-btn ${q1(g)?"suggest":"ghost"}" title="버리면 경험치 ${La}를 돌려받아요 (X)">♻ 버리기 <small>+${La}</small></button><div class="sd-note">놓을 자리가 없거나 눈금이 낮으면 버리고 경험치를 받아요 <small>X</small></div></div>`:"")}}function Wu(i){const t=(s,a)=>i.some(r=>r[0]===s&&r[1]===a);let n="";for(const[s,a]of i){const r=t(s-1,a),o=t(s+1,a),l=t(s,a-1),c=t(s,a+1),d=(f,u)=>!f&&!u?7:0;n+=`<i style="left:${s*qt}px;top:${a*qt}px;width:${ue}px;height:${ue}px;border-radius:${d(l,r)}px ${d(l,o)}px ${d(c,o)}px ${d(c,r)}px"></i>`,o&&(n+=`<i style="left:${s*qt+ue}px;top:${a*qt}px;width:${be}px;height:${ue}px"></i>`),c&&(n+=`<i style="left:${s*qt}px;top:${a*qt+ue}px;width:${ue}px;height:${be}px"></i>`),o&&c&&t(s+1,a+1)&&(n+=`<i style="left:${s*qt+ue}px;top:${a*qt+ue}px;width:${be}px;height:${be}px"></i>`)}return n}let Ir=-1;function j1(){const i=document.getElementById("grid-sum");if(!i)return;const t=q.sum(),e=w.deck.map(o=>Di(o)).sort((o,l)=>o.cost-l.cost),n=[...e].reverse().find(o=>t>=o.cost),s=e.find(o=>t<o.cost),a=Ir!==-1&&t!==Ir,r=t>Ir;Ir=t,i.className=`grid-sum ${n?"can":""} ${a?r?"bump-up":"bump-down":""}`,i.innerHTML=`<span class="gs-label">합산 눈금</span><b class="gs-num">${t}</b>
    <span class="gs-hint">${n?`<span class="gs-ok">⚔ ${n.name} 출격 가능</span>`:""}${s?`<span class="gs-next">${s.name}까지 <b>${s.cost-t}</b></span>`:'<span class="gs-ok">덱 전부 출격 가능</span>'}</span>`}function Xu(i){const t=new Map;for(const e of i){const n=t.get(e.id)??{name:e.name,n:0};n.n++,t.set(e.id,n)}return[...t.values()].map(e=>`${e.name}×${e.n}`).join(" · ")}function qu(i,t=""){const e=Math.min(i.length,6);for(let a=0;a<e;a++)setTimeout(()=>vt.summon(),a*70);const n=i.reduce((a,r)=>a+r.wasted,0),s=Xu(i.map(a=>a.merc));if(w.prep){Zt(`${t}${s} 대기 · 출격을 누르면 함께 출발해요${n?` · 남는 눈금 ${n} 소멸`:""}`,"ok");return}if(Zt(`${t}${i.length>1?`⚔ ${i.length}명 우르르 출격! `:""}${s}${i.length>1?"":" 출격!"}${n?` · 남는 눈금 ${n} 소멸`:""}`,"ok"),i.length>1){const a=document.querySelector(".battle-panel .stage");a&&ki(a,"charge")}}function vo(){const i=q.sum(),t=w.phase==="march",e=w.deck.map(o=>pe.find(l=>l.id===o)).sort((o,l)=>o.cost-l.cost),n=[...e].reverse().find(o=>i>=o.cost),s=e.find(o=>i<o.cost),a=s?q.needFor(s.cost):null,r=w.goalReached;document.body.classList.toggle("goal-lock",r),Mt("merc-panel").innerHTML=`
    ${r?`<div class="summon-line lock-line">🚩 <b>보너스 시간!</b> 몬스터를 잡으면 <b class="gold">🎲 주사위</b> 또는 <b class="gold">🪙 골드</b> · 모은 주사위 <b>${w.bankedDice}</b>개는 다음 스테이지 준비에 더해져요</div>`:`<div class="summon-line"><span class="sum-chip">눈금 <b>${i}</b></span> ${n?w.summonMode==="one"?`누를 때마다 <b class="okc">1명씩</b> ${w.prep?"대기":"출격"} <span class="muted">· ${q.carry?"♻ 남김없이: 남는 눈금은 다음 출격에":"남는 눈금은 사라져요"}</span>`:w.summonMode==="burst"?'용병을 누르면 <b class="okc">눈금이 닿는 만큼 연속 출격</b>':`<b class="okc">${n.name}</b> 출격 가능${i>n.cost?` <span class="muted">(남는 ${i-n.cost} 소멸)</span>`:""}`:'<span class="muted">아직 출격 불가</span>'}${s&&a?` · 다음 <b>${s.name}</b>까지 <b class="gold">${a.left}</b>${a.tight?' <span class="badc">자리 부족</span>':""}`:""}</div>`}
    <div class="mercs">
      ${e.map(o=>{const l=w.canSummon(o.id),c=q.needFor(o.cost),d=l?w.previewSummon(o.id):null,f=d?d.list.filter(g=>g.id===o.id).length:0,u=d?d.list.length-f:0,h=r?"🔒 다음":l?w.summonMode==="burst"?`×${f}${u?` <small>+${u}</small>`:""} ${w.prep?"대기":"출격!"}`:w.prep?"대기":"출격!":i>=o.cost?"대기":`${c.left} 남음`;return`<button class="merc ${l?"on":"off"} ${o===n?"best":""}" data-merc="${o.id}" ${l?"":"disabled"} title="${o.name} · ${o.skill||o.role} · 비용 ${o.cost}${t?"":" (행군 중에만)"}">
          <span class="m-cost" data-tip="비용: 격자 합산 눈금이 이만큼 있어야 1명">${o.cost}</span><span class="m-name">${o.name}</span><span class="kind k-${o.kind} ico" data-tip="${dh[o.kind]}${o.skill?` · ${o.skill}`:""}">${M1[o.kind]}</span>
          <span class="m-hint">${h}</span>
          ${d&&w.summonMode==="burst"?`<span class="m-plan">${Xu(d.list)}${d.wasted?` · 소멸 ${d.wasted}`:""}</span>`:""}
          ${d&&w.summonMode==="one"&&!r?q.carry?i>o.cost?`<span class="m-plan keep">♻ ${i-o.cost} 남김</span>`:"":d.wasted?`<span class="m-plan waste">남는 ${d.wasted} 소멸</span>`:"":""}
        </button>`}).join("")}
    </div>`}let jr=null,Yu=0;function js(){const i=performance.now(),t=jr&&i<jr.until?jr:null,e=Array.from({length:sn},(a,r)=>{const o=t&&r>=t.from&&r<t.to;return`<i class="${r<q.streak?"lit":""} ${o?"pop":""}" style="${o?`animation-delay:${(r-t.from)*.08}s`:""}"></i>`}).join(""),n=!q.isFever()&&q.streak>=sn-2;q.feverLocked;const s=i<Yu;Mt("streak-mini").className=`streak-mini big ${n?"near":""} ${t?"gain":""} ${s?"broke":""}`,Mt("streak-mini").innerHTML=`<span class="sm-label" data-tip="연쇄: 강화에 성공한 칸 수만큼 차요 · ${sn}칸이 차면 격자의 모든 주사위를 하나로 압축">⛓ 강화 연쇄</span><span class="sm-segs">${e}</span><b class="sm-num">${q.streak}<small>/${sn}</small></b>`,Mt("streak-mini").title=`강화에 성공하면 그 블럭 칸 수만큼 차고, 실패하면 0. ${sn} 차면 격자의 모든 주사위를 하나로 압축`,Mt("merge-side").innerHTML=`
    <div class="gauge-label">연쇄 게이지 <b>${q.isFever()?"MAX":`${q.streak}/${sn}`}</b></div>
    <div class="gauge ${n?"near":""} ${q.isFever()?"full":""}" style="grid-template-columns:repeat(${sn},1fr)">${e}</div>
    <div class="small muted">성공 시 칸 수만큼 차고, 실패하면 0. ${sn} 차면 피버 룰렛 (효과 하나)</div>
    <ul class="status">
      <li>불운 보정 <b>${q.pity?`+${q.pity}%`:"없음"}</b></li>
      <li>파괴 방지 <b>${q.protectNext?"다음 1회 적용":"없음"}</b></li>
    </ul>
    <table class="rate">
      <tr><th>칸</th><th>성공률</th><th>실패 시</th></tr>
      ${[1,2,3,4].map(a=>`<tr><td>${a}칸</td><td>${q.mergeChance(a)}%</td><td>${Ca[a].destroyBoth?"둘 다 파괴":"재료만 파괴"}</td></tr>`).join("")}
    </table>`}function ju(){Mt("debug").innerHTML=`
    <div class="btn-row wrap">
      <button data-dbg="add5">주사위 +5</button>
      <button data-dbg="coins">코인 +50</button>
      <button data-dbg="endday">스테이지 즉시 종료 (실패)</button>
      <button data-dbg="win">목표 달성시키기</button>
      <button data-dbg="push">전선 +20m</button>
      <button data-dbg="fever">피버 룰렛 돌리기</button>
      ${Object.keys($n).map(i=>`<button data-dbg="fx-${i}">룰렛: ${$n[i].name}</button>`).join("")}
      <button data-dbg="reset" class="ghost">처음부터</button>
      <button data-dbg="keep-meta" class="${Ys()?"primary":"ghost"}">영구 기록 유지: ${Ys()?"켬 (원정이 끝나도 남음)":"끔 (새 원정마다 초기화 · 개발용)"}</button>
      <button data-dbg="reset-tut" class="ghost">튜토리얼 다시 보기 (처음부터)</button>
      <button data-dbg="reset-meta" class="ghost danger">영구 기록(코인·캠프 업그레이드) 초기화</button>
    </div>`}function K1(){Mt("log").innerHTML=`
    <h3>판정 기록 <span class="muted small">최근 20회</span></h3>
    <ol class="log">${q.log.length?q.log.map(i=>`<li class="${i.success?"ok":"bad"}">${i.success?"성공":"실패"} · ${i.cells}칸 · 확률 ${i.chance}% · 판정 ${i.roll.toFixed(1)}${i.fever?" · 피버 중":""}${i.outcome==="fail-protected"?" · 파괴 방지됨":""}</li>`).join(""):'<li class="muted">아직 없음</li>'}</ol>`}function wn(){var e,n;(e=document.getElementById("assist-roll"))==null||e.classList.toggle("active",Mn.roll),(n=document.getElementById("auto-btn"))==null||n.classList.toggle("active",Ei);const i=document.getElementById("pause-btn");i&&(i.classList.toggle("active",Be),i.textContent=Be?"▶":"⏸"),document.body.classList.toggle("is-paused",Kc());const t=document.getElementById("speed-btn");t&&(t.textContent=`⏩ ×${oi}`,t.classList.toggle("active",oi!==1))}function At(){if(fo&&!w.goalReached&&(fo=!1,oi=Ru,wn()),(w.phase==="camp"||w.phase==="deck")&&!li){const i=w.takeNewUnlocks();i.length&&J1(i)}Eo(),Iu(),R1(),k1(),Aa(),sa(),vo(),js(),ju(),K1(),wn(),jc(),wu(),S1()}let Xf=0,qf=0;function Z1(i,t){const e=Ia[i],n=document.querySelector(".stage");if(!n)return;let s=n.querySelector(".loot-ribbon");s||(s=document.createElement("div"),s.className="loot-ribbon",n.appendChild(s)),s.innerHTML=`<span class="lr-icon">${e.icon}</span><span class="lr-text"><b>${e.name}!</b> <span class="lr-desc">${e.desc}</span></span>${t?`<span class="lr-extra">${t}</span>`:""}`,s.classList.remove("show"),s.offsetWidth,s.classList.add("show"),clearTimeout(qf),qf=window.setTimeout(()=>s.classList.remove("show"),2600)}function J1(i){const t=i.map(n=>Di(n));let e=document.getElementById("unlock-pop");e||(e=document.createElement("div"),e.id="unlock-pop",e.className="unlock-pop",document.getElementById("app").appendChild(e)),e.innerHTML=`<div class="up-card">
    <div class="up-rays"></div>
    <div class="up-kicker">🎉 새 용병 합류!</div>
    <div class="up-list">${t.map(n=>`<div class="up-merc"><span class="mc-art">${ci(n.id,n.kind)}${Ya(n.cost)}</span>
          <b>${n.name}</b><span class="mc-tags">${Ao(n)}</span><span class="up-skill">${n.skill||n.role}</span></div>`).join("")}</div>
    <p class="up-note">${w.canEditDeck?"훈련장에서 편성을 바꿔 덱에 넣을 수 있어요":"다음 편성 때 덱에 넣을 수 있어요"}</p>
    <div class="up-btns">${w.canEditDeck?'<button class="primary" data-act="unlock-deck">편성하러 가기 →</button>':""}<button data-act="unlock-close">확인</button></div>
  </div>`,e.classList.add("show"),vt.fever()}function Zt(i,t="info"){const e=Mt("toast");e.textContent=i,e.className=`toast show ${t}`,clearTimeout(Xf),Xf=window.setTimeout(()=>e.className="toast",1800)}function ki(i,t){i.classList.remove(t),i.offsetWidth,i.classList.add(t)}function Q1(i,t){const e=Mt("cast-fill"),n=Mt("cast-label"),s=Mt("cast-track");s.classList.add("on"),n.textContent="강화 시전 중…",e.style.transition="none",e.style.width="0%",e.offsetWidth,e.style.transition=`width ${t}ms linear`,e.style.width="100%",setTimeout(()=>{s.classList.remove("on"),n.textContent="강화 대기"},t+150)}function tM(i,t,e){const n=Mt("dial"),s=Mt("needle"),a=i.chance*3.6;n.style.background=`conic-gradient(var(--ok) 0deg ${a}deg, var(--bad) ${a}deg 360deg)`,Mt("dial-caption").innerHTML=`성공 확률 <b>${i.chance}%</b> · 판정 중…`;const r=!i.success&&i.chance>=75?2400:1300;return Q1(e,r),s.style.transition="none",s.style.transform="rotate(0deg)",s.offsetWidth,s.style.transition=`transform ${r}ms cubic-bezier(.1,.75,.15,1)`,s.style.transform=`rotate(${1080+i.roll*3.6}deg)`,n.classList.toggle("tense",!i.fever&&t>=sn-2),new Promise(o=>setTimeout(o,r+120))}function eM(){vt.fever(),ki(Mt("fever-fx"),"go"),ki(document.body,"flash")}function nM(i,t){const e=q.streak,n=e>i?e:sn,s=n-i;if(s<=0)return;const a=document.querySelector("#streak-mini .sm-segs"),r=Mt("grid").getBoundingClientRect(),o=a==null?void 0:a.getBoundingClientRect();if(t&&o){const l=r.left+t.x,c=r.top+t.y;Nn("streak-fly",l,c,`⛓ +${s}`,800,{"--tx":`${o.left+o.width/2-l}px`,"--ty":`${o.top+o.height/2-c}px`})}setTimeout(()=>{jr={from:i,to:n,until:performance.now()+1200},js(),vt.sparkle(),setTimeout(()=>js(),1250)},560)}function Oa(i){const t=Mt("grid").querySelector(`.die-label[data-die="${i}"]`);if(!t)return null;const e=parseFloat(t.style.width)||ue-14;return{x:parseFloat(t.style.left)+e/2,y:parseFloat(t.style.top)+e/2,el:t}}function Ku(i,t,e){const n=Mt("grid-fx").getBoundingClientRect();bc(i,n.left+t,n.top+e,130)}function kn(i,t,e,n="",s=900,a={}){const r=document.createElement("div");r.className=i,r.style.left=`${t}px`,r.style.top=`${e}px`;for(const[o,l]of Object.entries(a))r.style.setProperty(o,l);return r.innerHTML=n,Mt("grid-fx").appendChild(r),setTimeout(()=>r.remove(),s),r}const Qi=i=>new Promise(t=>setTimeout(t,i));function Zu(i){return!i.success&&i.chance>=75?1700:1e3}async function iM(i,t,e){const n=Zu(i),s=i.chance*3.6,r=kn("judge-dial",t.x,t.y,'<i class="jd-needle"></i><b>'+i.chance+"%</b>",n+250,{"--okdeg":`${s}deg`}).querySelector(".jd-needle");r.offsetWidth,r.style.transition=`transform ${n}ms cubic-bezier(.1,.75,.15,1)`,r.style.transform=`rotate(${1080+i.roll*3.6}deg)`,e&&(e.el.style.zIndex="6",e.el.style.transition="transform 260ms ease-out",e.el.style.transform=`translate(${(t.x-e.x)*.3}px, ${(t.y-e.y)*.3}px) scale(0.9)`,e.el.classList.add("judging"));let o=0,l=45;for(;o<n-120;)setTimeout(()=>vt.tick(),o),o+=l,l*=1.12;await Qi(n)}async function sM(i,t,e,n,s){n&&(n.el.classList.remove("judging"),n.el.style.transition="transform 200ms cubic-bezier(.6,0,.9,.4), opacity 200ms",n.el.style.transform=`translate(${e.x-n.x}px, ${e.y-n.y}px) scale(0.35)`,n.el.style.opacity="0.2"),Mt("grid").querySelectorAll(`.die-shape[data-die="${i.materialId}"]`).forEach(r=>r.classList.add("absorb")),await Qi(200),At(),vt.sparkle(),kn("fx-ring gold",e.x,e.y,"",600),Ku("fx:merge-ok",e.x,e.y);for(let r=0;r<14;r++){const o=r/14*Math.PI*2+Math.random()*.3,l=38+Math.random()*34;kn("fx-spark",e.x,e.y,"",700,{"--dx":`${Math.cos(o)*l}px`,"--dy":`${Math.sin(o)*l}px`})}kn("fx-float gold",e.x,e.y-26,`+${i.newPips-s}`,1e3),kn("fx-stamp ok",e.x,e.y-52,"강화 성공!",1100);const a=Oa(t);if(a){a.el.classList.add("powered-up");const r=a.el.querySelector(".pip");r&&await Ju(r,s,i.newPips,420)}Mt("grid").querySelectorAll(`.die-shape[data-die="${t}"]`).forEach(r=>r.classList.add("powered")),await Qi(200)}async function aM(i,t,e,n){if(i.outcome==="fail-protected"){e&&(e.el.classList.remove("judging"),e.el.style.transition="transform 220ms ease-out",e.el.style.transform="",kn("fx-ring shield",e.x,e.y,"",700),kn("fx-stamp shield",e.x,e.y-40,"🛡 방어!",1100)),vt.crack(),await Qi(500),At();return}for(const s of t){const a=Oa(s);a&&a.el.classList.add("cracking")}vt.crack(),await Qi(260),vt.shatter(),ki(Mt("grid-panel"),"shake");for(const s of t){const a=Oa(s);if(Mt("grid").querySelectorAll(`[data-die="${s}"]`).forEach(r=>r.style.visibility="hidden"),!!a){kn("fx-ring bad",a.x,a.y,"",500),Ku("fx:merge-fail",a.x,a.y);for(let r=0;r<12;r++){const o=r/12*Math.PI*2+Math.random()*.5,l=24+Math.random()*40;kn("fx-shard",a.x,a.y,"",900,{"--dx":`${Math.cos(o)*l}px`,"--dy":`${Math.sin(o)*l-10}px`,"--rot":`${Math.random()*540-270}deg`,"--c":n[s]??"#ccc"})}kn("fx-stamp bad",a.x,a.y-36,"깨짐!",1e3)}}await Qi(450),At()}async function Yc(i,t){var h;const e=q.streak,n=q.grid.get(t),s=q.grid.get(i),a=(n==null?void 0:n.die.pips)??0,r={};n&&(r[t]=pn(n.die.cells.length)),s&&(r[i]=pn(s.die.cells.length));const o=Oa(t),l=Oa(i),c=q.merge(i,t);if(Gt=null,!c.ok){Zt(c.reason,"bad"),At();return}ye=!0,(h=Mt("grid").querySelector(".grid-merge-btn"))==null||h.remove(),tM(c,e,null),o?await iM(c,o,l):await Qi(Zu(c));const d=Mt("dial-caption");if(c.success)d.innerHTML=`성공 확률 ${c.chance}% · 판정 ${c.roll.toFixed(1)} → <b class="okc">성공!</b>`,o?await sM(c,t,o,l,a):At(),nM(e,o);else{d.innerHTML=`성공 확률 ${c.chance}% · 판정 ${c.roll.toFixed(1)} → <b class="badc">실패</b>`;const g=c.outcome==="fail-both"?[i,t]:c.outcome==="fail-material"?[i]:[];await aM(c,g,l,r),e>0&&(Yu=performance.now()+700,js(),setTimeout(()=>js(),720))}ye=!1;const f=!!q.grid.get(t),u=f&&q.grid.items.some(g=>g.die.id!==t&&q.canMerge(g.die.id,t)===null);$t=u?t:null,f&&!u&&Zt("더 합칠 재료가 없어서 강화 상태를 풀었어요","info"),At(),c.feverTriggered&&await oM()}const Ss=["sure","miss","chain","maxroll","rain","miss","strike","rush"],Yf={sure:"#e8c13a",maxroll:"#a46be8",chain:"#ff9a3c",rain:"#5b8def",strike:"#ef5a5a",rush:"#4fd18b",miss:"#3a3d55"},jf=i=>i==="miss"?"꽝":$n[i].icon;function rM(i){const t=Mt("roulette"),e=Ss.length,n=360/e,s=Ss.map((v,m)=>`${Yf[v]} ${m*n}deg ${(m+1)*n}deg`).join(", "),a=Ss.map((v,m)=>{const p=m*n+n/2,S=v==="miss"?"꽝":$n[v].name;return`<div class="r-label ${v==="miss"?"miss":""}" style="transform: rotate(${p}deg) translateY(-96px) rotate(${-p}deg)"><span>${jf(v)}</span>${v==="miss"?"":`<b>${S}</b>`}</div>`}).join("");t.innerHTML=`
    <div class="r-box">
      <div class="r-title">피버 룰렛!</div>
      <div class="r-wheel-wrap">
        <div class="r-pointer">▼</div>
        <div class="r-wheel" id="r-wheel" style="background: conic-gradient(${s})">${a}<div class="r-hub">★</div></div>
      </div>
      <div class="r-result" id="r-result"></div>
    </div>`,t.className="roulette show";const r=Ss.indexOf(i),o=Ss[(r+1)%e]==="miss"?1:Ss[(r-1+e)%e]==="miss"?-1:0;let l=(Math.random()-.5)*n*.5;o&&Math.random()<.55&&(l=o*(n/2-2-Math.random()*5));const c=r*n+n/2+l,d=360*6-c,f=3600,u=Mt("r-wheel");u.style.transition="none",u.style.transform="rotate(0deg)",u.offsetWidth,u.style.transition=`transform ${f}ms cubic-bezier(.12,.72,.1,1)`,u.style.transform=`rotate(${d}deg)`;let h=0,g=55;for(;h<f-150;)setTimeout(()=>vt.tick(),h),h+=g,g*=1.09;return new Promise(v=>setTimeout(()=>{const m=$n[i];Mt("r-result").innerHTML=`<b style="color:${Yf[i]}">${jf(i)} ${m.name}!</b><span>${m.desc}</span>`,Mt("r-result").classList.add("show"),vt.fever(),ki(document.body,"flash"),setTimeout(()=>{t.className="roulette",v()},1500)},f+100))}function Ju(i,t,e,n){return new Promise(s=>{const a=performance.now(),r=()=>{const o=Math.min(1,(performance.now()-a)/n);i.textContent=String(Math.round(t+(e-t)*o)),o<1?requestAnimationFrame(r):s()};setTimeout(()=>{i.textContent=String(e),s()},n+200),requestAnimationFrame(r)})}async function Qu(i,t){var u,h,g;const e=Mt("grid"),n=((u=w.game.grid.get(t))==null?void 0:u.die.pips)??0;let s=n-i.reduce((v,m)=>v+m.gained,0);const a=ue-14,r={x:.5*qt-be/2-a/2,y:.5*qt-be/2-a/2},o=document.createElement("div");o.className="chain-collector",o.style.left=`${r.x}px`,o.style.top=`${r.y}px`,o.style.width=`${a}px`,o.style.height=`${a}px`,o.innerHTML=`<b>${s}</b><small>연쇄 0</small>`;const l=o.querySelector("b"),c=o.querySelector("small"),d=(v,m)=>{const p=e.querySelector(`.die-label[data-die="${v}"]`);if(e.querySelectorAll(`.die-shape[data-die="${v}"]`).forEach(_=>_.classList.add("absorb")),!p)return;const S=r.x-parseFloat(p.style.left),x=r.y-parseFloat(p.style.top);p.style.zIndex="10",p.style.transition=`transform ${m}ms cubic-bezier(.5,0,.9,.6), opacity ${m}ms`,p.style.transform=`translate(${S}px, ${x}px) scale(0.7)`};d(t,320),await new Promise(v=>setTimeout(v,320)),(h=e.querySelector(`.die-label[data-die="${t}"]`))==null||h.remove(),e.appendChild(o),vt.place();let f=340;for(let v=0;v<i.length;v++){const m=i[v],p=Math.max(140,f-60);d(m.materialId,p),await new Promise(x=>setTimeout(x,p)),(g=e.querySelector(`.die-label[data-die="${m.materialId}"]`))==null||g.remove(),vt.success(Math.min(14,v+2)),c.textContent=`연쇄 ${v+1}`,o.classList.remove("hit"),o.offsetWidth,o.classList.add("hit");const S=document.createElement("div");S.className="chain-plus",S.textContent=`+${m.gained}`,S.style.left=`${r.x+a}px`,S.style.top=`${r.y}px`,e.appendChild(S),setTimeout(()=>S.remove(),700),await Ju(l,s,s+m.gained,Math.max(120,f-80)),s+=m.gained,f=Math.max(160,f*.82)}o.classList.add("final"),vt.fever(),Zt(`💥 연쇄 ${i.length}! 눈금 ${n} 주사위 완성 · 빈칸을 마음껏 채워요`,"ok"),await new Promise(v=>setTimeout(v,650))}async function oM(){var e;ye=!0,$t=null,Gt=null,ki(Mt("grid-panel"),"flash"),vt.fever(),await new Promise(n=>setTimeout(n,350));const i=w.applyFeverEffect("chain"),t=(e=w.game.grid.items[0])==null?void 0:e.die.id;t!=null&&i.length?(Zt(`⛓ 연쇄 ${sn}! 격자의 모든 주사위를 하나로 압축해요`,"ok"),await Qu(i,t)):Zt(`⛓ 연쇄 ${sn}! 압축할 주사위가 하나뿐이었어요`,"ok"),ye=!1,At()}async function Kf(){var e;Zi=!0,ye=!0,$t=null,Gt=null,eM(),await new Promise(n=>setTimeout(n,700));const i=dc??w.pickFeverEffect();dc=null,await rM(i);const t=w.applyFeverEffect(i);if(Zi=!1,i==="chain"){const n=(e=w.game.grid.items[0])==null?void 0:e.die.id;n!=null?await Qu(t,n):Zt("💥 격자가 비어 있었어요. 빈칸을 마음껏 채워요!","ok")}i!=="chain"&&Zt(`${$n[i].icon} ${$n[i].name}! ${$n[i].desc}`,"ok"),ye=!1,At()}function tp(i){const t=Mt("grid").getBoundingClientRect(),e=Math.floor((i.clientX-t.left+be/2)/qt),n=Math.floor((i.clientY-t.top+be/2)/qt);return e<0||n<0||e>=q.grid.w||n>=q.grid.h?null:{x:e,y:n}}document.addEventListener("pointerdown",i=>{!i.target.closest("#hand-shape")||!Ze()||w.gridLocked||ye||(i.preventDefault(),we={sx:i.clientX,sy:i.clientY,moved:!1,el:null,touch:i.pointerType!=="mouse",origin:null})});document.addEventListener("pointermove",i=>{var h;if(!we||!q.pending)return;if(!we.moved){if(Math.hypot(i.clientX-we.sx,i.clientY-we.sy)<8)return;we.moved=!0,Eu(q.grid.w);const g=document.createElement("div");g.className="drag-ghost",g.innerHTML=Gu(q.pending),g.style.setProperty("--cell",`${ue}px`),document.body.appendChild(g),we.el=g,Pn=null}const t=q.pending.cells,e=(Math.max(...t.map(g=>g[0]))+1)*qt-be,n=(Math.max(...t.map(g=>g[1]))+1)*qt-be,s=i.clientX-e/2,a=i.clientY-n/2-(we.touch?n/2+36:0);we.el&&(we.el.style.transform=`translate(${s}px, ${a}px)`);const r=ja.getBoundingClientRect(),o=Math.round((s-r.left)/qt),l=Math.round((a-r.top)/qt),c=s+e>r.left-qt/2&&s<r.right+qt/2&&a+n>r.top-qt/2&&a<r.bottom+qt/2,[d,f]=qa(t),u=c?{x:o+d,y:l+f}:null;we.origin=c?{x:o,y:l}:null,(h=we.el)==null||h.classList.toggle("over",c),((u==null?void 0:u.x)!==(me==null?void 0:me.x)||(u==null?void 0:u.y)!==(me==null?void 0:me.y))&&(me=u,sa())});function ep(i,t=!1){var n;if(!we)return;const e=we;if(we=null,(n=e.el)==null||n.remove(),!!q.pending){if(!e.moved){!t&&i.type==="pointerup"&&(q.rotatePending(),vt.tick(),At());return}me=null,!t&&e.origin&&(q.placePending(e.origin.x,e.origin.y)?vt.place():Zt("여기엔 안 들어가요 · 회전하거나 다른 자리에 놓아요","bad")),At()}}document.addEventListener("pointerup",i=>ep(i));document.addEventListener("pointercancel",i=>ep(i,!0));document.querySelectorAll(".modal").forEach(i=>i.addEventListener("click",t=>{t.target===i&&i.id!=="debug-modal"&&(i.classList.remove("show"),i.id==="camp-sheet"&&(je=null))}));const ja=Mt("grid");ja.addEventListener("pointerdown",i=>{Xa=i.pointerType||"mouse"});ja.addEventListener("mousemove",i=>{if(ye||w.gridLocked||we||Xa!=="mouse")return;const t=tp(i);(t==null?void 0:t.x)===(me==null?void 0:me.x)&&(t==null?void 0:t.y)===(me==null?void 0:me.y)||(me=t,(Ze()||$t!=null)&&sa())});ja.addEventListener("mouseleave",()=>{we||Xa!=="mouse"||(me=null,(Ze()||$t!=null)&&!ye&&sa())});qc.addEventListener("contextmenu",i=>{if(i.preventDefault(),!(w.gridLocked||ye)){if(Ze()){q.rotatePending(),At();return}if($t!=null||Gt!=null){$t=null,Gt=null,At();return}np()}});function np(){return w.gridLocked||ye||Ze()?!1:!q.pending&&!q.rolling&&q.unconfirmed>0&&q.roll()?(vt.roll(),$t=null,Gt=null,At(),!0):!1}let Ln=null,Zf="",Ra=null;function jc(){const i=Ze();if(!(!!i&&!!Ra&&!we&&!w.gridLocked&&!ye&&!document.querySelector(".at-root"))){Ln&&(Ln.style.display="none");return}Ln||(Ln=document.createElement("div"),Ln.className="cursor-ghost",document.body.appendChild(Ln));const e=`${i.id}|${JSON.stringify(i.cells)}|${i.pips}|${ue}`;e!==Zf&&(Zf=e,Ln.style.setProperty("--cell",`${ue}px`),Ln.innerHTML=Gu(i));const[n,s]=qa(i.cells);Ln.style.display="block",Ln.style.transform=`translate(${Ra.x-(n*qt+ue/2)}px, ${Ra.y-(s*qt+ue/2)}px)`}document.addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(Ra={x:i.clientX,y:i.clientY},jc())});document.addEventListener("mouseleave",()=>{Ra=null,jc()});ja.addEventListener("click",i=>{if(ye||w.gridLocked||i.target.closest("button"))return;const t=tp(i);if(!t)return;if(Ze()){const n=q.grid.occupant(t.x,t.y);if(n&&q.holdPending()){$t=n.die.id,Gt=null,Zt("손의 주사위는 보관함에 넣어 뒀어요","info"),At();return}const[s,a]=qa(q.pending.cells);if(Xa!=="mouse"&&((Pn==null?void 0:Pn.x)!==t.x||(Pn==null?void 0:Pn.y)!==t.y)){Pn=t,me=t,sa(),q.grid.canPlace(q.pending.cells,t.x-s,t.y-a)||Zt("여기엔 안 들어가요 · 회전하거나 다른 칸을 눌러요","bad");return}Pn=null,q.placePending(t.x-s,t.y-a)?(vt.place(),me=null):Zt("여기엔 들어가지 않아요. 회전하거나 다른 곳을 골라요","bad"),At();return}const e=q.grid.occupant(t.x,t.y);if(e)if($t==null)$t=e.die.id;else if($t===e.die.id)$t=null,Gt=null;else{const n=q.canMerge(e.die.id,$t);if(n===null){if(Gt===e.die.id){Yc(Gt,$t);return}Gt=e.die.id}else Zt(`${n} · 강화 대상을 바꿨어요`,"info"),$t=e.die.id,Gt=null}else{if($t==null&&np())return;$t=null,Gt=null}At()});function Kc(){return Be&&w.phase==="march"}const lM="#dice-panel, #grid-panel, #merc-panel, #merge-modal";let Jf=0;for(const i of["pointerdown","mousedown","touchstart","click","dblclick","contextmenu"])window.addEventListener(i,t=>{var n;if(!Kc())return;const e=t.target;!((n=e==null?void 0:e.closest)!=null&&n.call(e,lM))||e.closest('[data-speed="pause"]')||(t.preventDefault(),t.stopPropagation(),i==="click"&&performance.now()-Jf>1200&&(Jf=performance.now(),Zt("⏸ 일시정지 중엔 조작할 수 없어요 · ▶ 계속을 눌러요","info")))},{capture:!0,passive:!1});document.addEventListener("keydown",i=>{document.querySelector(".at-root")||Kc()&&i.key!==" "&&i.key!=="Escape"||((i.key==="r"||i.key==="R"||i.key==="ㄱ")&&!w.gridLocked&&Ze()&&(q.rotatePending(),At()),i.key==="Escape"&&(w.deckOverCamp&&!document.querySelector(".modal.show")&&w.cancelDeck(),document.querySelectorAll(".modal.show").forEach(t=>t.classList.remove("show")),$t=null,Gt=null,At()),(i.key==="x"||i.key==="X"||i.key==="ㅌ")&&Ze()&&!w.gridLocked&&(Vu(q.pending),q.discardPending(),At()),i.key===" "&&(i.preventDefault(),Be=!Be,wn()))});let ip=0;function ga(){ip++,w=Au(),_c=0,q=w.game,$t=null}let Qf=0;document.addEventListener("click",i=>{const t=i.target.closest(".st-ico");document.querySelectorAll(".st-ico.tip-on").forEach(e=>e!==t&&e.classList.remove("tip-on")),t&&(t.classList.toggle("tip-on"),clearTimeout(Qf),Qf=window.setTimeout(()=>t.classList.remove("tip-on"),1800))});let th=0;window.addEventListener("resize",()=>{clearTimeout(th),th=window.setTimeout(()=>At(),120)});function eh(){xe=null,yn=null,Sc(null),At()}async function cM(){if(!xe||As)return;const i={...xe.bg&&Object.keys(xe.bg).length?{bg:xe.bg}:{},...xe.screen&&Object.keys(xe.screen).length?{screen:xe.screen}:{}},t=!Object.keys(i).length;As=!0,At();try{await xm("layout:camp",t?null:{file:"",...i}),As=!1,xe=null,Sc(null),Zt("이름표 배치를 저장했어요","ok")}catch(e){As=!1,Zt(`저장하지 못했어요: ${e instanceof Error?e.message:e}`,"bad")}At()}function sp(){const i=document.querySelector("#camp .camp-stage");if(!i)return null;const t=i.getBoundingClientRect();return t.width&&t.height?{r:t,aspect:t.width/t.height}:null}window.addEventListener("pointerdown",i=>{if(!xe)return;const t=i.target.closest(".camp-spot"),e=sp();if(!t||!e)return;const n=t.dataset.spot,s=Tc(n,e.aspect);yn={id:n,dx:i.clientX-(e.r.left+s.x*e.r.width),dy:i.clientY-(e.r.top+s.y*e.r.height),moved:!1},t.classList.add("dragging"),i.preventDefault()});window.addEventListener("pointermove",i=>{if(!xe||!yn)return;const t=sp();if(!t)return;const e=(i.clientX-yn.dx-t.r.left)/t.r.width,n=(i.clientY-yn.dy-t.r.top)/t.r.height,s=Ec();xe[s]={...xe[s]??{},[yn.id]:Hm(Math.max(.02,Math.min(.98,e)),Math.max(.06,Math.min(1,n)),t.aspect)},yn.moved=!0;const a=Tc(yn.id,t.aspect),r=document.querySelector(`#camp-spots .camp-spot[data-spot="${yn.id}"]`);r&&Object.assign(r.style,{left:`${a.x*100}%`,top:`${a.y*100}%`})});window.addEventListener("pointerup",()=>{yn&&(yn=null,At())});function dM(){if(document.querySelector(".at-root"))return;const i=Be;Be=!0,wn();const t=document.createElement("div");document.body.appendChild(t),d1(t,{onClose:()=>{t.remove(),Be=i,wn(),At()}})}function fM(){Pu=!0;const i=document.getElementById("asset-btn");i&&(i.hidden=!1)}(async()=>{const i=window.claude,t=i!=null&&i.use?await i.use("user").catch(()=>null):null;!t||!await t.canEdit().catch(()=>!1)||(fM(),At())})();qc.addEventListener("click",i=>{var c,d,f,u;const t=i.target.closest("button");if(!t||t.disabled)return;if(t.dataset.act==="asset-tool"){dM();return}if(t.dataset.act==="give-up"){performance.now()<Wr?(Wr=0,Ei&&nh(),ye=!1,Zi=!1,Mt("roulette").className="roulette",ga(),Zt("🏳 원정을 포기했어요. 새 원정을 준비해요","info"),At()):(Wr=performance.now()+3e3,Eo());return}if(t.dataset.act==="hold"){q.holdPending()?vt.place():Zt("보관함이 꽉 찼어요","bad"),At();return}if(t.dataset.act==="take-held"){q.takeHeld(Number(t.dataset.i))&&($t=null,Gt=null,vt.place(),uo=performance.now()+400),At();return}if(t.dataset.act==="auto"){nh();return}if(t.dataset.act==="assist-roll"||t.dataset.act==="assist-place"){const h=t.dataset.act==="assist-roll"?"roll":"place";Mn[h]=!Mn[h],Lu(),wn(),Aa(),Zt(`${h==="roll"?"🎲 자동 굴리기":"📦 자동 배치"} ${Mn[h]?"켬":"끔"}`,"info");return}if(t.dataset.act==="speed-cycle"){const h=[1,2,4];oi=h[(h.indexOf(oi)+1)%h.length],Be=!1,wn();return}if(t.dataset.act==="merge-info"||t.dataset.act==="open-debug"){Mt(t.dataset.act==="merge-info"?"merge-modal":"debug-modal").classList.add("show");return}if(t.dataset.act==="close-modal"){t.closest("#camp-sheet")&&(je=null),(c=t.closest(".modal"))==null||c.classList.remove("show");return}if(t.dataset.act==="camp-layout"){xe?eh():(xe=structuredClone(Eh()),Sc(xe),je=null,At());return}if(t.dataset.act==="layout-cancel"){eh();return}if(t.dataset.act==="layout-reset"&&xe){delete xe[Ec()],At();return}if(t.dataset.act==="layout-save"&&xe){cM();return}if(t.dataset.act==="camp-spot"){if(xe)return;je=t.dataset.spot,vt.place(),Hu();return}const e=t.dataset.speed;if(e){e==="pause"?Be=!Be:(oi=Number(e),Be=!1),wn();return}if(ye)return;const n=["rotate","discard-pending","discard-sel","do-merge","clear-grid"];if(w.gridLocked&&(t.id==="roll-btn"||n.includes(t.dataset.act??"")))return;if(t.id==="roll-btn"){q.roll()&&(vt.roll(),$t=null),At();return}const s=t.dataset.act;if(s==="rotate"&&q.rotatePending(),s==="discard-pending"&&Ze()&&(Vu(q.pending),q.discardPending()),s==="discard-sel"&&$t!=null&&(q.discardPlaced($t),$t=null,Gt=null),s==="clear-grid")if(performance.now()<Xr){Xr=0;const h=q.clearGrid();$t=null,Gt=null,vt.fail(),Zt(`격자를 비웠어요 · 주사위 ${h}개 버림`,"info")}else Xr=performance.now()+3e3,setTimeout(()=>sa(),3050);if(s==="deselect"&&($t=null,Gt=null),s==="do-merge"&&$t!=null&&Gt!=null){Yc(Gt,$t);return}if(s==="to-camp"&&(w.toCamp(),Xi=w.deckEditReason==="fail"),s==="next-day"&&(je=null,w.nextDay()),s==="open-deck"&&(Xi=!1,je=null,w.openDeck()),s==="dismiss-prompt"&&(Xi=!1),(s==="unlock-close"||s==="unlock-deck")&&((d=document.getElementById("unlock-pop"))==null||d.classList.remove("show")),s==="unlock-deck"&&w.canEditDeck&&(Xi=!1,je=null,w.openDeck()),s==="confirm-deck"&&w.confirmDeck()&&g1(w.deck),s==="deck-cancel"&&(ze=null,He=null,w.cancelDeck()),s==="restart"&&ga(),w.phase==="deck"){const h=t.dataset.deckSel,g=t.dataset.dexSel;h&&(ze=ze===h?null:h),g&&(He=He===g?null:g),(h||g)&&vt.place();const v=t.dataset.act;if(v==="deck-close"&&(ze=null),v==="dex-close"&&(He=null),v==="deck-remove"&&ze&&(w.deck=w.deck.filter(m=>m!==ze),ze=null,He=null),v==="dex-add"&&He&&w.deck.length<Mi&&(w.deck=[...w.deck,He],ze=null,He=null,vt.summon()),v==="dex-swap"&&He&&ze){const m=ze,p=He;w.deck=w.deck.map(S=>S===m?p:S),ze=null,He=null,vt.summon(),Zt(`⇄ ${Di(m).name} 빼고 ${wo(Di(p).name,"을","를")} 넣었어요`,"ok")}}const a=t.dataset.buy;if(a){const h=t.getBoundingClientRect();if(w.buy(a)){Ti={id:a,at:performance.now()},At(),B1(a,h);return}}const r=t.dataset.card,o=t.dataset.replace;if(r&&w.blessFull&&((f=w.cardOffer)!=null&&f.includes(r))&&!w.cards.includes(r)){bn=r,vt.place(),At();return}if(r&&w.pickCard(r)||o!=null&&bn&&w.pickCard(bn,Number(o))){const h=r??bn;bn=null,vt.sparkle();const g=Bn.get(h);Zt(`${g.icon} 가호 '${g.name}'를 받았어요`,"ok"),vc=w.cards.length-1,setTimeout(()=>{vc=-1},1300),w.toCamp(),Xi=w.deckEditReason==="fail",At();return}if(t.dataset.act==="bless-back"){bn=null,At();return}if(t.dataset.act==="bless-skip"){bn=null,w.skipCard(),w.toCamp(),Xi=w.deckEditReason==="fail",At();return}if(t.dataset.act==="launch"){const h=w.waitingCount;if(h===0&&performance.now()>=Ta){Ta=performance.now()+3e3,vt.fail(),Zt("⚠ 아직 대기 중인 용병이 없어요 · 주사위를 굴려 용병을 뽑고 출격해요","info"),fc(),setTimeout(()=>fc(),3050);return}Ta=0,w.launch();for(let g=0;g<Math.min(6,Math.max(1,h));g++)setTimeout(()=>vt.summon(),g*70);if(Zt(h?`⚔ ${h}명 출격!`:"⚔ 출격! 용병 없이 본진만 출발해요","ok"),h>1){const g=document.querySelector(".battle-panel .stage");g&&ki(g,"charge")}At();return}const l=t.dataset.merc;if(l){const h=w.summonAll(l);h.length&&($t!=null&&!q.grid.get($t)&&($t=null),Gt!=null&&!q.grid.get(Gt)&&(Gt=null),qu(h))}switch(t.dataset.dbg){case"add5":q.addDice(5);break;case"coins":w.coins+=50;break;case"endday":w.phase==="march"&&w.endDay();break;case"push":w.phase==="march"&&(w.battle.progress+=20);break;case"win":w.phase==="march"&&(w.battle.boss?w.battle.boss.hp=0:w.battle.progress=w.target+15,w.endDay());break;case"fever":Kf();return;case"reset":ga();break;case"keep-meta":{const h=!Ys();try{localStorage.setItem(v1,h?"1":"0"),h||localStorage.removeItem(lo)}catch{}co="",h&&wu(),Zt(h?"🏕 영구 기록 유지 켬: 코인·캠프 업그레이드가 원정이 끝나도 남아요":"🧪 영구 기록 유지 끔: 새 원정마다 처음 상태로 시작해요","info"),ju();break}case"reset-tut":h1(),document.querySelectorAll(".modal.show").forEach(h=>h.classList.remove("show")),ga(),At();break;case"reset-meta":try{localStorage.removeItem(lo)}catch{}co="",w.coins=0,w.bought={},ga();break;default:if((u=t.dataset.dbg)!=null&&u.startsWith("fx-")){dc=t.dataset.dbg.slice(3),Kf();return}}At()});function nh(){Ei=!Ei,qr=0,document.body.classList.toggle("auto-on",Ei),wn(),Zt(Ei?"🤖 자동 전투 시작! 굴리기·배치·강화·출격을 알아서 해요":"🤖 자동 전투 끔","info")}function hM(){const i=g0(w,{merge:(t,e)=>void Yc(t,e)});switch(i.type){case"roll":vt.roll();break;case"place":case"take":vt.place();break;case"summon":qu(i.all,"🤖 ");break;case"launch":vt.summon();break;case"merge-ui":case"idle":return}At()}function uM(i){const t=["#ffd34d","#ff9a3c","#4fd18b","#7aa2ff","#ff7aa2","#ffffff"];return Array.from({length:i},()=>{const e=Math.random()*100,n=Math.random()*.5,s=1.4+Math.random()*1.2,a=Math.floor(Math.random()*720-360),r=t[Math.floor(Math.random()*t.length)];return`<i style="left:${e}%;background:${r};animation-delay:${n}s;animation-duration:${s}s;--rot:${a}deg"></i>`}).join("")}function pM(i){const t=i.success?i.boss?"boss":"clear":"fail",e=$a(`ui:emblem-${t}`);if(e)return`<img class="rc-emblem-svg" src="${e}" alt="">`;const n={clear:"달성",boss:"함락",fail:"실패"}[t],s={clear:"#2fae6a",boss:"#8a3fd1",fail:"#c0392b"}[t],a=o=>Array.from({length:6},(l,c)=>{const d=(-80+c*26)*(Math.PI/180),f=50+o*Math.cos(d)*36,u=52+Math.sin(d)*34;return`<ellipse cx="${f.toFixed(1)}" cy="${u.toFixed(1)}" rx="7" ry="3.4" transform="rotate(${(o*d*180/Math.PI+o*60).toFixed(0)} ${f.toFixed(1)} ${u.toFixed(1)})" fill="url(#em-leaf)"/>`}).join("");let r="";return t==="clear"?r=`${a(1)}${a(-1)}
      <circle cx="50" cy="48" r="27" fill="url(#em-gold)" stroke="#fff3c4" stroke-width="2"/>
      <circle cx="50" cy="48" r="21" fill="none" stroke="#b07a10" stroke-width="1.5" stroke-dasharray="2 3"/>
      <path d="M50 32 l4.6 9.6 l10.4 1.4 l-7.6 7.2 l1.9 10.4 l-9.3 -5 l-9.3 5 l1.9 -10.4 l-7.6 -7.2 l10.4 -1.4z" fill="#fff8dc" stroke="#b07a10" stroke-width="1.2"/>`:t==="boss"?r=`${a(1)}${a(-1)}
      <path d="M50 20 l26 9 v18 q0 20 -26 31 q-26 -11 -26 -31 v-18z" fill="url(#em-royal)" stroke="#ffe08a" stroke-width="2.5"/>
      <path d="M36 52 l4 -14 l6 7 l4 -10 l4 10 l6 -7 l4 14z" fill="url(#em-gold)" stroke="#fff3c4" stroke-width="1"/>
      <circle cx="50" cy="35" r="2" fill="#ef5a5a"/><rect x="36" y="53" width="28" height="4" rx="1.5" fill="url(#em-gold)"/>`:r=`<path d="M50 22 l24 8 v17 q0 19 -24 29 q-24 -10 -24 -29 v-17z" fill="url(#em-iron)" stroke="#9aa0b0" stroke-width="2.5"/>
      <path d="M52 24 l-6 14 l7 6 l-8 12 l5 8" stroke="#2a2433" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
      <path d="M38 40 l24 22 M62 40 l-24 22" stroke="#ef5a5a" stroke-width="4" stroke-linecap="round" opacity="0.9"/>`,`<svg class="rc-emblem-svg" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="em-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset="0.5" stop-color="#ffcc3a"/><stop offset="1" stop-color="#d9901a"/></linearGradient>
      <linearGradient id="em-leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9be37a"/><stop offset="1" stop-color="#3f9a4a"/></linearGradient>
      <linearGradient id="em-royal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a5ae8"/><stop offset="1" stop-color="#4a1f8a"/></linearGradient>
      <linearGradient id="em-iron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4d9e4"/><stop offset="0.55" stop-color="#9aa2b4"/><stop offset="1" stop-color="#666e82"/></linearGradient>
    </defs>
    ${r}
    <path d="M18 76 h64 l-6 8 l6 8 h-64 l6 -8z" fill="${s}" stroke="rgba(255,255,255,0.5)" stroke-width="1"/>
    <text x="50" y="88.5" text-anchor="middle" font-size="11" font-weight="900" fill="#fff" letter-spacing="2">${n}</text>
  </svg>`}function ih(i,t){const e=Bn.get(i),n=yl[e.family],s=e.shop?w.itemLevel(e.shop):0,a=w.cardLevelOf(e.id),r=a>0&&a<Ua(e),o=a?r?`⬆ 합치기 Lv${a}→${a+1}`:"✔ 보유 중":to[e.rarity].name;return`<button class="ab-card r-${e.rarity} ${r?"merge":a?"owned":""}" ${t?`data-card="${e.id}"`:"disabled"} style="--fam:${n.color}">
    <span class="ab-rar">${o}</span>
    <span class="ab-ico">${e.icon}</span>
    <b class="ab-name">${e.name}</b>
    <span class="ab-fam">${n.name}</span>
    <span class="ab-desc">${e.desc}</span>
    ${e.shop?`<span class="ab-lv">${Ri(e.shop,s)} → ${Ri(e.shop,s+1)}</span>`:""}
  </button>`}function ap(i,t=""){const e=Bn.get(i),n=w.cardLevelOf(i);return`<div class="tt-bless r-${e.rarity}"><b>${e.icon} ${e.name}${n?Ua(e)>1?` Lv${n}/${Ua(e)}`:" · 보유 중":""}</b><span class="tt-tags"><i class="tt-rar">${to[e.rarity].name}</i><i style="color:${yl[e.family].color}">${yl[e.family].name}</i></span><p>${e.desc}</p><small>이번 원정에만 효과${t?` · ${t}`:""}</small></div>`.replace(/&/g,"&amp;").replace(/"/g,"&quot;")}function rp(i={}){const t=Array.from({length:Ji},(e,n)=>{const s=w.cards[n];if(!s)return'<span class="bless-slot empty" data-tip="빈 가호 칸 · 스테이지를 마치면 가호를 하나 골라 채워요"></span>';const a=Bn.get(s),r=ap(a.id,i.pick?"눌러서 이 가호를 빼고 새 가호로 바꿔요":"");return i.pick?`<button class="bless-slot r-${a.rarity}" data-replace="${n}" data-tip-html="${r}"><span>${a.icon}</span><small>${a.name}</small></button>`:`<span class="bless-slot r-${a.rarity} ${i.mark===n?"just":""}" data-tip-html="${r}">${a.icon}${w.cardLevelOf(a.id)>1?`<i class="bs-lv">${w.cardLevelOf(a.id)}</i>`:""}</span>`}).join("");return`<div class="bless-bar ${i.pick?"pick":""}"><span class="bb-label" data-tip="가호: 이번 원정에만 효과 · ${Ji}칸까지, 가득 차면 바꿔서 받아요">✨</span>${t}</div>`}let vc=-1,bn=null;function mM(){const i=w.cardOffer;if(!(i!=null&&i.length))return'<button data-act="to-camp" class="primary rc-go">캠프로 →</button>';if(bn&&i.includes(bn)){const t=Bn.get(bn);return`<div class="rc-cards">
      <div class="rc-cards-h">✨ 가호 칸이 가득 찼어요 <span class="muted">새 가호 <b>${t.icon} ${t.name}</b>${wo(t.name,"과","와").slice(t.name.length)} 바꿀 가호를 고르세요 · 뺀 가호의 효과는 사라져요</span></div>
      ${rp({pick:!0})}
      <div class="rc-cards-row one">${ih(bn,!1)}</div>
      <div class="bless-actions"><button class="ghost" data-act="bless-back">← 다른 가호 보기</button><button class="ghost" data-act="bless-skip">이번엔 받지 않기</button></div>
    </div>`}return`<div class="rc-cards">
    <div class="rc-cards-h">✨ 가호 <span class="rc-temp">이번 원정에만 · 원정이 끝나면 사라져요</span><span class="muted">하나를 고르면 캠프로 가요${w.blessFull?" · 칸이 가득 차서 하나를 바꿔야 해요":` · 가호 칸 ${w.cards.length}/${Ji}`}</span></div>
    <div class="rc-cards-row">${i.map(t=>ih(t,!0)).join("")}</div>
  </div>`}const op="roopdice.best";function gM(){try{const i=localStorage.getItem(op);return i?JSON.parse(i):null}catch{return null}}let va=null;function vM(){if(va&&va.run===w)return va;const i=w.record(),t=gM(),e=!t||i.score>(t.score??Ph(t));if(e)try{localStorage.setItem(op,JSON.stringify({...i,at:new Date().toISOString().slice(0,10)}))}catch{}return va={run:w,rec:i,prev:t,isBest:e},va}function lp(i){const t=Math.floor(i/60),e=i%60;return`${t}분 ${String(e).padStart(2,"0")}초`}function _M(i){const t=w.zoneRecord(i),e=Math.floor((i-1)/Os)+1,n=(s,a,r)=>`<div class="zs-tile" data-tip="${a}"><span>${s}</span><b>${r}</b><small>${a}</small></div>`;return`<div class="zone-sum">
    <div class="zs-h">🗺 파트 ${e} 기록 <small>스테이지 ${t.from}~${t.to}</small></div>
    <div class="zs-grid">
      ${n("🚩","클리어",`${t.stages}/${t.to-t.from+1}`)}
      ${n("⚔️","처치",`${t.kills}`)}
      ${n("🪙","번 코인",`${t.coins}`)}
      ${n("🎲","보너스 주사위",`${t.bonusDice}`)}
      ${n("💥","돌파당함",`${t.breaches}`)}
      ${n("⏱","전투 시간",lp(t.time))}
    </div>
    <div class="zs-note">다음 파트는 <b>격자와 남은 주사위를 비우고</b> 시작해요 · ✨ 가호는 그대로</div>
  </div>`}function xM(i){const{rec:t,prev:e,isBest:n}=vM(),s=(r,o,l=!1)=>o==null||r===o?"":(l?r<o:r>o)?'<i class="up">▲</i>':"",a=(r,o,l,c="")=>`<div class="er-tile"><span>${r}</span><b>${l}${c}</b><small>${o}</small></div>`;return`<div class="card end-card ${i?"ok":"bad"}">
    <div class="ec-head">${i?"👑":"🏳"}</div>
    <h1>${i?"원정 성공!":"원정 실패"}</h1>
    <p class="muted">${i?`${Ps}개 스테이지를 모두 돌파하고 마왕을 쓰러뜨렸어요`:`스테이지 ${t.reached}에서 목숨을 모두 잃었어요`}</p>
    ${n?`<div class="er-best new">🏆 최고 기록 갱신!${e?` <small>이전 ${e.score.toLocaleString()}점 → ${t.score.toLocaleString()}점</small>`:" <small>첫 기록이에요</small>"}</div>`:""}
    <div class="er-score"><small>점수</small><b>${t.score.toLocaleString()}</b></div>
    <div class="er-grid">
      ${a("🚩","클리어 스테이지",`${t.stages}/${Ps}`,s(t.stages,e==null?void 0:e.stages))}
      ${a("⚔️","처치",`${t.kills}`,s(t.kills,e==null?void 0:e.kills))}
      ${a("🪙","번 코인",`${t.coins}`,s(t.coins,e==null?void 0:e.coins))}
      ${a("🛡","출격 용병",`${t.summoned}`)}
      ${a("⚒","강화 성공",`${t.merges}`)}
      ${a("✨","가호",`${t.cards}개`)}
      ${a("💥","돌파당함",`${t.breaches}`)}
      ${a("⏱","전투 시간",lp(t.time))}
    </div>
    ${!n&&e?`<div class="er-best">🏆 최고 기록 ${e.score.toLocaleString()}점 <small>스테이지 ${e.stages}/${Ps} 클리어 · 처치 ${e.kills}${e.at?` · ${e.at}`:""}</small></div>`:""}
    <p class="er-foot small muted">점수 = 클리어 스테이지 × 1000 + 처치 × 10 + 번 코인 × 5</p>
    <div class="end-keep">
      <div class="ek-row keep">🏕 남아요 <b>🪙 ${w.coins}</b> · 캠프 업그레이드 <b>${Object.values(w.bought).reduce((r,o)=>r+o,0)}단계</b></div>
      <div class="ek-row lose">✨ 사라져요 <b>가호 ${w.cards.length}개</b> (이번 원정에만 효과)</div>
    </div>
    <button data-act="restart" class="primary">새 원정 시작</button>
  </div>`}function yM(i){const t=i.coinParts,e=i.success?i.boss?"보스 격파!":"목표 달성!":i.boss?"보스 공략 실패":"목표 미달";i.boss?i.success:i.success?`${Math.max(0,Math.floor(i.progress-i.target))}`:`${Math.max(0,Math.ceil(i.target-i.progress))}`,[i.boss?`<div class="rc-chip"><span>👑</span><b>${i.success?"격파":"생존"}</b><small>보스</small></div>`:`<div class="rc-chip"><span>🚩</span><b>${Math.floor(i.progress)}<i>/${i.target}m</i></b><small>전선</small></div>`,`<div class="rc-chip"><span>⚔️</span><b>${i.kills}</b><small>처치</small></div>`,`<div class="rc-chip ${i.breaches?"warn":""}"><span>💥</span><b>${i.breaches}</b><small>돌파당함</small></div>`].join("");const n=[];return t&&(n.push(`<div class="rc-row"><span>기본 보상</span><b>+${t.base}</b></div>`),t.boss&&n.push(`<div class="rc-row"><span>👑 보스 격파</span><b>+${t.boss}</b></div>`),t.overshoot&&n.push(`<div class="rc-row"><span>🚩 목표 초과 거리</span><b>+${t.overshoot}</b></div>`),i.boss&&i.success&&n.push(`<div class="rc-row tb"><span>⏱ 남은 시간 ${i.timeLeft}초</span><b>+${t.time}</b></div>`),t.bonus&&n.push(`<div class="rc-row"><span>💀 보너스 시간 처치</span><b>+${t.bonus}</b></div>`)),`<div class="card result-card v2 mini ${i.success?"ok":"bad"} ${i.boss?"boss":""}">
    <div class="rc-emblem">${pM(i)}</div>
    <div class="rc-kicker">${qe[as(i.day)].icon} 스테이지 ${i.day} · ${Ba(i.day)}</div>
    <h2 class="rc-title">${i.success?i.boss?"보스 격파!":"스테이지 클리어!":e}</h2>
    ${i.flagLost?`<p class="rc-sub lose">💔 파트 실패 · 목숨 -1 (남은 목숨 ${w.flags})<br><small>파트 첫 스테이지(스테이지 ${w.partStart(i.day)})부터 다시 · 주사위·격자는 비우고 ✨ 가호는 그대로</small></p>`:""}
    ${i.boss&&i.success?_M(i.day):""}
    ${mM()}
  </div>`}async function bM(){var a;const i=w.lastResult,t=Mt("dayfx");li=!0,$t=null,Gt=null,At();const e=i.success,n=e?i.boss?"거점 함락!":"목표 달성!":i.boss?"공략 실패…":"후퇴…",s=e?`<span class="coin-up">🪙 +<b id="coin-count">0</b></span>${i.boss&&((a=i.coinParts)!=null&&a.time)?`<span class="time-bonus">⏱ 남은 ${i.timeLeft}초 보너스 🪙 +${i.coinParts.time}</span>`:""}`:'<span class="flag-lost">💔 목숨 -1</span>';if(t.innerHTML=`
    ${e?'<div class="rays"></div>':'<div class="vignette"></div>'}
    <div class="dayfx-title">${n}</div>
    <div class="dayfx-sub">${s}</div>
    ${e?`<div class="confetti">${uM(70)}</div>`:""}`,t.className=`dayfx show ${e?"win":"lose"}`,document.body.classList.add(e?"day-win":"day-lose"),e){vt.victory();const r=()=>document.getElementById("coin-count");for(let o=1;o<=12;o++)setTimeout(()=>r()&&(r().textContent=String(Math.round(i.coins*o/12))),500+o*60)}else vt.defeat(),setTimeout(()=>{ho=w.flags,vt.crack(),Eo()},700);await new Promise(r=>setTimeout(r,e?2300:2500)),t.className="dayfx",document.body.classList.remove("day-win","day-lose"),ho=-1,li=!1,At()}let sh=performance.now(),pl=w.phase,_c=0,ah=-1,rh=-1,ml=0,oh=!1,lh="";function cp(i){const t=Math.max(0,Math.min(.05,(i-sh)/1e3));sh=i;const e=Be||Zi||oo()?0:t*oi,n=Math.max(1,Math.ceil(e/.02)),s=[];if(w.prep&&!(Be||Zi||oo()||li)){const l=w.waitingCount;w.prepClock(t)?(Ta=0,vt.fail(),Zt(l?`⏰ 준비 시간 끝! 대기하던 ${l}명이 출격해요`:"⏰ 준비 시간 끝! 본진만 먼저 출발해요","info"),At()):ku()}for(let l=0;l<n;l++)s.push(...w.tick(e/n));if(zf.push(s),zf.draw(w.battle,w.target,e),q.rolling){Lr||Aa();const l=document.getElementById("roll-bar");l&&(l.style.width=`${q.rollProgress()*100}%`);const c=q.rolling.die,d=q.rollProgress();xi.ok&&xi.drawRolling(c.faces,c.pips,c.id,d,po(c.cells.length));const f=document.getElementById("rolling-die");i>$f&&d<.92&&($f=i+50+d*220,vt.tick(),f&&(f.textContent=String(1+Math.floor(Math.random()*c.faces)),f.style.transform=`rotate(${Math.floor(Math.random()*60-30)}deg)`)),Lr=!0}else Lr&&(Lr=!1,uo=performance.now()+400,Pr=performance.now(),Pn=null,Xa!=="mouse"&&(me=null),vt.place(),q.pending&&$t!=null&&(mc=q.pending.id,ul=!0),ye||At(),q.pending&&!wa()&&Vf(q.pending));if(ul&&!wa()&&(ul=!1,mc=null,q.pending&&(uo=performance.now()+400,Pr=performance.now(),vt.place(),ye||At(),Vf(q.pending))),!Ei&&!Be&&(Mn.roll||Mn.place)&&w.phase==="march"&&!ye&&!Zi&&!li&&!w.gridLocked){const l=performance.now();q.pending?!wa()&&l-Pr>=700&&(Cc(w)?Mn.place&&$t==null&&!we&&Dh(w)&&(fl=l,vt.place(),At()):(Mn.roll=!1,Mn.place=!1,Lu(),wn(),vt.fail(),Zt("자리가 없어서 자동 굴리기·배치를 껐어요. 합치기나 비우기로 자리를 만든 뒤 다시 켜세요","bad"))):Mn.roll&&!q.rolling&&q.unconfirmed>0&&l-fl>=500&&l-Pr>=500&&q.roll()&&(fl=l,vt.roll(),Aa())}Ei&&!Be&&w.phase==="march"&&!ye&&!Zi&&!li&&!we&&(qr+=e,qr>=.6&&(qr=0,hM())),s.some(l=>l.type==="breach")&&vt.fail(),s.some(l=>l.type==="guard")&&vt.place(),s.some(l=>l.type==="boss-down")&&vt.fever(),s.some(l=>l.type==="kill"&&l.reward==="dice")&&vt.place(),s.some(l=>l.type==="kill"&&l.reward==="coin")&&vt.coin();for(const l of s)l.type==="loot"&&(vt.coin(),vt.sparkle(),Z1(l.kind,l.kind==="volley"&&l.xs.length>0?`적 ${l.xs.length}명 명중!`:""));const a=s.find(l=>l.type==="strike");a&&a.type==="strike"&&(vt.fever(),ki(document.body,"flash"),Zt(`☄️ 운명의 일격! 적 ${a.xs.length}명에게 ${a.dmg} 피해`,"ok")),w.history.length!==_c?(_c=w.history.length,pl=w.phase,w.history.length>0&&bM()):w.phase!==pl?(pl=w.phase,ye||At()):(q.unconfirmed!==ah||q.exp!==rh)&&(ah=q.unconfirmed,rh=q.exp,ye||(Aa(),vo()));const r=q.isFever();w.feverEnded&&(w.feverEnded=!1,hc=0,vt.fail(),Zt("⏱ 피버 끝! 평소대로 돌아왔어요","info")),oh&&!r&&!ye&&At(),oh=r,(w.phase==="camp"||w.deckOverCamp)&&P1.draw(i/1e3,Math.min(.05,t),Gn(w.upcomingDay),w.deck),ml+=t,ml>.1&&(ml=0,Eo(),Iu()),requestAnimationFrame(cp),L1();const o=`${w.phase}|${w.goalReached}|${w.prep}|${w.deck.map(l=>w.canSummon(l)?1:0).join("")}`;o!==lh&&(lh=o,vo())}At();requestAnimationFrame(cp);
