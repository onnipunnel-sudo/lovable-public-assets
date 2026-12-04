import{k as n}from"./ui-password-input-DcMJ_jxv.js";import{Qu as i}from"./dashboard-boot-shared-DZp3E3n9.js";import{_ as d,g as s}from"./app-lazy-shared-BoIVKuDw.js";import{r as l}from"./vendor-react-y4a1admm.js";try{(function(){var a=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new a.Error().stack;t&&(a._sentryDebugIds=a._sentryDebugIds||{},a._sentryDebugIds[t]="1aeb0d58-b5ec-4089-ad93-2259f3801f44",a._sentryDebugIdIdentifier="sentry-dbid-1aeb0d58-b5ec-4089-ad93-2259f3801f44")})()}catch{}var e=l();function r(){return(0,e.jsxs)(d,{title:"Switch",description:"A toggle for turning settings on or off. Use for binary choices that take immediate effect.",children:[(0,e.jsxs)(s,{className:"items-start",code:`<div className="flex items-center gap-2">
  <Switch id="airplane" />
  <Label htmlFor="airplane">Airplane mode</Label>
</div>
<div className="flex items-center gap-2">
  <Switch id="enabled" defaultChecked />
  <Label htmlFor="enabled">Enabled by default</Label>
</div>`,children:[(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)(i,{id:"airplane"}),(0,e.jsx)(n,{htmlFor:"airplane",children:"Airplane mode"})]}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)(i,{id:"enabled",defaultChecked:!0}),(0,e.jsx)(n,{htmlFor:"enabled",children:"Enabled by default"})]})]}),(0,e.jsxs)(s,{label:"Disabled with hint",className:"items-start",code:`// Hover or keyboard-focus the disabled switch to see the reason.
<div className="flex items-center gap-2">
  <Switch id="managed" checked disabled hints={{ disabled: "Managed by your organization" }} />
  <Label htmlFor="managed">SSO enforcement</Label>
</div>

// Hint set but enabled — no tooltip.
<div className="flex items-center gap-2">
  <Switch id="unmanaged" hints={{ disabled: false }} />
  <Label htmlFor="unmanaged">Weekly digest</Label>
</div>`,children:[(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)(i,{id:"managed",checked:!0,disabled:!0,hints:{disabled:"Managed by your organization"}}),(0,e.jsx)(n,{htmlFor:"managed",children:"SSO enforcement"})]}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)(i,{id:"unmanaged",hints:{disabled:!1}}),(0,e.jsx)(n,{htmlFor:"unmanaged",children:"Weekly digest"})]})]})]})}var h=r;export{h as component};
