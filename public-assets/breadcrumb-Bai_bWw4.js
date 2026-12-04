import{t as l}from"./marketing-landing-app-shared-Cc6Kxa4K.js";import{_ as t,g as r}from"./app-lazy-shared-BoIVKuDw.js";import{r as o}from"./vendor-react-y4a1admm.js";try{(function(){var a=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},s=new a.Error().stack;s&&(a._sentryDebugIds=a._sentryDebugIds||{},a._sentryDebugIds[s]="f59d4e74-4177-4b84-8265-593d970d965b",a._sentryDebugIdIdentifier="sentry-dbid-f59d4e74-4177-4b84-8265-593d970d965b")})()}catch{}var e=o(),b={breadcrumb:{ks0D6T:"xj1n3yy",$$css:!0}},i=[{label:"Home",link:{href:"#"}},{label:"Quarterly revenue reconciliation and variance analysis for fiscal year 2026"}];function n(){return(0,e.jsxs)(t,{title:"Breadcrumb",description:"A navigation trail showing the page hierarchy. Pass items for links, icons and automatic overflow. Use labelWidth to cap long labels, which reveal on hover or keyboard focus.",children:[(0,e.jsx)(r,{label:"Trail (pattern)",code:`<Breadcrumb
  aria-label="Breadcrumb"
  items={[
    { label: "Home", href: "#" },
    { label: "Projects", href: "#" },
    { label: "Settings" },
  ]}
/>`,children:(0,e.jsx)(l,{"aria-label":"Breadcrumb",items:[{label:"Home",link:{href:"#"}},{label:"Projects",link:{href:"#"}},{label:"Settings"}]})}),(0,e.jsx)(r,{label:"Custom separator",code:`<Breadcrumb
  aria-label="Breadcrumb"
  separator="slash"
  items={[
    { label: "Home", href: "#" },
    { label: "Projects", href: "#" },
    { label: "Settings" },
  ]}
/>`,children:(0,e.jsx)(l,{"aria-label":"Breadcrumb",separator:"slash",items:[{label:"Home",link:{href:"#"}},{label:"Projects",link:{href:"#"}},{label:"Settings"}]})}),(0,e.jsx)(r,{label:"Clipped labels",code:`// labelWidth caps non-link labels; clipped labels scroll on hover or focus.
<Breadcrumb aria-label="Breadcrumb" labelWidth="compact" items={items} />
<Breadcrumb aria-label="Breadcrumb" labelWidth="wide" items={items} />`,children:(0,e.jsxs)("div",{className:"flex flex-col gap-3",children:[(0,e.jsx)(l,{"aria-label":"Breadcrumb",labelWidth:"compact",items:i}),(0,e.jsx)(l,{"aria-label":"Breadcrumb",labelWidth:"wide",items:i})]})}),(0,e.jsx)(r,{label:"Automatic overflow",code:`<Breadcrumb
  aria-label="Breadcrumb"
  overflowLabel="Show hidden pages"
  sx={styles.breadcrumb}
  items={[
    { label: "Home", href: "#" },
    { label: "Projects", href: "#" },
    { label: "Workspace", href: "#" },
    { label: "Settings" },
  ]}
/>`,children:(0,e.jsx)(l,{"aria-label":"Breadcrumb",overflowLabel:"Show hidden pages",sx:b.breadcrumb,items:[{label:"Home",link:{href:"#"}},{label:"Projects",link:{href:"#"}},{label:"Workspace",link:{href:"#"}},{label:"Settings"}]})})]})}var h=n;export{h as component};
