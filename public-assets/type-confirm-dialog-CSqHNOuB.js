import{o as i}from"./rolldown-runtime-CqhhksZQ.js";import{i as r,r as a}from"./vendor-react-y4a1admm.js";import{gV as s}from"./app-shared-DOEB0Bip.js";import{ln as l}from"./settings-shared-leaves-CRNLk7Eg.js";import{_ as c,g as p}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="e602fb71-700a-4aa4-9ee3-90d9d2c7b858",e._sentryDebugIdIdentifier="sentry-dbid-e602fb71-700a-4aa4-9ee3-90d9d2c7b858")})()}catch{}var d=i(r(),1),n=a();function f(){return(0,n.jsx)(c,{title:"Type Confirm Dialog",description:"A confirmation dialog that requires typing a specific phrase. Use for high-risk destructive actions.",children:(0,n.jsx)(p,{code:`<Button variant="inverse" onClick={() => setOpen(true)}>Delete workspace</Button>
<TypeConfirmDialog
  open={open}
  onOpenChange={setOpen}
  title="Delete workspace"
  description="Type 'DELETE' to confirm."
  confirmationText="DELETE"
  intent="destructive"
  actions={{
    confirm: { label: "Delete", onClick: handleDelete },
    cancel: { label: "Cancel" },
  }}
/>`,children:(0,n.jsx)(m,{})})})}function m(){const[e,t]=(0,d.useState)(!1),o=()=>window.alert("Workspace deleted");return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(s,{variant:"inverse",onClick:()=>t(!0),label:"Delete workspace"}),(0,n.jsx)(l,{open:e,onOpenChange:t,title:"Delete workspace",description:"Type 'DELETE' to confirm.",confirmationText:"DELETE",intent:"destructive",actions:{confirm:{label:"Delete",onClick:o},cancel:{label:"Cancel"}}})]})}var E=f;export{E as component};
