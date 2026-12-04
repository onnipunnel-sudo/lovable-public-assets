import{o as f}from"./rolldown-runtime-CqhhksZQ.js";import{i as w,r as y}from"./vendor-react-y4a1admm.js";import{f as m,s as x}from"./ui-alert-Bb5PSgEp.js";import{ZB as s,gV as h,hD as T,rk as k,yD as v}from"./app-shared-DOEB0Bip.js";import{PT as b,kw as A,r as L}from"./app-lazy-shared-BoIVKuDw.js";import{pn as i}from"./settings-shared-leaves-CRNLk7Eg.js";import{Hf as z,If as I,Lf as B,Vf as R}from"./dashboard-shared-DZkd_t5c.js";try{(function(){var n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},p=new n.Error().stack;p&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[p]="46ba7e56-f8d4-48aa-aa98-b3d29d6b3eed",n._sentryDebugIdIdentifier="sentry-dbid-46ba7e56-f8d4-48aa-aa98-b3d29d6b3eed")})()}catch{}var j=f(w(),1),e=y(),r={fullRow:{kBCFzs:"xdy9du3",kEXP64:null,kWZpDQ:null,$$css:!0},sectionTitle:{kBCFzs:"xdy9du3",kEXP64:null,kWZpDQ:null,kLKAdn:"x1xh4icu",$$css:!0},intro:{keoZOQ:"x1meccw4",$$css:!0},columnTitle:{kLKAdn:"xmgvtli",$$css:!0},rowNote:{kBCFzs:"xdy9du3",kEXP64:null,kWZpDQ:null,kLKAdn:"xs9ltml",$$css:!0},closing:{keoZOQ:"xbhxyit",$$css:!0}},d="Project connections",l="Connect the services your team uses to store data and share updates.",C="Manage connections across your workspace and published projects",P=["view-header","section-header","compact","mini","micro"];function a({label:n,loading:p,code:g,children:c}){return(0,e.jsxs)("div",{className:"border-translucent-pulse col-span-3 grid grid-cols-subgrid gap-x-4 gap-y-3 border-b py-5",children:[(0,e.jsx)(s.Code,{size:"xs",sx:r.fullRow,children:n}),[!1,p].map((t,o)=>(0,e.jsx)("div",{className:"max-w-sm min-w-0","data-loading-example":o===1?"loading":"ready",children:c(t)},o)),(0,e.jsx)(A,{code:g,language:"tsx",size:"xs",maxHeight:220,header:!1,"aria-label":`${n} API example`})]})}function u({children:n}){return(0,e.jsx)(s.Title,{as:"h2",size:"lg",sx:r.sectionTitle,children:n})}function D(){const[n,p]=(0,j.useState)(!0),[g,c]=(0,j.useState)(0);return(0,e.jsxs)(L,{description:"Skeleton comparisons for Text, Avatar, Tile, TextModule and the Row family.",children:[(0,e.jsxs)("div",{className:"mb-6 flex flex-wrap items-center gap-4",children:[(0,e.jsx)(h,{variant:"default",onClick:()=>p(!n),children:n?"Show content":"Show skeletons"}),(0,e.jsxs)(s.Body,{size:"sm",render:(0,e.jsx)("output",{}),children:[n?"Skeletons are visible.":"Both previews show loaded content."," Actions: ",g]})]}),(0,e.jsx)(s.Body,{as:"p",size:"sm",children:"Set the skeleton prop to coordinate text and leading visuals. Badges and arbitrary slots disappear. Interactive tiles and rows stop activation while loading. Text keeps its existing skeleton treatment."}),(0,e.jsx)(s.Body,{as:"p",size:"sm",sx:r.intro,children:"In the examples, enabled is your loading boolean. The setActivations callback only counts demo actions. Import each component from its Pulse entry, such as @lovable.dev/pulse/text or @lovable.dev/pulse/row."}),(0,e.jsx)("div",{className:"overflow-x-auto",children:(0,e.jsxs)("div",{className:"grid min-w-[960px] grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.25fr)] gap-x-4","data-skeleton-states-lab":"",children:[(0,e.jsx)(s.Title,{as:"h2",size:"lg",sx:r.columnTitle,children:"Content"}),(0,e.jsx)(s.Title,{as:"h2",size:"lg",sx:r.columnTitle,children:"Skeleton"}),(0,e.jsx)(s.Title,{as:"h2",size:"lg",sx:r.columnTitle,children:"API example"}),(0,e.jsx)(u,{children:"Text only"}),(0,e.jsx)(a,{label:"Title / sm / single line",loading:n,code:`<Text.Title size="sm" maxLines={1} skeleton={{ enabled }}>
  Project connections
</Text.Title>`,children:t=>(0,e.jsx)(s.Title,{size:"sm",maxLines:1,skeleton:{enabled:t},children:d})}),(0,e.jsx)(a,{label:"Body / sm / two-line clamp",loading:n,code:`<Text.Body size="sm" maxLines={2} skeleton={{ enabled }}>
  Connect the services your team uses to store data and share updates. Keep access up to date as your team grows.
</Text.Body>`,children:t=>(0,e.jsxs)(s.Body,{size:"sm",maxLines:2,skeleton:{enabled:t},children:[l," Keep access up to date as your team grows."]})}),(0,e.jsx)(a,{label:"Body / base / expected controls the placeholder length",loading:n,code:`<Text.Body as="p" size="base" skeleton={{ enabled, expected: "A representative service description" }}>
  Connected to the workspace
</Text.Body>`,children:t=>(0,e.jsx)(s.Body,{as:"p",size:"base",skeleton:{enabled:t,expected:"A representative service description"},children:"Connected to the workspace"})}),(0,e.jsx)(u,{children:"Tile"}),(0,e.jsx)(a,{label:"Tile / icon and status dot",loading:n,code:`<Tile skeleton={enabled}
  icon={CloudIcon} dot={{ intent: "positive", label: "Connected" }} />`,children:t=>(0,e.jsx)(v,{skeleton:t,icon:i,dot:{intent:"positive",label:"Connected"}})}),(0,e.jsx)(a,{label:"Tile / artwork / circle",loading:n,code:`<Tile skeleton={enabled} shape="circle" size="lg"
  artwork={<span className="bg-accent-translucent-pulse flex items-center justify-center">A</span>} />`,children:t=>(0,e.jsx)(v,{skeleton:t,shape:"circle",size:"lg",artwork:(0,e.jsx)("span",{className:"bg-accent-translucent-pulse flex items-center justify-center",children:(0,e.jsx)(s.Title,{children:"A"})})})}),(0,e.jsx)(a,{label:"TileInteractive / loading blocks activation",loading:n,code:`<TileInteractive skeleton={enabled}
  icon={CloudIcon} aria-label="Open connection"
  onClick={() => setActivations((count) => count + 1)} />`,children:t=>(0,e.jsx)(T,{skeleton:t,icon:i,"aria-label":"Open connection",onClick:()=>c(o=>o+1)})}),(0,e.jsx)(u,{children:"Avatar"}),(0,e.jsx)(a,{label:"Avatar / initials / circle",loading:n,code:'<Avatar skeleton={enabled} fallback="AL" alt="Alex Lee" size="md" />',children:t=>(0,e.jsx)(m,{skeleton:t,fallback:"AL",alt:"Alex Lee",size:"md"})}),(0,e.jsx)(a,{label:"Avatar / icon / square",loading:n,code:'<Avatar skeleton={enabled} icon={CloudIcon} alt="Cloud workspace" shape="square" size="lg" />',children:t=>(0,e.jsx)(m,{skeleton:t,icon:i,alt:"Cloud workspace",shape:"square",size:"lg"})}),(0,e.jsx)(a,{label:"Avatar / image",loading:n,code:'<Avatar skeleton={enabled} src="https://lovable.dev/img/build-background.jpg" fallback="L" alt="Workspace" size="xl" />',children:t=>(0,e.jsx)(m,{skeleton:t,src:"https://lovable.dev/img/build-background.jpg",fallback:"L",alt:"Workspace",size:"xl"})}),(0,e.jsx)(a,{label:"Avatar / size ladder",loading:n,code:`<div className="flex items-center gap-3">
  {(["xs", "md", "xl", "xxl"] as const).map((size) => (
    <Avatar key={size} skeleton={enabled} fallback="AL" alt="Alex Lee" size={size} />
  ))}
</div>`,children:t=>(0,e.jsx)("div",{className:"flex items-center gap-3",children:["xs","md","xl","xxl"].map(o=>(0,e.jsx)(m,{skeleton:t,fallback:"AL",alt:"Alex Lee",size:o},o))})}),(0,e.jsx)(u,{children:"TextModule"}),P.map(t=>(0,e.jsx)(a,{label:`${t} / whole module loading`,loading:n,code:`<TextModule
  skeleton={enabled}
  variant="${t}"
  title={{ content: "Project connections" }}
  description={{ content: "Connect the services your team uses to store data and share updates." }}
/>`,children:o=>(0,e.jsx)(x,{skeleton:o,variant:t,title:{content:d},description:{content:l}})},t)),(0,e.jsx)(a,{label:"Compact / whole module / icon and hidden badge",loading:n,code:`<TextModule
  skeleton={enabled}
  variant="compact"
  leading={{ icon: CloudIcon }}
  title={{ content: "Manage connections across your workspace and published projects", badges: [{ title: "Beta" }] }}
  description={{ content: "Connect the services your team uses to store data and share updates." }}
/>`,children:t=>(0,e.jsx)(x,{skeleton:t,variant:"compact",leading:{icon:i},title:{content:C,badges:[{title:"Beta"}]},description:{content:l}})}),(0,e.jsx)(a,{label:"Mini / whole module / tile and hidden badge",loading:n,code:`<TextModule
  skeleton={enabled}
  variant="mini"
  leading={{ tile: { icon: CloudIcon } }}
  title={{ content: "Project connections", maxLines: 1, badges: [{ title: "Beta" }] }}
  description={{ content: "Connect the services your team uses to store data and share updates.", maxLines: 2 }}
/>`,children:t=>(0,e.jsx)(x,{skeleton:t,variant:"mini",leading:{tile:{icon:i}},title:{content:d,maxLines:1,badges:[{title:"Beta"}]},description:{content:l,maxLines:2}})}),(0,e.jsx)(a,{label:"No data yet / default text and tile placeholders",loading:n,code:`<TextModule variant="mini" skeleton={enabled}
  leading={{ tile: enabled ? { skeleton: true } : { icon: CloudIcon } }}
  title={{ content: enabled ? "" : "Project connections" }}
  description={{ content: enabled ? "" : "Ready to connect" }} />`,children:t=>(0,e.jsx)(x,{variant:"mini",skeleton:t,leading:{tile:t?{skeleton:!0}:{icon:i}},title:{content:t?"":d},description:{content:t?"":"Ready to connect"}})}),(0,e.jsx)(a,{label:"Custom slots / leading skeleton and hidden action",loading:n,code:`<TextModule variant="compact" skeleton={enabled}
  leading={{ slot: <Button size="sm">Connect</Button> }}
  title={{ content: "Project connections", slotAfter: <Button size="sm">Manage</Button> }}
  description={{ content: "Services used by this project" }} />`,children:t=>(0,e.jsx)(x,{variant:"compact",skeleton:t,leading:{slot:(0,e.jsx)(h,{size:"sm",onClick:()=>c(o=>o+1),label:"Connect"})},title:{content:d,slotAfter:(0,e.jsx)(h,{size:"sm",onClick:()=>c(o=>o+1),label:"Manage"})},description:{content:"Services used by this project"}})}),(0,e.jsx)(u,{children:"Row"}),(0,e.jsx)(s.Body,{as:"p",size:"sm",sx:r.rowNote,children:'Row supports size="mini" and size="compact". Both use a small title. Mini uses an extra-small description; compact uses a small description. These select TextModule presets, not row heights. RowCard siblings use mini and expose no size prop.'}),["mini","compact"].map(t=>(0,e.jsx)(a,{label:`${t} / default single-line text / icon and trailing badge`,loading:n,code:`<Row
  skeleton={enabled}
  size="${t}"
  leading={{ icon: CloudIcon }}
  title={{ content: "Project connections" }}
  description={{ content: "Connect the services your team uses to store data and share updates." }}
  trailing={{ badges: [{ title: "Beta" }] }}
/>`,children:o=>(0,e.jsx)(b,{skeleton:o,size:t,leading:{icon:i},title:{content:d},description:{content:l},trailing:{badges:[{title:"Beta"}]}})},t)),["mini","compact"].map(t=>(0,e.jsx)(a,{label:`${t} / wrapping text / tile and trailing chevron`,loading:n,code:`<Row
  skeleton={enabled}
  size="${t}"
  leading={{ tile: { icon: CloudIcon } }}
  title={{ content: "Manage connections across your workspace and published projects", maxLines: 2 }}
  description={{ content: "Connect the services your team uses to store data and share updates.", maxLines: "none" }}
  trailing={{ icon: ChevronRightIcon, align: "start" }}
/>`,children:o=>(0,e.jsx)(b,{skeleton:o,size:t,leading:{tile:{icon:i}},title:{content:C,maxLines:2},description:{content:l,maxLines:"none"},trailing:{icon:k,align:"start"}})},t)),(0,e.jsx)(a,{label:"Compact / whole row / avatar and hidden action slot",loading:n,code:`<Row
  skeleton={enabled}
  size="compact"
  leading={{ avatar: { fallback: "AL", alt: "Alex Lee" } }}
  title={{ content: "Alex Lee" }}
  description={{ content: "Workspace administrator" }}
  trailing={{
    slot: (
      <Button size="sm" variant="ghost" onClick={() => setActivations((count) => count + 1)}>
        View profile
      </Button>
    ),
  }}
/>`,children:t=>(0,e.jsx)(b,{skeleton:t,size:"compact",leading:{avatar:{fallback:"AL",alt:"Alex Lee"}},title:{content:"Alex Lee"},description:{content:"Workspace administrator"},trailing:{slot:(0,e.jsx)(h,{size:"sm",variant:"ghost",onClick:()=>c(o=>o+1),label:"View profile"})}})}),(0,e.jsx)(u,{children:"RowCard family"}),(0,e.jsx)(a,{label:"RowCard / both lines / trailing action hidden",loading:n,code:`<RowCard
  skeleton={enabled}
  leading={{ tile: { icon: CloudIcon } }}
  title={{ content: "Project connections" }}
  description={{ content: "Connect the services your team uses to store data and share updates.", maxLines: 2 }}
  trailing={{
    action: {
      label: "Manage",
      hints: { disabled: "Connections are loading" },
      onClick: () => setActivations((count) => count + 1),
    },
  }}
/>`,children:t=>(0,e.jsx)(z,{skeleton:t,leading:{tile:{icon:i}},title:{content:d},description:{content:l,maxLines:2},trailing:{action:{label:"Manage",hints:{disabled:"Connections are loading"},onClick:()=>c(o=>o+1)}}})}),(0,e.jsx)(a,{label:"RowCardInteractive / loading name and automatic disabling",loading:n,code:`<RowCardInteractive
  skeleton={enabled}
  aria-label={enabled ? "Project connections loading" : undefined}
  leading={{ icon: CloudIcon }}
  title={{ content: "Project connections" }}
  description={{
    content: "Connect the services your team uses to store data and share updates.",
  }}
  trailing={{ icon: ChevronRightIcon }}
  onClick={() => setActivations((count) => count + 1)}
/>`,children:t=>(0,e.jsx)(R,{skeleton:t,"aria-label":t?"Project connections loading":void 0,leading:{icon:i},title:{content:d},description:{content:l},trailing:{icon:k},onClick:()=>c(o=>o+1)})}),(0,e.jsx)(a,{label:"RowCardOption / explicit loading name / radio selection",loading:n,code:`<RowCardOptionGroup aria-label="Connection choice">
  <RowCardOption
  skeleton={enabled}
    value="cloud"
    aria-label={enabled ? "Cloud connection loading" : undefined}
    leading={{ tile: { icon: CloudIcon } }}
    title={{ content: "Cloud connection" }}
    description={{ content: "Connect the services your team uses to store data and share updates.", maxLines: 2 }}
  />
</RowCardOptionGroup>`,children:t=>(0,e.jsx)(B,{"aria-label":"Connection choice",children:(0,e.jsx)(I,{skeleton:t,value:"cloud","aria-label":t?"Cloud connection loading":void 0,leading:{tile:{icon:i}},title:{content:"Cloud connection"},description:{content:l,maxLines:2}})})})]})}),(0,e.jsx)(s.Body,{as:"p",size:"sm",sx:r.closing,children:"The whole-component skeleton prop overrides independent text skeleton settings. Empty configured text uses a default placeholder, or skeleton.expected when supplied. Badges keep their layout space but are hidden and inert. Leading slots get an overlay skeleton. Other slots and trailing content stay mounted but hidden and inert to reserve their space. This API is a local spike for review."})]})}export{D as default};
