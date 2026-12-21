const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/supabase-CkBtVdNp.js","assets/device-tier-BqeY0uGl.js","assets/rolldown-runtime-CNOWq4Kh.js","assets/index.demo-BSIiC0WP.js","assets/react-CdlCbvX4.js","assets/client-DYct25Zv.js","assets/main-DrwvlV7l.js","assets/plugin-error-NzgeyXe3.js","assets/Select-BXiH56ft.js","assets/csv-import-B0kg4gbL.js","assets/picked-B27jPivW.js","assets/till-lines-D9fqcZQT.js","assets/defineProperty-C7HpZz5N.js","assets/exact-cents-BIGRc1hd.js","assets/region-DD6VEj2Y.js","assets/delivery-platforms-DtecPBvj.js","assets/Modal-D-OuuCoY.js","assets/dist-CVwbFJ9o.js","assets/Modal-CCe2wjKg.css","assets/cds-home-D1XgDwm7.js","assets/Skeleton-DwEbbFnE.js","assets/Skeleton-DnX8_zy1.css","assets/country-switch-Bld0L7a5.js","assets/cds-lan-DacUph5l.js","assets/cds-bluetooth-Bl8pBuTg.js","assets/main-DuNpG4cn.css","assets/cds-boot-DAbKVCJR.js"])))=>i.map(i=>d[i]);
/*! Ember POS (c) 2026 EMBER POS COMPUTER SOFTWARE STORE. All rights reserved. Copying, reverse engineering or reuse of this code is not allowed: https://emberpos.net/terms.html [EMBERPOS-7Q3K-1843] */
import{i as e,r as t}from"./rolldown-runtime-CNOWq4Kh.js";import{at as n,j as r}from"./csv-import-B0kg4gbL.js";import{t as i}from"./react-CdlCbvX4.js";import{n as a}from"./points-DN7IRG55.js";import{n as o}from"./qr-DrJOVbCR.js";import{a as s,c}from"./cds-config-BOFl-lwP.js";import{Pt as l,ei as u,i as ee,r as d}from"./main-DrwvlV7l.js";import{a as f,d as p,f as te,h as m,i as h,n as g,o as _,r as v,s as y,t as b,u as x}from"./cds-home-D1XgDwm7.js";import{B as S,Ct as C}from"./client-DYct25Zv.js";import{t as w,w as ne}from"./Select-BXiH56ft.js";import{i as T,n as re,r as E}from"./plugin-error-NzgeyXe3.js";import{t as D}from"./exact-cents-BIGRc1hd.js";import{t as O}from"./index.demo-BSIiC0WP.js";var k=e(i(),1);function ie(e){return e===`down`?`Reconnecting, please check the total with the cashier`:null}function A(e){return!e.hasMedia||e.moment!==`cart`||e.itemCount>0?!1:e.now-ae(e)>=e.delayMs}function ae(e){return Math.max(Math.min(e.quietSince,e.now),e.paidHoldUntil)}function j(){try{if(typeof performance<`u`&&typeof performance.now==`function`)return performance.now()}catch(e){}return Date.now()}function oe(e){return Math.min(3e5,15e3*2**Math.max(0,Math.min(10,e)))}var M=`ember.cds.idle.onglass`,N=`ember.cds.idle.poison`,se=864e5;function ce(e,t,n){let r={};for(let[t,i]of Object.entries(e||{}))i&&typeof i.strikes==`number`&&(i.until&&i.until<=n||(r[t]=i));if(t){var i,a;let e=((i=(a=r[t])==null?void 0:a.strikes)==null?0:i)+1;r[t]={strikes:e,until:e>=2?n+se:0}}return r}function P(e,t){let n={};for(let[r,i]of Object.entries(e||{}))i&&i.until>t&&(n[r]=i.until);return n}function F(){try{let e=JSON.parse(localStorage.getItem(`ember.cds.idle.poison`)||`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch(e){return{}}}function I(e){try{localStorage.setItem(N,JSON.stringify(e))}catch(e){}}function L(e){try{e?localStorage.setItem(M,e):localStorage.removeItem(M)}catch(e){}}function R(e){let t=F();t[e]&&!t[e].until&&(delete t[e],I(t))}var z=!1;function B(e=Date.now()){if(!z){z=!0;let t=null;try{t=localStorage.getItem(M)}catch(e){}L(null),I(ce(F(),t,e))}return P(F(),e)}function le(e){let t=F(),n=new Set(e),r=!1;for(let e of Object.keys(t))n.has(e)||(delete t[e],r=!0);r&&I(t)}function ue(e,t,n){return e!==`left`&&e!==`right`||!(t>0)||!(n>0)?null:{dir:t>=n?`row`:`column`,adsFirst:e===`left`}}var V={delay_s:20,image_s:8,fit:`cover`,split:`off`},de=(e,t,n)=>Math.min(n,Math.max(t,e)),fe=`ember.cds.idle.delay`,pe=`ember.cds.idle.image`,me=`ember.cds.idle.fit`,he=`ember.cds.split`;function ge(){let e=(e,t,n,r)=>{try{let i=localStorage.getItem(e);if(i==null||i===``)return t;let a=Number(i);return Number.isFinite(a)?de(Math.round(a),n,r):t}catch(e){return t}},t=V.fit;try{localStorage.getItem(me)===`contain`&&(t=`contain`)}catch(e){}let n=V.split;try{let e=localStorage.getItem(he);(e===`left`||e===`right`)&&(n=e)}catch(e){}return{delay_s:e(fe,V.delay_s,5,120),image_s:e(pe,V.image_s,2,60),fit:t,split:n}}function _e(e){try{e.delay_s!=null&&localStorage.setItem(fe,String(de(Math.round(e.delay_s),5,120))),e.image_s!=null&&localStorage.setItem(pe,String(de(Math.round(e.image_s),2,60))),e.fit!=null&&localStorage.setItem(me,e.fit),e.split!=null&&localStorage.setItem(he,e.split===`left`||e.split===`right`?e.split:`off`)}catch(e){}}function ve(e){return e.slice().sort((e,t)=>{var n,r;return((n=e.pos)==null?e.addedAt:n)-((r=t.pos)==null?t.addedAt:r)||e.addedAt-t.addedAt||e.id.localeCompare(t.id)})}function ye(e,t,n){let r=e.indexOf(t),i=r+n;if(r<0||i<0||i>=e.length)return e.slice();let a=e.slice();return[a[r],a[i]]=[a[i],a[r]],a}function be(e,t){let n=Number(e==null?void 0:e.seconds);return Math.min(60,Math.max(2,Math.round(Number.isFinite(n)&&n>0?n:t)))*1e3}function H(e,t=``){let n=(e||``).toLowerCase();if(n.startsWith(`image/`))return`image`;if(n.startsWith(`video/`))return`video`;let r=(t.toLowerCase().match(/\.([a-z0-9]+)$/)||[,``])[1];return/^(jpe?g|png|gif|webp|avif|bmp|heic|heif)$/.test(r)?`image`:/^(mp4|m4v|webm|mov|mkv|ogv|3gp)$/.test(r)?`video`:`unplayable`}var xe=12e4;function Se(e,t,n){return e.filter(e=>{var r;return H(e.type,e.name)!==`unplayable`&&!(((r=t[e.id])==null?0:r)>n)})}function Ce(e,t,n,r){let i=e.length,a=r==null?-1:e.findIndex(e=>e.id===r);for(let r=1;r<=i;r++){var o;let s=e[(a+r+i)%i];if(H(s.type,s.name)!==`unplayable`&&!(((o=t[s.id])==null?0:o)>n))return s}return null}function we(e,t){let n=null;for(let r of Object.values(e))r>t&&(n==null||r<n)&&(n=r);return n}var Te=104857600,U=`ember-cds-idle`,Ee=1,W=`meta`,G=`blob`,De=class extends Error{};function K(){return new Promise((e,t)=>{let n;try{if(typeof indexedDB>`u`||!indexedDB){t(new De(`this device has no local storage for files`));return}n=indexedDB.open(U,Ee)}catch(e){t(new De((e==null?void 0:e.message)||`local file storage is blocked`));return}n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(W)||e.createObjectStore(W,{keyPath:`id`}),e.objectStoreNames.contains(G)||e.createObjectStore(G)},n.onsuccess=()=>e(n.result),n.onerror=()=>{var e;return t(new De(((e=n.error)==null?void 0:e.message)||`local file storage would not open`))},n.onblocked=()=>t(new De(`another window has this screen open`))})}function q(e,t){return new Promise((n,r)=>{e.oncomplete=()=>n(t()),e.onabort=()=>r(e.error||Error(`the write was rolled back`)),e.onerror=()=>r(e.error||Error(`the write failed`))})}async function Oe(){let e=await K();try{let t=e.transaction(W,`readonly`),n=t.objectStore(W).getAll();return ve(await q(t,()=>n.result||[]))}finally{e.close()}}async function ke(e){let t=await K();try{let n=t.transaction(W,`readwrite`),r=n.objectStore(W),i=r.getAll();i.onsuccess=()=>{var t;let n=i.result||[],a=new Map(((t=e.order)==null?[]:t).map((e,t)=>[e,t]));for(let t of n){let n=!1;if(a.has(t.id)&&(t.pos=a.get(t.id),n=!0),e.seconds&&e.seconds.id===t.id){let r=Number(e.seconds.seconds);t.seconds=Number.isFinite(r)&&r>0?r:null,n=!0}n&&r.put(t)}},await q(n,()=>null)}finally{t.close()}}async function Ae(e){let t=await K();try{let n=t.transaction(G,`readonly`),r=n.objectStore(G).get(e);return await q(n,()=>{var e;return(e=r.result)==null?null:e})}finally{t.close()}}function je(e,t){let n=0;for(let e of t)n=(n<<5)-n+e.charCodeAt(0)|0;return e.toString(36)+`-`+(n>>>0).toString(36)}var Me=1920,Ne=`too large for this tablet, export it at 1080p`;function Pe(e,t,n=Me){if(!(e>0&&t>0))return null;let r=Math.max(e,t);if(r<=n)return null;let i=n/r;return{w:Math.max(1,Math.round(e*i)),h:Math.max(1,Math.round(t*i))}}function Fe(e,t){return e>0&&t>0?Math.max(e,t)>1920||Math.min(e,t)>1080:!1}async function Ie(e){if(/gif$/i.test(e.type)||/\.gif$/i.test(e.name)||typeof createImageBitmap!=`function`||typeof document>`u`)return e;let t=null;try{t=await createImageBitmap(e);let n=Pe(t.width,t.height);if(!n)return e;let r=document.createElement(`canvas`);r.width=n.w,r.height=n.h;let i=r.getContext(`2d`);if(!i)return e;let a=/png$/i.test(e.type);i.drawImage(t,0,0,n.w,n.h);let o=await new Promise(e=>{try{r.toBlob(t=>e(t),a?`image/png`:`image/jpeg`,.85)}catch(t){e(null)}});return r.width=0,r.height=0,o&&o.size>0?o:e}catch(t){return e}finally{try{t==null||t.close()}catch(e){}}}function Le(e,t=8e3){var n;return typeof document>`u`||typeof((n=URL)==null?void 0:n.createObjectURL)!=`function`?Promise.resolve(null):new Promise(n=>{let r=``,i=null,a=null,o=e=>{if(a&&clearTimeout(a),a=null,i){i.onloadedmetadata=null,i.onerror=null;try{i.removeAttribute(`src`),i.load()}catch(e){}}if(i=null,r){try{URL.revokeObjectURL(r)}catch(e){}r=``}n(e)};try{r=URL.createObjectURL(e),i=document.createElement(`video`),i.preload=`metadata`,i.muted=!0,i.onloadedmetadata=()=>o(i?{w:i.videoWidth,h:i.videoHeight}:null),i.onerror=()=>o(null),a=setTimeout(()=>o(null),t),i.src=r}catch(e){o(null)}})}async function Re(e){let t=Array.from(e),n=[],r=[],i=[];for(let e of t){let t=H(e.type,e.name);if(t===`unplayable`){r.push({name:e.name,why:`a screen can only show a picture or a video`});continue}let n=t===`image`?await Ie(e):e;if(t===`video`){let t=await Le(e);if(t&&Fe(t.w,t.h)){r.push({name:e.name,why:Ne});continue}}if(n.size>104857600){r.push({name:e.name,why:`too big, ${Math.round(e.size/1024/1024)}MB, and the limit is ${Te/1024/1024}MB`});continue}if(e.size===0){r.push({name:e.name,why:`the file is empty`});continue}let a=Date.now(),o={id:je(a+i.length,e.name+`:`+e.size),name:e.name||`Untitled`,type:n!==e&&n.type||e.type||(t===`video`?`video/mp4`:`image/jpeg`),size:n.size,addedAt:a+i.length};i.push({item:o,blob:n})}if(i.length){let e=await K();try{for(let{item:t,blob:a}of i)try{let r=e.transaction([W,G],`readwrite`);r.objectStore(W).put(t),r.objectStore(G).put(a,t.id),await q(r,()=>null),n.push(t)}catch(e){let n=/quota/i.test((e==null?void 0:e.name)+(e==null?void 0:e.message))?`this device has run out of room, remove something first`:(e==null?void 0:e.message)||`the device would not keep it`;r.push({name:t.name,why:n})}}finally{e.close()}}return{added:n,refused:r}}async function ze(e){let t=await K();try{let n=t.transaction([W,G],`readwrite`);n.objectStore(W).delete(e),n.objectStore(G).delete(e),await q(n,()=>null)}finally{t.close()}}async function Be(){let e=await K();try{let t=e.transaction([W,G],`readwrite`);t.objectStore(W).clear(),t.objectStore(G).clear(),await q(t,()=>null)}finally{e.close()}}function Ve(e){return e<1048576?Math.max(1,Math.round(e/1024))+`KB`:(e/1024/1024).toFixed(+(e<10485760))+`MB`}function He(e,t,n,r){return n>0||!e||typeof t!=`string`||!t||t===e.src?!1:r-e.at>=0&&r-e.at<6e4}function Ue(e,t,n){return typeof e==`string`&&e&&t>0?{src:e,at:n}:null}var J;function Y(){if(J!==void 0)return J;J=null;try{var e;let n=window.Capacitor,r=typeof(n==null?void 0:n.isNativePlatform)==`function`&&n.isNativePlatform(),i=typeof(n==null?void 0:n.isPluginAvailable)!=`function`||n.isPluginAvailable(`CdsMedia`);if(r&&i&&(n==null||(e=n.getPlatform)==null?void 0:e.call(n))===`android`){var t;n.registerPlugin?J=n.registerPlugin(`CdsMedia`):(t=n.Plugins)!=null&&t.CdsMedia&&(J=n.Plugins.CdsMedia)}}catch(e){J=null}return J}function We(){return!!Y()}var Ge=e=>{var t;return{items:((t=e.items)==null?[]:t).map(e=>({...e,size:Number(e.size)||0,addedAt:Number(e.addedAt)||0})),used:Number(e.used)||0,free:Number.isFinite(Number(e.free))?Number(e.free):null}};async function Ke(){let e=await Oe(),t=null;try{var n,r;let e=await((n=navigator.storage)==null||(r=n.estimate)==null?void 0:r.call(n));e&&e.quota!=null&&e.usage!=null&&(t=Math.max(0,e.quota-e.usage))}catch(e){}return{items:e,used:e.reduce((e,t)=>e+t.size,0),free:t}}async function qe(){let e=Y();return e?Ge(await e.list()):Ke()}async function Je(e){let t=Y();if(t){var n,r;let e=await t.pick();return{library:Ge(e),added:(n=e.added)==null?[]:n,refused:(r=e.refused)==null?[]:r,canceled:!!e.canceled}}if(!e||!e.length)return{library:await Ke(),added:[],refused:[],canceled:!0};let i=await Re(e);return{library:await Ke(),added:i.added,refused:i.refused}}async function Ye(e){let t=Y();return t?Ge(await t.remove({id:e})):(await ze(e),Ke())}async function Xe(e){let t=Y();return t?Ge(await t.order({ids:e})):(await ke({order:e}),Ke())}async function Ze(e,t){let n=Y();return n?Ge(await n.seconds({id:e,seconds:t&&t>0?Math.round(t):0})):(await ke({seconds:{id:e,seconds:t}}),Ke())}async function Qe(e){if(Y()&&e.file)return{url:`${window.location.origin}/_cds_media_/${encodeURIComponent(e.file)}`,release:()=>{}};let t=await Ae(e.id);if(!t)return null;let n=URL.createObjectURL(t);return{url:n,release:()=>URL.revokeObjectURL(n)}}async function $e(){let e=Y();if(!e)return 0;let t=[];try{t=ve(await Oe())}catch(e){return 0}if(!t.length)return 0;let n=0,r=!0;for(let[i,a]of t.entries())try{let t=await Ae(a.id);if(!t||H(a.type,a.name)===`unplayable`){await ze(a.id);continue}let{id:r,file:o}=await e.importStart({name:a.name,type:a.type}),s=524288;for(let n=0;n<t.size;n+=s){let r=new Uint8Array(await t.slice(n,n+s).arrayBuffer()),i=``;for(let e=0;e<r.length;e+=32768)i+=String.fromCharCode(...r.subarray(e,e+32768));await e.importChunk({file:o,data:btoa(i)})}await e.importEnd({id:r,file:o,name:a.name,type:a.type,addedAt:a.addedAt||Date.now()+i}),await ze(a.id),n++}catch(e){r=!1}if(r)try{await Be()}catch(e){}return n}var X=C(),et=null,tt={},nt=new Set;function rt(e,t,n=``){var r;let i=`${e}:${(r=t==null?void 0:t.id)==null?``:r}`;if(!nt.has(i)){nt.add(i);try{var a,o,s,c;(a=(o=window).__emberReport)==null||a.call(o,`[cds] ad failed stage=${e} type=${(s=t==null?void 0:t.type)==null?``:s} size=${(c=t==null?void 0:t.size)==null?``:c}${n?` `+n:``}`)}catch(e){}}}var Z=12e4;function it(){let e=Date.now(),t=j(),n={};for(let[r,i]of Object.entries(B(e)))n[r]=t+(i-e);return n}async function at(e){try{let t=new Image;t.src=e,await Promise.race([t.decode(),new Promise(e=>setTimeout(e,3e3))])}catch(e){}}function ot({fit:e,imageMs:t,onEmpty:n,generation:r}){var i,a,o;let[s,c]=(0,k.useState)(null),[l,u]=(0,k.useState)(null),ee=(0,k.useRef)(et).current,[d,f]=(0,k.useState)(()=>{let e=j(),t={};for(let[n,r]of Object.entries({...tt,...it()}))r>e&&(t[n]=r);return tt=t,t}),[p,te]=(0,k.useState)(()=>j()),m=(0,k.useRef)([]),h=(0,k.useRef)({});m.current=s==null?[]:s,h.current=d;let[g,_]=(0,k.useState)(null),[v,y]=(0,k.useState)(0),b=(0,k.useRef)(null),x=(0,k.useRef)(null),S=(0,k.useCallback)(e=>{let t=x.current;if(t&&t!==e)try{t.pause(),t.removeAttribute(`src`),t.load()}catch(e){}x.current=e},[]),C=(0,k.useMemo)(()=>Se(s==null?[]:s,d,p),[s,d,p]),w=(i=C.find(e=>e.id===l))==null?Ce(s==null?[]:s,d,p,l==null?ee:l):i,ne=(0,k.useRef)(null);ne.current=(a=w==null?void 0:w.id)==null?null:a;let T=!!g&&C.length===1&&C[0].id===g.id,[re,E]=(0,k.useState)(0),D=(0,k.useRef)(0);(0,k.useEffect)(()=>{let e=!0,t=null;return qe().then(t=>{e&&(D.current=0,c(t.items),le(t.items.map(e=>e.id)))}).catch(n=>{var r;e&&(rt(`list`,void 0,String((r=n==null?void 0:n.message)==null?n:r)),t=setTimeout(()=>E(e=>e+1),oe(D.current)),D.current+=1)}),()=>{e=!1,t&&clearTimeout(t)}},[r,re]);let O=()=>{var e,t;return u((e=(t=Ce(m.current,h.current,j(),ne.current))==null?void 0:t.id)==null?null:e)},ie=()=>{b.current=null,O()},A=e=>{var t,n;let r=j(),i={...h.current,[e]:r+xe};h.current=i,tt=i,b.current===e&&(b.current=null),L(null),f(i),te(r),u((t=(n=Ce(m.current,i,r,e))==null?void 0:n.id)==null?null:t)};(0,k.useEffect)(()=>{let e=we(d,p);if(e==null)return;let t=setTimeout(()=>te(j()),Math.max(250,e-j()));return()=>clearTimeout(t)},[d,p]),(0,k.useEffect)(()=>{if(!w||(g==null?void 0:g.id)===w.id)return;let e=!0,t=w;return Qe(t).then(async n=>{n&&e&&H(t.type,t.name)!==`video`&&await at(n.url),e?n?(L(t.id),u(t.id),_({id:t.id,kind:H(t.type,t.name)===`video`?`video`:`image`,url:n.url,release:n.release})):(rt(`open-null`,t),A(t.id)):n==null||n.release()}).catch(n=>{if(e){var r;rt(`open`,t,String((r=n==null?void 0:n.message)==null?n:r)),A(t.id)}}),()=>{e=!1}},[w==null?void 0:w.id]),(0,k.useEffect)(()=>{let e=g==null?void 0:g.release;return()=>{e&&setTimeout(e,1500)}},[g==null?void 0:g.url]);let ae=(0,k.useRef)(null);(0,k.useEffect)(()=>{if(!g)return;et=g.id;let e=ae.current;ae.current=g.id,e&&e!==g.id&&R(e)},[g==null?void 0:g.id]),(0,k.useEffect)(()=>{let e=()=>L(null);return window.addEventListener(`pagehide`,e),()=>{window.removeEventListener(`pagehide`,e),e()}},[]);let M=(0,k.useRef)(null);M.current=(o=g==null?void 0:g.id)==null?null:o,(0,k.useEffect)(()=>{let e=()=>{document.visibilityState===`visible`?M.current&&L(M.current):L(null)};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,k.useEffect)(()=>{let e=g==null?void 0:g.id;if(!e)return;let t=setTimeout(()=>R(e),Z);return()=>clearTimeout(t)},[g==null?void 0:g.id]),(0,k.useEffect)(()=>{s!==null&&!w&&g&&(L(null),_(null))},[s,w,g]),(0,k.useEffect)(()=>{if(!g||g.kind!==`image`||T||C.length===0)return;let e=m.current.find(e=>e.id===g.id),n=setTimeout(O,Math.max(2e3,be(e,t/1e3)));return()=>clearTimeout(n)},[g==null?void 0:g.id,g==null?void 0:g.url,t,T,C.length,s]),(0,k.useEffect)(()=>{if(!g||g.kind!==`video`)return;let e=g.id,t=-1,n=j(),r=!1,i=0,a=0,o=setInterval(()=>{let o=x.current;if(!o)return;if(o.ended){if(!i){i=j();return}if(j()-i<5e3)return;if(i=0,T){try{o.currentTime=0,o.play().catch(()=>{})}catch(e){}return}ie();return}if(i=0,o.currentTime!==t){t=o.currentTime,n=j(),r=!1,++a>=20&&b.current===e&&(b.current=null);return}if(j()-n<7500)return;if(!r){r=!0,o.play().catch(()=>{});return}if(j()-n<15e3)return;let s=m.current.find(t=>t.id===e),c=`t=${o.currentTime} rs=${o.readyState} ns=${o.networkState}`;rt(b.current===e?`stall-rest`:`stall-reload`,s,c),b.current===e?A(e):(b.current=e,y(e=>e+1))},3e3);return()=>clearInterval(o)},[g==null?void 0:g.id,g==null?void 0:g.url,v,T]);let N=s!==null&&!s.some(e=>H(e.type,e.name)!==`unplayable`);if((0,k.useEffect)(()=>{N&&(n==null||n())},[N]),s===null||N||!w||!g)return null;let se=()=>{var e,t;let n=g.kind===`video`?(e=x.current)==null?void 0:e.error:null;rt(g.kind===`video`?`onerror`:`img-onerror`,m.current.find(e=>e.id===g.id),n?`code=${n.code} msg=${(t=n.message)==null?``:t}`:``),A(g.id)};return(0,X.jsx)(`div`,{className:`cds-idle-media`,"aria-hidden":`true`,children:g.kind===`video`?(0,X.jsx)(`video`,{ref:S,src:g.url,autoPlay:!0,muted:!0,playsInline:!0,loop:T,onEnded:T?void 0:ie,onError:se,style:{objectFit:e}},`${g.id}:${v}`):(0,X.jsx)(`img`,{src:g.url,alt:``,draggable:!1,onError:se,style:{objectFit:e}},g.id)})}function st({light:e,onChanged:t,onActivity:n,onPlayNow:r}){var i;let[a,o]=(0,k.useState)(null),[s,c]=(0,k.useState)(ge),[l,u]=(0,k.useState)(!1),[ee,d]=(0,k.useState)(null),[f,p]=(0,k.useState)(null),[te,m]=(0,k.useState)({}),[h]=(0,k.useState)(()=>B()),g=(0,k.useRef)(null),_=We(),v=e?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`,y=e?`rgba(23,19,16,0.16)`:`rgba(255,255,255,0.16)`,b=e?`rgba(23,19,16,0.04)`:`rgba(255,255,255,0.05)`,x=(i=a==null?void 0:a.items)==null?null:i,S=e=>{o(e),t()},C=()=>qe().then(o).catch(e=>{o({items:[],used:0,free:null}),d((e==null?void 0:e.message)||`this device will not keep files`)});(0,k.useEffect)(()=>{C()},[]),(0,k.useEffect)(()=>{if(!l)return;let e=setInterval(n,1e4);return()=>clearInterval(e)},[l]),(0,k.useEffect)(()=>{if(!f)return;let e=setTimeout(()=>p(null),4e3);return()=>clearTimeout(e)},[f]);async function ne(e){n(),u(!0),d(null);try{let t=await Je(e);t.refused.length&&d(t.refused.map(e=>`${e.name}, ${e.why}`).join(`  ·  `)),S(t.library)}catch(e){d((e==null?void 0:e.message)||`this device will not keep files`),qe().then(S).catch(()=>{})}finally{u(!1),n(),g.current&&(g.current.value=``)}}async function T(e,t){n(),u(!0),d(null);try{S(await e())}catch(e){d((e==null?void 0:e.message)||t)}finally{u(!1)}}let re=(e,t)=>{if(!x)return;let n=ye(x.map(e=>e.id),e,t);o(e=>e&&{...e,items:n.map(t=>e.items.find(e=>e.id===t)).filter(Boolean)}),T(()=>Xe(n),`the new order was not saved`)},D=e=>{f===e?(p(null),T(()=>Ye(e),`it would not come off`)):(p(e),n())};function O(e){n();let r={...s,...e};c(r),_e(e),t()}let ie=(x==null?[]:x).some(e=>H(e.type,e.name)===`image`),A=[3,5,8,10,15,20,30,45,60].filter(e=>e>=2&&e<=60);return(0,X.jsxs)(`div`,{className:`cds-idle-setup`,children:[(0,X.jsx)(`div`,{className:`cds-idle-top`,children:(0,X.jsxs)(`div`,{children:[(0,X.jsx)(`div`,{className:`cds-idle-h`,children:`Customer screen settings`}),(0,X.jsxs)(`p`,{className:`cds-idle-note`,style:{color:v},children:[`Your ads play full screen whenever nobody is ordering, and step aside the moment something is rung up. `,(0,X.jsxs)(`b`,{children:[`They are kept on this `,_?`tablet`:`device`,` only`]}),`, nothing is uploaded, so another counter needs its own.`]})]})}),!_&&(0,X.jsx)(`input`,{ref:g,type:`file`,multiple:!0,accept:`image/*,video/*`,className:`cds-idle-file`,onChange:e=>void ne(e.target.files)}),(0,X.jsxs)(`div`,{className:`cds-idle-section`,style:{background:b,borderColor:y},children:[(0,X.jsxs)(`div`,{className:`cds-idle-sechead`,children:[(0,X.jsx)(`span`,{className:`cds-idle-sub`,children:`Your ads`}),(0,X.jsxs)(`span`,{className:`cds-idle-actions`,children:[(0,X.jsx)(`button`,{type:`button`,className:`cds-exit-btn`,disabled:l,onClick:()=>{var e;n(),_?ne():(e=g.current)==null||e.click()},children:l?`Working…`:`Add pictures or videos`}),r&&(0,X.jsx)(`button`,{type:`button`,className:`cds-exit-btn cds-exit-go`,disabled:l||!(x!=null&&x.length),onClick:r,children:`Play my ads now`})]})]}),ee&&(0,X.jsx)(`p`,{className:`cds-idle-trouble`,style:{color:e?`#a3300b`:`#ffb08a`},children:ee}),x===null?null:x.length===0?(0,X.jsx)(`p`,{className:`cds-idle-note cds-idle-empty`,style:{color:v},children:`No ads yet - the screen shows the usual welcome page. Pick as many pictures and videos as you like; they play one after another and start again from the first.`}):(0,X.jsx)(`ol`,{className:`cds-idle-list`,children:x.map((t,n)=>{let r=H(t.type,t.name)===`video`;return(0,X.jsxs)(`li`,{style:{borderColor:y},children:[(0,X.jsx)(`span`,{className:`cds-idle-pos`,style:{color:v},children:n+1}),(0,X.jsx)(lt,{item:t,video:r,line:y,onPlayable:e=>m(n=>n[t.id]===!e?n:{...n,[t.id]:!e})}),(0,X.jsxs)(`span`,{className:`cds-idle-what`,children:[(0,X.jsx)(`span`,{className:`cds-idle-name`,children:t.name}),h[t.id]?(0,X.jsxs)(`span`,{className:`cds-idle-meta cds-idle-bad`,style:{color:e?`#a3300b`:`#ffb08a`},children:[`This tablet could not play this · `,Ve(t.size)]}):te[t.id]?(0,X.jsxs)(`span`,{className:`cds-idle-meta cds-idle-bad`,style:{color:e?`#a3300b`:`#ffb08a`},children:[`Won't play here · `,Ve(t.size)]}):(0,X.jsxs)(`span`,{className:`cds-idle-meta`,style:{color:v},children:[r?`Video`:`Picture`,` · `,Ve(t.size)]})]}),r?(0,X.jsx)(`span`,{className:`cds-idle-secs cds-idle-secs-note`,style:{color:v},children:`Plays to the end`}):(0,X.jsxs)(w,{className:`cds-idle-secs`,"aria-label":`How long ${t.name} stays on screen`,value:t.seconds?String(t.seconds):``,disabled:l,onChange:e=>{let n=Number(e.target.value)||null;T(()=>Ze(t.id,n),`that was not saved`)},style:{borderColor:y},children:[(0,X.jsxs)(`option`,{value:``,children:[`Usual (`,s.image_s,`s)`]}),A.map(e=>(0,X.jsxs)(`option`,{value:String(e),children:[e,` seconds`]},e))]}),(0,X.jsxs)(`span`,{className:`cds-idle-move`,children:[(0,X.jsx)(`button`,{type:`button`,disabled:l||n===0,onClick:()=>re(t.id,-1),"aria-label":`Play ${t.name} earlier`,style:{borderColor:y},children:`▲`}),(0,X.jsx)(`button`,{type:`button`,disabled:l||n===x.length-1,onClick:()=>re(t.id,1),"aria-label":`Play ${t.name} later`,style:{borderColor:y},children:`▼`})]}),(0,X.jsx)(`button`,{type:`button`,className:`cds-idle-x`+(f===t.id?` is-armed`:``),disabled:l,onClick:()=>D(t.id),"aria-label":`Take ${t.name} off this screen`,children:f===t.id?`Tap again`:`Remove`})]},t.id)})}),x&&x.some(e=>te[e.id])&&(0,X.jsx)(`p`,{className:`cds-idle-trouble`,style:{color:e?`#a3300b`:`#ffb08a`},children:`A video marked above will not play on this tablet, so the screen skips it. It is usually how the phone recorded it (HEVC, 4K or HDR). Save it again as an MP4 at 1080p or smaller - in CapCut, Export at 1080p; on an iPhone, set Settings › Camera › Formats to Most Compatible before recording - then remove this one and add the new copy.`}),x&&x.some(e=>h[e.id])&&(0,X.jsx)(`p`,{className:`cds-idle-trouble`,style:{color:e?`#a3300b`:`#ffb08a`},children:`The screen closed while a file marked above was showing, so it is set aside for a day. It is usually too big for this tablet: a picture over 4000 pixels wide, or a 4K video. Save a smaller copy (a picture under 2000 pixels, a video as an MP4 at 1080p), then remove this one and add the new copy.`}),a&&(0,X.jsxs)(`p`,{className:`cds-idle-note cds-idle-store`,style:{color:v},children:[x!=null&&x.length?`${x.length} ${x.length===1?`ad`:`ads`}, ${Ve(a.used)} on this ${_?`tablet`:`device`}`:`Nothing stored yet`,a.free==null?``:` · ${Ve(a.free)} free`,_?` · kept in the app’s own storage, so they stay through restarts and updates. ${E()?`Only deleting the app removes them.`:`Only uninstalling the app, or clearing its storage in Android settings, removes them.`}`:` · kept by this browser on this device. Clearing the browser’s data removes them.`]})]}),(0,X.jsxs)(`div`,{className:`cds-idle-section`,style:{background:b,borderColor:y},children:[(0,X.jsx)(`div`,{className:`cds-idle-sub`,children:`How they play`}),(0,X.jsxs)(`div`,{className:`cds-idle-rows`,children:[(0,X.jsxs)(`div`,{className:`cds-idle-row`,children:[(0,X.jsx)(`span`,{children:`Screen layout`}),(0,X.jsx)(`span`,{className:`cds-idle-seg`,children:[[`off`,`Full screen`],[`left`,`Ads on the left`],[`right`,`Ads on the right`]].map(([e,t])=>(0,X.jsx)(`button`,{type:`button`,className:`cds-idle-segbtn`+(s.split===e?` is-on`:``),style:{borderColor:y},onClick:()=>O({split:e}),children:t},e))})]}),(0,X.jsxs)(`label`,{className:`cds-idle-row`,children:[(0,X.jsx)(`span`,{children:`Start after a sale, once the screen has been quiet for`}),(0,X.jsxs)(`span`,{className:`cds-idle-num`,children:[(0,X.jsx)(`input`,{type:`number`,inputMode:`numeric`,min:5,max:120,value:s.delay_s,onChange:e=>O({delay_s:Number(e.target.value)||5}),style:{borderColor:y,color:`inherit`}}),(0,X.jsx)(`span`,{style:{color:v},children:`seconds`})]})]}),ie&&(0,X.jsxs)(`label`,{className:`cds-idle-row`,children:[(0,X.jsx)(`span`,{children:`Usual time for each picture`}),(0,X.jsxs)(`span`,{className:`cds-idle-num`,children:[(0,X.jsx)(`input`,{type:`number`,inputMode:`numeric`,min:2,max:60,value:s.image_s,onChange:e=>O({image_s:Number(e.target.value)||2}),style:{borderColor:y,color:`inherit`}}),(0,X.jsx)(`span`,{style:{color:v},children:`seconds`})]})]}),(0,X.jsxs)(`div`,{className:`cds-idle-row`,children:[(0,X.jsx)(`span`,{children:`Fit to the screen`}),(0,X.jsx)(`span`,{className:`cds-idle-seg`,children:[[`cover`,`Fill, crop the edges`],[`contain`,`Show all of it`]].map(([e,t])=>(0,X.jsx)(`button`,{type:`button`,className:`cds-idle-segbtn`+(s.fit===e?` is-on`:``),style:{borderColor:y},onClick:()=>O({fit:e}),children:t},e))})]})]}),(0,X.jsx)(`p`,{className:`cds-idle-note`,style:{color:v,marginBottom:0},children:`Videos play without sound, a screen nobody touches cannot be given permission to make a noise. Keep this tablet plugged in: at a normal shop it is on about ten hours a day.`})]})]})}var Q=Promise.resolve();function ct(e){Q=Q.then(()=>new Promise(t=>{let n=!1,r=setTimeout(()=>i(),2e4),i=()=>{n||(n=!0,clearTimeout(r),t())};try{e(i)}catch(e){i()}}))}function lt({item:e,video:t,line:n,onPlayable:r}){let[i,a]=(0,k.useState)(null),o=(0,k.useRef)(null);return(0,k.useEffect)(()=>{let n=null,i=!0,s=null,c=null;return Qe(e).then(e=>{e&&(i?(n=e.release,ct(t?t=>{if(c=t,!i){t();return}s=document.createElement(`video`),s.muted=!0,s.playsInline=!0,s.preload=`metadata`;let n=!1,a=e=>{!n&&i&&(n=!0,r==null||r(e))},l=setTimeout(()=>{a(!1),u()},15e3),u=()=>{clearTimeout(l);try{s==null||s.removeAttribute(`src`),s==null||s.load()}catch(e){}s=null,t()};s.onloadeddata=()=>{if(s&&!s.videoWidth)a(!1),u();else try{s.currentTime=Math.min(3,(s.duration||2)/4)}catch(e){a(!0),u()}},s.onseeked=()=>{let e=o.current;if(a(!!(s&&s.videoWidth)),e&&s&&s.videoWidth){e.width=176,e.height=Math.round(176*s.videoHeight/s.videoWidth)||110;try{var t;(t=e.getContext(`2d`))==null||t.drawImage(s,0,0,e.width,e.height)}catch(e){}}u()},s.onerror=()=>{a(!1),u()},s.src=e.url}:t=>{if(c=t,!i){t();return}let r=()=>{i&&a(e.url),t()},s=window.createImageBitmap;typeof s!=`function`||typeof fetch!=`function`?r():fetch(e.url).then(e=>e.blob()).then(e=>s(e,{resizeWidth:176,resizeQuality:`low`})).then(e=>{let r=o.current;if(i&&r&&e.width){r.width=176,r.height=Math.round(176*e.height/e.width)||110;try{var a;(a=r.getContext(`2d`))==null||a.drawImage(e,0,0,r.width,r.height)}catch(e){}}try{e.close()}catch(e){}n==null||n(),n=null,t()}).catch(r)})):e.release())}).catch(()=>{}),()=>{if(i=!1,s)try{s.removeAttribute(`src`),s.load()}catch(e){}c==null||c(),n==null||n()}},[e.id,e.file]),(0,X.jsxs)(`span`,{className:`cds-idle-thumb`,style:{borderColor:n},children:[i?(0,X.jsx)(`img`,{src:i,alt:``}):(0,X.jsx)(`canvas`,{ref:o}),t&&(0,X.jsx)(`span`,{className:`cds-idle-badge`,"aria-label":`Video`,children:(0,X.jsx)(`svg`,{width:`10`,height:`10`,viewBox:`0 0 10 10`,fill:`currentColor`,"aria-hidden":`true`,children:(0,X.jsx)(`path`,{d:`M2 1l7 4-7 4z`})})})]})}var ut=`
.cds-idle-setup { text-align: left; margin-bottom: 1.25rem; }
.cds-idle-h { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.35rem; }
.cds-idle-note { font-size: 0.82rem; line-height: 1.5; margin: 0 0 0.85rem; }
.cds-idle-trouble { font-size: 0.82rem; line-height: 1.5; margin: 0.6rem 0 0; font-weight: 600; }
.cds-idle-file { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.cds-idle-section { border: 1px solid; border-radius: 0.8rem; padding: 0.9rem 1rem; margin-top: 0.9rem; }
.cds-idle-sechead { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap; }
.cds-idle-sub { font-size: 0.95rem; font-weight: 700; }
.cds-idle-actions { display: inline-flex; gap: 0.5rem; flex-wrap: wrap; }
.cds-idle-empty { margin: 0.85rem 0 0.2rem; }
.cds-idle-store { margin: 0.75rem 0 0; }
.cds-idle-list { list-style: none; margin: 0.8rem 0 0; padding: 0; }
.cds-idle-list li {
  display: flex; align-items: center; gap: 0.65rem; height: 3.6rem;
  border-top: 1px solid; font-size: 0.85rem;
}
.cds-idle-pos { flex: none; width: 1.2rem; text-align: right; font-variant-numeric: tabular-nums; font-size: 0.8rem; }
.cds-idle-thumb {
  flex: none; width: 4.4rem; height: 2.75rem; border-radius: 0.35rem; border: 1px solid;
  overflow: hidden; background: #000000; display: block;
}
.cds-idle-thumb { position: relative; }
.cds-idle-thumb img, .cds-idle-thumb canvas { width: 100%; height: 100%; object-fit: cover; display: block; }
.cds-idle-badge {
  position: absolute; left: 0.25rem; bottom: 0.2rem; font-size: 0.55rem; line-height: 1;
  color: #ffffff; background: rgba(0,0,0,0.6); padding: 0.15rem 0.25rem; border-radius: 0.2rem;
}

.cds-idle-what { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 0.1rem; }
.cds-idle-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.cds-idle-meta { font-size: 0.74rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cds-idle-secs {
  flex: none; width: 8.2rem; font: inherit; font-size: 0.8rem; color: inherit;
  padding: 0.45rem 0.4rem; border-radius: 0.45rem; border: 1px solid; background: transparent;
}
.cds-idle-secs option { color: #000000; }
.cds-idle-secs.cds-idle-secs-note { border: 0; font-size: 0.76rem; text-align: center; padding: 0; }
.cds-idle-move { flex: none; display: inline-flex; gap: 0.3rem; }
.cds-idle-move button {
  font: inherit; font-size: 0.8rem; color: inherit; width: 2.4rem; height: 2.4rem;
  border-radius: 0.45rem; border: 1px solid; background: transparent; cursor: pointer;
}
.cds-idle-move button:disabled { opacity: 0.25; cursor: default; }
.cds-idle-x {
  flex: none; width: 5.2rem; font: inherit; font-size: 0.8rem; font-weight: 600; color: inherit;
  background: transparent; border: 0; padding: 0.6rem 0.2rem; cursor: pointer;
  text-decoration: underline; text-underline-offset: 2px; opacity: 0.7; text-align: right;
}
.cds-idle-x.is-armed { color: #ff5c00; opacity: 1; }
.cds-idle-x:disabled { opacity: 0.3; cursor: default; }
.cds-idle-rows { display: flex; flex-direction: column; gap: 0.6rem; margin: 0.75rem 0 0.85rem; }
.cds-idle-row { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; font-size: 0.85rem; }
.cds-idle-num { display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; flex: none; }
.cds-idle-num input {
  font: inherit; font-size: 0.9rem; width: 3.8rem; text-align: right;
  padding: 0.45rem 0.45rem; border-radius: 0.45rem; border: 1px solid;
  background: transparent; font-variant-numeric: tabular-nums;
}
.cds-idle-seg { display: inline-flex; gap: 0.35rem; flex: none; }
.cds-idle-segbtn {
  font: inherit; font-size: 0.78rem; font-weight: 600; color: inherit;
  padding: 0.5rem 0.7rem; border-radius: 0.45rem; border: 1px solid;
  background: transparent; cursor: pointer; opacity: 0.6;
}
.cds-idle-segbtn.is-on { opacity: 1; border-color: #ff5c00; color: #ff5c00; }
/* A narrow window (a phone, a browser half the screen wide): each ad takes two
   lines - what it is, then its controls under it - instead of one line with
   the name squeezed to nothing and Remove pushed off the edge. */
@media (max-width: 560px) {
  .cds-idle-list li { flex-wrap: wrap; height: auto; padding: 0.6rem 0; row-gap: 0.5rem; }
  .cds-idle-thumb { width: 3.6rem; }
  .cds-idle-what { flex: 1 1 calc(100% - 7.5rem); }
  .cds-idle-secs { margin-left: 1.85rem; flex: 1 1 0; width: auto; min-width: 0; }
  .cds-idle-secs.cds-idle-secs-note { text-align: left; }
  .cds-idle-x { width: auto; padding-left: 0.6rem; }
  .cds-idle-row { flex-wrap: wrap; }
}
`,$=4e3;function dt(e=document){return re()&&!T()&&!!e.fullscreenEnabled&&!e.fullscreenElement}function ft(){let[e,t]=(0,k.useState)(()=>dt()),[n,r]=(0,k.useState)(!0),[i,a]=(0,k.useState)(!1);return(0,k.useEffect)(()=>{let e=()=>t(dt()),n,i=()=>{r(!0),n&&clearTimeout(n),n=setTimeout(()=>r(!1),$)};return i(),document.addEventListener(`fullscreenchange`,e),window.addEventListener(`mousemove`,i),()=>{n&&clearTimeout(n),document.removeEventListener(`fullscreenchange`,e),window.removeEventListener(`mousemove`,i)}},[]),!e||!n?null:(0,X.jsxs)(`button`,{type:`button`,className:`cds-full-screen`,onPointerDown:e=>e.stopPropagation(),onClick:()=>{document.documentElement.requestFullscreen().catch(()=>a(!0))},children:[(0,X.jsx)(S,{size:18}),` `,i?`Press F11 for full screen`:`Full screen`]})}var pt=`
.cds-full-screen {
  position: fixed; right: 16px; bottom: 16px; z-index: 50;
  display: inline-flex; align-items: center; gap: 8px;
  min-height: 44px; padding: 0 16px; border-radius: 12px;
  border: 1px solid rgba(0,0,0,0.08); background: #fff; color: #1c1c1e;
  font: 600 15px/1 -apple-system, system-ui, sans-serif;
  box-shadow: 0 2px 8px rgba(0,0,0,0.12); cursor: pointer;
}
`,mt=t({CustomerScreenPreview:()=>Ot,default:()=>xt}),ht=[{score:1,glyph:`:-(`,label:`Bad`},{score:2,glyph:`:-/`,label:`Not great`},{score:3,glyph:`:-|`,label:`OK`},{score:4,glyph:`:-)`,label:`Good`},{score:5,glyph:`:-D`,label:`Great`}],gt=8e3,_t=25e3,vt=14e3;function yt({logo:e,size:t,className:n=``}){return e?(0,X.jsx)(`img`,{src:e,alt:``,"aria-hidden":!0,draggable:!1,style:{height:t,width:`auto`,maxWidth:`70%`,objectFit:`contain`,borderRadius:Math.round(t*.12)},className:`select-none shrink-0 ${n}`}):(0,X.jsx)(ne,{size:t,className:n})}function bt(e,t){var n,r;return e&&((n=(r=e.items)==null?void 0:r.length)==null?0:n)===0?e:{...e==null?t:e,mode:`cart`,items:[],subtotal_cents:0,discount_cents:0,total_cents:0,service_charge_cents:void 0,service_charge_label:void 0,tax_cents:void 0,tax_label:void 0,customer_name:null,stamps:void 0,stamps_required:void 0,points:void 0,points_used:void 0,ready_in_min:void 0,qr_image:void 0,qr_method:void 0,qr_amount_cents:void 0,paid_total_cents:void 0,change_cents:void 0}}function xt(){var e,t,n,r,i,a;l(!0,`cds`);let[c,S]=(0,k.useState)(null),[C,ne]=(0,k.useState)(``),[T,re]=(0,k.useState)(`live`),E=(0,k.useRef)(null),D=(0,k.useRef)(0),O=(0,k.useRef)(null),ie=(0,k.useRef)(null),j=(0,k.useRef)(null),M=(0,k.useRef)(null),[N,se]=(0,k.useState)(``),ce=(0,k.useRef)(null);(0,k.useEffect)(()=>{var e,t;let n=()=>{O.current&&(clearTimeout(O.current),O.current=null)},r=window.ember.display.onData(e=>{var t,r;let i=e;i!=null&&i.config&&(M.current=i.config),typeof(i==null||(t=i.config)==null?void 0:t.shop_logo)==`string`&&se(i.config.shop_logo);let a=(r=i==null?void 0:i.mode)==null?`cart`:r;if(a===`cart`){var o,s,c,l;let e=(o=(s=i.items)==null?void 0:s.length)==null?0:o;if(He(ce.current,i.src,e,Date.now())||(ce.current=Ue(i.src,e,Date.now()),E.current=i,Date.now()<D.current&&((c=(l=i.items)==null?void 0:l.length)==null?0:c)===0))return;n(),D.current=0,S(i)}else if(a===`endqr`){if(ce.current=null,!E.current){S(e=>(e==null?void 0:e.mode)===`qr`?null:e);return}n(),D.current=0,S(E.current)}else n(),a===`paid`&&(ce.current=null,ie.current=i,D.current=Date.now()+gt,O.current=setTimeout(()=>{O.current=null,D.current=0,S(bt(E.current,i))},gt)),S(i)});window.ember.settings.publicInfo().then(e=>ne(e.restaurant_name)).catch(()=>{});let i=(e=window.ember.display)==null||(t=e.onLink)==null?void 0:t.call(e,e=>re(e));return()=>{r(),n();try{i==null||i()}catch(e){}}},[]);let P={...s((e=c==null?void 0:c.config)==null?M.current:e),shop_logo:N},F=(t=c==null?void 0:c.items)==null?[]:t,I=(0,k.useRef)(d()).current,[L,R]=(0,k.useState)(!1),[z,B]=(0,k.useState)(!1),le=typeof window<`u`?(n=window.ember)==null?void 0:n.auth:null,V=I&&typeof(le==null?void 0:le.verifyCapability)==`function`&&typeof(le==null?void 0:le.loginUsers)==`function`,[de,fe]=(0,k.useState)(!1),[pe,me]=(0,k.useState)([]),[he,_e]=(0,k.useState)(``),[ve,ye]=(0,k.useState)(``),[be,H]=(0,k.useState)(``),[xe,Se]=(0,k.useState)(!1);(0,k.useEffect)(()=>{L||(fe(!1),ye(``),H(``),Se(!1))},[L]),(0,k.useEffect)(()=>{if(!L||!V||de)return;let e=!0;return Promise.resolve(le.loginUsers()).then(t=>{if(!e)return;let n=e=>e===`owner`?0:e===`manager`?1:2,r=[...t==null?[]:t].filter(e=>e&&e.username).sort((e,t)=>n(String(e.role))-n(String(t.role)));r.length===0?fe(!0):(me(r),_e(r[0].username))}).catch(()=>{e&&H(`Could not check who may open this. Try again in a moment.`)}),()=>{e=!1}},[L,V,de]);async function Ce(){if(he&&ve&&!xe){Se(!0),H(``);try{await le.verifyCapability(he,ve,`settings.write`)?(fe(!0),ye(``)):(H(`That is not right, or that person cannot change settings.`),ye(``))}catch(e){H(`Too many tries. Wait a minute, then try again.`),ye(``)}finally{Se(!1)}}}(0,k.useEffect)(()=>{if(!L)return;let e=()=>R(!1),t=t=>{(t.key===`Escape`||t.key===`Esc`)&&e()};return document.addEventListener(`backbutton`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`backbutton`,e),document.removeEventListener(`keydown`,t)}},[L]);let[we,Te]=(0,k.useState)(0),[U,Ee]=(0,k.useState)(ge),[W,G]=(0,k.useState)(!1),[De,K]=(0,k.useState)(!1),[q,Oe]=(0,k.useState)(0),ke=(0,k.useRef)(0);(0,k.useEffect)(()=>{let e=!0,t=null;return Ee(ge()),qe().then(t=>{e&&(ke.current=0,G(t.items.length>0))}).catch(()=>{e&&(t=setTimeout(()=>Oe(e=>e+1),oe(ke.current)),ke.current+=1)}),()=>{e=!1,t&&clearTimeout(t)}},[q]),(0,k.useEffect)(()=>{let e=()=>{document.visibilityState===`visible`?(I&&_(!0),Oe(e=>e+1)):I&&_(!1)},t=()=>{I&&_(!1)};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,t),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,t)}},[I]),(0,k.useEffect)(()=>{if(!I)return;let e=null,t=()=>{e||(y(),e=setInterval(()=>y(),b))},n=()=>{e&&(clearInterval(e),e=null),y(!0)},r=()=>{document.visibilityState===`visible`?t():n()};return document.visibilityState!==`hidden`&&t(),document.addEventListener(`visibilitychange`,r),window.addEventListener(`pagehide`,n),()=>{document.removeEventListener(`visibilitychange`,r),window.removeEventListener(`pagehide`,n),n()}},[I]),(0,k.useEffect)(()=>{let e=!0;return $e().then(t=>{e&&t>0&&Oe(e=>e+1)}).catch(()=>{}),()=>{e=!1}},[]);let[Ae,je]=(0,k.useState)(()=>Date.now()),Me=(0,k.useRef)(!0),[Ne,Pe]=(0,k.useState)(I),Fe=(0,k.useRef)(null);(0,k.useEffect)(()=>{if(!I)return;let e=setTimeout(()=>Pe(!1),12e3);return()=>clearTimeout(e)},[I]);let[Ie,Le]=(0,k.useState)(null),[Re,ze]=(0,k.useState)([]),[Be,Ve]=(0,k.useState)(!1),[J,Y]=(0,k.useState)(!1),[We,Ge]=(0,k.useState)(!1),[Ke,Je]=(0,k.useState)(!1),Ye=(0,k.useRef)(null);if(Ye.current===null)try{Ye.current=localStorage.getItem(`ember.cds.idle.onglass`)||``}catch(e){Ye.current=``}(0,k.useEffect)(()=>{(I||g())&&te({paired:!I,send:Ct,adNote:()=>wt(Ye.current||``)}).then(()=>ze(p()))},[I]),(0,k.useEffect)(()=>{if(!I)return;let e=!0;return f().then(t=>{if(!e)return;Le(t);let n=!1;try{n=localStorage.getItem(St)===`1`}catch(e){}let r=t.available&&!t.isDefault&&!t.canRecoverRenderer;Ge(r),(t.available&&!t.isDefault&&!n||r)&&Y(!0)}),()=>{e=!1}},[I]),(0,k.useEffect)(()=>{if(!J)return;if(We){let e=setTimeout(()=>Y(!1),6e5);return()=>clearTimeout(e)}let e=setTimeout(()=>Y(!1),6e4);return()=>clearTimeout(e)},[J,We]);async function Xe(){Je(!1),(await h()).opened?Ve(!0):Je(!0);let e=await f();Le(e),Ge(e.available&&!e.isDefault&&!e.canRecoverRenderer),x()}let Ze=e=>{try{localStorage.setItem(St,`1`)}catch(e){}Y(!1),e&&Xe()};(0,k.useEffect)(()=>{if(!I||!L)return;let e=()=>{f().then(e=>{Le(e),x()}),ze(p())};e();let t=()=>{document.visibilityState===`visible`&&e()};return document.addEventListener(`visibilitychange`,t),()=>document.removeEventListener(`visibilitychange`,t)},[I,L]);let[Qe,et]=(0,k.useState)(!1);(0,k.useEffect)(()=>{if(!Qe)return;let e=setTimeout(()=>et(!1),6e3);return()=>clearTimeout(e)},[Qe]),(0,k.useEffect)(()=>{if(!L)return;let e=setTimeout(()=>R(!1),12e4);return()=>clearTimeout(e)},[L,we]);let tt=()=>{L||Fe.current||(Fe.current=setTimeout(()=>R(!0),3e3))},nt=()=>{Fe.current&&clearTimeout(Fe.current),Fe.current=null};async function rt(){Qe?(B(!0),_(!1),y(!0),await v(),await ee(),window.location.reload()):et(!0)}(0,k.useEffect)(()=>{let e=j.current;e&&(e.scrollTop=e.scrollHeight)},[F.length]);let Z=P.theme===`light`,[it,at]=(0,k.useState)(()=>({w:window.innerWidth,h:window.innerHeight}));(0,k.useEffect)(()=>{let e=()=>at({w:window.innerWidth,h:window.innerHeight});return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Q=ue(U.split,it.w,it.h),ct=(r=c==null?void 0:c.mode)==null?`cart`:r,lt=(i=c==null||(a=c.items)==null?void 0:a.length)==null?0:i,$=ct!==`cart`||lt>0;(0,k.useEffect)(()=>{u(`an order on the customer screen`,$)},[$]),(0,k.useEffect)(()=>{$!==Me.current&&(Me.current=$,$?K(!1):je(Date.now()))},[$]),(0,k.useEffect)(()=>{let e=null,t=()=>{let n=Date.now();if(Ae>n){je(n);return}let r=A({hasMedia:W,moment:ct,itemCount:lt,quietSince:Ae,paidHoldUntil:D.current,delayMs:U.delay_s*1e3,now:n});if(K(r),r||!W||$)return;let i=ae({quietSince:Ae,paidHoldUntil:D.current,now:n});e=setTimeout(t,Math.max(250,i+U.delay_s*1e3-n))};return t(),()=>{e&&clearTimeout(e)}},[W,ct,lt,Ae,U.delay_s,$]);let[dt,mt]=(0,k.useState)(!1),[ht,xt]=(0,k.useState)(0);(0,k.useEffect)(()=>{var e;((e=c==null?void 0:c.mode)==null?`cart`:e)===`cart`&&(mt(!1),xt(0))},[c==null?void 0:c.mode]);let Dt=e=>{if(mt(!0),xt(e),O.current&&ie.current){clearTimeout(O.current);let t=ie.current,n=e>=4&&P.review_url?_t:vt;D.current=Date.now()+n,O.current=setTimeout(()=>{O.current=null,D.current=0,S(bt(E.current,t))},n)}try{var t,n,r,i,a;let s=(t=window.ember)==null?void 0:t.display;if((s==null||(n=s.csatRoute)==null?void 0:n.call(s))===`till`){var o;(o=s.sendCsat)==null||o.call(s,e);return}(r=window.ember)==null||(r=r.csat)==null||(i=r.leave)==null||(i=i.call(r,{score:e,source:`screen`,order_id:null}))==null||(a=i.catch)==null||a.call(i,()=>{})}catch(e){}},Ot=(()=>{try{var e,t;return((e=window.ember)==null||(e=e.display)==null||(t=e.csatRoute)==null?void 0:t.call(e))!==`none`}catch(e){return!0}})();return(0,X.jsxs)(`div`,{className:`cds-page`,onPointerDown:tt,onPointerUp:nt,onPointerCancel:nt,onPointerLeave:nt,onDragStart:e=>e.preventDefault(),onContextMenu:e=>e.preventDefault(),children:[(()=>{let e=(0,X.jsx)(Et,{d:c,cfg:Q&&!W?{...P,promo:``,join_url:``}:P,fallbackName:C,listRef:j,link:T,onCsat:Ot?Dt:void 0,csatDone:dt,csatScore:ht,besideSign:!!Q&&!W});if(!Q)return e;let t=(0,X.jsx)(`div`,{className:`cds-split-ads${Z?` is-light`:``}`,children:W&&!L?(0,X.jsx)(ot,{fit:U.fit,imageMs:U.image_s*1e3,generation:q,onEmpty:()=>G(!1)}):(0,X.jsxs)(`div`,{className:`cds-split-sign`,style:{"--sv":`${(Math.min(it.w,it.h)/100).toFixed(2)}px`},children:[(0,X.jsx)(yt,{logo:N,size:Math.round(Math.max(48,Math.min(160,Math.min(it.w,it.h)*.16)))}),P.show_name&&(c!=null&&c.restaurant||C)?(0,X.jsx)(`div`,{className:`cds-split-name`,children:(c==null?void 0:c.restaurant)||C}):null,P.promo?(0,X.jsx)(`div`,{className:`cds-split-promo`,children:P.promo}):null,P.join_url?(0,X.jsxs)(`div`,{className:`cds-split-join`,children:[(0,X.jsx)(`div`,{className:`cds-qr`,dangerouslySetInnerHTML:{__html:o(P.join_url,4)}}),(0,X.jsxs)(`span`,{children:[`Scan for your `,(0,X.jsx)(`b`,{children:`loyalty card`})]})]}):null]})});return(0,X.jsxs)(`div`,{className:`cds-split cds-split-${Q.dir}`,children:[Q.adsFirst?t:null,(0,X.jsx)(`div`,{className:`cds-split-order`,children:e}),Q.adsFirst?null:t]})})(),De&&!L&&!Q&&(0,X.jsx)(ot,{fit:U.fit,imageMs:U.image_s*1e3,generation:q,onEmpty:()=>{K(!1),G(!1)}}),J&&!L&&(0,X.jsxs)(`div`,{className:We?`cds-home-offer cds-home-must`:`cds-home-offer`,style:{background:Z?`#ffffff`:`#1b1a19`,color:Z?`#171310`:`#ffffff`},onPointerDown:e=>e.stopPropagation(),children:[(0,X.jsx)(`div`,{className:`cds-exit-title`,children:We?`Set Ember as the home app`:`Open Ember by itself?`}),(0,X.jsx)(`p`,{className:`cds-exit-note`,style:{color:Z?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`},children:We?`This tablet’s Android cannot bring the customer screen back by itself. Make Ember its home app, or the screen stays closed after Android closes it.`:(0,X.jsxs)(X.Fragment,{children:[`Make Ember this tablet`,`’`,`s home app and the customer screen opens again by itself after a restart, an update or Android closing it.`]})}),(0,X.jsxs)(`div`,{className:`cds-exit-actions`,children:[(0,X.jsx)(`button`,{type:`button`,className:`cds-exit-btn`,onClick:()=>Ze(!1),children:`Not now`}),(0,X.jsx)(`button`,{type:`button`,className:`cds-exit-btn cds-exit-go`,onClick:()=>Ze(!0),children:`Open Ember by itself`})]})]}),L&&V&&!de&&(0,X.jsx)(`div`,{className:`cds-exit-veil`,"data-back-closes":``,style:{background:Z?`rgba(250,247,242,0.98)`:`rgba(12,11,11,0.98)`,zIndex:20},onPointerDown:e=>{e.stopPropagation(),Te(e=>e+1)},children:(0,X.jsxs)(`form`,{className:`cds-exit-box`,style:{color:Z?`#171310`:`#ffffff`},onSubmit:e=>{e.preventDefault(),Ce()},children:[(0,X.jsx)(`div`,{className:`cds-exit-title`,children:`Staff only`}),(0,X.jsx)(`p`,{className:`cds-exit-note`,style:{color:Z?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`},children:`Ask the owner or a manager to type their password to open the screen settings.`}),pe.length>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(w,{value:he,onChange:e=>_e(e.target.value),"aria-label":`Who is opening this`,style:{font:`inherit`,fontSize:`1rem`,padding:`0.6rem`,borderRadius:`0.5rem`,width:`100%`,marginBottom:`0.6rem`},children:pe.map(e=>(0,X.jsx)(`option`,{value:e.username,children:e.full_name||e.username},e.username))}),(0,X.jsx)(`input`,{type:`password`,value:ve,onChange:e=>ye(e.target.value),autoFocus:!0,"aria-label":`Password`,autoComplete:`off`,style:{font:`inherit`,fontSize:`1rem`,padding:`0.6rem`,borderRadius:`0.5rem`,width:`100%`,marginBottom:`0.6rem`}})]}),be&&(0,X.jsx)(`p`,{className:`cds-exit-note`,role:`alert`,children:be}),(0,X.jsxs)(`div`,{className:`cds-exit-actions`,children:[(0,X.jsx)(`button`,{type:`button`,onClick:()=>R(!1),className:`cds-exit-btn`,children:`Cancel`}),pe.length>0&&(0,X.jsx)(`button`,{type:`submit`,disabled:xe||!ve,className:`cds-exit-btn cds-exit-go`,children:`Open`})]})]})}),L&&(!V||de)&&(0,X.jsx)(`div`,{className:`cds-exit-veil`,"data-back-closes":``,style:{background:Z?`rgba(250,247,242,0.98)`:`rgba(12,11,11,0.98)`,zIndex:20},onPointerDown:e=>e.stopPropagation(),children:(0,X.jsxs)(`div`,{className:`cds-exit-box cds-exit-scroll cds-exit-wide`,style:{color:Z?`#171310`:`#ffffff`},children:[(0,X.jsx)(st,{light:Z,onChanged:()=>Oe(e=>e+1),onActivity:()=>Te(e=>e+1),onPlayNow:()=>{R(!1),je(Date.now()-U.delay_s*1e3-1e3)}}),I&&(Ie==null?void 0:Ie.available)&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`div`,{className:`cds-exit-title`,children:`If the tablet closes the screen`}),(0,X.jsx)(`p`,{className:`cds-exit-note`,style:{color:Z?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`},children:Ie.isDefault?`Ember is this tablet’s home app, so the screen opens again by itself after a restart, an update or Android closing it.`:Ke?`Open Settings › Apps › Default apps › Home app and pick Ember POS.`:Be?`Choose Ember POS as the home app on the page that opened, then come back here.`:Ie.canRecoverRenderer===!1?`This tablet’s Android cannot bring the screen back by itself. Make Ember its home app, or the screen stays closed after Android closes it.`:`Make Ember this tablet’s home app and the screen opens again by itself after a restart, an update or Android closing it.`}),!Ie.isDefault&&(0,X.jsx)(`div`,{className:`cds-exit-actions`,children:(0,X.jsx)(`button`,{type:`button`,className:Ie.canRecoverRenderer===!1?`cds-exit-btn cds-exit-go`:`cds-exit-btn`,onClick:()=>void Xe(),children:`Open Ember by itself`})})]}),I&&Re.length>1&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`div`,{className:`cds-exit-title`,children:`Recent starts`}),(0,X.jsx)(`div`,{className:`cds-exit-note`,style:{color:Z?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`},children:Re.slice(0,5).map(e=>(0,X.jsxs)(`div`,{children:[new Date(e.at).toLocaleString([],{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`}),` - `,m(e.why)]},e.at))})]}),I&&(0,X.jsx)(`div`,{className:`cds-exit-title`,children:`This tablet is the customer screen`}),I&&(0,X.jsx)(`p`,{className:`cds-exit-note`,style:{color:Z?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`},children:`Turn it off to use this tablet normally again. The POS keeps working either way.`}),(0,X.jsxs)(`div`,{className:`cds-exit-actions`,children:[(0,X.jsx)(`button`,{type:`button`,onClick:()=>R(!1),disabled:z,className:`cds-exit-btn`,children:`Done`}),I&&(0,X.jsx)(`button`,{type:`button`,onClick:()=>void rt(),disabled:z,className:`cds-exit-btn cds-exit-go`,children:z?`Turning off…`:Qe?`Tap again to turn off`:`Turn it off`})]})]})}),(0,X.jsx)(ft,{}),(0,X.jsx)(`style`,{children:Tt+ut+pt})]})}var St=`ember.cds.homeOffered`;async function Ct(e,t){try{let[{supabase:a},{cdsRole:o,tagPlatform:s}]=await Promise.all([O(()=>import(`./supabase-CkBtVdNp.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25])),O(()=>import(`./cds-boot-DAbKVCJR.js`),__vite__mapDeps([26,6,2,4,5,1,3,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]))]),c=window.Capacitor,l=typeof(c==null?void 0:c.getPlatform)==`function`?String(c.getPlatform()):`web`,u=``;try{var n,r,i;u=String((n=await((r=window.ember)==null||(i=r.getVersion)==null?void 0:i.call(r)))==null?``:n)}catch(e){}let{error:ee}=await a.rpc(`log_client_error`,{p_message:e,p_stack:t==null?null:t,p_platform:s(l,o()),p_app_version:u,p_url:typeof location<`u`?location.href:null});return!ee}catch(e){return!1}}async function wt(e){if(!e)return``;try{let t=(await qe()).items.find(t=>t.id===e);return t?`ad=${e} ${Math.max(1,Math.round((Number(t.size)||0)/1024/1024))}MB ${t.type||``}`.trim():`ad=${e}`}catch(t){return`ad=${e}`}}var Tt=`
.cds-home-offer {
  position: absolute; left: 1rem; right: 1rem; bottom: 1rem; z-index: 15;
  max-width: 30rem; margin: 0 auto; padding: 1rem 1.25rem 1.25rem; text-align: center;
  border-radius: 0.8rem; border: 1px solid rgba(128,128,128,0.28);
}
.cds-home-offer.cds-home-must { border: 2px solid #f59e0b; }
.cds-exit-hint {
  position: absolute; left: 0; right: 0; bottom: 0.6rem;
  text-align: center; font-size: 0.75rem; letter-spacing: 0.02em;
  pointer-events: none;
}
.cds-exit-veil {
  position: absolute; top: 0; right: 0; bottom: 0; left: 0; inset: 0; display: flex; align-items: center; justify-content: center;
  padding: 1.5rem;
}
.cds-exit-box { max-width: 26rem; text-align: center; }
/* The settings page is a page: a list of ads with pictures beside them needs
   the room. */
.cds-exit-box.cds-exit-wide { max-width: 46rem; }
/* A panel that now holds a list of files has to be able to be taller than the
   glass on a phone propped against a POS. */
.cds-exit-scroll { max-height: 100%; overflow-y: auto; width: 100%; }
/* FULL BLEED, over the header too. */
.cds-idle-media { position: absolute; top: 0; right: 0; bottom: 0; left: 0; inset: 0; background: #000000; z-index: 5; }
.cds-idle-media > img, .cds-idle-media > video { width: 100%; height: 100%; display: block; }
/* A tap on the slideshow is never a drag of the picture (16 Nov 2026, shop 362: a frozen thumbnail appeared in the
   corner on every tap). The media takes no touch at all; the page under it still takes the 3-second hold. */
.cds-idle-media, .cds-idle-media > img, .cds-idle-media > video { pointer-events: none; -webkit-user-drag: none; -webkit-touch-callout: none; user-select: none; -webkit-user-select: none; }
/* SPLIT SCREEN: ads 60, order 40 side by side; ads 40, order 60 stacked, where
   the order needs the height for its lines. One hairline between, no gap. */
.cds-split { position: absolute; top: 0; right: 0; bottom: 0; left: 0; inset: 0; display: flex; }
.cds-split-row { flex-direction: row; }
.cds-split-column { flex-direction: column; }
.cds-split-ads { position: relative; overflow: hidden; background: #000000; min-width: 0; min-height: 0; }
.cds-split-row .cds-split-ads { flex: 3 1 0; }
.cds-split-column .cds-split-ads { flex: 2 1 0; }
.cds-split-order { position: relative; min-width: 0; min-height: 0; display: flex; }
.cds-split-row .cds-split-order { flex: 2 1 0; }
.cds-split-column .cds-split-order { flex: 3 1 0; }
.cds-split-row .cds-split-ads + .cds-split-order { border-left: 1px solid rgba(128,128,128,0.28); }
.cds-split-row .cds-split-order + .cds-split-ads { border-left: 1px solid rgba(128,128,128,0.28); }
.cds-split-column .cds-split-ads + .cds-split-order { border-top: 1px solid rgba(128,128,128,0.28); }
.cds-split-column .cds-split-order + .cds-split-ads { border-top: 1px solid rgba(128,128,128,0.28); }
.cds-split-ads.is-light { background: #f1ece4; }
.cds-split-sign {
  position: absolute; top: 0; right: 0; bottom: 0; left: 0; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: calc(var(--sv) * 2.4); padding: calc(var(--sv) * 6); text-align: center; background: #0c0d0e; color: #ffffff;
}
.cds-split-ads.is-light .cds-split-sign { background: #f1ece4; color: #171310; }
.cds-split-name { font-size: clamp(1.6rem, calc(var(--sv) * 6), 4rem); font-weight: 800; letter-spacing: -0.02em; line-height: 1.05; }
.cds-split-promo { font-size: clamp(1rem, calc(var(--sv) * 3.2), 2rem); opacity: 0.78; max-width: 90%; line-height: 1.3; }
.cds-split-join { display: flex; align-items: center; gap: calc(var(--sv) * 2); font-size: clamp(0.8rem, calc(var(--sv) * 2), 1.2rem); opacity: 0.85; margin-top: calc(var(--sv) * 2); }
.cds-split-join .cds-qr { width: clamp(72px, calc(var(--sv) * 14), 150px); background: #ffffff; padding: 6px; border-radius: 8px; }
.cds-split-join .cds-qr svg { display: block; width: 100%; height: auto; }
.cds-exit-title { font-size: 1.15rem; font-weight: 700; margin-bottom: 0.5rem; }
.cds-exit-note { font-size: 0.9rem; line-height: 1.5; margin-bottom: 1.25rem; }
.cds-exit-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; }
.cds-exit-btn {
  font: inherit; font-size: 0.95rem; font-weight: 600; color: inherit;
  padding: 0.7rem 1.2rem; border-radius: 0.6rem; cursor: pointer;
  background: transparent; border: 2px solid currentColor; opacity: 0.75;
}
.cds-exit-btn:disabled { opacity: 0.4; cursor: default; }
.cds-exit-go { background: #ff5c00; border-color: #ff5c00; color: #000000; opacity: 1; }
`;function Et({d:e,cfg:t,fallbackName:r,listRef:i,link:s=`live`,onCsat:l,csatDone:u=!1,csatScore:ee=0,besideSign:d=!1}){var f,p,te,m,h,g,_,v,y,b,x,S,C,w,T,re;let E=(f=e==null?void 0:e.currency)==null?`₱`:f,O=(p=e==null?void 0:e.mode)==null?`cart`:p,A=(te=e==null?void 0:e.items)==null?[]:te,ae=(e==null?void 0:e.restaurant)||r||``,j=t.theme===`light`,oe=j?{"--cds-bg":`#faf7f2`,"--cds-panel":`#ffffff`,"--cds-line":`rgba(28,22,16,0.12)`,"--cds-lift":`0 1px 2px rgba(28,22,16,0.06), 0 8px 24px rgba(28,22,16,0.08)`,"--cds-brand":`#a33900`,"--cds-new":`rgba(28,22,16,0.05)`,"--cds-ink":`#171310`,"--cds-ink-2":`rgba(23,19,16,0.74)`,"--cds-ink-3":`rgba(23,19,16,0.60)`,"--cds-accent":`#a33900`,"--cds-good":`#0b6538`,"--cds-glow":`rgba(255,92,0,0.10)`,"--cds-flame":`#c2410c`,"--cds-good-bg":`rgba(11,101,56,0.12)`}:{"--cds-bg":`#0e0f10`,"--cds-panel":`#1b1a19`,"--cds-line":`rgba(255,255,255,0.08)`,"--cds-lift":`0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 32px rgba(0,0,0,0.35)`,"--cds-brand":`#ffb59a`,"--cds-new":`rgba(255,255,255,0.05)`,"--cds-ink":`#ffffff`,"--cds-ink-2":`rgba(255,255,255,0.62)`,"--cds-ink-3":`rgba(255,255,255,0.38)`,"--cds-accent":`#ffb59a`,"--cds-good":`#6ee7b7`,"--cds-glow":`rgba(255,92,0,0.16)`,"--cds-flame":`#ff6a1a`,"--cds-good-bg":`rgba(110,231,183,0.14)`},M={ember:[`#ff6a1a`,`#ffb59a`,`rgba(255,92,0,0.16)`,`#c2410c`,`#a33900`,`rgba(255,92,0,0.10)`],green:[`#34d399`,`#a7f3d0`,`rgba(52,211,153,0.16)`,`#047857`,`#065f46`,`rgba(4,120,87,0.10)`],blue:[`#60a5fa`,`#bfdbfe`,`rgba(96,165,250,0.16)`,`#1d4ed8`,`#1e40af`,`rgba(29,78,216,0.10)`],violet:[`#a78bfa`,`#ddd6fe`,`rgba(167,139,250,0.16)`,`#6d28d9`,`#5b21b6`,`rgba(109,40,217,0.10)`],rose:[`#fb7185`,`#fecdd3`,`rgba(251,113,133,0.16)`,`#be123c`,`#9f1239`,`rgba(190,18,60,0.10)`],gold:[`#fbbf24`,`#fde68a`,`rgba(251,191,36,0.16)`,`#a16207`,`#854d0e`,`rgba(161,98,7,0.10)`]},N=(m=M[(h=t.accent)==null?`ember`:h])==null?M.ember:m,se=(g=t.style)==null?`classic`:g,ce={"--cds-flame":j?N[3]:N[0],"--cds-accent":j?N[4]:N[1],"--cds-glow":j?N[5]:N[2],"--cds-on-flame":j?`#ffffff`:`#141313`,"--cds-paper-flame":N[3],"--cds-paper-accent":N[4],"--cds-paper":`#fffdf7`,"--cds-paper-ink":`#1d1a16`},P=(0,k.useRef)(null),[F,I]=(0,k.useState)(0),[L,R]=(0,k.useState)(!1);(0,k.useEffect)(()=>{let e=P.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect();t.width&&t.height&&(I(Math.min(t.width,t.height)/100),R(t.width/t.height<.75))};if(t(),typeof ResizeObserver>`u`)return window.addEventListener(`resize`,t),()=>window.removeEventListener(`resize`,t);let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let z=t.text_scale===`large`?1.2:1,B=(e,t,n)=>`${Math.max(e*16*z,Math.min(t*F*z,n*16*z)).toFixed(2)}px`;return(0,X.jsxs)(`div`,{ref:P,className:`cds-root cds-style-${se}${L?` cds-portrait`:``}`,style:{...oe,...ce,"--cds-u":`${F||1}px`,background:`var(--cds-bg)`,color:`var(--cds-ink)`},children:[(0,X.jsx)(`style`,{children:Dt}),(0,X.jsxs)(`header`,{className:`cds-head`,children:[(0,X.jsxs)(`div`,{className:`cds-brand`,children:[(0,X.jsx)(ne,{size:Math.round(parseFloat(B(1.9,5.75,4)))}),(0,X.jsxs)(`div`,{className:`cds-brand-txt`,children:[t.show_name&&ae?(0,X.jsx)(`div`,{className:`cds-name`,style:{fontSize:B(1.1,3.4,2.4)},children:ae}):null,(0,X.jsx)(`div`,{className:`cds-powered`,style:{fontSize:B(.5,1.2,.85)},children:`Powered by Ember POS`})]})]}),O===`qr`||O===`paid`||!A.length?(0,X.jsx)(`div`,{className:`cds-state`,style:{fontSize:B(.6,1.5,1)},children:O===`qr`?`Scan to pay`:O===`paid`?`Thank you`:`Welcome`},O+`i`):null]}),O===`qr`?(0,X.jsxs)(`main`,{className:`cds-main cds-center`,children:[(0,X.jsxs)(`div`,{className:`cds-qr-lead`,style:{fontSize:B(.95,2.6,1.9)},children:[`Pay `,(0,X.jsx)(`b`,{children:(_=e==null?void 0:e.qr_method)==null?``:_}),`, scan with your phone`]}),(e==null?void 0:e.qr_image)&&(0,X.jsx)(`span`,{className:`cds-qr-ring`,children:(0,X.jsx)(`img`,{src:e.qr_image,alt:`Payment QR`,className:`cds-qr`})}),(0,X.jsx)(`div`,{className:`cds-qr-amt`,style:{fontSize:B(2,7,5)},children:n((v=e==null?void 0:e.qr_amount_cents)==null?0:v,E)}),(0,X.jsx)(`div`,{className:`cds-hint`,style:{fontSize:B(.75,1.9,1.3)},children:`Show the confirmation screen to the cashier.`})]}):O===`paid`?(0,X.jsxs)(`main`,{className:`cds-main cds-center cds-paid`,children:[(0,X.jsxs)(`span`,{className:`cds-tickwrap`,style:{width:B(3,8.5,6.2),height:B(3,8.5,6.2)},"aria-hidden":!0,children:[(0,X.jsx)(`span`,{className:`cds-ripple`}),Array.from({length:10},(e,t)=>(0,X.jsx)(`span`,{className:`cds-spark`,style:{"--a":`${t*36+8}deg`,"--cds-spark":t%2?`var(--cds-flame)`:`#feb700`}},t)),(0,X.jsxs)(`svg`,{className:`cds-tick`,viewBox:`0 0 64 64`,children:[(0,X.jsx)(`circle`,{cx:`32`,cy:`32`,r:`30`}),(0,X.jsx)(`path`,{d:`M19 33 l9 9 l17 -19`})]})]}),(0,X.jsx)(`div`,{className:`cds-thanks`,style:{fontSize:B(1.6,4.6,3.3)},children:t.thanks}),(0,X.jsxs)(`div`,{className:`cds-receipt`,children:[(0,X.jsxs)(`div`,{className:`cds-paid-row`,children:[(0,X.jsx)(`span`,{className:`cds-paid-lbl`,style:{fontSize:B(.75,1.9,1.35)},children:`Paid`}),(0,X.jsx)(`span`,{className:`cds-paid-val`,style:{fontSize:B(1.3,3.6,2.6)},children:n((y=e==null?void 0:e.paid_total_cents)==null?0:y,E)})]}),t.show_change&&((b=e==null?void 0:e.change_cents)==null?0:b)>0&&(0,X.jsxs)(`div`,{className:`cds-paid-row cds-change`,children:[(0,X.jsx)(`span`,{className:`cds-paid-lbl`,style:{fontSize:B(.75,1.9,1.35)},children:`Change`}),(0,X.jsx)(`span`,{className:`cds-paid-val`,style:{fontSize:B(1.3,3.6,2.6)},children:(0,X.jsx)(`span`,{className:`cds-change-pill`,children:n(e.change_cents,E)})})]})]}),((x=e==null?void 0:e.ready_in_min)==null?0:x)>0&&(0,X.jsxs)(`div`,{className:`cds-ready`,style:{fontSize:B(.85,2.2,1.6)},children:[`Ready by `,(0,X.jsx)(`b`,{children:c(e.ready_in_min)})]}),t.ask_csat&&l&&(0,X.jsx)(`div`,{className:`cds-csat`,children:u?(0,X.jsx)(`div`,{className:`cds-csat-thanks`,style:{fontSize:B(.85,2.2,1.5)},children:ee>=4&&t.review_url?(0,X.jsxs)(`div`,{className:`cds-review`,children:[(0,X.jsx)(`div`,{children:`Thank you! Would you tell others too?`}),(0,X.jsx)(`div`,{className:`cds-qr cds-review-qr`,dangerouslySetInnerHTML:{__html:o(t.review_url,4)}}),(0,X.jsx)(`div`,{className:`cds-review-how`,children:`Scan to leave us a Google review`})]}):ee>0&&ee<=2?`Sorry about that. Please tell the cashier, we want to put it right.`:`Thank you for telling us.`}):(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`div`,{className:`cds-csat-q`,style:{fontSize:B(.8,2,1.4)},children:`How was it?`}),(0,X.jsx)(`div`,{className:`cds-csat-row`,children:ht.map(e=>(0,X.jsx)(`button`,{type:`button`,className:`cds-csat-btn`,style:{fontSize:B(1.1,3,2.2)},"aria-label":e.label,onClick:()=>l==null?void 0:l(e.score),children:e.glyph},e.score))})]})}),(0,X.jsx)(`div`,{className:`cds-hint`,style:{fontSize:B(.85,2.2,1.5)},children:`Please come again`})]}):!e||A.length===0?(0,X.jsxs)(`main`,{className:`cds-main cds-center`,children:[!d&&(0,X.jsx)(yt,{logo:(S=t.shop_logo)==null?``:S,size:Math.max(36,Math.min(180,13*F*z)),className:`cds-mark`}),(0,X.jsx)(`div`,{className:`cds-welcome`,style:{fontSize:B(1.5,5,3.4)},children:t.welcome}),t.promo&&(0,X.jsx)(`div`,{className:`cds-promo`,style:{fontSize:B(.85,2.3,1.6)},children:t.promo}),t.join_url&&(0,X.jsxs)(`div`,{className:`cds-join`,children:[(0,X.jsx)(`div`,{className:`cds-qr cds-join-qr`,dangerouslySetInnerHTML:{__html:o(t.join_url,4)}}),(0,X.jsxs)(`div`,{className:`cds-join-text`,style:{fontSize:B(.7,1.7,1.2)},children:[`Scan for your `,(0,X.jsx)(`b`,{children:`loyalty card`})]})]})]}):(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(`main`,{className:`cds-main cds-list`,ref:i,children:[(0,X.jsx)(`div`,{className:`cds-state cds-order-title`,style:{fontSize:B(.6,1.5,1)},children:`Your order`}),t.show_items?(0,X.jsx)(`div`,{className:`cds-lines`,children:A.map((e,t)=>(0,X.jsxs)(`div`,{className:`cds-line`,style:{fontSize:B(.95,2.7,2)},children:[(0,X.jsxs)(`span`,{className:`cds-line-l`,children:[(0,X.jsx)(`span`,{className:`cds-qty${e.quantity>9?` cds-qty-2`:``}`,children:e.quantity},e.quantity),(0,X.jsxs)(`span`,{className:`cds-item`,children:[e.name,e.variant_label?(0,X.jsxs)(`span`,{className:`cds-variant`,children:[` · `,e.variant_label]}):``,e.addon_label?(0,X.jsxs)(`span`,{className:`cds-mod cds-mod-add`,style:{fontSize:B(.82,2.2,1.6)},children:[`+ `,e.addon_label]}):null,e.notes?(0,X.jsx)(`span`,{className:`cds-mod cds-mod-note`,style:{fontSize:B(.82,2.2,1.6)},children:e.notes}):null]})]}),(0,X.jsx)(`span`,{className:`cds-line-r`,children:n(D(e.price_cents,e.quantity),E)})]},t))}):(0,X.jsxs)(`div`,{className:`cds-center cds-nolines`,style:{fontSize:B(1.1,3.2,2.2)},children:[A.reduce((e,t)=>e+t.quantity,0),` item`,A.reduce((e,t)=>e+t.quantity,0)===1?``:`s`]})]}),(0,X.jsxs)(`footer`,{className:`cds-foot`,children:[t.show_subtotal&&(0,X.jsxs)(`div`,{className:`cds-sub`,style:{fontSize:B(.75,1.9,1.3)},children:[(0,X.jsx)(`span`,{children:`Subtotal`}),(0,X.jsx)(`span`,{children:n(e.subtotal_cents,E)})]}),t.show_discount&&e.discount_cents>0&&(0,X.jsxs)(`div`,{className:`cds-sub cds-disc`,style:{fontSize:B(.75,1.9,1.3)},children:[(0,X.jsx)(`span`,{children:`Discount`}),(0,X.jsxs)(`span`,{children:[`−`,n(e.discount_cents,E)]})]}),((C=e.service_charge_cents)==null?0:C)>0&&(0,X.jsxs)(`div`,{className:`cds-sub`,style:{fontSize:B(.75,1.9,1.3)},children:[(0,X.jsx)(`span`,{children:e.service_charge_label||`Service charge`}),(0,X.jsx)(`span`,{children:n(e.service_charge_cents,E)})]}),((w=e.tax_cents)==null?0:w)>0&&(0,X.jsxs)(`div`,{className:`cds-sub`,style:{fontSize:B(.75,1.9,1.3)},children:[(0,X.jsx)(`span`,{children:e.tax_label||`Tax`}),(0,X.jsx)(`span`,{children:n(e.tax_cents,E)})]}),(0,X.jsxs)(`div`,{className:`cds-total${s===`live`?``:` cds-total-unsure`}`,children:[(0,X.jsxs)(`span`,{className:`cds-total-lbl`,style:{fontSize:B(.95,2.6,1.8)},children:[`Total`,(0,X.jsx)(`span`,{className:`cds-count`,children:(()=>{let e=A.reduce((e,t)=>e+t.quantity,0);return`${e} item${e===1?``:`s`}`})()})]}),(0,X.jsx)(`span`,{className:`cds-total-val`,style:{fontSize:B(2.2,8,5.6)},children:n(e.total_cents,E)},e.total_cents)]}),((T=e.stamps_required)==null?0:T)>0&&e.stamps!=null&&(0,X.jsxs)(`div`,{className:`cds-stamps`,style:{fontSize:B(.7,1.8,1.2)},children:[(0,X.jsx)(`span`,{className:`cds-stamp-dots`,"aria-hidden":!0,children:Array.from({length:Math.min(12,e.stamps_required)},(t,n)=>{var r;return(0,X.jsx)(`span`,{className:n<((r=e.stamps)==null?0:r)?`cds-dot cds-dot-on`:`cds-dot`},n)})}),(0,X.jsx)(`span`,{children:((re=e.stamps)==null?0:re)>=e.stamps_required?`A free one is ready for you`:`${e.stamps} of ${e.stamps_required} stamps`})]}),e.points!=null&&(0,X.jsx)(`div`,{className:`cds-stamps`,style:{fontSize:B(.7,1.8,1.2)},children:(0,X.jsx)(`span`,{children:a(e.points,e.points_used)})}),ie(s)&&(0,X.jsx)(`div`,{className:`cds-link-note`,style:{fontSize:B(.6,1.5,1.05)},children:ie(s)})]})]})]})}var Dt=`
/* ---- the 10 Sep 2026 additions -------------------------------------------
   Everything here is sized off --cds-u like the rest of the page, so it works
   on a propped-up phone and on a 40-inch TV without a second stylesheet. */
.cds-mark { display: block; margin: 0 auto calc(var(--cds-u) * 1); opacity: 0.9; }

/* LIFE (1.5.2). The screen answers what the cashier does - a line slides in
   as it is rung up, the count pops, the total pulses - and on the idle screen
   the mark breathes, so a screen that is up all day never looks frozen. All
   of it is off under reduced motion. */
@keyframes cdsIn { from { opacity: 0; transform: translateY(calc(var(--cds-u) * 1.6)); } to { opacity: 1; transform: none; } }
@keyframes cdsPop { 0% { transform: scale(.7); } 60% { transform: scale(1.18); } 100% { transform: scale(1); } }
@keyframes cdsPulse { 0% { transform: scale(1); } 35% { transform: scale(1.06); } 100% { transform: scale(1); } }
@keyframes cdsBreathe { 0%, 100% { transform: scale(1); opacity: .9; } 50% { transform: scale(1.045); opacity: 1; } }
@keyframes cdsRing { 0% { box-shadow: 0 0 0 0 rgba(255,92,0,.45); } 100% { box-shadow: 0 0 0 calc(var(--cds-u) * 3) rgba(255,92,0,0); } }
@keyframes cdsDraw { to { stroke-dashoffset: 0; } }
@keyframes cdsTickIn { 0% { transform: scale(.4); opacity: 0; } 70% { transform: scale(1.08); opacity: 1; } 100% { transform: scale(1); } }
.cds-line { animation: cdsIn .38s cubic-bezier(.2,.8,.2,1) both; }
.cds-qty {
  /* A CIRCLE, ALWAYS (17 Oct 2026). It was a pill sized by its text, so "2x"
     drew an oval; the owner spotted it. Fixed width and height, the number
     alone, and two digits step the type down instead of stretching it. */
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.85em; height: 1.85em; border-radius: 50%; padding: 0;
  font-size: 0.82em; line-height: 1; align-self: flex-start;
  background: var(--cds-glow); font-weight: 800;
  animation: cdsPop .35s cubic-bezier(.2,.9,.3,1.3);
}
.cds-qty-2 { font-size: 0.7em; width: 2.15em; height: 2.15em; }
.cds-total-val { color: var(--cds-flame); display: inline-block; transform-origin: right center; animation: cdsPulse .4s ease-out; }
.cds-state { animation: cdsIn .4s ease-out both; }
.cds-center > .cds-mark { animation: cdsBreathe 4.8s ease-in-out infinite; }
.cds-welcome, .cds-promo, .cds-thanks, .cds-ready, .cds-qr-lead, .cds-qr-amt { animation: cdsIn .5s cubic-bezier(.2,.8,.2,1) both; }
.cds-promo { animation-delay: .12s; }
.cds-ready { animation-delay: .22s; }
.cds-qr-ring { display: inline-block; border-radius: 16px; animation: cdsRing 1.8s ease-out infinite; }
.cds-tickwrap { position: relative; display: block; flex: none; }
.cds-tick { position: relative; display: block; width: 100%; height: 100%; animation: cdsTickIn .45s cubic-bezier(.2,.9,.3,1.3) both; }
@keyframes cdsRipple { 0% { transform: scale(.9); opacity: .55; } 100% { transform: scale(2.1); opacity: 0; } }
@keyframes cdsSpark { 0% { transform: rotate(var(--a)) translateY(0) scale(1); opacity: 0; } 15% { opacity: 1; } 100% { transform: rotate(var(--a)) translateY(-130%) scale(.4); opacity: 0; } }
.cds-ripple { position: absolute; top: 0; right: 0; bottom: 0; left: 0; inset: 0; border-radius: 999px; border: 3px solid var(--cds-good); opacity: 0; animation: cdsRipple .9s .3s ease-out both; }
.cds-spark {
  position: absolute; left: 50%; top: 50%; width: 9%; height: 9%; margin: -4.5% 0 0 -4.5%; border-radius: 999px;
  background: var(--cds-spark); opacity: 0; animation: cdsSpark .75s .32s cubic-bezier(.2,.8,.3,1) both;
}
.cds-receipt { animation: cdsIn .5s .28s cubic-bezier(.2,.8,.2,1) both; }
.cds-paid .cds-thanks { animation-delay: .18s; }
.cds-paid .cds-ready { animation-delay: .4s; }
.cds-paid .cds-csat, .cds-paid .cds-hint { animation: cdsIn .5s .5s cubic-bezier(.2,.8,.2,1) both; }
.cds-tick circle { fill: var(--cds-good); }
.cds-tick path { fill: none; stroke: var(--cds-bg); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round;
  stroke-dasharray: 60; stroke-dashoffset: 60; animation: cdsDraw .5s .2s ease-out forwards; }
@media (prefers-reduced-motion: reduce) {
  .cds-line, .cds-qty, .cds-total-val, .cds-state, .cds-center > .cds-mark, .cds-welcome, .cds-promo, .cds-thanks,
  .cds-ready, .cds-qr-lead, .cds-qr-amt, .cds-qr-ring, .cds-tick, .cds-receipt, .cds-paid .cds-csat, .cds-paid .cds-hint { animation: none !important; }
  .cds-ripple, .cds-spark { display: none; }
  .cds-tick path { animation: none; stroke-dashoffset: 0; }
}
.cds-stamps {
  display: flex; align-items: center; justify-content: center;
  gap: calc(var(--cds-u) * 1.4); color: var(--cds-ink-2);
  margin-top: calc(var(--cds-u) * 1.4);
}
.cds-stamp-dots { display: inline-flex; gap: calc(var(--cds-u) * 0.7); }
.cds-dot {
  width: calc(var(--cds-u) * 1.2); height: calc(var(--cds-u) * 1.2);
  min-width: 6px; min-height: 6px;
  border-radius: 999px; border: 1px solid var(--cds-line); background: transparent;
}
.cds-dot-on { background: var(--cds-accent); border-color: var(--cds-accent); }
.cds-ready { color: var(--cds-ink-2); }
.cds-ready b { color: var(--cds-ink); }
.cds-csat { display: flex; flex-direction: column; align-items: center; gap: calc(var(--cds-u) * 1.2); }
.cds-csat-q { color: var(--cds-ink-3); text-transform: uppercase; letter-spacing: 0.2em; }
.cds-csat-row { display: flex; gap: calc(var(--cds-u) * 1.6); }
.cds-csat-btn {
  font: inherit; line-height: 1; cursor: pointer; color: var(--cds-ink-2);
  background: var(--cds-panel); border: 1px solid var(--cds-line);
  border-radius: 999px;
  /* A finger, on a screen somebody is reaching across a counter to touch. */
  min-width: 3rem; min-height: 3rem;
  padding: calc(var(--cds-u) * 1.2) calc(var(--cds-u) * 1.6);
}
.cds-csat-btn:active { background: var(--cds-glow); color: var(--cds-ink); }
.cds-csat-thanks { color: var(--cds-good); }
/* The review QR (1.5.0): white quiet zone so any phone camera reads it on
   a dark screen; sized to the screen, never bigger than a card. */
.cds-review { display: flex; flex-direction: column; align-items: center; gap: 0.6em; }
/* The review QR sits on the payment QR's own white paper (.cds-qr): one
   white in the sheet, and sized off the box like everything else. */
.cds-review-qr { width: calc(var(--cds-u) * 34); max-width: 260px; }
.cds-join { position: absolute; right: calc(var(--cds-u) * 3); bottom: calc(var(--cds-u) * 3); display: flex; flex-direction: column; align-items: center; gap: calc(var(--cds-u) * 1.2); text-align: center; }
.cds-join-qr { width: calc(var(--cds-u) * 18); max-width: 170px; padding: calc(var(--cds-u) * 1.2); }
.cds-join-qr svg { display: block; width: 100%; height: auto; }
.cds-join-text { color: var(--cds-ink-2); line-height: 1.2; max-width: min(calc(var(--cds-u) * 18), 170px); }
.cds-join-text b { color: var(--cds-ink); }
.cds-review-qr svg { display: block; width: 100%; height: auto; }
.cds-review-how { font-size: 0.7em; opacity: 0.8; }

.cds-root {
  /* Fills whatever it is put in. The full-screen page gives it the window (see
     .cds-page below); the Settings preview gives it a card. */
  height: 100%; width: 100%;
  display: flex; flex-direction: column; overflow: hidden;
  font-feature-settings: 'tnum' 1;
}
/* The standalone customer-screen page, where the box IS the window. dvh, not
   vh: on a phone browser vh includes the address bar that is not there. */
.cds-page { position: fixed; top: 0; right: 0; bottom: 0; left: 0; inset: 0; height: 100vh; height: 100dvh; -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
.cds-page img { -webkit-user-drag: none; }
/* Under the app's text-size zoom, 100vh is the zoomed height: the screen ended a band short (1 Nov 2026). */
@supports (zoom: 1) { html.zoomed .cds-page { height: calc(100vh / var(--ui-zoom, 1)); height: calc(100dvh / var(--ui-zoom, 1)); width: calc(100vw / var(--ui-zoom, 1)); } }
.cds-head {
  flex: none; display: flex; align-items: baseline; justify-content: space-between;
  gap: 1rem; padding: calc(var(--cds-u) * 2.2) calc(var(--cds-u) * 3.5); border-bottom: 1px solid var(--cds-line);
}
/* THE BRAND LOCKUP. align-items:center measures the name + powered-by pair
   ONLY, so the mark sits level with the pair rather than riding high against a
   single line - the same fix the sidebar needed. */
.cds-brand { display: flex; align-items: center; gap: calc(var(--cds-u) * 1.4); min-width: 0; }
.cds-brand-txt { min-width: 0; }
.cds-name {
  /* The DISPLAY face, the same as the sidebar and the sign-in screen - this is
     the lockup the owner pointed at, and a customer screen showing the shop's name
     in a different typeface from the POS reads as a different product. Bebas
     carries no bold, so weight stays normal and the tracking does the work. */
  font-family: "Bebas Neue", system-ui, sans-serif;
  font-weight: 400; letter-spacing: 0.05em; text-transform: uppercase;
  line-height: 1; color: var(--cds-brand);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0;
}
.cds-powered {
  text-transform: uppercase; letter-spacing: 0.26em; color: var(--cds-ink-3);
  margin-top: calc(var(--cds-u) * 0.35); white-space: nowrap;
}
.cds-state {
  flex: none; text-transform: uppercase; letter-spacing: 0.3em; color: var(--cds-ink-3);
}
.cds-order-title { margin-bottom: calc(var(--cds-u) * 1.2); }
.cds-main { flex: 1 1 auto; min-height: 0; padding: calc(var(--cds-u) * 3) calc(var(--cds-u) * 3.5); }
.cds-center {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center; gap: calc(var(--cds-u) * 2.5);
}
.cds-list { overflow: hidden; }

.cds-welcome { color: var(--cds-ink-2); font-weight: 600; line-height: 1.15; }
.cds-promo {
  color: var(--cds-ink-3); max-width: 22ch; line-height: 1.5;
  border-top: 1px solid var(--cds-line); padding-top: calc(var(--cds-u) * 2.5);
}

.cds-lines { display: flex; flex-direction: column; }
.cds-line {
  display: flex; align-items: baseline; justify-content: space-between; gap: calc(var(--cds-u) * 2);
  padding: calc(var(--cds-u) * 1.4) 0; border-bottom: 1px solid var(--cds-line);
}
.cds-line:last-child { border-bottom: 0; }
.cds-line-l { display: flex; align-items: flex-start; gap: calc(var(--cds-u) * 1.4); min-width: 0; }
.cds-line-l .cds-item { padding-top: 0.12em; }
.cds-qty { color: var(--cds-flame); flex: none; font-variant-numeric: tabular-nums; }
.cds-item { min-width: 0; overflow-wrap: anywhere; }
.cds-variant { color: var(--cds-accent); }
/* THE LINE'S SMALL PRINT - add-ons, and the cashier's note, under the item.
   Quieter and smaller than the item name so a five-line order still scans as
   five items, but never so faint that somebody checking their order has to
   lean in: catching a wrong add-on before paying is the whole job. */
/* NOT .cds-sub - that name is the FOOT's subtotal row, defined further down
   this same stylesheet, and it quietly won on source order: the add-on line
   came out with the footer's flex layout and the footer's grey. Caught by
   reading the computed colour in a browser, which is the only place a clash
   like that shows up. */
.cds-mod { display: block; margin-top: calc(var(--cds-u) * 0.45); line-height: 1.3; overflow-wrap: anywhere; }
.cds-mod-add { color: var(--cds-accent); }
.cds-mod-note { color: var(--cds-ink-2); }
.cds-line-r { flex: none; font-variant-numeric: tabular-nums; }
.cds-nolines { height: 100%; color: var(--cds-ink-2); font-weight: 600; }

.cds-foot {
  flex: none; padding: calc(var(--cds-u) * 2.4) calc(var(--cds-u) * 3.5) calc(var(--cds-u) * 3); border-top: 1px solid var(--cds-line);
  background: var(--cds-panel);
}
.cds-sub {
  display: flex; justify-content: space-between; color: var(--cds-ink-2);
  font-variant-numeric: tabular-nums; padding-bottom: calc(var(--cds-u) * 0.8);
}
.cds-disc { color: var(--cds-good); }
.cds-total {
  display: flex; align-items: baseline; justify-content: space-between; gap: calc(var(--cds-u) * 2);
  padding-top: calc(var(--cds-u) * 1.2);
}
.cds-total-lbl { text-transform: uppercase; letter-spacing: 0.18em; color: var(--cds-ink-2); display: flex; flex-direction: column; gap: 0.3em; }
.cds-count { font-size: 0.55em; letter-spacing: 0.12em; color: var(--cds-ink-3); font-weight: 600; }

/* ------------------------------------------------------- THE PREMIUM BASE
   (17 Oct 2026, "make the customer screen better and premium"). What the
   best customer screens share: the order and the money each sit in their own
   calm panel, lifted off the ground, with room around them; nothing floods
   the glass with colour; and the line just rung up is lit for a moment so the
   customer's eye goes to it. Every look below builds on this. */
.cds-list {
  margin: calc(var(--cds-u) * 2.2) calc(var(--cds-u) * 3) 0;
  padding: calc(var(--cds-u) * 2.2) calc(var(--cds-u) * 2.8) calc(var(--cds-u) * 1);
  background: var(--cds-panel); border: 1px solid var(--cds-line);
  border-radius: calc(var(--cds-u) * 2.4); box-shadow: var(--cds-lift);
}
.cds-foot {
  margin: calc(var(--cds-u) * 1.6) calc(var(--cds-u) * 3) calc(var(--cds-u) * 3);
  padding: calc(var(--cds-u) * 2.2) calc(var(--cds-u) * 2.8);
  border: 1px solid var(--cds-line); border-top: 1px solid var(--cds-line);
  border-radius: calc(var(--cds-u) * 2.4); box-shadow: var(--cds-lift);
}
.cds-total { align-items: center; }
/* NO EMPTY PANEL. The list is as tall as its items (and scrolls past the
   screen's height); the summary keeps to the bottom. A three-item order used
   to draw a panel the height of the screen with nothing in most of it. */
.cds-main.cds-list { flex: 0 1 auto; }
.cds-foot { margin-top: auto; }
.cds-head { border-bottom: 0; padding-bottom: calc(var(--cds-u) * 0.6); }
@keyframes cdsNew { 0%, 40% { background: var(--cds-new); } 100% { background: transparent; } }
.cds-line { border-radius: calc(var(--cds-u) * 1.2); margin: 0 calc(var(--cds-u) * -1.2); padding-left: calc(var(--cds-u) * 1.2); padding-right: calc(var(--cds-u) * 1.2); }
.cds-line:last-child { animation: cdsIn .38s cubic-bezier(.2,.8,.2,1) both, cdsNew 2.4s ease-out both; }
@media (prefers-reduced-motion: reduce) { .cds-line:last-child { animation: none !important; } }

/* ------------------------------------------------------------ THE LOOKS
   Classic is everything above. Each look below only restyles; the layout,
   the sizes off --cds-u and every rule about what shows stay the same. */

/* BOLD: heavy type, solid number circles, and the summary ringed in the
   shop's colour. NOT a flood of colour across the bottom: the owner, 17 Oct
   2026, "the bottom of the screen which has a solid color looks very off". */
.cds-style-bold .cds-line { font-weight: 700; }
.cds-style-bold .cds-qty { background: var(--cds-flame); color: var(--cds-on-flame); }
.cds-style-bold .cds-foot { box-shadow: inset 0 0 0 2px var(--cds-flame), var(--cds-lift); }
.cds-style-bold .cds-total-lbl { color: var(--cds-ink); font-weight: 800; }
.cds-style-bold .cds-total-val { font-weight: 900; }

/* CLEAN: each line its own card, no rules between, the total in plain ink. */
.cds-style-clean .cds-head { border-bottom: 0; }
.cds-style-clean .cds-lines { gap: calc(var(--cds-u) * 1.2); }
.cds-style-clean .cds-list { background: transparent; border: 0; box-shadow: none; padding-left: 0; padding-right: 0; }
.cds-style-clean .cds-line { margin: 0; box-shadow: var(--cds-lift); }
.cds-style-clean .cds-line, .cds-style-clean .cds-line:last-child {
  border: 1px solid var(--cds-line); border-radius: 14px; background: var(--cds-panel);
  padding: calc(var(--cds-u) * 1.6) calc(var(--cds-u) * 2);
}
.cds-style-clean .cds-qty { background: transparent; box-shadow: inset 0 0 0 2px var(--cds-flame); }
.cds-style-clean .cds-foot { background: var(--cds-panel); }
.cds-style-clean .cds-total { border-top: 1px solid var(--cds-line); padding-top: calc(var(--cds-u) * 1.6); margin-top: calc(var(--cds-u) * 0.6); }
.cds-style-clean .cds-total-val { color: var(--cds-ink); }

/* RECEIPT: the order is a paper slip, whatever the palette around it. */
.cds-style-receipt .cds-list, .cds-style-receipt .cds-foot {
  --cds-ink: #1d1a16; --cds-ink-2: rgba(29,26,22,0.72); --cds-ink-3: rgba(29,26,22,0.58);
  --cds-line: rgba(29,26,22,0.28); --cds-flame: var(--cds-paper-flame); --cds-accent: var(--cds-paper-accent);
  --cds-glow: transparent; --cds-good: #0b6538;
  background: var(--cds-paper); color: var(--cds-paper-ink);
  width: calc(100% - var(--cds-u) * 7); max-width: 720px; margin-left: auto; margin-right: auto;
}
.cds-style-receipt .cds-list { flex: 0 1 auto; margin-top: calc(var(--cds-u) * 2.2); margin-bottom: 0; border: 0; border-radius: 6px 6px 0 0; box-shadow: 0 12px 32px rgba(0,0,0,0.30); }
.cds-style-receipt .cds-foot { border: 0; border-top: 2px dashed var(--cds-line); border-radius: 0 0 6px 6px; margin-top: 0; margin-bottom: calc(var(--cds-u) * 2.5); box-shadow: 0 12px 32px rgba(0,0,0,0.30); }
.cds-style-receipt .cds-list { margin-top: auto; }
.cds-style-receipt .cds-foot { margin-bottom: auto; }
.cds-style-receipt .cds-line { margin: 0; padding-left: 0; padding-right: 0; border-radius: 0; }
.cds-style-receipt .cds-line { border-bottom: 1px dashed var(--cds-line); }
.cds-style-receipt .cds-qty { box-shadow: inset 0 0 0 1.5px var(--cds-ink); color: var(--cds-ink); }
.cds-style-receipt .cds-total-val { color: var(--cds-ink); }
.cds-style-receipt .cds-head { border-bottom: 0; }
.cds-total-val {
  font-weight: 800; line-height: 1; letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums; text-align: right; min-width: 0;
}

/* A TOTAL THIS SCREEN CAN NO LONGER VOUCH FOR.
   Dimming, not hiding: the number is probably still right, and a customer
   staring at a blank where the total was is worse than one reading a figure
   that visibly stops insisting on itself. The transition is slow on purpose -
   a snap to grey looks like a fault, a fade looks like the screen thinking. */
.cds-total-unsure { opacity: 0.45; transition: opacity 600ms ease-out; }
.cds-link-note {
  margin-top: calc(var(--cds-u) * 0.8);
  text-align: right; color: var(--cds-ink-3); font-style: italic;
}
@media (prefers-reduced-motion: reduce) { .cds-total-unsure { transition: none; } }

.cds-qr-lead { color: var(--cds-ink-2); }
.cds-qr-lead b { color: var(--cds-ink); }
.cds-qr {
  max-height: calc(var(--cds-u) * 52); max-width: calc(var(--cds-u) * 80); object-fit: contain;
  background: #ffffff; border-radius: calc(var(--cds-u) * 2); padding: calc(var(--cds-u) * 2);
}
/* THE PAYMENT QR IS ALWAYS A SCANNABLE SIZE (17 Oct 2026): it drew at the
   picture's own size, so a small upload showed as a dot. Now it fills a set
   share of the screen and stays sharp when it is blown up. */
img.cds-qr { width: calc(var(--cds-u) * 46); min-width: 140px; height: auto; image-rendering: pixelated; }
/* On a narrow screen the head stacks, and a small chip under the logo read as
   part of it (the owner: "more close to the logo"). The page says the same
   thing in large type, so the chip goes. */
.cds-portrait .cds-head .cds-state { display: none; }
.cds-qr-amt { font-weight: 800; color: var(--cds-accent); font-variant-numeric: tabular-nums; line-height: 1; }
.cds-hint { color: var(--cds-ink-3); }

.cds-thanks { font-weight: 800; color: var(--cds-ink); line-height: 1.05; letter-spacing: -0.01em; }
/* The receipt card the amounts sit on. */
.cds-receipt {
  width: 100%; max-width: calc(var(--cds-u) * 62); display: flex; flex-direction: column; gap: calc(var(--cds-u) * 1.4);
  padding: calc(var(--cds-u) * 2.2) calc(var(--cds-u) * 3); border-radius: calc(var(--cds-u) * 2.2);
  background: var(--cds-panel); border: 1px solid var(--cds-line);
}
.cds-receipt .cds-paid-row { max-width: none; grid-template-columns: auto 1fr; }
.cds-receipt .cds-paid-row .cds-paid-lbl { text-align: left; }
.cds-receipt .cds-paid-row .cds-paid-val { text-align: right; }
.cds-receipt .cds-change { border-top: 1px dashed var(--cds-line); padding-top: calc(var(--cds-u) * 1.4); }
.cds-change-pill { display: inline-block; padding: .08em .45em; border-radius: 999px; background: var(--cds-good-bg); }
/* A GRID, not a flex row: "Paid" and "Change" are different lengths, so on a
   flex row the two amounts started at different x and the eye had to hunt for
   the second one. Shared columns put the figures under each other. */
.cds-paid-row {
  display: grid; grid-template-columns: 1fr 1fr; align-items: baseline;
  gap: calc(var(--cds-u) * 3); width: 100%; max-width: calc(var(--cds-u) * 78);
}
.cds-paid-row .cds-paid-lbl { text-align: right; }
.cds-paid-row .cds-paid-val { text-align: left; }
.cds-paid-lbl { color: var(--cds-ink-2); }
.cds-paid-val { font-weight: 800; font-variant-numeric: tabular-nums; line-height: 1; }
.cds-change .cds-paid-val { color: var(--cds-good); }

/* A propped-up phone is TALL and NARROW: the header's name and state chip stop
   fitting on one line long before the ticket does. Stack them instead of
   ellipsing the shop's name down to nothing. */
.cds-portrait .cds-head { flex-direction: column; align-items: flex-start; gap: calc(var(--cds-u) * 0.6); }
.cds-portrait .cds-promo { max-width: 90%; }
`;function Ot({config:e,moment:t=`cart`}){let n=t===`idle`?{items:[],subtotal_cents:0,discount_cents:0,total_cents:0,currency:`₱`,restaurant:``}:t===`paid`?{mode:`paid`,items:[],subtotal_cents:0,discount_cents:0,total_cents:0,currency:`₱`,restaurant:``,paid_total_cents:3e4,change_cents:5e3}:{items:r()===`pharmacy`?[{name:`Biogesic 500 mg Tablet`,quantity:2,price_cents:9e3,variant_label:`Banig of 10`},{name:`Vitamin C 500 mg`,quantity:1,price_cents:7e3,variant_label:null}]:r()===`retail`?[{name:`Notebook, 80 leaves`,quantity:2,price_cents:9e3,variant_label:`Pack of 3`},{name:`Ballpen, black`,quantity:1,price_cents:7e3,variant_label:null}]:[{name:`Cafe Latte`,quantity:2,price_cents:9e3,variant_label:`Large`},{name:`Banana Bread`,quantity:1,price_cents:7e3,variant_label:null}],subtotal_cents:25e3,discount_cents:2500,total_cents:22500,currency:`₱`,restaurant:``};return(0,X.jsx)(Et,{d:n,cfg:e,fallbackName:`Your Shop`})}export{Ot as n,mt as t};