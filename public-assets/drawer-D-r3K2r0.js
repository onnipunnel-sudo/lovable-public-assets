import{o as y}from"./rolldown-runtime-CqhhksZQ.js";import{i as m,r as b}from"./vendor-react-y4a1admm.js";import{gV as r}from"./app-shared-DOEB0Bip.js";import{$i as C,Ca as i,Sa as D,_a as l,ba as p,ct as O,ea as T,mt as S,na as h,pa as s,ta as k,va as x,wa as o,xa as d,ya as c}from"./route-shared-leaves-fTv9Fw4D.js";import{_ as B,g as a}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new n.Error().stack;t&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[t]="a597e0be-afcb-4d5c-9fba-24bcd1fdf248",n._sentryDebugIdIdentifier="sentry-dbid-a597e0be-afcb-4d5c-9fba-24bcd1fdf248")})()}catch{}var j=y(m(),1),e=b(),g=[.5,1];function P(){const[n,t]=(0,j.useState)(!1),[f,v]=S(n,g);return(0,e.jsxs)(s,{open:n,onOpenChange:t,snapPoints:g,snapPoint:f,onSnapPointChange:v,children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"inverse"}),children:"Open controlled snap-point drawer"}),(0,e.jsxs)(c,{sx:w.tallContent,children:[(0,e.jsx)(d,{}),(0,e.jsxs)(D,{children:[(0,e.jsx)(i,{children:"Controlled snap points"}),(0,e.jsx)(p,{children:"Drag up to expand before the list scrolls."})]}),(0,e.jsx)(l,{lockScrollUntilExpanded:!0,children:Array.from({length:40},(N,u)=>(0,e.jsxs)("div",{className:"border-b py-3 text-sm",children:["Row ",u+1]},u))})]})]})}function R(){const[n,t]=(0,j.useState)(!1);return(0,e.jsxs)(s,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"inverse"}),children:"Open nested drawer"}),(0,e.jsxs)(c,{sx:w.accountContent,children:[(0,e.jsx)(d,{}),(0,e.jsx)(i,{children:"Account"}),(0,e.jsxs)(l,{sx:w.accountBody,children:[(0,e.jsx)(r,{variant:"ghost",onClick:()=>t(!0),label:"Appearance"}),(0,e.jsx)(x,{render:(0,e.jsx)(r,{variant:"ghost"}),children:"Done"})]}),(0,e.jsx)(O,{title:"Appearance",open:n,onOpenChange:t,onBack:()=>t(!1),sx:w.nested,children:(0,e.jsxs)("div",{className:"flex flex-col pt-2",children:[(0,e.jsx)(r,{variant:"ghost",label:"Light"}),(0,e.jsx)(r,{variant:"ghost",label:"Dark"}),(0,e.jsx)(r,{variant:"ghost",label:"System"})]})})]})]})}function H(){return(0,e.jsxs)(B,{title:"Drawer",description:"An edge-anchored drawer overlay. Use for mobile-friendly actions or supplementary content.",children:[(0,e.jsx)(a,{code:`<DrawerRoot>
  <DrawerTrigger render={<Button variant="inverse" />}>
    Open drawer
  </DrawerTrigger>
  <Drawer
    title="Drawer title"
    description="This is a drawer description."
    actions={<DrawerClose render={<Button />}>Done</DrawerClose>}
  >
    Drawer content
  </Drawer>
</DrawerRoot>`,children:(0,e.jsxs)(s,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"inverse"}),children:"Open drawer"}),(0,e.jsx)(h,{title:"Drawer title",description:"This is a drawer description.",actions:(0,e.jsx)(x,{render:(0,e.jsx)(r,{}),children:"Done"}),children:"Drawer content"})]})}),(0,e.jsx)(a,{label:"Scrolling body",code:`<DrawerRoot>
  <DrawerTrigger render={<Button variant="inverse" />}>
    Open scrolling drawer
  </DrawerTrigger>
  <Drawer title="Recent edits" description="Drag from the top of the list to dismiss.">
    {rows}
  </Drawer>
</DrawerRoot>`,children:(0,e.jsxs)(s,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"inverse"}),children:"Open scrolling drawer"}),(0,e.jsx)(h,{title:"Recent edits",description:"Drag from the top of the list to dismiss.",children:Array.from({length:40},(n,t)=>(0,e.jsxs)("div",{className:"border-b py-3 text-sm",children:["Edit ",t+1]},t))})]})}),(0,e.jsx)(a,{code:`<DrawerRoot snapPoints={[0.5, 1]} defaultSnapPoint={0.5}>
  <DrawerTrigger render={<Button variant="inverse" />}>
    Open snap-point drawer
  </DrawerTrigger>
  <DrawerContent sx={styles.tallContent}>
    <DrawerHandle />
    <DrawerHeader>
      <DrawerTitle>History</DrawerTitle>
      <DrawerDescription>View and restore past edits.</DrawerDescription>
    </DrawerHeader>
    <DrawerBody>Custom drawer content</DrawerBody>
  </DrawerContent>
</DrawerRoot>`,children:(0,e.jsxs)(s,{snapPoints:[.5,1],defaultSnapPoint:.5,children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"inverse"}),children:"Open snap-point drawer"}),(0,e.jsxs)(c,{sx:w.tallContent,children:[(0,e.jsx)(d,{}),(0,e.jsxs)(D,{children:[(0,e.jsx)(i,{children:"History"}),(0,e.jsx)(p,{children:"View and restore past edits."})]}),(0,e.jsx)(l,{children:"Custom drawer content"})]})]})}),(0,e.jsx)(a,{label:"Controlled snap points",code:`const [open, setOpen] = useState(false);
const [snapPoint, setSnapPoint] = useDrawerSnapPoint(open, [0.5, 1]);

<DrawerRoot
  open={open}
  onOpenChange={setOpen}
  snapPoints={[0.5, 1]}
  snapPoint={snapPoint}
  onSnapPointChange={setSnapPoint}
>
  <DrawerTrigger render={<Button variant="inverse" />}>
    Open controlled snap-point drawer
  </DrawerTrigger>
  <DrawerContent sx={styles.tallContent}>
    <DrawerHandle />
    <DrawerHeader>
      <DrawerTitle>Controlled snap points</DrawerTitle>
      <DrawerDescription>Drag up to expand before the list scrolls.</DrawerDescription>
    </DrawerHeader>
    <DrawerBody lockScrollUntilExpanded>{rows}</DrawerBody>
  </DrawerContent>
</DrawerRoot>`,children:(0,e.jsx)(P,{})}),(0,e.jsx)(a,{label:"Surface level",code:`<DrawerRoot>
  <DrawerTrigger render={<Button variant="inverse" />}>
    Open base-tone drawer
  </DrawerTrigger>
  <DrawerContent surfaceLevel="base">
    <DrawerHandle />
    <DrawerHeader>
      <DrawerTitle>Base surface</DrawerTitle>
      <DrawerDescription>
        The popup surface defaults to secondary; surfaceLevel pins another tone.
      </DrawerDescription>
    </DrawerHeader>
    <DrawerBody>Custom drawer content</DrawerBody>
  </DrawerContent>
</DrawerRoot>`,children:(0,e.jsxs)(s,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"inverse"}),children:"Open base-tone drawer"}),(0,e.jsxs)(c,{surfaceLevel:"base",children:[(0,e.jsx)(d,{}),(0,e.jsxs)(D,{children:[(0,e.jsx)(i,{children:"Base surface"}),(0,e.jsx)(p,{children:"The popup surface defaults to secondary; surfaceLevel pins another tone."})]}),(0,e.jsx)(l,{children:"Custom drawer content"})]})]})}),(0,e.jsx)(a,{label:"Side drawer",code:`<DrawerRoot swipeDirection="right">
  <DrawerTrigger render={<Button variant="inverse" />}>
    Open side drawer
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHandle />
    <DrawerHeader>
      <DrawerTitle>Side drawer</DrawerTitle>
      <DrawerDescription>Slides in from the edge for navigation or settings.</DrawerDescription>
    </DrawerHeader>
    <DrawerBody>Drawer content</DrawerBody>
  </DrawerContent>
</DrawerRoot>`,children:(0,e.jsxs)(s,{swipeDirection:"right",children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"inverse"}),children:"Open side drawer"}),(0,e.jsxs)(c,{children:[(0,e.jsx)(d,{}),(0,e.jsxs)(D,{children:[(0,e.jsx)(i,{children:"Side drawer"}),(0,e.jsx)(p,{children:"Slides in from the edge for navigation or settings."})]}),(0,e.jsx)(l,{children:"Drawer content"})]})]})}),(0,e.jsx)(a,{label:"Nested drawer",code:`const [nestedOpen, setNestedOpen] = useState(false);

<DrawerRoot>
  <DrawerTrigger render={<Button variant="inverse" />}>
    Open nested drawer
  </DrawerTrigger>
  <DrawerContent sx={styles.accountContent}>
    <DrawerHandle />
    <DrawerTitle>Account</DrawerTitle>
    <DrawerBody sx={styles.accountBody}>
      <Button variant="ghost" onClick={() => setNestedOpen(true)}>Appearance</Button>
    </DrawerBody>
    <NestedDrawer
      title="Appearance"
      open={nestedOpen}
      onOpenChange={setNestedOpen}
      onBack={() => setNestedOpen(false)}
      sx={styles.nested}
    >
      {options}
    </NestedDrawer>
  </DrawerContent>
</DrawerRoot>`,children:(0,e.jsx)(R,{})}),(0,e.jsx)(a,{code:`<DrawerMenuRoot>
  <DrawerMenuTrigger render={<Button variant="inverse" />}>Open menu</DrawerMenuTrigger>
  <DrawerMenu title="Project actions" hideTitle>
    <Button variant="ghost">Rename</Button>
    <DrawerClose render={<Button variant="ghost" />}>Done</DrawerClose>
  </DrawerMenu>
</DrawerMenuRoot>`,children:(0,e.jsxs)(T,{children:[(0,e.jsx)(k,{render:(0,e.jsx)(r,{variant:"inverse"}),children:"Open menu"}),(0,e.jsxs)(C,{title:"Project actions",hideTitle:!0,children:[(0,e.jsx)(r,{variant:"ghost",label:"Rename"}),(0,e.jsx)(x,{render:(0,e.jsx)(r,{variant:"ghost"}),children:"Done"})]})]})})]})}var w={tallContent:{kZKoxP:"xmct40y",kskxy:"x7ab17h",$$css:!0},accountContent:{kmVPX3:"x1n8i94b",kg3NbH:null,kuDDbn:null,kE3dHu:null,kP0aTx:null,kpe85a:null,k8WAf4:null,kGO01o:null,kZKoxP:"x1lfxipe",kOIVth:"x19xqxc",khm7nJ:null,k1C7PZ:null,kLKAdn:"xlohrqr",$$css:!0},accountBody:{kmVPX3:"xx90fzg",kg3NbH:null,kuDDbn:null,kE3dHu:null,kP0aTx:null,kpe85a:null,k8WAf4:null,kLKAdn:null,kGO01o:null,k1xSpc:"x78zum5",kXwgrk:"xdt5ytf",$$css:!0},nested:{kZKoxP:"x1lfxipe",$$css:!0}},$=H;export{$ as component};
