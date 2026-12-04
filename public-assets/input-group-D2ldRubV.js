import{o as p}from"./rolldown-runtime-CqhhksZQ.js";import{i,r as d}from"./vendor-react-y4a1admm.js";import{_ as c,a as o,c as a,f as x,s,u as l}from"./ui-password-input-DcMJ_jxv.js";import{Bu as m}from"./dashboard-boot-shared-DZp3E3n9.js";import{Z as h}from"./login-shared-leaves-CMQnv5LC.js";import{_ as I}from"./dashboard-boot-icons-Bx6Qyx3G.js";import{Zt as u}from"./settings-shared-leaves-CRNLk7Eg.js";import{RH as f}from"./app-shared-DOEB0Bip.js";import{_ as j,g as r}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new n.Error().stack;t&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[t]="2ecb2f7a-f2cb-4c12-a5d5-1b3284cb0cc8",n._sentryDebugIdIdentifier="sentry-dbid-2ecb2f7a-f2cb-4c12-a5d5-1b3284cb0cc8")})()}catch{}var G=p(i(),1),e=d();function b(){const[n,t]=(0,G.useState)(!1);return(0,e.jsxs)(s,{children:[(0,e.jsx)(a,{children:(0,e.jsx)(h,{size:"small"})}),(0,e.jsx)(l,{type:n?"text":"password",placeholder:"Enter password",defaultValue:"supersecret"}),(0,e.jsx)(a,{align:"inline-end",children:(0,e.jsx)(o,{type:"button",size:"icon-xs","aria-label":n?"Hide password":"Show password",onClick:()=>t(!n),children:n?(0,e.jsx)(m,{size:"small"}):(0,e.jsx)(c,{size:"small"})})})]})}function w(){return(0,e.jsxs)(j,{title:"Input Group",description:"An input with attached addons like icons, text, or buttons. Use to combine an input with contextual affordances.",children:[(0,e.jsx)(r,{className:"items-start",label:"With icon",code:`<InputGroup>
  <InputGroupAddon><SearchIcon size="small" /></InputGroupAddon>
  <InputGroupInput placeholder="Search..." />
</InputGroup>`,children:(0,e.jsxs)("div",{className:"flex w-full max-w-sm flex-col gap-4",children:[(0,e.jsxs)(s,{children:[(0,e.jsx)(a,{children:(0,e.jsx)(u,{size:"small"})}),(0,e.jsx)(l,{placeholder:"Search..."})]}),(0,e.jsxs)(s,{children:[(0,e.jsx)(a,{children:(0,e.jsx)(I,{size:"small"})}),(0,e.jsx)(l,{type:"email",placeholder:"you@example.com"})]}),(0,e.jsx)(b,{})]})}),(0,e.jsx)(r,{label:"Validation and disabled states",className:"items-start",code:`<InputGroup error>
  <InputGroupInput defaultValue="invalid-domain" />
</InputGroup>

<InputGroup disabled>
  <InputGroupInput defaultValue="Read only while saving" />
  <InputGroupButton>Save</InputGroupButton>
</InputGroup>`,children:(0,e.jsxs)("div",{className:"flex w-full max-w-sm flex-col gap-4",children:[(0,e.jsx)(s,{error:{invalid:!0},children:(0,e.jsx)(l,{defaultValue:"invalid-domain","aria-label":"Invalid domain"})}),(0,e.jsxs)(s,{disabled:!0,children:[(0,e.jsx)(l,{defaultValue:"Read only while saving","aria-label":"Disabled value"}),(0,e.jsx)(o,{children:"Save"})]})]})}),(0,e.jsx)(r,{label:"Prefix text",className:"items-start",code:`<InputGroup>
  <InputGroupAddon>
    <InputGroupText>https://</InputGroupText>
  </InputGroupAddon>
  <InputGroupInput placeholder="example.com" />
</InputGroup>`,children:(0,e.jsx)("div",{className:"flex w-full max-w-sm flex-col gap-4",children:(0,e.jsxs)(s,{children:[(0,e.jsx)(a,{children:(0,e.jsx)(x,{children:"https://"})}),(0,e.jsx)(l,{placeholder:"example.com"})]})})}),(0,e.jsx)(r,{label:"Suffix button",className:"items-start",code:`<InputGroup>
  <InputGroupInput placeholder="Search..." />
  <InputGroupAddon align="inline-end">
    <InputGroupButton>
      <SearchIcon />
    </InputGroupButton>
  </InputGroupAddon>
</InputGroup>`,children:(0,e.jsx)("div",{className:"flex w-full max-w-sm flex-col gap-4",children:(0,e.jsxs)(s,{children:[(0,e.jsx)(l,{placeholder:"Search..."}),(0,e.jsx)(a,{align:"inline-end",children:(0,e.jsx)(o,{children:(0,e.jsx)(u,{})})})]})})}),(0,e.jsx)(r,{label:"Keyboard shortcut",className:"items-start",code:`<InputGroup>
  <InputGroupInput placeholder="Search..." />
  <InputGroupAddon align="inline-end">
    <Kbd>mod K</Kbd>
  </InputGroupAddon>
</InputGroup>`,children:(0,e.jsx)("div",{className:"flex w-full max-w-sm flex-col gap-4",children:(0,e.jsxs)(s,{children:[(0,e.jsx)(l,{placeholder:"Search..."}),(0,e.jsx)(a,{align:"inline-end",children:(0,e.jsx)(f,{children:"mod K"})})]})})})]})}var E=w;export{E as component};
