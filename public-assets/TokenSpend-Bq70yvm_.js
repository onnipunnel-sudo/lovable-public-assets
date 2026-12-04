import{o as V}from"./rolldown-runtime-CqhhksZQ.js";import{i as D,r as F}from"./vendor-react-y4a1admm.js";try{(function(){var r=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},e=new r.Error().stack;e&&(r._sentryDebugIds=r._sentryDebugIds||{},r._sentryDebugIds[e]="ee3dc497-d52c-40f9-97de-3732ebe20514",r._sentryDebugIdIdentifier="sentry-dbid-ee3dc497-d52c-40f9-97de-3732ebe20514")})()}catch{}var i=V(D(),1),a=F(),o=r=>({"--delay":`${r}s`}),v=[{label:"Before",value:"$600",x:175,y:739},{label:"Jan",value:"$2K",x:468,y:705},{label:"Feb",value:"≈ $5.9K",x:761,y:628.5},{label:"Mar",value:"≈ $17.4K",x:1055,y:405.2},{label:"Apr",value:"≈ $24.4K",x:1348,y:270.3},{label:"May",value:"$25K",x:1640,y:258}],l={x0:167,x1:1780,top:240,bottom:760},f={w:200,h:104};function S({animated:r=!0,title:e="Token spend grew from $600 before January to $2K in January and $25K by May.",className:b,style:k}){const u="dg"+(0,i.useId)().replace(/[^a-zA-Z0-9_-]/g,""),p=(0,i.useRef)(null),[x,_]=(0,i.useState)(!1);(0,i.useEffect)(()=>{if(!r||x)return;const t=p.current;if(!t)return;if(typeof IntersectionObserver>"u"){_(!0);return}const c=new IntersectionObserver(([n])=>{n.isIntersecting&&(_(!0),c.disconnect())},{threshold:.3});return c.observe(t),()=>c.disconnect()},[r,x]);const h=t=>`${u}-${t}`,w=(0,i.useRef)(null),[m,d]=(0,i.useState)(null),s=v[m??0],y={x:s.x-24-f.w>=l.x0?s.x-24-f.w:s.x+24,y:s.y<450?s.y+24:s.y-24-f.h},g=t=>{const c=w.current?.getScreenCTM();if(!c)return;const n=new DOMPoint(t.clientX,t.clientY).matrixTransform(c.inverse()).x;let $=0;v.forEach((N,z)=>{Math.abs(N.x-n)<Math.abs(v[$].x-n)&&($=z)}),d($)},j=t=>{const c=m??0,n=t.key==="ArrowRight"?c+1:t.key==="ArrowLeft"?c-1:t.key==="Home"?0:t.key==="End"?v.length-1:null;n!==null&&(t.preventDefault(),d(Math.max(0,Math.min(v.length-1,n))))},M=["blog-diagram not-prose",u,r?x?"is-playing":"":"is-static",b].filter(Boolean).join(" ");return(0,a.jsx)("div",{ref:p,className:M,style:k,children:(0,a.jsxs)("svg",{ref:w,viewBox:"0 0 1920 950",fill:"none",xmlns:"http://www.w3.org/2000/svg",role:"group","aria-label":e,children:[(0,a.jsx)("style",{children:I(u)}),(0,a.jsx)("rect",{className:"bg",width:"1920",height:"950"}),(0,a.jsx)("path",{className:"f-text",d:"M108.69 135v-32H96.57V95.8h32.79V103h-12.11V135zm31.47.8c-8.64 0-14.3-5.89-14.3-15.24s5.66-15.2 14.3-15.2c8.61 0 14.27 5.85 14.27 15.2s-5.66 15.23-14.27 15.23m-5.77-15.24c0 5.88 2.19 8.89 5.77 8.89s5.74-2.98 5.74-8.89-2.16-8.86-5.74-8.86-5.77 2.98-5.77 8.86M159.71 135V95.79H168v20.5l9-10.14h10.08l-10.55 11.32L187.9 135h-9.73l-7.08-11.68-3.1 3.31V135zm44.16.8c-8.59 0-14.4-4.93-14.4-15.16 0-9.73 6.17-15.28 14.46-15.28 8 0 13.72 5.33 13.72 14.82 0 .85 0 1.67-.03 2.65h-19.96c.28 4.51 2.68 6.86 6.3 6.86 2.78 0 4.8-1.5 5.27-4.23h8.29c-.8 6.37-5.83 10.33-13.65 10.33m-6.1-18.71h11.43c-.3-3.8-2.27-5.74-5.47-5.74-3.11 0-5.38 2-5.96 5.74M223.04 135v-28.85h8.04v4.24c1.47-3.12 4.56-5.03 8.72-5.03 5.82 0 9.05 4.07 9.05 10.09V135h-8.28v-18.9c0-2.78-1.34-4.4-4.02-4.4-3.18 0-5.23 2.33-5.23 6.43V135zm55.53.8c-8.3 0-13.48-3.53-13.67-9.85h8.7c.08 2.68 2.1 4.21 5.08 4.21 2.68 0 4.32-1.12 4.32-3 0-1.65-1.14-2.39-3.6-2.88l-5.17-1.01c-6.16-1.2-8.78-3.96-8.78-8.31 0-5.58 4.65-9.6 12.77-9.6 8.37 0 12.5 4.3 12.77 9.46h-8.53c-.08-2.43-1.7-3.88-4.38-3.88-2.49 0-4.15 1.2-4.15 2.98 0 1.42 1 2.24 3.25 2.68l5.44 1.04c6.18 1.17 8.86 3.9 8.86 8.45 0 6.56-5.66 9.7-12.9 9.7m34.6 0c-3.75 0-6.65-1.62-8.3-4.82v14.11h-8.28v-38.94h8.29v4.19c1.64-3.15 4.56-4.98 8.42-4.98 7.08 0 11.51 5.71 11.51 15.23 0 9.43-4.54 15.2-11.65 15.2m-8.32-15.21c0 5.36 2 8.89 5.74 8.89 3.78 0 5.7-3.53 5.7-8.89 0-5.33-1.92-8.91-5.7-8.91-3.74 0-5.74 3.58-5.74 8.91m38.2 15.2c-8.59 0-14.4-4.92-14.4-15.14 0-9.74 6.17-15.3 14.46-15.3 8 0 13.72 5.34 13.72 14.83 0 .85 0 1.67-.02 2.65h-19.97c.28 4.51 2.68 6.86 6.3 6.86 2.78 0 4.8-1.5 5.27-4.23h8.28c-.79 6.37-5.82 10.33-13.64 10.33m-6.1-18.7h11.43c-.3-3.8-2.27-5.74-5.47-5.74-3.11 0-5.38 2-5.96 5.74M362.22 135v-28.85h8.04v4.24c1.47-3.12 4.56-5.03 8.72-5.03 5.82 0 9.05 4.07 9.05 10.09V135h-8.28v-18.9c0-2.78-1.34-4.4-4.02-4.4-3.18 0-5.23 2.33-5.23 6.43V135zm50.94-39.21h8.28V135h-8.2v-4.24c-1.58 3.26-4.56 5.03-8.45 5.03-7.13 0-11.56-5.74-11.56-15.17 0-9.46 4.59-15.26 11.67-15.26 3.75 0 6.62 1.72 8.26 4.92zm-11.4 24.74c0 5.36 1.91 8.95 5.69 8.95 3.74 0 5.74-3.58 5.74-8.94 0-5.34-2-8.86-5.75-8.86-3.77 0-5.68 3.52-5.68 8.85"}),(0,a.jsx)("path",{className:"fade s-divider",style:o(.35),strokeDasharray:"5 5",strokeWidth:2,d:"M167 295h1613"}),(0,a.jsx)("path",{className:"fade s-divider",style:o(.35),strokeDasharray:"5 5",strokeWidth:2,d:"M167 443h1613"}),(0,a.jsx)("path",{className:"fade s-divider",style:o(.35),strokeDasharray:"5 5",strokeWidth:2,d:"M167 591h1613"}),(0,a.jsx)("path",{className:"fade s-divider",style:o(.35),strokeDasharray:"5 5",strokeWidth:2,d:"M167 739h1613"}),(0,a.jsxs)("g",{style:o(.4),children:[(0,a.jsx)("mask",{id:h("vector-6-6-mask"),maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"1920",height:"950",children:(0,a.jsx)("path",{className:"reveal reveal--slow",style:{"--dur":"0.9s"},d:"M175 739c180-8 365-29 533-90s253-202 312-226 260-165 390-159 180-6 230-6",pathLength:1,strokeWidth:20})}),(0,a.jsx)("path",{className:"s-accent",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:5,d:"M175 739c180-8 365-29 533-90s253-202 312-226 260-165 390-159 180-6 230-6",mask:`url(#${h("vector-6-6-mask")})`})]}),(0,a.jsxs)("g",{children:[(0,a.jsx)("mask",{id:h("vector-7-7-wipe"),maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"1920",height:"950",children:(0,a.jsx)("rect",{className:"wipe",style:{...o(.4),"--dur":"0.9s"},x:"171",y:"0",width:"1473",height:"950",fill:"#fff"})}),(0,a.jsx)("path",{className:"f-area",d:"M175 739c180-8 365-29 533-90s253-202 312-226 260-165 390-159 180-6 230-6v482z",mask:`url(#${h("vector-7-7-wipe")})`})]}),(0,a.jsx)("path",{className:"pop f-accent",style:o(.4),d:"M175 750a11 11 0 1 0 0-22 11 11 0 0 0 0 22"}),(0,a.jsx)("path",{className:"f-text",d:"M143.49 715.47v-3.17c-4.1-.6-6.73-3.08-6.79-7.11h4.88c.09 2.09 1.57 3.46 4 3.46 1.96 0 3.3-.95 3.3-2.63 0-1.33-.72-2.04-2.64-2.47l-3.01-.66c-4.21-.93-6.16-2.79-6.16-6.31 0-3.4 2.48-5.97 6.42-6.57v-3.23h3.67v3.23c3.88.62 6.07 3.19 6.22 6.41h-4.82c-.06-1.62-1.2-2.83-3.38-2.83-1.85 0-3.25 1.02-3.25 2.58 0 1.22.8 2 2.83 2.43l3.2.7c3.3.71 5.77 2.38 5.77 6.12 0 3.9-2.46 6.4-6.57 6.91v3.14zm21.37-3.03c-5.8 0-8.9-4.27-8.9-11.04 0-7.23 3.2-11.53 9.3-11.53 4.37 0 7.23 2.5 7.55 6.3h-4.79c-.17-1.52-1.2-2.6-3.01-2.6-2.38 0-4.33 1.76-4.3 7.15.92-1.92 2.98-3.13 5.51-3.13 4.04 0 6.8 2.74 6.8 7.16 0 4.5-3.26 7.69-8.16 7.69m-3.33-7.59c0 2.17 1.4 3.62 3.36 3.62 2 0 3.36-1.45 3.36-3.62s-1.35-3.6-3.35-3.6c-1.95 0-3.37 1.43-3.37 3.6m22.78 7.59c-5.42 0-8.6-4.45-8.6-11.3 0-6.84 3.18-11.27 8.6-11.27 5.39 0 8.58 4.43 8.58 11.28s-3.2 11.29-8.58 11.29m-3.78-11.3c0 4.91 1.28 7.42 3.78 7.42s3.77-2.5 3.77-7.41q-.01-7.39-3.77-7.4-3.76.01-3.78 7.4m23.67 11.3c-5.42 0-8.6-4.45-8.6-11.3 0-6.84 3.18-11.27 8.6-11.27 5.39 0 8.58 4.43 8.58 11.28s-3.2 11.29-8.58 11.29m-3.78-11.3c0 4.91 1.28 7.42 3.78 7.42s3.77-2.5 3.77-7.41q-.01-7.39-3.77-7.4-3.76.01-3.78 7.4"}),(0,a.jsx)("path",{className:"pop f-accent",style:o(.45),d:"M468 716a11 11 0 1 0 0-22 11 11 0 0 0 0 22"}),(0,a.jsx)("path",{className:"f-text",d:"M446.11 671.47v-3.17c-4.09-.6-6.72-3.08-6.78-7.11h4.88c.09 2.09 1.57 3.46 4 3.46 1.96 0 3.3-.95 3.3-2.63 0-1.33-.72-2.04-2.64-2.47l-3.02-.66c-4.2-.93-6.16-2.79-6.16-6.31 0-3.4 2.49-5.97 6.42-6.57v-3.23h3.68v3.23c3.88.62 6.07 3.19 6.22 6.41h-4.83c-.06-1.62-1.2-2.83-3.37-2.83-1.85 0-3.26 1.02-3.26 2.58 0 1.22.8 2 2.83 2.43l3.21.7c3.3.71 5.77 2.38 5.77 6.12 0 3.9-2.47 6.4-6.57 6.91v3.14zM458.3 668c.09-4.56 2.31-7.16 6.69-10 3.08-2 4.61-3.29 4.61-5.4 0-1.75-1.16-2.86-2.92-2.86-2.07 0-3.24 1.58-3.27 3.5h-4.93c.13-4.25 3.31-7.37 8.3-7.37 4.63 0 7.64 2.83 7.64 6.74 0 3.74-2.36 5.69-6.56 8.4-1.57 1.01-2.65 1.86-3.33 2.98h10.36V668zm19.93 0v-21.7h4.74v9.52l7.61-9.53h5.73l-7.38 8.78 7.65 12.93h-5.51l-5.25-9.22-2.85 3.4V668z"}),(0,a.jsx)("path",{className:"pop f-accent",style:o(1.1),d:"M1640 269a11 11 0 1 0 0-22 11 11 0 0 0 0 22"}),(0,a.jsx)("path",{className:"f-text",d:"M1609.2 234.47v-3.17c-4.09-.6-6.72-3.09-6.78-7.11h4.87c.09 2.09 1.57 3.47 4.01 3.47 1.95 0 3.3-.96 3.3-2.64 0-1.33-.73-2.04-2.65-2.47l-3.01-.66c-4.21-.93-6.16-2.79-6.16-6.31 0-3.4 2.48-5.97 6.42-6.57v-3.23h3.68v3.23c3.87.62 6.06 3.19 6.22 6.41h-4.83c-.06-1.61-1.2-2.83-3.38-2.83-1.84 0-3.25 1.02-3.25 2.58 0 1.22.8 2 2.83 2.43l3.21.7c3.3.71 5.76 2.38 5.76 6.12 0 3.9-2.46 6.4-6.56 6.91v3.14zm12.18-3.47c.09-4.56 2.32-7.16 6.69-10 3.09-2 4.62-3.29 4.62-5.4 0-1.75-1.17-2.85-2.92-2.85-2.08 0-3.24 1.57-3.27 3.5h-4.94c.14-4.26 3.32-7.38 8.3-7.38 4.63 0 7.64 2.83 7.64 6.74 0 3.73-2.36 5.69-6.55 8.4-1.58 1.01-2.65 1.86-3.33 2.98h10.35V231zm27.34.44c-5.01 0-8.21-2.74-8.28-6.95h4.9c.25 1.67 1.38 2.97 3.38 2.97 2.03 0 3.34-1.43 3.34-3.57 0-2.2-1.37-3.35-3.17-3.35-1.58 0-2.76.86-3.18 2.03l-5-.36 1.33-12.92H1656v3.9h-9.85l-.64 5.78c.95-1.43 2.68-2.26 4.8-2.26 3.75 0 6.55 2.9 6.55 7.05 0 4.58-3.18 7.68-8.14 7.68m11.43-.44v-21.7h4.73v9.51l7.62-9.52h5.72l-7.37 8.78 7.64 12.93h-5.51l-5.25-9.22-2.85 3.4V231z"}),(0,a.jsx)("path",{className:"f-text",d:"M135.3 801v-20.3h7.37c3.78 0 6.15 2.06 6.15 5.08a4.7 4.7 0 0 1-3.06 4.63 5 5 0 0 1 3.74 4.97c0 3.3-2.3 5.62-6.16 5.62zm2.67-2.38h4.82c2.62 0 3.95-1.25 3.95-3.48 0-2.14-1.36-3.33-3.77-3.33h-5zm0-9.19h4.62c2.3 0 3.54-1.19 3.54-3.34 0-1.97-1.47-3.02-3.54-3.02h-4.62zm20.92 11.98c-3.86 0-6.73-2.46-6.73-7.83 0-4.76 2.87-7.77 6.73-7.77 3.78 0 6.33 2.66 6.33 7.53v.88h-10.37c.18 3.37 1.78 4.98 4.22 4.98 1.8 0 3.13-1.1 3.41-3.13h2.65c-.32 3.16-2.62 5.34-6.24 5.34m-3.97-9.29h7.52c-.18-2.79-1.46-4.12-3.58-4.12-2.03 0-3.57 1.42-3.94 4.12m14.44 8.88v-12.64h-2.4v-2.14h2.4v-2.68c0-1.91 1.1-3.24 3.32-3.24h2.35v2.14h-1.91c-.8 0-1.14.46-1.14 1.18v2.6h3.05v2.13h-3.05V801zm13.82.41c-4 0-6.6-3.06-6.6-7.82s2.6-7.78 6.6-7.78c4.01 0 6.62 3.03 6.62 7.78s-2.6 7.82-6.62 7.82m-3.87-7.82c0 3.57 1.44 5.61 3.88 5.61s3.87-2.04 3.87-5.6c0-3.57-1.44-5.59-3.87-5.59s-3.88 2.02-3.88 5.58m13.87 7.41v-14.78h2.58v2.73c.64-1.84 2.18-3.03 4.49-3.03.24 0 .5.03.66.06v2.6q-.54-.11-1.06-.11c-2.59 0-4.06 1.57-4.06 4.67V801zm16.26.41c-3.85 0-6.73-2.46-6.73-7.83 0-4.76 2.88-7.77 6.73-7.77 3.78 0 6.33 2.66 6.33 7.53v.88H205.4c.19 3.37 1.79 4.98 4.22 4.98 1.8 0 3.13-1.1 3.41-3.13h2.65c-.32 3.16-2.62 5.34-6.24 5.34m-3.97-9.29H213c-.18-2.79-1.46-4.12-3.58-4.12-2.03 0-3.57 1.42-3.94 4.12"}),(0,a.jsx)("path",{className:"f-text",d:"M451.59 801.38c-3.63 0-5.86-2.1-5.86-5.86v-.55h2.67v.46c0 2.17 1.1 3.52 3.19 3.52 1.97 0 3.26-1.08 3.26-3.98v-14.28h2.66v14.33c0 4.15-2.3 6.36-5.92 6.36m14.16.03c-2.73 0-4.84-1.66-4.84-4.36 0-2.83 1.88-4.18 4.65-4.63l2.36-.38c1.7-.29 2.4-.64 2.4-1.72 0-1.13-.89-2.35-3.01-2.35-1.89 0-3.16 1.05-3.27 2.8h-2.74c.1-2.85 2.47-4.96 6-4.96 3.57 0 5.67 1.96 5.67 5.34v6.42c0 1.25.17 2.68.58 3.02v.41h-2.76a11 11 0 0 1-.34-2.01 5.5 5.5 0 0 1-4.7 2.42m-2.12-4.45c0 1.4 1.18 2.27 2.7 2.27 2.55 0 4.05-1.88 4.05-4.2v-1.89c-.57.47-1.33.7-2.44.94l-1.55.3c-1.89.39-2.76 1.14-2.76 2.58m13.43 4.04v-14.78h2.58v2.33c.76-1.71 2.36-2.74 4.57-2.74 2.96 0 4.68 1.96 4.68 4.92V801h-2.6v-9.98c0-1.94-.97-3.02-2.83-3.02-2.2 0-3.8 1.66-3.8 4.86V801z"}),(0,a.jsx)("path",{className:"f-text-muted",d:"M739.4 801v-20.3h12.62v2.46h-9.95v6.3h9.02v2.38h-9.02V801zm21.57.41c-3.85 0-6.72-2.46-6.72-7.83 0-4.76 2.87-7.77 6.72-7.77 3.78 0 6.33 2.66 6.33 7.53v.88h-10.36c.18 3.37 1.78 4.98 4.22 4.98 1.8 0 3.13-1.1 3.4-3.13h2.66c-.33 3.16-2.62 5.34-6.25 5.34m-3.96-9.29h7.52c-.19-2.79-1.46-4.12-3.59-4.12-2.02 0-3.57 1.42-3.93 4.12m20.59 9.3a4.6 4.6 0 0 1-4.34-2.6V801h-2.52v-20.3h2.6v7.6c.91-1.6 2.49-2.5 4.37-2.5 3.82 0 6 3.08 6 7.8s-2.32 7.81-6.11 7.81m-4.24-7.78c0 3.27 1.36 5.56 3.85 5.56s3.77-2.3 3.77-5.56c0-3.27-1.27-5.62-3.77-5.62s-3.85 2.35-3.85 5.62"}),(0,a.jsx)("path",{className:"f-text-muted",d:"M1031.87 801v-20.3h4.15l5.17 17.57 5.15-17.58h4.15V801h-2.61v-17.43l-5.17 17.43h-3.07l-5.17-17.43V801zm27.1.41c-2.73 0-4.84-1.66-4.84-4.36 0-2.83 1.88-4.18 4.66-4.63l2.35-.38c1.71-.29 2.4-.64 2.4-1.72 0-1.13-.89-2.35-3.01-2.35-1.89 0-3.16 1.05-3.27 2.8h-2.74c.1-2.85 2.47-4.96 6.01-4.96 3.57 0 5.66 1.96 5.66 5.34v6.42c0 1.25.17 2.68.58 3.02v.41h-2.76c-.15-.55-.28-1.27-.34-2.01a5.5 5.5 0 0 1-4.7 2.42m-2.12-4.45c0 1.4 1.19 2.27 2.7 2.27 2.55 0 4.05-1.88 4.05-4.2v-1.89c-.57.47-1.33.7-2.43.94l-1.56.3c-1.89.39-2.76 1.14-2.76 2.58m13.43 4.04v-14.78h2.58v2.73c.64-1.84 2.18-3.03 4.49-3.03.24 0 .5.03.67.06v2.6q-.53-.11-1.07-.11c-2.59 0-4.06 1.57-4.06 4.67V801z"}),(0,a.jsx)("path",{className:"f-text-muted",d:"m1324.75 801 7.33-20.3h3.15l7.25 20.3h-2.87l-2.11-6.17h-7.79l-2.14 6.17zm5.78-8.55h6.15l-3.06-8.9zm21.3 8.96c-1.81 0-3.33-.8-4.25-2.43v7.25h-2.6v-20.01h2.6v2.08a4.8 4.8 0 0 1 4.36-2.5c3.83 0 6.01 3.08 6.01 7.8s-2.33 7.81-6.12 7.81m-4.24-7.77c0 3.27 1.36 5.56 3.86 5.56s3.76-2.3 3.76-5.56c0-3.27-1.27-5.62-3.76-5.62-2.5 0-3.86 2.35-3.86 5.62m13.75 7.36v-14.78h2.58v2.73c.64-1.84 2.18-3.03 4.49-3.03.24 0 .5.03.67.06v2.6q-.54-.11-1.07-.11c-2.59 0-4.06 1.57-4.06 4.67V801z"}),(0,a.jsx)("path",{className:"f-text",d:"M1616.01 801v-20.3h4.15l5.17 17.57 5.15-17.58h4.15V801h-2.6v-17.43l-5.17 17.43h-3.07l-5.17-17.43V801zm27.11.41c-2.74 0-4.85-1.66-4.85-4.36 0-2.83 1.89-4.18 4.66-4.63l2.35-.38c1.72-.29 2.41-.64 2.41-1.72 0-1.13-.89-2.35-3.02-2.35-1.88 0-3.15 1.05-3.27 2.8h-2.73c.1-2.85 2.46-4.96 6-4.96 3.57 0 5.67 1.96 5.67 5.34v6.42c0 1.25.17 2.68.58 3.02v.41h-2.76a10 10 0 0 1-.34-2.01 5.5 5.5 0 0 1-4.7 2.42m-2.13-4.45c0 1.4 1.19 2.27 2.71 2.27 2.54 0 4.05-1.88 4.05-4.2v-1.89a5.5 5.5 0 0 1-2.44.94l-1.56.3c-1.88.39-2.76 1.14-2.76 2.58m14.29 9.66q-.97 0-1.69-.23v-2.37c.44.17.94.2 1.19.2 1.53 0 2.31-.84 3.22-3.23l-5.35-14.77h2.83l3.91 11.41 3.63-11.41h2.78l-5.48 15.8c-1.06 3.07-2.63 4.6-5.04 4.6"}),(0,a.jsxs)("g",{className:m===null?"hover":"hover is-on","aria-hidden":"true",children:[(0,a.jsx)("g",{className:"cursor",style:{transform:`translateX(${s.x}px)`},children:(0,a.jsx)("path",{className:"s-text",strokeOpacity:.2,strokeWidth:2,d:`M0 ${l.top}V739`})}),(0,a.jsx)("circle",{className:"marker f-accent",r:"14",style:{transform:`translate(${s.x}px, ${s.y}px)`}}),(0,a.jsxs)("g",{className:"tooltip",style:{transform:`translate(${y.x}px, ${y.y}px)`},children:[(0,a.jsx)("rect",{className:"f-surface s-stroke",width:f.w,height:f.h,rx:"8",strokeWidth:2}),(0,a.jsx)("text",{className:"t-date",x:"24",y:"40",children:s.label}),(0,a.jsx)("circle",{className:"f-accent",cx:"34",cy:"70",r:"8"}),(0,a.jsx)("text",{className:"t-value",x:"54",y:"80",children:s.value})]})]}),(0,a.jsx)("rect",{className:"hit",x:l.x0,y:l.top,width:l.x1-l.x0,height:l.bottom-l.top+60,fill:"transparent",role:"slider",tabIndex:0,"aria-label":"Month","aria-valuemin":0,"aria-valuemax":v.length-1,"aria-valuenow":m??0,"aria-valuetext":`${s.label}: ${s.value} token spend`,onPointerMove:g,onPointerDown:g,onPointerLeave:t=>{t.pointerType==="mouse"&&!t.currentTarget.matches(":focus-visible")&&d(null)},onFocus:()=>d(t=>t??0),onBlur:()=>d(null),onKeyDown:j})]})})}function I(r){const e=`.${r}`;return`
${e} {
  --_bg: var(--diagram-bg, #1C1C1C);
  --_surface: var(--diagram-surface, #262626);
  --_surface-accent: color-mix(in srgb, var(--_accent) 5%, var(--_surface));
  --_surface-accent-2: color-mix(in srgb, var(--_accent-2) 5%, var(--_surface));
  --_area: color-mix(in srgb, var(--_accent) 18%, var(--_bg));
  --_stroke: var(--diagram-stroke, #373737);
  --_divider: var(--diagram-divider, #505050);
  --_text: var(--diagram-text, #F1F1F3);
  --_text-muted: var(--diagram-text-muted, #BFC0C4);
  --_text-subtle: var(--diagram-text-subtle, #808080);
  --_connector: var(--diagram-connector, var(--_text-muted));
  --_accent: var(--diagram-accent, #579EFF);
  --_accent-2: var(--diagram-accent-2, #F3A4E7);
  --_accent-3: var(--diagram-accent-3, #FF9C62);
  --_success: var(--diagram-success, #4AD29A);
  --_danger: var(--diagram-danger, #F71D1D);

  --_arrow-dur: 800ms;
  --_arrow-ease: cubic-bezier(0.13, 0.55, 0.29, 1);

  --_fade-ease: cubic-bezier(0.61, 1, 0.88, 1);

  --_march-dur: 0.8s;
  font-family: inherit;
}
${e} svg { display: block; width: 100%; height: auto; }

@media (max-width: 640px) {
  ${e} { overflow-x: auto; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; }
  ${e} svg { min-width: 760px; }
}
${e} .bg { fill: var(--_bg); }
${e} .f-bg { fill: var(--_bg); }
${e} .s-bg { stroke: var(--_bg); }
${e} .f-surface { fill: var(--_surface); }
${e} .s-surface { stroke: var(--_surface); }
${e} .f-surface-accent { fill: var(--_surface-accent); }
${e} .s-surface-accent { stroke: var(--_surface-accent); }
${e} .f-surface-accent-2 { fill: var(--_surface-accent-2); }
${e} .s-surface-accent-2 { stroke: var(--_surface-accent-2); }
${e} .f-area { fill: var(--_area); }
${e} .s-area { stroke: var(--_area); }
${e} .f-stroke { fill: var(--_stroke); }
${e} .s-stroke { stroke: var(--_stroke); }
${e} .f-divider { fill: var(--_divider); }
${e} .s-divider { stroke: var(--_divider); }
${e} .f-text { fill: var(--_text); }
${e} .s-text { stroke: var(--_text); }
${e} .f-text-muted { fill: var(--_text-muted); }
${e} .s-text-muted { stroke: var(--_text-muted); }
${e} .f-text-subtle { fill: var(--_text-subtle); }
${e} .s-text-subtle { stroke: var(--_text-subtle); }
${e} .f-connector { fill: var(--_connector); }
${e} .s-connector { stroke: var(--_connector); }
${e} .f-accent { fill: var(--_accent); }
${e} .s-accent { stroke: var(--_accent); }
${e} .f-accent-2 { fill: var(--_accent-2); }
${e} .s-accent-2 { stroke: var(--_accent-2); }
${e} .f-accent-3 { fill: var(--_accent-3); }
${e} .s-accent-3 { stroke: var(--_accent-3); }
${e} .f-success { fill: var(--_success); }
${e} .s-success { stroke: var(--_success); }
${e} .f-danger { fill: var(--_danger); }
${e} .s-danger { stroke: var(--_danger); }
${e} .reveal { fill: none; stroke: #fff; stroke-dasharray: 1 2; stroke-dashoffset: 0; }
${e} .flow--bg { --_flow-color: var(--_bg); }
${e} .flow--surface { --_flow-color: var(--_surface); }
${e} .flow--surface-accent { --_flow-color: var(--_surface-accent); }
${e} .flow--surface-accent-2 { --_flow-color: var(--_surface-accent-2); }
${e} .flow--area { --_flow-color: var(--_area); }
${e} .flow--stroke { --_flow-color: var(--_stroke); }
${e} .flow--divider { --_flow-color: var(--_divider); }
${e} .flow--text { --_flow-color: var(--_text); }
${e} .flow--text-muted { --_flow-color: var(--_text-muted); }
${e} .flow--text-subtle { --_flow-color: var(--_text-subtle); }
${e} .flow--connector { --_flow-color: var(--_connector); }
${e} .flow--accent { --_flow-color: var(--_accent); }
${e} .flow--accent-2 { --_flow-color: var(--_accent-2); }
${e} .flow--accent-3 { --_flow-color: var(--_accent-3); }
${e} .flow--success { --_flow-color: var(--_success); }
${e} .flow--danger { --_flow-color: var(--_danger); }
${e} .flow { fill: none; stroke: var(--diagram-flow, var(--_flow-color, var(--_accent))); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 2 12; opacity: 0; }
${e} .node, ${e} .item, ${e} .pop, ${e} .grow-x, ${e} .wipe { transform-box: fill-box; }

${e} .node { animation: ${r}-fade 0.6s var(--_fade-ease) var(--delay, 0s) both paused; }
${e} .item { animation: ${r}-fade 0.6s var(--_fade-ease) var(--delay, 0s) both paused; }
${e} .reveal { animation: ${r}-draw var(--_arrow-dur) var(--_arrow-ease) var(--delay, 0s) both paused; }
${e} .reveal--slow { animation: ${r}-draw var(--dur, 1.4s) var(--_arrow-ease) var(--delay, 0s) both paused; }
${e} .tip { animation: ${r}-fade 0.2s ease-out calc(var(--delay, 0s) + var(--_arrow-dur) * 0.6) both paused; }
${e} .flow {
  animation:
    ${r}-flow-in 0.4s ease-out calc(var(--delay, 0s) + var(--_arrow-dur)) both paused,
    ${r}-flow 3s linear calc(var(--delay, 0s) + var(--_arrow-dur)) infinite paused;
}
${e} .label { animation: ${r}-fade 0.4s ease-out var(--delay, 0s) both paused; }
${e} .march { animation: ${r}-march var(--_march-dur) linear calc(var(--delay, 0s) + var(--_arrow-dur)) infinite paused; }
${e} .track { animation: ${r}-fade 0.3s ease-out var(--delay, 0s) both paused; }
${e} .fade { animation: ${r}-fade var(--dur, 0.6s) ease-out var(--delay, 0s) both paused; }
${e} .pop { transform-origin: center; animation: ${r}-pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) var(--delay, 0s) both paused; }
${e} .grow-x { transform-origin: left center; animation: ${r}-grow-x var(--dur, 0.45s) var(--ease, cubic-bezier(0.65, 0, 0.35, 1)) var(--delay, 0s) both paused; }
${e} .wipe { transform-origin: left center; animation: ${r}-grow-x var(--dur, 1.4s) var(--_arrow-ease) var(--delay, 0s) both paused; }

${e} .hover { opacity: 0; pointer-events: none; }
${e} .hover.is-on { opacity: 1; }
${e} .hit { cursor: crosshair; outline: none; touch-action: pan-x pan-y; }
${e} .t-date { font-size: 24px; fill: var(--_text-muted); }
${e} .t-value { font-size: 30px; font-weight: 600; fill: var(--_text); font-variant-numeric: tabular-nums; }
${e} .hit:focus-visible { stroke: var(--_accent); stroke-width: 3; }
${e}:has(.hit:focus-visible) .tooltip rect { stroke: var(--_accent); }
${e}.is-playing * { animation-play-state: running; }

@keyframes ${r}-draw { from { stroke-dashoffset: 1; } }
@keyframes ${r}-fade { from { opacity: 0; } }
@keyframes ${r}-pop { from { opacity: 0; transform: scale(0); } }
@keyframes ${r}-grow-x { from { transform: scaleX(0); } }
@keyframes ${r}-flow-in { to { opacity: 0.5; } }
@keyframes ${r}-flow { to { stroke-dashoffset: -140; } }
@keyframes ${r}-march { to { stroke-dashoffset: var(--march); } }

${e}.is-static * { animation: none; }
${e}.is-static .flow { display: none; }
@media (prefers-reduced-motion: reduce) {
  ${e} :is(.cursor, .marker, .tooltip, .hover) { transition: none; }
  ${e} :is(.node, .item, .reveal, .tip, .flow, .label, .fade, .pop, .grow-x, .wipe, .track, .march) { animation: none; }
  ${e} .flow { display: none; }
}
`}export{S as default};
