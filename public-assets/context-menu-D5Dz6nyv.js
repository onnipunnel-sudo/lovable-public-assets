import{Id as o,Ld as i,Rd as n,Ud as s,zd as d}from"./dashboard-shared-DZkd_t5c.js";import{_ as u,g as a}from"./app-lazy-shared-BoIVKuDw.js";import{r as x}from"./vendor-react-y4a1admm.js";try{(function(){var t=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},r=new t.Error().stack;r&&(t._sentryDebugIds=t._sentryDebugIds||{},t._sentryDebugIds[r]="4a7d2ec5-24ec-41d5-a4df-622c8fe4a7eb",t._sentryDebugIdIdentifier="sentry-dbid-4a7d2ec5-24ec-41d5-a4df-622c8fe4a7eb")})()}catch{}var e=x();function c(){return(0,e.jsx)(u,{title:"Context Menu",description:"A menu triggered by right-clicking. Use for contextual actions on specific elements.",children:(0,e.jsx)(a,{code:`<ContextMenu>
  <ContextMenuTrigger>
    <div className="flex h-32 w-full items-center justify-center rounded-1.5 border border-dashed text-sm text-tertiary-pulse">
      Right-click here
    </div>
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Cut</ContextMenuItem>
    <ContextMenuItem>Copy</ContextMenuItem>
    <ContextMenuItem>Paste</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,children:(0,e.jsxs)(o,{children:[(0,e.jsx)(s,{children:(0,e.jsx)("div",{className:"text-tertiary-pulse rounded-1.5 flex h-32 w-full items-center justify-center border border-dashed p-4 text-sm",children:"Right-click here"})}),(0,e.jsxs)(i,{children:[(0,e.jsx)(n,{children:"Cut"}),(0,e.jsx)(n,{children:"Copy"}),(0,e.jsx)(n,{children:"Paste"}),(0,e.jsx)(d,{}),(0,e.jsx)(n,{variant:"destructive",children:"Delete"})]})]})})})}var f=c;export{f as component};
