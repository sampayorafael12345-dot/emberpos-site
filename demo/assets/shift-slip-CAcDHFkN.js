/*! Ember POS (c) 2026 EMBER POS COMPUTER SOFTWARE STORE. All rights reserved. Copying, reverse engineering or reuse of this code is not allowed: https://emberpos.net/terms.html [EMBERPOS-7Q3K-1843] */
import{at as e,ht as t}from"./csv-import-B0kg4gbL.js";import{An as n,Qa as r,kn as i,to as a}from"./till-lines-CdFRY3CG.js";var o=e=>e?new Date(t(e)).toLocaleString():`-`;async function s(e,t){var r;let a=t.currency_symbol||`P`,o=n(t,`receipt`);if(o){await i(o.address,c(e,o.widthMm,a));return}let s=await window.ember.printing.printHtml(l(e,a),`receipt`);if(s&&s.ok===!1)throw Error((r=s.error)==null?`check the printer in Settings`:r)}function c(t,n,i){var s,c,l,u,d,f,p;let m=new r(n),h=t=>e(t,i);if(m.align(`center`).bold(!0).size(2).line(`SHIFT REPORT`).size(1),m.line(t.shopName||``).bold(!1),m.line(`Shift #${t.shiftId}`),m.align(`left`).rule(),m.pair(`Opened`,o(t.openedAt)),t.openedBy&&m.pair(`Opened by`,t.openedBy),m.pair(`Closed`,o(t.closedAt)),t.closedBy&&m.pair(`Closed by`,t.closedBy),m.rule(),m.pair(`Starting cash`,h(t.startingCents)),m.pair(`Cash sales`,h(t.cashSalesCents)),t.payInCents&&m.pair(`Pay-ins`,`+${h(t.payInCents)}`),t.payOutCents&&m.pair(`Pay-outs`,`-${h(t.payOutCents)}`),t.cashRefundsCents&&m.pair(`Cash refunds`,`-${h(t.cashRefundsCents)}`),t.movements.length){m.rule();for(let e of t.movements)m.pair(`  ${e.kind===`out`?`-`:`+`} ${e.reason||`no reason`}`,h(e.amount_cents))}if(m.rule(`=`),m.bold(!0).pair(`EXPECTED`,h(t.expectedCents)),m.pair(`COUNTED`,h(t.countedCents)).bold(!1),m.pair(`VARIANCE`,`${t.varianceCents>=0?`+`:``}${h(t.varianceCents)}`),t.leftInDrawerCents&&(m.rule(),m.pair(`Left in drawer`,h(t.leftInDrawerCents)),m.bold(!0).pair(`HANDED OVER`,h(t.countedCents-t.leftInDrawerCents)).bold(!1)),m.rule(`=`),(s=t.methods)!=null&&s.length){m.line(`PAID BY CARD, WALLET:`);for(let e of t.methods)m.pair(`  ${e.name}`,h(e.cents));m.rule()}if(((c=t.paymentFeesCents)==null?0:c)>0&&(m.pair(`Payment fees (your cost)`,h(t.paymentFeesCents)),m.rule()),((l=t.discountCount)==null?0:l)+((u=t.voidCount)==null?0:u)+((d=t.refundCount)==null?0:d)>0||t.discountCount!=null){var g,_,v,y,b,x;m.line(`CHECK VS ATTACHED SLIPS:`),m.pair(`Discounts (${(g=t.discountCount)==null?0:g})`,`-`+h((_=t.discountCents)==null?0:_)),m.pair(`Voids (${(v=t.voidCount)==null?0:v})`,h((y=t.voidCents)==null?0:y)),m.pair(`Refunds (${(b=t.refundCount)==null?0:b})`,`-`+h((x=t.refundCents)==null?0:x)),m.rule()}if(((f=t.customCount)==null?0:f)>0||((p=t.noSaleCount)==null?0:p)>0){var S;m.line(`FOR THE OWNER TO LOOK OVER:`),t.customCount&&m.pair(`Custom items (${t.customCount})`,h((S=t.customCents)==null?0:S)),t.noSaleCount&&m.pair(`Drawer opened, no sale`,String(t.noSaleCount)),m.rule()}return t.notes&&(m.line(`Notes:`),m.line(t.notes),m.rule()),m.line(``),m.line(a(`Counted by`,m.cols)),m.line(``),m.line(a(`Received by`,m.cols)),m.line(``),m.align(`center`).line(new Date().toLocaleString()),m.cut(),m.base64()}function l(t,n){var r,i,a,s,c,l,u,d,f,p;let m=e=>String(e==null?``:e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),h=t=>m(e(t,n)),g=(e,t,n=``)=>`<div class="row ${n}"><span>${m(e)}</span><span>${t}</span></div>`;return`<!doctype html><html><head><meta charset="utf-8">
    <title>Shift #${t.shiftId}</title>
    <style>
      body{font-family:ui-monospace,'Segoe UI',Roboto,sans-serif;padding:16px;max-width:340px;font-size:12px}
      h1{text-align:center;font-size:15px;margin:0}
      .sub{text-align:center;font-size:11px;color:#555;margin-bottom:6px}
      hr{border:0;border-top:1px dashed #888;margin:9px 0}
      .row{display:flex;justify-content:space-between;margin:2px 0;gap:10px}
      .row span:last-child{white-space:nowrap}
      .tot{font-weight:bold;font-size:13px}
      .mv{color:#555;font-size:11px;padding-left:8px}
      .sign{margin-top:18px;font-size:11px}
    </style></head><body>
    <h1>SHIFT REPORT</h1>
    <div class="sub">${m(t.shopName)} · Shift #${t.shiftId}</div>
    <hr/>
    ${g(`Opened`,m(o(t.openedAt)))}
    ${t.openedBy?g(`Opened by`,m(t.openedBy)):``}
    ${g(`Closed`,m(o(t.closedAt)))}
    ${t.closedBy?g(`Closed by`,m(t.closedBy)):``}
    <hr/>
    ${g(`Starting cash`,h(t.startingCents))}
    ${g(`Cash sales`,h(t.cashSalesCents))}
    ${t.payInCents?g(`Pay-ins`,`+`+h(t.payInCents)):``}
    ${t.payOutCents?g(`Pay-outs`,`-`+h(t.payOutCents)):``}
    ${t.cashRefundsCents?g(`Cash refunds`,`-`+h(t.cashRefundsCents)):``}
    ${t.movements.length?`<hr/>`+t.movements.map(e=>`<div class="row mv"><span>${e.kind===`out`?`−`:`+`} ${m(e.reason||`no reason`)}</span><span>${h(e.amount_cents)}</span></div>`).join(``):``}
    <hr/>
    ${g(`EXPECTED`,h(t.expectedCents),`tot`)}
    ${g(`COUNTED`,h(t.countedCents),`tot`)}
    ${g(`VARIANCE`,(t.varianceCents>=0?`+`:``)+h(t.varianceCents),`tot`)}
    ${t.leftInDrawerCents?`<hr/>`+g(`Left in drawer`,h(t.leftInDrawerCents))+g(`HANDED OVER`,h(t.countedCents-t.leftInDrawerCents),`tot`):``}
    <hr/>
    ${(r=t.methods)!=null&&r.length?`<div>Paid by card, wallet:</div>`+t.methods.map(e=>g(e.name,h(e.cents))).join(``)+`<hr/>`:``}
    ${((i=t.paymentFeesCents)==null?0:i)>0?g(`Payment fees (your cost)`,h(t.paymentFeesCents))+`<hr/>`:``}
    ${t.discountCount==null?``:`<div>Check vs attached slips:</div>`+g(`Discounts (${t.discountCount})`,`− `+h((a=t.discountCents)==null?0:a))+g(`Voids (${(s=t.voidCount)==null?0:s})`,h((c=t.voidCents)==null?0:c))+g(`Refunds (${(l=t.refundCount)==null?0:l})`,`− `+h((u=t.refundCents)==null?0:u))+`<hr/>`}
    ${((d=t.customCount)==null?0:d)>0||((f=t.noSaleCount)==null?0:f)>0?`<div>For the owner to look over:</div>`+(t.customCount?g(`Custom items (${t.customCount})`,h((p=t.customCents)==null?0:p)):``)+(t.noSaleCount?g(`Drawer opened, no sale`,String(t.noSaleCount)):``)+`<hr/>`:``}
    ${t.notes?`<div>Notes: ${m(t.notes)}</div><hr/>`:``}
    <div class="sign">Counted by: ______________________</div>
    <div class="sign">Received by: _____________________</div>
    <hr/>
    <div class="sub">Printed ${m(new Date().toLocaleString())}</div>
  </body></html>`}export{s as t};