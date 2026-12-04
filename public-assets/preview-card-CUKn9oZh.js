import{o as d}from"./rolldown-runtime-CqhhksZQ.js";import{i as p,r as f}from"./vendor-react-y4a1admm.js";import{Nf as s}from"./dashboard-shared-DZkd_t5c.js";import{_ as g,g as r}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},a=new n.Error().stack;a&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[a]="8e622e5a-cf54-46bd-baf4-3b80beaf7567",n._sentryDebugIdIdentifier="sentry-dbid-8e622e5a-cf54-46bd-baf4-3b80beaf7567")})()}catch{}var l=d(p(),1),e=f();function h(){const[n,a]=(0,l.useState)(!1),[i,o]=(0,l.useState)(!1),c=async()=>{o(!0);try{await new Promise(t=>window.setTimeout(t,1500)),a(!1)}finally{o(!1)}};return(0,e.jsx)(s,{trigger:(0,e.jsx)("a",{className:"cursor-pointer underline",href:"#save",children:"Async action"}),open:n,onOpenChange:t=>{i||a(t)},title:"Save changes?",description:"Stays open while saving, then closes when complete.",actions:{secondary:{label:"Cancel",disabled:i},primary:{label:"Save",closeOnClick:!1,loading:i,loadingText:"Saving...",onClick:()=>{c()}}}})}function u(){return(0,e.jsxs)(g,{title:"Preview Card",description:"A card that appears on hover. Use to show supplementary information without cluttering the interface.",children:[(0,e.jsx)(r,{code:`<PreviewCard
  trigger={<a className="cursor-pointer underline" href="#details">Hover me</a>}
  title="Preview Card"
  description="Additional information appears here."
/>`,children:(0,e.jsx)(s,{trigger:(0,e.jsx)("a",{className:"cursor-pointer underline",href:"#details",children:"Hover me"}),title:"Preview Card",description:"Additional information appears here."})}),(0,e.jsx)(r,{label:"With actions",code:`<PreviewCard
  trigger={<a className="cursor-pointer underline" href="#notifications">With actions</a>}
  title="Enable notifications?"
  description="You'll receive updates when something changes."
  actions={{
    primary: { label: "Enable" },
    secondary: { label: "No thanks" },
  }}
/>`,children:(0,e.jsx)(s,{trigger:(0,e.jsx)("a",{className:"cursor-pointer underline",href:"#notifications",children:"With actions"}),title:"Enable notifications?",description:"You'll receive updates when something changes.",actions:{primary:{label:"Enable"},secondary:{label:"No thanks"}}})}),(0,e.jsx)(r,{label:"Async action (closeOnClick: false)",code:`const [open, setOpen] = useState(false);
const [loading, setLoading] = useState(false);

<PreviewCard
  trigger={<a className="cursor-pointer underline" href="#save">Save changes</a>}
  title="Save changes?"
  open={open}
  onOpenChange={(nextOpen) => { if (!loading) setOpen(nextOpen); }}
  actions={{
    primary: {
      label: "Save",
      loading,
      closeOnClick: false,
      onClick: async () => {
        setLoading(true);
        try {
          await runSave();
          setOpen(false);
        } finally {
          setLoading(false);
        }
      },
    },
  }}
/>`,children:(0,e.jsx)(h,{})})]})}var w=u;export{w as component};
