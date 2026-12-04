import{d as s,f as e}from"./ui-alert-Bb5PSgEp.js";import{gV as i,gi as d,hi as n,mi as x}from"./app-shared-DOEB0Bip.js";import{y as c}from"./dashboard-boot-icons-Bx6Qyx3G.js";import{Yt as o}from"./settings-shared-leaves-CRNLk7Eg.js";import{_ as b,g as l}from"./app-lazy-shared-BoIVKuDw.js";import{r as k}from"./vendor-react-y4a1admm.js";try{(function(){var r=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new r.Error().stack;t&&(r._sentryDebugIds=r._sentryDebugIds||{},r._sentryDebugIds[t]="26d29f94-3bf3-4283-8687-0a669562d555",r._sentryDebugIdIdentifier="sentry-dbid-26d29f94-3bf3-4283-8687-0a669562d555")})()}catch{}var a=k(),v={rounded:{kaIpWk:"x10l74o8",krdFHd:null,kfmiAY:null,kVL7Gh:null,kT0f0o:null,kIxVMA:null,ksF3WI:null,kqGeR4:null,kYm2EN:null,$$css:!0}};function f(){return(0,a.jsxs)(b,{title:"Avatar",description:"Displays a user or entity image with an explicit fallback initial or icon. Use the Avatar pattern for everyday avatars, including stacked groups; compose the primitives only when demonstrating or extending the low-level contract.",children:[(0,a.jsxs)(l,{label:"Image + initials (pattern)",className:"flex-row items-center",code:`<Avatar src="https://lovable.dev/img/build-background.jpg" fallback="L" />
<Avatar fallback="A" />`,children:[(0,a.jsx)(e,{src:"https://lovable.dev/img/build-background.jpg",fallback:"L"}),(0,a.jsx)(e,{fallback:"A"})]}),(0,a.jsxs)(l,{label:"Icon fallback (pattern)",className:"flex-row items-center",code:`<Avatar icon={PersonIcon} />
<Avatar icon={BuildingsIcon} backdropColor="var(--color-purple-600)" />`,children:[(0,a.jsx)(e,{icon:o}),(0,a.jsx)(e,{icon:c,backdropColor:"var(--color-purple-600)"})]}),(0,a.jsxs)(l,{label:"Color",className:"flex-row items-center",code:`<Avatar fallback="A" backdropColor="var(--bg-accent)" />
<Avatar fallback="B" backdropColor="var(--color-pink-600)" />
<Avatar fallback="C" backdropColor="var(--color-orange-600)" />`,children:[(0,a.jsx)(e,{fallback:"A",backdropColor:"var(--bg-accent)"}),(0,a.jsx)(e,{fallback:"B",backdropColor:"var(--color-pink-600)"}),(0,a.jsx)(e,{fallback:"C",backdropColor:"var(--color-orange-600)"})]}),(0,a.jsxs)(l,{label:"Shape",className:"flex-row items-center",code:`<Avatar fallback="A" backdropColor="var(--color-purple-600)" />
<Avatar fallback="A" backdropColor="var(--color-purple-600)" shape="square" />`,children:[(0,a.jsx)(e,{fallback:"A",backdropColor:"var(--color-purple-600)"}),(0,a.jsx)(e,{fallback:"A",backdropColor:"var(--color-purple-600)",shape:"square"})]}),(0,a.jsx)(l,{label:"Interactive",className:"flex-row items-center",code:'<Avatar fallback="A" backdropColor="var(--color-pink-600)" interactiveGlow />',children:(0,a.jsx)(e,{fallback:"A",backdropColor:"var(--color-pink-600)",interactiveGlow:!0})}),(0,a.jsx)(l,{label:"Composed primitives",className:"flex-row items-center",code:`<AvatarRoot>
  <AvatarImage src="https://lovable.dev/img/build-background.jpg" alt="Lovable" />
  <AvatarFallback>LV</AvatarFallback>
</AvatarRoot>`,children:(0,a.jsxs)(d,{children:[(0,a.jsx)(n,{src:"https://lovable.dev/img/build-background.jpg",alt:"Lovable"}),(0,a.jsx)(x,{children:"LV"})]})}),(0,a.jsxs)(l,{label:"Fallbacks",className:"flex-row items-center",code:`<Avatar fallback="AB" />
<Avatar src={undefined} alt="Undefined avatar" fallback="UN" />
<Avatar src="/missing-avatar.png" alt="Broken avatar" fallback="BR" />
<Avatar icon={PersonIcon} />
<Avatar />`,children:[(0,a.jsx)(e,{fallback:"AB"}),(0,a.jsx)(e,{src:void 0,alt:"Undefined avatar",fallback:"UN"}),(0,a.jsx)(e,{src:"/missing-avatar.png",alt:"Broken avatar",fallback:"BR"}),(0,a.jsx)(e,{icon:o}),(0,a.jsx)(e,{})]}),(0,a.jsxs)(l,{label:"Sizes",className:"flex-row items-end gap-3",code:`// Each size carries a proportional text-size so initials/fallback content
// scale automatically with the avatar.
<Avatar size="xxs" fallback="A" />
<Avatar size="xs" fallback="A" />
<Avatar size="sm" fallback="A" />
<Avatar size="md" fallback="A" />
<Avatar size="lg" fallback="A" />
<Avatar size="xl" fallback="A" />
<Avatar size="xxl" fallback="A" />`,children:[(0,a.jsx)(e,{size:"xxs",fallback:"A"}),(0,a.jsx)(e,{size:"xs",fallback:"A"}),(0,a.jsx)(e,{size:"sm",fallback:"A"}),(0,a.jsx)(e,{size:"md",fallback:"A"}),(0,a.jsx)(e,{size:"lg",fallback:"A"}),(0,a.jsx)(e,{size:"xl",fallback:"A"}),(0,a.jsx)(e,{size:"xxl",fallback:"A"})]}),(0,a.jsxs)(l,{label:"Rounded",className:"flex-row items-center",code:`<Avatar sx={styles.rounded} icon={BuildingsIcon} />
<Avatar
  shape="square"
  src="https://lovable.dev/img/build-background.jpg"
  alt="Workspace"
  fallback="WS"
/>`,children:[(0,a.jsx)(e,{sx:v.rounded,icon:c}),(0,a.jsx)(e,{shape:"square",src:"https://lovable.dev/img/build-background.jpg",alt:"Workspace",fallback:"WS"})]}),(0,a.jsxs)(l,{label:"Elevated surface",className:"bg-secondary-pulse flex-row items-center",code:`<Avatar fallback="ES" />
<Avatar shape="square" icon={BuildingsIcon} />`,children:[(0,a.jsx)(e,{fallback:"ES"}),(0,a.jsx)(e,{shape:"square",icon:c})]}),(0,a.jsx)(l,{label:"Stacked",className:"flex-row items-center",code:`<StackedAvatars overlap={8}>
  <Avatar size="sm" fallback="AL" />
  <Avatar size="sm" src="https://lovable.dev/img/build-background.jpg" alt="Bo" fallback="BO" />
  <Avatar size="sm" fallback="CY" />
</StackedAvatars>`,children:(0,a.jsxs)(s,{overlap:8,children:[(0,a.jsx)(e,{size:"sm",fallback:"AL"}),(0,a.jsx)(e,{size:"sm",src:"https://lovable.dev/img/build-background.jpg",alt:"Bo",fallback:"BO"}),(0,a.jsx)(e,{size:"sm",fallback:"CY"})]})}),(0,a.jsxs)(l,{label:"Stacked sizes",className:"flex-row items-center gap-6",code:`<StackedAvatars overlap={6}>
  <Avatar size="xs" fallback="AL" />
  <Avatar size="xs" fallback="BO" />
  <Avatar size="xs" fallback="CY" />
</StackedAvatars>
<StackedAvatars overlap={8}>
  <Avatar size="sm" fallback="AL" />
  <Avatar size="sm" fallback="BO" />
  <Avatar size="sm" fallback="CY" />
</StackedAvatars>
<StackedAvatars overlap={12}>
  <Avatar size="md" fallback="AL" />
  <Avatar size="md" fallback="BO" />
  <Avatar size="md" fallback="CY" />
</StackedAvatars>
<StackedAvatars overlap={16}>
  <Avatar size="xl" fallback="AL" />
  <Avatar size="xl" fallback="BO" />
  <Avatar size="xl" fallback="CY" />
</StackedAvatars>`,children:[(0,a.jsxs)(s,{overlap:6,children:[(0,a.jsx)(e,{size:"xs",fallback:"AL"}),(0,a.jsx)(e,{size:"xs",fallback:"BO"}),(0,a.jsx)(e,{size:"xs",fallback:"CY"})]}),(0,a.jsxs)(s,{overlap:8,children:[(0,a.jsx)(e,{size:"sm",fallback:"AL"}),(0,a.jsx)(e,{size:"sm",fallback:"BO"}),(0,a.jsx)(e,{size:"sm",fallback:"CY"})]}),(0,a.jsxs)(s,{overlap:12,children:[(0,a.jsx)(e,{size:"md",fallback:"AL"}),(0,a.jsx)(e,{size:"md",fallback:"BO"}),(0,a.jsx)(e,{size:"md",fallback:"CY"})]}),(0,a.jsxs)(s,{overlap:16,children:[(0,a.jsx)(e,{size:"xl",fallback:"AL"}),(0,a.jsx)(e,{size:"xl",fallback:"BO"}),(0,a.jsx)(e,{size:"xl",fallback:"CY"})]})]}),(0,a.jsxs)(l,{label:"Stacked overlap variations",className:"flex-col items-start gap-3",code:"// Tighter / looser overlap controlled by the `overlap` prop (pixels).\n<StackedAvatars overlap={16}>...</StackedAvatars> // heavy\n<StackedAvatars overlap={4}>...</StackedAvatars>  // light",children:[(0,a.jsxs)("div",{className:"flex flex-col gap-2",children:[(0,a.jsx)("span",{className:"text-tertiary-pulse text-xs",children:"Heavy overlap (16px)"}),(0,a.jsxs)(s,{overlap:16,children:[(0,a.jsx)(e,{size:"md",fallback:"AL"}),(0,a.jsx)(e,{size:"md",fallback:"BO"}),(0,a.jsx)(e,{size:"md",fallback:"CY"}),(0,a.jsx)(e,{size:"md",fallback:"DA"})]})]}),(0,a.jsxs)("div",{className:"flex flex-col gap-2",children:[(0,a.jsx)("span",{className:"text-tertiary-pulse text-xs",children:"Light overlap (4px)"}),(0,a.jsxs)(s,{overlap:4,children:[(0,a.jsx)(e,{size:"md",fallback:"AL"}),(0,a.jsx)(e,{size:"md",fallback:"BO"}),(0,a.jsx)(e,{size:"md",fallback:"CY"}),(0,a.jsx)(e,{size:"md",fallback:"DA"})]})]})]}),(0,a.jsxs)(l,{label:"Stacked reversed",className:"flex-col items-start gap-3",code:`// Open the stack to the right: the last child sits on top at the right edge.
<StackedAvatars overlap={8} reverse>
  <Avatar size="md" fallback="AL" />
  <Avatar size="md" fallback="BO" />
  <Avatar size="md" fallback="CY" />
</StackedAvatars>`,children:[(0,a.jsxs)("div",{className:"flex flex-col gap-2",children:[(0,a.jsx)("span",{className:"text-tertiary-pulse text-xs",children:"Default"}),(0,a.jsxs)(s,{overlap:8,children:[(0,a.jsx)(e,{size:"md",fallback:"AL"}),(0,a.jsx)(e,{size:"md",fallback:"BO"}),(0,a.jsx)(e,{size:"md",fallback:"CY"})]})]}),(0,a.jsxs)("div",{className:"flex flex-col gap-2",children:[(0,a.jsx)("span",{className:"text-tertiary-pulse text-xs",children:"Reversed"}),(0,a.jsxs)(s,{overlap:8,reverse:!0,children:[(0,a.jsx)(e,{size:"md",fallback:"AL"}),(0,a.jsx)(e,{size:"md",fallback:"BO"}),(0,a.jsx)(e,{size:"md",fallback:"CY"})]})]})]}),(0,a.jsxs)(l,{label:"Stacked with mask-top",className:"flex-col items-start gap-3",code:`// \`maskTop\` cuts an outward notch on the open-end child so the stack can butt
// flush against a sibling — first child's left edge by default, last child's
// right edge when reverse.
<div className="inline-flex items-center">
  <StackedAvatars overlap={8} reverse maskTop>
    <Avatar size="md" fallback="AL" />
    <Avatar size="md" fallback="BO" />
    <Avatar size="md" fallback="CY" />
  </StackedAvatars>
  <Button size="xs" rounded className="-ml-3">+12</Button>
</div>`,children:[(0,a.jsxs)("div",{className:"flex flex-col gap-2",children:[(0,a.jsx)("span",{className:"text-tertiary-pulse text-xs",children:"Default + maskTop (button on left)"}),(0,a.jsxs)("div",{className:"inline-flex items-center -space-x-2",children:[(0,a.jsx)(i,{rounded:!0,label:"Hello"}),(0,a.jsxs)(s,{overlap:8,maskTop:!0,children:[(0,a.jsx)(e,{size:"md",fallback:"AL"}),(0,a.jsx)(e,{size:"md",fallback:"BO"}),(0,a.jsx)(e,{size:"md",fallback:"CY"})]})]})]}),(0,a.jsxs)("div",{className:"flex flex-col gap-2",children:[(0,a.jsx)("span",{className:"text-tertiary-pulse text-xs",children:"Reverse + maskTop (button on right)"}),(0,a.jsxs)("div",{className:"inline-flex items-center -space-x-2",children:[(0,a.jsxs)(s,{overlap:8,reverse:!0,maskTop:!0,children:[(0,a.jsx)(e,{size:"md",fallback:"AL"}),(0,a.jsx)(e,{size:"md",fallback:"BO"}),(0,a.jsx)(e,{size:"md",fallback:"CY"})]}),(0,a.jsx)(i,{rounded:!0,label:"Hello"})]})]})]})]})}var g=f;export{g as component};
