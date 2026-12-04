import{XV as s,bh as l,db as n,wh as a}from"./app-shared-DOEB0Bip.js";import{t as c}from"./editor-leaf-icons-CMSQ8_Mb.js";import{QS as r,_ as o,g as t}from"./app-lazy-shared-BoIVKuDw.js";import{r as u}from"./vendor-react-y4a1admm.js";try{(function(){var i=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},d=new i.Error().stack;d&&(i._sentryDebugIds=i._sentryDebugIds||{},i._sentryDebugIds[d]="10890fb2-4e4a-4e55-81a4-87d288f9a751",i._sentryDebugIdIdentifier="sentry-dbid-10890fb2-4e4a-4e55-81a4-87d288f9a751")})()}catch{}var e=u();function g(){return(0,e.jsxs)(o,{title:"Badge",description:"A small label for categorizing or marking items. Use for status indicators, counts, or tags.",children:[(0,e.jsxs)(t,{label:"Variants",className:"flex-row",code:`<Badge variant="solid">Solid</Badge>
<Badge variant="muted">Muted</Badge>
<Badge variant="outline">Outline</Badge>`,children:[(0,e.jsx)(n,{variant:"solid",children:"Solid"}),(0,e.jsx)(n,{variant:"muted",children:"Muted"}),(0,e.jsx)(n,{variant:"outline",children:"Outline"})]}),(0,e.jsxs)(t,{label:"Intents",className:"flex-row",code:`<Badge intent="default">Default</Badge>
<Badge intent="accent">Accent</Badge>
<Badge intent="destructive">Destructive</Badge>
<Badge intent="attention">Attention</Badge>
<Badge intent="positive">Positive</Badge>
<Badge intent="special">Special</Badge>`,children:[(0,e.jsx)(n,{intent:"default",children:"Default"}),(0,e.jsx)(n,{intent:"accent",children:"Accent"}),(0,e.jsx)(n,{intent:"destructive",children:"Destructive"}),(0,e.jsx)(n,{intent:"attention",children:"Attention"}),(0,e.jsx)(n,{intent:"positive",children:"Positive"}),(0,e.jsx)(n,{intent:"special",children:"Special"})]}),(0,e.jsxs)(t,{label:"Outline intents",className:"flex-row",code:`<Badge variant="outline" intent="default">Default</Badge>
<Badge variant="outline" intent="accent">Accent</Badge>
<Badge variant="outline" intent="destructive">Destructive</Badge>
<Badge variant="outline" intent="attention">Attention</Badge>
<Badge variant="outline" intent="positive">Positive</Badge>
<Badge variant="outline" intent="special">Special</Badge>`,children:[(0,e.jsx)(n,{variant:"outline",intent:"default",children:"Default"}),(0,e.jsx)(n,{variant:"outline",intent:"accent",children:"Accent"}),(0,e.jsx)(n,{variant:"outline",intent:"destructive",children:"Destructive"}),(0,e.jsx)(n,{variant:"outline",intent:"attention",children:"Attention"}),(0,e.jsx)(n,{variant:"outline",intent:"positive",children:"Positive"}),(0,e.jsx)(n,{variant:"outline",intent:"special",children:"Special"})]}),(0,e.jsxs)(t,{label:"Solid intents",className:"flex-row",code:`<Badge variant="solid" intent="default">Default</Badge>
<Badge variant="solid" intent="accent">Accent</Badge>
<Badge variant="solid" intent="destructive">Destructive</Badge>
<Badge variant="solid" intent="attention">Attention</Badge>
<Badge variant="solid" intent="positive">Positive</Badge>
<Badge variant="solid" intent="special">Special</Badge>`,children:[(0,e.jsx)(n,{variant:"solid",intent:"default",children:"Default"}),(0,e.jsx)(n,{variant:"solid",intent:"accent",children:"Accent"}),(0,e.jsx)(n,{variant:"solid",intent:"destructive",children:"Destructive"}),(0,e.jsx)(n,{variant:"solid",intent:"attention",children:"Attention"}),(0,e.jsx)(n,{variant:"solid",intent:"positive",children:"Positive"}),(0,e.jsx)(n,{variant:"solid",intent:"special",children:"Special"})]}),(0,e.jsxs)(t,{label:"With icons",className:"flex-row",code:`<Badge variant="outline" intent="positive" icon={CheckCircleIcon}>Succeeded</Badge>
<Badge variant="outline" intent="destructive" icon={XCircleIcon}>Failed</Badge>
<Badge variant="outline" intent="accent" icon={ProgressActivityIcon}>Running</Badge>
<Badge variant="outline" intent="attention" icon={WarningTriangleIcon}>Timed out</Badge>
<Badge variant="outline" icon={XCircleIcon} iconPosition="end">Cancelled</Badge>`,children:[(0,e.jsx)(n,{variant:"outline",intent:"positive",icon:a,children:"Succeeded"}),(0,e.jsx)(n,{variant:"outline",intent:"destructive",icon:r,children:"Failed"}),(0,e.jsx)(n,{variant:"outline",intent:"accent",icon:c,children:"Running"}),(0,e.jsx)(n,{variant:"outline",intent:"attention",icon:l,children:"Timed out"}),(0,e.jsx)(n,{variant:"outline",icon:r,iconPosition:"end",children:"Cancelled"})]}),(0,e.jsx)(B,{}),(0,e.jsx)(t,{label:"Spinning icon",className:"flex-row items-center",code:`<Badge variant="outline" intent="accent">
  <Spinner />
  Running
</Badge>`,children:(0,e.jsxs)(n,{variant:"outline",intent:"accent",children:[(0,e.jsx)(s,{}),"Running"]})}),(0,e.jsxs)(t,{label:"Sizes",className:"flex-row items-center",code:`<Badge size="xs">Extra small</Badge>
<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>`,children:[(0,e.jsx)(n,{size:"xs",children:"Extra small"}),(0,e.jsx)(n,{size:"sm",children:"Small"}),(0,e.jsx)(n,{size:"md",children:"Medium"})]}),(0,e.jsxs)(t,{label:"Rounded",className:"flex-row",code:`<Badge rounded>Rounded</Badge>
<Badge variant="solid" intent="accent" rounded>Pro</Badge>
<Badge variant="outline" intent="special" rounded>AI</Badge>`,children:[(0,e.jsx)(n,{rounded:!0,children:"Rounded"}),(0,e.jsx)(n,{variant:"solid",intent:"accent",rounded:!0,children:"Pro"}),(0,e.jsx)(n,{variant:"outline",intent:"special",rounded:!0,children:"AI"})]})]})}var v=["xs","sm","md","lg"];function B(){return(0,e.jsx)(t,{label:"Rounded badges with circular icons",className:"flex-col items-start gap-3",code:`{(["xs", "sm", "md", "lg"] as const).map((size) => (
  <div key={size} className="flex flex-wrap items-center gap-2">
    <Badge rounded size={size}>No icon</Badge>
    <Badge rounded size={size} icon={WarningTriangleIcon}>Warning</Badge>
    <Badge rounded size={size} icon={CheckCircleIcon}>Circular</Badge>
    <Badge rounded size={size} icon={CheckCircleIcon} iconPosition="end">
      Circular
    </Badge>
    <Badge rounded size={size}>
      <Spinner />
      Spinner
    </Badge>
  </div>
))}`,children:v.map(i=>(0,e.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,e.jsx)("span",{className:"text-tertiary-pulse w-8 text-xs font-medium",children:i}),(0,e.jsx)(n,{rounded:!0,size:i,children:"No icon"}),(0,e.jsx)(n,{rounded:!0,size:i,icon:l,children:"Warning"}),(0,e.jsx)(n,{rounded:!0,size:i,icon:a,children:"Circular"}),(0,e.jsx)(n,{rounded:!0,size:i,icon:a,iconPosition:"end",children:"Circular"}),(0,e.jsxs)(n,{rounded:!0,size:i,children:[(0,e.jsx)(s,{}),"Spinner"]})]},i))})}var p=g;export{p as component};
