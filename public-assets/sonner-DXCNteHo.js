import{gV as o,xB as t}from"./app-shared-DOEB0Bip.js";import{_ as a,g as n}from"./app-lazy-shared-BoIVKuDw.js";import{r}from"./vendor-react-y4a1admm.js";try{(function(){var i=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},s=new i.Error().stack;s&&(i._sentryDebugIds=i._sentryDebugIds||{},i._sentryDebugIds[s]="7b550bf7-2456-4fb7-8d7e-6a44c2adeebd",i._sentryDebugIdIdentifier="sentry-dbid-7b550bf7-2456-4fb7-8d7e-6a44c2adeebd")})()}catch{}var e=r();function c(){return(0,e.jsxs)(a,{title:"Sonner",description:"Toast notifications for brief, non-intrusive messages. Use for success confirmations, error alerts, and action feedback.",children:[(0,e.jsx)(n,{code:`<Button onClick={() => toast("Project saved")}>
  Default
</Button>`,children:(0,e.jsx)(o,{onClick:()=>t("Project saved"),label:"Default"})}),(0,e.jsx)(n,{code:`<Button onClick={() => toast.success("Project saved", { description: "All changes synced." })}>
  Success
</Button>`,children:(0,e.jsx)(o,{onClick:()=>t.success("Project saved",{description:"All changes synced."}),label:"Success"})}),(0,e.jsx)(n,{code:`<Button onClick={() => toast.error("Failed to save", { description: "Network error — please try again." })}>
  Error
</Button>`,children:(0,e.jsx)(o,{onClick:()=>t.error("Failed to save",{description:"Network error — please try again."}),label:"Error"})}),(0,e.jsx)(n,{code:`<Button onClick={() => toast.warning("Storage almost full")}>
  Warning
</Button>`,children:(0,e.jsx)(o,{onClick:()=>t.warning("Storage almost full"),label:"Warning"})}),(0,e.jsx)(n,{code:`<Button onClick={() => toast.info("New version available")}>
  Info
</Button>`,children:(0,e.jsx)(o,{onClick:()=>t.info("New version available"),label:"Info"})}),(0,e.jsx)(n,{code:`<Button onClick={() => toast.loading("Saving project…")}>
  Loading
</Button>`,children:(0,e.jsx)(o,{onClick:()=>t.loading("Saving project…"),label:"Loading"})}),(0,e.jsx)(n,{code:`// Action config — renders a Pulse <Button> and dismisses the toast on activation.
// Opt out with closeOnClick: false (or event.preventDefault() in the handler).
<Button
  onClick={() =>
    toast("Email archived", {
      action: { label: "Undo", onClick: () => console.log("Undo") },
    })
  }
>
  Action (config)
</Button>`,children:(0,e.jsx)(o,{onClick:()=>t("Email archived",{action:{label:"Undo",onClick:()=>console.log("Undo")}}),label:"Action (config)"})}),(0,e.jsx)(n,{code:`// Cancel always dismisses; onClick is optional. Action defaults to the
// "default" variant, cancel to "ghost" — variant accepts default | outline | ghost.
<Button
  onClick={() =>
    toast("Discard draft?", {
      action: { label: "Discard", onClick: () => console.log("Discard") },
      cancel: { label: "Keep" },
    })
  }
>
  Action + cancel
</Button>`,children:(0,e.jsx)(o,{onClick:()=>t("Discard draft?",{action:{label:"Discard",onClick:()=>console.log("Discard")},cancel:{label:"Keep"}}),label:"Action + cancel"})}),(0,e.jsx)(n,{code:`<Button
  onClick={() =>
    toast.error("Couldn't connect to GitHub", {
      description: "Check your network connection and verify that the repository exists. If the problem persists, contact support.",
      duration: Infinity,
    })
  }
>
  Persistent with long description
</Button>`,children:(0,e.jsx)(o,{onClick:()=>t.error("Couldn't connect to GitHub",{description:"Check your network connection and verify that the repository exists. If the problem persists, contact support.",duration:1/0}),label:"Persistent with long description"})}),(0,e.jsxs)(n,{label:"Swipe",className:"flex-row flex-wrap",code:`// Swipe toward the edge the notification sits on. It keeps the speed it is released at.
<Button onClick={() => toast("Swipe me away", { duration: Infinity })}>
  Persistent
</Button>`,children:[(0,e.jsx)(o,{onClick:()=>t("Swipe me away",{duration:1/0}),label:"Persistent"}),(0,e.jsx)(o,{onClick:()=>{t("First in the stack",{duration:1/0}),t.success("Second in the stack",{duration:1/0}),t.info("Third in the stack",{description:"Taller than the others.",duration:1/0})},label:"Stack of three"})]})]})}var f=c;export{f as component};
