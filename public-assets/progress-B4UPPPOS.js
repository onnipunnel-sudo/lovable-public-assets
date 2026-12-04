import{Ad as t}from"./dashboard-boot-shared-DZp3E3n9.js";import{Ew as a,_ as i,g as l}from"./app-lazy-shared-BoIVKuDw.js";import{r as o}from"./vendor-react-y4a1admm.js";try{(function(){var s=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},r=new s.Error().stack;r&&(s._sentryDebugIds=s._sentryDebugIds||{},s._sentryDebugIds[r]="bd862de2-1c77-47fe-b93a-b8d91e3931ea",s._sentryDebugIdIdentifier="sentry-dbid-bd862de2-1c77-47fe-b93a-b8d91e3931ea")})()}catch{}var e=o();function n(){return(0,e.jsxs)(i,{title:"Progress",description:"Use Progress for task completion and loading. Use Meter for a scalar value within a known range.",children:[(0,e.jsx)(l,{className:"items-stretch",label:"Values",code:`<div className="flex w-full flex-col gap-4">
  <Progress value={0} aria-label="Queued task progress" />
  <Progress value={33} aria-label="Started task progress" />
  <Progress value={66} aria-label="Active task progress" />
  <Progress value={100} aria-label="Completed task progress" />
</div>`,children:(0,e.jsxs)("div",{className:"flex w-full flex-col gap-4",children:[(0,e.jsx)(a,{value:0,"aria-label":"Queued task progress"}),(0,e.jsx)(a,{value:33,"aria-label":"Started task progress"}),(0,e.jsx)(a,{value:66,"aria-label":"Active task progress"}),(0,e.jsx)(a,{value:100,"aria-label":"Completed task progress"})]})}),(0,e.jsx)(l,{className:"items-stretch",label:"Sizes",code:`<div className="flex w-full flex-col gap-4">
  <Progress value={64} size="xs" aria-label="Extra-small progress" />
  <Progress value={64} size="sm" aria-label="Small progress" />
  <Progress value={64} size="md" aria-label="Medium progress" />
  <Progress value={64} size="lg" aria-label="Large progress" />
  <Progress value={64} size="xl" aria-label="Extra-large progress" />
</div>`,children:(0,e.jsxs)("div",{className:"flex w-full flex-col gap-4",children:[(0,e.jsx)(a,{value:64,size:"xs","aria-label":"Extra-small progress"}),(0,e.jsx)(a,{value:64,size:"sm","aria-label":"Small progress"}),(0,e.jsx)(a,{value:64,size:"md","aria-label":"Medium progress"}),(0,e.jsx)(a,{value:64,size:"lg","aria-label":"Large progress"}),(0,e.jsx)(a,{value:64,size:"xl","aria-label":"Extra-large progress"})]})}),(0,e.jsx)(l,{className:"items-stretch",label:"Intents",code:`<div className="flex w-full flex-col gap-4">
  <Progress value={64} intent="neutral" aria-label="Neutral progress" />
  <Progress value={64} intent="accent" aria-label="Accent progress" />
  <Progress value={64} intent="positive" aria-label="Positive progress" />
  <Progress value={64} intent="attention" aria-label="Attention progress" />
  <Progress value={64} intent="destructive" aria-label="Destructive progress" />
</div>`,children:(0,e.jsxs)("div",{className:"flex w-full flex-col gap-4",children:[(0,e.jsx)(a,{value:64,intent:"neutral","aria-label":"Neutral progress"}),(0,e.jsx)(a,{value:64,intent:"accent","aria-label":"Accent progress"}),(0,e.jsx)(a,{value:64,intent:"positive","aria-label":"Positive progress"}),(0,e.jsx)(a,{value:64,intent:"attention","aria-label":"Attention progress"}),(0,e.jsx)(a,{value:64,intent:"destructive","aria-label":"Destructive progress"})]})}),(0,e.jsx)(l,{className:"items-stretch",label:"Indeterminate",code:'<Progress value={null} intent="accent" aria-label="Building project" />',children:(0,e.jsx)("div",{className:"w-full",children:(0,e.jsx)(a,{value:null,intent:"accent","aria-label":"Building project"})})}),(0,e.jsx)(l,{className:"items-stretch",label:"Meter",code:`<Meter
  value={32}
  max={50}
  intent="attention"
  aria-label="Storage used"
  aria-valuetext="32 GB of 50 GB"
/>`,children:(0,e.jsx)("div",{className:"w-full",children:(0,e.jsx)(t,{value:32,max:50,intent:"attention","aria-label":"Storage used","aria-valuetext":"32 GB of 50 GB"})})})]})}var d=n;export{d as component};
