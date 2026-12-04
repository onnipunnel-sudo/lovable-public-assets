import{o as ue}from"./rolldown-runtime-CqhhksZQ.js";import{i as de,r as xe}from"./vendor-react-y4a1admm.js";import{dH as fe}from"./app-shared-DOEB0Bip.js";try{(function(){var t=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new t.Error().stack;e&&(t._sentryDebugIds=t._sentryDebugIds||{},t._sentryDebugIds[e]="30918e9b-3637-4ee2-937c-9625c4a75b1c",t._sentryDebugIdIdentifier="sentry-dbid-30918e9b-3637-4ee2-937c-9625c4a75b1c")})()}catch{}var c=ue(de(),1),n=xe(),C=[{name:"Vertex",color:"accent"},{name:"Anthropic",color:"accent-3"},{name:"Bedrock",color:"accent-2"}],B={kp:.0015,ki:.001,kd:3e-4},V=100,re=25,P=120,me={min:100,max:2e3,step:50},he={min:100,max:1e3,step:50},q=()=>({weights:[1,1,1],integral:[0,0,0],prevScore:[0,0,0],errors:[0,0,0],history:[]});function X(t){const e=[];let s=1;for(const f of t){const l=Math.min(f,s);e.push(l),s=Math.max(0,s-l)}const i=e.reduce((f,l)=>f+l,0);return i>0?e.map(f=>f/i):e.map(()=>1/t.length)}function ve(t,e,s){const i=X(t.weights);t.weights=t.weights.map((f,l)=>{const _=e*i[l]/s[l],h=1e3*(_>1?Math.min((_-1)*.5,.8):0),v=(1e3-h-200*h+1)/10;t.errors[l]=h,t.integral[l]=Math.max(-100,Math.min(100,t.integral[l]+v));const k=v-t.prevScore[l];t.prevScore[l]=v;const I=B.kp*v+B.ki*t.integral[l]+B.kd*k;return Math.max(0,Math.min(1,f+I*.01))})}function ne(t,e,s){for(let i=0;i<3;i++)ve(t,e,s);t.history.push(X(t.weights)),t.history.length>121&&t.history.shift()}var u={x0:160,x1:1680,top:466,bottom:676},H=(u.x1-u.x0)/119,se=t=>u.bottom-t*(u.bottom-u.top),pe={x0:113,x1:813,y:835},ge={x0:1063,x1:1657},U=[845,907,969],be=[105,685,1265],W=t=>({"--delay":`${t}s`});function ke({animated:t=!0,initialLoad:e=800,initialRateLimits:s=[450,400,400],title:i="LLM load balancer simulation: traffic share and error rate for Vertex, Anthropic and Bedrock, with sliders for total load and per-provider rate limits.",className:f,style:l}){const _="dg"+(0,c.useId)().replace(/[^a-zA-Z0-9_-]/g,""),h=r=>`${_}-${r}`,v=(0,c.useRef)(null),k=(0,c.useRef)(null),I=(0,c.useRef)([]),a=(0,c.useRef)(null),[m,j]=(0,c.useState)(e),[p,T]=(0,c.useState)(s),A=(0,c.useRef)({load:m,limits:p});A.current={load:m,limits:p};const g=(0,c.useRef)(q()),Z=(0,c.useRef)(0),[,R]=(0,c.useState)(0),[S,Y]=(0,c.useState)(!1),[L,G]=(0,c.useState)(!1),[b,F]=(0,c.useState)(!1),E=(0,c.useRef)(!1),y=fe(),z=(0,c.useCallback)(()=>{g.current=q();for(let r=0;r<P;r++)ne(g.current,A.current.load,A.current.limits)},[]);(0,c.useEffect)(()=>{(!t||y)&&(F(!1),z(),R(r=>r+1))},[t,y,m,p,z]),(0,c.useEffect)(()=>{const r=v.current;if(!r||typeof IntersectionObserver>"u"){Y(!0),G(!0);return}const o=new IntersectionObserver(([d])=>{G(d.isIntersecting),d.isIntersecting&&Y(!0)},{threshold:.3});return o.observe(r),()=>o.disconnect()},[]),(0,c.useEffect)(()=>{if(!S||!t||y||E.current)return;const r=window.setTimeout(()=>F(!0),400);return()=>window.clearTimeout(r)},[S,t,y]),(0,c.useEffect)(()=>{if(!b||!L||y||!t)return;let r=0;const o=()=>{ne(g.current,A.current.load,A.current.limits),Z.current=performance.now(),R(d=>d+1),r=window.setTimeout(o,g.current.history.length<P?re:V)};return r=window.setTimeout(o,g.current.history.length<P?re:V),()=>window.clearTimeout(r)},[b,L,y,t]);const J=()=>{const r=g.current.history,o=r.length>P,d=o&&b?Math.min((performance.now()-Z.current)/V,1):0,M=r.map((x,$)=>o?u.x1-(r.length-1-$)*H-d*H:u.x0+$*H),N=x=>x.map(([$,w],O)=>`${O?"L":"M"}${$.toFixed(1)} ${w.toFixed(1)}`).join("");if(C.forEach((x,$)=>{const w=r.map((O,le)=>[M[le],se(O[$])]);o&&w.length>0&&w.push([u.x1,w[w.length-1][1]]),I.current[$]?.setAttribute("d",w.length>0?N(w):"")}),a.current){const x=r.map(($,w)=>[M[w],se(Math.max(...$))]);o&&x.length>0&&x.push([u.x1,x[x.length-1][1]]),a.current.setAttribute("d",x.length>1?`${N(x)}L${x[x.length-1][0].toFixed(1)} ${u.bottom}L${x[0][0].toFixed(1)} ${u.bottom}Z`:"")}};(0,c.useEffect)(()=>{if(J(),!b||!L||y||!t)return;let r=requestAnimationFrame(function o(){J(),r=requestAnimationFrame(o)});return()=>cancelAnimationFrame(r)});const Q=()=>{y||!t||(E.current=b,F(!b))},ee=()=>{g.current=q(),j(e),T(s),A.current={load:e,limits:s},b||z(),R(r=>r+1)},te=()=>{!b&&t&&!y&&(E.current=!1,F(!0))},D=g.current.history,K=D.length>0?D[D.length-1]:X(g.current.weights),ie=D.length>=2?D[D.length-2]:K,ce=["blog-diagram not-prose",_,t?S?"is-playing":"":"is-static",f].filter(Boolean).join(" ");return(0,n.jsx)("div",{ref:v,className:ce,style:l,children:(0,n.jsxs)("svg",{ref:k,viewBox:"0 0 1920 1040",fill:"none",xmlns:"http://www.w3.org/2000/svg",role:"group","aria-label":i,children:[(0,n.jsx)("style",{children:ye(_)}),(0,n.jsx)("defs",{children:(0,n.jsx)("clipPath",{id:h("chart-clip"),children:(0,n.jsx)("rect",{x:u.x0-4,y:u.top-30,width:u.x1-u.x0+8,height:u.bottom-u.top+34})})}),(0,n.jsx)("rect",{className:"bg",width:"1920",height:"1040"}),(0,n.jsx)("text",{className:"t-title",x:"100",y:"135",children:"LLM load balancer"}),(0,n.jsxs)("g",{children:[(0,n.jsxs)("g",{className:"btn",role:"button",tabIndex:0,"aria-label":"Reset simulation",onClick:ee,onKeyDown:r=>ae(r,ee),children:[(0,n.jsx)("rect",{x:"1688",y:"88",width:"56",height:"56",rx:"8",className:"btn-outline"}),(0,n.jsx)("path",{d:"M1705 116a11 11 0 1 0 3.2-7.8M1705 104v8h8",className:"icon"})]}),t&&!y&&(0,n.jsxs)("g",{className:"btn",role:"button",tabIndex:0,"aria-label":b?"Pause simulation":"Play simulation",onClick:Q,onKeyDown:r=>ae(r,Q),children:[(0,n.jsx)("rect",{x:"1756",y:"88",width:"56",height:"56",rx:"8",className:"btn-solid"}),b?(0,n.jsx)("path",{d:"M1777 106v20M1791 106v20",className:"icon icon--on-accent"}):(0,n.jsx)("path",{d:"M1778 104.5v23l18-11.5z",className:"icon-fill"})]})]}),C.map((r,o)=>{const d=be[o],M=g.current.errors[o]/10,N=K[o]-ie[o];return(0,n.jsxs)("g",{id:h(`card-${r.name.toLowerCase()}`),className:"node",style:W(.15+o*.1),children:[(0,n.jsx)("rect",{x:d,y:"195",width:"545",height:"115",rx:"8",className:"card"}),(0,n.jsx)("circle",{cx:d+50,cy:"239",r:"10",className:`f-${r.color}`}),(0,n.jsx)("text",{className:"t-name",x:d+79,y:"248",children:r.name}),(0,n.jsxs)("text",{className:"t-value t-muted",x:d+495,y:"248",textAnchor:"end",children:[(K[o]*100).toFixed(0),"% traffic"]}),(0,n.jsxs)("text",{className:`t-value ${M>1?"f-danger":"f-success"}`,x:d+41,y:"289",children:[M.toFixed(1),"% errors"]}),Math.abs(N)>5e-5&&(0,n.jsx)("text",{className:"t-value t-subtle",x:d+495,y:"289",textAnchor:"end",children:N>0?"↑ increasing":"↓ reducing"})]},r.name)}),(0,n.jsx)("text",{className:"t-label t-muted",x:"146",y:"398",children:"Traffic by provider"}),(0,n.jsxs)("g",{className:"label",style:W(.45),children:[(0,n.jsx)("line",{x1:"158.5",y1:"449.5",x2:"158.5",y2:"679.5",className:"axis"}),(0,n.jsx)("line",{x1:"1681.5",y1:"449.5",x2:"1681.5",y2:"679.5",className:"axis"})]}),(0,n.jsxs)("g",{clipPath:`url(#${h("chart-clip")})`,className:"label",style:W(.55),children:[(0,n.jsx)("path",{ref:a,className:"area"}),[2,1,0].map(r=>(0,n.jsx)("path",{ref:o=>{I.current[r]=o},className:`series s-${C[r].color}`},r))]}),(0,n.jsx)("text",{className:"t-label t-muted",x:"110",y:"808",children:"Total load"}),(0,n.jsxs)("text",{className:"t-label",x:"813",y:"808",textAnchor:"end",children:[m,"M TPM"]}),(0,n.jsx)("g",{children:(0,n.jsx)(oe,{label:"Total load (M tokens per minute)",value:m,range:me,track:{...pe},svg:k,onChange:r=>{j(r),te()}})}),(0,n.jsx)("text",{className:"t-label t-muted",x:"1022",y:"808",children:"Rate limits"}),C.map((r,o)=>(0,n.jsx)("text",{className:"t-value t-muted",x:"1765",y:U[o]+9,textAnchor:"end",children:p[o]},r.name)),(0,n.jsx)("g",{children:C.map((r,o)=>(0,n.jsxs)("g",{children:[(0,n.jsx)("circle",{cx:"1028",cy:U[o],r:"8",className:`f-${r.color}`}),(0,n.jsx)(oe,{label:`${r.name} rate limit`,value:p[o],range:he,track:{...ge,y:U[o]},svg:k,onChange:d=>{T(M=>M.map((N,x)=>x===o?d:N)),te()}})]},r.name))})]})})}function ae(t,e){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),e())}function oe({label:t,value:e,range:s,track:i,svg:f,onChange:l}){const _=(e-s.min)/(s.max-s.min),h=i.x0+_*(i.x1-i.x0),v=a=>Math.max(s.min,Math.min(s.max,Math.round((a-s.min)/s.step)*s.step+s.min)),k=a=>{const m=f.current,j=m?.getScreenCTM();if(!m||!j)return;const p=new DOMPoint(a.clientX,a.clientY).matrixTransform(j.inverse()),T=v(s.min+(p.x-i.x0)/(i.x1-i.x0)*(s.max-s.min));T!==e&&l(T)},I=a=>{const m=a.shiftKey||a.key==="PageUp"||a.key==="PageDown"?10:1,j=a.key==="ArrowRight"||a.key==="ArrowUp"||a.key==="PageUp"?e+s.step*m:a.key==="ArrowLeft"||a.key==="ArrowDown"||a.key==="PageDown"?e-s.step*m:a.key==="Home"?s.min:a.key==="End"?s.max:null;if(j===null)return;a.preventDefault();const p=v(j);p!==e&&l(p)};return(0,n.jsxs)("g",{className:"slider",role:"slider",tabIndex:0,"aria-label":t,"aria-valuemin":s.min,"aria-valuemax":s.max,"aria-valuenow":e,"aria-valuetext":`${e} million tokens per minute`,onKeyDown:I,onPointerDown:a=>{a.currentTarget.setPointerCapture(a.pointerId),k(a)},onPointerMove:a=>{a.currentTarget.hasPointerCapture(a.pointerId)&&k(a)},children:[(0,n.jsx)("rect",{x:i.x0-16,y:i.y-28,width:i.x1-i.x0+32,height:"56",fill:"transparent"}),(0,n.jsx)("line",{x1:i.x0,y1:i.y,x2:i.x1,y2:i.y,className:"track"}),(0,n.jsx)("line",{x1:i.x0,y1:i.y,x2:h,y2:i.y,className:"track-on"}),(0,n.jsx)("circle",{cx:h,cy:i.y,r:"12",className:"knob"})]})}function ye(t){const e=`.${t}`;return`
${e} {
  --_bg: var(--diagram-bg, #1C1C1C);
  --_surface: var(--diagram-surface, #262626);
  --_stroke: var(--diagram-stroke, #373737);
  --_text: var(--diagram-text, #F1F1F3);
  --_text-muted: var(--diagram-text-muted, #BFC0C4);
  --_text-subtle: var(--diagram-text-subtle, #808080);
  --_accent: var(--diagram-accent, #579EFF);
  --_accent-2: var(--diagram-accent-2, #F3A4E7);
  --_accent-3: var(--diagram-accent-3, #FF9C62);
  --_success: var(--diagram-success, #4AD29A);
  --_danger: var(--diagram-danger, #F71D1D);

  --_arrow-ease: cubic-bezier(0.13, 0.55, 0.29, 1);

  --_fade-ease: cubic-bezier(0.61, 1, 0.88, 1);
  font-family: inherit;
}
${e} svg { display: block; width: 100%; height: auto; font-family: inherit; user-select: none; -webkit-user-select: none; }

@media (max-width: 640px) {
  ${e} { overflow-x: auto; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; }
  ${e} svg { min-width: 800px; }
}
${e} .bg { fill: var(--_bg); }
${e} .card { fill: var(--_surface); stroke: var(--_stroke); stroke-width: 2; }
${e} text { fill: var(--_text); }
${e} .t-title { font-size: 54px; font-weight: 700; }
${e} .t-name { font-size: 29px; font-weight: 600; }
${e} .t-label { font-size: 28px; }
${e} .t-value { font-size: 26px; font-variant-numeric: tabular-nums; }
${e} text.t-muted { fill: var(--_text-muted); }
${e} text.t-subtle { fill: var(--_text-subtle); }
${e} .f-accent, ${e} text.f-accent { fill: var(--_accent); }
${e} .f-accent-2 { fill: var(--_accent-2); }
${e} .f-accent-3 { fill: var(--_accent-3); }
${e} text.f-success { fill: var(--_success); }
${e} text.f-danger { fill: var(--_danger); }
${e} .s-accent { stroke: var(--_accent); }
${e} .s-accent-2 { stroke: var(--_accent-2); }
${e} .s-accent-3 { stroke: var(--_accent-3); }
${e} .series { fill: none; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
${e} .area { fill: var(--_text); fill-opacity: 0.05; }
${e} .axis { stroke: var(--_text); stroke-opacity: 0.1; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 4 4; }
${e} .track { stroke: var(--_text); stroke-opacity: 0.3; stroke-width: 6; stroke-linecap: round; }
${e} .track-on { stroke: var(--_text); stroke-width: 6; stroke-linecap: round; }
${e} .knob { fill: var(--_text); transition: r 0.15s; }
${e} .slider { cursor: pointer; outline: none; touch-action: none; }
${e} .slider:hover .knob, ${e} .slider:active .knob { r: 14px; }
${e} .slider:focus-visible .knob { stroke: var(--_accent); stroke-width: 6; }
${e} .btn { cursor: pointer; outline: none; }
${e} .btn-outline { fill: var(--_surface); stroke: var(--_stroke); stroke-width: 2; }
${e} .btn-solid { fill: var(--_accent); }
${e} .btn:hover .btn-outline { stroke: var(--_text-subtle); }
${e} .btn:hover .btn-solid { filter: brightness(1.1); }
${e} .btn:focus-visible rect { stroke: var(--_text); stroke-width: 4; }
${e} .icon { fill: none; stroke: var(--_text); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
${e} .icon--on-accent { stroke: var(--_bg); stroke-width: 5; }
${e} .icon-fill { fill: var(--_bg); }
${e} .node { transform-box: fill-box; }

${e} .node { animation: ${t}-fade 0.6s var(--_fade-ease) var(--delay, 0s) both paused; }
${e} .label { animation: ${t}-fade 0.4s ease-out var(--delay, 0s) both paused; }
${e}.is-playing .node, ${e}.is-playing .label { animation-play-state: running; }
@keyframes ${t}-fade { from { opacity: 0; } }

${e}.is-static :is(.node, .label) { animation: none; }
@media (prefers-reduced-motion: reduce) {
  ${e} :is(.node, .label) { animation: none; }
  ${e} .knob { transition: none; }
}
`}export{ke as default};
