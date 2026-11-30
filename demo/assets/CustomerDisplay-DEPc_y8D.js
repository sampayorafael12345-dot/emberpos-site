const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/supabase-BY9JKqaD.js","assets/device-tier-BDOknOWh.js","assets/rolldown-runtime-CNOWq4Kh.js","assets/index.demo-Brz0bnQy.js","assets/react-CdlCbvX4.js","assets/client-DvhlqqE1.js","assets/server-clock-B4Ign8CE.js","assets/main-CGbNvQfj.js","assets/plugin-error-NzgeyXe3.js","assets/Select-D96n0-un.js","assets/csv-import-CF7Qh9NA.js","assets/Icons-BvQk5Tal.js","assets/till-lines-BAapEKva.js","assets/defineProperty-C7HpZz5N.js","assets/exact-cents-BIGRc1hd.js","assets/region-DD6VEj2Y.js","assets/delivery-platforms-D9ZjwEYx.js","assets/Modal-DVXboJXd.js","assets/dist-CECcVWAx.js","assets/Modal-C7vndBtW.css","assets/cds-home-D1XgDwm7.js","assets/country-switch-BiW-S9mI.js","assets/cds-lan-DacUph5l.js","assets/cds-bluetooth-Bl8pBuTg.js","assets/main-lg80MlBL.css","assets/cds-boot-BWLtyoe9.js"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-CNOWq4Kh.js";import{at as t,j as n}from"./csv-import-CF7Qh9NA.js";import{t as r}from"./react-CdlCbvX4.js";import{n as i}from"./qr-DrJOVbCR.js";import{a,c as o}from"./cds-config-DI6t-oFc.js";import{Pt as s,Qn as c,i as l,r as u}from"./main-CGbNvQfj.js";import{a as d,d as f,f as p,h as m,i as ee,n as h,o as g,r as _,s as v,t as y,u as b}from"./cds-home-D1XgDwm7.js";import{n as x}from"./client-DvhlqqE1.js";import{t as S,w as C}from"./Select-D96n0-un.js";import{r as w}from"./plugin-error-NzgeyXe3.js";import{t as T}from"./exact-cents-BIGRc1hd.js";import{t as te}from"./index.demo-Brz0bnQy.js";var E=e(r(),1);function D(e){return e===`down`?`Reconnecting, please check the total with the cashier`:null}function ne(e){return!e.hasMedia||e.moment!==`cart`||e.itemCount>0?!1:e.now-re(e)>=e.delayMs}function re(e){return Math.max(Math.min(e.quietSince,e.now),e.paidHoldUntil)}function O(){try{if(typeof performance<`u`&&typeof performance.now==`function`)return performance.now()}catch(e){}return Date.now()}function k(e){return Math.min(3e5,15e3*2**Math.max(0,Math.min(10,e)))}var A=`ember.cds.idle.onglass`,j=`ember.cds.idle.poison`,M=864e5;function N(e,t,n){let r={};for(let[t,i]of Object.entries(e||{}))i&&typeof i.strikes==`number`&&(i.until&&i.until<=n||(r[t]=i));if(t){var i,a;let e=((i=(a=r[t])==null?void 0:a.strikes)==null?0:i)+1;r[t]={strikes:e,until:e>=2?n+M:0}}return r}function ie(e,t){let n={};for(let[r,i]of Object.entries(e||{}))i&&i.until>t&&(n[r]=i.until);return n}function P(){try{let e=JSON.parse(localStorage.getItem(`ember.cds.idle.poison`)||`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch(e){return{}}}function F(e){try{localStorage.setItem(j,JSON.stringify(e))}catch(e){}}function I(e){try{e?localStorage.setItem(A,e):localStorage.removeItem(A)}catch(e){}}function L(e){let t=P();t[e]&&!t[e].until&&(delete t[e],F(t))}var R=!1;function ae(e=Date.now()){if(!R){R=!0;let t=null;try{t=localStorage.getItem(A)}catch(e){}I(null),F(N(P(),t,e))}return ie(P(),e)}function z(e){let t=P(),n=new Set(e),r=!1;for(let e of Object.keys(t))n.has(e)||(delete t[e],r=!0);r&&F(t)}function oe(e,t,n){return e!==`left`&&e!==`right`||!(t>0)||!(n>0)?null:{dir:t>=n?`row`:`column`,adsFirst:e===`left`}}var B={delay_s:20,image_s:8,fit:`cover`,split:`off`},V=(e,t,n)=>Math.min(n,Math.max(t,e)),se=`ember.cds.idle.delay`,ce=`ember.cds.idle.image`,H=`ember.cds.idle.fit`,le=`ember.cds.split`;function ue(){let e=(e,t,n,r)=>{try{let i=localStorage.getItem(e);if(i==null||i===``)return t;let a=Number(i);return Number.isFinite(a)?V(Math.round(a),n,r):t}catch(e){return t}},t=B.fit;try{localStorage.getItem(H)===`contain`&&(t=`contain`)}catch(e){}let n=B.split;try{let e=localStorage.getItem(le);(e===`left`||e===`right`)&&(n=e)}catch(e){}return{delay_s:e(se,B.delay_s,5,120),image_s:e(ce,B.image_s,2,60),fit:t,split:n}}function de(e){try{e.delay_s!=null&&localStorage.setItem(se,String(V(Math.round(e.delay_s),5,120))),e.image_s!=null&&localStorage.setItem(ce,String(V(Math.round(e.image_s),2,60))),e.fit!=null&&localStorage.setItem(H,e.fit),e.split!=null&&localStorage.setItem(le,e.split===`left`||e.split===`right`?e.split:`off`)}catch(e){}}function fe(e){return e.slice().sort((e,t)=>{var n,r;return((n=e.pos)==null?e.addedAt:n)-((r=t.pos)==null?t.addedAt:r)||e.addedAt-t.addedAt||e.id.localeCompare(t.id)})}function pe(e,t,n){let r=e.indexOf(t),i=r+n;if(r<0||i<0||i>=e.length)return e.slice();let a=e.slice();return[a[r],a[i]]=[a[i],a[r]],a}function me(e,t){let n=Number(e==null?void 0:e.seconds);return Math.min(60,Math.max(2,Math.round(Number.isFinite(n)&&n>0?n:t)))*1e3}function U(e,t=``){let n=(e||``).toLowerCase();if(n.startsWith(`image/`))return`image`;if(n.startsWith(`video/`))return`video`;let r=(t.toLowerCase().match(/\.([a-z0-9]+)$/)||[,``])[1];return/^(jpe?g|png|gif|webp|avif|bmp|heic|heif)$/.test(r)?`image`:/^(mp4|m4v|webm|mov|mkv|ogv|3gp)$/.test(r)?`video`:`unplayable`}var he=12e4;function ge(e,t,n){return e.filter(e=>{var r;return U(e.type,e.name)!==`unplayable`&&!(((r=t[e.id])==null?0:r)>n)})}function W(e,t,n,r){let i=e.length,a=r==null?-1:e.findIndex(e=>e.id===r);for(let r=1;r<=i;r++){var o;let s=e[(a+r+i)%i];if(U(s.type,s.name)!==`unplayable`&&!(((o=t[s.id])==null?0:o)>n))return s}return null}function _e(e,t){let n=null;for(let r of Object.values(e))r>t&&(n==null||r<n)&&(n=r);return n}var ve=104857600,ye=`ember-cds-idle`,be=1,G=`meta`,K=`blob`,xe=class extends Error{};function q(){return new Promise((e,t)=>{let n;try{if(typeof indexedDB>`u`||!indexedDB){t(new xe(`this device has no local storage for files`));return}n=indexedDB.open(ye,be)}catch(e){t(new xe((e==null?void 0:e.message)||`local file storage is blocked`));return}n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(G)||e.createObjectStore(G,{keyPath:`id`}),e.objectStoreNames.contains(K)||e.createObjectStore(K)},n.onsuccess=()=>e(n.result),n.onerror=()=>{var e;return t(new xe(((e=n.error)==null?void 0:e.message)||`local file storage would not open`))},n.onblocked=()=>t(new xe(`another window has this screen open`))})}function Se(e,t){return new Promise((n,r)=>{e.oncomplete=()=>n(t()),e.onabort=()=>r(e.error||Error(`the write was rolled back`)),e.onerror=()=>r(e.error||Error(`the write failed`))})}async function J(){let e=await q();try{let t=e.transaction(G,`readonly`),n=t.objectStore(G).getAll();return fe(await Se(t,()=>n.result||[]))}finally{e.close()}}async function Ce(e){let t=await q();try{let n=t.transaction(G,`readwrite`),r=n.objectStore(G),i=r.getAll();i.onsuccess=()=>{var t;let n=i.result||[],a=new Map(((t=e.order)==null?[]:t).map((e,t)=>[e,t]));for(let t of n){let n=!1;if(a.has(t.id)&&(t.pos=a.get(t.id),n=!0),e.seconds&&e.seconds.id===t.id){let r=Number(e.seconds.seconds);t.seconds=Number.isFinite(r)&&r>0?r:null,n=!0}n&&r.put(t)}},await Se(n,()=>null)}finally{t.close()}}async function we(e){let t=await q();try{let n=t.transaction(K,`readonly`),r=n.objectStore(K).get(e);return await Se(n,()=>{var e;return(e=r.result)==null?null:e})}finally{t.close()}}function Te(e,t){let n=0;for(let e of t)n=(n<<5)-n+e.charCodeAt(0)|0;return e.toString(36)+`-`+(n>>>0).toString(36)}var Ee=1920,De=`too large for this tablet, export it at 1080p`;function Oe(e,t,n=Ee){if(!(e>0&&t>0))return null;let r=Math.max(e,t);if(r<=n)return null;let i=n/r;return{w:Math.max(1,Math.round(e*i)),h:Math.max(1,Math.round(t*i))}}function ke(e,t){return e>0&&t>0?Math.max(e,t)>1920||Math.min(e,t)>1080:!1}async function Ae(e){if(/gif$/i.test(e.type)||/\.gif$/i.test(e.name)||typeof createImageBitmap!=`function`||typeof document>`u`)return e;let t=null;try{t=await createImageBitmap(e);let n=Oe(t.width,t.height);if(!n)return e;let r=document.createElement(`canvas`);r.width=n.w,r.height=n.h;let i=r.getContext(`2d`);if(!i)return e;let a=/png$/i.test(e.type);i.drawImage(t,0,0,n.w,n.h);let o=await new Promise(e=>{try{r.toBlob(t=>e(t),a?`image/png`:`image/jpeg`,.85)}catch(t){e(null)}});return r.width=0,r.height=0,o&&o.size>0?o:e}catch(t){return e}finally{try{t==null||t.close()}catch(e){}}}function je(e,t=8e3){var n;return typeof document>`u`||typeof((n=URL)==null?void 0:n.createObjectURL)!=`function`?Promise.resolve(null):new Promise(n=>{let r=``,i=null,a=null,o=e=>{if(a&&clearTimeout(a),a=null,i){i.onloadedmetadata=null,i.onerror=null;try{i.removeAttribute(`src`),i.load()}catch(e){}}if(i=null,r){try{URL.revokeObjectURL(r)}catch(e){}r=``}n(e)};try{r=URL.createObjectURL(e),i=document.createElement(`video`),i.preload=`metadata`,i.muted=!0,i.onloadedmetadata=()=>o(i?{w:i.videoWidth,h:i.videoHeight}:null),i.onerror=()=>o(null),a=setTimeout(()=>o(null),t),i.src=r}catch(e){o(null)}})}async function Me(e){let t=Array.from(e),n=[],r=[],i=[];for(let e of t){let t=U(e.type,e.name);if(t===`unplayable`){r.push({name:e.name,why:`a screen can only show a picture or a video`});continue}let n=t===`image`?await Ae(e):e;if(t===`video`){let t=await je(e);if(t&&ke(t.w,t.h)){r.push({name:e.name,why:De});continue}}if(n.size>104857600){r.push({name:e.name,why:`too big, ${Math.round(e.size/1024/1024)}MB, and the limit is ${ve/1024/1024}MB`});continue}if(e.size===0){r.push({name:e.name,why:`the file is empty`});continue}let a=Date.now(),o={id:Te(a+i.length,e.name+`:`+e.size),name:e.name||`Untitled`,type:n!==e&&n.type||e.type||(t===`video`?`video/mp4`:`image/jpeg`),size:n.size,addedAt:a+i.length};i.push({item:o,blob:n})}if(i.length){let e=await q();try{for(let{item:t,blob:a}of i)try{let r=e.transaction([G,K],`readwrite`);r.objectStore(G).put(t),r.objectStore(K).put(a,t.id),await Se(r,()=>null),n.push(t)}catch(e){let n=/quota/i.test((e==null?void 0:e.name)+(e==null?void 0:e.message))?`this device has run out of room, remove something first`:(e==null?void 0:e.message)||`the device would not keep it`;r.push({name:t.name,why:n})}}finally{e.close()}}return{added:n,refused:r}}async function Ne(e){let t=await q();try{let n=t.transaction([G,K],`readwrite`);n.objectStore(G).delete(e),n.objectStore(K).delete(e),await Se(n,()=>null)}finally{t.close()}}async function Pe(){let e=await q();try{let t=e.transaction([G,K],`readwrite`);t.objectStore(G).clear(),t.objectStore(K).clear(),await Se(t,()=>null)}finally{e.close()}}function Y(e){return e<1048576?Math.max(1,Math.round(e/1024))+`KB`:(e/1024/1024).toFixed(+(e<10485760))+`MB`}function Fe(e,t,n,r){return n>0||!e||typeof t!=`string`||!t||t===e.src?!1:r-e.at>=0&&r-e.at<6e4}function Ie(e,t,n){return typeof e==`string`&&e&&t>0?{src:e,at:n}:null}var X;function Z(){if(X!==void 0)return X;X=null;try{var e;let n=window.Capacitor,r=typeof(n==null?void 0:n.isNativePlatform)==`function`&&n.isNativePlatform(),i=typeof(n==null?void 0:n.isPluginAvailable)!=`function`||n.isPluginAvailable(`CdsMedia`);if(r&&i&&(n==null||(e=n.getPlatform)==null?void 0:e.call(n))===`android`){var t;n.registerPlugin?X=n.registerPlugin(`CdsMedia`):(t=n.Plugins)!=null&&t.CdsMedia&&(X=n.Plugins.CdsMedia)}}catch(e){X=null}return X}function Le(){return!!Z()}var Re=e=>{var t;return{items:((t=e.items)==null?[]:t).map(e=>({...e,size:Number(e.size)||0,addedAt:Number(e.addedAt)||0})),used:Number(e.used)||0,free:Number.isFinite(Number(e.free))?Number(e.free):null}};async function ze(){let e=await J(),t=null;try{var n,r;let e=await((n=navigator.storage)==null||(r=n.estimate)==null?void 0:r.call(n));e&&e.quota!=null&&e.usage!=null&&(t=Math.max(0,e.quota-e.usage))}catch(e){}return{items:e,used:e.reduce((e,t)=>e+t.size,0),free:t}}async function Be(){let e=Z();return e?Re(await e.list()):ze()}async function Ve(e){let t=Z();if(t){var n,r;let e=await t.pick();return{library:Re(e),added:(n=e.added)==null?[]:n,refused:(r=e.refused)==null?[]:r,canceled:!!e.canceled}}if(!e||!e.length)return{library:await ze(),added:[],refused:[],canceled:!0};let i=await Me(e);return{library:await ze(),added:i.added,refused:i.refused}}async function He(e){let t=Z();return t?Re(await t.remove({id:e})):(await Ne(e),ze())}async function Ue(e){let t=Z();return t?Re(await t.order({ids:e})):(await Ce({order:e}),ze())}async function We(e,t){let n=Z();return n?Re(await n.seconds({id:e,seconds:t&&t>0?Math.round(t):0})):(await Ce({seconds:{id:e,seconds:t}}),ze())}async function Ge(e){if(Z()&&e.file)return{url:`${window.location.origin}/_cds_media_/${encodeURIComponent(e.file)}`,release:()=>{}};let t=await we(e.id);if(!t)return null;let n=URL.createObjectURL(t);return{url:n,release:()=>URL.revokeObjectURL(n)}}async function Ke(){let e=Z();if(!e)return 0;let t=[];try{t=fe(await J())}catch(e){return 0}if(!t.length)return 0;let n=0,r=!0;for(let[i,a]of t.entries())try{let t=await we(a.id);if(!t||U(a.type,a.name)===`unplayable`){await Ne(a.id);continue}let{id:r,file:o}=await e.importStart({name:a.name,type:a.type}),s=524288;for(let n=0;n<t.size;n+=s){let r=new Uint8Array(await t.slice(n,n+s).arrayBuffer()),i=``;for(let e=0;e<r.length;e+=32768)i+=String.fromCharCode(...r.subarray(e,e+32768));await e.importChunk({file:o,data:btoa(i)})}await e.importEnd({id:r,file:o,name:a.name,type:a.type,addedAt:a.addedAt||Date.now()+i}),await Ne(a.id),n++}catch(e){r=!1}if(r)try{await Pe()}catch(e){}return n}var Q=x(),qe=null,Je={},Ye=new Set;function Xe(e,t,n=``){var r;let i=`${e}:${(r=t==null?void 0:t.id)==null?``:r}`;if(!Ye.has(i)){Ye.add(i);try{var a,o,s,c;(a=(o=window).__emberReport)==null||a.call(o,`[cds] ad failed stage=${e} type=${(s=t==null?void 0:t.type)==null?``:s} size=${(c=t==null?void 0:t.size)==null?``:c}${n?` `+n:``}`)}catch(e){}}}var Ze=12e4;function Qe(){let e=Date.now(),t=O(),n={};for(let[r,i]of Object.entries(ae(e)))n[r]=t+(i-e);return n}async function $e(e){try{let t=new Image;t.src=e,await Promise.race([t.decode(),new Promise(e=>setTimeout(e,3e3))])}catch(e){}}function et({fit:e,imageMs:t,onEmpty:n,generation:r}){var i,a,o;let[s,c]=(0,E.useState)(null),[l,u]=(0,E.useState)(null),d=(0,E.useRef)(qe).current,[f,p]=(0,E.useState)(()=>{let e=O(),t={};for(let[n,r]of Object.entries({...Je,...Qe()}))r>e&&(t[n]=r);return Je=t,t}),[m,ee]=(0,E.useState)(()=>O()),h=(0,E.useRef)([]),g=(0,E.useRef)({});h.current=s==null?[]:s,g.current=f;let[_,v]=(0,E.useState)(null),[y,b]=(0,E.useState)(0),x=(0,E.useRef)(null),S=(0,E.useRef)(null),C=(0,E.useCallback)(e=>{let t=S.current;if(t&&t!==e)try{t.pause(),t.removeAttribute(`src`),t.load()}catch(e){}S.current=e},[]),w=(0,E.useMemo)(()=>ge(s==null?[]:s,f,m),[s,f,m]),T=(i=w.find(e=>e.id===l))==null?W(s==null?[]:s,f,m,l==null?d:l):i,te=(0,E.useRef)(null);te.current=(a=T==null?void 0:T.id)==null?null:a;let D=!!_&&w.length===1&&w[0].id===_.id,[ne,re]=(0,E.useState)(0),A=(0,E.useRef)(0);(0,E.useEffect)(()=>{let e=!0,t=null;return Be().then(t=>{e&&(A.current=0,c(t.items),z(t.items.map(e=>e.id)))}).catch(n=>{var r;e&&(Xe(`list`,void 0,String((r=n==null?void 0:n.message)==null?n:r)),t=setTimeout(()=>re(e=>e+1),k(A.current)),A.current+=1)}),()=>{e=!1,t&&clearTimeout(t)}},[r,ne]);let j=()=>{var e,t;return u((e=(t=W(h.current,g.current,O(),te.current))==null?void 0:t.id)==null?null:e)},M=()=>{x.current=null,j()},N=e=>{var t,n;let r=O(),i={...g.current,[e]:r+he};g.current=i,Je=i,x.current===e&&(x.current=null),I(null),p(i),ee(r),u((t=(n=W(h.current,i,r,e))==null?void 0:n.id)==null?null:t)};(0,E.useEffect)(()=>{let e=_e(f,m);if(e==null)return;let t=setTimeout(()=>ee(O()),Math.max(250,e-O()));return()=>clearTimeout(t)},[f,m]),(0,E.useEffect)(()=>{if(!T||(_==null?void 0:_.id)===T.id)return;let e=!0,t=T;return Ge(t).then(async n=>{n&&e&&U(t.type,t.name)!==`video`&&await $e(n.url),e?n?(I(t.id),u(t.id),v({id:t.id,kind:U(t.type,t.name)===`video`?`video`:`image`,url:n.url,release:n.release})):(Xe(`open-null`,t),N(t.id)):n==null||n.release()}).catch(n=>{if(e){var r;Xe(`open`,t,String((r=n==null?void 0:n.message)==null?n:r)),N(t.id)}}),()=>{e=!1}},[T==null?void 0:T.id]),(0,E.useEffect)(()=>{let e=_==null?void 0:_.release;return()=>{e&&setTimeout(e,1500)}},[_==null?void 0:_.url]);let ie=(0,E.useRef)(null);(0,E.useEffect)(()=>{if(!_)return;qe=_.id;let e=ie.current;ie.current=_.id,e&&e!==_.id&&L(e)},[_==null?void 0:_.id]),(0,E.useEffect)(()=>{let e=()=>I(null);return window.addEventListener(`pagehide`,e),()=>{window.removeEventListener(`pagehide`,e),e()}},[]);let P=(0,E.useRef)(null);P.current=(o=_==null?void 0:_.id)==null?null:o,(0,E.useEffect)(()=>{let e=()=>{document.visibilityState===`visible`?P.current&&I(P.current):I(null)};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,E.useEffect)(()=>{let e=_==null?void 0:_.id;if(!e)return;let t=setTimeout(()=>L(e),Ze);return()=>clearTimeout(t)},[_==null?void 0:_.id]),(0,E.useEffect)(()=>{s!==null&&!T&&_&&(I(null),v(null))},[s,T,_]),(0,E.useEffect)(()=>{if(!_||_.kind!==`image`||D||w.length===0)return;let e=h.current.find(e=>e.id===_.id),n=setTimeout(j,Math.max(2e3,me(e,t/1e3)));return()=>clearTimeout(n)},[_==null?void 0:_.id,_==null?void 0:_.url,t,D,w.length,s]),(0,E.useEffect)(()=>{if(!_||_.kind!==`video`)return;let e=_.id,t=-1,n=O(),r=!1,i=0,a=0,o=setInterval(()=>{let o=S.current;if(!o)return;if(o.ended){if(!i){i=O();return}if(O()-i<5e3)return;if(i=0,D){try{o.currentTime=0,o.play().catch(()=>{})}catch(e){}return}M();return}if(i=0,o.currentTime!==t){t=o.currentTime,n=O(),r=!1,++a>=20&&x.current===e&&(x.current=null);return}if(O()-n<7500)return;if(!r){r=!0,o.play().catch(()=>{});return}if(O()-n<15e3)return;let s=h.current.find(t=>t.id===e),c=`t=${o.currentTime} rs=${o.readyState} ns=${o.networkState}`;Xe(x.current===e?`stall-rest`:`stall-reload`,s,c),x.current===e?N(e):(x.current=e,b(e=>e+1))},3e3);return()=>clearInterval(o)},[_==null?void 0:_.id,_==null?void 0:_.url,y,D]);let F=s!==null&&!s.some(e=>U(e.type,e.name)!==`unplayable`);if((0,E.useEffect)(()=>{F&&(n==null||n())},[F]),s===null||F||!T||!_)return null;let R=()=>{var e,t;let n=_.kind===`video`?(e=S.current)==null?void 0:e.error:null;Xe(_.kind===`video`?`onerror`:`img-onerror`,h.current.find(e=>e.id===_.id),n?`code=${n.code} msg=${(t=n.message)==null?``:t}`:``),N(_.id)};return(0,Q.jsx)(`div`,{className:`cds-idle-media`,"aria-hidden":`true`,children:_.kind===`video`?(0,Q.jsx)(`video`,{ref:C,src:_.url,autoPlay:!0,muted:!0,playsInline:!0,loop:D,onEnded:D?void 0:M,onError:R,style:{objectFit:e}},`${_.id}:${y}`):(0,Q.jsx)(`img`,{src:_.url,alt:``,draggable:!1,onError:R,style:{objectFit:e}},_.id)})}function tt({light:e,onChanged:t,onActivity:n,onPlayNow:r}){var i;let[a,o]=(0,E.useState)(null),[s,c]=(0,E.useState)(ue),[l,u]=(0,E.useState)(!1),[d,f]=(0,E.useState)(null),[p,m]=(0,E.useState)(null),[ee,h]=(0,E.useState)({}),[g]=(0,E.useState)(()=>ae()),_=(0,E.useRef)(null),v=Le(),y=e?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`,b=e?`rgba(23,19,16,0.16)`:`rgba(255,255,255,0.16)`,x=e?`rgba(23,19,16,0.04)`:`rgba(255,255,255,0.05)`,C=(i=a==null?void 0:a.items)==null?null:i,T=e=>{o(e),t()},te=()=>Be().then(o).catch(e=>{o({items:[],used:0,free:null}),f((e==null?void 0:e.message)||`this device will not keep files`)});(0,E.useEffect)(()=>{te()},[]),(0,E.useEffect)(()=>{if(!l)return;let e=setInterval(n,1e4);return()=>clearInterval(e)},[l]),(0,E.useEffect)(()=>{if(!p)return;let e=setTimeout(()=>m(null),4e3);return()=>clearTimeout(e)},[p]);async function D(e){n(),u(!0),f(null);try{let t=await Ve(e);t.refused.length&&f(t.refused.map(e=>`${e.name}, ${e.why}`).join(`  ·  `)),T(t.library)}catch(e){f((e==null?void 0:e.message)||`this device will not keep files`),Be().then(T).catch(()=>{})}finally{u(!1),n(),_.current&&(_.current.value=``)}}async function ne(e,t){n(),u(!0),f(null);try{T(await e())}catch(e){f((e==null?void 0:e.message)||t)}finally{u(!1)}}let re=(e,t)=>{if(!C)return;let n=pe(C.map(e=>e.id),e,t);o(e=>e&&{...e,items:n.map(t=>e.items.find(e=>e.id===t)).filter(Boolean)}),ne(()=>Ue(n),`the new order was not saved`)},O=e=>{p===e?(m(null),ne(()=>He(e),`it would not come off`)):(m(e),n())};function k(e){n();let r={...s,...e};c(r),de(e),t()}let A=(C==null?[]:C).some(e=>U(e.type,e.name)===`image`),j=[3,5,8,10,15,20,30,45,60].filter(e=>e>=2&&e<=60);return(0,Q.jsxs)(`div`,{className:`cds-idle-setup`,children:[(0,Q.jsx)(`div`,{className:`cds-idle-top`,children:(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`div`,{className:`cds-idle-h`,children:`Customer screen settings`}),(0,Q.jsxs)(`p`,{className:`cds-idle-note`,style:{color:y},children:[`Your ads play full screen whenever nobody is ordering, and step aside the moment something is rung up. `,(0,Q.jsxs)(`b`,{children:[`They are kept on this `,v?`tablet`:`device`,` only`]}),`, nothing is uploaded, so another counter needs its own.`]})]})}),!v&&(0,Q.jsx)(`input`,{ref:_,type:`file`,multiple:!0,accept:`image/*,video/*`,className:`cds-idle-file`,onChange:e=>void D(e.target.files)}),(0,Q.jsxs)(`div`,{className:`cds-idle-section`,style:{background:x,borderColor:b},children:[(0,Q.jsxs)(`div`,{className:`cds-idle-sechead`,children:[(0,Q.jsx)(`span`,{className:`cds-idle-sub`,children:`Your ads`}),(0,Q.jsxs)(`span`,{className:`cds-idle-actions`,children:[(0,Q.jsx)(`button`,{type:`button`,className:`cds-exit-btn`,disabled:l,onClick:()=>{var e;n(),v?D():(e=_.current)==null||e.click()},children:l?`Working…`:`Add pictures or videos`}),r&&(0,Q.jsx)(`button`,{type:`button`,className:`cds-exit-btn cds-exit-go`,disabled:l||!(C!=null&&C.length),onClick:r,children:`Play my ads now`})]})]}),d&&(0,Q.jsx)(`p`,{className:`cds-idle-trouble`,style:{color:e?`#a3300b`:`#ffb08a`},children:d}),C===null?null:C.length===0?(0,Q.jsx)(`p`,{className:`cds-idle-note cds-idle-empty`,style:{color:y},children:`No ads yet - the screen shows the usual welcome page. Pick as many pictures and videos as you like; they play one after another and start again from the first.`}):(0,Q.jsx)(`ol`,{className:`cds-idle-list`,children:C.map((t,n)=>{let r=U(t.type,t.name)===`video`;return(0,Q.jsxs)(`li`,{style:{borderColor:b},children:[(0,Q.jsx)(`span`,{className:`cds-idle-pos`,style:{color:y},children:n+1}),(0,Q.jsx)($,{item:t,video:r,line:b,onPlayable:e=>h(n=>n[t.id]===!e?n:{...n,[t.id]:!e})}),(0,Q.jsxs)(`span`,{className:`cds-idle-what`,children:[(0,Q.jsx)(`span`,{className:`cds-idle-name`,children:t.name}),g[t.id]?(0,Q.jsxs)(`span`,{className:`cds-idle-meta cds-idle-bad`,style:{color:e?`#a3300b`:`#ffb08a`},children:[`This tablet could not play this · `,Y(t.size)]}):ee[t.id]?(0,Q.jsxs)(`span`,{className:`cds-idle-meta cds-idle-bad`,style:{color:e?`#a3300b`:`#ffb08a`},children:[`Won't play here · `,Y(t.size)]}):(0,Q.jsxs)(`span`,{className:`cds-idle-meta`,style:{color:y},children:[r?`Video`:`Picture`,` · `,Y(t.size)]})]}),r?(0,Q.jsx)(`span`,{className:`cds-idle-secs cds-idle-secs-note`,style:{color:y},children:`Plays to the end`}):(0,Q.jsxs)(S,{className:`cds-idle-secs`,"aria-label":`How long ${t.name} stays on screen`,value:t.seconds?String(t.seconds):``,disabled:l,onChange:e=>{let n=Number(e.target.value)||null;ne(()=>We(t.id,n),`that was not saved`)},style:{borderColor:b},children:[(0,Q.jsxs)(`option`,{value:``,children:[`Usual (`,s.image_s,`s)`]}),j.map(e=>(0,Q.jsxs)(`option`,{value:String(e),children:[e,` seconds`]},e))]}),(0,Q.jsxs)(`span`,{className:`cds-idle-move`,children:[(0,Q.jsx)(`button`,{type:`button`,disabled:l||n===0,onClick:()=>re(t.id,-1),"aria-label":`Play ${t.name} earlier`,style:{borderColor:b},children:`▲`}),(0,Q.jsx)(`button`,{type:`button`,disabled:l||n===C.length-1,onClick:()=>re(t.id,1),"aria-label":`Play ${t.name} later`,style:{borderColor:b},children:`▼`})]}),(0,Q.jsx)(`button`,{type:`button`,className:`cds-idle-x`+(p===t.id?` is-armed`:``),disabled:l,onClick:()=>O(t.id),"aria-label":`Take ${t.name} off this screen`,children:p===t.id?`Tap again`:`Remove`})]},t.id)})}),C&&C.some(e=>ee[e.id])&&(0,Q.jsx)(`p`,{className:`cds-idle-trouble`,style:{color:e?`#a3300b`:`#ffb08a`},children:`A video marked above will not play on this tablet, so the screen skips it. It is usually how the phone recorded it (HEVC, 4K or HDR). Save it again as an MP4 at 1080p or smaller - in CapCut, Export at 1080p; on an iPhone, set Settings › Camera › Formats to Most Compatible before recording - then remove this one and add the new copy.`}),C&&C.some(e=>g[e.id])&&(0,Q.jsx)(`p`,{className:`cds-idle-trouble`,style:{color:e?`#a3300b`:`#ffb08a`},children:`The screen closed while a file marked above was showing, so it is set aside for a day. It is usually too big for this tablet: a picture over 4000 pixels wide, or a 4K video. Save a smaller copy (a picture under 2000 pixels, a video as an MP4 at 1080p), then remove this one and add the new copy.`}),a&&(0,Q.jsxs)(`p`,{className:`cds-idle-note cds-idle-store`,style:{color:y},children:[C!=null&&C.length?`${C.length} ${C.length===1?`ad`:`ads`}, ${Y(a.used)} on this ${v?`tablet`:`device`}`:`Nothing stored yet`,a.free==null?``:` · ${Y(a.free)} free`,v?` · kept in the app’s own storage, so they stay through restarts and updates. ${w()?`Only deleting the app removes them.`:`Only uninstalling the app, or clearing its storage in Android settings, removes them.`}`:` · kept by this browser on this device. Clearing the browser’s data removes them.`]})]}),(0,Q.jsxs)(`div`,{className:`cds-idle-section`,style:{background:x,borderColor:b},children:[(0,Q.jsx)(`div`,{className:`cds-idle-sub`,children:`How they play`}),(0,Q.jsxs)(`div`,{className:`cds-idle-rows`,children:[(0,Q.jsxs)(`div`,{className:`cds-idle-row`,children:[(0,Q.jsx)(`span`,{children:`Screen layout`}),(0,Q.jsx)(`span`,{className:`cds-idle-seg`,children:[[`off`,`Full screen`],[`left`,`Ads on the left`],[`right`,`Ads on the right`]].map(([e,t])=>(0,Q.jsx)(`button`,{type:`button`,className:`cds-idle-segbtn`+(s.split===e?` is-on`:``),style:{borderColor:b},onClick:()=>k({split:e}),children:t},e))})]}),(0,Q.jsxs)(`label`,{className:`cds-idle-row`,children:[(0,Q.jsx)(`span`,{children:`Start after a sale, once the screen has been quiet for`}),(0,Q.jsxs)(`span`,{className:`cds-idle-num`,children:[(0,Q.jsx)(`input`,{type:`number`,inputMode:`numeric`,min:5,max:120,value:s.delay_s,onChange:e=>k({delay_s:Number(e.target.value)||5}),style:{borderColor:b,color:`inherit`}}),(0,Q.jsx)(`span`,{style:{color:y},children:`seconds`})]})]}),A&&(0,Q.jsxs)(`label`,{className:`cds-idle-row`,children:[(0,Q.jsx)(`span`,{children:`Usual time for each picture`}),(0,Q.jsxs)(`span`,{className:`cds-idle-num`,children:[(0,Q.jsx)(`input`,{type:`number`,inputMode:`numeric`,min:2,max:60,value:s.image_s,onChange:e=>k({image_s:Number(e.target.value)||2}),style:{borderColor:b,color:`inherit`}}),(0,Q.jsx)(`span`,{style:{color:y},children:`seconds`})]})]}),(0,Q.jsxs)(`div`,{className:`cds-idle-row`,children:[(0,Q.jsx)(`span`,{children:`Fit to the screen`}),(0,Q.jsx)(`span`,{className:`cds-idle-seg`,children:[[`cover`,`Fill, crop the edges`],[`contain`,`Show all of it`]].map(([e,t])=>(0,Q.jsx)(`button`,{type:`button`,className:`cds-idle-segbtn`+(s.fit===e?` is-on`:``),style:{borderColor:b},onClick:()=>k({fit:e}),children:t},e))})]})]}),(0,Q.jsx)(`p`,{className:`cds-idle-note`,style:{color:y,marginBottom:0},children:`Videos play without sound, a screen nobody touches cannot be given permission to make a noise. Keep this tablet plugged in: at a normal shop it is on about ten hours a day.`})]})]})}var nt=Promise.resolve();function rt(e){nt=nt.then(()=>new Promise(t=>{let n=!1,r=setTimeout(()=>i(),2e4),i=()=>{n||(n=!0,clearTimeout(r),t())};try{e(i)}catch(e){i()}}))}function $({item:e,video:t,line:n,onPlayable:r}){let[i,a]=(0,E.useState)(null),o=(0,E.useRef)(null);return(0,E.useEffect)(()=>{let n=null,i=!0,s=null,c=null;return Ge(e).then(e=>{e&&(i?(n=e.release,rt(t?t=>{if(c=t,!i){t();return}s=document.createElement(`video`),s.muted=!0,s.playsInline=!0,s.preload=`metadata`;let n=!1,a=e=>{!n&&i&&(n=!0,r==null||r(e))},l=setTimeout(()=>{a(!1),u()},15e3),u=()=>{clearTimeout(l);try{s==null||s.removeAttribute(`src`),s==null||s.load()}catch(e){}s=null,t()};s.onloadeddata=()=>{if(s&&!s.videoWidth)a(!1),u();else try{s.currentTime=Math.min(3,(s.duration||2)/4)}catch(e){a(!0),u()}},s.onseeked=()=>{let e=o.current;if(a(!!(s&&s.videoWidth)),e&&s&&s.videoWidth){e.width=176,e.height=Math.round(176*s.videoHeight/s.videoWidth)||110;try{var t;(t=e.getContext(`2d`))==null||t.drawImage(s,0,0,e.width,e.height)}catch(e){}}u()},s.onerror=()=>{a(!1),u()},s.src=e.url}:t=>{if(c=t,!i){t();return}let r=()=>{i&&a(e.url),t()},s=window.createImageBitmap;typeof s!=`function`||typeof fetch!=`function`?r():fetch(e.url).then(e=>e.blob()).then(e=>s(e,{resizeWidth:176,resizeQuality:`low`})).then(e=>{let r=o.current;if(i&&r&&e.width){r.width=176,r.height=Math.round(176*e.height/e.width)||110;try{var a;(a=r.getContext(`2d`))==null||a.drawImage(e,0,0,r.width,r.height)}catch(e){}}try{e.close()}catch(e){}n==null||n(),n=null,t()}).catch(r)})):e.release())}).catch(()=>{}),()=>{if(i=!1,s)try{s.removeAttribute(`src`),s.load()}catch(e){}c==null||c(),n==null||n()}},[e.id,e.file]),(0,Q.jsxs)(`span`,{className:`cds-idle-thumb`,style:{borderColor:n},children:[i?(0,Q.jsx)(`img`,{src:i,alt:``}):(0,Q.jsx)(`canvas`,{ref:o}),t&&(0,Q.jsx)(`span`,{className:`cds-idle-badge`,"aria-label":`Video`,children:(0,Q.jsx)(`svg`,{width:`10`,height:`10`,viewBox:`0 0 10 10`,fill:`currentColor`,"aria-hidden":`true`,children:(0,Q.jsx)(`path`,{d:`M2 1l7 4-7 4z`})})})]})}var it=`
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
`,at=[{score:1,glyph:`:-(`,label:`Bad`},{score:2,glyph:`:-/`,label:`Not great`},{score:3,glyph:`:-|`,label:`OK`},{score:4,glyph:`:-)`,label:`Good`},{score:5,glyph:`:-D`,label:`Great`}],ot=8e3,st=25e3,ct=14e3;function lt({logo:e,size:t,className:n=``}){return e?(0,Q.jsx)(`img`,{src:e,alt:``,"aria-hidden":!0,draggable:!1,style:{height:t,width:`auto`,maxWidth:`70%`,objectFit:`contain`,borderRadius:Math.round(t*.12)},className:`select-none shrink-0 ${n}`}):(0,Q.jsx)(C,{size:t,className:n})}function ut(e,t){var n,r;return e&&((n=(r=e.items)==null?void 0:r.length)==null?0:n)===0?e:{...e==null?t:e,mode:`cart`,items:[],subtotal_cents:0,discount_cents:0,total_cents:0,service_charge_cents:void 0,service_charge_label:void 0,tax_cents:void 0,tax_label:void 0,customer_name:null,stamps:void 0,stamps_required:void 0,ready_in_min:void 0,qr_image:void 0,qr_method:void 0,qr_amount_cents:void 0,paid_total_cents:void 0,change_cents:void 0}}function dt(){var e,t,n,r,o,x;s(!0,`cds`);let[C,w]=(0,E.useState)(null),[T,te]=(0,E.useState)(``),[D,O]=(0,E.useState)(`live`),A=(0,E.useRef)(null),j=(0,E.useRef)(0),M=(0,E.useRef)(null),N=(0,E.useRef)(null),ie=(0,E.useRef)(null),P=(0,E.useRef)(null),[F,I]=(0,E.useState)(``),L=(0,E.useRef)(null);(0,E.useEffect)(()=>{var e,t;let n=()=>{M.current&&(clearTimeout(M.current),M.current=null)},r=window.ember.display.onData(e=>{var t,r;let i=e;i!=null&&i.config&&(P.current=i.config),typeof(i==null||(t=i.config)==null?void 0:t.shop_logo)==`string`&&I(i.config.shop_logo);let a=(r=i==null?void 0:i.mode)==null?`cart`:r;if(a===`cart`){var o,s,c,l;let e=(o=(s=i.items)==null?void 0:s.length)==null?0:o;if(Fe(L.current,i.src,e,Date.now())||(L.current=Ie(i.src,e,Date.now()),A.current=i,Date.now()<j.current&&((c=(l=i.items)==null?void 0:l.length)==null?0:c)===0))return;n(),j.current=0,w(i)}else if(a===`endqr`){if(L.current=null,!A.current){w(e=>(e==null?void 0:e.mode)===`qr`?null:e);return}n(),j.current=0,w(A.current)}else n(),a===`paid`&&(L.current=null,N.current=i,j.current=Date.now()+ot,M.current=setTimeout(()=>{M.current=null,j.current=0,w(ut(A.current,i))},ot)),w(i)});window.ember.settings.publicInfo().then(e=>te(e.restaurant_name)).catch(()=>{});let i=(e=window.ember.display)==null||(t=e.onLink)==null?void 0:t.call(e,e=>O(e));return()=>{r(),n();try{i==null||i()}catch(e){}}},[]);let R={...a((e=C==null?void 0:C.config)==null?P.current:e),shop_logo:F},ae=(t=C==null?void 0:C.items)==null?[]:t,z=(0,E.useRef)(u()).current,[B,V]=(0,E.useState)(!1),[se,ce]=(0,E.useState)(!1),H=typeof window<`u`?(n=window.ember)==null?void 0:n.auth:null,le=z&&typeof(H==null?void 0:H.verifyCapability)==`function`&&typeof(H==null?void 0:H.loginUsers)==`function`,[de,fe]=(0,E.useState)(!1),[pe,me]=(0,E.useState)([]),[U,he]=(0,E.useState)(``),[ge,W]=(0,E.useState)(``),[_e,ve]=(0,E.useState)(``),[ye,be]=(0,E.useState)(!1);(0,E.useEffect)(()=>{B||(fe(!1),W(``),ve(``),be(!1))},[B]),(0,E.useEffect)(()=>{if(!B||!le||de)return;let e=!0;return Promise.resolve(H.loginUsers()).then(t=>{if(!e)return;let n=e=>e===`owner`?0:e===`manager`?1:2,r=[...t==null?[]:t].filter(e=>e&&e.username).sort((e,t)=>n(String(e.role))-n(String(t.role)));r.length===0?fe(!0):(me(r),he(r[0].username))}).catch(()=>{e&&ve(`Could not check who may open this. Try again in a moment.`)}),()=>{e=!1}},[B,le,de]);async function G(){if(U&&ge&&!ye){be(!0),ve(``);try{await H.verifyCapability(U,ge,`settings.write`)?(fe(!0),W(``)):(ve(`That is not right, or that person cannot change settings.`),W(``))}catch(e){ve(`Too many tries. Wait a minute, then try again.`),W(``)}finally{be(!1)}}}(0,E.useEffect)(()=>{if(!B)return;let e=()=>V(!1),t=t=>{(t.key===`Escape`||t.key===`Esc`)&&e()};return document.addEventListener(`backbutton`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`backbutton`,e),document.removeEventListener(`keydown`,t)}},[B]);let[K,xe]=(0,E.useState)(0),[q,Se]=(0,E.useState)(ue),[J,Ce]=(0,E.useState)(!1),[we,Te]=(0,E.useState)(!1),[Ee,De]=(0,E.useState)(0),Oe=(0,E.useRef)(0);(0,E.useEffect)(()=>{let e=!0,t=null;return Se(ue()),Be().then(t=>{e&&(Oe.current=0,Ce(t.items.length>0))}).catch(()=>{e&&(t=setTimeout(()=>De(e=>e+1),k(Oe.current)),Oe.current+=1)}),()=>{e=!1,t&&clearTimeout(t)}},[Ee]),(0,E.useEffect)(()=>{let e=()=>{document.visibilityState===`visible`?(z&&g(!0),De(e=>e+1)):z&&g(!1)},t=()=>{z&&g(!1)};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,t),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,t)}},[z]),(0,E.useEffect)(()=>{if(!z)return;let e=null,t=()=>{e||(v(),e=setInterval(()=>v(),y))},n=()=>{e&&(clearInterval(e),e=null),v(!0)},r=()=>{document.visibilityState===`visible`?t():n()};return document.visibilityState!==`hidden`&&t(),document.addEventListener(`visibilitychange`,r),window.addEventListener(`pagehide`,n),()=>{document.removeEventListener(`visibilitychange`,r),window.removeEventListener(`pagehide`,n),n()}},[z]),(0,E.useEffect)(()=>{let e=!0;return Ke().then(t=>{e&&t>0&&De(e=>e+1)}).catch(()=>{}),()=>{e=!1}},[]);let[ke,Ae]=(0,E.useState)(()=>Date.now()),je=(0,E.useRef)(!0),[Me,Ne]=(0,E.useState)(z),Pe=(0,E.useRef)(null);(0,E.useEffect)(()=>{if(!z)return;let e=setTimeout(()=>Ne(!1),12e3);return()=>clearTimeout(e)},[z]);let[Y,X]=(0,E.useState)(null),[Z,Le]=(0,E.useState)([]),[Re,ze]=(0,E.useState)(!1),[Ve,He]=(0,E.useState)(!1),[Ue,We]=(0,E.useState)(!1),[Ge,qe]=(0,E.useState)(!1),Je=(0,E.useRef)(null);if(Je.current===null)try{Je.current=localStorage.getItem(`ember.cds.idle.onglass`)||``}catch(e){Je.current=``}(0,E.useEffect)(()=>{(z||h())&&p({paired:!z,send:pt,adNote:()=>mt(Je.current||``)}).then(()=>Le(f()))},[z]),(0,E.useEffect)(()=>{if(!z)return;let e=!0;return d().then(t=>{if(!e)return;X(t);let n=!1;try{n=localStorage.getItem(ft)===`1`}catch(e){}let r=t.available&&!t.isDefault&&!t.canRecoverRenderer;We(r),(t.available&&!t.isDefault&&!n||r)&&He(!0)}),()=>{e=!1}},[z]),(0,E.useEffect)(()=>{if(!Ve)return;if(Ue){let e=setTimeout(()=>He(!1),6e5);return()=>clearTimeout(e)}let e=setTimeout(()=>He(!1),6e4);return()=>clearTimeout(e)},[Ve,Ue]);async function Ye(){qe(!1),(await ee()).opened?ze(!0):qe(!0);let e=await d();X(e),We(e.available&&!e.isDefault&&!e.canRecoverRenderer),b()}let Xe=e=>{try{localStorage.setItem(ft,`1`)}catch(e){}He(!1),e&&Ye()};(0,E.useEffect)(()=>{if(!z||!B)return;let e=()=>{d().then(e=>{X(e),b()}),Le(f())};e();let t=()=>{document.visibilityState===`visible`&&e()};return document.addEventListener(`visibilitychange`,t),()=>document.removeEventListener(`visibilitychange`,t)},[z,B]);let[Ze,Qe]=(0,E.useState)(!1);(0,E.useEffect)(()=>{if(!Ze)return;let e=setTimeout(()=>Qe(!1),6e3);return()=>clearTimeout(e)},[Ze]),(0,E.useEffect)(()=>{if(!B)return;let e=setTimeout(()=>V(!1),12e4);return()=>clearTimeout(e)},[B,K]);let $e=()=>{B||Pe.current||(Pe.current=setTimeout(()=>V(!0),3e3))},nt=()=>{Pe.current&&clearTimeout(Pe.current),Pe.current=null};async function rt(){Ze?(ce(!0),g(!1),v(!0),await _(),await l(),window.location.reload()):Qe(!0)}(0,E.useEffect)(()=>{let e=ie.current;e&&(e.scrollTop=e.scrollHeight)},[ae.length]);let $=R.theme===`light`,[at,dt]=(0,E.useState)(()=>({w:window.innerWidth,h:window.innerHeight}));(0,E.useEffect)(()=>{let e=()=>dt({w:window.innerWidth,h:window.innerHeight});return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let _t=oe(q.split,at.w,at.h),vt=(r=C==null?void 0:C.mode)==null?`cart`:r,yt=(o=C==null||(x=C.items)==null?void 0:x.length)==null?0:o,bt=vt!==`cart`||yt>0;(0,E.useEffect)(()=>{c(`an order on the customer screen`,bt)},[bt]),(0,E.useEffect)(()=>{bt!==je.current&&(je.current=bt,bt?Te(!1):Ae(Date.now()))},[bt]),(0,E.useEffect)(()=>{let e=null,t=()=>{let n=Date.now();if(ke>n){Ae(n);return}let r=ne({hasMedia:J,moment:vt,itemCount:yt,quietSince:ke,paidHoldUntil:j.current,delayMs:q.delay_s*1e3,now:n});if(Te(r),r||!J||bt)return;let i=re({quietSince:ke,paidHoldUntil:j.current,now:n});e=setTimeout(t,Math.max(250,i+q.delay_s*1e3-n))};return t(),()=>{e&&clearTimeout(e)}},[J,vt,yt,ke,q.delay_s,bt]);let[xt,St]=(0,E.useState)(!1),[Ct,wt]=(0,E.useState)(0);(0,E.useEffect)(()=>{var e;((e=C==null?void 0:C.mode)==null?`cart`:e)===`cart`&&(St(!1),wt(0))},[C==null?void 0:C.mode]);let Tt=e=>{if(St(!0),wt(e),M.current&&N.current){clearTimeout(M.current);let t=N.current,n=e>=4&&R.review_url?st:ct;j.current=Date.now()+n,M.current=setTimeout(()=>{M.current=null,j.current=0,w(ut(A.current,t))},n)}try{var t,n,r,i,a;let s=(t=window.ember)==null?void 0:t.display;if((s==null||(n=s.csatRoute)==null?void 0:n.call(s))===`till`){var o;(o=s.sendCsat)==null||o.call(s,e);return}(r=window.ember)==null||(r=r.csat)==null||(i=r.leave)==null||(i=i.call(r,{score:e,source:`screen`,order_id:null}))==null||(a=i.catch)==null||a.call(i,()=>{})}catch(e){}},Et=(()=>{try{var e,t;return((e=window.ember)==null||(e=e.display)==null||(t=e.csatRoute)==null?void 0:t.call(e))!==`none`}catch(e){return!0}})();return(0,Q.jsxs)(`div`,{className:`cds-page`,onPointerDown:$e,onPointerUp:nt,onPointerCancel:nt,onPointerLeave:nt,onDragStart:e=>e.preventDefault(),onContextMenu:e=>e.preventDefault(),children:[(()=>{let e=(0,Q.jsx)(gt,{d:C,cfg:_t&&!J?{...R,promo:``,join_url:``}:R,fallbackName:T,listRef:ie,link:D,onCsat:Et?Tt:void 0,csatDone:xt,csatScore:Ct,besideSign:!!_t&&!J});if(!_t)return e;let t=(0,Q.jsx)(`div`,{className:`cds-split-ads${$?` is-light`:``}`,children:J&&!B?(0,Q.jsx)(et,{fit:q.fit,imageMs:q.image_s*1e3,generation:Ee,onEmpty:()=>Ce(!1)}):(0,Q.jsxs)(`div`,{className:`cds-split-sign`,style:{"--sv":`${(Math.min(at.w,at.h)/100).toFixed(2)}px`},children:[(0,Q.jsx)(lt,{logo:F,size:Math.round(Math.max(48,Math.min(160,Math.min(at.w,at.h)*.16)))}),R.show_name&&(C!=null&&C.restaurant||T)?(0,Q.jsx)(`div`,{className:`cds-split-name`,children:(C==null?void 0:C.restaurant)||T}):null,R.promo?(0,Q.jsx)(`div`,{className:`cds-split-promo`,children:R.promo}):null,R.join_url?(0,Q.jsxs)(`div`,{className:`cds-split-join`,children:[(0,Q.jsx)(`div`,{className:`cds-qr`,dangerouslySetInnerHTML:{__html:i(R.join_url,4)}}),(0,Q.jsxs)(`span`,{children:[`Scan for your `,(0,Q.jsx)(`b`,{children:`loyalty card`})]})]}):null]})});return(0,Q.jsxs)(`div`,{className:`cds-split cds-split-${_t.dir}`,children:[_t.adsFirst?t:null,(0,Q.jsx)(`div`,{className:`cds-split-order`,children:e}),_t.adsFirst?null:t]})})(),we&&!B&&!_t&&(0,Q.jsx)(et,{fit:q.fit,imageMs:q.image_s*1e3,generation:Ee,onEmpty:()=>{Te(!1),Ce(!1)}}),Ve&&!B&&(0,Q.jsxs)(`div`,{className:Ue?`cds-home-offer cds-home-must`:`cds-home-offer`,style:{background:$?`#ffffff`:`#1b1a19`,color:$?`#171310`:`#ffffff`},onPointerDown:e=>e.stopPropagation(),children:[(0,Q.jsx)(`div`,{className:`cds-exit-title`,children:Ue?`Set Ember as the home app`:`Open Ember by itself?`}),(0,Q.jsx)(`p`,{className:`cds-exit-note`,style:{color:$?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`},children:Ue?`This tablet’s Android cannot bring the customer screen back by itself. Make Ember its home app, or the screen stays closed after Android closes it.`:(0,Q.jsxs)(Q.Fragment,{children:[`Make Ember this tablet`,`’`,`s home app and the customer screen opens again by itself after a restart, an update or Android closing it.`]})}),(0,Q.jsxs)(`div`,{className:`cds-exit-actions`,children:[(0,Q.jsx)(`button`,{type:`button`,className:`cds-exit-btn`,onClick:()=>Xe(!1),children:`Not now`}),(0,Q.jsx)(`button`,{type:`button`,className:`cds-exit-btn cds-exit-go`,onClick:()=>Xe(!0),children:`Open Ember by itself`})]})]}),B&&le&&!de&&(0,Q.jsx)(`div`,{className:`cds-exit-veil`,"data-back-closes":``,style:{background:$?`rgba(250,247,242,0.98)`:`rgba(12,11,11,0.98)`,zIndex:20},onPointerDown:e=>{e.stopPropagation(),xe(e=>e+1)},children:(0,Q.jsxs)(`form`,{className:`cds-exit-box`,style:{color:$?`#171310`:`#ffffff`},onSubmit:e=>{e.preventDefault(),G()},children:[(0,Q.jsx)(`div`,{className:`cds-exit-title`,children:`Staff only`}),(0,Q.jsx)(`p`,{className:`cds-exit-note`,style:{color:$?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`},children:`Ask the owner or a manager to type their password to open the screen settings.`}),pe.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(S,{value:U,onChange:e=>he(e.target.value),"aria-label":`Who is opening this`,style:{font:`inherit`,fontSize:`1rem`,padding:`0.6rem`,borderRadius:`0.5rem`,width:`100%`,marginBottom:`0.6rem`},children:pe.map(e=>(0,Q.jsx)(`option`,{value:e.username,children:e.full_name||e.username},e.username))}),(0,Q.jsx)(`input`,{type:`password`,value:ge,onChange:e=>W(e.target.value),autoFocus:!0,"aria-label":`Password`,autoComplete:`off`,style:{font:`inherit`,fontSize:`1rem`,padding:`0.6rem`,borderRadius:`0.5rem`,width:`100%`,marginBottom:`0.6rem`}})]}),_e&&(0,Q.jsx)(`p`,{className:`cds-exit-note`,role:`alert`,children:_e}),(0,Q.jsxs)(`div`,{className:`cds-exit-actions`,children:[(0,Q.jsx)(`button`,{type:`button`,onClick:()=>V(!1),className:`cds-exit-btn`,children:`Cancel`}),pe.length>0&&(0,Q.jsx)(`button`,{type:`submit`,disabled:ye||!ge,className:`cds-exit-btn cds-exit-go`,children:`Open`})]})]})}),B&&(!le||de)&&(0,Q.jsx)(`div`,{className:`cds-exit-veil`,"data-back-closes":``,style:{background:$?`rgba(250,247,242,0.98)`:`rgba(12,11,11,0.98)`,zIndex:20},onPointerDown:e=>e.stopPropagation(),children:(0,Q.jsxs)(`div`,{className:`cds-exit-box cds-exit-scroll cds-exit-wide`,style:{color:$?`#171310`:`#ffffff`},children:[(0,Q.jsx)(tt,{light:$,onChanged:()=>De(e=>e+1),onActivity:()=>xe(e=>e+1),onPlayNow:()=>{V(!1),Ae(Date.now()-q.delay_s*1e3-1e3)}}),z&&(Y==null?void 0:Y.available)&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`div`,{className:`cds-exit-title`,children:`If the tablet closes the screen`}),(0,Q.jsx)(`p`,{className:`cds-exit-note`,style:{color:$?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`},children:Y.isDefault?`Ember is this tablet’s home app, so the screen opens again by itself after a restart, an update or Android closing it.`:Ge?`Open Settings › Apps › Default apps › Home app and pick Ember POS.`:Re?`Choose Ember POS as the home app on the page that opened, then come back here.`:Y.canRecoverRenderer===!1?`This tablet’s Android cannot bring the screen back by itself. Make Ember its home app, or the screen stays closed after Android closes it.`:`Make Ember this tablet’s home app and the screen opens again by itself after a restart, an update or Android closing it.`}),!Y.isDefault&&(0,Q.jsx)(`div`,{className:`cds-exit-actions`,children:(0,Q.jsx)(`button`,{type:`button`,className:Y.canRecoverRenderer===!1?`cds-exit-btn cds-exit-go`:`cds-exit-btn`,onClick:()=>void Ye(),children:`Open Ember by itself`})})]}),z&&Z.length>1&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`div`,{className:`cds-exit-title`,children:`Recent starts`}),(0,Q.jsx)(`div`,{className:`cds-exit-note`,style:{color:$?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`},children:Z.slice(0,5).map(e=>(0,Q.jsxs)(`div`,{children:[new Date(e.at).toLocaleString([],{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`}),` - `,m(e.why)]},e.at))})]}),z&&(0,Q.jsx)(`div`,{className:`cds-exit-title`,children:`This tablet is the customer screen`}),z&&(0,Q.jsx)(`p`,{className:`cds-exit-note`,style:{color:$?`rgba(23,19,16,0.62)`:`rgba(255,255,255,0.62)`},children:`Turn it off to use this tablet normally again. The POS keeps working either way.`}),(0,Q.jsxs)(`div`,{className:`cds-exit-actions`,children:[(0,Q.jsx)(`button`,{type:`button`,onClick:()=>V(!1),disabled:se,className:`cds-exit-btn`,children:`Done`}),z&&(0,Q.jsx)(`button`,{type:`button`,onClick:()=>void rt(),disabled:se,className:`cds-exit-btn cds-exit-go`,children:se?`Turning off…`:Ze?`Tap again to turn off`:`Turn it off`})]})]})}),(0,Q.jsx)(`style`,{children:ht+it})]})}var ft=`ember.cds.homeOffered`;async function pt(e,t){try{let[{supabase:a},{cdsRole:o,tagPlatform:s}]=await Promise.all([te(()=>import(`./supabase-BY9JKqaD.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24])),te(()=>import(`./cds-boot-BWLtyoe9.js`),__vite__mapDeps([25,7,2,4,5,1,3,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]))]),c=window.Capacitor,l=typeof(c==null?void 0:c.getPlatform)==`function`?String(c.getPlatform()):`web`,u=``;try{var n,r,i;u=String((n=await((r=window.ember)==null||(i=r.getVersion)==null?void 0:i.call(r)))==null?``:n)}catch(e){}let{error:d}=await a.rpc(`log_client_error`,{p_message:e,p_stack:t==null?null:t,p_platform:s(l,o()),p_app_version:u,p_url:typeof location<`u`?location.href:null});return!d}catch(e){return!1}}async function mt(e){if(!e)return``;try{let t=(await Be()).items.find(t=>t.id===e);return t?`ad=${e} ${Math.max(1,Math.round((Number(t.size)||0)/1024/1024))}MB ${t.type||``}`.trim():`ad=${e}`}catch(t){return`ad=${e}`}}var ht=`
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
`;function gt({d:e,cfg:n,fallbackName:r,listRef:a,link:s=`live`,onCsat:c,csatDone:l=!1,csatScore:u=0,besideSign:d=!1}){var f,p,m,ee,h,g,_,v,y,b,x,S,w,te,ne,re;let O=(f=e==null?void 0:e.currency)==null?`₱`:f,k=(p=e==null?void 0:e.mode)==null?`cart`:p,A=(m=e==null?void 0:e.items)==null?[]:m,j=(e==null?void 0:e.restaurant)||r||``,M=n.theme===`light`,N=M?{"--cds-bg":`#faf7f2`,"--cds-panel":`#ffffff`,"--cds-line":`rgba(28,22,16,0.12)`,"--cds-lift":`0 1px 2px rgba(28,22,16,0.06), 0 8px 24px rgba(28,22,16,0.08)`,"--cds-brand":`#a33900`,"--cds-new":`rgba(28,22,16,0.05)`,"--cds-ink":`#171310`,"--cds-ink-2":`rgba(23,19,16,0.74)`,"--cds-ink-3":`rgba(23,19,16,0.60)`,"--cds-accent":`#a33900`,"--cds-good":`#0b6538`,"--cds-glow":`rgba(255,92,0,0.10)`,"--cds-flame":`#c2410c`,"--cds-good-bg":`rgba(11,101,56,0.12)`}:{"--cds-bg":`#0e0f10`,"--cds-panel":`#1b1a19`,"--cds-line":`rgba(255,255,255,0.08)`,"--cds-lift":`0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 32px rgba(0,0,0,0.35)`,"--cds-brand":`#ffb59a`,"--cds-new":`rgba(255,255,255,0.05)`,"--cds-ink":`#ffffff`,"--cds-ink-2":`rgba(255,255,255,0.62)`,"--cds-ink-3":`rgba(255,255,255,0.38)`,"--cds-accent":`#ffb59a`,"--cds-good":`#6ee7b7`,"--cds-glow":`rgba(255,92,0,0.16)`,"--cds-flame":`#ff6a1a`,"--cds-good-bg":`rgba(110,231,183,0.14)`},ie={ember:[`#ff6a1a`,`#ffb59a`,`rgba(255,92,0,0.16)`,`#c2410c`,`#a33900`,`rgba(255,92,0,0.10)`],green:[`#34d399`,`#a7f3d0`,`rgba(52,211,153,0.16)`,`#047857`,`#065f46`,`rgba(4,120,87,0.10)`],blue:[`#60a5fa`,`#bfdbfe`,`rgba(96,165,250,0.16)`,`#1d4ed8`,`#1e40af`,`rgba(29,78,216,0.10)`],violet:[`#a78bfa`,`#ddd6fe`,`rgba(167,139,250,0.16)`,`#6d28d9`,`#5b21b6`,`rgba(109,40,217,0.10)`],rose:[`#fb7185`,`#fecdd3`,`rgba(251,113,133,0.16)`,`#be123c`,`#9f1239`,`rgba(190,18,60,0.10)`],gold:[`#fbbf24`,`#fde68a`,`rgba(251,191,36,0.16)`,`#a16207`,`#854d0e`,`rgba(161,98,7,0.10)`]},P=(ee=ie[(h=n.accent)==null?`ember`:h])==null?ie.ember:ee,F=(g=n.style)==null?`classic`:g,I={"--cds-flame":M?P[3]:P[0],"--cds-accent":M?P[4]:P[1],"--cds-glow":M?P[5]:P[2],"--cds-on-flame":M?`#ffffff`:`#141313`,"--cds-paper-flame":P[3],"--cds-paper-accent":P[4],"--cds-paper":`#fffdf7`,"--cds-paper-ink":`#1d1a16`},L=(0,E.useRef)(null),[R,ae]=(0,E.useState)(0),[z,oe]=(0,E.useState)(!1);(0,E.useEffect)(()=>{let e=L.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect();t.width&&t.height&&(ae(Math.min(t.width,t.height)/100),oe(t.width/t.height<.75))};if(t(),typeof ResizeObserver>`u`)return window.addEventListener(`resize`,t),()=>window.removeEventListener(`resize`,t);let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let B=n.text_scale===`large`?1.2:1,V=(e,t,n)=>`${Math.max(e*16*B,Math.min(t*R*B,n*16*B)).toFixed(2)}px`;return(0,Q.jsxs)(`div`,{ref:L,className:`cds-root cds-style-${F}${z?` cds-portrait`:``}`,style:{...N,...I,"--cds-u":`${R||1}px`,background:`var(--cds-bg)`,color:`var(--cds-ink)`},children:[(0,Q.jsx)(`style`,{children:_t}),(0,Q.jsxs)(`header`,{className:`cds-head`,children:[(0,Q.jsxs)(`div`,{className:`cds-brand`,children:[(0,Q.jsx)(C,{size:Math.round(parseFloat(V(1.9,5.75,4)))}),(0,Q.jsxs)(`div`,{className:`cds-brand-txt`,children:[n.show_name&&j?(0,Q.jsx)(`div`,{className:`cds-name`,style:{fontSize:V(1.1,3.4,2.4)},children:j}):null,(0,Q.jsx)(`div`,{className:`cds-powered`,style:{fontSize:V(.5,1.2,.85)},children:`Powered by Ember POS`})]})]}),k===`qr`||k===`paid`||!A.length?(0,Q.jsx)(`div`,{className:`cds-state`,style:{fontSize:V(.6,1.5,1)},children:k===`qr`?`Scan to pay`:k===`paid`?`Thank you`:`Welcome`},k+`i`):null]}),k===`qr`?(0,Q.jsxs)(`main`,{className:`cds-main cds-center`,children:[(0,Q.jsxs)(`div`,{className:`cds-qr-lead`,style:{fontSize:V(.95,2.6,1.9)},children:[`Pay `,(0,Q.jsx)(`b`,{children:(_=e==null?void 0:e.qr_method)==null?``:_}),`, scan with your phone`]}),(e==null?void 0:e.qr_image)&&(0,Q.jsx)(`span`,{className:`cds-qr-ring`,children:(0,Q.jsx)(`img`,{src:e.qr_image,alt:`Payment QR`,className:`cds-qr`})}),(0,Q.jsx)(`div`,{className:`cds-qr-amt`,style:{fontSize:V(2,7,5)},children:t((v=e==null?void 0:e.qr_amount_cents)==null?0:v,O)}),(0,Q.jsx)(`div`,{className:`cds-hint`,style:{fontSize:V(.75,1.9,1.3)},children:`Show the confirmation screen to the cashier.`})]}):k===`paid`?(0,Q.jsxs)(`main`,{className:`cds-main cds-center cds-paid`,children:[(0,Q.jsxs)(`span`,{className:`cds-tickwrap`,style:{width:V(3,8.5,6.2),height:V(3,8.5,6.2)},"aria-hidden":!0,children:[(0,Q.jsx)(`span`,{className:`cds-ripple`}),Array.from({length:10},(e,t)=>(0,Q.jsx)(`span`,{className:`cds-spark`,style:{"--a":`${t*36+8}deg`,"--cds-spark":t%2?`var(--cds-flame)`:`#feb700`}},t)),(0,Q.jsxs)(`svg`,{className:`cds-tick`,viewBox:`0 0 64 64`,children:[(0,Q.jsx)(`circle`,{cx:`32`,cy:`32`,r:`30`}),(0,Q.jsx)(`path`,{d:`M19 33 l9 9 l17 -19`})]})]}),(0,Q.jsx)(`div`,{className:`cds-thanks`,style:{fontSize:V(1.6,4.6,3.3)},children:n.thanks}),(0,Q.jsxs)(`div`,{className:`cds-receipt`,children:[(0,Q.jsxs)(`div`,{className:`cds-paid-row`,children:[(0,Q.jsx)(`span`,{className:`cds-paid-lbl`,style:{fontSize:V(.75,1.9,1.35)},children:`Paid`}),(0,Q.jsx)(`span`,{className:`cds-paid-val`,style:{fontSize:V(1.3,3.6,2.6)},children:t((y=e==null?void 0:e.paid_total_cents)==null?0:y,O)})]}),n.show_change&&((b=e==null?void 0:e.change_cents)==null?0:b)>0&&(0,Q.jsxs)(`div`,{className:`cds-paid-row cds-change`,children:[(0,Q.jsx)(`span`,{className:`cds-paid-lbl`,style:{fontSize:V(.75,1.9,1.35)},children:`Change`}),(0,Q.jsx)(`span`,{className:`cds-paid-val`,style:{fontSize:V(1.3,3.6,2.6)},children:(0,Q.jsx)(`span`,{className:`cds-change-pill`,children:t(e.change_cents,O)})})]})]}),((x=e==null?void 0:e.ready_in_min)==null?0:x)>0&&(0,Q.jsxs)(`div`,{className:`cds-ready`,style:{fontSize:V(.85,2.2,1.6)},children:[`Ready by `,(0,Q.jsx)(`b`,{children:o(e.ready_in_min)})]}),n.ask_csat&&c&&(0,Q.jsx)(`div`,{className:`cds-csat`,children:l?(0,Q.jsx)(`div`,{className:`cds-csat-thanks`,style:{fontSize:V(.85,2.2,1.5)},children:u>=4&&n.review_url?(0,Q.jsxs)(`div`,{className:`cds-review`,children:[(0,Q.jsx)(`div`,{children:`Thank you! Would you tell others too?`}),(0,Q.jsx)(`div`,{className:`cds-qr cds-review-qr`,dangerouslySetInnerHTML:{__html:i(n.review_url,4)}}),(0,Q.jsx)(`div`,{className:`cds-review-how`,children:`Scan to leave us a Google review`})]}):u>0&&u<=2?`Sorry about that. Please tell the cashier, we want to put it right.`:`Thank you for telling us.`}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`div`,{className:`cds-csat-q`,style:{fontSize:V(.8,2,1.4)},children:`How was it?`}),(0,Q.jsx)(`div`,{className:`cds-csat-row`,children:at.map(e=>(0,Q.jsx)(`button`,{type:`button`,className:`cds-csat-btn`,style:{fontSize:V(1.1,3,2.2)},"aria-label":e.label,onClick:()=>c==null?void 0:c(e.score),children:e.glyph},e.score))})]})}),(0,Q.jsx)(`div`,{className:`cds-hint`,style:{fontSize:V(.85,2.2,1.5)},children:`Please come again`})]}):!e||A.length===0?(0,Q.jsxs)(`main`,{className:`cds-main cds-center`,children:[!d&&(0,Q.jsx)(lt,{logo:(S=n.shop_logo)==null?``:S,size:Math.max(36,Math.min(180,13*R*B)),className:`cds-mark`}),(0,Q.jsx)(`div`,{className:`cds-welcome`,style:{fontSize:V(1.5,5,3.4)},children:n.welcome}),n.promo&&(0,Q.jsx)(`div`,{className:`cds-promo`,style:{fontSize:V(.85,2.3,1.6)},children:n.promo}),n.join_url&&(0,Q.jsxs)(`div`,{className:`cds-join`,children:[(0,Q.jsx)(`div`,{className:`cds-qr cds-join-qr`,dangerouslySetInnerHTML:{__html:i(n.join_url,4)}}),(0,Q.jsxs)(`div`,{className:`cds-join-text`,style:{fontSize:V(.7,1.7,1.2)},children:[`Scan for your `,(0,Q.jsx)(`b`,{children:`loyalty card`})]})]})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`main`,{className:`cds-main cds-list`,ref:a,children:[(0,Q.jsx)(`div`,{className:`cds-state cds-order-title`,style:{fontSize:V(.6,1.5,1)},children:`Your order`}),n.show_items?(0,Q.jsx)(`div`,{className:`cds-lines`,children:A.map((e,n)=>(0,Q.jsxs)(`div`,{className:`cds-line`,style:{fontSize:V(.95,2.7,2)},children:[(0,Q.jsxs)(`span`,{className:`cds-line-l`,children:[(0,Q.jsx)(`span`,{className:`cds-qty${e.quantity>9?` cds-qty-2`:``}`,children:e.quantity},e.quantity),(0,Q.jsxs)(`span`,{className:`cds-item`,children:[e.name,e.variant_label?(0,Q.jsxs)(`span`,{className:`cds-variant`,children:[` · `,e.variant_label]}):``,e.addon_label?(0,Q.jsxs)(`span`,{className:`cds-mod cds-mod-add`,style:{fontSize:V(.82,2.2,1.6)},children:[`+ `,e.addon_label]}):null,e.notes?(0,Q.jsx)(`span`,{className:`cds-mod cds-mod-note`,style:{fontSize:V(.82,2.2,1.6)},children:e.notes}):null]})]}),(0,Q.jsx)(`span`,{className:`cds-line-r`,children:t(T(e.price_cents,e.quantity),O)})]},n))}):(0,Q.jsxs)(`div`,{className:`cds-center cds-nolines`,style:{fontSize:V(1.1,3.2,2.2)},children:[A.reduce((e,t)=>e+t.quantity,0),` item`,A.reduce((e,t)=>e+t.quantity,0)===1?``:`s`]})]}),(0,Q.jsxs)(`footer`,{className:`cds-foot`,children:[n.show_subtotal&&(0,Q.jsxs)(`div`,{className:`cds-sub`,style:{fontSize:V(.75,1.9,1.3)},children:[(0,Q.jsx)(`span`,{children:`Subtotal`}),(0,Q.jsx)(`span`,{children:t(e.subtotal_cents,O)})]}),n.show_discount&&e.discount_cents>0&&(0,Q.jsxs)(`div`,{className:`cds-sub cds-disc`,style:{fontSize:V(.75,1.9,1.3)},children:[(0,Q.jsx)(`span`,{children:`Discount`}),(0,Q.jsxs)(`span`,{children:[`−`,t(e.discount_cents,O)]})]}),((w=e.service_charge_cents)==null?0:w)>0&&(0,Q.jsxs)(`div`,{className:`cds-sub`,style:{fontSize:V(.75,1.9,1.3)},children:[(0,Q.jsx)(`span`,{children:e.service_charge_label||`Service charge`}),(0,Q.jsx)(`span`,{children:t(e.service_charge_cents,O)})]}),((te=e.tax_cents)==null?0:te)>0&&(0,Q.jsxs)(`div`,{className:`cds-sub`,style:{fontSize:V(.75,1.9,1.3)},children:[(0,Q.jsx)(`span`,{children:e.tax_label||`Tax`}),(0,Q.jsx)(`span`,{children:t(e.tax_cents,O)})]}),(0,Q.jsxs)(`div`,{className:`cds-total${s===`live`?``:` cds-total-unsure`}`,children:[(0,Q.jsxs)(`span`,{className:`cds-total-lbl`,style:{fontSize:V(.95,2.6,1.8)},children:[`Total`,(0,Q.jsx)(`span`,{className:`cds-count`,children:(()=>{let e=A.reduce((e,t)=>e+t.quantity,0);return`${e} item${e===1?``:`s`}`})()})]}),(0,Q.jsx)(`span`,{className:`cds-total-val`,style:{fontSize:V(2.2,8,5.6)},children:t(e.total_cents,O)},e.total_cents)]}),((ne=e.stamps_required)==null?0:ne)>0&&e.stamps!=null&&(0,Q.jsxs)(`div`,{className:`cds-stamps`,style:{fontSize:V(.7,1.8,1.2)},children:[(0,Q.jsx)(`span`,{className:`cds-stamp-dots`,"aria-hidden":!0,children:Array.from({length:Math.min(12,e.stamps_required)},(t,n)=>{var r;return(0,Q.jsx)(`span`,{className:n<((r=e.stamps)==null?0:r)?`cds-dot cds-dot-on`:`cds-dot`},n)})}),(0,Q.jsx)(`span`,{children:((re=e.stamps)==null?0:re)>=e.stamps_required?`A free one is ready for you`:`${e.stamps} of ${e.stamps_required} stamps`})]}),D(s)&&(0,Q.jsx)(`div`,{className:`cds-link-note`,style:{fontSize:V(.6,1.5,1.05)},children:D(s)})]})]})]})}var _t=`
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
`;function vt({config:e,moment:t=`cart`}){let r=t===`idle`?{items:[],subtotal_cents:0,discount_cents:0,total_cents:0,currency:`₱`,restaurant:``}:t===`paid`?{mode:`paid`,items:[],subtotal_cents:0,discount_cents:0,total_cents:0,currency:`₱`,restaurant:``,paid_total_cents:3e4,change_cents:5e3}:{items:n()===`pharmacy`?[{name:`Biogesic 500 mg Tablet`,quantity:2,price_cents:9e3,variant_label:`Banig of 10`},{name:`Vitamin C 500 mg`,quantity:1,price_cents:7e3,variant_label:null}]:n()===`retail`?[{name:`Notebook, 80 leaves`,quantity:2,price_cents:9e3,variant_label:`Pack of 3`},{name:`Ballpen, black`,quantity:1,price_cents:7e3,variant_label:null}]:[{name:`Cafe Latte`,quantity:2,price_cents:9e3,variant_label:`Large`},{name:`Banana Bread`,quantity:1,price_cents:7e3,variant_label:null}],subtotal_cents:25e3,discount_cents:2500,total_cents:22500,currency:`₱`,restaurant:``};return(0,Q.jsx)(gt,{d:r,cfg:e,fallbackName:`Your Shop`})}export{vt as CustomerScreenPreview,dt as default};