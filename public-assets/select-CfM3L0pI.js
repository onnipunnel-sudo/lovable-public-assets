import{Zt as b}from"./settings-shared-leaves-CRNLk7Eg.js";import{CT as j,ST as v,_ as f,_T as S,bT as n,dT as l,fT as a,g as i,gT as d,hT as t,mT as x,uT as o,vT as y,wT as r,xT as T,yT as h}from"./app-lazy-shared-BoIVKuDw.js";import{r as I}from"./vendor-react-y4a1admm.js";try{(function(){var c=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},p=new c.Error().stack;p&&(c._sentryDebugIds=c._sentryDebugIds||{},c._sentryDebugIds[p]="b03a4d49-0b31-4443-8d6f-d9aaa6e969bd",c._sentryDebugIdIdentifier="sentry-dbid-b03a4d49-0b31-4443-8d6f-d9aaa6e969bd")})()}catch{}var e=I(),s={px180:{kzqmXN:"xzjbwwf",$$css:!0},px220:{kzqmXN:"x16grhtn",$$css:!0},space36:{kzqmXN:"x2huao2",$$css:!0},space32:{kzqmXN:"xeo33wc",$$css:!0},space40:{kzqmXN:"xztpaps",$$css:!0},space60:{kzqmXN:"x102l38f",$$css:!0},px72:{kzqmXN:"xni59qk",$$css:!0},px420:{kzqmXN:"x3p9ev8",$$css:!0},primitiveTrigger:{k1xSpc:"x78zum5",kZKoxP:"xmsam3",kzqmXN:"x188dqm4",kGNEyG:"x6s0dn4",kjj79g:"x1qughib",kMzoRj:"xi80taz",kjGldf:null,k2ei4v:null,kZ1KPB:null,ke9TFa:null,kWqL5O:null,kLoX6v:null,kEafiO:null,kt9PQ7:null,ksu8eU:"x1y0btm7",kJRH4f:null,kVhnKS:null,k4WBpm:null,k8ry5P:null,kSWEuD:null,kDUl1X:null,kPef9Z:null,kfdmCh:null,kVAM5u:"xvt3d6a",kzOINU:null,kGJrpR:null,kaZRDh:null,kBCPoo:null,k26BEO:null,k5QoK5:null,kLZC3w:null,kL6WhQ:null,kaIpWk:"x8f0jm",krdFHd:null,kfmiAY:null,kVL7Gh:null,kT0f0o:null,kIxVMA:null,ksF3WI:null,kqGeR4:null,kYm2EN:null,kg3NbH:"xvgf5ye",kuDDbn:null,kE3dHu:null,kP0aTx:null,kpe85a:null,kGuDYH:"x12xpgci",kLWn49:"x1eey6kv",$$css:!0}},u={apple:"Apple",banana:"Banana",blueberry:"Blueberry",grapes:"Grapes",pineapple:"Pineapple"},g={apple:"Apple",apricot:"Apricot",avocado:"Avocado",banana:"Banana",blackberry:"Blackberry",blueberry:"Blueberry",boysenberry:"Boysenberry",cantaloupe:"Cantaloupe",cherry:"Cherry",clementine:"Clementine",coconut:"Coconut",cranberry:"Cranberry",currant:"Currant",date:"Date",dragonfruit:"Dragonfruit",durian:"Durian",elderberry:"Elderberry",fig:"Fig",gooseberry:"Gooseberry",grape:"Grape",grapefruit:"Grapefruit",guava:"Guava",honeydew:"Honeydew",jackfruit:"Jackfruit",kiwi:"Kiwi",kumquat:"Kumquat",lemon:"Lemon",lime:"Lime",lychee:"Lychee",mandarin:"Mandarin",mango:"Mango",mangosteen:"Mangosteen",melon:"Melon",mulberry:"Mulberry",nectarine:"Nectarine",orange:"Orange",papaya:"Papaya",passionfruit:"Passionfruit",peach:"Peach",pear:"Pear",persimmon:"Persimmon",pineapple:"Pineapple",plantain:"Plantain",plum:"Plum",pomegranate:"Pomegranate",pomelo:"Pomelo",quince:"Quince",raspberry:"Raspberry",redcurrant:"Redcurrant",starfruit:"Starfruit",strawberry:"Strawberry",tangerine:"Tangerine",watermelon:"Watermelon"},k={apple:"Apple",banana:"Banana",blueberry:"Blueberry",carrot:"Carrot",broccoli:"Broccoli",spinach:"Spinach"},C={a:"Option A",b:"Option B"},V={free:"Free",pro:"Pro",enterprise:"Enterprise"},B={newest:"Newest first",oldest:"Oldest first",alphabetical:"A–Z"},w={"us-east":"US East","us-west":"US West","eu-west":"EU West","ap-south":"AP South"},m={alpha:"Alpha",beta:"Beta",gamma:"Gamma"},P={xs:"XS",sm:"SM",md:"MD",lg:"LG",xl:"XL"},N={"enterprise-annual":"Enterprise Annual Subscription — Unlimited Seats","professional-monthly":"Professional Monthly Plan — Up to 25 Seats","starter-monthly":"Starter Monthly Plan — Up to 5 Seats"};function A(){return(0,e.jsxs)(f,{title:"Select",description:"A dropdown for choosing a single value from a list. Use when there are more options than a radio group can comfortably display.",children:[(0,e.jsx)(i,{label:"No default value (placeholder)",code:`<Select items={MANY_FRUIT_ITEMS}>
  <SelectTrigger sx={styles.px180}>
    <SelectValue placeholder="Select a fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Fruits</SelectLabel>
      {Object.entries(MANY_FRUIT_ITEMS).map(([value, label]) => (
        <SelectItem key={value} value={value}>
          {label}
        </SelectItem>
      ))}
    </SelectGroup>
  </SelectContent>
</Select>`,children:(0,e.jsxs)(l,{items:g,children:[(0,e.jsx)(n,{sx:s.px180,children:(0,e.jsx)(r,{placeholder:"Select a fruit"})}),(0,e.jsx)(a,{children:(0,e.jsxs)(x,{children:[(0,e.jsx)(S,{children:"Fruits"}),Object.entries(g).map(([c,p])=>(0,e.jsx)(t,{value:c,children:p},c))]})})]})}),(0,e.jsx)(i,{label:"With default value",code:`<Select defaultValue="banana" items={{ apple: "Apple", banana: "Banana", blueberry: "Blueberry", grapes: "Grapes", pineapple: "Pineapple" }}>
  <SelectTrigger sx={styles.px180}>
    <SelectValue placeholder="Select a fruit" />
  </SelectTrigger>
  <SelectContent />
</Select>`,children:(0,e.jsxs)(l,{defaultValue:"banana",items:u,children:[(0,e.jsx)(n,{sx:s.px180,children:(0,e.jsx)(r,{placeholder:"Select a fruit"})}),(0,e.jsx)(a,{})]})}),(0,e.jsx)(i,{label:"Disabled with hint",code:`// Hover or keyboard-focus the disabled trigger to see the reason.
// Pass disabled and hints on the Select root, not the trigger.
<Select defaultValue="apple" items={FRUIT_ITEMS} disabled hints={{ disabled: "Managed by your organization" }}>
  <SelectTrigger sx={styles.px180} aria-label="Fruit">
    <SelectValue placeholder="Select a fruit" />
  </SelectTrigger>
  <SelectContent />
</Select>`,children:(0,e.jsxs)(l,{defaultValue:"apple",items:u,disabled:!0,hints:{disabled:"Managed by your organization"},children:[(0,e.jsx)(n,{sx:s.px180,"aria-label":"Fruit",children:(0,e.jsx)(r,{placeholder:"Select a fruit"})}),(0,e.jsx)(a,{})]})}),(0,e.jsx)(i,{label:"With groups",code:`<Select items={{ apple: "Apple", banana: "Banana", blueberry: "Blueberry", carrot: "Carrot", broccoli: "Broccoli", spinach: "Spinach" }}>
  <SelectTrigger sx={styles.px220}>
    <SelectValue placeholder="Pick a food" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Fruits</SelectLabel>
      <SelectItem value="apple">Apple</SelectItem>
      <SelectItem value="banana">Banana</SelectItem>
      <SelectItem value="blueberry">Blueberry</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectLabel>Vegetables</SelectLabel>
      <SelectItem value="carrot">Carrot</SelectItem>
      <SelectItem value="broccoli">Broccoli</SelectItem>
      <SelectItem value="spinach">Spinach</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`,children:(0,e.jsxs)(l,{items:k,children:[(0,e.jsx)(n,{sx:s.px220,children:(0,e.jsx)(r,{placeholder:"Pick a food"})}),(0,e.jsxs)(a,{children:[(0,e.jsxs)(x,{children:[(0,e.jsx)(S,{children:"Fruits"}),(0,e.jsx)(t,{value:"apple",children:"Apple"}),(0,e.jsx)(t,{value:"banana",children:"Banana"}),(0,e.jsx)(t,{value:"blueberry",children:"Blueberry"})]}),(0,e.jsx)(h,{}),(0,e.jsxs)(x,{children:[(0,e.jsx)(S,{children:"Vegetables"}),(0,e.jsx)(t,{value:"carrot",children:"Carrot"}),(0,e.jsx)(t,{value:"broccoli",children:"Broccoli"}),(0,e.jsx)(t,{value:"spinach",children:"Spinach"})]})]})]})}),(0,e.jsx)(i,{label:"Disabled",code:`<Select disabled items={{ a: "Option A", b: "Option B" }}>
  <SelectTrigger sx={styles.px180}>
    <SelectValue placeholder="Disabled select" />
  </SelectTrigger>
  <SelectContent />
</Select>`,children:(0,e.jsxs)(l,{disabled:!0,items:C,children:[(0,e.jsx)(n,{sx:s.px180,children:(0,e.jsx)(r,{placeholder:"Disabled select"})}),(0,e.jsx)(a,{})]})}),(0,e.jsx)(i,{label:"With disabled items",code:`<Select items={{ free: "Free", pro: "Pro", enterprise: "Enterprise" }}>
  <SelectTrigger sx={styles.px180}>
    <SelectValue placeholder="Choose a plan" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="free">Free</SelectItem>
    <SelectItem value="pro">Pro</SelectItem>
    <SelectItem value="enterprise" disabled>Enterprise</SelectItem>
  </SelectContent>
</Select>`,children:(0,e.jsxs)(l,{items:V,children:[(0,e.jsx)(n,{sx:s.px180,children:(0,e.jsx)(r,{placeholder:"Choose a plan"})}),(0,e.jsxs)(a,{children:[(0,e.jsx)(t,{value:"free",children:"Free"}),(0,e.jsx)(t,{value:"pro",children:"Pro"}),(0,e.jsx)(t,{value:"enterprise",disabled:!0,children:"Enterprise"})]})]})}),(0,e.jsx)(i,{label:"Ghost trigger",code:`<Select defaultValue="newest" items={{ newest: "Newest first", oldest: "Oldest first", alphabetical: "A–Z" }}>
  <SelectTriggerGhost>
    <SelectValue />
  </SelectTriggerGhost>
  <SelectContent />
</Select>`,children:(0,e.jsxs)(l,{defaultValue:"newest",items:B,children:[(0,e.jsx)(T,{children:(0,e.jsx)(r,{})}),(0,e.jsx)(a,{})]})}),(0,e.jsxs)(i,{label:"Button-backed and custom triggers",className:"flex-row flex-wrap",code:`<SelectTriggerButton>Default</SelectTriggerButton>
<SelectTriggerButton variant="outline">Outline</SelectTriggerButton>
<SelectTriggerButton variant="outline" selected>Selected</SelectTriggerButton>
<SelectTriggerButton variant="ghost" size="sm">Compact</SelectTriggerButton>
<SelectTriggerButton variant="outline" icon={SearchIcon}>Leading icon</SelectTriggerButton>

<SelectTriggerPrimitive sx={styles.primitiveTrigger}>
  <span>Custom composition</span>
  <SelectTriggerIndicator />
</SelectTriggerPrimitive>`,children:[(0,e.jsxs)(l,{defaultValue:"apple",items:u,children:[(0,e.jsx)(o,{sx:s.space36,children:(0,e.jsx)(r,{})}),(0,e.jsx)(a,{})]}),(0,e.jsxs)(l,{defaultValue:"banana",items:u,children:[(0,e.jsx)(o,{variant:"outline",sx:s.space36,children:(0,e.jsx)(r,{})}),(0,e.jsx)(a,{})]}),(0,e.jsxs)(l,{defaultValue:"blueberry",items:u,children:[(0,e.jsx)(o,{variant:"outline",selected:!0,sx:s.space36,children:(0,e.jsx)(r,{})}),(0,e.jsx)(a,{})]}),(0,e.jsxs)(l,{defaultValue:"grapes",items:u,children:[(0,e.jsx)(o,{variant:"ghost",size:"sm",sx:s.space32,children:(0,e.jsx)(r,{})}),(0,e.jsx)(a,{})]}),(0,e.jsxs)(l,{defaultValue:"pineapple",items:u,children:[(0,e.jsx)(o,{variant:"outline",icon:b,sx:s.space40,children:(0,e.jsx)(r,{})}),(0,e.jsx)(a,{})]}),(0,e.jsxs)(l,{defaultValue:"apple",items:u,children:[(0,e.jsxs)(j,{sx:s.primitiveTrigger,children:[(0,e.jsx)(r,{}),(0,e.jsx)(v,{})]}),(0,e.jsx)(a,{})]})]}),(0,e.jsx)(i,{label:"Item with slots",code:`<Select items={{ "us-east": "US East", "us-west": "US West", "eu-west": "EU West", "ap-south": "AP South" }}>
  <SelectTrigger sx={styles.space60}>
    <SelectValue placeholder="Select a region" />
  </SelectTrigger>
  <SelectContent>
    <SelectItemWithSlots value="us-east" label="US East" endContent={<span className="text-tertiary-pulse text-xs">N. Virginia</span>} />
    <SelectItemWithSlots value="us-west" label="US West" endContent={<span className="text-tertiary-pulse text-xs">Oregon</span>} />
    <SelectItemWithSlots value="eu-west" label="EU West" endContent={<span className="text-tertiary-pulse text-xs">Ireland</span>} />
    <SelectItemWithSlots value="ap-south" label="AP South" endContent={<span className="text-tertiary-pulse text-xs">Mumbai</span>} />
  </SelectContent>
</Select>`,children:(0,e.jsxs)(l,{items:w,children:[(0,e.jsx)(n,{sx:s.space60,children:(0,e.jsx)(r,{placeholder:"Select a region"})}),(0,e.jsxs)(a,{children:[(0,e.jsx)(d,{value:"us-east",label:"US East",endContent:(0,e.jsx)("span",{className:"text-tertiary-pulse text-xs",children:"N. Virginia"})}),(0,e.jsx)(d,{value:"us-west",label:"US West",endContent:(0,e.jsx)("span",{className:"text-tertiary-pulse text-xs",children:"Oregon"})}),(0,e.jsx)(d,{value:"eu-west",label:"EU West",endContent:(0,e.jsx)("span",{className:"text-tertiary-pulse text-xs",children:"Ireland"})}),(0,e.jsx)(d,{value:"ap-south",label:"AP South",endContent:(0,e.jsx)("span",{className:"text-tertiary-pulse text-xs",children:"Mumbai"})})]})]})}),(0,e.jsxs)(i,{label:"Item variants",className:"flex-row flex-wrap",code:`{/* Default variant */}
<Select defaultValue="alpha" items={{ alpha: "Alpha", beta: "Beta", gamma: "Gamma" }}>
  <SelectTrigger sx={styles.space40}>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="alpha" variant="default">Alpha</SelectItem>
    <SelectItem value="beta" variant="default">Beta</SelectItem>
    <SelectItem value="gamma" variant="default">Gamma</SelectItem>
  </SelectContent>
</Select>

{/* Subtle variant */}
<Select defaultValue="alpha" items={{ alpha: "Alpha", beta: "Beta", gamma: "Gamma" }}>
  <SelectTrigger sx={styles.space40}>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="alpha" variant="subtle">Alpha</SelectItem>
    <SelectItem value="beta" variant="subtle">Beta</SelectItem>
    <SelectItem value="gamma" variant="subtle">Gamma</SelectItem>
  </SelectContent>
</Select>

{/* Special variant */}
<Select defaultValue="alpha" items={{ alpha: "Alpha", beta: "Beta", gamma: "Gamma" }}>
  <SelectTrigger sx={styles.space40}>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="alpha" variant="special">Alpha</SelectItem>
    <SelectItem value="beta" variant="special">Beta</SelectItem>
    <SelectItem value="gamma" variant="special">Gamma</SelectItem>
  </SelectContent>
</Select>`,children:[(0,e.jsxs)(l,{defaultValue:"alpha",items:m,children:[(0,e.jsx)(n,{sx:s.space40,children:(0,e.jsx)(r,{})}),(0,e.jsxs)(a,{children:[(0,e.jsx)(t,{value:"alpha",variant:"default",children:"Alpha"}),(0,e.jsx)(t,{value:"beta",variant:"default",children:"Beta"}),(0,e.jsx)(t,{value:"gamma",variant:"default",children:"Gamma"})]})]}),(0,e.jsxs)(l,{defaultValue:"alpha",items:m,children:[(0,e.jsx)(n,{sx:s.space40,children:(0,e.jsx)(r,{})}),(0,e.jsxs)(a,{children:[(0,e.jsx)(t,{value:"alpha",variant:"subtle",children:"Alpha"}),(0,e.jsx)(t,{value:"beta",variant:"subtle",children:"Beta"}),(0,e.jsx)(t,{value:"gamma",variant:"subtle",children:"Gamma"})]})]}),(0,e.jsxs)(l,{defaultValue:"alpha",items:m,children:[(0,e.jsx)(n,{sx:s.space40,children:(0,e.jsx)(r,{})}),(0,e.jsxs)(a,{children:[(0,e.jsx)(t,{value:"alpha",variant:"special",children:"Alpha"}),(0,e.jsx)(t,{value:"beta",variant:"special",children:"Beta"}),(0,e.jsx)(t,{value:"gamma",variant:"special",children:"Gamma"})]})]})]}),(0,e.jsx)(i,{label:"Narrow trigger",code:`<Select defaultValue="sm" items={{ xs: "XS", sm: "SM", md: "MD", lg: "LG", xl: "XL" }}>
  <SelectTrigger sx={styles.px72}>
    <SelectValue />
  </SelectTrigger>
  <SelectContent />
</Select>`,children:(0,e.jsxs)(l,{defaultValue:"sm",items:P,children:[(0,e.jsx)(n,{sx:s.px72,children:(0,e.jsx)(r,{})}),(0,e.jsx)(a,{})]})}),(0,e.jsx)(i,{label:"Wide trigger",code:`<Select defaultValue="enterprise-annual" items={{ "enterprise-annual": "Enterprise Annual Subscription — Unlimited Seats", "professional-monthly": "Professional Monthly Plan — Up to 25 Seats", "starter-monthly": "Starter Monthly Plan — Up to 5 Seats" }}>
  <SelectTrigger sx={styles.px420}>
    <SelectValue />
  </SelectTrigger>
  <SelectContent />
</Select>`,children:(0,e.jsxs)(l,{defaultValue:"enterprise-annual",items:N,children:[(0,e.jsx)(n,{sx:s.px420,children:(0,e.jsx)(r,{})}),(0,e.jsx)(a,{})]})}),(0,e.jsx)(i,{label:"Sticky chrome",code:`<Select defaultValue="dev" items={{ dev: "Test", prod: "Live" }}>
  <SelectTrigger sx={styles.px180}>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <p className="text-tertiary-pulse px-2 pt-1 pb-0.5 text-sm">Viewing data from</p>
    <SelectSeparator />
    <SelectList>
      <SelectItem value="dev">Test</SelectItem>
      <SelectItem value="prod">Live</SelectItem>
    </SelectList>
  </SelectContent>
</Select>`,children:(0,e.jsxs)(l,{defaultValue:"dev",items:{dev:"Test",prod:"Live"},children:[(0,e.jsx)(n,{sx:s.px180,children:(0,e.jsx)(r,{})}),(0,e.jsxs)(a,{children:[(0,e.jsx)("p",{className:"text-tertiary-pulse px-2 pt-1 pb-0.5 text-sm",children:"Viewing data from"}),(0,e.jsx)(h,{}),(0,e.jsxs)(y,{children:[(0,e.jsx)(t,{value:"dev",children:"Test"}),(0,e.jsx)(t,{value:"prod",children:"Live"})]})]})]})})]})}var L=A;export{L as component};
