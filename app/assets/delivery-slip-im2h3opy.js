/*! Ember POS (c) 2026 EMBER POS COMPUTER SOFTWARE STORE. All rights reserved. Copying, reverse engineering or reuse of this code is not allowed: https://emberpos.net/terms.html [EMBERPOS-7Q3K-1843] */
import{t as e}from"./jsx-runtime-LKYXHABd.js";import{$ as t,J as n,Ji as r,Jn as i,K as a,Q as o,U as s,Wi as c,l,ot as u,pi as d,q as f,qi as p}from"./online-order-2J0Pi59a.js";import{a as m}from"./format-D_csSU06.js";import{to as h}from"./index.web-ef32Q6-T.js";var g=e();function _({address:e,shopLat:t,shopLng:n,moved:r=!1,className:i=``}){let a=f(e,t,n,r);return a?a.warn?(0,g.jsx)(`span`,{className:`block text-xs text-amber-300 font-semibold ${i}`,children:a.text}):(0,g.jsx)(`span`,{className:`block text-xs text-white/50 ${i}`,children:a.text}):null}var v=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`);function y(e,t,n,i){let a=new c(t);a.align(`center`).bold(!0).size(2).line(`DELIVERY`).size(1),a.line(e.shopName||``).bold(!1),e.shopPhone&&a.line(e.shopPhone),a.align(`left`).rule(),a.pair(`Order`,e.pickupLabel&&e.pickupLabel!==e.orderNumber?`${e.pickupLabel} (${e.orderNumber})`:e.orderNumber),a.pair(`Date`,e.at.toLocaleString()),e.deliverAt&&a.pair(`Deliver at`,e.deliverAt),e.riderName&&a.pair(`Rider`,e.riderName),a.rule(),a.bold(!0).line(`DELIVER TO`).bold(!1),e.customerName&&a.line(e.customerName),e.customerPhone&&a.line(e.customerPhone);for(let t of String(e.address??``).split(/\n+/))t.trim()&&a.line(t.trim());if(e.pinMoved)for(let e of r(s,a.cols))a.line(e);e.notes&&(a.line(``),a.line(`Note: `+e.notes)),a.rule();for(let t of e.items){a.line(`${t.quantity}x ${t.name}${t.variant?`, `+t.variant:``}`);for(let e of t.extras??[])for(let t of r(e,Math.max(8,a.cols-2)))a.line(`  `+t)}if(a.rule(),e.collect){a.bold(!0).size(2).line(`COLLECT`).line(m(e.collectCents,n)).size(1).bold(!1);for(let t of r(b(e,n),a.cols))a.line(t)}else a.bold(!0).size(2).line(`PAID`).size(1).bold(!1),a.line(`Paid already, collect NOTHING`);return a.line(``),a.line(p(`Received by`,a.cols)),a.finish(i),a.base64()}function b(e,t){return e.collectCents<e.totalCents?`Part paid, order total ${m(e.totalCents,t)}`:`Cash on delivery`}function x(e,t){let n=(e,t)=>`<div class="row"><span>${v(e)}</span><span>${v(t)}</span></div>`;return`<!doctype html><html><head><meta charset="utf-8">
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
    ${e.pinMoved?`<div style="margin-top:6px;font-weight:bold">${v(s)}</div>`:``}
    ${e.notes?`<div style="margin-top:6px">Note: ${v(e.notes)}</div>`:``}
    <hr/>
    ${e.items.map(e=>`<div>${v(e.quantity)}× ${v(e.name)}${e.variant?`, `+v(e.variant):``}</div>`+(e.extras??[]).map(e=>`<div style="padding-left:14px;font-size:11px">${v(e)}</div>`).join(``)).join(``)}
    <hr/>
    ${e.collect?`<div class="big">COLLECT ${v(m(e.collectCents,t))}</div><div class="sub">${v(b(e,t))}</div>`:`<div class="big">PAID</div><div class="sub">Paid already, collect nothing</div>`}
    <div class="sign">Received by: ______________________</div>
  </body></html>`}function S(e){let t=h(e);return{orderNumber:e.order_number,pickupLabel:e.pickup_label??null,at:e.created_at?new Date(e.created_at):new Date,customerName:e.customer_note||e.customer_name||null,customerPhone:e.customer_phone||e.customer_contact_phone||null,address:e.delivery_address??null,items:(e.items??[]).filter(e=>!l(e)).map(e=>{let t={quantity:e.quantity,name:e.name_snapshot,variant:e.variant_label??null},r=[e.meal_choices?.length?`> `+d(e.meal_choices):``,e.modifier_ids?.length?`+ `+n(e.modifier_ids):``,e.notes?`Note: `+String(e.notes):``].filter(e=>e&&e!==`+ `&&e!==`> `);return r.length&&(t.extras=r),t}),totalCents:(e.total_cents??0)+Math.max(0,e.tip_cents??0),collectCents:t,collect:t>0,riderName:e.rider_name??null,notes:e.notes??null,pinMoved:a(e.delivery_address,e.delivery_pin_moved),deliverAt:i(e)?.label??null}}async function C(e){let n=await window.ember.settings.getAll(),r={...e,shopName:n.restaurant_name??``,shopPhone:n.shop_phone??null},i=n.currency_symbol||`P`,a=t(n,`receipt`);if(a){await o(a.address,y(r,a.widthMm,i,u(a)));return}let s=await window.ember.printing.printHtml(x(r,i),`receipt`);if(s&&s.ok===!1)throw Error(s.error??`check the printer in Settings`)}export{S as n,_ as r,C as t};