/*! Ember POS (c) 2026 EMBER POS COMPUTER SOFTWARE STORE. All rights reserved. Copying, reverse engineering or reuse of this code is not allowed: https://emberpos.net/terms.html [EMBERPOS-7Q3K-1843] */
import{t as e}from"./jsx-runtime-LKYXHABd.js";import{a as t}from"./format-D_csSU06.js";import{B as n,H as r,Hi as i,Hn as a,K as o,L as s,Ri as c,V as l,Vi as u,et as d,q as f,si as p,u as m}from"./poll-D9FjJixP.js";import{eo as h}from"./index.web-BUTcsR0-.js";var g=e();function _({address:e,shopLat:t,shopLng:n,moved:r=!1,className:i=``}){let a=l(e,t,n,r);return a?a.warn?(0,g.jsx)(`span`,{className:`block text-xs text-amber-300 font-semibold ${i}`,children:a.text}):(0,g.jsx)(`span`,{className:`block text-xs text-white/50 ${i}`,children:a.text}):null}var v=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`);function y(e,n,r,a){let o=new c(n);o.align(`center`).bold(!0).size(2).line(`DELIVERY`).size(1),o.line(e.shopName||``).bold(!1),e.shopPhone&&o.line(e.shopPhone),o.align(`left`).rule(),o.pair(`Order`,e.pickupLabel&&e.pickupLabel!==e.orderNumber?`${e.pickupLabel} (${e.orderNumber})`:e.orderNumber),o.pair(`Date`,e.at.toLocaleString()),e.deliverAt&&o.pair(`Deliver at`,e.deliverAt),e.riderName&&o.pair(`Rider`,e.riderName),o.rule(),o.bold(!0).line(`DELIVER TO`).bold(!1),e.customerName&&o.line(e.customerName),e.customerPhone&&o.line(e.customerPhone);for(let t of String(e.address??``).split(/\n+/))t.trim()&&o.line(t.trim());if(e.pinMoved)for(let e of i(s,o.cols))o.line(e);e.notes&&(o.line(``),o.line(`Note: `+e.notes)),o.rule();for(let t of e.items){o.line(`${t.quantity}x ${t.name}${t.variant?`, `+t.variant:``}`);for(let e of t.extras??[])for(let t of i(e,Math.max(8,o.cols-2)))o.line(`  `+t)}if(o.rule(),e.collect){o.bold(!0).size(2).line(`COLLECT`).line(t(e.collectCents,r)).size(1).bold(!1);for(let t of i(b(e,r),o.cols))o.line(t)}else o.bold(!0).size(2).line(`PAID`).size(1).bold(!1),o.line(`Paid already, collect NOTHING`);return o.line(``),o.line(u(`Received by`,o.cols)),o.finish(a),o.base64()}function b(e,n){return e.collectCents<e.totalCents?`Part paid, order total ${t(e.totalCents,n)}`:`Cash on delivery`}function x(e,n){let r=(e,t)=>`<div class="row"><span>${v(e)}</span><span>${v(t)}</span></div>`;return`<!doctype html><html><head><meta charset="utf-8">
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
    ${r(`Order`,e.pickupLabel&&e.pickupLabel!==e.orderNumber?`${e.pickupLabel} (${e.orderNumber})`:e.orderNumber)}
    ${r(`Date`,e.at.toLocaleString())}
    ${e.deliverAt?r(`Deliver at`,e.deliverAt):``}
    ${e.riderName?r(`Rider`,e.riderName):``}
    <hr/>
    <div><b>DELIVER TO</b></div>
    <div class="addr">${e.customerName?v(e.customerName)+`<br/>`:``}${e.customerPhone?v(e.customerPhone)+`<br/>`:``}${v(e.address??``).replace(/\n/g,`<br/>`)}</div>
    ${e.pinMoved?`<div style="margin-top:6px;font-weight:bold">${v(s)}</div>`:``}
    ${e.notes?`<div style="margin-top:6px">Note: ${v(e.notes)}</div>`:``}
    <hr/>
    ${e.items.map(e=>`<div>${v(e.quantity)}× ${v(e.name)}${e.variant?`, `+v(e.variant):``}</div>`+(e.extras??[]).map(e=>`<div style="padding-left:14px;font-size:11px">${v(e)}</div>`).join(``)).join(``)}
    <hr/>
    ${e.collect?`<div class="big">COLLECT ${v(t(e.collectCents,n))}</div><div class="sub">${v(b(e,n))}</div>`:`<div class="big">PAID</div><div class="sub">Paid already, collect nothing</div>`}
    <div class="sign">Received by: ______________________</div>
  </body></html>`}function S(e){let t=h(e);return{orderNumber:e.order_number,pickupLabel:e.pickup_label??null,at:e.created_at?new Date(e.created_at):new Date,customerName:e.customer_note||e.customer_name||null,customerPhone:e.customer_phone||e.customer_contact_phone||null,address:e.delivery_address??null,items:(e.items??[]).filter(e=>!m(e)).map(e=>{let t={quantity:e.quantity,name:e.name_snapshot,variant:e.variant_label??null},n=[e.meal_choices?.length?`> `+p(e.meal_choices):``,e.modifier_ids?.length?`+ `+r(e.modifier_ids):``,e.notes?`Note: `+String(e.notes):``].filter(e=>e&&e!==`+ `&&e!==`> `);return n.length&&(t.extras=n),t}),totalCents:(e.total_cents??0)+Math.max(0,e.tip_cents??0),collectCents:t,collect:t>0,riderName:e.rider_name??null,notes:e.notes??null,pinMoved:n(e.delivery_address,e.delivery_pin_moved),deliverAt:a(e)?.label??null}}async function C(e){let t=await window.ember.settings.getAll(),n={...e,shopName:t.restaurant_name??``,shopPhone:t.shop_phone??null},r=t.currency_symbol||`P`,i=f(t,`receipt`);if(i){await o(i.address,y(n,i.widthMm,r,d(i)));return}let a=await window.ember.printing.printHtml(x(n,r),`receipt`);if(a&&a.ok===!1)throw Error(a.error??`check the printer in Settings`)}export{S as n,_ as r,C as t};