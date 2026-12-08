import{at as e,ht as t}from"./csv-import-CMq_jQRL.js";import{Qi as n,Yi as r,cn as i,sn as a}from"./till-lines-C1PRTNA2.js";var o=e=>e?new Date(t(e)).toLocaleString():`-`;async function s(e,t){var n;let r=t.currency_symbol||`P`,o=i(t,`receipt`);if(o){await a(o.address,c(e,o.widthMm,r));return}let s=await window.ember.printing.printHtml(l(e,r),`receipt`);if(s&&s.ok===!1)throw Error((n=s.error)==null?`check the printer in Settings`:n)}function c(t,i,a){var s,c,l,u,d,f;let p=new r(i),m=t=>e(t,a);if(p.align(`center`).bold(!0).size(2).line(`SHIFT REPORT`).size(1),p.line(t.shopName||``).bold(!1),p.line(`Shift #${t.shiftId}`),p.align(`left`).rule(),p.pair(`Opened`,o(t.openedAt)),t.openedBy&&p.pair(`Opened by`,t.openedBy),p.pair(`Closed`,o(t.closedAt)),t.closedBy&&p.pair(`Closed by`,t.closedBy),p.rule(),p.pair(`Starting cash`,m(t.startingCents)),p.pair(`Cash sales`,m(t.cashSalesCents)),t.payInCents&&p.pair(`Pay-ins`,`+${m(t.payInCents)}`),t.payOutCents&&p.pair(`Pay-outs`,`-${m(t.payOutCents)}`),t.cashRefundsCents&&p.pair(`Cash refunds`,`-${m(t.cashRefundsCents)}`),t.movements.length){p.rule();for(let e of t.movements)p.pair(`  ${e.kind===`out`?`-`:`+`} ${e.reason||`no reason`}`,m(e.amount_cents))}if(p.rule(`=`),p.bold(!0).pair(`EXPECTED`,m(t.expectedCents)),p.pair(`COUNTED`,m(t.countedCents)).bold(!1),p.pair(`VARIANCE`,`${t.varianceCents>=0?`+`:``}${m(t.varianceCents)}`),t.leftInDrawerCents&&(p.rule(),p.pair(`Left in drawer`,m(t.leftInDrawerCents)),p.bold(!0).pair(`HANDED OVER`,m(t.countedCents-t.leftInDrawerCents)).bold(!1)),p.rule(`=`),(s=t.methods)!=null&&s.length){p.line(`PAID BY CARD, WALLET:`);for(let e of t.methods)p.pair(`  ${e.name}`,m(e.cents));p.rule()}if(((c=t.discountCount)==null?0:c)+((l=t.voidCount)==null?0:l)+((u=t.refundCount)==null?0:u)>0||t.discountCount!=null){var h,g,_,v,y,b;p.line(`CHECK VS ATTACHED SLIPS:`),p.pair(`Discounts (${(h=t.discountCount)==null?0:h})`,`-`+m((g=t.discountCents)==null?0:g)),p.pair(`Voids (${(_=t.voidCount)==null?0:_})`,m((v=t.voidCents)==null?0:v)),p.pair(`Refunds (${(y=t.refundCount)==null?0:y})`,`-`+m((b=t.refundCents)==null?0:b)),p.rule()}if(((d=t.customCount)==null?0:d)>0||((f=t.noSaleCount)==null?0:f)>0){var x;p.line(`FOR THE OWNER TO LOOK OVER:`),t.customCount&&p.pair(`Custom items (${t.customCount})`,m((x=t.customCents)==null?0:x)),t.noSaleCount&&p.pair(`Drawer opened, no sale`,String(t.noSaleCount)),p.rule()}return t.notes&&(p.line(`Notes:`),p.line(t.notes),p.rule()),p.line(``),p.line(n(`Counted by`,p.cols)),p.line(``),p.line(n(`Received by`,p.cols)),p.line(``),p.align(`center`).line(new Date().toLocaleString()),p.cut(),p.base64()}function l(t,n){var r,i,a,s,c,l,u,d,f;let p=e=>String(e==null?``:e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),m=t=>p(e(t,n)),h=(e,t,n=``)=>`<div class="row ${n}"><span>${p(e)}</span><span>${t}</span></div>`;return`<!doctype html><html><head><meta charset="utf-8">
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
    <div class="sub">${p(t.shopName)} · Shift #${t.shiftId}</div>
    <hr/>
    ${h(`Opened`,p(o(t.openedAt)))}
    ${t.openedBy?h(`Opened by`,p(t.openedBy)):``}
    ${h(`Closed`,p(o(t.closedAt)))}
    ${t.closedBy?h(`Closed by`,p(t.closedBy)):``}
    <hr/>
    ${h(`Starting cash`,m(t.startingCents))}
    ${h(`Cash sales`,m(t.cashSalesCents))}
    ${t.payInCents?h(`Pay-ins`,`+`+m(t.payInCents)):``}
    ${t.payOutCents?h(`Pay-outs`,`-`+m(t.payOutCents)):``}
    ${t.cashRefundsCents?h(`Cash refunds`,`-`+m(t.cashRefundsCents)):``}
    ${t.movements.length?`<hr/>`+t.movements.map(e=>`<div class="row mv"><span>${e.kind===`out`?`−`:`+`} ${p(e.reason||`no reason`)}</span><span>${m(e.amount_cents)}</span></div>`).join(``):``}
    <hr/>
    ${h(`EXPECTED`,m(t.expectedCents),`tot`)}
    ${h(`COUNTED`,m(t.countedCents),`tot`)}
    ${h(`VARIANCE`,(t.varianceCents>=0?`+`:``)+m(t.varianceCents),`tot`)}
    ${t.leftInDrawerCents?`<hr/>`+h(`Left in drawer`,m(t.leftInDrawerCents))+h(`HANDED OVER`,m(t.countedCents-t.leftInDrawerCents),`tot`):``}
    <hr/>
    ${(r=t.methods)!=null&&r.length?`<div>Paid by card, wallet:</div>`+t.methods.map(e=>h(e.name,m(e.cents))).join(``)+`<hr/>`:``}
    ${t.discountCount==null?``:`<div>Check vs attached slips:</div>`+h(`Discounts (${t.discountCount})`,`− `+m((i=t.discountCents)==null?0:i))+h(`Voids (${(a=t.voidCount)==null?0:a})`,m((s=t.voidCents)==null?0:s))+h(`Refunds (${(c=t.refundCount)==null?0:c})`,`− `+m((l=t.refundCents)==null?0:l))+`<hr/>`}
    ${((u=t.customCount)==null?0:u)>0||((d=t.noSaleCount)==null?0:d)>0?`<div>For the owner to look over:</div>`+(t.customCount?h(`Custom items (${t.customCount})`,m((f=t.customCents)==null?0:f)):``)+(t.noSaleCount?h(`Drawer opened, no sale`,String(t.noSaleCount)):``)+`<hr/>`:``}
    ${t.notes?`<div>Notes: ${p(t.notes)}</div><hr/>`:``}
    <div class="sign">Counted by: ______________________</div>
    <div class="sign">Received by: _____________________</div>
    <hr/>
    <div class="sub">Printed ${p(new Date().toLocaleString())}</div>
  </body></html>`}export{s as t};