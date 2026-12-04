import{n as l,r as s,t}from"./resizable-DmS-I9Re.js";import{_ as o,g as r}from"./app-lazy-shared-BoIVKuDw.js";import{r as u}from"./vendor-react-y4a1admm.js";try{(function(){var n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},d=new n.Error().stack;d&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[d]="70293958-881b-4215-b18d-9cc6418140df",n._sentryDebugIdIdentifier="sentry-dbid-70293958-881b-4215-b18d-9cc6418140df")})()}catch{}var e=u();function i({label:n}){return(0,e.jsx)("div",{className:"flex h-full items-center justify-center p-6",children:n})}function c(){return(0,e.jsxs)(o,{title:"Resizable",description:"Resizable panels with a draggable divider. Use for adjustable layouts like sidebars or split views. Handles are focusable separators — arrow keys resize from the keyboard.",children:[(0,e.jsx)(r,{label:"Horizontal",code:`<ResizablePanelGroup direction="horizontal" sx={[styles.frame, styles.short]}>
  <ResizablePanel defaultSize={50}>
    <div className="flex h-full items-center justify-center p-6">Panel 1</div>
  </ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={50}>
    <div className="flex h-full items-center justify-center p-6">Panel 2</div>
  </ResizablePanel>
</ResizablePanelGroup>`,children:(0,e.jsxs)(s,{direction:"horizontal",sx:[a.frame,a.short],children:[(0,e.jsx)(l,{defaultSize:50,children:(0,e.jsx)(i,{label:"Panel 1"})}),(0,e.jsx)(t,{}),(0,e.jsx)(l,{defaultSize:50,children:(0,e.jsx)(i,{label:"Panel 2"})})]})}),(0,e.jsx)(r,{label:"Cursor spotlight",code:`<ResizablePanelGroup direction="horizontal" sx={[styles.frame, styles.tall]}>
  <ResizablePanel defaultSize={50}>
    <div className="flex h-full items-center justify-center p-6">Panel 1</div>
  </ResizablePanel>
  <ResizableHandle hitAreaWidth={12} expandedHitAreaWidth={16} spotlightDiameter={200} tooltip="Drag to resize" />
  <ResizablePanel defaultSize={50}>
    <div className="flex h-full items-center justify-center p-6">Panel 2</div>
  </ResizablePanel>
</ResizablePanelGroup>`,children:(0,e.jsxs)(s,{direction:"horizontal",sx:[a.frame,a.tall],children:[(0,e.jsx)(l,{defaultSize:50,children:(0,e.jsx)(i,{label:"Panel 1"})}),(0,e.jsx)(t,{hitAreaWidth:12,expandedHitAreaWidth:16,spotlightDiameter:200,tooltip:"Drag to resize"}),(0,e.jsx)(l,{defaultSize:50,children:(0,e.jsx)(i,{label:"Panel 2"})})]})}),(0,e.jsx)(r,{label:"Handle tooltip",code:`<ResizablePanelGroup direction="horizontal" sx={[styles.frame, styles.short]}>
  <ResizablePanel defaultSize={30} minSize={15}>
    <div className="flex h-full items-center justify-center p-6">Side</div>
  </ResizablePanel>
  <ResizableHandle tooltip="Drag to resize" />
  <ResizablePanel defaultSize={70} minSize={30}>
    <div className="flex h-full items-center justify-center p-6">Main</div>
  </ResizablePanel>
</ResizablePanelGroup>`,children:(0,e.jsxs)(s,{direction:"horizontal",sx:[a.frame,a.short],children:[(0,e.jsx)(l,{defaultSize:30,minSize:15,children:(0,e.jsx)(i,{label:"Side"})}),(0,e.jsx)(t,{tooltip:"Drag to resize"}),(0,e.jsx)(l,{defaultSize:70,minSize:30,children:(0,e.jsx)(i,{label:"Main"})})]})}),(0,e.jsx)(r,{label:"Collapsible panel",code:`<ResizablePanelGroup direction="horizontal" sx={[styles.frame, styles.short]}>
  <ResizablePanel collapsible collapsedSize={0} minSize={15} defaultSize={30}>
    <div className="flex h-full items-center justify-center p-6">Side (drag past min to collapse)</div>
  </ResizablePanel>
  <ResizableHandle tooltip="Drag to resize" />
  <ResizablePanel defaultSize={70} minSize={30}>
    <div className="flex h-full items-center justify-center p-6">Main</div>
  </ResizablePanel>
</ResizablePanelGroup>`,children:(0,e.jsxs)(s,{direction:"horizontal",sx:[a.frame,a.short],children:[(0,e.jsx)(l,{collapsible:!0,collapsedSize:0,minSize:15,defaultSize:30,children:(0,e.jsx)(i,{label:"Side (drag past min to collapse)"})}),(0,e.jsx)(t,{tooltip:"Drag to resize"}),(0,e.jsx)(l,{defaultSize:70,minSize:30,children:(0,e.jsx)(i,{label:"Main"})})]})}),(0,e.jsx)(r,{label:"Vertical",code:`<div className="h-[300px]">
  <ResizablePanelGroup direction="vertical" sx={styles.frame}>
    <ResizablePanel defaultSize={40} minSize={20}>
      <div className="flex h-full items-center justify-center p-6">Top</div>
    </ResizablePanel>
    <ResizableHandle />
    <ResizablePanel defaultSize={60} minSize={20}>
      <div className="flex h-full items-center justify-center p-6">Bottom</div>
    </ResizablePanel>
  </ResizablePanelGroup>
</div>`,children:(0,e.jsx)("div",{className:"h-[300px]",children:(0,e.jsxs)(s,{direction:"vertical",sx:a.frame,children:[(0,e.jsx)(l,{defaultSize:40,minSize:20,children:(0,e.jsx)(i,{label:"Top"})}),(0,e.jsx)(t,{}),(0,e.jsx)(l,{defaultSize:60,minSize:20,children:(0,e.jsx)(i,{label:"Bottom"})})]})})})]})}var a={frame:{kaIpWk:"x10l74o8",krdFHd:null,kfmiAY:null,kVL7Gh:null,kT0f0o:null,kIxVMA:null,ksF3WI:null,kqGeR4:null,kYm2EN:null,ksu8eU:"x1y0btm7",kJRH4f:null,kVhnKS:null,k4WBpm:null,k8ry5P:null,kSWEuD:null,kDUl1X:null,kPef9Z:null,kfdmCh:null,kMzoRj:"xi80taz",kjGldf:null,k2ei4v:null,kZ1KPB:null,ke9TFa:null,kWqL5O:null,kLoX6v:null,kEafiO:null,kt9PQ7:null,kVAM5u:"x11zwlkb",kzOINU:null,kGJrpR:null,kaZRDh:null,kBCPoo:null,k26BEO:null,k5QoK5:null,kLZC3w:null,kL6WhQ:null,$$css:!0},short:{kAzted:"xz65tgg",$$css:!0},tall:{kAzted:"x1bifzbx",$$css:!0}},x=c;export{x as component};
