import{o as h}from"./rolldown-runtime-CqhhksZQ.js";import{i as b,r as m}from"./vendor-react-y4a1admm.js";import{rN as o}from"./app-shared-DOEB0Bip.js";import{hf as s,mf as n}from"./dashboard-boot-shared-DZp3E3n9.js";import{_ as p,g as i}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var t=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},l=new t.Error().stack;l&&(t._sentryDebugIds=t._sentryDebugIds||{},t._sentryDebugIds[l]="ee7c777e-6a9e-4327-8eba-43fe5ef7f0b1",t._sentryDebugIdIdentifier="sentry-dbid-ee7c777e-6a9e-4327-8eba-43fe5ef7f0b1")})()}catch{}var u=h(b(),1),e=m(),f=["Apple","Apricot","Avocado","Banana"];function d({intent:t}){const[l,r]=(0,u.useState)(null);return(0,e.jsx)("div",{role:"listbox","aria-label":"Fruits",className:"bg-secondary-pulse rounded-3 w-64 p-1",children:f.map(a=>(0,e.jsx)(n,{render:(0,e.jsx)("button",{type:"button","aria-label":a}),role:"option","aria-selected":l===a,intent:t,highlighted:l===a,onPointerMove:()=>r(a),onFocus:()=>r(a),children:a},a))})}function x(){return(0,e.jsxs)(p,{title:"Selectable Item",description:"Selectable row for hand-managed listboxes (suggestion dropdowns, palettes, pickers). Base UI-backed families (Select, DropdownMenuRoot, Autocomplete, Combobox) style their own items with the same shared recipe — reach for this only when the list is not Base UI-driven.",children:[(0,e.jsx)(i,{label:"Intents",code:`<SelectableItem
  render={<button type="button" />}
  role="option"
  aria-selected={highlighted}
  intent="affirmative"
  highlighted={highlighted}
  onPointerMove={() => setHighlighted(fruit)}
>
  {fruit}
</SelectableItem>`,children:(0,e.jsxs)("div",{className:"flex flex-wrap gap-6",children:[(0,e.jsx)(d,{intent:"neutral"}),(0,e.jsx)(d,{intent:"affirmative"})]})}),(0,e.jsx)(i,{label:"Muted secondary content",code:`<SelectableItem highlighted intent="affirmative">
  <SelectableItemMuted>
    <FileTextIcon size="small" />
  </SelectableItemMuted>
  <span className="min-w-0 flex-1 truncate">report.pdf</span>
  <SelectableItemMuted sx={styles.path}>docs/2026</SelectableItemMuted>
</SelectableItem>`,children:(0,e.jsxs)("div",{className:"bg-secondary-pulse rounded-3 w-64 p-1",children:[(0,e.jsxs)(n,{highlighted:!0,intent:"affirmative",children:[(0,e.jsx)(s,{children:(0,e.jsx)(o,{size:"small"})}),(0,e.jsx)("span",{className:"min-w-0 flex-1 truncate",children:"report.pdf"}),(0,e.jsx)(s,{sx:c.path,children:"docs/2026"})]}),(0,e.jsxs)(n,{intent:"affirmative",children:[(0,e.jsx)(s,{children:(0,e.jsx)(o,{size:"small"})}),(0,e.jsx)("span",{className:"min-w-0 flex-1 truncate",children:"notes.md"}),(0,e.jsx)(s,{sx:c.path,children:"docs/2026"})]})]})}),(0,e.jsx)(i,{label:"Disabled",code:`<SelectableItem render={<button type="button" disabled />} data-disabled="">
  Unavailable option
</SelectableItem>`,children:(0,e.jsx)("div",{className:"bg-secondary-pulse rounded-3 w-64 p-1",children:(0,e.jsx)(n,{render:(0,e.jsx)("button",{type:"button",disabled:!0,"aria-label":"Unavailable option"}),"data-disabled":"",children:"Unavailable option"})})})]})}var c={path:{kGuDYH:"x6yd6o9",kLWn49:"x15bjb6t",$$css:!0}},S=x;export{S as component};
