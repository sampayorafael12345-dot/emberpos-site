/*! Ember POS (c) 2026 EMBER POS COMPUTER SOFTWARE STORE. All rights reserved. Copying, reverse engineering or reuse of this code is not allowed: https://emberpos.net/terms.html [EMBERPOS-7Q3K-1843] */
import{t as e}from"./jsx-runtime-LKYXHABd.js";import{a as t}from"./format-D_csSU06.js";import{hy as n,jl as r}from"./index.web-ef32Q6-T.js";import{a as i,n as a,o}from"./output-SXIBwqob.js";import{n as s}from"./qr-DSTrPr75.js";var c=a;function l(e,t,n){i(`<!doctype html><html><head><meta charset="utf-8"><title>Order QR, ${c(t)}</title><style>
      @page { margin: 12mm; }
      body { font-family: system-ui, sans-serif; margin: 0; color: #111; }
      .card { width: 90mm; box-sizing: border-box; border: 1.5pt dashed #bbb; border-radius: 6mm; padding: 8mm 6mm;
              text-align: center; page-break-inside: avoid; }
      .shop { font-size: 15pt; font-weight: 800; margin-bottom: 3mm; }
      .qr svg { width: 55mm; height: 55mm; }
      .tbl { font-size: 18pt; font-weight: 800; margin-top: 4mm; }
      .how { font-size: 9.5pt; color: #555; margin-top: 3mm; line-height: 1.5; }
    </style></head><body><div class="card">
      <div class="shop">${c(e||`Order here`)}</div>
      <div class="qr">${s(n,6)}</div>
      <div class="tbl">${c(t)}</div>
      <div class="how">Scan to order while you wait.<br>Give your name and number.</div>
    </div></body></html>`,{title:`Order QR, ${t}`})}function u(e,n,i,a){let s=e.reduce((e,t)=>e+Number(t.fee_cents||0),0),l=`<h1>Referral fees</h1><div class="meta">${c(i)} &middot; ${c(n)}</div>
    <table><thead><tr><th>Partner</th><th class="r">Percent</th><th class="r">Orders</th><th class="r">Sales</th><th class="r">Fee owed</th></tr></thead><tbody>${e.map(e=>`<tr><td>${c(e.name)}</td><td class="r">${e.percent}%</td><td class="r">${e.orders}</td><td class="r">${c(t(e.sales_cents,a))}</td><td class="r">${c(t(e.fee_cents,a))}</td></tr>`).join(``)}</tbody><tfoot><tr><td colspan="4">Total owed</td><td class="r">${c(t(s,a))}</td></tr></tfoot></table>
    <p class="sub">${c(r)}</p>`;return o(`Referral fees`,l)}function d(e,n,r){return[`Referral fees, `+n,...e.map(e=>`${e.name} (${e.percent}%): ${e.orders} orders, sales ${t(e.sales_cents,r)}, owed ${t(e.fee_cents,r)}`)].join(`
`)}function f(e,t,n,r){i(u(e,t,n,r),{title:`Referral fees`,shareText:d(e,t,r)})}var p=e();function m({push:e,children:t}){return n()?(0,p.jsx)(`div`,{ref:e,className:`pp-stack`,children:t}):(0,p.jsx)(p.Fragment,{children:t})}function h({name:e,children:t}){return n()?(0,p.jsxs)(`div`,{"data-pp":e,className:`pp-layer pp-${e}`,children:[t,e===`list`&&(0,p.jsx)(`div`,{className:`pp-veil`,"aria-hidden":!0})]}):(0,p.jsx)(p.Fragment,{children:t})}export{l as i,m as n,f as r,h as t};