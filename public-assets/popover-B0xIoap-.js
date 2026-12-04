import{Na as p,Pa as s,Va as o,gV as r,ka as n}from"./app-shared-DOEB0Bip.js";import{Q as d}from"./login-shared-leaves-CMQnv5LC.js";import{k as c}from"./ui-password-input-DcMJ_jxv.js";import{_ as m,g as a}from"./app-lazy-shared-BoIVKuDw.js";import{r as x}from"./vendor-react-y4a1admm.js";try{(function(){var t=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},l=new t.Error().stack;l&&(t._sentryDebugIds=t._sentryDebugIds||{},t._sentryDebugIds[l]="8fdf4fcb-0c4b-4edf-871e-0be6177a2b6b",t._sentryDebugIdIdentifier="sentry-dbid-8fdf4fcb-0c4b-4edf-871e-0be6177a2b6b")})()}catch{}var e=x(),i={compact:{kzqmXN:"x188dqm4",$$css:!0},narrow:{kzqmXN:"x1oysuqx",$$css:!0},wide:{kzqmXN:"xwl9fdd",$$css:!0}},v=["top","right","bottom","left"],u=["start","center","end"];function h(){return(0,e.jsxs)(m,{title:"Popover",description:"A floating panel anchored to a trigger element. Use for rich content like forms, pickers, or additional details.",children:[(0,e.jsx)(a,{label:"Basic",code:`<Popover>
  <PopoverTrigger render={<Button variant="inverse">Open popover</Button>} />
  <PopoverContent>
    <div className="space-y-2">
      <h3 className="text-sm font-medium">Popover title</h3>
      <p className="text-tertiary-pulse text-sm">
        This is a basic popover with descriptive content inside.
      </p>
    </div>
  </PopoverContent>
</Popover>`,children:(0,e.jsxs)(n,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"inverse",label:"Open popover"})}),(0,e.jsx)(s,{children:(0,e.jsxs)("div",{className:"space-y-2",children:[(0,e.jsx)("h3",{className:"text-sm font-medium",children:"Popover title"}),(0,e.jsx)("p",{className:"text-tertiary-pulse text-sm",children:"This is a basic popover with descriptive content inside."})]})})]})}),(0,e.jsx)(a,{label:"With form",code:`<Popover>
  <PopoverTrigger render={<Button variant="outline">Edit name</Button>} />
  <PopoverContent>
    <div className="space-y-3">
      <Label htmlFor="name">Display name</Label>
      <Input id="name" placeholder="Enter a name…" />
      <div className="flex justify-end gap-2">
        <PopoverClose render={<Button size="sm" variant="outline">Cancel</Button>} />
        <PopoverClose render={<Button size="sm">Save</Button>} />
      </div>
    </div>
  </PopoverContent>
</Popover>`,children:(0,e.jsxs)(n,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"outline",label:"Edit name"})}),(0,e.jsx)(s,{children:(0,e.jsxs)("div",{className:"space-y-3",children:[(0,e.jsx)(c,{htmlFor:"popover-name",children:"Display name"}),(0,e.jsx)(d,{id:"popover-name",placeholder:"Enter a name…"}),(0,e.jsxs)("div",{className:"flex justify-end gap-2",children:[(0,e.jsx)(p,{render:(0,e.jsx)(r,{size:"sm",variant:"outline",label:"Cancel"})}),(0,e.jsx)(p,{render:(0,e.jsx)(r,{size:"sm",label:"Save"})})]})]})})]})}),(0,e.jsx)(a,{className:"flex-row flex-wrap items-center",label:"Placement",code:`<Popover>
  <PopoverTrigger render={<Button variant="outline" size="sm">top</Button>} />
  <PopoverContent side="top" sx={styles.compact}>
    <p className="text-tertiary-pulse text-sm">Popover on the top side.</p>
  </PopoverContent>
</Popover>`,children:v.map(t=>(0,e.jsxs)(n,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"outline",size:"sm",children:t})}),(0,e.jsx)(s,{side:t,sx:i.compact,children:(0,e.jsxs)("p",{className:"text-tertiary-pulse text-sm",children:["Popover on the ",(0,e.jsx)("span",{className:"text-primary-pulse font-medium",children:t})," side."]})})]},t))}),(0,e.jsx)(a,{className:"flex-row flex-wrap items-center",label:"Alignment",code:`<Popover>
  <PopoverTrigger render={<Button variant="outline" size="sm">start</Button>} />
  <PopoverContent align="start" sx={styles.compact}>
    <p className="text-tertiary-pulse text-sm">Aligned to start.</p>
  </PopoverContent>
</Popover>`,children:u.map(t=>(0,e.jsxs)(n,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"outline",size:"sm",children:t})}),(0,e.jsx)(s,{align:t,sx:i.compact,children:(0,e.jsxs)("p",{className:"text-tertiary-pulse text-sm",children:["Aligned to ",(0,e.jsx)("span",{className:"text-primary-pulse font-medium",children:t}),"."]})})]},t))}),(0,e.jsxs)(a,{className:"flex-row flex-wrap items-center",label:"Width",code:`<PopoverContent sx={styles.narrow}>…</PopoverContent>
<PopoverContent>…</PopoverContent>
<PopoverContent sx={styles.wide}>…</PopoverContent>`,children:[(0,e.jsxs)(n,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"outline",size:"sm",label:"Narrow (200px)"})}),(0,e.jsx)(s,{sx:i.narrow,children:(0,e.jsx)("p",{className:"text-tertiary-pulse text-sm",children:"A narrow popover for compact content."})})]}),(0,e.jsxs)(n,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"outline",size:"sm",label:"Default (288px)"})}),(0,e.jsx)(s,{children:(0,e.jsx)("p",{className:"text-tertiary-pulse text-sm",children:"The default 288px width for standard content blocks."})})]}),(0,e.jsxs)(n,{children:[(0,e.jsx)(o,{render:(0,e.jsx)(r,{variant:"outline",size:"sm",label:"Wide (380px)"})}),(0,e.jsx)(s,{sx:i.wide,children:(0,e.jsx)("p",{className:"text-tertiary-pulse text-sm",children:"A wider popover for richer content like forms or previews."})})]})]})]})}var g=h;export{g as component};
