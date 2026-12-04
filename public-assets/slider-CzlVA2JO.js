import{o as c}from"./rolldown-runtime-CqhhksZQ.js";import{i as o,r as m}from"./vendor-react-y4a1admm.js";import{Jw as i,_ as b,g as l,qw as f}from"./app-lazy-shared-BoIVKuDw.js";try{(function(){var a=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},s=new a.Error().stack;s&&(a._sentryDebugIds=a._sentryDebugIds||{},a._sentryDebugIds[s]="4fffef5a-63b8-4e43-bc26-034c53668ad3",a._sentryDebugIdIdentifier="sentry-dbid-4fffef5a-63b8-4e43-bc26-034c53668ad3")})()}catch{}var n=c(o(),1),e=m(),u=[{value:"smaller",label:"Smaller file"},{value:"balanced",label:"Balanced"},{value:"sharper",label:"Sharper image"}];function h(){const[a,s]=(0,n.useState)(40),[t,d]=(0,n.useState)("balanced");return(0,e.jsxs)(b,{title:"Slider",description:"A draggable input for selecting numeric values. Use for settings like volume, brightness, or price ranges.",children:[(0,e.jsx)(l,{className:"items-stretch",label:"Default",code:'<Slider defaultValue={50} aria-label="Volume" />',children:(0,e.jsx)(i,{defaultValue:50,"aria-label":"Volume"})}),(0,e.jsx)(l,{className:"items-stretch",label:"Controlled",code:`const [value, setValue] = useState(40);

<Slider value={value} onValueChange={setValue} aria-label="Brightness" />`,children:(0,e.jsxs)("div",{className:"space-y-2",children:[(0,e.jsx)(i,{value:a,onValueChange:s,"aria-label":"Brightness"}),(0,e.jsxs)("p",{className:"text-tertiary-pulse text-sm tabular-nums",children:["Value: ",a]})]})}),(0,e.jsx)(l,{className:"items-stretch",label:"Ordered choices",code:`const qualityOptions = [
  { value: "smaller", label: "Smaller file" },
  { value: "balanced", label: "Balanced" },
  { value: "sharper", label: "Sharper image" },
];

<SliderSelect
  aria-label="Image quality"
  items={qualityOptions}
  value={quality}
  onValueChange={setQuality}
/>`,children:(0,e.jsxs)("div",{className:"space-y-2",children:[(0,e.jsx)(f,{"aria-label":"Image quality",items:u,value:t,onValueChange:d}),(0,e.jsx)("p",{className:"text-tertiary-pulse text-sm",children:u.find(r=>r.value===t)?.label})]})}),(0,e.jsx)(l,{className:"items-stretch",label:"Range",code:`<Slider
  defaultValue={[25, 75]}
  aria-label="Price range"
  getAriaLabel={(index) => (index === 0 ? "Minimum price" : "Maximum price")}
/>`,children:(0,e.jsx)(i,{defaultValue:[25,75],"aria-label":"Price range",getAriaLabel:r=>r===0?"Minimum price":"Maximum price"})}),(0,e.jsx)(l,{className:"items-stretch",label:"Disabled",code:'<Slider defaultValue={50} disabled aria-label="Disabled volume" />',children:(0,e.jsx)(i,{defaultValue:50,disabled:!0,"aria-label":"Disabled volume"})}),(0,e.jsx)(l,{label:"Vertical",code:`<div className="h-48">
  <Slider orientation="vertical" defaultValue={50} aria-label="Vertical volume" />
</div>`,children:(0,e.jsx)("div",{className:"h-48",children:(0,e.jsx)(i,{orientation:"vertical",defaultValue:50,"aria-label":"Vertical volume"})})})]})}var x=h;export{x as component};
