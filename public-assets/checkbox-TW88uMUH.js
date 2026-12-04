import{Kf as t}from"./dashboard-shared-DZkd_t5c.js";import{k as a}from"./ui-password-input-DcMJ_jxv.js";import{_ as l,g as d}from"./app-lazy-shared-BoIVKuDw.js";import{r}from"./vendor-react-y4a1admm.js";try{(function(){var s=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},i=new s.Error().stack;i&&(s._sentryDebugIds=s._sentryDebugIds||{},s._sentryDebugIds[i]="189c7fd2-7eb1-4102-b6b2-31a570aa4f64",s._sentryDebugIdIdentifier="sentry-dbid-189c7fd2-7eb1-4102-b6b2-31a570aa4f64")})()}catch{}var e=r();function n(){return(0,e.jsx)(l,{title:"Checkbox",description:"A toggleable control for selecting one or more options. Use in forms for boolean or multi-select choices.",children:(0,e.jsxs)(d,{className:"items-start",code:`<div className="flex items-center gap-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms and conditions</Label>
</div>
<div className="flex items-center gap-2">
  <Checkbox id="checked" defaultChecked />
  <Label htmlFor="checked">Checked by default</Label>
</div>
<div className="flex items-center gap-2">
  <Checkbox id="partial" checked={false} indeterminate />
  <Label htmlFor="partial">Partially selected</Label>
</div>
<div className="flex items-center gap-2">
  <Checkbox id="disabled" disabled />
  <Label htmlFor="disabled">Disabled</Label>
</div>`,children:[(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)(t,{id:"terms"}),(0,e.jsx)(a,{htmlFor:"terms",children:"Accept terms and conditions"})]}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)(t,{id:"checked",defaultChecked:!0}),(0,e.jsx)(a,{htmlFor:"checked",children:"Checked by default"})]}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)(t,{id:"partial",checked:!1,indeterminate:!0}),(0,e.jsx)(a,{htmlFor:"partial",children:"Partially selected"})]}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)(t,{id:"disabled",disabled:!0}),(0,e.jsx)(a,{htmlFor:"disabled",children:"Disabled"})]})]})})}var h=n;export{h as component};
