import{t as e}from"./jsx-runtime-C3cWAN_r.js";import{a as t}from"./format-D_csSU06.js";import{Oi as n,Q as r,T as i,Ti as a,Yr as o,Zn as s,ct as c,ht as l,ki as u,nt as d,rt as f,st as p,tt as m}from"./pull-to-refresh-o_iEbHim.js";import{pa as h}from"./index.web-DPKcPGf6.js";var g=e();function _({address:e,shopLat:t,shopLng:n,moved:r=!1,className:i=``}){let a=d(e,t,n,r);return a?a.warn?(0,g.jsx)(`span`,{className:`block text-xs text-amber-300 font-semibold ${i}`,children:a.text}):(0,g.jsx)(`span`,{className:`block text-xs text-white/50 ${i}`,children:a.text}):null}var v=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`);function y(e,i,o,s){let c=new a(i);c.align(`center`).bold(!0).size(2).line(`DELIVERY`).size(1),c.line(e.shopName||``).bold(!1),e.shopPhone&&c.line(e.shopPhone),c.align(`left`).rule(),c.pair(`Order`,e.pickupLabel&&e.pickupLabel!==e.orderNumber?`${e.pickupLabel} (${e.orderNumber})`:e.orderNumber),c.pair(`Date`,e.at.toLocaleString()),e.deliverAt&&c.pair(`Deliver at`,e.deliverAt),e.riderName&&c.pair(`Rider`,e.riderName),c.rule(),c.bold(!0).line(`DELIVER TO`).bold(!1),e.customerName&&c.line(e.customerName),e.customerPhone&&c.line(e.customerPhone);for(let t of String(e.address??``).split(/\n+/))t.trim()&&c.line(t.trim());if(e.pinMoved)for(let e of u(r,c.cols))c.line(e);e.notes&&(c.line(``),c.line(`Note: `+e.notes)),c.rule();for(let t of e.items){c.line(`${t.quantity}x ${t.name}${t.variant?`, `+t.variant:``}`);for(let e of t.extras??[])for(let t of u(e,Math.max(8,c.cols-2)))c.line(`  `+t)}if(c.rule(),e.collect){c.bold(!0).size(2).line(`COLLECT`).line(t(e.collectCents,o)).size(1).bold(!1);for(let t of u(b(e,o),c.cols))c.line(t)}else c.bold(!0).size(2).line(`PAID`).size(1).bold(!1),c.line(`Paid already, collect NOTHING`);return c.line(``),c.line(n(`Received by`,c.cols)),c.finish(s),c.base64()}function b(e,n){return e.collectCents<e.totalCents?`Part paid, order total ${t(e.totalCents,n)}`:`Cash on delivery`}function x(e,n){let i=(e,t)=>`<div class="row"><span>${v(e)}</span><span>${v(t)}</span></div>`;return`<!doctype html><html><head><meta charset="utf-8">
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
    ${i(`Order`,e.pickupLabel&&e.pickupLabel!==e.orderNumber?`${e.pickupLabel} (${e.orderNumber})`:e.orderNumber)}
    ${i(`Date`,e.at.toLocaleString())}
    ${e.deliverAt?i(`Deliver at`,e.deliverAt):``}
    ${e.riderName?i(`Rider`,e.riderName):``}
    <hr/>
    <div><b>DELIVER TO</b></div>
    <div class="addr">${e.customerName?v(e.customerName)+`<br/>`:``}${e.customerPhone?v(e.customerPhone)+`<br/>`:``}${v(e.address??``).replace(/\n/g,`<br/>`)}</div>
    ${e.pinMoved?`<div style="margin-top:6px;font-weight:bold">${v(r)}</div>`:``}
    ${e.notes?`<div style="margin-top:6px">Note: ${v(e.notes)}</div>`:``}
    <hr/>
    ${e.items.map(e=>`<div>${v(e.quantity)}× ${v(e.name)}${e.variant?`, `+v(e.variant):``}</div>`+(e.extras??[]).map(e=>`<div style="padding-left:14px;font-size:11px">${v(e)}</div>`).join(``)).join(``)}
    <hr/>
    ${e.collect?`<div class="big">COLLECT ${v(t(e.collectCents,n))}</div><div class="sub">${v(b(e,n))}</div>`:`<div class="big">PAID</div><div class="sub">Paid already, collect nothing</div>`}
    <div class="sign">Received by: ______________________</div>
  </body></html>`}function S(e){let t=h(e);return{orderNumber:e.order_number,pickupLabel:e.pickup_label??null,at:e.created_at?new Date(e.created_at):new Date,customerName:e.customer_note||e.customer_name||null,customerPhone:e.customer_phone||e.customer_contact_phone||null,address:e.delivery_address??null,items:(e.items??[]).filter(e=>!i(e)).map(e=>{let t={quantity:e.quantity,name:e.name_snapshot,variant:e.variant_label??null},n=[e.meal_choices?.length?`> `+o(e.meal_choices):``,e.modifier_ids?.length?`+ `+f(e.modifier_ids):``,e.notes?`Note: `+String(e.notes):``].filter(e=>e&&e!==`+ `&&e!==`> `);return n.length&&(t.extras=n),t}),totalCents:(e.total_cents??0)+Math.max(0,e.tip_cents??0),collectCents:t,collect:t>0,riderName:e.rider_name??null,notes:e.notes??null,pinMoved:m(e.delivery_address,e.delivery_pin_moved),deliverAt:s(e)?.label??null}}async function C(e){let t=await window.ember.settings.getAll(),n={...e,shopName:t.restaurant_name??``,shopPhone:t.shop_phone??null},r=t.currency_symbol||`P`,i=c(t,`receipt`);if(i){await p(i.address,y(n,i.widthMm,r,l(i)));return}let a=await window.ember.printing.printHtml(x(n,r),`receipt`);if(a&&a.ok===!1)throw Error(a.error??`check the printer in Settings`)}export{S as n,_ as r,C as t};