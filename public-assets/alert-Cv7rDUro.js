import{n}from"./ui-alert-Bb5PSgEp.js";import{_ as a,g as i}from"./app-lazy-shared-BoIVKuDw.js";import{r}from"./vendor-react-y4a1admm.js";try{(function(){var t=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},s=new t.Error().stack;s&&(t._sentryDebugIds=t._sentryDebugIds||{},t._sentryDebugIds[s]="1b6cc0a6-287a-4e7d-89ad-e97f543cbd0b",t._sentryDebugIdIdentifier="sentry-dbid-1b6cc0a6-287a-4e7d-89ad-e97f543cbd0b")})()}catch{}var e=r();function l(){return(0,e.jsxs)(a,{title:"Alert",description:"Displays persistent feedback for important notices, warnings, errors, and successful outcomes.",children:[(0,e.jsx)(i,{label:"Basic",code:`<Alert
  title="Heads up!"
  description="This is an alert description."
/>`,children:(0,e.jsx)(n,{title:"Heads up!",description:"This is an alert description."})}),(0,e.jsx)(i,{label:"Action",code:`<Alert
  title="Workspace setup incomplete"
  description="Connect a provider before inviting your team."
  actions={[{ label: "Review setup", onClick: () => {} }]}
/>`,children:(0,e.jsx)(n,{title:"Workspace setup incomplete",description:"Connect a provider before inviting your team.",actions:[{label:"Review setup",onClick:()=>{}}]})}),(0,e.jsx)(i,{label:"Dual Actions",code:`<Alert
  title="Project ready to publish"
  description="Review your changes or publish them now."
  actions={[
    { label: "Review changes", onClick: () => {} },
    { label: "Publish", onClick: () => {} },
  ]}
/>`,children:(0,e.jsx)(n,{title:"Project ready to publish",description:"Review your changes or publish them now.",actions:[{label:"Review changes",onClick:()=>{}},{label:"Publish",onClick:()=>{}}]})}),(0,e.jsx)(i,{label:"Dismiss",code:`<Alert
  title="Workspace knowledge"
  description="Add custom instructions that apply across your workspace."
  onDismiss={() => {}}
/>`,children:(0,e.jsx)(n,{title:"Workspace knowledge",description:"Add custom instructions that apply across your workspace.",onDismiss:()=>{}})}),(0,e.jsx)(i,{label:"Dismiss + Actions",code:`<Alert
  title="Auto top-ups paused"
  description="You've used 100 of 100 credits this month."
  actions={[
    { label: "Adjust limit", onClick: () => {} },
    { label: "Add credits", onClick: () => {} },
  ]}
  onDismiss={() => {}}
/>`,children:(0,e.jsx)(n,{title:"Auto top-ups paused",description:"You've used 100 of 100 credits this month.",actions:[{label:"Adjust limit",onClick:()=>{}},{label:"Add credits",onClick:()=>{}}],onDismiss:()=>{}})}),(0,e.jsx)(i,{label:"Custom content",code:`<Alert title="Before you publish">
  <ul className="list-disc space-y-1 pl-4">
    <li>Review environment variables</li>
    <li>Confirm the production domain</li>
  </ul>
</Alert>`,children:(0,e.jsx)(n,{title:"Before you publish",children:(0,e.jsxs)("ul",{className:"list-disc space-y-1 pl-4",children:[(0,e.jsx)("li",{children:"Review environment variables"}),(0,e.jsx)("li",{children:"Confirm the production domain"})]})})}),(0,e.jsx)(i,{label:"Variants",code:`<>
  <Alert
    variant="destructive"
    title="Something went wrong"
    description="Check your connection and try again."
  />
  <Alert
    variant="warning"
    title="Review required"
    description="Check these settings before publishing."
  />
  <Alert
    variant="affirmative"
    title="Changes saved"
    description="Your workspace settings are up to date."
  />
  <Alert
    variant="special"
    title="New capability available"
    description="Try the latest workspace automation tools."
  />
</>`,children:(0,e.jsxs)("div",{className:"flex w-full flex-col gap-3",children:[(0,e.jsx)(n,{variant:"destructive",title:"Something went wrong",description:"Check your connection and try again."}),(0,e.jsx)(n,{variant:"warning",title:"Review required",description:"Check these settings before publishing."}),(0,e.jsx)(n,{variant:"affirmative",title:"Changes saved",description:"Your workspace settings are up to date."}),(0,e.jsx)(n,{variant:"special",title:"New capability available",description:"Try the latest workspace automation tools."})]})}),(0,e.jsx)(i,{label:"On elevated surface",code:`<div className="rounded-2 bg-secondary-pulse p-4">
  <Alert
    title="Info"
    description="Neutral alert on an elevated surface."
  />
  <Alert
    variant="warning"
    title="Warning"
    description="Warning alert on an elevated surface."
  />
</div>`,children:(0,e.jsxs)("div",{className:"rounded-2 bg-secondary-pulse flex w-full flex-col gap-3 p-4",children:[(0,e.jsx)(n,{title:"Info",description:"Neutral alert on an elevated surface."}),(0,e.jsx)(n,{variant:"warning",title:"Warning",description:"Warning alert on an elevated surface."})]})})]})}var p=l;export{p as component};
