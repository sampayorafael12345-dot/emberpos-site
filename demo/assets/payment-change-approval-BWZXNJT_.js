/*! Ember POS (c) 2026 EMBER POS COMPUTER SOFTWARE STORE. All rights reserved. Copying, reverse engineering or reuse of this code is not allowed: https://emberpos.net/terms.html [EMBERPOS-7Q3K-1843] */
import{at as e}from"./csv-import-B0kg4gbL.js";import{a as t,n,o as r}from"./output-BZf_myQb.js";import{m as i}from"./Modal-D-OuuCoY.js";import{Ct as a}from"./client-DYct25Zv.js";import{n as o}from"./qr-DrJOVbCR.js";function s(e,t){return`${e}${e.includes(`?`)?`&`:`?`}ref=${encodeURIComponent(String(t).trim().toLowerCase())}`}function c(e){let t=String(e==null?``:e).trim();if(!/^\d{1,3}$/.test(t))return`Type a whole number from 1 to 30 for the percent.`;let n=Number(t);return n<1||n>30?`The percent must be from 1 to 30.`:``}function l(e){let t=String(e==null?``:e).trim();return t?t.length>40?`Keep the name to 40 letters.`:``:`Give the partner a name, like the salon next door.`}var u=`Ember does not keep payouts. Pay your partners outside Ember; this shows what is owed.`,d=n;function f(e,n,r){t(`<!doctype html><html><head><meta charset="utf-8"><title>Order QR, ${d(n)}</title><style>
      @page { margin: 12mm; }
      body { font-family: system-ui, sans-serif; margin: 0; color: #111; }
      .card { width: 90mm; box-sizing: border-box; border: 1.5pt dashed #bbb; border-radius: 6mm; padding: 8mm 6mm;
              text-align: center; page-break-inside: avoid; }
      .shop { font-size: 15pt; font-weight: 800; margin-bottom: 3mm; }
      .qr svg { width: 55mm; height: 55mm; }
      .tbl { font-size: 18pt; font-weight: 800; margin-top: 4mm; }
      .how { font-size: 9.5pt; color: #555; margin-top: 3mm; line-height: 1.5; }
    </style></head><body><div class="card">
      <div class="shop">${d(e||`Order here`)}</div>
      <div class="qr">${o(r,6)}</div>
      <div class="tbl">${d(n)}</div>
      <div class="how">Scan to order while you wait.<br>Give your name and number.</div>
    </div></body></html>`,{title:`Order QR, ${n}`})}function p(t,n,i,a){let o=t.reduce((e,t)=>e+Number(t.fee_cents||0),0),s=`<h1>Referral fees</h1><div class="meta">${d(i)} &middot; ${d(n)}</div>
    <table><thead><tr><th>Partner</th><th class="r">Percent</th><th class="r">Orders</th><th class="r">Sales</th><th class="r">Fee owed</th></tr></thead><tbody>${t.map(t=>`<tr><td>${d(t.name)}</td><td class="r">${t.percent}%</td><td class="r">${t.orders}</td><td class="r">${d(e(t.sales_cents,a))}</td><td class="r">${d(e(t.fee_cents,a))}</td></tr>`).join(``)}</tbody><tfoot><tr><td colspan="4">Total owed</td><td class="r">${d(e(o,a))}</td></tr></tfoot></table>
    <p class="sub">${d(u)}</p>`;return r(`Referral fees`,s)}function m(t,n,r){return[`Referral fees, `+n,...t.map(t=>`${t.name} (${t.percent}%): ${t.orders} orders, sales ${e(t.sales_cents,r)}, owed ${e(t.fee_cents,r)}`)].join(`
`)}function h(e,n,r,i){t(p(e,n,r,i),{title:`Referral fees`,shareText:m(e,n,i)})}var g=a();function _({push:e,children:t}){return i()?(0,g.jsx)(`div`,{ref:e,className:`pp-stack`,children:t}):(0,g.jsx)(g.Fragment,{children:t})}function v({name:e,children:t}){return i()?(0,g.jsxs)(`div`,{"data-pp":e,className:`pp-layer pp-${e}`,children:[t,e===`list`&&(0,g.jsx)(`div`,{className:`pp-veil`,"aria-hidden":!0})]}):(0,g.jsx)(g.Fragment,{children:t})}var y=`payment_change_needs_manager`,b=`orders.refund`;function x(e,t){var n;return!t&&String((n=e==null?void 0:e.payment_change_needs_manager)==null?``:n)===`1`}export{_ as a,u as c,c as d,v as i,l,y as n,h as o,x as r,f as s,b as t,s as u};