/*! Ember POS (c) 2026 EMBER POS COMPUTER SOFTWARE STORE. All rights reserved. Copying, reverse engineering or reuse of this code is not allowed: https://emberpos.net/terms.html [EMBERPOS-7Q3K-1843] */
import{t as e}from"./jsx-runtime-LKYXHABd.js";import{Dr as t,Fa as n,Ia as r,Ma as i,at as a,d as o,dt as s,ea as c,it as l,ot as u,tt as d,ut as f,vt as p}from"./online-order-CPABl-Ca.js";import{a as m}from"./format-CINH603O.js";import{Ms as h}from"./index.web-z7RwT3xb.js";var g=e();function _({address:e,shopLat:t,shopLng:n,moved:r=!1,className:i=``}){let o=a(e,t,n,r);return o?o.warn?(0,g.jsx)(`span`,{className:`block text-xs text-amber-300 font-semibold ${i}`,children:o.text}):(0,g.jsx)(`span`,{className:`block text-xs text-white/50 ${i}`,children:o.text}):null}var v=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`);function y(e,t,a,o){let s=new i(t);s.align(`center`).bold(!0).size(2).line(`DELIVERY`).size(1),s.line(e.shopName||``).bold(!1),e.shopPhone&&s.line(e.shopPhone),s.align(`left`).rule(),s.pair(`Order`,e.pickupLabel&&e.pickupLabel!==e.orderNumber?`${e.pickupLabel} (${e.orderNumber})`:e.orderNumber),s.pair(`Date`,e.at.toLocaleString()),e.deliverAt&&s.pair(`Deliver at`,e.deliverAt),e.riderName&&s.pair(`Rider`,e.riderName),s.rule(),s.bold(!0).line(`DELIVER TO`).bold(!1),e.customerName&&s.line(e.customerName),e.customerPhone&&s.line(e.customerPhone);for(let t of String(e.address??``).split(/\n+/))t.trim()&&s.line(t.trim());if(e.pinMoved)for(let e of r(d,s.cols))s.line(e);e.notes&&(s.line(``),s.line(`Note: `+e.notes)),s.rule();for(let t of e.items){s.line(`${t.quantity}x ${t.name}${t.variant?`, `+t.variant:``}`);for(let e of t.extras??[])for(let t of r(e,Math.max(8,s.cols-2)))s.line(`  `+t)}if(s.rule(),e.collect){s.bold(!0).size(2).line(`COLLECT`).line(m(e.collectCents,a)).size(1).bold(!1);for(let t of r(b(e,a),s.cols))s.line(t)}else s.bold(!0).size(2).line(`PAID`).size(1).bold(!1),s.line(`Paid already, collect NOTHING`);return s.line(``),s.line(n(`Received by`,s.cols)),s.finish(o),s.base64()}function b(e,t){return e.collectCents<e.totalCents?`Part paid, order total ${m(e.totalCents,t)}`:`Cash on delivery`}function x(e,t){let n=(e,t)=>`<div class="row"><span>${v(e)}</span><span>${v(t)}</span></div>`;return`<!doctype html><html><head><meta charset="utf-8">
    <title>Delivery ${v(e.orderNumber)}</title>
    <style>
      body{font-family:ui-monospace,'Segoe UI',Roboto,sans-serif;padding:16px;max-width:340px;font-size:12px}
      h1{text-align:center;font-size:16px;margin:0}
      .sub{text-align:center;font-size:11px;color:#555;margin-bottom:6px}
      hr{border:0;border-top:1px dashed #888;margin:9px 0}
      .row{display:flex;justify-content:space-between;margin:2px 0;gap:10px}
      .big{font-weight:bold;font-size:17px;text-align:center;margin:6px 0}
      .addr{font-size:13px;line-height:1.45}
      .sign{margin-top:16px;font-size:11px}
    </style></head><body>
    <h1>DELIVERY</h1>
    <div class="sub">${v(e.shopName)}${e.shopPhone?` - `+v(e.shopPhone):``}</div>
    <hr/>
    ${n(`Order`,e.pickupLabel&&e.pickupLabel!==e.orderNumber?`${e.pickupLabel} (${e.orderNumber})`:e.orderNumber)}
    ${n(`Date`,e.at.toLocaleString())}
    ${e.deliverAt?n(`Deliver at`,e.deliverAt):``}
    ${e.riderName?n(`Rider`,e.riderName):``}
    <hr/>
    <div><b>DELIVER TO</b></div>
    <div class="addr">${e.customerName?v(e.customerName)+`<br/>`:``}${e.customerPhone?v(e.customerPhone)+`<br/>`:``}${v(e.address??``).replace(/\n/g,`<br/>`)}</div>
    ${e.pinMoved?`<div style="margin-top:6px;font-weight:bold">${v(d)}</div>`:``}
    ${e.notes?`<div style="margin-top:6px">Note: ${v(e.notes)}</div>`:``}
    <hr/>
    ${e.items.map(e=>`<div>${v(e.quantity)}× ${v(e.name)}${e.variant?`, `+v(e.variant):``}</div>`+(e.extras??[]).map(e=>`<div style="padding-left:14px;font-size:11px">${v(e)}</div>`).join(``)).join(``)}
    <hr/>
    ${e.collect?`<div class="big">COLLECT ${v(m(e.collectCents,t))}</div><div class="sub">${v(b(e,t))}</div>`:`<div class="big">PAID</div><div class="sub">Paid already, collect nothing</div>`}
    <div class="sign">Received by: ______________________</div>
  </body></html>`}function S(e){let n=h(e);return{orderNumber:e.order_number,pickupLabel:e.pickup_label??null,at:e.created_at?new Date(e.created_at):new Date,customerName:e.customer_note||e.customer_name||null,customerPhone:e.customer_phone||e.customer_contact_phone||null,address:e.delivery_address??null,items:(e.items??[]).filter(e=>!o(e)).map(e=>{let t={quantity:e.quantity,name:e.name_snapshot,variant:e.variant_label??null},n=[e.meal_choices?.length?`> `+c(e.meal_choices):``,e.modifier_ids?.length?`+ `+u(e.modifier_ids):``,e.notes?`Note: `+String(e.notes):``].filter(e=>e&&e!==`+ `&&e!==`> `);return n.length&&(t.extras=n),t}),totalCents:(e.total_cents??0)+Math.max(0,e.tip_cents??0),collectCents:n,collect:n>0,riderName:e.rider_name??null,notes:e.notes??null,pinMoved:l(e.delivery_address,e.delivery_pin_moved),deliverAt:t(e)?.label??null}}async function C(e){let t=await window.ember.settings.getAll(),n={...e,shopName:t.restaurant_name??``,shopPhone:t.shop_phone??null},r=t.currency_symbol||`P`,i=s(t,`receipt`);if(i){await f(i.address,y(n,i.widthMm,r,p(i)));return}let a=await window.ember.printing.printHtml(x(n,r),`receipt`);if(a&&a.ok===!1)throw Error(a.error??`check the printer in Settings`)}export{S as n,_ as r,C as t};