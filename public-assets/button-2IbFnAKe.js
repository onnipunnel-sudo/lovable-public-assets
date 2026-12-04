import{o as g}from"./rolldown-runtime-CqhhksZQ.js";import{i as j,r as w}from"./vendor-react-y4a1admm.js";import{PI as I,QC as h,YB as D,db as C,gV as t,oa as o,rk as m,wh as p}from"./app-shared-DOEB0Bip.js";import{Cd as k,_f as v,bf as x}from"./dashboard-boot-shared-DZp3E3n9.js";import{m as N}from"./dashboard-icons-CahSvmKI.js";import{w as f}from"./dashboard-boot-icons-Bx6Qyx3G.js";import{t as B}from"./InboxIcon-Bk-xiRoN.js";import{_ as y,g as a}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},l=new n.Error().stack;l&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[l]="bd8fa8a4-84ec-4b35-ae68-3444c8d5e33a",n._sentryDebugIdIdentifier="sentry-dbid-bd8fa8a4-84ec-4b35-ae68-3444c8d5e33a")})()}catch{}var r=g(j(),1),e=w();function S(){return(0,e.jsxs)(y,{title:"Button",description:"A clickable element for triggering actions. Supports variants, sizes, icons, loading states, and more.",children:[(0,e.jsxs)(a,{className:"flex-row flex-wrap",label:"Variants",code:`<Button>Default</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="text">Text</Button>
<Button variant="accent">Accent</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="ghost-destructive">Destructive Ghost</Button>
<Button variant="special">Special</Button>
<Button variant="inverse">Inverse</Button>`,children:[(0,e.jsx)(t,{label:"Default"}),(0,e.jsx)(t,{variant:"outline",label:"Outline"}),(0,e.jsx)(t,{variant:"ghost",label:"Ghost"}),(0,e.jsx)(t,{variant:"link",label:"Link"}),(0,e.jsx)(t,{variant:"text",label:"Text"}),(0,e.jsx)(t,{variant:"accent",label:"Accent"}),(0,e.jsx)(t,{variant:"destructive",label:"Destructive"}),(0,e.jsx)(t,{variant:"ghost-destructive",label:"Destructive Ghost"}),(0,e.jsx)(t,{variant:"special",label:"Special"}),(0,e.jsx)(t,{variant:"inverse",label:"Inverse"})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap items-center",label:"Sizes",code:`<Button size="xs">Extra Small (xs)</Button>
<Button size="sm">Small (sm)</Button>
<Button size="default">Default</Button>
<Button size="md">Medium (md)</Button>
<Button size="lg">Large (lg)</Button>`,children:[(0,e.jsx)(t,{size:"xs",label:"Extra Small (xs)"}),(0,e.jsx)(t,{size:"sm",label:"Small (sm)"}),(0,e.jsx)(t,{size:"default",label:"Default"}),(0,e.jsx)(t,{size:"md",label:"Medium (md)"}),(0,e.jsx)(t,{size:"lg",label:"Large (lg)"})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap",label:"Shapes",code:`<Button>Default</Button>
<Button rounded>Pill</Button>
<Button rounded icon={HomeIcon} aria-label="Home" />`,children:[(0,e.jsx)(t,{label:"Default"}),(0,e.jsx)(t,{rounded:!0,label:"Pill"}),(0,e.jsx)(t,{rounded:!0,icon:o,"aria-label":"Home"})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap items-center",label:"Indicator (notification dot)",code:`<Button variant="accent" rounded indicator="default" label="Publish" />
<Button indicator="default" label="Updates" />
<Button icon={InboxIcon} variant="outline" indicator="default" aria-label="Inbox" />`,children:[(0,e.jsx)(t,{variant:"accent",rounded:!0,indicator:"default",label:"Publish"}),(0,e.jsx)(t,{indicator:"default",label:"Updates"}),(0,e.jsx)(t,{icon:B,variant:"outline",indicator:"default","aria-label":"Inbox"})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap items-center",label:"Icon Only (different sizes)",code:`<Button icon={HomeIcon} size="xs" aria-label="Home" />
<Button icon={HomeIcon} size="sm" aria-label="Home" />
<Button icon={HomeIcon} size="default" aria-label="Home" />
<Button icon={HomeIcon} size="md" aria-label="Home" />
<Button icon={HomeIcon} size="lg" aria-label="Home" />`,children:[(0,e.jsx)(t,{icon:o,size:"xs","aria-label":"Home"}),(0,e.jsx)(t,{icon:o,size:"sm","aria-label":"Home"}),(0,e.jsx)(t,{icon:o,size:"default","aria-label":"Home"}),(0,e.jsx)(t,{icon:o,size:"md","aria-label":"Home"}),(0,e.jsx)(t,{icon:o,size:"lg","aria-label":"Home"})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap items-center",label:"Icon Only (different variants)",code:`<Button icon={HomeIcon} aria-label="Home" />
<Button icon={HomeIcon} variant="outline" aria-label="Home" />
<Button icon={HomeIcon} variant="ghost" aria-label="Home" />
<Button icon={CheckIcon} variant="accent" aria-label="Done" />
<Button icon={TrashIcon} variant="destructive" aria-label="Delete" />`,children:[(0,e.jsx)(t,{icon:o,"aria-label":"Home"}),(0,e.jsx)(t,{icon:o,variant:"outline","aria-label":"Home"}),(0,e.jsx)(t,{icon:o,variant:"ghost","aria-label":"Home"}),(0,e.jsx)(t,{icon:D,variant:"accent","aria-label":"Done"}),(0,e.jsx)(t,{icon:v,variant:"destructive","aria-label":"Delete"})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap",label:"Icon prop",code:`<Button icon={PlusIcon}>Add item</Button>
<Button icon={ChevronRightIcon} iconPosition="end">
  Continue
</Button>
<Button icon={TrashIcon} variant="ghost-destructive">
  Delete
</Button>`,children:[(0,e.jsx)(t,{icon:h,label:"Add item"}),(0,e.jsx)(t,{icon:m,iconPosition:"end",label:"Continue"}),(0,e.jsx)(t,{icon:v,variant:"ghost-destructive",label:"Delete"})]}),(0,e.jsx)(E,{}),(0,e.jsx)(P,{}),(0,e.jsx)(H,{}),(0,e.jsxs)(a,{className:"flex-row flex-wrap items-center",label:"Custom content (children)",code:`// Use children when the icon prop is not enough — multiple icons,
// or mixing icons with other elements.
<Button>
  <DownloadIcon />
  Export
  <ChevronDownIcon />
</Button>
<Button variant="outline">
  <InboxIcon />
  Inbox
  <Badge intent="accent">3</Badge>
</Button>`,children:[(0,e.jsxs)(t,{children:[(0,e.jsx)(f,{}),"Export",(0,e.jsx)(I,{})]}),(0,e.jsxs)(t,{variant:"outline",children:[(0,e.jsx)(B,{}),"Inbox",(0,e.jsx)(C,{intent:"accent",children:"3"})]})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap",label:"Loading States",code:`<Button loading>Loading</Button>
<Button loading loadingText="Saving...">Save</Button>
<Button icon={PlusIcon} loading variant="outline">
  Loading Outline
</Button>
<Button loading variant="destructive" loadingText="Deleting...">Delete</Button>`,children:[(0,e.jsx)(t,{loading:!0,label:"Loading"}),(0,e.jsx)(t,{loading:!0,loadingText:"Saving...",label:"Save"}),(0,e.jsx)(t,{icon:h,loading:!0,variant:"outline",label:"Loading Outline"}),(0,e.jsx)(t,{loading:!0,variant:"destructive",loadingText:"Deleting...",label:"Delete"})]}),(0,e.jsxs)(a,{className:"flex-col",label:"Full Width",code:`<Button className="w-full">Full Width Button</Button>
<Button icon={PlusIcon} className="w-full" variant="outline">
  Full Width with Icon
</Button>`,children:[(0,e.jsx)(t,{sx:b.fullWidth,label:"Full Width Button"}),(0,e.jsx)(t,{icon:h,sx:b.fullWidth,variant:"outline",label:"Full Width with Icon"})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap",label:"Animate trailing icon on hover",code:`<Button icon={ArrowRightIcon} iconPosition="end" animateTrailingIconOnHover>
  Explore
</Button>
<Button icon={ChevronRightIcon} iconPosition="end" variant="ghost" animateTrailingIconOnHover>
  Learn more
</Button>`,children:[(0,e.jsx)(t,{icon:N,iconPosition:"end",animateTrailingIconOnHover:!0,label:"Explore"}),(0,e.jsx)(t,{icon:m,iconPosition:"end",variant:"ghost",animateTrailingIconOnHover:!0,label:"Learn more"})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap",label:"Disabled States",code:`<Button disabled>Disabled Default</Button>
<Button disabled variant="outline">Disabled Outline</Button>
<Button disabled variant="ghost">Disabled Ghost</Button>
<Button disabled variant="accent">Disabled Accent</Button>
<Button disabled variant="destructive">Disabled Destructive</Button>`,children:[(0,e.jsx)(t,{disabled:!0,label:"Disabled Default"}),(0,e.jsx)(t,{disabled:!0,variant:"outline",label:"Disabled Outline"}),(0,e.jsx)(t,{disabled:!0,variant:"ghost",label:"Disabled Ghost"}),(0,e.jsx)(t,{disabled:!0,variant:"accent",label:"Disabled Accent"}),(0,e.jsx)(t,{disabled:!0,variant:"destructive",label:"Disabled Destructive"})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap",label:"Disabled with hint",code:`<Button hints={{ disabled: "Editor access required" }} disabled>Publish</Button>
<Button hints={{ disabled: "Owner role requires a Business or Enterprise plan." }} disabled variant="accent">
  Make Owner
</Button>
<Button hints={{ disabled: "Editor access required" }} variant="outline">
  Hint set, not disabled (no tooltip shows)
</Button>
<Button
  nativeButton={false}
  render={<a href="#download" aria-label="Download (link render)" />}
  hints={{ disabled: "Sign in to download" }}
  disabled
  variant="outline"
  icon={DownloadIcon}
>
  Download (link render)
</Button>`,children:[(0,e.jsx)(t,{hints:{disabled:"Editor access required"},disabled:!0,label:"Publish"}),(0,e.jsx)(t,{hints:{disabled:"Owner role requires a Business or Enterprise plan."},disabled:!0,variant:"accent",label:"Make Owner"}),(0,e.jsx)(t,{hints:{disabled:"Editor access required"},variant:"outline",label:"Hint set, not disabled (no tooltip shows)"}),(0,e.jsx)(t,{nativeButton:!1,render:(0,e.jsx)("a",{href:"#download","aria-label":"Download (link render)"}),hints:{disabled:"Sign in to download"},disabled:!0,variant:"outline",icon:f,label:"Download (link render)"})]}),(0,e.jsxs)(a,{className:"flex-row flex-wrap items-center gap-6",label:"All three hint slots",code:`// idle shows while interactive, loading while busy, disabled while blocked.
// disabled slot also switches the button to aria-disabled and suppresses
// click + Enter activation.
<Button
  hints={{ idle: "Pin this view", loading: "Pinning…", disabled: "Cannot pin more views" }}
  loading={isPinning}
  disabled={isMaxed}
  icon={PinIcon}
  aria-label="Pin"
/>`,children:[(0,e.jsxs)("div",{className:"flex flex-col items-start gap-2",children:[(0,e.jsx)("span",{className:"text-xs opacity-60",children:"Enabled — hover shows idle hint:"}),(0,e.jsx)(t,{hints:{idle:"Pin this view",disabled:"Cannot pin more views"},disabled:!1,icon:x,"aria-label":"Pin"})]}),(0,e.jsxs)("div",{className:"flex flex-col items-start gap-2",children:[(0,e.jsx)("span",{className:"text-xs opacity-60",children:"Disabled — hover shows disabled hint:"}),(0,e.jsx)(t,{hints:{idle:"Pin this view",disabled:"Cannot pin more views"},disabled:!0,icon:x,"aria-label":"Pin"})]}),(0,e.jsxs)("div",{className:"flex flex-col items-start gap-2",children:[(0,e.jsx)("span",{className:"text-xs opacity-60",children:"Loading — hover shows loading hint:"}),(0,e.jsx)(t,{hints:{idle:"Pin this view",loading:"Pinning…",disabled:"Cannot pin more views"},loading:!0,icon:x,"aria-label":"Pin"})]})]}),(0,e.jsx)(T,{})]})}function P(){const[n,l]=(0,r.useState)(!0),i="Back to Experts";return(0,e.jsxs)(a,{className:"flex-col items-start gap-3",label:"Inferred icon-only (conditional children)",code:`// experts template-page.tsx — omit children on small viewports
const isSm = useBreakpoint("sm");

<Button
  variant={isSm ? "default" : "ghost"}
  size="sm"
  render={<Link href={backUrl} />}
  aria-label={backText}
  icon={ArrowLeftIcon}
>
  {!isSm && backText}
</Button>

// No children → square inferred (square sizing, data-square).
// With label children → icon + text layout.`,children:[(0,e.jsx)(t,{variant:n?"default":"ghost",size:"sm",nativeButton:!1,render:(0,e.jsx)("a",{href:"#inferred-icon-only-demo","aria-label":i}),"aria-label":i,icon:k,children:!n&&i}),(0,e.jsx)(t,{size:"xs",variant:"outline",onClick:()=>l(c=>!c),children:n?"Show with label":"Show compact (icon only)"}),(0,e.jsxs)("p",{className:"text-tertiary-pulse text-xs",children:["Use the toggle to switch modes. Inspect ",(0,e.jsx)("code",{children:"data-square"})," and sizing on the back button above."]})]})}function H(){const[n,l]=(0,r.useState)(!1);return(0,e.jsx)(a,{className:"flex-row flex-wrap",label:"Slot props (icon sx example)",code:`const [isExpanded, setIsExpanded] = useState(false);

<Button
  icon={ChevronRightIcon}
  iconPosition="end"
  slotProps={{ icon: { sx: [styles.chevron, isExpanded && styles.chevronExpanded] } }}
  aria-expanded={isExpanded}
  onClick={() => setIsExpanded((open) => !open)}
>
  {isExpanded ? "Collapse" : "Expand"}
</Button>`,children:(0,e.jsx)(t,{icon:m,iconPosition:"end",slotProps:{icon:{sx:[b.chevron,n&&b.chevronExpanded]}},"aria-expanded":n,onClick:()=>l(i=>!i),children:n?"Collapse":"Expand"})})}var z=["xs","sm","default","md","lg"];function E(){return(0,e.jsx)(a,{className:"flex-col items-start gap-3",label:"Rounded buttons with circular icons",code:`{(["xs", "sm", "default", "md", "lg"] as const).map((size) => (
  <div key={size} className="flex flex-wrap items-center gap-2">
    <Button rounded size={size}>No icon</Button>
    <Button rounded size={size} icon={HomeIcon}>Home</Button>
    <Button rounded size={size} icon={CheckCircleIcon}>Circular</Button>
    <Button rounded size={size} icon={CheckCircleIcon} iconPosition="end">
      Circular
    </Button>
    <Button rounded size={size} loading>Spinner</Button>
  </div>
))}`,children:z.map(n=>(0,e.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,e.jsx)("span",{className:"text-tertiary-pulse w-14 text-xs font-medium",children:n}),(0,e.jsx)(t,{rounded:!0,size:n,label:"No icon"}),(0,e.jsx)(t,{rounded:!0,size:n,icon:o,label:"Home"}),(0,e.jsx)(t,{rounded:!0,size:n,icon:p,label:"Circular"}),(0,e.jsx)(t,{rounded:!0,size:n,icon:p,iconPosition:"end",label:"Circular"}),(0,e.jsx)(t,{rounded:!0,size:n,loading:!0,label:"Spinner"})]},n))})}var u=["idle","loading","disabled"];function T(){const[n,l]=(0,r.useState)("idle"),[i,c]=(0,r.useState)(!1),d=(0,r.useRef)(null);return(0,r.useEffect)(()=>{if(!i){d.current!==null&&clearInterval(d.current);return}return d.current=setInterval(()=>{l(s=>u[(u.indexOf(s)+1)%u.length])},1e3),()=>{d.current!==null&&clearInterval(d.current)}},[i]),(0,e.jsx)(a,{className:"flex-col items-start gap-4",label:"hints — state transition tester (manual QA)",code:`// Keep mouse over the pin button and hit Auto-cycle.
// Verify: tooltip updates with each state, nothing leaks.
<Button
  hints={{ idle: "Idle tooltip", loading: "Loading tooltip", disabled: "Disabled tooltip" }}
  loading={state === "loading"}
  disabled={state === "disabled"}
/>`,children:(0,e.jsxs)("div",{className:"flex flex-col items-start gap-3",children:[(0,e.jsx)(t,{hints:{idle:"Idle tooltip",loading:"Loading tooltip",disabled:"Disabled tooltip"},loading:n==="loading",disabled:n==="disabled",icon:x,"aria-label":"Pin"}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)("span",{className:"text-xs opacity-60",children:"Manual:"}),u.map(s=>(0,e.jsx)(t,{size:"xs",variant:n===s&&!i?"accent":"outline",onClick:()=>{c(!1),l(s)},children:s.charAt(0).toUpperCase()+s.slice(1)},s))]}),(0,e.jsxs)("div",{className:"flex items-center gap-2",children:[(0,e.jsx)("span",{className:"text-xs opacity-60",children:"Auto:"}),(0,e.jsx)(t,{size:"xs",variant:i?"accent":"outline",onClick:()=>c(s=>!s),children:i?"Stop cycling":"Auto-cycle (1 s)"})]}),(0,e.jsxs)("p",{className:"text-xs opacity-60",children:["Current state: ",(0,e.jsx)("strong",{children:n}),"."," ",i?"Keep mouse over the pin ↑ — verify tooltip never sticks.":"Or hit Auto-cycle and keep hovering."]})]})})}var b={chevron:{k1ekBW:"x10jsvyt",kIyJzY:"x11m1x5w",kAMwcw:"xwwtwea",$$css:!0},chevronExpanded:{k4XH5M:"xq77vm1",$$css:!0},fullWidth:{kzqmXN:"xh8yej3",$$css:!0}},U=S;export{U as component};
