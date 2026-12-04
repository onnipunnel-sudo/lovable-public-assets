import{o as h}from"./rolldown-runtime-CqhhksZQ.js";import{i as v,r as m}from"./vendor-react-y4a1admm.js";import{JB as d,db as l,gV as o}from"./app-shared-DOEB0Bip.js";import{_ as p,g as s,rC as a}from"./app-lazy-shared-BoIVKuDw.js";import{Qu as j,_f as u}from"./dashboard-boot-shared-DZp3E3n9.js";import{t as n}from"./responsive-action-menu-CzC_3tKw.js";try{(function(){var t=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},i=new t.Error().stack;i&&(t._sentryDebugIds=t._sentryDebugIds||{},t._sentryDebugIds[i]="6f8179b8-7058-4811-9749-ac0a74c75308",t._sentryDebugIdIdentifier="sentry-dbid-6f8179b8-7058-4811-9749-ac0a74c75308")})()}catch{}var r=h(v(),1),e=m();function A(){const[t,i]=(0,r.useState)("build");return(0,e.jsxs)("div",{className:"flex flex-col items-center gap-2",children:[(0,e.jsxs)(n,{children:[(0,e.jsx)(n.Trigger,{children:(0,e.jsx)(o,{variant:"outline",label:"Mode"})}),(0,e.jsxs)(n.Content,{title:"Mode",children:[(0,e.jsx)(n.Label,{children:"Chat mode"}),(0,e.jsxs)(n.RadioGroup,{value:t,onValueChange:i,children:[(0,e.jsx)(n.RadioItem,{value:"build",children:(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{className:"font-medium",children:"Build"}),(0,e.jsx)("div",{className:"text-tertiary-pulse",children:"Ship code directly"})]})}),(0,e.jsx)(n.RadioItem,{value:"plan",children:(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{className:"font-medium",children:"Plan"}),(0,e.jsx)("div",{className:"text-tertiary-pulse",children:"Discuss the approach first"})]})}),(0,e.jsx)(n.RadioItem,{value:"max",disabled:!0,children:(0,e.jsxs)("div",{children:[(0,e.jsx)("div",{className:"font-medium",children:"Max"}),(0,e.jsx)("div",{className:"text-tertiary-pulse",children:"Coming soon"})]})})]})]})]}),(0,e.jsxs)("p",{className:"text-tertiary-pulse text-sm",children:["Selected: ",(0,e.jsx)(l,{intent:"accent",children:t})]})]})}function R(){const[t,i]=(0,r.useState)(!1),[c,x]=(0,r.useState)(!0);return(0,e.jsxs)("div",{className:"flex flex-col items-center gap-2",children:[(0,e.jsxs)(n,{children:[(0,e.jsx)(n.Trigger,{children:(0,e.jsx)(o,{variant:"outline",label:"Preferences"})}),(0,e.jsxs)(n.Content,{title:"Preferences",children:[(0,e.jsx)(n.CheckboxItem,{checked:t,onCheckedChange:i,children:"Show previews"}),(0,e.jsx)(n.CheckboxItem,{checked:c,onCheckedChange:x,children:"Auto-save"}),(0,e.jsx)(n.CheckboxItem,{checked:!1,onCheckedChange:()=>{},disabled:!0,children:"Locked setting"})]})]}),(0,e.jsxs)("p",{className:"text-tertiary-pulse text-sm",children:["Previews: ",(0,e.jsx)(l,{intent:t?"accent":"default",children:String(t)}),", Auto-save:"," ",(0,e.jsx)(l,{intent:c?"accent":"default",children:String(c)})]})]})}function M(){const[t,i]=(0,r.useState)(!1);return(0,e.jsxs)("div",{className:"flex flex-col items-center gap-2",children:[(0,e.jsxs)(n,{children:[(0,e.jsx)(n.Trigger,{children:(0,e.jsx)(o,{variant:"outline",label:"Session"})}),(0,e.jsxs)(n.Content,{title:"Session",children:[(0,e.jsxs)(n.ControlRow,{onActivate:()=>i(c=>!c),children:[(0,e.jsx)("span",{children:"Multitask"}),(0,e.jsx)(j,{checked:t,onCheckedChange:i,"aria-label":"Multitask"})]}),(0,e.jsx)(n.Separator,{}),(0,e.jsx)(n.Item,{icon:(0,e.jsx)(a,{}),onAction:()=>{},children:"Rename session"})]})]}),(0,e.jsxs)("p",{className:"text-tertiary-pulse text-sm",children:["Multitask: ",(0,e.jsx)(l,{intent:t?"accent":"default",children:String(t)})]}),(0,e.jsx)("p",{className:"text-tertiary-pulse max-w-sm text-center text-xs",children:"The whole row toggles the switch via `onActivate`; the menu stays open and clicks never bubble into item selection. Without `onActivate`, only the switch itself is clickable (same as AgentModeToggle today)."})]})}function b(){return(0,e.jsxs)(p,{title:"Responsive Action Menu",description:"Renders a DropdownMenu on desktop and a bottom Drawer on mobile behind one compound API. Resize below the `md` breakpoint (or emulate a mobile viewport) to see the skin switch.",children:[(0,e.jsx)(s,{code:`<ResponsiveActionMenu>
  <ResponsiveActionMenu.Trigger>
    <Button variant="outline">Actions</Button>
  </ResponsiveActionMenu.Trigger>
  <ResponsiveActionMenu.Content title="Actions">
    <ResponsiveActionMenu.Item icon={<TextEditIcon />} onAction={() => {}}>
      Rename
    </ResponsiveActionMenu.Item>
    <ResponsiveActionMenu.Item icon={<CopyIcon />} onAction={() => {}}>
      Duplicate
    </ResponsiveActionMenu.Item>
    <ResponsiveActionMenu.Separator />
    <ResponsiveActionMenu.Item variant="destructive" icon={<TrashIcon />} onAction={() => {}}>
      Delete
    </ResponsiveActionMenu.Item>
  </ResponsiveActionMenu.Content>
</ResponsiveActionMenu>`,children:(0,e.jsxs)(n,{children:[(0,e.jsx)(n.Trigger,{children:(0,e.jsx)(o,{variant:"outline",label:"Actions"})}),(0,e.jsxs)(n.Content,{title:"Actions",children:[(0,e.jsx)(n.Item,{icon:(0,e.jsx)(a,{}),onAction:()=>{},children:"Rename"}),(0,e.jsx)(n.Item,{icon:(0,e.jsx)(d,{}),onAction:()=>{},children:"Duplicate"}),(0,e.jsx)(n.Separator,{}),(0,e.jsx)(n.Item,{variant:"destructive",icon:(0,e.jsx)(u,{}),onAction:()=>{},children:"Delete"})]})]})}),(0,e.jsx)(s,{label:"Disabled item",code:`<ResponsiveActionMenu.Item disabled onAction={() => {}}>
  Duplicate
</ResponsiveActionMenu.Item>`,children:(0,e.jsxs)(n,{children:[(0,e.jsx)(n.Trigger,{children:(0,e.jsx)(o,{variant:"outline",label:"Actions"})}),(0,e.jsxs)(n.Content,{title:"Actions",children:[(0,e.jsx)(n.Item,{icon:(0,e.jsx)(a,{}),onAction:()=>{},children:"Rename"}),(0,e.jsx)(n.Item,{disabled:!0,icon:(0,e.jsx)(d,{}),onAction:()=>{},children:"Duplicate (disabled)"})]})]})}),(0,e.jsx)(s,{label:"Hidden title (accessible name only)",code:`<ResponsiveActionMenu.Content title="Actions" hideTitle>
  <ResponsiveActionMenu.Item icon={<TextEditIcon />} onAction={() => {}}>
    Rename
  </ResponsiveActionMenu.Item>
  <ResponsiveActionMenu.Item variant="destructive" icon={<TrashIcon />} onAction={() => {}}>
    Delete
  </ResponsiveActionMenu.Item>
</ResponsiveActionMenu.Content>`,children:(0,e.jsxs)(n,{children:[(0,e.jsx)(n.Trigger,{children:(0,e.jsx)(o,{variant:"outline",label:"Actions"})}),(0,e.jsxs)(n.Content,{title:"Actions",hideTitle:!0,children:[(0,e.jsx)(n.Item,{icon:(0,e.jsx)(a,{}),onAction:()=>{},children:"Rename"}),(0,e.jsx)(n.Item,{icon:(0,e.jsx)(d,{}),onAction:()=>{},children:"Duplicate"}),(0,e.jsx)(n.Item,{variant:"destructive",icon:(0,e.jsx)(u,{}),onAction:()=>{},children:"Delete"})]})]})}),(0,e.jsx)(s,{label:"Radio selection with composed secondary text, disabled option",code:`const [mode, setMode] = useState("build");

<ResponsiveActionMenu.Content title="Mode">
  <ResponsiveActionMenu.Label>Chat mode</ResponsiveActionMenu.Label>
  <ResponsiveActionMenu.RadioGroup value={mode} onValueChange={setMode}>
    <ResponsiveActionMenu.RadioItem value="build">
      <div>
        <div>Build</div>
        <div className="text-tertiary-pulse text-xs">Ship code directly</div>
      </div>
    </ResponsiveActionMenu.RadioItem>
    <ResponsiveActionMenu.RadioItem value="plan">
      <div>
        <div>Plan</div>
        <div className="text-tertiary-pulse text-xs">Discuss the approach first</div>
      </div>
    </ResponsiveActionMenu.RadioItem>
    <ResponsiveActionMenu.RadioItem value="max" disabled>
      <div>
        <div>Max</div>
        <div className="text-tertiary-pulse text-xs">Coming soon</div>
      </div>
    </ResponsiveActionMenu.RadioItem>
  </ResponsiveActionMenu.RadioGroup>
</ResponsiveActionMenu.Content>`,children:(0,e.jsx)(A,{})}),(0,e.jsx)(s,{label:"Checkbox selection",code:`const [showPreviews, setShowPreviews] = useState(false);

<ResponsiveActionMenu.Content title="Preferences">
  <ResponsiveActionMenu.CheckboxItem checked={showPreviews} onCheckedChange={setShowPreviews}>
    Show previews
  </ResponsiveActionMenu.CheckboxItem>
  <ResponsiveActionMenu.CheckboxItem checked={false} onCheckedChange={() => {}} disabled>
    Locked setting
  </ResponsiveActionMenu.CheckboxItem>
</ResponsiveActionMenu.Content>`,children:(0,e.jsx)(R,{})}),(0,e.jsx)(s,{label:"Embedded control row (Switch), separator, section label",code:`const [multitask, setMultitask] = useState(false);

<ResponsiveActionMenu.Content title="Session">
  <ResponsiveActionMenu.ControlRow>
    <span>Multitask</span>
    <Switch checked={multitask} onCheckedChange={setMultitask} aria-label="Multitask" />
  </ResponsiveActionMenu.ControlRow>
  <ResponsiveActionMenu.Separator />
  <ResponsiveActionMenu.Item icon={<TextEditIcon />} onAction={() => {}}>
    Rename session
  </ResponsiveActionMenu.Item>
</ResponsiveActionMenu.Content>`,children:(0,e.jsx)(M,{})})]})}var S=b;export{S as component};
