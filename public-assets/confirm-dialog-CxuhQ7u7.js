import{o as s}from"./rolldown-runtime-CqhhksZQ.js";import{i as c,r as p}from"./vendor-react-y4a1admm.js";import{Np as r,gV as a}from"./app-shared-DOEB0Bip.js";import{_ as f,g as i}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new n.Error().stack;t&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[t]="29281f62-c33e-47f8-9e47-73929637c403",n._sentryDebugIdIdentifier="sentry-dbid-29281f62-c33e-47f8-9e47-73929637c403")})()}catch{}var l=s(c(),1),e=p();function d(){return(0,e.jsxs)(f,{title:"Confirm Dialog",description:"A pre-built confirmation dialog. Use for actions that need explicit user approval before proceeding.",children:[(0,e.jsx)(i,{label:"Default",code:`<Button variant="inverse" onClick={() => setOpen1(true)}>Confirm action</Button>
<ConfirmDialog
  open={open1}
  onOpenChange={setOpen1}
  title="Confirm action"
  description="Are you sure you want to proceed?"
  actions={{ confirm: { label: "Confirm", onClick: handleConfirm } }}
/>`,children:(0,e.jsx)(u,{})}),(0,e.jsx)(i,{label:"Destructive",code:`<Button variant="inverse" onClick={() => setOpen2(true)}>Delete project</Button>
<ConfirmDialog
  open={open2}
  onOpenChange={setOpen2}
  title="Delete project"
  description="This action cannot be undone."
  intent="destructive"
  actions={{
    confirm: { label: "Delete", onClick: handleDelete },
  }}
/>`,children:(0,e.jsx)(m,{})})]})}function u(){const[n,t]=(0,l.useState)(!1),o=()=>window.alert("Action confirmed");return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(a,{variant:"inverse",onClick:()=>t(!0),label:"Confirm action"}),(0,e.jsx)(r,{open:n,onOpenChange:t,title:"Confirm action",description:"Are you sure you want to proceed?",actions:{confirm:{label:"Confirm",onClick:o}}})]})}function m(){const[n,t]=(0,l.useState)(!1),o=()=>window.alert("Project deleted");return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(a,{variant:"inverse",onClick:()=>t(!0),label:"Delete project"}),(0,e.jsx)(r,{open:n,onOpenChange:t,title:"Delete project",description:"This action cannot be undone.",intent:"destructive",actions:{confirm:{label:"Delete",onClick:o}}})]})}var h=d;export{h as component};
