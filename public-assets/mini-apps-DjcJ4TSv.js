import{o as g}from"./rolldown-runtime-CqhhksZQ.js";import{cf as b}from"./dashboard-boot-shared-DZp3E3n9.js";import{BP as y,UP as x,uS as e}from"./app-shared-DOEB0Bip.js";import{Kc as f,rl as k}from"./dashboard-shared-DZkd_t5c.js";import{t as p}from"./InlineAppBlock-De7ZhNlL.js";import{t as w}from"./InlineBoardBlock-Dr9nGV5k.js";import{t as E}from"./InlineDataBlock-C1MnH2g1.js";import{t as S}from"./InlineScreenSetBlock-hrRm438M.js";import{en as C,it as T}from"./app-shared-editor-BkPwcgNS.js";import{i as I,r as B}from"./vendor-react-y4a1admm.js";import{t as A}from"./InlineSavedArtworkBlock-shcFTHdB.js";import{n as _,t as j}from"./kitPieceFixtures-CBOTOM-9.js";try{(function(){var a=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},s=new a.Error().stack;s&&(a._sentryDebugIds=a._sentryDebugIds||{},a._sentryDebugIds[s]="7c6c03af-61fe-4374-816b-1127735b2bea",a._sentryDebugIdIdentifier="sentry-dbid-7c6c03af-61fe-4374-816b-1127735b2bea")})()}catch{}function i(a,s,l){return{tool_id:"chatvisuals--show_app",tool_use_id:`fixture-${a}`,tool_call_event:`fixture-${a}`,params:s,done:!0,approval_status:"none",result:{type:"tool_output",output:{content:"",metadata:{mini_app:JSON.stringify({html:l,action:s.action})}}}}}var M=`<div class="lov-app">
  <h1 class="lov-title">Retirement and timeline</h1>
  <div class="lov-grid lov-side-left">
    <div class="lov-main">
      <section class="lov-panel">
        <h2 class="lov-panel-title">Where you'll land</h2>
        <div class="lov-stats">
          <div class="lov-stat">
            <div class="lov-stat-head"><span class="lov-label" id="proj-label"></span><span class="lov-badge" id="badge"></span></div>
            <div class="lov-num" id="proj"></div>
            <div class="lov-note" id="proj-note"></div>
          </div>
          <div class="lov-stat">
            <div class="lov-stat-head"><span class="lov-label">Target</span></div>
            <div class="lov-num" id="target"></div>
            <div class="lov-note" id="target-note"></div>
          </div>
          <div class="lov-stat">
            <div class="lov-stat-head"><span class="lov-label">To close the gap</span></div>
            <div class="lov-num" id="gap"></div>
            <div class="lov-note" id="gap-note"></div>
          </div>
        </div>
      </section>
      <section class="lov-panel">
        <div class="lov-panel-head"><h2 class="lov-panel-title">Savings over time</h2><span class="lov-aside" id="reach"></span></div>
        <div id="chart"></div>
      </section>
    </div>
    <section class="lov-panel lov-side">
      <h2 class="lov-panel-title">Your numbers</h2>
      <div class="lov-controls">
        <div class="lov-control">
          <span class="lov-label" id="saved-label">Saved so far</span>
          <input class="lov-field" id="saved" inputmode="decimal" aria-labelledby="saved-label">
        </div>
        <div id="sliders"></div>
        <div class="lov-pair">
          <div class="lov-control">
            <span class="lov-label" id="age-label">Age now</span>
            <input type="number" id="age" min="18" max="79" step="1" value="35" aria-labelledby="age-label">
          </div>
          <div id="retire"></div>
        </div>
        <div id="rates"></div>
      </div>
    </section>
  </div>
</div>
<script>
  var money = function (v) {
    var a = Math.abs(v);
    var s = a >= 1e6 ? "$" + (a / 1e6).toFixed(2).replace(/0$/, "") + "M" : a >= 1e4 ? "$" + Math.round(a).toLocaleString("en-US") : "$" + Math.round(a).toLocaleString("en-US");
    return (v < 0 ? "-" : "") + s;
  };
  var saved = 50000, age = 35;
  var savedInput = document.getElementById("saved"), ageInput = document.getElementById("age");
  function grow(k, years) {
    var r = k.ret / 100 / 12, n = Math.max(0, years) * 12, f = Math.pow(1 + r, n);
    return saved * f + k.monthly * (f - 1) / r;
  }
  function render() {
    var k = lovable.knobs;
    savedInput.value = money(saved);
    var years = Math.max(1, k.retire - age);
    var projected = grow(k, years);
    var target = k.spending / (k.withdraw / 100);
    var short = projected < target;
    var r = k.ret / 100 / 12, f = Math.pow(1 + r, years * 12);
    var extra = short ? (target - projected) * r / (f - 1) : 0;
    var reach = age;
    while (reach < 90 && grow(k, reach - age) < target) reach++;
    document.getElementById("proj-label").textContent = "Projected at " + k.retire;
    var badge = document.getElementById("badge");
    badge.textContent = short ? "Short" : "On track";
    badge.className = "lov-badge " + (short ? "lov-attention" : "lov-positive");
    document.getElementById("proj").textContent = money(projected);
    document.getElementById("proj-note").textContent = "in " + years + " years, at " + k.ret + "% a year";
    document.getElementById("target").textContent = money(target);
    document.getElementById("target-note").textContent = money(k.spending) + " a year at " + k.withdraw + "%";
    document.getElementById("gap").textContent = short ? "+" + money(extra) : "$0";
    document.getElementById("gap-note").textContent = short ? "more a month, or retire at " + reach : "you're on track";
    document.getElementById("reach").textContent = reach < 90 ? "Target reached at " + reach : "Target not reached by 90";
    var end = Math.max(k.retire, Math.min(90, reach)) + 4;
    var labels = [], values = [];
    for (var at = age; at <= end; at++) { labels.push(String(at)); values.push(grow(k, at - age)); }
    var markers = [{ at: String(k.retire), label: "At " + k.retire + " · " + money(projected), guide: true }];
    if (reach < 90 && reach !== k.retire) markers.push({ at: String(reach), label: "At " + reach, hollow: true });
    lovable.chart(document.getElementById("chart"), {
      kind: "area", labels: labels, series: values, markers: markers,
      target: { value: target }, yFormat: { prefix: "$" },
    });
  }
  savedInput.addEventListener("change", function () {
    var typed = Number(savedInput.value.replace(/[^0-9.]/g, ""));
    if (Number.isFinite(typed)) saved = Math.min(5000000, typed);
    render();
  });
  ageInput.addEventListener("change", function () {
    age = Math.min(79, Math.max(18, Math.round(Number(ageInput.value) || 35)));
    ageInput.value = String(age);
    render();
  });
  lovable.knobControls(document.getElementById("sliders"), { names: ["monthly", "spending"] });
  lovable.knobControls(document.getElementById("retire"), { names: ["retire"], controls: { retire: "stepper" } });
  lovable.knobControls(document.getElementById("rates"), { names: ["ret", "withdraw"] });
  lovable.onKnobs(render);
  render();
<\/script>`,N=`<div class="lov-app">
  <h1 class="lov-title">Dorfromantik world palette</h1>
  <div class="lov-grid">
    <section class="lov-panel lov-main" style="gap:16px">
      <div class="lov-panel-head">
        <h2 class="lov-panel-title">Preview</h2>
        <span class="lov-stat-head"><span class="lov-label">Match 4 forest edges</span><span class="lov-badge lov-count" id="matched">0 / 4</span></span>
      </div>
      <div id="world" style="position:relative;flex:1;min-height:300px;border-radius:14px;overflow:hidden;display:grid;place-items:center;transition:background-color 300ms">
        <svg id="tiles" viewBox="0 0 380 300" style="width:min(100%,380px);height:auto;user-select:none"></svg>
        <div style="position:absolute;right:14px;bottom:14px;display:flex;align-items:center;gap:10px;padding:8px 12px 8px 8px;border-radius:12px;background:color-mix(in srgb,white 75%,transparent)">
          <svg width="34" height="34" viewBox="0 0 34 34"><path id="next" d="M2 12 l15 -9 l15 9 v12 l-15 9 l-15 -9z"/></svg>
          <span style="font-size:13px;color:#3a3a38">Next tile · 4 left</span>
        </div>
      </div>
    </section>
    <div class="lov-side">
      <section class="lov-panel" style="gap:14px">
        <h2 class="lov-panel-title">Palette</h2>
        <div class="lov-seg" id="sets"></div>
        <div class="lov-list" id="swatches"></div>
        <div class="lov-note">Click a colour to change it</div>
      </section>
      <section class="lov-panel">
        <h2 class="lov-panel-title">Feel</h2>
        <div id="feel"></div>
      </section>
    </div>
  </div>
</div>
<script>
  var PALETTES = ${JSON.stringify({Classic:[["Background mist","#F5D5E2"],["Water and river","#5B94B8"],["Forest","#3E6139"],["Village roofs","#C95B3D"],["Meadow and soil","#879C4A"],["Railway","#54575E"]],Sunset:[["Background mist","#F8DCC4"],["Water and river","#4F7FA6"],["Forest","#4C5B2E"],["Village roofs","#D9653B"],["Meadow and soil","#C49A45"],["Railway","#5E4B48"]],Twilight:[["Background mist","#D9D4F0"],["Water and river","#3F5F9E"],["Forest","#2F4A45"],["Village roofs","#9C4F6E"],["Meadow and soil","#6E7F5A"],["Railway","#3E3F52"]],Nordic:[["Background mist","#E3ECEF"],["Water and river","#3E7C99"],["Forest","#2E4F3E"],["Village roofs","#B04A3A"],["Meadow and soil","#8FA07A"],["Railway","#4A4F57"]]})};
  var chosen = "Classic";
  var colours = PALETTES[chosen].map(function (entry) { return entry[1]; });
  function shade(hex, amount) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    var f = function (c) { return Math.max(0, Math.min(255, Math.round(c * amount))); };
    return "#" + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1).toUpperCase();
  }
  function hex(x, y, fill, extra) {
    return '<path d="M' + x + " " + y + ' l30 -17 l30 17 v34 l-30 17 l-30 -17z" fill="' + fill + '"' + (extra || "") + "/>";
  }
  function render() {
    var k = lovable.knobs, c = colours, depth = k.depth;
    var warm = k.warmth / 100;
    document.getElementById("world").style.backgroundColor = "color-mix(in srgb," + c[0] + " " + Math.round(60 + warm * 40) + "%, #ffe9d6)";
    var tiles = document.getElementById("tiles");
    tiles.style.filter = "saturate(" + (0.4 + k.saturation / 100 * 0.9) + ")";
    var side = function (x, y, fill) {
      return '<path d="M' + x + " " + (y + 34) + " l30 17 v" + depth + " l-30 -17z M" + (x + 60) + " " + (y + 34) + " l-30 17 v" + depth + ' l30 -17z" fill="' + shade(fill, 0.68) + '"/>';
    };
    var ghost = ' fill="none" stroke="rgba(255,255,255,.55)" stroke-dasharray="3 3"';
    tiles.innerHTML =
      hex(40, 150, "none", ghost) + hex(280, 150, "none", ghost) + hex(100, 82, "none", ghost) + hex(220, 82, "none", ghost) + hex(160, 218, "none", ghost) +
      side(100, 150, c[2]) + hex(100, 150, c[2]) + side(160, 150, c[3]) + hex(160, 150, c[3]) + side(220, 150, c[1]) + hex(220, 150, c[1]) +
      '<path d="M130 116 l30 -17 l30 17 v34 l-30 -17 l-30 17z" fill="' + c[4] + '"/>' +
      '<path d="M190 116 l30 -17 l30 17 v34 l-30 -17 l-30 17z" fill="' + c[2] + '"/>' +
      '<circle cx="122" cy="160" r="6" fill="' + shade(c[2], 0.68) + '"/><circle cx="138" cy="168" r="7" fill="' + shade(c[2], 0.68) + '"/>' +
      '<rect x="176" y="156" width="12" height="9" fill="#F4E4D8"/><rect x="194" y="164" width="12" height="9" fill="#F4E4D8"/>' +
      '<path d="M226 172 q24 -8 48 0" fill="none" stroke="#D9ECF5" stroke-width="2"/><path d="M150 132 h20" stroke="' + c[5] + '" stroke-width="3"/>';
    document.getElementById("next").setAttribute("fill", c[4]);
    var list = document.getElementById("swatches");
    list.innerHTML = "";
    PALETTES[chosen].forEach(function (entry, i) {
      var row = document.createElement("button");
      row.type = "button";
      row.className = "lov-item";
      row.innerHTML = '<span class="lov-swatch"></span><span class="lov-item-name"></span><span class="lov-item-value"></span>';
      row.children[0].style.background = c[i];
      row.children[1].textContent = entry[0];
      row.children[2].textContent = c[i];
      row.addEventListener("click", function () {
        colours[i] = shade(colours[i], colours[i] === PALETTES[chosen][i][1] ? 0.85 : 1 / 0.85);
        render();
        lovable.send(chosen + " palette, " + entry[0].toLowerCase() + " " + colours[i]);
      });
      list.appendChild(row);
    });
    document.querySelectorAll("#sets button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.textContent === chosen)); });
  }
  var sets = document.getElementById("sets");
  Object.keys(PALETTES).forEach(function (name) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = name;
    b.addEventListener("click", function () {
      chosen = name;
      colours = PALETTES[name].map(function (entry) { return entry[1]; });
      render();
      lovable.send(name + " palette");
    });
    sets.appendChild(b);
  });
  lovable.knobControls(document.getElementById("feel"));
  lovable.onKnobs(render);
  render();
<\/script>`,h=i("retirement",{title:e("Retirement and timeline"),kind:"tool",app_id:"fixture-retirement",action:e("Use these numbers"),height:640,knobs:[{name:"monthly",label:e("Saving each month"),min:0,max:5e3,step:50,value:1e3,unit:"$"},{name:"spending",label:e("Spending a year in retirement"),min:2e4,max:15e4,step:1e3,value:6e4,unit:"$"},{name:"retire",label:e("Retire at"),min:40,max:80,step:1,value:65,unit:"yrs"},{name:"ret",label:e("Return after inflation"),min:3,max:7,step:1,value:5,unit:"%"},{name:"withdraw",label:e("Withdrawal rate"),min:3,max:5,step:.5,value:4,unit:"%"}]},M),F=i("palette",{title:e("Dorfromantik world palette"),kind:"prototype",app_id:"fixture-palette",action:e("Use this palette"),height:640,knobs:[{name:"warmth",label:e("Background warmth"),min:0,max:100,step:1,value:85,unit:"%"},{name:"saturation",label:e("Biome saturation"),min:0,max:100,step:1,value:65,unit:"%"},{name:"depth",label:e("Tile depth"),min:0,max:16,step:1,value:8,unit:"px"}]},N),u=`<style>@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@300..800&display=swap');</style>
<div class="lov-app">
  <h1 class="lov-title">Scoped O Integrated Wordmark</h1>
  <div class="lov-grid">
    <section class="lov-panel lov-main">
      <svg id="lockup" viewBox="0 0 640 200" width="100%">
        <rect id="bg" width="640" height="200"></rect>
        <circle id="ring" cx="112" cy="104" r="42" fill="none"></circle>
        <circle id="dot" cx="112" cy="104"></circle>
        <text id="word" x="166" y="138" font-family="Fraunces" font-size="112" letter-spacing="-2">utwatch</text>
      </svg>
    </section>
    <section class="lov-panel lov-side">
      <h2 class="lov-panel-title">Tune it</h2>
      <div class="lov-controls" id="controls">
        <div class="lov-control">
          <span class="lov-label" id="bg-label">Background</span>
          <div class="lov-seg" role="group" aria-labelledby="bg-label" id="grounds"></div>
        </div>
      </div>
    </section>
  </div>
</div>
<script>
  var GROUNDS = { Birch: ["#E9E1D3", "#1E1C19"], Ink: ["#1E1C19", "#E9E1D3"] };
  var ground = "Birch";
  var svg = document.getElementById("lockup");
  function render() {
    var w = lovable.knobs.weight;
    var colors = GROUNDS[ground];
    document.getElementById("bg").setAttribute("fill", colors[0]);
    var ring = document.getElementById("ring");
    ring.setAttribute("stroke", colors[1]);
    ring.setAttribute("stroke-width", (w / 34).toFixed(1));
    var dot = document.getElementById("dot");
    dot.setAttribute("fill", colors[1]);
    dot.setAttribute("r", (5 + w / 90).toFixed(1));
    var word = document.getElementById("word");
    word.setAttribute("fill", colors[1]);
    word.setAttribute("font-weight", String(Math.round(w)));
    lovable.artwork(svg, { name: "Outwatch lockup", logo: "lockup", brand: "Outwatch" });
  }
  var grounds = document.getElementById("grounds");
  Object.keys(GROUNDS).forEach(function (name) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = name;
    b.setAttribute("aria-pressed", String(name === ground));
    b.addEventListener("click", function () {
      ground = name;
      grounds.querySelectorAll("button").forEach(function (other) { other.setAttribute("aria-pressed", String(other === b)); });
      render();
      lovable.send("Use the scoped-O wordmark on " + name);
    });
    grounds.appendChild(b);
  });
  lovable.knobControls(document.getElementById("controls"));
  lovable.onKnobs(render);
  document.fonts.ready.then(render);
  render();
<\/script>`,P=i("lockup",{title:e("Scoped O Integrated Wordmark"),kind:"prototype",app_id:"fixture-lockup",action:e("Use this lockup"),height:420,knobs:[{name:"weight",label:e("Weight"),min:300,max:800,step:10,value:640}]},u),L=[{name:"weight",label:"Weight",min:300,max:800,step:10,value:640}],R=`<div class="lov-app">
  <h1 class="lov-title">Kit charts</h1>
  <div class="lov-grid">
    <section class="lov-panel lov-main">
      <h2 class="lov-panel-title">Signups by month</h2>
      <div id="bars"></div>
    </section>
    <section class="lov-panel lov-main">
      <h2 class="lov-panel-title">From visit to publish</h2>
      <div id="funnel"></div>
    </section>
    <section class="lov-panel lov-main">
      <h2 class="lov-panel-title">Conversion by device</h2>
      <div id="lines"></div>
    </section>
  </div>
</div>
<script>
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  lovable.chart(document.getElementById("bars"), {
    kind: "bars", labels: months, series: [420, 510, 480, 690, 740, 610], markers: [{ at: "May" }],
  });
  lovable.chart(document.getElementById("funnel"), {
    kind: "funnel", labels: ["Visited", "Signed up", "First prompt", "Published"],
    series: [12400, 3100, 1240, 410], markers: [{ at: "First prompt" }],
  });
  lovable.chart(document.getElementById("lines"), {
    kind: "line", labels: months, yFormat: { suffix: "%" },
    series: [
      { label: "Desktop", values: [4.1, 4.0, 4.2, 4.1, 4.3, 4.2] },
      { label: "Mobile", values: [2.4, 2.9, 3.4, 3.6, 3.9, 4.1] },
      { label: "Tablet", values: [1.8, 1.9, 2.1, 2.0, 2.2, 2.3] },
    ],
  });
<\/script>`,D=i("kit-charts",{title:e("Kit charts"),kind:"tool",app_id:"fixture-kit-charts",action:e("Use these numbers"),height:760},R),t=B();function c(a,s,l,n){return{tool_id:a,tool_use_id:`fixture-feedback-${s}`,tool_call_event:`fixture-feedback-${s}`,params:l,done:!0,approval_status:"none",result:{type:"tool_output",output:{content:"",metadata:n}}}}var $=c("chatvisuals--show_board","board",{kind:"options",title:e("Three ways to onboard new teams"),items:[{label:e("Guided tour"),note:e("Five steps over the real workspace. Fast to ship; easy to skip.")},{label:e("Sample project"),note:e("A ready-made project to poke at. Teaches by doing; needs upkeep.")},{label:e("Checklist"),note:e("Six tasks in a side panel. Quiet; people finish it at their pace.")}]}),O=c("chatvisuals--show_data","chart",{kind:"bars",title:e("Signups dipped in week 6, when the pricing page changed"),points:[120,138,151,162,170,96,145,188,205].map((a,s)=>({label:`Week ${s+1}`,value:a,highlight:s===5}))}),K=[e("Cart"),e("Shipping"),e("Payment"),e("Confirmed")],H=["bg-amber-100","bg-sky-100","bg-violet-100","bg-emerald-100"],U=(a,s)=>`<div class="flex h-full flex-col gap-4 bg-white p-6 pt-16 font-sans text-neutral-900">
  <div class="text-xs text-neutral-500">Step ${s} of 4</div>
  <h1 class="text-3xl font-semibold">${a}</h1>
  <div class="h-40 rounded-[16px] ${H[s-1]}"></div>
  ${["w-3/4","w-1/2","w-2/3"].map(l=>`<div class="h-3 ${l} rounded-full bg-neutral-200"></div>`).join("")}
  <button class="mt-auto rounded-[12px] bg-black py-3.5 text-white">Continue</button>
</div>`;function d(a,s){const l=K.slice(0,s).map((r,o)=>({screen_id:`checkout-${o+1}`,screen_name:r,purpose:"",layout:"",target_device:"mobile"})),n=l.map((r,o)=>({...r,version:1,width:393,height:764,html:U(r.screen_name,o+1)}));return c("chatvisuals--render_set",a,{intent:e("The checkout, step by step"),screens:l,set:"flow"},{screens_set:JSON.stringify({intent:"The checkout, step by step",screens:n})})}var W=[{layout:"row",label:e("Screen set in a row, 960px"),width:960,call:d("set-row",3)},{layout:"carousel",label:e("Screen set in a carousel, 760px"),width:760,call:d("set-carousel",4)},{layout:"thumbnails",label:e("Screen set over thumbnails, 420px"),width:420,call:d("set-thumbnails",4)}],z={submit:async a=>{await new Promise(s=>setTimeout(s,400)),console.info("visual feedback",{...a,source:a.target.source().length})}};function V(){return(0,t.jsxs)(T,{value:z,children:[(0,t.jsxs)("div",{className:"flex flex-col",style:{width:760},children:[(0,t.jsx)("div",{"data-showcase":"feedback-board",children:(0,t.jsx)(w,{toolCall:$,isMessageStreaming:!1})}),(0,t.jsx)("div",{"data-showcase":"feedback-chart",children:(0,t.jsx)(E,{toolCall:O,isMessageStreaming:!1})}),(0,t.jsx)("div",{"data-showcase":"feedback-app",children:(0,t.jsx)(p,{toolCall:h,isMessageStreaming:!1})})]}),W.map(a=>(0,t.jsxs)("div",{"data-showcase":`feedback-set-${a.layout}`,className:"flex flex-col gap-2",style:{width:a.width},children:[(0,t.jsx)("span",{className:"typestyle-body-xs-metrics text-tertiary-pulse",children:a.label}),(0,t.jsx)(S,{toolCall:a.call,isMessageStreaming:!1})]},a.layout))]})}var v=g(I(),1);function G(){const[a,s]=(0,v.useState)({weight:640}),[l,n]=(0,v.useState)(null),r=l?q(l.svg):null;return(0,t.jsxs)("div",{className:"flex flex-wrap items-start gap-10",children:[(0,t.jsxs)("div",{"data-showcase":"artwork-app",className:"flex w-[720px] shrink-0 flex-col gap-2",children:[(0,t.jsx)("span",{className:"typestyle-body-xs-metrics text-tertiary-pulse",children:e("The app")}),(0,t.jsx)(C,{label:e("Lockup app"),html:u,device:"card",height:420,knobs:a,knobSpecs:L,onKnobs:o=>s(m=>({...m,...o})),onArtwork:n,storageKey:"showcase-artwork",onSend:()=>{},onError:()=>{},onLeft:()=>{}})]}),(0,t.jsxs)("div",{"data-showcase":"artwork-handed-over",className:"flex w-[640px] shrink-0 flex-col gap-2",children:[(0,t.jsx)("span",{className:"typestyle-body-xs-metrics text-tertiary-pulse",children:l?e(`Handed over: ${l.name}`):e("Nothing handed over yet")}),l&&r&&(0,t.jsx)(A,{artwork:{svg:l.svg,width:r.width,height:r.height,fonts:l.fonts}}),l&&(0,t.jsx)("textarea",{readOnly:!0,"aria-label":e("Handed-over SVG"),"data-showcase":"artwork-svg",value:l.svg,className:"typestyle-body-xs-metrics h-40 w-full"})]})]})}function q(a){const s=/viewBox="([\d.\s-]+)"/.exec(a)?.[1].trim().split(/\s+/).map(Number);return s&&s.length===4?{width:s[2],height:s[3]}:null}var J=k(),Q=[1e3,900,768,560,360],X=[{key:"retirement",name:e("Retirement calculator"),call:h},{key:"palette",name:e("Palette prototype"),call:F},{key:"lockup",name:e("Lockup tuner"),call:P},{key:"kit-charts",name:e("Kit charts"),call:D},{key:"kit-pieces",name:e("Play area, check rows, tabs and the knob panel"),call:j},{key:"kit-takes",name:e("Takes"),call:_}];function Y(){const{setTheme:a}=x(),s=y();return(0,t.jsx)(f,{value:J,children:(0,t.jsxs)("div",{className:"bg-primary-pulse flex min-h-dvh flex-col gap-12 p-8",children:[(0,t.jsxs)("header",{className:"flex flex-wrap items-end justify-between gap-4",children:[(0,t.jsx)("h1",{className:"typestyle-headline-xl-metrics text-primary-pulse m-0 font-normal",children:e("Mini apps")}),(0,t.jsx)(b,{"aria-label":e("Theme"),size:"xs",spacing:"spaced",value:[s],onValueChange:([l])=>l&&a(l),items:[{value:"light",label:e("Light")},{value:"dark",label:e("Dark")}]})]}),X.map(l=>(0,t.jsxs)("section",{className:"flex flex-col gap-6",children:[(0,t.jsx)("h2",{className:"typestyle-body-base-metrics text-secondary-pulse m-0",children:l.name}),(0,t.jsx)("div",{className:"flex flex-wrap items-start gap-10",children:Q.map(n=>(0,t.jsxs)("div",{"data-showcase":`${l.key}-${n}`,className:"flex shrink-0 flex-col gap-2",style:{width:n},children:[(0,t.jsx)("span",{className:"typestyle-body-xs-metrics text-tertiary-pulse",children:`${n}px`}),(0,t.jsx)(p,{toolCall:l.call,isMessageStreaming:!1})]},n))})]},l.key)),(0,t.jsxs)("section",{className:"flex flex-col gap-6",children:[(0,t.jsx)("h2",{className:"typestyle-body-base-metrics text-secondary-pulse m-0",children:e("Artwork handover")}),(0,t.jsx)(G,{})]}),(0,t.jsxs)("section",{className:"flex flex-col gap-6",children:[(0,t.jsx)("h2",{className:"typestyle-body-base-metrics text-secondary-pulse m-0",children:e("Staff feedback")}),(0,t.jsx)(V,{})]})]})})}var ve=Y;export{ve as component};
