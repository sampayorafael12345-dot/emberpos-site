/*! Ember POS (c) 2026 EMBER POS COMPUTER SOFTWARE STORE. All rights reserved. Copying, reverse engineering or reuse of this code is not allowed: https://emberpos.net/terms.html [EMBERPOS-7Q3K-1843] */
import{a as e,h as t}from"./format-D_csSU06.js";import{$ as n,Q as r,Wi as i,qi as a}from"./online-order-2J0Pi59a.js";var o=e=>e?new Date(t(e)).toLocaleString():`-`;async function s(e,t){let i=t.currency_symbol||`P`,a=n(t,`receipt`);if(a){await r(a.address,c(e,a.widthMm,i));return}let o=await window.ember.printing.printHtml(l(e,i),`receipt`);if(o&&o.ok===!1)throw Error(o.error??`check the printer in Settings`)}function c(t,n,r){let s=new i(n),c=t=>e(t,r);if(s.align(`center`).bold(!0).size(2).line(`SHIFT REPORT`).size(1),s.line(t.shopName||``).bold(!1),s.line(`Shift #${t.shiftId}`),s.align(`left`).rule(),s.pair(`Opened`,o(t.openedAt)),t.openedBy&&s.pair(`Opened by`,t.openedBy),s.pair(`Closed`,o(t.closedAt)),t.closedBy&&s.pair(`Closed by`,t.closedBy),s.rule(),s.pair(`Starting cash`,c(t.startingCents)),s.pair(`Cash sales`,c(t.cashSalesCents)),t.payInCents&&s.pair(`Pay-ins`,`+${c(t.payInCents)}`),t.payOutCents&&s.pair(`Pay-outs`,`-${c(t.payOutCents)}`),t.cashRefundsCents&&s.pair(`Cash refunds`,`-${c(t.cashRefundsCents)}`),t.movements.length){s.rule();for(let e of t.movements)s.pair(`  ${e.kind===`out`?`-`:`+`} ${e.reason||`no reason`}`,c(e.amount_cents))}if(s.rule(`=`),s.bold(!0).pair(`EXPECTED`,c(t.expectedCents)),s.pair(`COUNTED`,c(t.countedCents)).bold(!1),s.pair(`VARIANCE`,`${t.varianceCents>=0?`+`:``}${c(t.varianceCents)}`),t.leftInDrawerCents&&(s.rule(),s.pair(`Left in drawer`,c(t.leftInDrawerCents)),s.bold(!0).pair(`HANDED OVER`,c(t.countedCents-t.leftInDrawerCents)).bold(!1)),s.rule(`=`),t.methods?.length){s.line(`PAID BY CARD, WALLET:`);for(let e of t.methods)s.pair(`  ${e.name}`,c(e.cents));s.rule()}return(t.paymentFeesCents??0)>0&&(s.pair(`Payment fees (your cost)`,c(t.paymentFeesCents)),s.rule()),((t.discountCount??0)+(t.voidCount??0)+(t.refundCount??0)>0||t.discountCount!=null)&&(s.line(`CHECK VS ATTACHED SLIPS:`),s.pair(`Discounts (${t.discountCount??0})`,`-`+c(t.discountCents??0)),s.pair(`Voids (${t.voidCount??0})`,c(t.voidCents??0)),s.pair(`Refunds (${t.refundCount??0})`,`-`+c(t.refundCents??0)),s.rule()),((t.customCount??0)>0||(t.noSaleCount??0)>0)&&(s.line(`FOR THE OWNER TO LOOK OVER:`),t.customCount&&s.pair(`Custom items (${t.customCount})`,c(t.customCents??0)),t.noSaleCount&&s.pair(`Drawer opened, no sale`,String(t.noSaleCount)),s.rule()),t.notes&&(s.line(`Notes:`),s.line(t.notes),s.rule()),s.line(``),s.line(a(`Counted by`,s.cols)),s.line(``),s.line(a(`Received by`,s.cols)),s.line(``),s.align(`center`).line(new Date().toLocaleString()),s.cut(),s.base64()}function l(t,n){let r=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),i=t=>r(e(t,n)),a=(e,t,n=``)=>`<div class="row ${n}"><span>${r(e)}</span><span>${t}</span></div>`;return`<!doctype html><html><head><meta charset="utf-8">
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
    <div class="sub">${r(t.shopName)} · Shift #${t.shiftId}</div>
    <hr/>
    ${a(`Opened`,r(o(t.openedAt)))}
    ${t.openedBy?a(`Opened by`,r(t.openedBy)):``}
    ${a(`Closed`,r(o(t.closedAt)))}
    ${t.closedBy?a(`Closed by`,r(t.closedBy)):``}
    <hr/>
    ${a(`Starting cash`,i(t.startingCents))}
    ${a(`Cash sales`,i(t.cashSalesCents))}
    ${t.payInCents?a(`Pay-ins`,`+`+i(t.payInCents)):``}
    ${t.payOutCents?a(`Pay-outs`,`-`+i(t.payOutCents)):``}
    ${t.cashRefundsCents?a(`Cash refunds`,`-`+i(t.cashRefundsCents)):``}
    ${t.movements.length?`<hr/>`+t.movements.map(e=>`<div class="row mv"><span>${e.kind===`out`?`−`:`+`} ${r(e.reason||`no reason`)}</span><span>${i(e.amount_cents)}</span></div>`).join(``):``}
    <hr/>
    ${a(`EXPECTED`,i(t.expectedCents),`tot`)}
    ${a(`COUNTED`,i(t.countedCents),`tot`)}
    ${a(`VARIANCE`,(t.varianceCents>=0?`+`:``)+i(t.varianceCents),`tot`)}
    ${t.leftInDrawerCents?`<hr/>`+a(`Left in drawer`,i(t.leftInDrawerCents))+a(`HANDED OVER`,i(t.countedCents-t.leftInDrawerCents),`tot`):``}
    <hr/>
    ${t.methods?.length?`<div>Paid by card, wallet:</div>`+t.methods.map(e=>a(e.name,i(e.cents))).join(``)+`<hr/>`:``}
    ${(t.paymentFeesCents??0)>0?a(`Payment fees (your cost)`,i(t.paymentFeesCents))+`<hr/>`:``}
    ${t.discountCount==null?``:`<div>Check vs attached slips:</div>`+a(`Discounts (${t.discountCount})`,`− `+i(t.discountCents??0))+a(`Voids (${t.voidCount??0})`,i(t.voidCents??0))+a(`Refunds (${t.refundCount??0})`,`− `+i(t.refundCents??0))+`<hr/>`}
    ${(t.customCount??0)>0||(t.noSaleCount??0)>0?`<div>For the owner to look over:</div>`+(t.customCount?a(`Custom items (${t.customCount})`,i(t.customCents??0)):``)+(t.noSaleCount?a(`Drawer opened, no sale`,String(t.noSaleCount)):``)+`<hr/>`:``}
    ${t.notes?`<div>Notes: ${r(t.notes)}</div><hr/>`:``}
    <div class="sign">Counted by: ______________________</div>
    <div class="sign">Received by: _____________________</div>
    <hr/>
    <div class="sub">Printed ${r(new Date().toLocaleString())}</div>
  </body></html>`}export{s as t};