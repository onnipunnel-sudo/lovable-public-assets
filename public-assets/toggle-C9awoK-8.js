import{o as i}from"./rolldown-runtime-CqhhksZQ.js";import{i as l,r as d}from"./vendor-react-y4a1admm.js";import{_ as a}from"./ui-password-input-DcMJ_jxv.js";import{S as c}from"./dashboard-boot-icons-Bx6Qyx3G.js";import{df as n,vf as g}from"./dashboard-boot-shared-DZp3E3n9.js";import{t}from"./TextAlignCenterIcon-DPdd46Uw.js";import{CH as u,SH as f,bH as T}from"./app-shared-DOEB0Bip.js";import{_ as m,g as s}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var o=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},r=new o.Error().stack;r&&(o._sentryDebugIds=o._sentryDebugIds||{},o._sentryDebugIds[r]="4e58c0be-c5b7-4c71-b2a1-3ffd09294488",o._sentryDebugIdIdentifier="sentry-dbid-4e58c0be-c5b7-4c71-b2a1-3ffd09294488")})()}catch{}var x=i(l(),1),e=d();function b(){const[o,r]=(0,x.useState)(!1);return(0,e.jsxs)(m,{title:"Toggle",description:"A two-state button. Use for activating or deactivating a single option — for mutually exclusive options use ToggleGroup, and for a settings on/off control use Switch.",children:[(0,e.jsx)(s,{label:"Default",code:"<Toggle icon={TextAlignCenterIcon}>Center</Toggle>",children:(0,e.jsx)(n,{icon:t,children:"Center"})}),(0,e.jsxs)(s,{label:"Pressed",code:`<Toggle icon={TextAlignCenterIcon}>Unpressed</Toggle>
<Toggle defaultPressed icon={TextAlignCenterIcon}>Pressed</Toggle>`,children:[(0,e.jsx)(n,{icon:t,children:"Unpressed"}),(0,e.jsx)(n,{defaultPressed:!0,icon:t,children:"Pressed"})]}),(0,e.jsxs)(s,{label:"Intent",code:`// neutral (default): grey engaged fill. accent: for toggles whose
// state changes surrounding content (active filters, modes).
<Toggle defaultPressed icon={TextAlignCenterIcon}>Neutral</Toggle>
<Toggle intent="accent" defaultPressed icon={TextAlignCenterIcon}>Accent</Toggle>`,children:[(0,e.jsx)(n,{defaultPressed:!0,icon:t,children:"Neutral"}),(0,e.jsx)(n,{intent:"accent",defaultPressed:!0,icon:t,children:"Accent"}),(0,e.jsx)(n,{intent:"accent",icon:t,children:"Accent, unpressed"})]}),(0,e.jsxs)(s,{label:"Sizes",code:`<Toggle size="xs">xs</Toggle>
<Toggle size="sm">sm</Toggle>
<Toggle>default</Toggle>
<Toggle size="md">md</Toggle>
<Toggle size="lg">lg</Toggle>`,children:[(0,e.jsx)(n,{size:"xs",children:"xs"}),(0,e.jsx)(n,{size:"sm",children:"sm"}),(0,e.jsx)(n,{children:"default"}),(0,e.jsx)(n,{size:"md",children:"md"}),(0,e.jsx)(n,{size:"lg",children:"lg"})]}),(0,e.jsxs)(s,{label:"Icon-only",code:`// aria-label is required when the icon is the only content
<Toggle size="sm" aria-label="Align center" icon={TextAlignCenterIcon} />
<Toggle size="md" rounded aria-label="Bullet list" icon={ListIcon} />`,children:[(0,e.jsx)(n,{size:"sm","aria-label":"Align center",icon:t}),(0,e.jsx)(n,{size:"default","aria-label":"Bullet list",icon:c}),(0,e.jsx)(n,{size:"md",rounded:!0,defaultPressed:!0,"aria-label":"Preview",icon:a})]}),(0,e.jsx)(s,{label:"Controlled, with a tooltip",code:`<TooltipRoot>
  <TooltipTrigger
    instant
    render={
      <Toggle
        size="sm"
        pressed={starred}
        onPressedChange={setStarred}
        aria-label={starred ? "Remove from favourites" : "Add to favourites"}
        icon={StarIcon}
      />
    }
  />
  <TooltipContent side="bottom">{starred ? "Starred" : "Not starred"}</TooltipContent>
</TooltipRoot>`,children:(0,e.jsxs)(f,{children:[(0,e.jsx)(u,{instant:!0,render:(0,e.jsx)(n,{size:"sm",pressed:o,onPressedChange:r,"aria-label":o?"Remove from favourites":"Add to favourites",icon:g})}),(0,e.jsx)(T,{side:"bottom",children:o?"Starred":"Not starred"})]})}),(0,e.jsxs)(s,{label:"Disabled",code:`<Toggle disabled icon={TextAlignCenterIcon}>Disabled</Toggle>
<Toggle disabled defaultPressed icon={TextAlignCenterIcon}>Disabled, pressed</Toggle>`,children:[(0,e.jsx)(n,{disabled:!0,icon:t,children:"Disabled"}),(0,e.jsx)(n,{disabled:!0,defaultPressed:!0,icon:t,children:"Disabled, pressed"})]})]})}var P=b;export{P as component};
