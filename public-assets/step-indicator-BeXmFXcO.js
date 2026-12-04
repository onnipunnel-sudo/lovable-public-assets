import{o as p}from"./rolldown-runtime-CqhhksZQ.js";import{i,r as c}from"./vendor-react-y4a1admm.js";import{gV as o}from"./app-shared-DOEB0Bip.js";import{LT as l,_ as d,g as s}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var t=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},a=new t.Error().stack;a&&(t._sentryDebugIds=t._sentryDebugIds||{},t._sentryDebugIds[a]="bc465dfb-b30c-4786-9020-5f508ef5d938",t._sentryDebugIdIdentifier="sentry-dbid-bc465dfb-b30c-4786-9020-5f508ef5d938")})()}catch{}var r=p(i(),1),e=c(),n=(t,a)=>`Step ${t} of ${a}`;function x(){return(0,e.jsxs)(d,{title:"Step Indicator",description:"Tracks position in a multi-step flow. Read-only by default; pass onStepSelect to let people jump between steps.",children:[(0,e.jsx)(s,{label:"Read-only",code:`<StepIndicator
  stepCount={4}
  activeIndex={1}
  aria-label="Campaign setup progress"
  formatStepLabel={(step, total) => \`Step \${step} of \${total}\`}
/>`,children:(0,e.jsx)(l,{stepCount:4,activeIndex:1,"aria-label":"Campaign setup",formatStepLabel:n})}),(0,e.jsx)(s,{label:"Navigable",code:`<StepIndicator
  stepCount={4}
  activeIndex={step}
  onStepSelect={setStep}
  aria-label="Onboarding steps"
  formatStepLabel={(step, total) => \`Step \${step} of \${total}\`}
/>`,children:(0,e.jsx)(m,{})}),(0,e.jsx)(s,{label:"Backward only",code:`<StepIndicator
  stepCount={4}
  activeIndex={step}
  onStepSelect={setStep}
  maxSelectableIndex={step}
  aria-label="Approval steps"
  formatStepLabel={(step, total) => \`Step \${step} of \${total}\`}
/>`,children:(0,e.jsx)(b,{})}),(0,e.jsx)(s,{label:"Progress states",code:"<StepIndicator stepCount={5} activeIndex={2} … />",children:(0,e.jsxs)("div",{className:"flex flex-col items-center gap-2",children:[(0,e.jsx)(l,{stepCount:5,activeIndex:2,"aria-label":"States",formatStepLabel:n}),(0,e.jsx)("p",{className:"text-tertiary-pulse text-sm",children:"Two complete, one current, two upcoming."})]})})]})}function m(){const[t,a]=(0,r.useState)(1);return(0,e.jsxs)("div",{className:"flex flex-col items-center gap-3",children:[(0,e.jsx)(l,{stepCount:4,activeIndex:t,onStepSelect:a,"aria-label":"Onboarding steps",formatStepLabel:n}),(0,e.jsxs)("p",{className:"text-tertiary-pulse text-sm",children:["Step ",t+1," of 4 — click a step or use the arrow keys."]})]})}function b(){const[t,a]=(0,r.useState)(0);return(0,e.jsxs)("div",{className:"flex flex-col items-center gap-3",children:[(0,e.jsx)(l,{stepCount:4,activeIndex:t,onStepSelect:a,maxSelectableIndex:t,"aria-label":"Approval steps",formatStepLabel:n}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)(o,{variant:"outline",size:"sm",disabled:t===0,onClick:()=>a(t-1),label:"Back"}),(0,e.jsx)(o,{size:"sm",disabled:t===3,onClick:()=>a(t+1),label:"Next"})]}),(0,e.jsx)("p",{className:"text-tertiary-pulse text-sm",children:"Steps ahead stay announced, but cannot be selected."})]})}var j=x;export{j as component};
