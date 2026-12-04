import{GD as o,KD as l,RD as r,VD as t,ZD as i,gV as a}from"./app-shared-DOEB0Bip.js";import{_ as u,g as d}from"./app-lazy-shared-BoIVKuDw.js";import{r as p}from"./vendor-react-y4a1admm.js";try{(function(){var n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},s=new n.Error().stack;s&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[s]="66bc1a49-174a-4a6a-8746-135a26a3bf58",n._sentryDebugIdIdentifier="sentry-dbid-66bc1a49-174a-4a6a-8746-135a26a3bf58")})()}catch{}var e=p();function c(){return(0,e.jsxs)(u,{title:"Dropdown Menu",description:"Action menu opened from a trigger. Items support disabled hints that explain unavailable actions on hover and keyboard highlight.",children:[(0,e.jsx)(d,{label:"Basic",className:"items-start",code:`<DropdownMenuRoot>
  <DropdownMenuTrigger render={<Button variant="outline" />}>Options</DropdownMenuTrigger>
  <DropdownMenuPanel align="start">
    <DropdownMenuItem>Rename</DropdownMenuItem>
    <DropdownMenuItem>Duplicate</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
  </DropdownMenuPanel>
</DropdownMenuRoot>`,children:(0,e.jsxs)(o,{children:[(0,e.jsx)(i,{render:(0,e.jsx)(a,{variant:"outline"}),children:"Options"}),(0,e.jsxs)(t,{align:"start",children:[(0,e.jsx)(r,{children:"Rename"}),(0,e.jsx)(r,{children:"Duplicate"}),(0,e.jsx)(l,{}),(0,e.jsx)(r,{variant:"destructive",children:"Delete"})]})]})}),(0,e.jsx)(d,{label:"Disabled item with hint",className:"items-start",code:`// Hover or arrow-key onto the disabled item to see why it's unavailable.
<DropdownMenuRoot>
  <DropdownMenuTrigger render={<Button variant="outline" />}>Project</DropdownMenuTrigger>
  <DropdownMenuPanel align="start">
    <DropdownMenuItem>Open</DropdownMenuItem>
    <DropdownMenuItem disabled hints={{ disabled: "Publish the project first" }}>
      Share
    </DropdownMenuItem>
  </DropdownMenuPanel>
</DropdownMenuRoot>`,children:(0,e.jsxs)(o,{children:[(0,e.jsx)(i,{render:(0,e.jsx)(a,{variant:"outline"}),children:"Project"}),(0,e.jsxs)(t,{align:"start",children:[(0,e.jsx)(r,{children:"Open"}),(0,e.jsx)(r,{disabled:!0,hints:{disabled:"Publish the project first"},children:"Share"})]})]})}),(0,e.jsx)(d,{label:"Disabled trigger with hint",className:"items-start",code:`// No menu-side code needed: the trigger's disabled lands on the rendered
// Button, whose own hints machinery keeps it hoverable and focusable.
<DropdownMenuRoot>
  <DropdownMenuTrigger
    disabled
    render={<Button variant="outline" hints={{ disabled: "Editor access required" }} />}
  >
    Options
  </DropdownMenuTrigger>
  <DropdownMenuPanel align="start">
    <DropdownMenuItem>Rename</DropdownMenuItem>
  </DropdownMenuPanel>
</DropdownMenuRoot>`,children:(0,e.jsxs)(o,{children:[(0,e.jsx)(i,{disabled:!0,render:(0,e.jsx)(a,{variant:"outline",hints:{disabled:"Editor access required"}}),children:"Options"}),(0,e.jsx)(t,{align:"start",children:(0,e.jsx)(r,{children:"Rename"})})]})})]})}var m=c;export{m as component};
