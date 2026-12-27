/*! Ember POS (c) 2026 EMBER POS COMPUTER SOFTWARE STORE. All rights reserved. Copying, reverse engineering or reuse of this code is not allowed: https://emberpos.net/terms.html [EMBERPOS-7Q3K-1843] */
import{a as e,h as t}from"./format-CINH603O.js";import{Fa as n,Ma as r,dt as i,ut as a}from"./online-order-BKZWBhvQ.js";var o=e=>`Could not load: ${e.join(`, `)}. Not on this paper.`,s=e=>e?new Date(t(e)).toLocaleString():`-`;async function c(e,t){let n=t.currency_symbol||`P`,r=i(t,`receipt`);if(r){await a(r.address,l(e,r.widthMm,n));return}let o=await window.ember.printing.printHtml(u(e,n),`receipt`);if(o&&o.ok===!1)throw Error(o.error??`check the printer in Settings`)}function l(t,i,a){let c=new r(i),l=t=>e(t,a);if(c.align(`center`).bold(!0).size(2).line(`SHIFT REPORT`).size(1),c.line(t.shopName||``).bold(!1),c.line(`Shift #${t.shiftId}`),c.align(`left`).rule(),c.pair(`Opened`,s(t.openedAt)),t.openedBy&&c.pair(`Opened by`,t.openedBy),c.pair(`Closed`,s(t.closedAt)),t.closedBy&&c.pair(`Closed by`,t.closedBy),c.rule(),c.pair(`Starting cash`,l(t.startingCents)),t.noBuildUp||c.pair(`Cash sales`,l(t.cashSalesCents)),t.payInCents&&c.pair(`Pay-ins`,`+${l(t.payInCents)}`),t.payOutCents&&c.pair(`Pay-outs`,`-${l(t.payOutCents)}`),t.cashRefundsCents&&c.pair(`Cash refunds`,`-${l(t.cashRefundsCents)}`),t.movements.length){c.rule();for(let e of t.movements)c.pair(`  ${e.kind===`out`?`-`:`+`} ${e.reason||`no reason`}`,l(e.amount_cents))}if(c.rule(`=`),c.bold(!0),t.noExpected||c.pair(`EXPECTED`,l(t.expectedCents)),c.pair(`COUNTED`,l(t.countedCents)).bold(!1),t.noExpected||c.pair(`VARIANCE`,`${t.varianceCents>=0?`+`:``}${l(t.varianceCents)}`),t.leftInDrawerCents&&(c.rule(),c.pair(`Left in drawer`,l(t.leftInDrawerCents)),c.bold(!0).pair(`HANDED OVER`,l(Math.max(0,t.countedCents-t.leftInDrawerCents))).bold(!1)),c.rule(`=`),t.methods?.length){c.line(`PAID BY CARD, WALLET:`);for(let e of t.methods)c.pair(`  ${e.name}`,l(e.cents));c.rule()}return(t.paymentFeesCents??0)>0&&(c.pair(`Payment fees (your cost)`,l(t.paymentFeesCents)),c.rule()),((t.discountCount??0)+(t.voidCount??0)+(t.refundCount??0)>0||t.discountCount!=null)&&(c.line(`CHECK VS ATTACHED SLIPS:`),c.pair(`Discounts (${t.discountCount??0})`,`-`+l(t.discountCents??0)),c.pair(`Voids (${t.voidCount??0})`,l(t.voidCents??0)),c.pair(`Refunds (${t.refundCount??0})`,`-`+l(t.refundCents??0)),c.rule()),((t.customCount??0)>0||(t.noSaleCount??0)>0)&&(c.line(`FOR THE OWNER TO LOOK OVER:`),t.customCount&&c.pair(`Custom items (${t.customCount})`,l(t.customCents??0)),t.noSaleCount&&c.pair(`Drawer opened, no sale`,String(t.noSaleCount)),c.rule()),t.notRead?.length&&(c.line(o(t.notRead)),c.rule()),t.notes&&(c.line(`Notes:`),c.line(t.notes),c.rule()),c.line(``),c.line(n(`Counted by`,c.cols)),c.line(``),c.line(n(`Received by`,c.cols)),c.line(``),c.align(`center`).line(new Date().toLocaleString()),c.cut(),c.base64()}function u(t,n,r=[],i=s){let a=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),c=t=>a(e(t,n)),l=(e,t,n=``)=>`<div class="row ${n}"><span>${a(e)}</span><span>${t}</span></div>`;return`<!doctype html><html><head><meta charset="utf-8">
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
    <div class="sub">${a(t.shopName)} · Shift #${t.shiftId}</div>
    <hr/>
    ${l(`Opened`,a(i(t.openedAt)))}
    ${t.openedBy?l(`Opened by`,a(t.openedBy)):``}
    ${l(`Closed`,a(i(t.closedAt)))}
    ${t.closedBy?l(`Closed by`,a(t.closedBy)):``}
    <hr/>
    ${l(`Starting cash`,c(t.startingCents))}
    ${t.noBuildUp?``:l(`Cash sales`,c(t.cashSalesCents))}
    ${t.payInCents?l(`Pay-ins`,`+`+c(t.payInCents)):``}
    ${t.payOutCents?l(`Pay-outs`,`-`+c(t.payOutCents)):``}
    ${t.cashRefundsCents?l(`Cash refunds`,`-`+c(t.cashRefundsCents)):``}
    ${t.movements.length?`<hr/>`+t.movements.map(e=>`<div class="row mv"><span>${e.kind===`out`?`−`:`+`} ${a(e.reason||`no reason`)}</span><span>${c(e.amount_cents)}</span></div>`).join(``):``}
    <hr/>
    ${t.noExpected?``:l(`EXPECTED`,c(t.expectedCents),`tot`)}
    ${l(`COUNTED`,c(t.countedCents),`tot`)}
    ${t.noExpected?``:l(`VARIANCE`,(t.varianceCents>=0?`+`:``)+c(t.varianceCents),`tot`)}
    ${t.leftInDrawerCents?`<hr/>`+l(`Left in drawer`,c(t.leftInDrawerCents))+l(`HANDED OVER`,c(Math.max(0,t.countedCents-t.leftInDrawerCents)),`tot`):``}
    <hr/>
    ${t.methods?.length?`<div>Paid by card, wallet:</div>`+t.methods.map(e=>l(e.name,c(e.cents))).join(``)+`<hr/>`:``}
    ${(t.paymentFeesCents??0)>0?l(`Payment fees (your cost)`,c(t.paymentFeesCents))+`<hr/>`:``}
    ${t.discountCount==null?``:`<div>Check vs attached slips:</div>`+l(`Discounts (${t.discountCount})`,`− `+c(t.discountCents??0))+l(`Voids (${t.voidCount??0})`,c(t.voidCents??0))+l(`Refunds (${t.refundCount??0})`,`− `+c(t.refundCents??0))+`<hr/>`}
    ${(t.customCount??0)>0||(t.noSaleCount??0)>0?`<div>For the owner to look over:</div>`+(t.customCount?l(`Custom items (${t.customCount})`,c(t.customCents??0)):``)+(t.noSaleCount?l(`Drawer opened, no sale`,String(t.noSaleCount)):``)+`<hr/>`:``}
    ${t.notRead?.length?`<div>${a(o(t.notRead))}</div><hr/>`:``}
    ${t.notes?`<div>Notes: ${a(t.notes)}</div><hr/>`:``}
    ${r.length?r.map(([e,t])=>l(e,a(t))).join(``)+`<hr/>`:``}<div class="sign">Counted by: ______________________</div>
    <div class="sign">Received by: _____________________</div>
    <hr/>
    <div class="sub">Printed ${a(i(new Date().toISOString()))}</div>
  </body></html>`}export{c as t};