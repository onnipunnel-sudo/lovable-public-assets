import{Kf as a}from"./dashboard-shared-DZkd_t5c.js";import{_ as t,g as i,iw as n}from"./app-lazy-shared-BoIVKuDw.js";import{A as o,F as d,L as c,N as m,P as p,R as h,j as b}from"./ui-password-input-DcMJ_jxv.js";import{Q as s}from"./login-shared-leaves-CMQnv5LC.js";import{r as F}from"./vendor-react-y4a1admm.js";try{(function(){var l=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},r=new l.Error().stack;r&&(l._sentryDebugIds=l._sentryDebugIds||{},l._sentryDebugIds[r]="73b06748-b316-4053-9616-161f8f71295e",l._sentryDebugIdIdentifier="sentry-dbid-73b06748-b316-4053-9616-161f8f71295e")})()}catch{}var e=F();function x(){return(0,e.jsxs)(t,{title:"Field",description:"A labeled form control with description and error states, id and aria wiring included. Use the Field pattern for the canonical shape; compose FieldRoot + parts for anything else.",children:[(0,e.jsx)(i,{className:"items-stretch",label:"Field pattern",code:`<Field label="Email" description="We'll never share your email.">
  <Input placeholder="you@example.com" />
</Field>`,children:(0,e.jsx)(n,{label:"Email",description:"We'll never share your email.",children:(0,e.jsx)(s,{placeholder:"you@example.com"})})}),(0,e.jsx)(i,{className:"items-stretch",label:"With error",code:`<Field label="Password" error="Password must be at least 8 characters">
  <Input type="password" />
</Field>`,children:(0,e.jsx)(n,{label:"Password",error:"Password must be at least 8 characters",children:(0,e.jsx)(s,{type:"password"})})}),(0,e.jsx)(i,{className:"items-stretch",label:"Optional hint",code:`<Field label="Company" optionalHint="(optional)">
  <Input placeholder="Acme Inc." />
</Field>`,children:(0,e.jsx)(n,{label:"Company",optionalHint:"(optional)",children:(0,e.jsx)(s,{placeholder:"Acme Inc."})})}),(0,e.jsx)(i,{className:"items-stretch",label:"Horizontal (checkbox row)",code:`<Field
  label="Email notifications"
  description="Get an email when someone comments."
  orientation="horizontal"
>
  <Checkbox />
</Field>`,children:(0,e.jsx)(n,{label:"Email notifications",description:"Get an email when someone comments.",orientation:"horizontal",children:(0,e.jsx)(a,{})})}),(0,e.jsx)(i,{className:"items-stretch",label:"Composed from parts",code:`<FieldRoot invalid>
  <FieldLabel>Email</FieldLabel>
  <FieldControl render={<Input />} />
  <FieldDescription>We'll never share your email.</FieldDescription>
  <FieldError match>Invalid email address</FieldError>
</FieldRoot>`,children:(0,e.jsxs)(h,{invalid:!0,children:[(0,e.jsx)(c,{children:"Email"}),(0,e.jsx)(m,{render:(0,e.jsx)(s,{})}),(0,e.jsx)(p,{children:"We'll never share your email."}),(0,e.jsx)(d,{match:!0,children:"Invalid email address"})]})}),(0,e.jsx)(i,{className:"items-stretch",label:"Fieldset",code:`<Fieldset>
  <FieldsetLegend>Shipping address</FieldsetLegend>
  <Field label="Street">
    <Input />
  </Field>
  <Field label="City">
    <Input />
  </Field>
</Fieldset>`,children:(0,e.jsxs)(o,{children:[(0,e.jsx)(b,{children:"Shipping address"}),(0,e.jsx)(n,{label:"Street",children:(0,e.jsx)(s,{})}),(0,e.jsx)(n,{label:"City",children:(0,e.jsx)(s,{})})]})})]})}var g=x;export{g as component};
