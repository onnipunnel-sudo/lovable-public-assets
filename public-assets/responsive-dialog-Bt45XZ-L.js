import{o as l}from"./rolldown-runtime-CqhhksZQ.js";import{i as p,r as c}from"./vendor-react-y4a1admm.js";import{gV as o}from"./app-shared-DOEB0Bip.js";import{Q as d}from"./login-shared-leaves-CMQnv5LC.js";import{id as n}from"./dashboard-shared-DZkd_t5c.js";import{_ as u,g as r}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var i=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},s=new i.Error().stack;s&&(i._sentryDebugIds=i._sentryDebugIds||{},i._sentryDebugIds[s]="1569ff48-6198-4e86-8e02-a7d08a89e6b4",i._sentryDebugIdIdentifier="sentry-dbid-1569ff48-6198-4e86-8e02-a7d08a89e6b4")})()}catch{}var t=l(p(),1),e=c();function g(){return(0,e.jsxs)(u,{title:"Responsive Dialog",description:"A centered Dialog on desktop and a bottom Drawer on mobile, behind one compound API. Shrink the viewport below the md breakpoint to see it switch skins.",children:[(0,e.jsx)(r,{code:`<ResponsiveDialog open={open} onOpenChange={setOpen}>
  <ResponsiveDialog.Trigger>
    <Button variant="inverse">Open</Button>
  </ResponsiveDialog.Trigger>
  <ResponsiveDialog.Content size="md" title="Edit profile">
    <ResponsiveDialog.Description>
      Update your profile details below.
    </ResponsiveDialog.Description>
    <p>Arbitrary form content goes here.</p>
  </ResponsiveDialog.Content>
</ResponsiveDialog>`,children:(0,e.jsx)(v,{})}),(0,e.jsx)(r,{label:"Prevent outside close",code:`<ResponsiveDialog open={open} onOpenChange={setOpen} preventOutsideClose>
  <ResponsiveDialog.Trigger>
    <Button variant="inverse">Open protected</Button>
  </ResponsiveDialog.Trigger>
  <ResponsiveDialog.Content size="xs" title="Unsaved changes">
    <ResponsiveDialog.Description>
      Escape, outside presses, and swipe-down are cancelled while protected.
      Only explicit closes (the X or these buttons) dismiss.
    </ResponsiveDialog.Description>
    <ResponsiveDialog.Actions>
      <Button variant="outline" onClick={() => setOpen(false)}>Discard</Button>
      <Button variant="inverse" onClick={() => setOpen(false)}>Save</Button>
    </ResponsiveDialog.Actions>
  </ResponsiveDialog.Content>
</ResponsiveDialog>`,children:(0,e.jsx)(h,{})}),(0,e.jsx)(r,{label:"Per-skin initial focus",code:`const inputRef = useRef<HTMLInputElement>(null);

<ResponsiveDialog open={open} onOpenChange={setOpen}>
  <ResponsiveDialog.Trigger>
    <Button variant="inverse">Open with drawer focus</Button>
  </ResponsiveDialog.Trigger>
  <ResponsiveDialog.Content size="xs" title="Rename project" initialFocus={{ drawer: inputRef }}>
    <ResponsiveDialog.Description>
      The drawer skin focuses the input on open; the dialog skin keeps the default.
    </ResponsiveDialog.Description>
    <Input ref={inputRef} aria-label="Project name" placeholder="Project name" />
  </ResponsiveDialog.Content>
</ResponsiveDialog>`,children:(0,e.jsx)(f,{})})]})}function v(){const[i,s]=(0,t.useState)(!1);return(0,e.jsxs)(n,{open:i,onOpenChange:s,children:[(0,e.jsx)(n.Trigger,{children:(0,e.jsx)(o,{variant:"inverse",label:"Open"})}),(0,e.jsxs)(n.Content,{size:"md",title:"Edit profile",children:[(0,e.jsx)(n.Description,{children:"Update your profile details below."}),(0,e.jsx)("p",{className:"text-tertiary-pulse text-sm",children:"Arbitrary form content goes here."})]})]})}function h(){const[i,s]=(0,t.useState)(!1);return(0,e.jsxs)(n,{open:i,onOpenChange:s,preventOutsideClose:!0,children:[(0,e.jsx)(n.Trigger,{children:(0,e.jsx)(o,{variant:"inverse",label:"Open protected"})}),(0,e.jsxs)(n.Content,{size:"xs",title:"Unsaved changes",children:[(0,e.jsx)(n.Description,{children:"Escape, outside presses, and swipe-down are cancelled while protected. Only explicit closes (the X or these buttons) dismiss."}),(0,e.jsxs)(n.Actions,{children:[(0,e.jsx)(o,{variant:"outline",onClick:()=>s(!1),label:"Discard"}),(0,e.jsx)(o,{variant:"inverse",onClick:()=>s(!1),label:"Save"})]})]})]})}function f(){const[i,s]=(0,t.useState)(!1),a=(0,t.useRef)(null);return(0,e.jsxs)(n,{open:i,onOpenChange:s,children:[(0,e.jsx)(n.Trigger,{children:(0,e.jsx)(o,{variant:"inverse",label:"Open with drawer focus"})}),(0,e.jsxs)(n.Content,{size:"xs",title:"Rename project",initialFocus:{drawer:a},children:[(0,e.jsx)(n.Description,{children:"The drawer skin focuses the input on open; the dialog skin keeps the default."}),(0,e.jsx)(d,{ref:a,"aria-label":"Project name",placeholder:"Project name"})]})]})}var w=g;export{w as component};
