import{o as h}from"./rolldown-runtime-CqhhksZQ.js";import{i as g,r as f}from"./vendor-react-y4a1admm.js";import{$u as n,Sd as p,_d as i,ad as s,od as b,pd as m,ud as u,yd as d}from"./dashboard-boot-shared-DZp3E3n9.js";import{_ as C,g as l}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var r=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new r.Error().stack;t&&(r._sentryDebugIds=r._sentryDebugIds||{},r._sentryDebugIds[t]="cc580252-d760-4630-ade5-bdd569bf9072",r._sentryDebugIdIdentifier="sentry-dbid-cc580252-d760-4630-ade5-bdd569bf9072")})()}catch{}var x=h(g(),1),e=f();function v(){return(0,e.jsxs)(C,{title:"Combobox",description:"A searchable dropdown select. Use when users need to find and select from a large list of options.",children:[(0,e.jsx)(l,{code:`<Combobox
  items={frameworkOptions}
  value={value}
  onValueChange={setValue}
  itemToStringValue={(option) => option.value}
  itemToStringLabel={(option) => option.label}
>
  <ComboboxTrigger sx={styles.fullWidth}>
    <ComboboxValue placeholder="Select framework..." />
  </ComboboxTrigger>
  <ComboboxContent>
    <ComboboxSearchInput placeholder="Search frameworks..." />
    <ComboboxEmpty>No framework found.</ComboboxEmpty>
    <ComboboxList>
      {(option) => <ComboboxItem value={option}>{option.label}</ComboboxItem>}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,children:(0,e.jsx)(S,{})}),(0,e.jsx)(l,{label:"Button-backed trigger",code:'<ComboboxTrigger variant="outline">React</ComboboxTrigger>',children:(0,e.jsx)(j,{})})]})}function j(){const[r,t]=(0,x.useState)(a[0]);return(0,e.jsxs)(n,{items:a,value:r,onValueChange:t,itemToStringValue:o=>o.value,itemToStringLabel:o=>o.label,autoHighlight:!0,highlightItemOnHover:!0,children:[(0,e.jsx)(d,{variant:"outline",sx:c.trigger,children:r?.label??"Select framework"}),(0,e.jsxs)(s,{children:[(0,e.jsx)(i,{placeholder:"Search frameworks..."}),(0,e.jsx)(b,{children:"No framework found."}),(0,e.jsx)(m,{children:o=>(0,e.jsx)(u,{value:o,children:o.label},o.value)})]})]})}var a=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"}];function S(){const[r,t]=(0,x.useState)(null);return(0,e.jsxs)(n,{items:a,value:r,onValueChange:t,itemToStringValue:o=>o.value,itemToStringLabel:o=>o.label,autoHighlight:!0,highlightItemOnHover:!0,children:[(0,e.jsx)(d,{sx:c.fullWidth,children:(0,e.jsx)(p,{placeholder:"Select framework..."})}),(0,e.jsxs)(s,{children:[(0,e.jsx)(i,{placeholder:"Search frameworks..."}),(0,e.jsx)(b,{children:"No framework found."}),(0,e.jsx)(m,{children:o=>(0,e.jsx)(u,{value:o,children:o.label},o.value)})]})]})}var c={trigger:{kzqmXN:"x188dqm4",$$css:!0},fullWidth:{kzqmXN:"xh8yej3",$$css:!0}},T=v;export{T as component};
